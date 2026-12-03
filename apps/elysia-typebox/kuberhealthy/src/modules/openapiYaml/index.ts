import { Elysia, t } from 'elysia'
import { OpenapiYamlModel } from './model'

export const openapiYaml = new Elysia().get('/openapi.yaml', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'Get OpenAPI specification', operationId: 'getOpenapi.yaml' },
})
