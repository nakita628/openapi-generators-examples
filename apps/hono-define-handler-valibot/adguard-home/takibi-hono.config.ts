import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AdGuard Home 1.0.0, official OpenAPI spec:
  // https://github.com/AdguardTeam/AdGuardHome/blob/ab8364d022eda9e07eaa4b32fbacd418aab3207a/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/AdguardTeam/AdGuardHome/master/openapi/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
