import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CIS Automotive API 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/autodealerdata.com/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/autodealerdata.com/1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
