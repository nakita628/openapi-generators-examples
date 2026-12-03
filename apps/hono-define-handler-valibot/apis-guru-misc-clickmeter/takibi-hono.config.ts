import { defineConfig } from 'takibi-hono/config'

// ClickMeter API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/clickmeter.com/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/clickmeter.com/v2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
