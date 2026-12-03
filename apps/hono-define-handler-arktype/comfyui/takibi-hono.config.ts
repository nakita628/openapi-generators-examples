import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // ComfyUI API 1.0.0, official OpenAPI spec:
  // https://github.com/Comfy-Org/ComfyUI/blob/89f6f3d5e3c60deb13d82573bd1aeb85908f12e7/openapi.yaml
  input: 'https://raw.githubusercontent.com/Comfy-Org/ComfyUI/master/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
