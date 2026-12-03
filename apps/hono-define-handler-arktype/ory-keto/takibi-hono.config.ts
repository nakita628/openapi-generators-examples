import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Ory Keto API, official OpenAPI spec:
  // https://github.com/ory/keto/blob/f50b4892b31d01d736720c7ec358db9a1bd3e724/spec/api.json
  input: 'https://raw.githubusercontent.com/ory/keto/master/spec/api.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
