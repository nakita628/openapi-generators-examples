import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // WhatsApp Business API 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/whatsapp.local/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/whatsapp.local/1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
