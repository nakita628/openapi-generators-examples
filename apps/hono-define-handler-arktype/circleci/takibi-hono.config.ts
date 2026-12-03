import { defineConfig } from 'takibi-hono/config'

// CircleCI API v2, official OpenAPI spec:
// https://circleci.com/api/v2/openapi.json
export default defineConfig({ input: 'https://circleci.com/api/v2/openapi.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
