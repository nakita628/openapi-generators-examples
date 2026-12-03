import { defineConfig } from 'takibi-hono/config'

// tmdb-api 3, official OpenAPI spec:
// https://developer.themoviedb.org/openapi/tmdb-api.json
export default defineConfig({ input: 'https://developer.themoviedb.org/openapi/tmdb-api.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
