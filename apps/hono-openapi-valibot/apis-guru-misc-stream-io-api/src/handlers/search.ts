import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { APIErrorSchema, SearchResponseSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    description: 'Search messages across channels',
    operationId: 'Search',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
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
    summary: 'Search messages',
    tags: ['Channels', 'Messages'],
  }),
  (c) => { throw new Error('Not implemented') },
)
