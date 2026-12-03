import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Amazon CloudDirectory 2017-01-11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/clouddirectory/2017-01-11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/clouddirectory/2017-01-11/openapi.yaml',
  schema: 'arktype',
})
