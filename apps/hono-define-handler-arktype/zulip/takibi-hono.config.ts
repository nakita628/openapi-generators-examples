import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Zulip REST API 1.0.0, official OpenAPI spec:
  // https://github.com/zulip/zulip/blob/cc4aa708846ae3ecabb57449e57ad08860986a12/zerver/openapi/zulip.yaml
  input: 'https://raw.githubusercontent.com/zulip/zulip/main/zerver/openapi/zulip.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
