import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Apify API v2-2026-12-07T122504Z, official OpenAPI spec:
  // https://github.com/apify/apify-docs/blob/db6a1011d696d235843687ed7dd66518b47c4561/apify-api/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/apify/apify-docs/master/apify-api/openapi/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
