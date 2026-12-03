import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Loket.nl API V2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/loket.nl/V2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/loket.nl/V2/openapi.yaml',
  schema: 'arktype',
})
