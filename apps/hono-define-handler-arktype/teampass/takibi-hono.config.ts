import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // TeamPass REST API 1, official OpenAPI spec:
  // https://github.com/nilsteampassnet/TeamPass/blob/c4f89c06f792aa996605fd1ea2af29ec7ed143ea/app/api/openapi.json
  input: 'https://raw.githubusercontent.com/nilsteampassnet/TeamPass/master/app/api/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
