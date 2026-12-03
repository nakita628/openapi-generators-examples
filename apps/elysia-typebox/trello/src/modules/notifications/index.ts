import { Elysia } from 'elysia'
import {
  BoardSchema,
  CardSchema,
  CardAgingSchema,
  ChecklistSchema,
  ColorSchema,
  ImageDescriptorSchema,
  LabelSchema,
  LimitsSchema,
  LimitsObjectSchema,
  MemberSchema,
  MemberPrefsSchema,
  NotificationSchema,
  OrganizationSchema,
  OrganizationPrefsSchema,
  PrefsSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    Board: BoardSchema,
    Card: CardSchema,
    CardAging: CardAgingSchema,
    Checklist: ChecklistSchema,
    Color: ColorSchema,
    ImageDescriptor: ImageDescriptorSchema,
    Label: LabelSchema,
    Limits: LimitsSchema,
    LimitsObject: LimitsObjectSchema,
    Member: MemberSchema,
    MemberPrefs: MemberPrefsSchema,
    Notification: NotificationSchema,
    Organization: OrganizationSchema,
    OrganizationPrefs: OrganizationPrefsSchema,
    Prefs: PrefsSchema,
    TrelloID: TrelloIDSchema,
    TrelloList: TrelloListSchema,
  })
  .get('/notifications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsIdParams,
    query: NotificationsModel.getNotificationsIdQuery,
    response: { 200: NotificationsModel.getNotificationsIdResponse200 },
    detail: {
      tags: [],
      summary: 'Get a Notification',
      operationId: 'get-notifications-id',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/notifications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.putNotificationsIdParams,
    query: NotificationsModel.putNotificationsIdQuery,
    response: { 200: NotificationsModel.putNotificationsIdResponse200 },
    detail: {
      tags: [],
      summary: "Update a Notification's read status",
      description: 'Update the read status of a notification',
      operationId: 'put-notifications-id',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/notifications/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsIdFieldParams,
    response: { 200: NotificationsModel.getNotificationsIdFieldResponse200 },
    detail: {
      tags: [],
      summary: 'Get a field of a Notification',
      description: 'Get a specific property of a notification',
      operationId: 'get-notifications-id-field',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/notifications/all/read', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.postNotificationsAllReadQuery,
    response: { 200: NotificationsModel.postNotificationsAllReadResponse200 },
    detail: {
      tags: [],
      summary: 'Mark all Notifications as read',
      description: 'Mark all notifications as read',
      operationId: 'post-notifications-all-read',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .put('/notifications/:id/unread', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.putNotificationsIdUnreadParams,
    query: NotificationsModel.putNotificationsIdUnreadQuery,
    response: { 200: NotificationsModel.putNotificationsIdUnreadResponse200 },
    detail: {
      tags: [],
      summary: "Update Notification's read status",
      description: "Update Notification's read status",
      operationId: 'put-notifications-id-unread',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/notifications/:id/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsIdBoardParams,
    query: NotificationsModel.getNotificationsIdBoardQuery,
    response: { 200: NotificationsModel.getNotificationsIdBoardResponse200 },
    detail: {
      tags: [],
      summary: 'Get the Board a Notification is on',
      description: 'Get the board a notification is associated with',
      operationId: 'get-notifications-id-board',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/notifications/:id/card', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsIdCardParams,
    query: NotificationsModel.getNotificationsIdCardQuery,
    response: { 200: NotificationsModel.getNotificationsIdCardResponse200 },
    detail: {
      tags: [],
      summary: 'Get the Card a Notification is on',
      description: 'Get the card a notification is associated with',
      operationId: 'get-notifications-id-card',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/notifications/:id/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsIdListParams,
    query: NotificationsModel.getNotificationsIdListQuery,
    response: { 200: NotificationsModel.getNotificationsIdListResponse200 },
    detail: {
      tags: [],
      summary: 'Get the List a Notification is on',
      description: 'Get the list a notification is associated with',
      operationId: 'get-notifications-id-list',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/notifications/:id/member', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.notificationsidmemberParams,
    query: NotificationsModel.notificationsidmemberQuery,
    response: { 200: NotificationsModel.notificationsidmemberResponse200 },
    detail: {
      tags: [],
      summary: 'Get the Member a Notification is about (not the creator)',
      description: 'Get the member (not the creator) a notification is about',
      operationId: 'notificationsidmember',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/notifications/:id/memberCreator', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsIdMembercreatorParams,
    query: NotificationsModel.getNotificationsIdMembercreatorQuery,
    response: { 200: NotificationsModel.getNotificationsIdMembercreatorResponse200 },
    detail: {
      tags: [],
      summary: 'Get the Member who created the Notification',
      description: 'Get the member who created the notification',
      operationId: 'get-notifications-id-membercreator',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/notifications/:id/organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsIdOrganizationParams,
    query: NotificationsModel.getNotificationsIdOrganizationQuery,
    response: { 200: NotificationsModel.getNotificationsIdOrganizationResponse200 },
    detail: {
      tags: [],
      summary: "Get a Notification's associated Organization",
      description: 'Get the organization a notification is associated with',
      operationId: 'get-notifications-id-organization',
      security: [{ OAuth2: [] }],
    },
  })
