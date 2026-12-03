import { Elysia } from 'elysia'
import { ConvertModel } from './model'

export const convert = new Elysia()
  .get('/convert', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConvertModel.convertUrlQuery,
    response: { 200: ConvertModel.convertUrlResponse200 },
    detail: {
      tags: ['conversion'],
      summary: 'Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL',
      operationId: 'convertUrl',
    },
  })
  .post('/convert', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConvertModel.convertBody,
    response: { 200: ConvertModel.convertResponse200, 400: ConvertModel.convertResponse400 },
    detail: {
      tags: ['conversion'],
      summary: 'Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ',
      operationId: 'convert',
    },
  })
