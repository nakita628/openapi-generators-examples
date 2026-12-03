import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotificationSeveritySchema,
  GetTopicsResponseSchema,
  ErrorResponseResponse,
} from '../components'

export const topicsHandler = new Hono().get(
  '/topics',
  describeRoute({
    operationId: 'GetTopics',
    description: 'List notification topics that the user has received notifications on.',
    responses: {
      '200': {
        description: 'The list of topics.',
        content: { 'application/json': { schema: resolver(GetTopicsResponseSchema) } },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'query',
    type({
      'search?': 'string',
      'read?': "'true' | 'false'",
      'saved?': "'true' | 'false'",
      'createdAfter?': 'string',
      'minimumSeverity?': NotificationSeveritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
