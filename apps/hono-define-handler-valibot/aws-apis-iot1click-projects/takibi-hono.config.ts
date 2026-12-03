import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS IoT 1-Click Projects Service 2018-05-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iot1click-projects/2018-05-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iot1click-projects/2018-05-14/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
