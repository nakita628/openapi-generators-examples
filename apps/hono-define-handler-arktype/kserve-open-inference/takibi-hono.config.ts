import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Data Plane 2.0, official OpenAPI spec:
  // https://github.com/kserve/open-inference-protocol/blob/d49cc23f89d709d87b210ef9449e273ae243984e/specification/protocol/open_inference_rest.yaml
  input: 'https://raw.githubusercontent.com/kserve/open-inference-protocol/main/specification/protocol/open_inference_rest.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
