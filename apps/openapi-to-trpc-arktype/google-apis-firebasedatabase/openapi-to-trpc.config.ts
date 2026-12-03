import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Firebase Realtime Database API v1beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/firebasedatabase/v1beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/firebasedatabase/v1beta/openapi.yaml',
  schema: 'arktype',
})
