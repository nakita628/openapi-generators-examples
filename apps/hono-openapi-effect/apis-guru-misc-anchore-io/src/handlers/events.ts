import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ApiErrorResponseSchema, EventResponseSchema, EventsListSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      description:
        'Returns a paginated list of events in the descending order of their occurrence. Optional query parameters may be used for filtering results',
      operationId: 'list_events',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventsListSchema)) },
          },
          description: 'Paginated list of event records and the next token',
        },
      },
      summary: 'List Events',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_servicename: Schema.optionalKey(Schema.String),
          source_hostid: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-_.*]+$/))),
          resource_type: Schema.optionalKey(Schema.String),
          resource_id: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    describeRoute({
      description: 'Delete all or a subset of events filtered using the optional query parameters',
      operationId: 'delete_events',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'List of deleted event IDs',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Delete Events',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId',
    describeRoute({
      description: 'Lookup an event by its event ID',
      operationId: 'get_event',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventResponseSchema)),
            },
          },
          description: 'Single event record',
        },
      },
      summary: 'Get Event',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:eventId',
    describeRoute({
      description: 'Delete an event by its event ID',
      operationId: 'delete_event',
      responses: { '200': { description: 'Delete success' } },
      summary: 'Delete Event',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
