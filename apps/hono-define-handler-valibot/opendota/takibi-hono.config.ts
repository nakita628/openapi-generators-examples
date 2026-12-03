import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OpenDota API 31.1.1, official OpenAPI spec:
  // https://api.opendota.com/api
  input: 'https://api.opendota.com/api',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
