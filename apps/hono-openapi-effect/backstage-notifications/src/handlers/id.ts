import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotificationSchema)) },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
