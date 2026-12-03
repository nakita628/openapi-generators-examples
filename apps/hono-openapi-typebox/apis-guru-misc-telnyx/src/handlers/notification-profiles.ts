import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationProfileSchema,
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

export const notificationProfilesHandler = new Hono()
  .get(
    '/notification_profiles',
    describeRoute({
      description: 'Returns a list of your notifications profiles.',
      operationId: 'findNotificationsProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(NotificationProfileSchema)),
                    meta: Type.Optional(PaginationMetaSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Returns a list of notification profiles.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'List all Notifications Profiles',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notification_profiles',
    describeRoute({
      description: 'Create a notification profile.',
      operationId: 'createNotificationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationProfileSchema) })),
              ),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a notification profile',
      tags: ['Notifications'],
    }),
    validator('json', toStandardSchemaV1(NotificationProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification_profiles/:id',
    describeRoute({
      description: 'Retrieve a notification profile.',
      operationId: 'retrieveNotificationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationProfileSchema) })),
              ),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification_profiles/:id',
    describeRoute({
      description: 'Delete a notification profile.',
      operationId: 'deleteNotificationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationProfileSchema) })),
              ),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification_profiles/:id',
    describeRoute({
      description: 'Update a notification profile.',
      operationId: 'updateNotificationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(NotificationProfileSchema) })),
              ),
            },
          },
          description: 'A Notification Profile response',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a notification profile',
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(NotificationProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
