import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CircleCI API v2, official OpenAPI spec:
  // https://circleci.com/api/v2/openapi.json
  input: 'https://circleci.com/api/v2/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
