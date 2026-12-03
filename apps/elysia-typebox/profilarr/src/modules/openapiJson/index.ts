import { Elysia } from 'elysia'
import { OpenapiJsonModel } from './model'

export const openapiJson = new Elysia().get('/openapi.json', () => { throw new Error('Not implemented') }, {
  response: {
    200: OpenapiJsonModel.getOpenApiSpecResponse200,
    403: OpenapiJsonModel.getOpenApiSpecResponse403,
  },
  detail: {
    tags: ['System'],
    summary: 'OpenAPI Specification',
    description:
      'Returns the resolved OpenAPI 3.1 spec as a single JSON document.\nUseful for generating client SDKs or feeding to documentation tools.\n',
    operationId: 'getOpenApiSpec',
  },
})
