import { defineConfig } from 'openapi-to-trpc'

// Telegram Bot API 5.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/telegram.org/5.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/telegram.org/5.0.0/openapi.yaml', schema: 'arktype' })
