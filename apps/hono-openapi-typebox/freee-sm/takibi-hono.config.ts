import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/freee-sm.yaml', schema: 'typebox', openapi: true })
