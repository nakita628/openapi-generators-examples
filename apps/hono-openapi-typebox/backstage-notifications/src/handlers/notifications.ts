import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationSeveritySchema,
  NotificationSchema,
  OrderFieldSchema,
  NotificationSendOptionsSchema,
  UpdateNotificationsRequestSchema,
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

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      operationId: 'ListNotifications',
      description: 'List notifications for the current user.',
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
    '/notifications',
    describeRoute({
      operationId: 'CreateNotifications',
      description: 'Send a notification to one or more recipients (service credentials required).',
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
  .post(
    '/notifications/update',
    describeRoute({
      operationId: 'UpdateNotifications',
      description: 'Mark notifications as read/unread or saved/unsaved.',
      responses: {
        '200': {
          description: 'The notifications that were updated.',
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
    validator('json', toStandardSchemaV1(UpdateNotificationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    describeRoute({
      operationId: 'GetNotification',
      description: 'Get a single notification by id for the current user.',
      responses: {
        '200': {
          description: 'The requested notification.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationSchema)) },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
