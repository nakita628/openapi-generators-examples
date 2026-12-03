import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Appflow 2020-08-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/appflow/2020-08-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/appflow/2020-08-23/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
