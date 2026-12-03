import { defineConfig } from 'takibi-hono/config'

// api.video 1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/api.video/1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/api.video/1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
