import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // brainbi 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/brainbi.net/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/brainbi.net/1.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
