import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Route 53 Domains 2014-05-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/route53domains/2014-05-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/route53domains/2014-05-15/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
