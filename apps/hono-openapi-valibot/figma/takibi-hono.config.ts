import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/figma.yaml', schema: 'valibot', openapi: true })
