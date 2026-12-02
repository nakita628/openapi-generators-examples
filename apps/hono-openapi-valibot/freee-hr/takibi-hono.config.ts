import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/freee-hr.json', schema: 'valibot', openapi: true })
