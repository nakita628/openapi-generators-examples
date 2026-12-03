import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // tmdb-api 3, official OpenAPI spec:
  // https://developer.themoviedb.org/openapi/tmdb-api.json
  input: 'https://developer.themoviedb.org/openapi/tmdb-api.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
