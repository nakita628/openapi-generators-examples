import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/figma.yaml', schema: 'zod', defineHandler: { output: 'src/routes.ts', template: true } })
