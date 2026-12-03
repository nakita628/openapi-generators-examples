import { defineConfig } from 'takibi-hono/config'

// App Store Connect API 1.4.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apple.com/app-store-connect/1.4.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apple.com/app-store-connect/1.4.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
