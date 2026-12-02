import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/freee-accounting.json', schema: 'valibot', openapi: true })
