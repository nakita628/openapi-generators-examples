import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({ input: '../../../openapi/figma.yaml', schema: 'arktype' })
