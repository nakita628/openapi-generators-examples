import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Riot API f11a6ec7a4e117eac0a1997e9bda89bd6a5d52bf, official OpenAPI spec:
  // https://github.com/MingweiSamuel/riotapi-schema/blob/b3fdd3f814fa15f97dc4e3b84de64aa7fa9c454b/openapi-3.0.0.json
  input: 'https://raw.githubusercontent.com/MingweiSamuel/riotapi-schema/gh-pages/openapi-3.0.0.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
