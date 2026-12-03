import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        search: v.string(),
        read: v.picklist(['true', 'false']),
        saved: v.picklist(['true', 'false']),
        createdAfter: v.string(),
        minimumSeverity: NotificationSeveritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
