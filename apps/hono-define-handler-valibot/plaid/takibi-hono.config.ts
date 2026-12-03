import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // The Plaid API 2020-09-14_1.822.2, official OpenAPI spec:
  // https://github.com/plaid/plaid-openapi/blob/f1a83e1ff13066a8677747472d618faf29af8b91/2020-09-14.yml
  input: 'https://raw.githubusercontent.com/plaid/plaid-openapi/master/2020-09-14.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
