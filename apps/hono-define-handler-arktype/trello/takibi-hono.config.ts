import { defineConfig } from 'takibi-hono/config'

// Trello REST API 0.0.1, official OpenAPI spec:
// https://developer.atlassian.com/cloud/trello/swagger.v3.json
export default defineConfig({ input: 'https://developer.atlassian.com/cloud/trello/swagger.v3.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
