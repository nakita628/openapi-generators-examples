import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // WikiPathways Webservices 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/wikipathways.org/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/wikipathways.org/1.0/openapi.yaml',
  schema: 'effect', defineHandler: { output: 'src/routes.ts', template: true },
})
