import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Codat Expense API prealpha, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/codat.io/sync-for-expenses/prealpha/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/codat.io/sync-for-expenses/prealpha/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
