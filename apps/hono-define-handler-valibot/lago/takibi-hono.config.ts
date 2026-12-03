import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Lago API documentation 1.57.0, official OpenAPI spec:
  // https://github.com/getlago/lago-openapi/blob/23434a77ea80f9ab8e7c0bb7f29c167fd742e877/openapi.yaml
  input: 'https://raw.githubusercontent.com/getlago/lago-openapi/main/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
