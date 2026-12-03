import { Elysia } from 'elysia'
import { OpenapiJsonModel } from './model'

export const openapiJson = new Elysia().get('/openapi.json', () => { throw new Error('Not implemented') }, {
  response: { 200: OpenapiJsonModel.openapiSpecResponse200 },
  detail: { tags: ['System'], summary: 'Get OpenAPI specification', operationId: 'openapiSpec' },
})
