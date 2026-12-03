import { defineConfig } from 'takibi-hono/config'

// NamSor API v2 2.0.24, official OpenAPI spec:
// https://api.apis.guru/v2/specs/namsor.com/2.0.24/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/namsor.com/2.0.24/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
