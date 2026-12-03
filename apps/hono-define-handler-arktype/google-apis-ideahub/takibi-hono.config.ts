import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Idea Hub API v1alpha, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/ideahub/v1alpha/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/ideahub/v1alpha/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
