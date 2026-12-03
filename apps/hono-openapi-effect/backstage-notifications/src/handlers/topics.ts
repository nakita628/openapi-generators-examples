import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetTopicsResponseSchema)),
          },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        search: Schema.optionalKey(Schema.String),
        read: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        saved: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        createdAfter: Schema.optionalKey(Schema.String),
        minimumSeverity: Schema.optionalKey(NotificationSeveritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
