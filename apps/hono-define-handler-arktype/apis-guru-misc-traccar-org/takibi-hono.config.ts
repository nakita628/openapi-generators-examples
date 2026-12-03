import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Traccar 5.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/traccar.org/5.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/traccar.org/5.6/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
