import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Fun Generators API 1.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/fungenerators.com/riddle/1.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/fungenerators.com/riddle/1.5/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
