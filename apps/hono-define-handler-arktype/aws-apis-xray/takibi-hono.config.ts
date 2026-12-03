import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS X-Ray 2016-04-12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/xray/2016-04-12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/xray/2016-04-12/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
