import { Elysia } from 'elysia'
import { OpenapiJsonModel } from './model'

export const openapiJson = new Elysia().get('/openapi.json', () => { throw new Error('Not implemented') }, {
  response: { 200: OpenapiJsonModel.getOpenapiJsonResponse200 },
  detail: { tags: [], summary: 'Get OpenAPI specification', operationId: 'getOpenapi.json' },
})
