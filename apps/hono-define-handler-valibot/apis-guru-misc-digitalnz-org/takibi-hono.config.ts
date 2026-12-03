import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // DigitalNZ API 3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/digitalnz.org/3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/digitalnz.org/3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
