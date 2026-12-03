import { defineConfig } from 'takibi-hono/config'

// The Plaid API 2020-09-14_1.334.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/plaid.com/2020-09-14_1.334.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/plaid.com/2020-09-14_1.334.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
