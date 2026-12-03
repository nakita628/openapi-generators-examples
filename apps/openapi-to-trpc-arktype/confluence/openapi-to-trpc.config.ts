import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // The Confluence Cloud REST API 1.0.0, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/confluence/swagger.v3.json
  input: 'https://developer.atlassian.com/cloud/confluence/swagger.v3.json',
  schema: 'arktype',
})
