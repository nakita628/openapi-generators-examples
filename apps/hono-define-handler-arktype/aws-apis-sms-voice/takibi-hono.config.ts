import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Pinpoint SMS and Voice Service 2018-09-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sms-voice/2018-09-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sms-voice/2018-09-05/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
