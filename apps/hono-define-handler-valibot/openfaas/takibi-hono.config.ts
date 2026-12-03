import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OpenFaaS API Gateway 0.8.12, official OpenAPI spec:
  // https://github.com/openfaas/faas/blob/eb29c060bda6c2de3df83ca62f7ff6dedca9db23/api-docs/spec.openapi.yml
  input: 'https://raw.githubusercontent.com/openfaas/faas/master/api-docs/spec.openapi.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
