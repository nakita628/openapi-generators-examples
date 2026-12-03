import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // BioLink API 1.1.14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/monarchinitiative.org/1.1.14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/monarchinitiative.org/1.1.14/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
