import { defineConfig } from 'takibi-hono/config'

// PagerDuty API 2.0.0, official OpenAPI spec:
// https://github.com/PagerDuty/api-schema/blob/229d990fd0c8916df2254340088a3e559afc055e/reference/REST/openapiv3.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
