import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // workflowengine-full 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/server/blob/8f0475f13a7cedd436314d93374b0b32a34de753/apps/workflowengine/openapi-full.json
  input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/workflowengine/openapi-full.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
