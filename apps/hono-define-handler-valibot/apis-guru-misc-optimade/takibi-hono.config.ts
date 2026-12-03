import { defineConfig } from 'takibi-hono/config'

// OPTIMADE API 1.1.0~develop, official OpenAPI spec:
// https://api.apis.guru/v2/specs/optimade.local/1.1.0~develop/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/optimade.local/1.1.0~develop/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
