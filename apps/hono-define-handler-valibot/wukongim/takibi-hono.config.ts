import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // WuKongIM API 2.0.0, official OpenAPI spec:
  // https://github.com/WuKongIM/WuKongIM/blob/9557e677ab67327714dc752bb5a06985b12b0507/resources/api/openapi.json
  input: 'https://raw.githubusercontent.com/WuKongIM/WuKongIM/main/resources/api/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
