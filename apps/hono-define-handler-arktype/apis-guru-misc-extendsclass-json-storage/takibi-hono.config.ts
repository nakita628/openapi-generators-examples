import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // JSON storage 0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/extendsclass.com/json-storage/0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/extendsclass.com/json-storage/0.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
