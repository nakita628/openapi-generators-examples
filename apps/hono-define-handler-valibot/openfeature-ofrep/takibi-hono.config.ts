import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OpenFeature Remote Evaluation Protocol (OFREP) 0.4.0, official OpenAPI spec:
  // https://github.com/open-feature/protocol/blob/98c4e0de5583c0d79dd938b82975c80125335e92/service/openapi.yaml
  input: 'https://raw.githubusercontent.com/open-feature/protocol/main/service/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
