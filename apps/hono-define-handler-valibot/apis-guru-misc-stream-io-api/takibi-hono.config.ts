import { defineConfig } from 'takibi-hono/config'

// Stream Chat API v79.19.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/stream-io-api.com/v79.19.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/stream-io-api.com/v79.19.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
