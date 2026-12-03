import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS IoT Secure Tunneling 2018-10-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotsecuretunneling/2018-10-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotsecuretunneling/2018-10-05/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
