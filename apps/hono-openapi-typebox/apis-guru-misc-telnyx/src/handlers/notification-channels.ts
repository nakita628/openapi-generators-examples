import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationChannelSchema,
  PaginationMetaSchema,
  GenericErrorResponseResponse,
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

export const notificationChannelsHandler = new Hono()
  .get(
    '/notification_channels',
    describeRoute({
      description: 'List notification channels.',
      operationId: 'listNotificationChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(NotificationChannelSchema)),
                    meta: Type.Optional(PaginationMetaSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Returns a list of notification channels.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'List notification channels',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[channel_type_id][eq]': Type.Optional(
            Type.Union(
              [
                Type.Literal('webhook'),
                Type.Literal('sms'),
                Type.Literal('email'),
                Type.Literal('voice'),
              ],
              { examples: ['webhook'] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notification_channels',
    describeRoute({
      description: 'Create a notification channel.',
      operationId: 'createNotificationChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationChannelSchema) })),
              ),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a notification channel',
      tags: ['Notifications'],
    }),
    validator('json', toStandardSchemaV1(NotificationChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification_channels/:id',
    describeRoute({
      description: 'Retrieve a notification channel.',
      operationId: 'retrieveNotificationChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationChannelSchema) })),
              ),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification_channels/:id',
    describeRoute({
      description: 'Delete a notification channel.',
      operationId: 'deleteNotificationChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationChannelSchema) })),
              ),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification_channels/:id',
    describeRoute({
      description: 'Update a notification channel.',
      operationId: 'updateNotificationChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationChannelSchema) })),
              ),
            },
          },
          description: 'A Notification Channel response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a notification channel',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(NotificationChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
