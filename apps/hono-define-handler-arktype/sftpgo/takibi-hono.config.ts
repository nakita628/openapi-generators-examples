import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // SFTPGo v2.7.0, official OpenAPI spec:
  // https://github.com/drakkan/sftpgo/blob/b1d9a566d2a1c68769fb8468ad5a041dc0244f39/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/drakkan/sftpgo/main/openapi/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
