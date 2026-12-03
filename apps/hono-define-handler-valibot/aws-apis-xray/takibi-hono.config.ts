import { defineConfig } from 'takibi-hono/config'

// AWS X-Ray 2016-04-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/xray/2016-04-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/xray/2016-04-12/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
