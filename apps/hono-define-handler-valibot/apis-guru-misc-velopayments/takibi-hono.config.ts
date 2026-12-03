import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Velo Payments APIs 2.34.63, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
