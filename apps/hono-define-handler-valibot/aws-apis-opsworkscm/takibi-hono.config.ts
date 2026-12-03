import { defineConfig } from 'takibi-hono/config'

// AWS OpsWorks CM 2016-11-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/opsworkscm/2016-11-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/opsworkscm/2016-11-01/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
