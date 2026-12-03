import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // WebScraping.AI 2.0.7, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/webscraping.ai/2.0.7/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/webscraping.ai/2.0.7/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
