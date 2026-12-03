import { Elysia } from 'elysia'
import { OpenapiJsonModel } from './model'

export const openapiJson = new Elysia().get('/openapi.json', () => { throw new Error('Not implemented') }, {
  response: { 200: OpenapiJsonModel.getOpenApiResponse200 },
  detail: {
    tags: [],
    summary: 'This document',
    description:
      'The OpenAPI description of this tree, written at the end of the build that produced it.',
    operationId: 'getOpenApi',
  },
})
