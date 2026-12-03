import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS MediaTailor 2018-04-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediatailor/2018-04-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediatailor/2018-04-23/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
