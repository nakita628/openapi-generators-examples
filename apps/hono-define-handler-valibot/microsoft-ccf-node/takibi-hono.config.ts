import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CCF Public Node API 5.0.11, official OpenAPI spec:
  // https://github.com/microsoft/CCF/blob/c1f5b0c73c52fa8eaed484a48ec487b902b33c38/doc/schemas/node_openapi.json
  input: 'https://raw.githubusercontent.com/microsoft/CCF/main/doc/schemas/node_openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
