import { defineConfig } from 'takibi-hono/config'

// The Jira Cloud platform REST API 1001.0.0-SNAPSHOT, official OpenAPI spec:
// https://api.apis.guru/v2/specs/atlassian.com/jira/1001.0.0-SNAPSHOT/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/atlassian.com/jira/1001.0.0-SNAPSHOT/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
