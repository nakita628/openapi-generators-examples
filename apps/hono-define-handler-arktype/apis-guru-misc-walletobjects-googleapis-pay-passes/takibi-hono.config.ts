import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Google Pay Passes API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/walletobjects.googleapis.com/pay-passes/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/walletobjects.googleapis.com/pay-passes/v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
