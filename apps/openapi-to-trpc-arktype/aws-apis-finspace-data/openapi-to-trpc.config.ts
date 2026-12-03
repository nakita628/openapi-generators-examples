import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // FinSpace Public API 2020-07-13, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/finspace-data/2020-07-13/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/finspace-data/2020-07-13/openapi.yaml',
  schema: 'arktype',
})
