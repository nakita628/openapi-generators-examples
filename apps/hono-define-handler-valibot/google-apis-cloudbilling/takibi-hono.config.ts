import { defineConfig } from 'takibi-hono/config'

// Cloud Billing API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/cloudbilling/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudbilling/v1beta/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
