import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Service Management Public REST API 1001.0.0-SNAPSHOT-fdede1109e2d0cab741e6895506e4801abde54ad, official OpenAPI spec:
  // https://dac-static.atlassian.com/cloud/jira/service-desk/swagger.v3.json
  input: 'https://dac-static.atlassian.com/cloud/jira/service-desk/swagger.v3.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
