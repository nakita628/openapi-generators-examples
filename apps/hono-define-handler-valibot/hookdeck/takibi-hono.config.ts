import { defineConfig } from 'takibi-hono/config'

// Hookdeck Admin REST API 1.0.0, official OpenAPI spec:
// https://github.com/hookdeck/hookdeck-api-schema/blob/b1daf8b8f817f4e5d5f416e6ffb99e5a5caeee73/openapi.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/hookdeck/hookdeck-api-schema/main/openapi.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
