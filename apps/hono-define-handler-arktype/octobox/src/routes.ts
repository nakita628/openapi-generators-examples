import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserSchema = type({
  'id?': type('number').describe('The user ID.'),
  'github_id?': type('number').describe('The GitHub ID'),
  'github_login?': type('string').describe("The user's GitHub login"),
  'last_synced_at?': type('string').describe('The date and time of the last sync.'),
  'created_at?': type('string').describe('The date and time of creation.'),
  'updated_at?': type('string').describe('The date and time of the last update.'),
})

export type User = typeof UserSchema.infer

export const RefreshSettingSchema = type({
  'refresh_interval?': type('number').describe(
    'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
  ),
})

export type RefreshSetting = typeof RefreshSettingSchema.infer

export const WritePinnedSearchSchema = type({ 'query?': 'string', 'name?': 'string' })

export type WritePinnedSearch = typeof WritePinnedSearchSchema.infer

export const PinnedSearchSchema = type({
  'id?': type('number').describe('The search ID.'),
  'user_id?': type('number').describe('The User ID.'),
  'query?': type('string').describe('The search query.'),
  'name?': type('string').describe('The search name.'),
  'count?': type('number').describe('The count.'),
  'created_at?': type('string').describe('The date and time of creation.'),
  'updated_at?': type('string').describe('The date and time of update.'),
})

export type PinnedSearch = typeof PinnedSearchSchema.infer

export const SubjectSchema = type({
  'title?': 'string',
  'url?': 'string',
  'type?': 'string',
  'state?': 'string',
})

export type Subject = typeof SubjectSchema.infer

export const RepoSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
  'owner?': 'string',
  'repo_url?': 'string',
})

export type Repo = typeof RepoSchema.infer

export const NotificationSchema = type({
  'id?': 'number.integer',
  'github_id?': 'number.integer',
  'reason?': 'string',
  'unread?': 'boolean',
  'archived?': 'boolean',
  'starred?': 'boolean',
  'url?': 'string',
  'web_url?': 'string',
  'last_read_at?': 'string',
  'created_at?': 'string',
  'updated_at?': 'string',
  'subject?': SubjectSchema,
  'repo?': RepoSchema,
})

export type Notification = typeof NotificationSchema.infer

export const NotificationsSchema = type({
  'pagination?': type({
    'total_notifications?': 'number.integer',
    'page?': 'number.integer',
    'total_pages?': 'number.integer',
    'per_page?': 'number.integer',
  }),
  'types?': type({ 'PullRequest?': 'number.integer' }),
  'reasons?': type({ 'mention?': 'number.integer' }),
  'unread_repositories?': type({ 'octobox/octobox?': 'number.integer' }),
  'notifications?': type(NotificationSchema).array(),
})

export type Notifications = typeof NotificationsSchema.infer

export const SubjectUrlResponseSchema = type({
  'id?': 'number.integer',
  'github_id?': 'number.integer',
  'reason?': 'string',
  'unread?': 'boolean',
  'archived?': 'boolean',
  'starred?': 'boolean',
  'url?': 'string',
  'web_url?': 'string',
  'last_read_at?': 'string',
  'created_at?': 'string',
  'updated_at?': 'string',
  'subject?': SubjectSchema,
  'repo?': RepoSchema,
})

export type SubjectUrlResponse = typeof SubjectUrlResponseSchema.infer

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }

export const postApiNotificationsArchiveSelectedJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const deleteApiNotificationsDeleteSelectedJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getApiNotificationsJsonHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': NotificationsSchema['~standard'] },
})

export const getApiNotificationsLookupJsonHandler = defineHandler({
  query: { '~standard': type({ 'url?': 'string' })['~standard'] },
  response: { '~standard': SubjectUrlResponseSchema['~standard'] },
})

export const getApiNotificationsMarkReadSelectedJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const postApiNotificationsMuteSelectedJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const postApiNotificationsIdStarJsonHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiNotificationsSyncJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getApiNotificationsSyncingJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'error?': type('string | null').describe('Any error from the last sync job'),
    })['~standard'],
  },
})

export const getApiNotificationsUnreadCountJsonHandler = defineHandler({
  response: {
    '~standard': type({ 'count?': type('number').describe('The number of unread notifications.') })[
      '~standard'
    ],
  },
})

export const getApiPinnedSearchesJsonHandler = defineHandler({
  response: { '~standard': type(PinnedSearchSchema).array()['~standard'] },
})

export const postApiPinnedSearchesJsonHandler = defineHandler({
  json: { '~standard': WritePinnedSearchSchema['~standard'] },
  response: { '~standard': PinnedSearchSchema['~standard'] },
})

export const getApiPinnedSearchesIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': PinnedSearchSchema['~standard'] },
})

export const deleteApiPinnedSearchesIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const patchApiPinnedSearchesIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': WritePinnedSearchSchema['~standard'] },
  response: { '~standard': PinnedSearchSchema['~standard'] },
})

export const getApiUsersProfileJsonHandler = defineHandler({
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteApiUsersIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchApiUsersIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'personal_access_token?': 'string',
      'refresh_interval?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': RefreshSettingSchema['~standard'] },
})
