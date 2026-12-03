import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationDeleteAllDtoSchema,
  NotificationDtoSchema,
  NotificationLevelSchema,
  NotificationTypeSchema,
  NotificationUpdateAllDtoSchema,
  NotificationUpdateDtoSchema,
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
      description: 'Retrieve a list of notifications.',
      operationId: 'getNotifications',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NotificationDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve notifications',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
            }),
          ),
          level: Type.Optional(NotificationLevelSchema),
          type: Type.Optional(NotificationTypeSchema),
          unread: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications',
    describeRoute({
      description:
        'Update a list of notifications. Allows to bulk-set the read status of notifications.',
      operationId: 'updateNotifications',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update notifications',
      tags: ['Notifications'],
    }),
    validator('json', toStandardSchemaV1(NotificationUpdateAllDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications',
    describeRoute({
      description: 'Delete a list of notifications at once.',
      operationId: 'deleteNotifications',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete notifications',
      tags: ['Notifications'],
    }),
    validator('json', toStandardSchemaV1(NotificationDeleteAllDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    describeRoute({
      description: 'Retrieve a specific notification identified by id.',
      operationId: 'getNotification',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get a notification',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:id',
    describeRoute({
      description: 'Update a specific notification to set its read status.',
      operationId: 'updateNotification',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a notification',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    describeRoute({
      description: 'Delete a specific notification.',
      operationId: 'deleteNotification',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a notification',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
