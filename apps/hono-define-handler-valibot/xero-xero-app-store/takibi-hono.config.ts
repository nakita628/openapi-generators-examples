import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Xero AppStore API 21.0.0, official OpenAPI spec:
  // https://github.com/XeroAPI/Xero-OpenAPI/blob/154bf85f474d233d4d65d224690774e5e2504b95/xero-app-store.yaml
  input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-app-store.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
