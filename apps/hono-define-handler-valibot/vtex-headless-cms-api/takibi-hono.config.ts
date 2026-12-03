import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // VTEX Headless CMS 0.31.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/vtex.local/Headless-CMS-API/0.31.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/vtex.local/Headless-CMS-API/0.31.2/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
