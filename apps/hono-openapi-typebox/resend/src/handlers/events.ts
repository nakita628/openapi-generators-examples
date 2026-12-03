import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(ListEventsResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CreateEventResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateEventRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SendEventResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SendEventRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RemoveEventResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateEventResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
