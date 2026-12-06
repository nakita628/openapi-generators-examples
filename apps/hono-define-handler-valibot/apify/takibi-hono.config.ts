import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Apify API v2-2026-12-04T092717Z, official OpenAPI spec:
  // https://github.com/apify/apify-docs/blob/affd3cd3260d4bc98a958fa8934134c4afce6889/apify-api/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/apify/apify-docs/master/apify-api/openapi/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
