import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Directus 10, official OpenAPI spec:
  // https://github.com/directus/directus/blob/d1ce52c68d5d14a1c1ed3000f95e707231de89ab/packages/specs/src/openapi.yaml
  input: 'https://raw.githubusercontent.com/directus/directus/main/packages/specs/src/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
