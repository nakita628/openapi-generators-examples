import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Performance Insights 2018-02-27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/pi/2018-02-27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/pi/2018-02-27/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
