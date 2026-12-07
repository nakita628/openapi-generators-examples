import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Xero Bank Feeds API v2 21.0.0, official OpenAPI spec:
  // https://github.com/XeroAPI/Xero-OpenAPI/blob/154bf85f474d233d4d65d224690774e5e2504b95/xero_bankfeeds_v2.yaml
  input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero_bankfeeds_v2.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
