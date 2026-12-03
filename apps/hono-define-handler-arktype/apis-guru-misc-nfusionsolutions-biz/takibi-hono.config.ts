import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // nFusion Solutions Market Data API 1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nfusionsolutions.biz/1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nfusionsolutions.biz/1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
