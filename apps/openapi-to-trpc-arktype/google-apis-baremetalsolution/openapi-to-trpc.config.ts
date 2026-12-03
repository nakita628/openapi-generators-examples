import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Bare Metal Solution API v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/baremetalsolution/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/baremetalsolution/v2/openapi.yaml',
  schema: 'arktype',
})
