import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Xero Projects API 21.0.0, official OpenAPI spec:
  // https://github.com/XeroAPI/Xero-OpenAPI/blob/154bf85f474d233d4d65d224690774e5e2504b95/xero-projects.yaml
  input: 'https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-projects.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
