import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Systems Manager Incident Manager 2018-05-10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ssm-incidents/2018-05-10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ssm-incidents/2018-05-10/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
