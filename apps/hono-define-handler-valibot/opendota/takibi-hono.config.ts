import { defineConfig } from 'takibi-hono/config'

// OpenDota API 31.1.1, official OpenAPI spec:
// https://api.opendota.com/api
export default defineConfig({ input: 'https://api.opendota.com/api', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
