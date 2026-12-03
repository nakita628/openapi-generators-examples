import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // NGINX Controller Analytics REST API v1, official OpenAPI spec:
  // https://github.com/nginx/documentation/blob/da3e1310ead7b156c88a59e0ea8d29018d0e624d/static/nginx-controller/api/reference/ctlr-analytics-openapi.json
  input: 'https://raw.githubusercontent.com/nginx/documentation/main/static/nginx-controller/api/reference/ctlr-analytics-openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
