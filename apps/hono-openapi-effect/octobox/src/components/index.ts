import { Schema } from 'effect'

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The user ID.', jsonSchemaExamples: [1] }),
  ),
  github_id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The GitHub ID', jsonSchemaExamples: [3074765] }),
  ),
  github_login: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's GitHub login",
      jsonSchemaExamples: ['jules2689'],
    }),
  ),
  last_synced_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time of the last sync.',
      jsonSchemaExamples: ['2017-02-22T15:49:32.104Z'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time of creation.',
      jsonSchemaExamples: ['2017-02-22T15:49:32.104Z'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time of the last update.',
      jsonSchemaExamples: ['2017-02-22T15:49:32.104Z'],
    }),
  ),
}).annotate({ identifier: 'user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const RefreshSettingSchema = Schema.Struct({
  refresh_interval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
      jsonSchemaExamples: [60000],
    }),
  ),
}).annotate({ identifier: 'refresh-setting' })

export type RefreshSetting = Schema.Schema.Type<typeof RefreshSettingSchema>

export const WritePinnedSearchSchema = Schema.Struct({
  query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['foo'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bar'] })),
}).annotate({ identifier: 'write-pinned-search' })

export type WritePinnedSearch = Schema.Schema.Type<typeof WritePinnedSearchSchema>

export const PinnedSearchSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The search ID.', jsonSchemaExamples: [35778] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The User ID.', jsonSchemaExamples: [11741] }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The search query.',
      jsonSchemaExamples: ['owner:octobox inbox:true'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The search name.', jsonSchemaExamples: ['Work'] }),
  ),
  count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The count.', jsonSchemaExamples: [0] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time of creation.',
      jsonSchemaExamples: ['2021-11-23T19:48:39.953Z'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time of update.',
      jsonSchemaExamples: ['2021-11-23T19:48:39.953Z'],
    }),
  ),
}).annotate({ identifier: 'pinned-search' })

export type PinnedSearch = Schema.Schema.Type<typeof PinnedSearchSchema>

export const SubjectSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'subject' })

export type Subject = Schema.Schema.Type<typeof SubjectSchema>

export const RepoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
  repo_url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'repo' })

export type Repo = Schema.Schema.Type<typeof RepoSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  github_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reason: Schema.optionalKey(Schema.String),
  unread: Schema.optionalKey(Schema.Boolean),
  archived: Schema.optionalKey(Schema.Boolean),
  starred: Schema.optionalKey(Schema.Boolean),
  url: Schema.optionalKey(Schema.String),
  web_url: Schema.optionalKey(Schema.String),
  last_read_at: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(SubjectSchema),
  repo: Schema.optionalKey(RepoSchema),
}).annotate({ identifier: 'notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationsSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    Schema.Struct({
      total_notifications: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total_pages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  types: Schema.optionalKey(
    Schema.Struct({ PullRequest: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
  reasons: Schema.optionalKey(
    Schema.Struct({ mention: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
  unread_repositories: Schema.optionalKey(
    Schema.Struct({ 'octobox/octobox': Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
  notifications: Schema.optionalKey(Schema.Array(NotificationSchema)),
}).annotate({ identifier: 'notifications' })

export type Notifications = Schema.Schema.Type<typeof NotificationsSchema>

export const SubjectUrlResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  github_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reason: Schema.optionalKey(Schema.String),
  unread: Schema.optionalKey(Schema.Boolean),
  archived: Schema.optionalKey(Schema.Boolean),
  starred: Schema.optionalKey(Schema.Boolean),
  url: Schema.optionalKey(Schema.String),
  web_url: Schema.optionalKey(Schema.String),
  last_read_at: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(SubjectSchema),
  repo: Schema.optionalKey(RepoSchema),
}).annotate({ identifier: 'subject-url-response' })

export type SubjectUrlResponse = Schema.Schema.Type<typeof SubjectUrlResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }
