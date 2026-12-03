import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Budgea API Documentation 2.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/biapi.pro/2.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/biapi.pro/2.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
