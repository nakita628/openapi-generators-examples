import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Issue Tracking API 9.3.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apideck.com/issue-tracking/9.3.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apideck.com/issue-tracking/9.3.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
