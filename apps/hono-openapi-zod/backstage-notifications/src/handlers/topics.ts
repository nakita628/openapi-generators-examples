import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      search: z.string().exactOptional(),
      read: z.enum(['true', 'false']).exactOptional(),
      saved: z.enum(['true', 'false']).exactOptional(),
      createdAfter: z.string().exactOptional(),
      minimumSeverity: NotificationSeveritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
