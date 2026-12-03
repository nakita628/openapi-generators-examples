import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Gateway 0.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-gateway/0.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-gateway/0.5/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
