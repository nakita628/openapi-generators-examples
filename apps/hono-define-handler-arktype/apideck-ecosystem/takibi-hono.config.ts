import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Ecosystem API 0.0.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apideck.com/ecosystem/0.0.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apideck.com/ecosystem/0.0.6/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
