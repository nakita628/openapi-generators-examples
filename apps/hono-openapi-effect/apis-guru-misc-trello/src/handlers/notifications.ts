import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { NotificationsSchema, NotificationsUnreadSchema } from '../components'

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
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display: Schema.optionalKey(Schema.String),
          entities: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          list: Schema.optionalKey(Schema.String),
          card: Schema.optionalKey(Schema.String),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          organization: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('displayName')),
          ),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(NotificationsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(NotificationsUnreadSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
