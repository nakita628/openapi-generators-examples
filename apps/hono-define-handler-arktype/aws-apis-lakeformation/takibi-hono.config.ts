import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Lake Formation 2017-03-31, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/lakeformation/2017-03-31/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/lakeformation/2017-03-31/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
