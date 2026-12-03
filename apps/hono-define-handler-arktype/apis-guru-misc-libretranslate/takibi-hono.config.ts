import { defineConfig } from 'takibi-hono/config'

// LibreTranslate 1.3.9, official OpenAPI spec:
// https://api.apis.guru/v2/specs/libretranslate.local/1.3.9/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/libretranslate.local/1.3.9/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
