import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Aggregators API Service 0.6-99cfdac, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/zeno.fm/0.6-99cfdac/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/zeno.fm/0.6-99cfdac/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
