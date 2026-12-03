import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Access Analyzer 2019-11-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/accessanalyzer/2019-11-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/accessanalyzer/2019-11-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
