import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Twitch API Swagger UI (Unofficial) helix, official OpenAPI spec:
  // https://github.com/DmitryScaletta/twitch-api-swagger/blob/4cac094089365655285267464d88d8d6e8c0eb97/openapi.json
  input: 'https://raw.githubusercontent.com/DmitryScaletta/twitch-api-swagger/main/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
