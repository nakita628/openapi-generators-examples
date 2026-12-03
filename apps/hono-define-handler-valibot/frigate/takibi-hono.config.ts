import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // 0.1.0, official OpenAPI spec:
  // https://github.com/blakeblackshear/frigate/blob/31038a9e14a61821420934ca8615c4f037bad21c/docs/static/frigate-api.yaml
  input: 'https://raw.githubusercontent.com/blakeblackshear/frigate/dev/docs/static/frigate-api.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
