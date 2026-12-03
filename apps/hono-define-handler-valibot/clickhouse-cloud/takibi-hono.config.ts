import { defineConfig } from 'takibi-hono/config'

// OpenAPI spec for ClickHouse Cloud 1.0, official OpenAPI spec:
// https://api.clickhouse.cloud/v1
export default defineConfig({ input: 'https://api.clickhouse.cloud/v1', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
