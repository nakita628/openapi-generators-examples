import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Builder API 1.0.0, official OpenAPI spec:
  // https://github.com/baptisteArno/typebot.io/blob/532c83e78cf2ad3c7b86e7db847456609e363213/apps/docs/openapi/builder.json
  input: 'https://raw.githubusercontent.com/baptisteArno/typebot.io/main/apps/docs/openapi/builder.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
