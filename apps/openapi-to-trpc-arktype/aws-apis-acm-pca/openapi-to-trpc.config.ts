import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // AWS Certificate Manager Private Certificate Authority 2017-08-22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/acm-pca/2017-08-22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/acm-pca/2017-08-22/openapi.yaml',
  schema: 'arktype',
})
