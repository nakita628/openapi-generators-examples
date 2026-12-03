import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CollectionResponseExternalUnifiedEventSchema,
  VisibleExternalEventTypeNamesSchema,
  ErrorResponse,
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
    '/events/event-occurrences/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve events',
      description:
        'Retrieve event occurrences for a specified date in September 2026. This endpoint allows you to filter and sort events based on various criteria, such as event type, object type, and occurrence dates. It supports pagination and can return specific properties of events if requested.',
      operationId: 'get-/events/event-occurrences/2026-09_/events/event-occurrences/2026-03',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionResponseExternalUnifiedEventSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['oauth'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          before: Type.Optional(Type.String({ examples: [null] })),
          eventType: Type.Optional(Type.String({ examples: [null] })),
          id: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          objectId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'objectProperty.{propname}': Type.Optional(Type.Object({}, { examples: [null] })),
          objectType: Type.Optional(Type.String({ examples: [null] })),
          occurredAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          occurredBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          properties: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
          'property.{propname}': Type.Optional(Type.Object({}, { examples: [null] })),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/event-occurrences/2026-09/event-types',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve event types',
      description:
        'Retrieve a list of event type names. You may use these event types to query the API for event occurrences of a desired type.\n\nNote: the `get_types` method is only supported in the Python SDK version `12.0.0-beta.1` or later. ',
      operationId:
        'get-/events/event-occurrences/2026-09/event-types_/events/event-occurrences/2026-03/event-types',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VisibleExternalEventTypeNamesSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['oauth'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
