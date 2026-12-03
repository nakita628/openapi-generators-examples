import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // MIMIC REST API 21.00, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gambitcomm.local/mimic/21.00/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gambitcomm.local/mimic/21.00/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
