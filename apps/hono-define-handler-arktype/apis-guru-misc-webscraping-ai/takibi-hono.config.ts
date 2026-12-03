import { defineConfig } from 'takibi-hono/config'

// WebScraping.AI 2.0.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/webscraping.ai/2.0.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/webscraping.ai/2.0.7/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
