import { defineConfig } from 'takibi-hono/config'

// Google Play Android Developer API v3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/androidpublisher/v3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/androidpublisher/v3/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
