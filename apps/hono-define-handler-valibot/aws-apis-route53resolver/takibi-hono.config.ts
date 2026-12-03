import { defineConfig } from 'takibi-hono/config'

// Amazon Route 53 Resolver 2018-04-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/route53resolver/2018-04-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/route53resolver/2018-04-01/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
