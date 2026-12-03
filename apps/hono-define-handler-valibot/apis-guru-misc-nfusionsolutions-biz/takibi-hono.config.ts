import { defineConfig } from 'takibi-hono/config'

// nFusion Solutions Market Data API 1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/nfusionsolutions.biz/1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/nfusionsolutions.biz/1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
