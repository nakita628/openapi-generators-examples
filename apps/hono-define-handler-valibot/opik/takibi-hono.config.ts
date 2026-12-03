import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Opik REST API 1.0.0, official OpenAPI spec:
  // https://github.com/comet-ml/opik/blob/d2dccbef8fae3d6f85ae74c6b498214e0a00934e/sdks/code_generation/fern/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/comet-ml/opik/main/sdks/code_generation/fern/openapi/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
