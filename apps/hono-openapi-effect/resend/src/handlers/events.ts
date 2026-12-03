import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  EventSchema,
  CreateEventRequestSchema,
  CreateEventResponseSchema,
  ListEventsResponseSchema,
  UpdateEventRequestSchema,
  UpdateEventResponseSchema,
  RemoveEventResponseSchema,
  SendEventRequestSchema,
  SendEventResponseSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      operationId: 'events/list',
      tags: ['Events'],
      summary: 'Retrieve a list of events',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListEventsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events',
    describeRoute({
      operationId: 'events/create',
      tags: ['Events'],
      summary: 'Create an event',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateEventResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/send',
    describeRoute({
      operationId: 'events/send',
      tags: ['Events'],
      summary: 'Send an event',
      responses: {
        '202': {
          description: 'Accepted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendEventResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SendEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:identifier',
    describeRoute({
      operationId: 'events/get',
      tags: ['Events'],
      summary: 'Retrieve a single event',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:identifier',
    describeRoute({
      operationId: 'events/remove',
      tags: ['Events'],
      summary: 'Delete an event',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveEventResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/:identifier',
    describeRoute({
      operationId: 'events/update',
      tags: ['Events'],
      summary: 'Update an event',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateEventResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
