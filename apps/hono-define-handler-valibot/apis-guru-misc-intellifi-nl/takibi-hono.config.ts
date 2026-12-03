import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Brain Web API 2.23.2+0.gfbc3926.dirty, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/intellifi.nl/2.23.2+0.gfbc3926.dirty/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/intellifi.nl/2.23.2+0.gfbc3926.dirty/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
