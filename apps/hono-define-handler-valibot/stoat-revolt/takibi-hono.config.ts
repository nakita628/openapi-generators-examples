import { defineConfig } from 'takibi-hono/config'

// Stoat API 0.16.0, official OpenAPI spec:
// https://github.com/stoatchat/javascript-client-api/blob/a7a62830a760606818bc0acc62b28ab348c0d81b/OpenAPI.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/stoatchat/javascript-client-api/main/OpenAPI.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
