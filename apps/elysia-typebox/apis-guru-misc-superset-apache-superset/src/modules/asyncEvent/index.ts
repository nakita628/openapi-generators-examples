import { Elysia } from 'elysia'
import { AsyncEventModel } from './model'

export const asyncEvent = new Elysia().get('/async_event', ({ query }) => { throw new Error('Not implemented') }, {
  query: AsyncEventModel.getAsync_eventQuery,
  response: {
    200: AsyncEventModel.getAsync_eventResponse200,
    401: AsyncEventModel.getAsync_eventResponse401,
    500: AsyncEventModel.getAsync_eventResponse500,
  },
  detail: {
    tags: ['AsyncEventsRestApi'],
    description:
      "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
    operationId: 'getAsync_event',
    security: [{ jwt: [] }],
  },
})
