import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Data Pipeline 2012-10-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/datapipeline/2012-10-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/datapipeline/2012-10-29/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
