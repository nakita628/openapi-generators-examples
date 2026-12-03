import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Owncast APIs 0.2.4, official OpenAPI spec:
  // https://github.com/owncast/owncast/blob/b8e5c4b019f7fb7d264df0c140a4ea439e93ef50/openapi.yaml
  input: 'https://raw.githubusercontent.com/owncast/owncast/develop/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
