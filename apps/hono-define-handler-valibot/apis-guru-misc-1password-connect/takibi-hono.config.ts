import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // 1Password Connect 1.5.7, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/1password.local/connect/1.5.7/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/1password.local/connect/1.5.7/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
