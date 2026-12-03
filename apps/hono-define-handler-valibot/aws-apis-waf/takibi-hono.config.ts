import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS WAF 2015-08-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/waf/2015-08-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/waf/2015-08-24/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
