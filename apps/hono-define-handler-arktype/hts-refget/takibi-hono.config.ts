import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // refget API 2.0.0, official OpenAPI spec:
  // https://github.com/samtools/hts-specs/blob/510c107ba89aa13113818c9e4fa3071283cb7f7b/pub/refget-openapi.yaml
  input: 'https://raw.githubusercontent.com/samtools/hts-specs/master/pub/refget-openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
