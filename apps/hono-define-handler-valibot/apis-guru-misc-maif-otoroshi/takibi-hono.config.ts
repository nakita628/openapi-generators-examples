import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Otoroshi Admin API 1.5.0-dev, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/maif.local/otoroshi/1.5.0-dev/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/maif.local/otoroshi/1.5.0-dev/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
