import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // LibreTranslate 1.3.9, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/libretranslate.local/1.3.9/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/libretranslate.local/1.3.9/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
