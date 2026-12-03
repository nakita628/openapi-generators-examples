import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Swagger Petstore - OpenAPI 3.0 1.0.27, official OpenAPI spec:
  // https://petstore3.swagger.io/api/v3/openapi.json
  input: 'https://petstore3.swagger.io/api/v3/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
