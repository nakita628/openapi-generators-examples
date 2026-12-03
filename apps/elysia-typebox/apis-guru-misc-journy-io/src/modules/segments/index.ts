import { Elysia } from 'elysia'
import { SegmentsModel } from './model'

export const segments = new Elysia()
  .get('/segments/accounts', () => { throw new Error('Not implemented') }, {
    response: {
      200: SegmentsModel.getAccountSegmentsResponse200,
      400: SegmentsModel.getAccountSegmentsResponse400,
      401: SegmentsModel.getAccountSegmentsResponse401,
      403: SegmentsModel.getAccountSegmentsResponse403,
      429: SegmentsModel.getAccountSegmentsResponse429,
      500: SegmentsModel.getAccountSegmentsResponse500,
    },
    detail: {
      tags: ['Segments'],
      summary: 'Get account segments',
      description: 'Endpoint to list account segments.',
      operationId: 'getAccountSegments',
    },
  })
  .get('/segments/users', () => { throw new Error('Not implemented') }, {
    response: {
      200: SegmentsModel.getUserSegmentsResponse200,
      400: SegmentsModel.getUserSegmentsResponse400,
      401: SegmentsModel.getUserSegmentsResponse401,
      403: SegmentsModel.getUserSegmentsResponse403,
      429: SegmentsModel.getUserSegmentsResponse429,
      500: SegmentsModel.getUserSegmentsResponse500,
    },
    detail: {
      tags: ['Segments'],
      summary: 'Get user segments',
      description: 'Endpoint to list user segments.',
      operationId: 'getUserSegments',
    },
  })
