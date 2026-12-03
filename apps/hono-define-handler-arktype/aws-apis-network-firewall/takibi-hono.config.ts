import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Network Firewall 2020-11-12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/network-firewall/2020-11-12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/network-firewall/2020-11-12/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
