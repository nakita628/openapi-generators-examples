import { defineConfig } from 'takibi-hono/config'

// Disputes API 30, official OpenAPI spec:
// https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/DisputeService-v30.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/DisputeService-v30.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
