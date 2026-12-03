import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Ad Exchange Buyer API v1.4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/adexchangebuyer/v1.4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/adexchangebuyer/v1.4/openapi.yaml',
  schema: 'arktype',
})
