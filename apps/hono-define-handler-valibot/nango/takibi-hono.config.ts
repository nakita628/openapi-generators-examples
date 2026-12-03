import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Nango API 1.0.0, official OpenAPI spec:
  // https://github.com/NangoHQ/nango/blob/fb34879ca0725a473d78a6af6073e04a1214377a/docs/spec.yaml
  input: 'https://raw.githubusercontent.com/NangoHQ/nango/master/docs/spec.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
