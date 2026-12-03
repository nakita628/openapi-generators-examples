import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // KeyServ 1.4.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/keyserv.solutions/1.4.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/keyserv.solutions/1.4.5/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
