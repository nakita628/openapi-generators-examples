import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationSeveritySchema,
  NotificationSchema,
  OrderFieldSchema,
  NotificationSendOptionsSchema,
  ListNotificationsResponseSchema,
  ErrorResponseResponse,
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
              schema: resolver(toStandardSchemaV1(ListNotificationsResponseSchema)),
            },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderField: Type.Optional(OrderFieldSchema),
          topic: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          read: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          saved: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          createdAfter: Type.Optional(Type.String()),
          minimumSeverity: Type.Optional(NotificationSeveritySchema),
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
              schema: resolver(toStandardSchemaV1(Type.Array(NotificationSchema))),
            },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', toStandardSchemaV1(NotificationSendOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
