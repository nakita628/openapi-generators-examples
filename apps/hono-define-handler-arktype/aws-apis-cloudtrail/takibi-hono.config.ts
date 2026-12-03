import { defineConfig } from 'takibi-hono/config'

// AWS CloudTrail 2013-11-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/cloudtrail/2013-11-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/cloudtrail/2013-11-01/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
