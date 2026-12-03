import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // spreed-full 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/spreed/blob/49e3dd4532ca53d9de15f31f23e33b2abb395954/openapi-full.json
  input: 'https://raw.githubusercontent.com/nextcloud/spreed/main/openapi-full.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
