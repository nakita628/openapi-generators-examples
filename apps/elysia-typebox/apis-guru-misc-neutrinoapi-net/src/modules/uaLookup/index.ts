import { Elysia } from 'elysia'
import { APIErrorSchema, UALookupResponseSchema } from '../../components/schemas'
import { UaLookupModel } from './model'

export const uaLookup = new Elysia()
  .model({ APIError: APIErrorSchema, UALookupResponse: UALookupResponseSchema })
  .get('/ua-lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: UaLookupModel.UALookupQuery,
    response: {
      200: 'UALookupResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Data Tools'],
      summary: 'UA Lookup',
      description:
        'Parse, validate and get detailed user-agent information from a user agent string or from client hints',
      operationId: 'UALookup',
    },
  })
