import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
        'Get a series of audit events describing changes made to your Vonage API account over time.\n',
      operationId: 'getEvents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuditRespSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve audit events',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          event_type: Type.Optional(EventTypesSchema),
          date_from: Type.Optional(Type.String()),
          date_to: Type.Optional(Type.String()),
          search_text: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AuditEventTypesRespSchema)) },
          },
          description: 'OK',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NoContentSchema)) },
          },
          description: 'No Content',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(AuditEventSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve individual audit event',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
