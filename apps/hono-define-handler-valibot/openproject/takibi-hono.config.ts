import { defineConfig } from 'takibi-hono/config'

// OpenProject API V3 (Stable) 3, official OpenAPI spec:
// https://github.com/opf/openproject/blob/4fc39c1579ebbefdd4c1fe1f34c2aff9292c789a/docs/api/apiv3/openapi-spec.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/opf/openproject/dev/docs/api/apiv3/openapi-spec.yml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
