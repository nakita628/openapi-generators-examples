import { defineConfig } from 'takibi-hono/config'

// Gravity API 1.1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amentum.space/gravity/1.1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amentum.space/gravity/1.1.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
