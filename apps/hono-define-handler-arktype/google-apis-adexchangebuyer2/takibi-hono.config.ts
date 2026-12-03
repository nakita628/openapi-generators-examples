import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Ad Exchange Buyer API II v2beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/adexchangebuyer2/v2beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/adexchangebuyer2/v2beta1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
