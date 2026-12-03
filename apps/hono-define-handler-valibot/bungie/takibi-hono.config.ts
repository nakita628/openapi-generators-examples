import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Bungie.Net API 2.21.9, official OpenAPI spec:
  // https://github.com/bungie-net/api/blob/64a68bdfb2fbf57bd2fa6f75d6899d1240f4ca27/openapi.json
  input: 'https://raw.githubusercontent.com/bungie-net/api/master/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
