import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Document AI API v1beta3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/documentai/v1beta3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/documentai/v1beta3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
