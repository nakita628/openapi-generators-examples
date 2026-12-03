import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // ID4i API 1.0.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/id4i.de/1.0.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/id4i.de/1.0.2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
