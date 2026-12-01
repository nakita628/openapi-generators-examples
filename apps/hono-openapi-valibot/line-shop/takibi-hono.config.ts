import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/line-shop.yaml', schema: 'valibot', openapi: true })
