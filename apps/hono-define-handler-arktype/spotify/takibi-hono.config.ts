import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Spotify Web API with fixes and improvements from sonallux 2026.5.31, official OpenAPI spec:
  // https://github.com/sonallux/spotify-web-api/blob/f02c40936c591459617491c62fef0b555b8fd63e/fixed-spotify-open-api.yml
  input: 'https://raw.githubusercontent.com/sonallux/spotify-web-api/main/fixed-spotify-open-api.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
