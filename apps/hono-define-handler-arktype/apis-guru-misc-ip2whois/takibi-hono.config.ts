import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // IP2WHOIS Domain Lookup 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ip2whois.com/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ip2whois.com/1.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
