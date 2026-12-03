import { defineConfig } from 'takibi-hono/config'

// Platform API 1.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ably.io/platform/1.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ably.io/platform/1.1.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
