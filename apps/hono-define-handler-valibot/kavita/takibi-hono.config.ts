import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Kavita 0.9.1.24, official OpenAPI spec:
  // https://github.com/Kareadita/Kavita/blob/7fcf1085a5355a8c592d17adcfbb28b69276ae40/openapi.json
  input: 'https://raw.githubusercontent.com/Kareadita/Kavita/develop/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
