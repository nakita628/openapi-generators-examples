import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // webhook_listeners 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/server/blob/8f0475f13a7cedd436314d93374b0b32a34de753/apps/webhook_listeners/openapi.json
  input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/webhook_listeners/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
