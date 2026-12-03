import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UserSchema,
  RefreshSettingSchema,
  WritePinnedSearchSchema,
  PinnedSearchSchema,
  NotificationsSchema,
  SubjectUrlResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/notifications/archive_selected.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Archive notifications.',
      description:
        'Archive GitHub notifications. You can choose to archive all notifications or only selected ones.',
      operationId: 'ArchiveNotifications',
      responses: { '200': { description: 'Archive successful.' } },
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications/delete_selected.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Delete notifications.',
      description:
        'Delete GitHub notifications. You can choose to delete all notifications or only selected ones.',
      operationId: 'DeleteNotifications',
      responses: { '200': { description: 'Deletion successful.' } },
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Return notifications.',
      description:
        'Return a list of notifications and associated data for the user. See the example response below for the data that will be returned.',
      operationId: 'ReturnNotifications',
      responses: {
        '200': {
          description: 'Successful response.',
          content: { 'application/json': { schema: resolver(NotificationsSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'starred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'archive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'q?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/lookup.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Find notification by subject URL.',
      description: 'Return a notification using its subject URL.',
      operationId: 'ReturnNotificationBySubject',
      responses: {
        '200': {
          description: 'Search successful.',
          content: { 'application/json': { schema: resolver(SubjectUrlResponseSchema) } },
        },
      },
    }),
    validator('query', type({ 'url?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/mark_read_selected.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Mark notifications as read.',
      description:
        'Mark notifications as read. You can choose to mark all notifications as read, or only selected ones.',
      operationId: 'MarkRead',
      responses: { '200': { description: 'Notifications successfully marked as read.' } },
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/mute_selected.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Mute notifications.',
      description:
        'Mute notifications. You can choose to mute all notifications or only selected ones. Muting notifications will also archive them.',
      operationId: 'MuteNotifications',
      responses: { '200': { description: 'Mute successful.' } },
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/:id/star.json',
    describeRoute({
      tags: ['Notifications'],
      summary: "Change a notification's star status.",
      description:
        'Star or un-star a notification based on the current status of the notification. If the notification is currently not starred, a star will be applied. If it is currently starred, the star will be removed. ',
      operationId: 'StarNotification',
      responses: { '200': { description: 'Star state-change successful.' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/sync.json',
    describeRoute({
      tags: ['Notifications'],
      description: 'Initiate sync with GitHub.',
      summary: 'Sync with GitHub.',
      operationId: 'SyncCheck',
      responses: {
        '200': {
          description: 'Sync successful.',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '503': {
          description:
            'Service unavailable - sync failed due to GitHub API issues or network problems.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/syncing.json',
    describeRoute({
      tags: ['Notifications'],
      description: 'Check whether Octobox is synchronizing notifications with GitHub.',
      summary: 'Check GitHub sync status.',
      operationId: 'Syncing',
      responses: {
        '200': {
          description: 'Octobox is not currently syncing.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type('string | null').describe('Any error from the last sync job'),
                }),
              ),
            },
          },
        },
        '423': {
          description: 'Octobox is currently syncing with GitHub.',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/unread_count.json',
    describeRoute({
      tags: ['Notifications'],
      description: 'Return the number of unread notifications..',
      summary: 'Return unread notification count.',
      operationId: 'ReturnUnreadCount',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'count?': type('number').describe('The number of unread notifications.') }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pinned_searches.json',
    describeRoute({
      tags: ['Pinned Searches'],
      summary: 'Return pinned searches.',
      description: 'Return a list of your pinned searches.',
      operationId: 'ReturnPinnedSearches',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(type(PinnedSearchSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pinned_searches.json',
    describeRoute({
      tags: ['Pinned Searches'],
      summary: 'Create a pinned search.',
      description: 'Create a pinned search to navigate GitHub more efficiently.',
      operationId: 'CreatePinnedSearch',
      responses: {
        '200': {
          description: 'Pinned search successfully created.',
          content: { 'application/json': { schema: resolver(PinnedSearchSchema) } },
        },
      },
    }),
    validator('json', WritePinnedSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pinned_searches/:id.json',
    describeRoute({
      tags: ['Pinned Searches'],
      summary: 'Return a single pinned search.',
      description: 'Return a single pinned search using its pinned search ID.',
      operationId: 'ReturnPinnedSearch',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(PinnedSearchSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pinned_searches/:id.json',
    describeRoute({
      summary: 'Delete a pinned search.',
      description: 'Delete a pinned search that you no longer need.',
      operationId: 'DeletePinnedSearch',
      tags: ['Pinned Searches'],
      responses: { '200': { description: 'Pinned search deleted successfully.' } },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/pinned_searches/:id.json',
    describeRoute({
      tags: ['Pinned Searches'],
      summary: 'Update a pinned search.',
      description:
        'Update a pinned search. You can update the search query string and/or the display name of the search.',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(PinnedSearchSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('json', WritePinnedSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/profile.json',
    describeRoute({
      tags: ['Users'],
      summary: 'Return user profile.',
      description:
        'Return user profile information for the current user. Only the current user profile can be returned.',
      operationId: 'ReturnUserProfile',
      responses: {
        '200': {
          description: 'User profile successfully returned.',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id.json',
    describeRoute({
      tags: ['Users'],
      summary: 'Delete user profile.',
      description: 'Delete the user profile. Only the current user profile will be deleted.',
      operationId: 'DeleteUser',
      responses: {
        '200': {
          description: 'Deletion successful.',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:id.json',
    describeRoute({
      tags: ['Users'],
      summary: 'Update user profile.',
      description:
        'Allows users to update their user profile. Only the current user profile will be updated.',
      operationId: 'UpdateUser',
      responses: {
        '200': {
          description: 'Update successful.',
          content: { 'application/json': { schema: resolver(RefreshSettingSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'personal_access_token?': 'string',
        'refresh_interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
