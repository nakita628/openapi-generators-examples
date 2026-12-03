import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Spotify Web API with fixes and improvements from sonallux 2023.2.27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/spotify.com/sonallux/2023.2.27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/spotify.com/sonallux/2023.2.27/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
