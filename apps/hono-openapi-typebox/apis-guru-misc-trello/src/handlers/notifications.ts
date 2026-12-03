import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NotificationsSchema, NotificationsUnreadSchema } from '../components'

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
  .post(
    '/notifications/all/read',
    describeRoute({
      operationId: 'addNotificationsAllRead',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addNotificationsAllRead()',
      tags: ['notification'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification',
    describeRoute({
      operationId: 'getNotificationsByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          display: Type.Optional(Type.String()),
          entities: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String({ default: 'all' })),
          memberCreator: Type.Optional(Type.String()),
          memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          board: Type.Optional(Type.String()),
          board_fields: Type.Optional(Type.String({ default: 'name' })),
          list: Type.Optional(Type.String()),
          card: Type.Optional(Type.String()),
          card_fields: Type.Optional(Type.String({ default: 'name' })),
          organization: Type.Optional(Type.String()),
          organization_fields: Type.Optional(Type.String({ default: 'displayName' })),
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:idNotification',
    describeRoute({
      operationId: 'updateNotificationsByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateNotificationsByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(NotificationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/board',
    describeRoute({
      operationId: 'getNotificationsBoardByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsBoardByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/board/:field',
    describeRoute({
      operationId: 'getNotificationsBoardByIdNotificationByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsBoardByIdNotificationByField()',
      tags: ['notification'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idNotification: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/card',
    describeRoute({
      operationId: 'getNotificationsCardByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsCardByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/card/:field',
    describeRoute({
      operationId: 'getNotificationsCardByIdNotificationByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsCardByIdNotificationByField()',
      tags: ['notification'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idNotification: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/display',
    describeRoute({
      operationId: 'getNotificationsDisplayByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsDisplayByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/entities',
    describeRoute({
      operationId: 'getNotificationsEntitiesByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsEntitiesByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/list',
    describeRoute({
      operationId: 'getNotificationsListByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsListByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/list/:field',
    describeRoute({
      operationId: 'getNotificationsListByIdNotificationByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsListByIdNotificationByField()',
      tags: ['notification'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idNotification: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/member',
    describeRoute({
      operationId: 'getNotificationsMemberByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsMemberByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/member/:field',
    describeRoute({
      operationId: 'getNotificationsMemberByIdNotificationByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsMemberByIdNotificationByField()',
      tags: ['notification'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idNotification: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/memberCreator',
    describeRoute({
      operationId: 'getNotificationsMemberCreatorByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsMemberCreatorByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/memberCreator/:field',
    describeRoute({
      operationId: 'getNotificationsMemberCreatorByIdNotificationByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsMemberCreatorByIdNotificationByField()',
      tags: ['notification'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idNotification: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/organization',
    describeRoute({
      operationId: 'getNotificationsOrganizationByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsOrganizationByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/organization/:field',
    describeRoute({
      operationId: 'getNotificationsOrganizationByIdNotificationByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getNotificationsOrganizationByIdNotificationByField()',
      tags: ['notification'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idNotification: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/:idNotification/unread',
    describeRoute({
      operationId: 'updateNotificationsUnreadByIdNotification',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateNotificationsUnreadByIdNotification()',
      tags: ['notification'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idNotification: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(NotificationsUnreadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:idNotification/:field',
    describeRoute({
      operationId: 'getNotificationsByIdNotificationByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getNotificationsByIdNotificationByField()',
      tags: ['notification'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idNotification: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
