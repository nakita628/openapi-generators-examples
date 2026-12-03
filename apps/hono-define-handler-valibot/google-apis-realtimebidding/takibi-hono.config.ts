import { defineConfig } from 'takibi-hono/config'

// Real-time Bidding API v1alpha, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/realtimebidding/v1alpha/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/realtimebidding/v1alpha/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
