import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  NotificationSeveritySchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  ListNotificationsResponseSchema,
  ErrorResponseResponse,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      operationId: 'ListNotificationsLegacy',
      deprecated: true,
      description: 'Deprecated alias for `GET /notifications`.',
      responses: {
        '200': {
          description: 'A page of notifications for the current user.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListNotificationsResponseSchema)),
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
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          orderField: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]).annotate({
              description:
                'One or more "field,direction" pairs, given as a single string or an array of strings.',
            }),
          ),
          topic: Schema.optionalKey(Schema.String),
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
  .post(
    '/',
    describeRoute({
      operationId: 'CreateNotificationsLegacy',
      deprecated: true,
      description: 'Deprecated alias for `POST /notifications`.',
      responses: {
        '200': {
          description: 'The notifications that were created.',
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
    validator('json', Schema.toStandardSchemaV1(NotificationSendOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
