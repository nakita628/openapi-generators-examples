import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Server Migration Service 2016-10-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sms/2016-10-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sms/2016-10-24/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
