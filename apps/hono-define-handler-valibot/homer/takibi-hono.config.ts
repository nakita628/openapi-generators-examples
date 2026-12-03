import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Homer Next-Gen API 4.0.2-draft, official OpenAPI spec:
  // https://github.com/sipcapture/homer/blob/e4d2c5163a6b3fc611be9ffff94a7bc5537f7d80/docs/openapi.yaml
  input: 'https://raw.githubusercontent.com/sipcapture/homer/homer11/docs/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
