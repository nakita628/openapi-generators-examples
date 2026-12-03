import { Elysia } from 'elysia'
import { APIErrorSchema, HLRLookupResponseSchema } from '../../components/schemas'
import { HlrLookupModel } from './model'

export const hlrLookup = new Elysia()
  .model({ APIError: APIErrorSchema, HLRLookupResponse: HLRLookupResponseSchema })
  .get('/hlr-lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: HlrLookupModel.HLRLookupQuery,
    response: {
      200: 'HLRLookupResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Telephony'],
      summary: 'HLR Lookup',
      description:
        'Connect to the global mobile cellular network and retrieve the status of a mobile device',
      operationId: 'HLRLookup',
    },
  })
