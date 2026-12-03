import { defineConfig } from 'takibi-hono/config'

// AWS WAF 2015-08-24, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/waf/2015-08-24/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/waf/2015-08-24/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
