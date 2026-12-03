import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // ipTwist 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/iptwist.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/iptwist.com/1.0.0/openapi.yaml',
  schema: 'arktype',
})
