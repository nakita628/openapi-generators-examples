import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // ticketmaster publish api v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ticketmaster.com/publish/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ticketmaster.com/publish/v2/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
