import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { APIErrorSchema, ExportUsersRequestSchema, ExportUsersResponseSchema } from '../components'

export const exportHandler = new Hono().post(
  '/export/users',
  describeRoute({
    description: 'Exports user profile, reactions and messages for list of given users',
    operationId: 'ExportUser',
    responses: {
      '201': {
        content: { 'application/json': { schema: resolver(ExportUsersResponseSchema) } },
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
    summary: 'Export users',
    tags: ['Users'],
  }),
  validator('json', ExportUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
