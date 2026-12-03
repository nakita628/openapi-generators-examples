import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Neutrino API 3.6.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/neutrinoapi.net/3.6.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/neutrinoapi.net/3.6.3/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
