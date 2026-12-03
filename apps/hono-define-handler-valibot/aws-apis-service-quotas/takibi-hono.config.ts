import { defineConfig } from 'takibi-hono/config'

// Service Quotas 2019-06-24, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/service-quotas/2019-06-24/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/service-quotas/2019-06-24/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
