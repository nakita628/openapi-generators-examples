import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Indexing API v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/indexing/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/indexing/v3/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
