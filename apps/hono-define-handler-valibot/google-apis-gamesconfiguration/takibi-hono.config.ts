import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Google Play Game Services Publishing API v1configuration, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/gamesConfiguration/v1configuration/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/gamesConfiguration/v1configuration/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
