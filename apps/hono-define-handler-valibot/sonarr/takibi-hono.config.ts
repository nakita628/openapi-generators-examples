import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Sonarr 3.0.0, official OpenAPI spec:
  // https://github.com/Sonarr/Sonarr/blob/03f822c78293981e6e1459fbce59d11476b2107f/src/Sonarr.Api.V3/openapi.json
  input: 'https://raw.githubusercontent.com/Sonarr/Sonarr/develop/src/Sonarr.Api.V3/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
