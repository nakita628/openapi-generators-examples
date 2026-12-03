import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Fault Injection Simulator 2020-12-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/fis/2020-12-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/fis/2020-12-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
