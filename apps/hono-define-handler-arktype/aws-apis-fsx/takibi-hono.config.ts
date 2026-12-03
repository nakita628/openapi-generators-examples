import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon FSx 2018-03-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/fsx/2018-03-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/fsx/2018-03-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
