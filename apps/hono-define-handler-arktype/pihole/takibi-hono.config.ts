import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Pi-hole API 6.0, official OpenAPI spec:
  // https://github.com/pi-hole/FTL/blob/2a0fcb7421d84d065f4501eb226d2775d3767011/src/api/docs/content/specs/main.yaml
  input: 'https://raw.githubusercontent.com/pi-hole/FTL/master/src/api/docs/content/specs/main.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
