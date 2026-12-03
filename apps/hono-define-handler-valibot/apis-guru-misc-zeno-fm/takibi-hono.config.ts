import { defineConfig } from 'takibi-hono/config'

// Aggregators API Service 0.6-99cfdac, official OpenAPI spec:
// https://api.apis.guru/v2/specs/zeno.fm/0.6-99cfdac/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/zeno.fm/0.6-99cfdac/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
