import { defineConfig } from 'takibi-hono/config'

// Visual Crossing Weather API 4.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/visualcrossing.com/weather/4.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/visualcrossing.com/weather/4.6/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
