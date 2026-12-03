import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Prowlarr 1.0.0, official OpenAPI spec:
  // https://github.com/Prowlarr/Prowlarr/blob/7f0f5c68177f075ed83d9347965f0187ea9f5a26/src/Prowlarr.Api.V1/openapi.json
  input: 'https://raw.githubusercontent.com/Prowlarr/Prowlarr/develop/src/Prowlarr.Api.V1/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
