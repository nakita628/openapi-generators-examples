import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Data Lifecycle Manager 2018-01-12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/dlm/2018-01-12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/dlm/2018-01-12/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
