import { defineConfig } from 'takibi-hono/config'

// Intelligent Search API 0.1.12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/vtex.local/Intelligent-Search-API/0.1.12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/vtex.local/Intelligent-Search-API/0.1.12/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
