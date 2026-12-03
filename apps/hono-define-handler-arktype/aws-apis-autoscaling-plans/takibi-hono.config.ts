import { defineConfig } from 'takibi-hono/config'

// AWS Auto Scaling Plans 2018-01-06, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/autoscaling-plans/2018-01-06/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/autoscaling-plans/2018-01-06/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
