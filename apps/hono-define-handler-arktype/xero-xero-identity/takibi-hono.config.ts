import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Xero OAuth 2 Identity Service API 21.0.0, official OpenAPI spec:
  // https://github.com/XeroAPI/Xero-OpenAPI/blob/154bf85f474d233d4d65d224690774e5e2504b95/xero-identity.yaml
  input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-identity.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
