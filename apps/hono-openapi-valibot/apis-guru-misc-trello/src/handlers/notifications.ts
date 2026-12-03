import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator(
      'query',
      v.object({
        display: v.optional(v.string()),
        entities: v.optional(v.string()),
        fields: v.optional(v.string(), 'all'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        board: v.optional(v.string()),
        board_fields: v.optional(v.string(), 'name'),
        list: v.optional(v.string()),
        card: v.optional(v.string()),
        card_fields: v.optional(v.string(), 'name'),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'displayName'),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', NotificationsSchema),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idNotification: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idNotification: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idNotification: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idNotification: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idNotification: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idNotification: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idNotification: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', NotificationsUnreadSchema),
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
    validator('param', v.object({ idNotification: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
