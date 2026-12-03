import { defineConfig } from 'takibi-hono/config'

// AWS SecurityHub 2018-10-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/securityhub/2018-10-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/securityhub/2018-10-26/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
