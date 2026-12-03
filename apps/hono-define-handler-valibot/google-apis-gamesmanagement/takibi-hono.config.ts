import { defineConfig } from 'takibi-hono/config'

// Google Play Game Management v1management, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/gamesManagement/v1management/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/gamesManagement/v1management/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
