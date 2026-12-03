import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Discourse API Documentation latest, official OpenAPI spec:
  // https://github.com/discourse/discourse_api_docs/blob/31cb83e3994680f8201d318a6f35485d132f06d9/openapi.json
  input: 'https://raw.githubusercontent.com/discourse/discourse_api_docs/main/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
