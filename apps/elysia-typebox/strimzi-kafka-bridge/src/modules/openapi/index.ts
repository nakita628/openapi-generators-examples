import { Elysia } from 'elysia'
import { OpenapiModel } from './model'

export const openapi = new Elysia()
  .get('/openapi', () => { throw new Error('Not implemented') }, {
    response: { 200: OpenapiModel.openapiResponse200 },
    detail: {
      tags: [],
      description: 'Retrieves the OpenAPI v3 specification in JSON format.',
      operationId: 'openapi',
    },
  })
  .get('/openapi/v3', () => { throw new Error('Not implemented') }, {
    response: { 200: OpenapiModel.openapiv3Response200 },
    detail: {
      tags: [],
      description: 'Retrieves the OpenAPI v3 specification in JSON format.',
      operationId: 'openapiv3',
    },
  })
