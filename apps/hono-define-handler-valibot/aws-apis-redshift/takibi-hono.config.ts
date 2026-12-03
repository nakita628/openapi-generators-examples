import { defineConfig } from 'takibi-hono/config'

// Amazon Redshift 2012-12-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/redshift/2012-12-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/redshift/2012-12-01/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
