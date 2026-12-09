import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Color Name API 1.1.0, official OpenAPI spec:
  // https://github.com/meodai/color-name-api/blob/79e740540421701c611c72047efe8aac79c6828f/color-names-v1-OpenAPI.yml
  input: 'https://raw.githubusercontent.com/meodai/color-name-api/main/color-names-v1-OpenAPI.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
