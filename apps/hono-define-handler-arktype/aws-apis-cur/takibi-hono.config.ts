import { defineConfig } from 'takibi-hono/config'

// AWS Cost and Usage Report Service 2017-01-06, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/cur/2017-01-06/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/cur/2017-01-06/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
