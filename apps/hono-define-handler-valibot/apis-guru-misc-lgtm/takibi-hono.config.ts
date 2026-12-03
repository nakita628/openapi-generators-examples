import { defineConfig } from 'takibi-hono/config'

// LGTM API specification v1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/lgtm.com/v1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/lgtm.com/v1.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
