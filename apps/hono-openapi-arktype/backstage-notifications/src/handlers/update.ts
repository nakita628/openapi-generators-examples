import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotificationSchema,
  UpdateNotificationsRequestSchema,
  ErrorResponseResponse,
} from '../components'

export const updateHandler = new Hono().post(
  '/update',
  describeRoute({
    operationId: 'UpdateNotificationsLegacy',
    deprecated: true,
    description: 'Deprecated alias for `POST /notifications/update`.',
    responses: {
      '200': {
        description: 'The notifications that were updated.',
        content: { 'application/json': { schema: resolver(type(NotificationSchema).array()) } },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator('json', UpdateNotificationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
