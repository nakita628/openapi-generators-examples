import { defineConfig } from 'takibi-hono/config'

// AWS RDS DataService 2018-08-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/rds-data/2018-08-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/rds-data/2018-08-01/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
