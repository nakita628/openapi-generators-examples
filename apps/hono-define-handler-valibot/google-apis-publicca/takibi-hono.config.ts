import { defineConfig } from 'takibi-hono/config'

// Public Certificate Authority API v1beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/publicca/v1beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/publicca/v1beta1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
