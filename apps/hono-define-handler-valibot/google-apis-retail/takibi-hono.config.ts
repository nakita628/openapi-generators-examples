import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Retail API v2alpha, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/retail/v2alpha/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/retail/v2alpha/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
