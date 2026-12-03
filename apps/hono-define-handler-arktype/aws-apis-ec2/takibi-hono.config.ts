import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Elastic Compute Cloud 2016-11-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ec2/2016-11-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ec2/2016-11-15/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
