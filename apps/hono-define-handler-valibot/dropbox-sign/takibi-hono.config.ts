import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Dropbox Sign API 3.0.0, official OpenAPI spec:
  // https://github.com/hellosign/hellosign-openapi/blob/3479041f4d245a187a093fca029ec99eb54a2b63/openapi-fern.yaml
  input: 'https://raw.githubusercontent.com/hellosign/hellosign-openapi/main/openapi-fern.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
