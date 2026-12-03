import { defineConfig } from 'takibi-hono/config'

// The Mercure protocol 0.3.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mercure.local/0.3.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mercure.local/0.3.2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
