import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Bitbucket API 2.0, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json
  input: 'https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
