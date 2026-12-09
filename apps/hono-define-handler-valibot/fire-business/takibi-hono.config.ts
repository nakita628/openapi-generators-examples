import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Fire Financial Services Business API 1.0, official OpenAPI spec:
  // https://github.com/firefinancialservices/fire-business-api-openapi/blob/62c21f5ef4298af8587ddccb3825f4f983a1ce23/fire-business-api-v1.yaml
  input: 'https://raw.githubusercontent.com/firefinancialservices/fire-business-api-openapi/v2.0/fire-business-api-v1.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
