import { Elysia, t } from 'elysia'
import {
  NotificationSchema,
  NotificationsSchema,
  PinnedSearchSchema,
  RepoSchema,
  SubjectSchema,
  SubjectUrlResponseSchema,
  UserSchema,
  WritePinnedSearchSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Notification: NotificationSchema,
    Notifications: NotificationsSchema,
    PinnedSearch: PinnedSearchSchema,
    Repo: RepoSchema,
    Subject: SubjectSchema,
    SubjectUrlResponse: SubjectUrlResponseSchema,
    User: UserSchema,
    WritePinnedSearch: WritePinnedSearchSchema,
  })
  .post('/api/notifications/archive_selected.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ArchiveNotificationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Archive notifications.',
      description:
        'Archive GitHub notifications. You can choose to archive all notifications or only selected ones.',
      operationId: 'ArchiveNotifications',
    },
  })
  .delete('/api/notifications/delete_selected.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DeleteNotificationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete notifications.',
      description:
        'Delete GitHub notifications. You can choose to delete all notifications or only selected ones.',
      operationId: 'DeleteNotifications',
    },
  })
  .get('/api/notifications.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ReturnNotificationsQuery,
    response: { 200: 'Notifications' },
    detail: {
      tags: ['Notifications'],
      summary: 'Return notifications.',
      description:
        'Return a list of notifications and associated data for the user. See the example response below for the data that will be returned.',
      operationId: 'ReturnNotifications',
    },
  })
  .get('/api/notifications/lookup.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ReturnNotificationBySubjectQuery,
    response: { 200: 'SubjectUrlResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'Find notification by subject URL.',
      description: 'Return a notification using its subject URL.',
      operationId: 'ReturnNotificationBySubject',
    },
  })
  .get('/api/notifications/mark_read_selected.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.MarkReadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Mark notifications as read.',
      description:
        'Mark notifications as read. You can choose to mark all notifications as read, or only selected ones.',
      operationId: 'MarkRead',
    },
  })
  .post('/api/notifications/mute_selected.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.MuteNotificationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Mute notifications.',
      description:
        'Mute notifications. You can choose to mute all notifications or only selected ones. Muting notifications will also archive them.',
      operationId: 'MuteNotifications',
    },
  })
  .post('/api/notifications/:id/star.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.StarNotificationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: "Change a notification's star status.",
      description:
        'Star or un-star a notification based on the current status of the notification. If the notification is currently not starred, a star will be applied. If it is currently starred, the star will be removed. ',
      operationId: 'StarNotification',
    },
  })
  .post('/api/notifications/sync.json', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.SyncCheckResponse200, 503: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Sync with GitHub.',
      description: 'Initiate sync with GitHub.',
      operationId: 'SyncCheck',
    },
  })
  .get('/api/notifications/syncing.json', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.SyncingResponse200, 423: ApiModel.SyncingResponse423 },
    detail: {
      tags: ['Notifications'],
      summary: 'Check GitHub sync status.',
      description: 'Check whether Octobox is synchronizing notifications with GitHub.',
      operationId: 'Syncing',
    },
  })
  .get('/api/notifications/unread_count.json', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ReturnUnreadCountResponse200 },
    detail: {
      tags: ['Notifications'],
      summary: 'Return unread notification count.',
      description: 'Return the number of unread notifications..',
      operationId: 'ReturnUnreadCount',
    },
  })
  .get('/api/pinned_searches.json', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ReturnPinnedSearchesResponse200 },
    detail: {
      tags: ['Pinned Searches'],
      summary: 'Return pinned searches.',
      description: 'Return a list of your pinned searches.',
      operationId: 'ReturnPinnedSearches',
    },
  })
  .post('/api/pinned_searches.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritePinnedSearch',
    response: { 200: 'PinnedSearch' },
    detail: {
      tags: ['Pinned Searches'],
      summary: 'Create a pinned search.',
      description: 'Create a pinned search to navigate GitHub more efficiently.',
      operationId: 'CreatePinnedSearch',
    },
  })
  .get('/api/users/profile.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['Users'],
      summary: 'Return user profile.',
      description:
        'Return user profile information for the current user. Only the current user profile can be returned.',
      operationId: 'ReturnUserProfile',
    },
  })
