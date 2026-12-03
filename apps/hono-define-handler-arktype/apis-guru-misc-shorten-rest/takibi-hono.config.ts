import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Shorten.REST API Documentation 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/shorten.rest/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/shorten.rest/1.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
