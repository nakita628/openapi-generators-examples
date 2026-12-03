import { Elysia, t } from 'elysia'
import { CallsModel } from './model'

export const calls = new Elysia()
  .get('/calls', ({ query }) => { throw new Error('Not implemented') }, {
    query: CallsModel.getCallsQuery,
    response: {
      200: CallsModel.getCallsResponse200,
      400: CallsModel.getCallsResponse400,
      404: CallsModel.getCallsResponse404,
    },
    detail: {
      tags: ['calls'],
      summary: 'Validate a phone number by calling it once',
      operationId: 'getCalls',
    },
  })
  .post('/calls', ({ body }) => { throw new Error('Not implemented') }, {
    body: CallsModel.postCallsBody,
    response: {
      202: CallsModel.postCallsResponse202,
      400: CallsModel.postCallsResponse400,
      403: CallsModel.postCallsResponse403,
      500: t.Void(),
    },
    detail: {
      tags: ['calls'],
      summary: 'Create phone calls with or without announcements and scheduled hangups',
      operationId: 'postCalls',
    },
  })
