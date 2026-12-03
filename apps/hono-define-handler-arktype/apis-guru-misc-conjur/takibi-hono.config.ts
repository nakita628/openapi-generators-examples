import { defineConfig } from 'takibi-hono/config'

// Conjur 5.3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/conjur.local/5.3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/conjur.local/5.3.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
