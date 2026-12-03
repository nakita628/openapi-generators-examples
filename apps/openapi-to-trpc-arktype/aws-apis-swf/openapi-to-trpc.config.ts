import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Amazon Simple Workflow Service 2012-01-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/swf/2012-01-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/swf/2012-01-25/openapi.yaml',
  schema: 'arktype',
})
