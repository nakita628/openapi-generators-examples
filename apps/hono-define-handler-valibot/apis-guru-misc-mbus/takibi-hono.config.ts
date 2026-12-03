import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // M-Bus HTTPD API 0.3.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mbus.local/0.3.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mbus.local/0.3.5/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
