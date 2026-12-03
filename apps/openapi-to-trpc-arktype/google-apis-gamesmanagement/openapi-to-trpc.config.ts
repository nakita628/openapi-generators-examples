import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Google Play Game Management v1management, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/gamesManagement/v1management/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/gamesManagement/v1management/openapi.yaml',
  schema: 'arktype',
})
