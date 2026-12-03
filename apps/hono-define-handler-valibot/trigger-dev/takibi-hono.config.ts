import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Trigger.dev API 1.0.0, official OpenAPI spec:
  // https://github.com/triggerdotdev/trigger.dev/blob/17de59a7274a83e25a28103c5758d77bc7490f20/docs/openapi.yml
  input: 'https://raw.githubusercontent.com/triggerdotdev/trigger.dev/main/docs/openapi.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
