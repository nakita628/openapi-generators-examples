import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Arize-Phoenix REST API 1.0, official OpenAPI spec:
  // https://github.com/Arize-ai/phoenix/blob/07afc3e7f3f8adbfa52b826aa5b701bb1792d5eb/schemas/openapi.json
  input: 'https://raw.githubusercontent.com/Arize-ai/phoenix/main/schemas/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
