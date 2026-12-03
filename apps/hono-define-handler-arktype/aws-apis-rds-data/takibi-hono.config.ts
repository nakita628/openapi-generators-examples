import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS RDS DataService 2018-08-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/rds-data/2018-08-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/rds-data/2018-08-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
