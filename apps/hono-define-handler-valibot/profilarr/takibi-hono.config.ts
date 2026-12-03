import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Profilarr API 1.0.0, official OpenAPI spec:
  // https://github.com/Dictionarry-Hub/profilarr/blob/db69167b995cc60be277976dedebbd884a46eca7/src/lib/api/v1.openapi.json
  input: 'https://raw.githubusercontent.com/Dictionarry-Hub/profilarr/develop/src/lib/api/v1.openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
