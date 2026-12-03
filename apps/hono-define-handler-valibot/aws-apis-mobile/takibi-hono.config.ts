import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Mobile 2017-07-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mobile/2017-07-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mobile/2017-07-01/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
