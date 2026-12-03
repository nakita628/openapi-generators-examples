import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // nic.at Domainfinder API Documentation 1.1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nic.at/domainfinder/1.1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nic.at/domainfinder/1.1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
