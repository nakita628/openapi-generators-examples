import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Neblio REST API Suite 1.3.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nebl.io/1.3.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nebl.io/1.3.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
