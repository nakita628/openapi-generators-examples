import { Elysia, t } from 'elysia'
import { OpenapiYamlModel } from './model'

export const openapiYaml = new Elysia().get('/openapi.yaml', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 304: t.Void() },
  detail: {
    tags: ['server'],
    summary: 'Get the OpenAPI document (YAML)',
    description:
      'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
    operationId: 'getOpenAPISpecYAML',
  },
})
