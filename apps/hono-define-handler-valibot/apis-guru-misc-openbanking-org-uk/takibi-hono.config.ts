import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Open Data API v1.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openbanking.org.uk/v1.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/v1.3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
