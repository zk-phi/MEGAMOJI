import { WebGLEffect } from "../types";
import { webglEffectShader, webglLoadEffectShader, webglSetMat3 } from "../utils/webgl";
import shaderWarp from "../shaders/warp.glsl";
import { matrixPerspective, matrixFlatten } from "../utils/matrix";

const shader = webglEffectShader(shaderWarp.sourceCode);

const webglParrot: WebGLEffect = (keyframe) => {
  const program = webglLoadEffectShader(shader);

  const diffH = 0.1 * Math.sin(2 * Math.PI * (0.5 + keyframe));
  const diffV = 0.1 * Math.cos(2 * Math.PI * (0.5 + keyframe)) + 0.1;
  const m = matrixPerspective(
    [0.25, 0.25, 0.75, 0.25, 0.25, 0.75, 0.75, 0.75],
    [0.25 + diffH, 0.25 + diffV, 0.75 + diffH, 0.25 + diffV, 0.25, 0.75, 0.75, 0.75],
  );
  webglSetMat3(program, "matrix", matrixFlatten(m));

  return program;
};

export default webglParrot;
