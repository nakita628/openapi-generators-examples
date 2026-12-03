import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NotificationSchema))),
          },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(UpdateNotificationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
