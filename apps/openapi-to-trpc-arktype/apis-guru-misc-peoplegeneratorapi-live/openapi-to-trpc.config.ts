import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // OpenAPI definition v0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml',
  schema: 'arktype',
})
