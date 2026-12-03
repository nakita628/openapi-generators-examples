import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // API Reference: Billing 2021-08-20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/zuora.com/2021-08-20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/zuora.com/2021-08-20/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
