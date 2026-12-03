import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AuditEventSchema,
  AuditEventTypesRespSchema,
  AuditRespSchema,
  ErrorForbiddenSchema,
  ErrorNotFoundSchema,
  ErrorUnauthorizedSchema,
  EventTypesSchema,
  NoContentSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      description:
        'Get a series of audit events describing changes made to your Vonage API account over time.\n',
      operationId: 'getEvents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AuditRespSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorUnauthorizedSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve audit events',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type: Schema.optionalKey(EventTypesSchema),
          date_from: Schema.optionalKey(Schema.String),
          date_to: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/events',
    describeRoute({
      description: 'Get audit event types.\n',
      operationId: 'getEventsOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditEventTypesRespSchema)),
            },
          },
          description: 'OK',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NoContentSchema)) },
          },
          description: 'No Content',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorUnauthorizedSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve audit event types',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:id',
    describeRoute({
      description: 'Get the specified audit event.\n',
      operationId: 'getEvent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AuditEventSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorUnauthorizedSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve individual audit event',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
