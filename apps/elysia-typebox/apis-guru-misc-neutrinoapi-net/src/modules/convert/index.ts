import { Elysia } from 'elysia'
import { APIErrorSchema, ConvertResponseSchema } from '../../components/schemas'
import { ConvertModel } from './model'

export const convert = new Elysia()
  .model({ APIError: APIErrorSchema, ConvertResponse: ConvertResponseSchema })
  .get('/convert', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConvertModel.ConvertQuery,
    response: {
      200: 'ConvertResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['E-commerce'],
      summary: 'Convert',
      description: 'A currency and unit conversion tool',
      operationId: 'Convert',
    },
  })
