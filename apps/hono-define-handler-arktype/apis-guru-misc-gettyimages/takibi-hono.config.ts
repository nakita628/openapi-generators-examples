import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Getty Images 3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gettyimages.com/3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gettyimages.com/3/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
