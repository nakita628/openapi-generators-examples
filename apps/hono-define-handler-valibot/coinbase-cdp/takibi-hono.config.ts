import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Coinbase Developer Platform APIs 2.0.0, official OpenAPI spec:
  // https://github.com/coinbase/cdp-sdk/blob/b770a97747201919ccab47aeae5fd9ec2d0a3212/openapi.yaml
  input: 'https://raw.githubusercontent.com/coinbase/cdp-sdk/main/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
