import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // HERE Tracking 2.1.191, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/here.com/tracking/2.1.191/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/here.com/tracking/2.1.191/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
