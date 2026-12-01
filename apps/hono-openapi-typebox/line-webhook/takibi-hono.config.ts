import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/line-webhook.yaml', schema: 'typebox', openapi: true })
