import { defineConfig } from 'takibi-hono/config'

// Fun Generators API 1.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fungenerators.com/riddle/1.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fungenerators.com/riddle/1.5/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
