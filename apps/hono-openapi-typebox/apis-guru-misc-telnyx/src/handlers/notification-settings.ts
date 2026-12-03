import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationSettingSchema,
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

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification_settings',
    describeRoute({
      description: 'List notification settings.',
      operationId: 'listNotificationSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(NotificationSettingSchema)),
                    meta: Type.Optional(PaginationMetaSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Returns a list of notification settings.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'List notification settings',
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
          'filter[notification_profile_id][eq]': Type.Optional(
            Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
          ),
          'filter[notification_channel][eq]': Type.Optional(
            Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
          ),
          'filter[notification_event_condition_id][eq]': Type.Optional(
            Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
          ),
          'filter[associated_record_type][eq]': Type.Optional(
            Type.Union([Type.Literal('account'), Type.Literal('phone_number')], {
              examples: ['phone_number'],
            }),
          ),
          'filter[status][eq]': Type.Optional(
            Type.Union(
              [
                Type.Literal('enabled'),
                Type.Literal('enable-received'),
                Type.Literal('enable-pending'),
                Type.Literal('enable-submtited'),
                Type.Literal('delete-received'),
                Type.Literal('delete-pending'),
                Type.Literal('delete-submitted'),
                Type.Literal('deleted'),
              ],
              { examples: ['enable-received'] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notification_settings',
    describeRoute({
      description: 'Add a notification setting.',
      operationId: 'createNotificationSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationSettingSchema) })),
              ),
            },
          },
          description: 'A Notification Setting response',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationSettingSchema) })),
              ),
            },
          },
          description: 'A Notification Setting response - async',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Add a Notification Setting',
      tags: ['Notifications'],
    }),
    validator('json', toStandardSchemaV1(NotificationSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification_settings/:id',
    describeRoute({
      description: 'Retrieve a notification setting.',
      operationId: 'retrieveNotificationSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationSettingSchema) })),
              ),
            },
          },
          description: 'A Notification Setting response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification setting',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification_settings/:id',
    describeRoute({
      description: 'Delete a notification setting.',
      operationId: 'deleteNotificationSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationSettingSchema) })),
              ),
            },
          },
          description: 'A Notification Setting response',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationSettingSchema) })),
              ),
            },
          },
          description: 'A Notification Setting response - async',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification setting',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
