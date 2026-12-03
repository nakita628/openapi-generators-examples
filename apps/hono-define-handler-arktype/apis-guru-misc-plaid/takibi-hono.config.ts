import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // The Plaid API 2020-09-14_1.334.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/plaid.com/2020-09-14_1.334.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/plaid.com/2020-09-14_1.334.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
