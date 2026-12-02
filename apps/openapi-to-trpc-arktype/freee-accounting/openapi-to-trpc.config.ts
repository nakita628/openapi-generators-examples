import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({ input: '../../../openapi/freee-accounting.json', schema: 'arktype' })
