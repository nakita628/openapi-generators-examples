import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { APIErrorSchema, QueryBannedUsersResponseSchema } from '../components'

export const queryBannedUsersHandler = new Hono().get(
  '/query_banned_users',
  describeRoute({
    description: 'Find and filter channel scoped or global user bans',
    operationId: 'QueryBannedUsers',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(QueryBannedUsersResponseSchema)),
          },
        },
        description: 'Successful response',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Bad request',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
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
    summary: 'Query Banned Users',
    tags: ['Users', 'Moderation'],
  }),
  (c) => { throw new Error('Not implemented') },
)
