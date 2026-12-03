import { defineConfig } from 'takibi-hono/config'

// Otoroshi Admin API 1.5.0-dev, official OpenAPI spec:
// https://api.apis.guru/v2/specs/maif.local/otoroshi/1.5.0-dev/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/maif.local/otoroshi/1.5.0-dev/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
