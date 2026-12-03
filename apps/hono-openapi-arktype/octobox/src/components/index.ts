import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const UserSchema = type({
  'id?': type('number').describe('The user ID.'),
  'github_id?': type('number').describe('The GitHub ID'),
  'github_login?': type('string').describe("The user's GitHub login"),
  'last_synced_at?': type('string').describe('The date and time of the last sync.'),
  'created_at?': type('string').describe('The date and time of creation.'),
  'updated_at?': type('string').describe('The date and time of the last update.'),
}).configure({ ref: 'user' })

export type User = typeof UserSchema.infer

export const RefreshSettingSchema = type({
  'refresh_interval?': type('number').describe(
    'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
  ),
}).configure({ ref: 'refresh-setting' })

export type RefreshSetting = typeof RefreshSettingSchema.infer

export const WritePinnedSearchSchema = type({ 'query?': 'string', 'name?': 'string' }).configure({
  ref: 'write-pinned-search',
})

export type WritePinnedSearch = typeof WritePinnedSearchSchema.infer

export const PinnedSearchSchema = type({
  'id?': type('number').describe('The search ID.'),
  'user_id?': type('number').describe('The User ID.'),
  'query?': type('string').describe('The search query.'),
  'name?': type('string').describe('The search name.'),
  'count?': type('number').describe('The count.'),
  'created_at?': type('string').describe('The date and time of creation.'),
  'updated_at?': type('string').describe('The date and time of update.'),
}).configure({ ref: 'pinned-search' })

export type PinnedSearch = typeof PinnedSearchSchema.infer

export const SubjectSchema = type({
  'title?': 'string',
  'url?': 'string',
  'type?': 'string',
  'state?': 'string',
}).configure({ ref: 'subject' })

export type Subject = typeof SubjectSchema.infer

export const RepoSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
  'owner?': 'string',
  'repo_url?': 'string',
}).configure({ ref: 'repo' })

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
}).configure({ ref: 'notification' })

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
}).configure({ ref: 'notifications' })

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
}).configure({ ref: 'subject-url-response' })

export type SubjectUrlResponse = typeof SubjectUrlResponseSchema.infer

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }
