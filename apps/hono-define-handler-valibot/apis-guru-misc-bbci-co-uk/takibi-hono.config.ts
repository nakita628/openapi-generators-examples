import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // BBC iPlayer Business Layer 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/bbci.co.uk/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/bbci.co.uk/1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
