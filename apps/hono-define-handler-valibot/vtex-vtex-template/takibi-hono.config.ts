import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Pets Api 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/vtex.local/VTEX_TEMPLATE/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/vtex.local/VTEX_TEMPLATE/1.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
