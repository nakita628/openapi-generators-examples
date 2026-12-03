import { Elysia } from 'elysia'
import { APIErrorSchema, BINLookupResponseSchema } from '../../components/schemas'
import { BinLookupModel } from './model'

export const binLookup = new Elysia()
  .model({ APIError: APIErrorSchema, BINLookupResponse: BINLookupResponseSchema })
  .get('/bin-lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: BinLookupModel.BINLookupQuery,
    response: {
      200: 'BINLookupResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['E-commerce'],
      summary: 'BIN Lookup',
      description:
        'Perform a BIN (Bank Identification Number) or IIN (Issuer Identification Number) lookup',
      operationId: 'BINLookup',
    },
  })
