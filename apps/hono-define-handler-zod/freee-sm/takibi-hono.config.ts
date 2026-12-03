import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/freee-sm.yaml', schema: 'zod', defineHandler: { output: 'src/routes.ts', template: true } })
