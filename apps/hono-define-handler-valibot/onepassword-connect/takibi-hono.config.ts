import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // 1Password Connect 1.7.1, official OpenAPI spec:
  // https://github.com/1password/connect/blob/420a61d55b8744b3732afa65f340ab5629526190/docs/openapi/spec.yaml
  input: 'https://raw.githubusercontent.com/1password/connect/main/docs/openapi/spec.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
