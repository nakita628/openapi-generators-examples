import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiErrorResponseSchema, EventResponseSchema, EventsListSchema } from '../components'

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
      description:
        'Returns a paginated list of events in the descending order of their occurrence. Optional query parameters may be used for filtering results',
      operationId: 'list_events',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventsListSchema)) },
          },
          description: 'Paginated list of event records and the next token',
        },
      },
      summary: 'List Events',
      tags: ['Events'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          source_servicename: Type.Optional(Type.String()),
          source_hostid: Type.Optional(Type.String()),
          event_type: Type.Optional(Type.String({ pattern: '^[a-z0-9-_.*]+$' })),
          resource_type: Type.Optional(Type.String()),
          resource_id: Type.Optional(Type.String()),
          level: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'List of deleted event IDs',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Delete Events',
      tags: ['Events'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          before: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          level: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(EventResponseSchema)) },
          },
          description: 'Single event record',
        },
      },
      summary: 'Get Event',
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ eventId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ eventId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
