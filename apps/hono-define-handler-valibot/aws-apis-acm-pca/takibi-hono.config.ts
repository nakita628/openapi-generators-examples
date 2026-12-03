import { defineConfig } from 'takibi-hono/config'

// AWS Certificate Manager Private Certificate Authority 2017-08-22, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/acm-pca/2017-08-22/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/acm-pca/2017-08-22/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
