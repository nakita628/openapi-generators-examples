import { defineConfig } from 'takibi-hono/config'

// Bitbucket API 2.0, official OpenAPI spec:
// https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json
export default defineConfig({ input: 'https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
