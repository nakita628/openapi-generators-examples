import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Workstations API v1beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/workstations/v1beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/workstations/v1beta/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
