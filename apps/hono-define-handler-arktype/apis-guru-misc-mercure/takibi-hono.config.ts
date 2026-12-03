import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // The Mercure protocol 0.3.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mercure.local/0.3.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mercure.local/0.3.2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
