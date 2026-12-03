import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Komga API 1.30.2, official OpenAPI spec:
  // https://github.com/gotson/komga/blob/7d089308e120b39adcb6aca1a50f19bb41494a76/komga/docs/openapi.json
  input: 'https://raw.githubusercontent.com/gotson/komga/master/komga/docs/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
