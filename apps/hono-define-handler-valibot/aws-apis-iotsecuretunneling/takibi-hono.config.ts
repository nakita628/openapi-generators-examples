import { defineConfig } from 'takibi-hono/config'

// AWS IoT Secure Tunneling 2018-10-05, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iotsecuretunneling/2018-10-05/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotsecuretunneling/2018-10-05/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
