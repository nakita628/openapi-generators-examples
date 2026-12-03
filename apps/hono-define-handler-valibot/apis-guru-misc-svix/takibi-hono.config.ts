import { defineConfig } from 'takibi-hono/config'

// Svix API 1.4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/svix.com/1.4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/svix.com/1.4/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
