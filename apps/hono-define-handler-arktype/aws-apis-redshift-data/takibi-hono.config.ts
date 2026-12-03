import { defineConfig } from 'takibi-hono/config'

// Redshift Data API Service 2019-12-20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/redshift-data/2019-12-20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/redshift-data/2019-12-20/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
