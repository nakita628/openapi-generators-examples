import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({ input: '../../../openapi/line-webhook.yaml', schema: 'arktype' })
