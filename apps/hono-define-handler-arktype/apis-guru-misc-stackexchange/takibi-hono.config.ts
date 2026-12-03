import { defineConfig } from 'takibi-hono/config'

// StackExchange 2.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/stackexchange.com/2.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/stackexchange.com/2.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
