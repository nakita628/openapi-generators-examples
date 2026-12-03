import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NotificationSchema, ErrorResponseResponse } from '../components'

export const idHandler = new Hono().get(
  '/:id',
  describeRoute({
    operationId: 'GetNotificationLegacy',
    deprecated: true,
    description: 'Deprecated alias for `GET /notifications/{id}`.',
    responses: {
      '200': {
        description: 'The requested notification.',
        content: { 'application/json': { schema: resolver(NotificationSchema) } },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
