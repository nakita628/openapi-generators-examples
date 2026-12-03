import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Render Public API 1.0.0, official OpenAPI spec:
  // https://api-docs.render.com/openapi/render-public-api-1.json
  input: 'https://api-docs.render.com/openapi/render-public-api-1.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
