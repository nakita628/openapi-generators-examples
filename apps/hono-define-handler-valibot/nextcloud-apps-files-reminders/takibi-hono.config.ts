import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // files_reminders 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/server/blob/8f0475f13a7cedd436314d93374b0b32a34de753/apps/files_reminders/openapi.json
  input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/files_reminders/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
