import { defineConfig } from 'takibi-hono/config'

// API Reference: Billing 2021-08-20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/zuora.com/2021-08-20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/zuora.com/2021-08-20/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
