import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon WorkLink 2018-09-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/worklink/2018-09-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/worklink/2018-09-25/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
