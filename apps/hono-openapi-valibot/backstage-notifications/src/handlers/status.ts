import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { NotificationStatusSchema, ErrorResponseResponse } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    operationId: 'GetStatus',
    description: 'Get the unread/read counts for the current user.',
    responses: {
      '200': {
        description: "The current user's notification status.",
        content: { 'application/json': { schema: resolver(NotificationStatusSchema) } },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
