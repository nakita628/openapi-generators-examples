import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon AppConfig 2019-10-09, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/appconfig/2019-10-09/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/appconfig/2019-10-09/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
