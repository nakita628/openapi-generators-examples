import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Readarr 1.0.0, official OpenAPI spec:
  // https://github.com/Readarr/Readarr/blob/0b79d3000d4e5f8425f499970b0190e2c421fceb/src/Readarr.Api.V1/openapi.json
  input: 'https://raw.githubusercontent.com/Readarr/Readarr/develop/src/Readarr.Api.V1/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
