import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // AWS Comprehend Medical 2018-10-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/comprehendmedical/2018-10-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/comprehendmedical/2018-10-30/openapi.yaml',
  schema: 'arktype',
})
