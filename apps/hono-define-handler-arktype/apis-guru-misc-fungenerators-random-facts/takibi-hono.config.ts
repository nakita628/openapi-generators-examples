import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Facts API 1.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/fungenerators.com/random-facts/1.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/fungenerators.com/random-facts/1.5/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
