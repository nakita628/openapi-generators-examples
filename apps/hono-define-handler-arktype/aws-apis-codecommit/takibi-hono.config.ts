import { defineConfig } from 'takibi-hono/config'

// AWS CodeCommit 2015-04-13, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codecommit/2015-04-13/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codecommit/2015-04-13/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
