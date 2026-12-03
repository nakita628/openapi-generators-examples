import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Location Service 2020-11-19, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/location/2020-11-19/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/location/2020-11-19/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
