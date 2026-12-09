import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Apify API v2-2026-12-08T152609Z, official OpenAPI spec:
  // https://github.com/apify/apify-docs/blob/31ef22686554038070ed4a8c02ed10254499248a/apify-api/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/apify/apify-docs/master/apify-api/openapi/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
