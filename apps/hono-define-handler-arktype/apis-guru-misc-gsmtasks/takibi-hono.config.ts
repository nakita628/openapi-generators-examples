import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // GSMTasks Project API 2.4.13, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gsmtasks.com/2.4.13/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gsmtasks.com/2.4.13/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
