import { defineConfig } from 'takibi-hono/config'

// Vimeo API 3.4, official OpenAPI spec:
// https://github.com/vimeo/openapi/blob/febb90093551f9e00571c5c25230df08e9af78dd/api.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/vimeo/openapi/master/api.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
