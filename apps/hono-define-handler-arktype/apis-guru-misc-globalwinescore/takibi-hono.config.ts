import { defineConfig } from 'takibi-hono/config'

// GlobalWineScore API Documentation 8234aab51481d37a30757d925b7f4221a659427e, official OpenAPI spec:
// https://api.apis.guru/v2/specs/globalwinescore.com/8234aab51481d37a30757d925b7f4221a659427e/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/globalwinescore.com/8234aab51481d37a30757d925b7f4221a659427e/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
