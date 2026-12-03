import { defineConfig } from 'takibi-hono/config'

// Google Play Game Services Publishing API v1configuration, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/gamesConfiguration/v1configuration/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/gamesConfiguration/v1configuration/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
