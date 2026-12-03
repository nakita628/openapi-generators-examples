import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Massive API 1.0.0, official OpenAPI spec:
  // https://api.polygon.io/openapi
  input: 'https://api.polygon.io/openapi',
  schema: 'valibot', openapi: true,
})
