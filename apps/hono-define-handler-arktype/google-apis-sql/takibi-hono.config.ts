import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud SQL Admin API v1beta4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/sql/v1beta4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/sql/v1beta4/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
