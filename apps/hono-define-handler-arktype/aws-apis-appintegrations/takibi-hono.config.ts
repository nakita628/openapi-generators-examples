import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon AppIntegrations Service 2020-07-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/appintegrations/2020-07-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/appintegrations/2020-07-29/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
