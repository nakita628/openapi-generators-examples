import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Google Analytics API v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/analytics/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/analytics/v3/openapi.yaml',
  schema: 'arktype',
})
