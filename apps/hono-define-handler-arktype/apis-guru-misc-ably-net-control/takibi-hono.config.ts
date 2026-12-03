import { defineConfig } from 'takibi-hono/config'

// Control API v1 1.0.14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ably.net/control/1.0.14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ably.net/control/1.0.14/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
