import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Veteran Confirmation 0.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/va.gov/confirmation/0.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/va.gov/confirmation/0.0.1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
