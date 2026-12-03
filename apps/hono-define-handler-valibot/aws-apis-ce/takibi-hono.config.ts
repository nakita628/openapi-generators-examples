import { defineConfig } from 'takibi-hono/config'

// AWS Cost Explorer Service 2017-10-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ce/2017-10-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ce/2017-10-25/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
