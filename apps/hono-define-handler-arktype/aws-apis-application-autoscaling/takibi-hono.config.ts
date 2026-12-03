import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Application Auto Scaling 2016-02-06, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/application-autoscaling/2016-02-06/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/application-autoscaling/2016-02-06/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
