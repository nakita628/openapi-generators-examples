import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { NotificationStatusSchema, ErrorResponseResponse } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    operationId: 'GetStatus',
    description: 'Get the unread/read counts for the current user.',
    responses: {
      '200': {
        description: "The current user's notification status.",
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotificationStatusSchema)),
          },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
