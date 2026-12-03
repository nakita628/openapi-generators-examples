import { Elysia, t } from 'elysia'
import { OpenapiJsonModel } from './model'

export const openapiJson = new Elysia().get('/openapi.json', () => { throw new Error('Not implemented') }, {
  response: { 200: OpenapiJsonModel.getOpenApiSpecResponse200, 503: t.Void() },
  detail: { tags: [], summary: 'This OpenAPI 3.1 contract', operationId: 'getOpenApiSpec' },
})
