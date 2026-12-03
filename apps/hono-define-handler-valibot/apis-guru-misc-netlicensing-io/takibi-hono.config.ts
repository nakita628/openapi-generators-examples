import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Labs64 NetLicensing RESTful API Test Center 2.x, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/netlicensing.io/2.x/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/netlicensing.io/2.x/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
