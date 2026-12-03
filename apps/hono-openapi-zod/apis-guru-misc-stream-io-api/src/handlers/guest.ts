import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { APIErrorSchema, GuestRequestSchema, GuestResponseSchema } from '../components'

export const guestHandler = new Hono().post(
  '/guest',
  describeRoute({
    description: 'Creates guest user',
    operationId: 'CreateGuest',
    responses: {
      '201': {
        content: { 'application/json': { schema: resolver(GuestResponseSchema) } },
        description: 'Successful response',
      },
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
    summary: 'Create guest',
    tags: ['Users'],
  }),
  validator('json', GuestRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
