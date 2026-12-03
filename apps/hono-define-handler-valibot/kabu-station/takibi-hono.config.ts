import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // kabuステーションAPI 1.5, official OpenAPI spec:
  // https://github.com/kabucom/kabusapi/blob/89543902e6718eb8078aba324b781f64558e5d05/reference/kabu_STATION_API.yaml
  input: 'https://raw.githubusercontent.com/kabucom/kabusapi/master/reference/kabu_STATION_API.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
