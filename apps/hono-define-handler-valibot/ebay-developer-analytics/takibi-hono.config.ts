import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Analytics API v1_beta.0.0, official OpenAPI spec:
  // https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/ebay.com/developer-analytics/v1_beta.0.0/openapi.yaml
  input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/ebay.com/developer-analytics/v1_beta.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
