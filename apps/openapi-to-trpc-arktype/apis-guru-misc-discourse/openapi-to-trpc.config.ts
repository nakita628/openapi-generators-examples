import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Discourse API Documentation latest, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/discourse.local/latest/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/discourse.local/latest/openapi.yaml',
  schema: 'arktype',
})
