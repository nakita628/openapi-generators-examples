import { defineConfig } from 'takibi-hono/config'

// Blockbook API 2.0.0-draft, official OpenAPI spec:
// https://github.com/trezor/blockbook/blob/5c6ab95f0454139a9cddc99165ca18f09aa9e651/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/trezor/blockbook/master/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
