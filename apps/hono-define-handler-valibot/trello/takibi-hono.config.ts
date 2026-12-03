import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Trello REST API 0.0.1, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/trello/swagger.v3.json
  input: 'https://developer.atlassian.com/cloud/trello/swagger.v3.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
