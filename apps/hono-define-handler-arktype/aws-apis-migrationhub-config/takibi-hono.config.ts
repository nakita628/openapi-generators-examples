import { defineConfig } from 'takibi-hono/config'

// AWS Migration Hub Config 2019-06-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/migrationhub-config/2019-06-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/migrationhub-config/2019-06-30/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
