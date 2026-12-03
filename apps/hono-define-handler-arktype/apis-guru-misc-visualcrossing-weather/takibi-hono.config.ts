import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Visual Crossing Weather API 4.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/visualcrossing.com/weather/4.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/visualcrossing.com/weather/4.6/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
