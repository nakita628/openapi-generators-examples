import { defineConfig } from 'takibi-hono/config'

// AWS Network Firewall 2020-11-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/network-firewall/2020-11-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/network-firewall/2020-11-12/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
