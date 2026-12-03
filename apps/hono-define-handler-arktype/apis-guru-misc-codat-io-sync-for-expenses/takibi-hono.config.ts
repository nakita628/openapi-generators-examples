import { defineConfig } from 'takibi-hono/config'

// Codat Expense API prealpha, official OpenAPI spec:
// https://api.apis.guru/v2/specs/codat.io/sync-for-expenses/prealpha/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/codat.io/sync-for-expenses/prealpha/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
