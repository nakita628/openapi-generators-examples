import { Elysia } from 'elysia'
import { OpenapiJsonModel } from './model'

export const openapiJson = new Elysia().get('/openapi.json', () => { throw new Error('Not implemented') }, {
  response: { 200: OpenapiJsonModel.getDocumentationResponse200 },
  detail: {
    tags: [],
    summary: 'Return this API document in JSON format',
    operationId: 'getDocumentation',
  },
})
