import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Vimeo API 3.4, official OpenAPI spec:
  // https://github.com/vimeo/openapi/blob/febb90093551f9e00571c5c25230df08e9af78dd/api.yaml
  input: 'https://raw.githubusercontent.com/vimeo/openapi/master/api.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
