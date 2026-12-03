import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Rat Genome Database REST API 1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mcw.edu/1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mcw.edu/1.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
