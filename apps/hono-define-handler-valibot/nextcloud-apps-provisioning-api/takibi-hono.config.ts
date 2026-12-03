import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // provisioning_api-full 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/server/blob/8f0475f13a7cedd436314d93374b0b32a34de753/apps/provisioning_api/openapi-full.json
  input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/provisioning_api/openapi-full.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
