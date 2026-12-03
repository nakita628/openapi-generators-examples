import { Type, type Static } from 'typebox'

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'The user ID.', examples: [1] })),
    github_id: Type.Optional(Type.Number({ description: 'The GitHub ID', examples: [3074765] })),
    github_login: Type.Optional(
      Type.String({ description: "The user's GitHub login", examples: ['jules2689'] }),
    ),
    last_synced_at: Type.Optional(
      Type.String({
        description: 'The date and time of the last sync.',
        examples: ['2017-02-22T15:49:32.104Z'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time of creation.',
        examples: ['2017-02-22T15:49:32.104Z'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'The date and time of the last update.',
        examples: ['2017-02-22T15:49:32.104Z'],
      }),
    ),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const RefreshSettingSchema = Type.Object(
  {
    refresh_interval: Type.Optional(
      Type.Number({
        description:
          'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
        examples: [60000],
      }),
    ),
  },
  { ref: 'refresh-setting' },
)

export type RefreshSetting = Static<typeof RefreshSettingSchema>

export const WritePinnedSearchSchema = Type.Object(
  {
    query: Type.Optional(Type.String({ examples: ['foo'] })),
    name: Type.Optional(Type.String({ examples: ['bar'] })),
  },
  { ref: 'write-pinned-search' },
)

export type WritePinnedSearch = Static<typeof WritePinnedSearchSchema>

export const PinnedSearchSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'The search ID.', examples: [35778] })),
    user_id: Type.Optional(Type.Number({ description: 'The User ID.', examples: [11741] })),
    query: Type.Optional(
      Type.String({ description: 'The search query.', examples: ['owner:octobox inbox:true'] }),
    ),
    name: Type.Optional(Type.String({ description: 'The search name.', examples: ['Work'] })),
    count: Type.Optional(Type.Number({ description: 'The count.', examples: [0] })),
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time of creation.',
        examples: ['2021-11-23T19:48:39.953Z'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'The date and time of update.',
        examples: ['2021-11-23T19:48:39.953Z'],
      }),
    ),
  },
  { ref: 'pinned-search' },
)

export type PinnedSearch = Static<typeof PinnedSearchSchema>

export const SubjectSchema = Type.Object(
  {
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
  },
  { ref: 'subject' },
)

export type Subject = Static<typeof SubjectSchema>

export const RepoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    owner: Type.Optional(Type.String()),
    repo_url: Type.Optional(Type.String()),
  },
  { ref: 'repo' },
)

export type Repo = Static<typeof RepoSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    github_id: Type.Optional(Type.Integer()),
    reason: Type.Optional(Type.String()),
    unread: Type.Optional(Type.Boolean()),
    archived: Type.Optional(Type.Boolean()),
    starred: Type.Optional(Type.Boolean()),
    url: Type.Optional(Type.String()),
    web_url: Type.Optional(Type.String()),
    last_read_at: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    subject: Type.Optional(SubjectSchema),
    repo: Type.Optional(RepoSchema),
  },
  { ref: 'notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationsSchema = Type.Object(
  {
    pagination: Type.Optional(
      Type.Object({
        total_notifications: Type.Optional(Type.Integer()),
        page: Type.Optional(Type.Integer()),
        total_pages: Type.Optional(Type.Integer()),
        per_page: Type.Optional(Type.Integer()),
      }),
    ),
    types: Type.Optional(Type.Object({ PullRequest: Type.Optional(Type.Integer()) })),
    reasons: Type.Optional(Type.Object({ mention: Type.Optional(Type.Integer()) })),
    unread_repositories: Type.Optional(
      Type.Object({ 'octobox/octobox': Type.Optional(Type.Integer()) }),
    ),
    notifications: Type.Optional(Type.Array(NotificationSchema)),
  },
  { ref: 'notifications' },
)

export type Notifications = Static<typeof NotificationsSchema>

export const SubjectUrlResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    github_id: Type.Optional(Type.Integer()),
    reason: Type.Optional(Type.String()),
    unread: Type.Optional(Type.Boolean()),
    archived: Type.Optional(Type.Boolean()),
    starred: Type.Optional(Type.Boolean()),
    url: Type.Optional(Type.String()),
    web_url: Type.Optional(Type.String()),
    last_read_at: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    subject: Type.Optional(SubjectSchema),
    repo: Type.Optional(RepoSchema),
  },
  { ref: 'subject-url-response' },
)

export type SubjectUrlResponse = Static<typeof SubjectUrlResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }
