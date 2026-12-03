import { defineConfig } from 'takibi-hono/config'

// Mailscript 0.4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mailscript.com/0.4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mailscript.com/0.4.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
