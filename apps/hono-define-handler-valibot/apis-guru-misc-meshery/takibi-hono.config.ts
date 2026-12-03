import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Meshery API. 0.4.27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/meshery.local/0.4.27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/meshery.local/0.4.27/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
