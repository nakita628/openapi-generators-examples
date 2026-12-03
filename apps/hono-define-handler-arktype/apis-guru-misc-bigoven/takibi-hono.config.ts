import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // 1,000,000+ Recipe and Grocery List API (v2) partner, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/bigoven.com/partner/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/bigoven.com/partner/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
