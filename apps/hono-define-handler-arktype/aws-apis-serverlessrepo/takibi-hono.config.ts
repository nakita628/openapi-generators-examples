import { defineConfig } from 'takibi-hono/config'

// AWSServerlessApplicationRepository 2017-09-08, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/serverlessrepo/2017-09-08/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/serverlessrepo/2017-09-08/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
