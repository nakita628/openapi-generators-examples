import { Elysia } from 'elysia'
import {
  PointOfPresenceSchema,
  PointOfPresencePartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { PopsModel } from './model'

export const pops = new Elysia()
  .model({
    PointOfPresence: PointOfPresenceSchema,
    PointOfPresencePartial: PointOfPresencePartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/pops', ({ query }) => { throw new Error('Not implemented') }, {
    query: PopsModel.pops_listQuery,
    response: {
      200: PopsModel.pops_listResponse200,
      400: PopsModel.pops_listResponse400,
      401: PopsModel.pops_listResponse401,
      403: PopsModel.pops_listResponse403,
    },
    detail: { tags: ['pops'], description: 'List all PoPs', operationId: 'pops_list' },
  })
  .get('/pops/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PopsModel.pops_readParams,
    response: {
      200: 'PointOfPresence',
      401: PopsModel.pops_readResponse401,
      403: PopsModel.pops_readResponse403,
      404: PopsModel.pops_readResponse404,
    },
    detail: {
      tags: ['pops'],
      description: 'Get a single point of presence',
      operationId: 'pops_read',
    },
  })
