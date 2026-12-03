import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Jikan API 4.0.0, official OpenAPI spec:
  // https://github.com/jikan-me/jikan-rest/blob/1e33a79bcc9161f1831e4428004e110c67a48676/storage/api-docs/api-docs.json
  input: 'https://raw.githubusercontent.com/jikan-me/jikan-rest/master/storage/api-docs/api-docs.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
