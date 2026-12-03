import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Dataflow Kit Web Scraper 1.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/dataflowkit.com/1.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/dataflowkit.com/1.3/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
