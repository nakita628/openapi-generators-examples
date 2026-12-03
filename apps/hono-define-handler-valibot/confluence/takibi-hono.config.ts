import { defineConfig } from 'takibi-hono/config'

// The Confluence Cloud REST API 1.0.0, official OpenAPI spec:
// https://developer.atlassian.com/cloud/confluence/swagger.v3.json
export default defineConfig({ input: 'https://developer.atlassian.com/cloud/confluence/swagger.v3.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
