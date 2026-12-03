import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // API Reference - Ideal Postcodes 3.7.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ideal-postcodes.co.uk/3.7.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ideal-postcodes.co.uk/3.7.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
