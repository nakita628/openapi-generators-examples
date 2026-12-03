import { t } from 'elysia'

export const UserSchema = t.Object(
  {
    id: t.Optional(t.Number({ example: 1, description: 'The user ID.' })),
    github_id: t.Optional(t.Number({ example: 3074765, description: 'The GitHub ID' })),
    github_login: t.Optional(
      t.String({ example: 'jules2689', description: "The user's GitHub login" }),
    ),
    last_synced_at: t.Optional(
      t.String({
        example: '2017-02-22T15:49:32.104Z',
        description: 'The date and time of the last sync.',
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2017-02-22T15:49:32.104Z',
        description: 'The date and time of creation.',
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2017-02-22T15:49:32.104Z',
        description: 'The date and time of the last update.',
      }),
    ),
  },
  { title: 'User Information' },
)

export const RefreshSettingSchema = t.Object(
  {
    refresh_interval: t.Optional(
      t.Number({
        example: 60000,
        description:
          'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
      }),
    ),
  },
  { title: 'Refresh Setting' },
)

export const WritePinnedSearchSchema = t.Object(
  {
    query: t.Optional(t.String({ example: 'foo' })),
    name: t.Optional(t.String({ example: 'bar' })),
  },
  { title: 'Post or Patch Pinned Search' },
)

export const PinnedSearchSchema = t.Object(
  {
    id: t.Optional(t.Number({ example: 35778, description: 'The search ID.' })),
    user_id: t.Optional(t.Number({ example: 11741, description: 'The User ID.' })),
    query: t.Optional(
      t.String({ example: 'owner:octobox inbox:true', description: 'The search query.' }),
    ),
    name: t.Optional(t.String({ example: 'Work', description: 'The search name.' })),
    count: t.Optional(t.Number({ example: 0, description: 'The count.' })),
    created_at: t.Optional(
      t.String({
        example: '2021-11-23T19:48:39.953Z',
        description: 'The date and time of creation.',
      }),
    ),
    updated_at: t.Optional(
      t.String({
        example: '2021-11-23T19:48:39.953Z',
        description: 'The date and time of update.',
      }),
    ),
  },
  { title: 'Return Pinned Search' },
)

export const SubjectSchema = t.Object(
  {
    title: t.Optional(t.String()),
    url: t.Optional(t.String()),
    type: t.Optional(t.String()),
    state: t.Optional(t.String()),
  },
  { title: 'Subject' },
)

export const RepoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
    repo_url: t.Optional(t.String()),
  },
  { title: 'Repo' },
)

export const NotificationSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    github_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reason: t.Optional(t.String()),
    unread: t.Optional(t.Boolean()),
    archived: t.Optional(t.Boolean()),
    starred: t.Optional(t.Boolean()),
    url: t.Optional(t.String()),
    web_url: t.Optional(t.String()),
    last_read_at: t.Optional(t.String()),
    created_at: t.Optional(t.String()),
    updated_at: t.Optional(t.String()),
    subject: t.Optional(SubjectSchema),
    repo: t.Optional(RepoSchema),
  },
  { title: 'Notification' },
)

export const NotificationsSchema = t.Object(
  {
    pagination: t.Optional(
      t.Object({
        total_notifications: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        total_pages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    types: t.Optional(
      t.Object({ PullRequest: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    reasons: t.Optional(
      t.Object({ mention: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    unread_repositories: t.Optional(
      t.Object({ 'octobox/octobox': t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    notifications: t.Optional(t.Array(NotificationSchema)),
  },
  { title: 'Notifications' },
)

export const SubjectUrlResponseSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    github_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reason: t.Optional(t.String()),
    unread: t.Optional(t.Boolean()),
    archived: t.Optional(t.Boolean()),
    starred: t.Optional(t.Boolean()),
    url: t.Optional(t.String()),
    web_url: t.Optional(t.String()),
    last_read_at: t.Optional(t.String()),
    created_at: t.Optional(t.String()),
    updated_at: t.Optional(t.String()),
    subject: t.Optional(SubjectSchema),
    repo: t.Optional(RepoSchema),
  },
  { title: 'Subject URL Response' },
)
