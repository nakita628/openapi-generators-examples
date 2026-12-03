import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // SAS Portal API v1alpha1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/sasportal/v1alpha1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/sasportal/v1alpha1/openapi.yaml',
  schema: 'arktype',
})
