import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Google Cloud Support API v2beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/cloudsupport/v2beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudsupport/v2beta/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
