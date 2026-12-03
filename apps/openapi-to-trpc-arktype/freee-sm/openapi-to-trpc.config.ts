import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({ input: '../../../openapi/freee-sm.yaml', schema: 'arktype' })
