import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/line-webhook.yaml', schema: 'effect', defineHandler: { output: 'src/routes.ts', template: true } })
