import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // NetBox API 3.4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/netbox.dev/3.4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/netbox.dev/3.4/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
