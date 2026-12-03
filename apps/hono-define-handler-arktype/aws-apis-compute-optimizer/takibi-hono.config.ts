import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Compute Optimizer 2019-11-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/compute-optimizer/2019-11-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/compute-optimizer/2019-11-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
