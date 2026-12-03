import { defineConfig } from 'takibi-hono/config'

// AWS Migration Hub 2017-05-31, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/AWSMigrationHub/2017-05-31/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/AWSMigrationHub/2017-05-31/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
