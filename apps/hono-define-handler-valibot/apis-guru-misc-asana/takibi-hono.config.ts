import { defineConfig } from 'takibi-hono/config'

// Asana 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/asana.com/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/asana.com/1.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
