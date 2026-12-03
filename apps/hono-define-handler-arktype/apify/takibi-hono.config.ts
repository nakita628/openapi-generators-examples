import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Apify API v2-2026-11-18T151559Z, official OpenAPI spec:
  // https://github.com/apify/apify-docs/blob/92947be2d98ec1fe71ab7d131810c0620dddb251/apify-api/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/apify/apify-docs/master/apify-api/openapi/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
