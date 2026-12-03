import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { APIErrorSchema } from '../components'

export const longpollHandler = new Hono().get(
  '/longpoll',
  describeRoute({
    description: 'WebSocket fallback transport endpoint',
    operationId: 'LongPoll',
    responses: {
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Bad request',
      },
      '429': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Too many requests',
        headers: {
          'X-RateLimit-Limit': {
            description: 'The number of allowed requests in the current period',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of remaining requests in the current period',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Reset': {
            description: 'Timestamp when number of requests will be reset',
            schema: { type: 'integer' },
          },
        },
      },
    },
    summary: 'Long Poll (Transport)',
    tags: ['Users'],
  }),
  (c) => { throw new Error('Not implemented') },
)
