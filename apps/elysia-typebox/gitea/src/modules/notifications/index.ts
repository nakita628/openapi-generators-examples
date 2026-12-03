import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  InternalTrackerSchema,
  NotificationCountSchema,
  NotificationSubjectSchema,
  NotificationThreadSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PermissionSchema,
  RepoTransferSchema,
  RepositorySchema,
  TeamSchema,
  TeamVisibilitySchema,
  UserSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    InternalTracker: InternalTrackerSchema,
    NotificationCount: NotificationCountSchema,
    NotificationSubject: NotificationSubjectSchema,
    NotificationThread: NotificationThreadSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    Permission: PermissionSchema,
    RepoTransfer: RepoTransferSchema,
    Repository: RepositorySchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    User: UserSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
  })
  .get('/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.notifyGetListQuery,
    response: { 200: NotificationsModel.notifyGetListResponse200 },
    detail: {
      tags: ['notification'],
      summary: "List users's notification threads",
      operationId: 'notifyGetList',
    },
  })
  .put('/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.notifyReadListQuery,
    response: { 205: NotificationsModel.notifyReadListResponse205 },
    detail: {
      tags: ['notification'],
      summary: 'Mark notification threads as read, pinned or unread',
      operationId: 'notifyReadList',
    },
  })
  .get('/notifications/new', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NotificationCount' },
    detail: {
      tags: ['notification'],
      summary: 'Check if unread notifications exist',
      operationId: 'notifyNewAvailable',
    },
  })
  .get('/notifications/threads/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.notifyGetThreadParams,
    response: { 200: 'NotificationThread', default: 'APIError' },
    detail: {
      tags: ['notification'],
      summary: 'Get notification thread by ID',
      operationId: 'notifyGetThread',
    },
  })
  .patch('/notifications/threads/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.notifyReadThreadParams,
    query: NotificationsModel.notifyReadThreadQuery,
    response: { 205: 'NotificationThread', default: 'APIError' },
    detail: {
      tags: ['notification'],
      summary: 'Mark notification thread as read by ID',
      operationId: 'notifyReadThread',
    },
  })
