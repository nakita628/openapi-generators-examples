import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Resource Access Manager 2018-01-04, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ram/2018-01-04/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ram/2018-01-04/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
