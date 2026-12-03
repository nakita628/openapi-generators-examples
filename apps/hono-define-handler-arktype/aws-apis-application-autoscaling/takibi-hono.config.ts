import { defineConfig } from 'takibi-hono/config'

// Application Auto Scaling 2016-02-06, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/application-autoscaling/2016-02-06/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/application-autoscaling/2016-02-06/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
