import * as v from 'valibot'

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.description('The user ID.'), v.metadata({ examples: [1] })),
      github_id: v.pipe(
        v.number(),
        v.description('The GitHub ID'),
        v.metadata({ examples: [3074765] }),
      ),
      github_login: v.pipe(
        v.string(),
        v.description("The user's GitHub login"),
        v.metadata({ examples: ['jules2689'] }),
      ),
      last_synced_at: v.pipe(
        v.string(),
        v.description('The date and time of the last sync.'),
        v.metadata({ examples: ['2017-02-22T15:49:32.104Z'] }),
      ),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time of creation.'),
        v.metadata({ examples: ['2017-02-22T15:49:32.104Z'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('The date and time of the last update.'),
        v.metadata({ examples: ['2017-02-22T15:49:32.104Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const RefreshSettingSchema = v.pipe(
  v.partial(
    v.object({
      refresh_interval: v.pipe(
        v.number(),
        v.description(
          'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
        ),
        v.metadata({ examples: [60000] }),
      ),
    }),
  ),
  v.metadata({ ref: 'refresh-setting' }),
)

export type RefreshSetting = v.InferOutput<typeof RefreshSettingSchema>

export const WritePinnedSearchSchema = v.pipe(
  v.partial(
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['foo'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['bar'] })),
    }),
  ),
  v.metadata({ ref: 'write-pinned-search' }),
)

export type WritePinnedSearch = v.InferOutput<typeof WritePinnedSearchSchema>

export const PinnedSearchSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.description('The search ID.'), v.metadata({ examples: [35778] })),
      user_id: v.pipe(v.number(), v.description('The User ID.'), v.metadata({ examples: [11741] })),
      query: v.pipe(
        v.string(),
        v.description('The search query.'),
        v.metadata({ examples: ['owner:octobox inbox:true'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The search name.'),
        v.metadata({ examples: ['Work'] }),
      ),
      count: v.pipe(v.number(), v.description('The count.'), v.metadata({ examples: [0] })),
      created_at: v.pipe(
        v.string(),
        v.description('The date and time of creation.'),
        v.metadata({ examples: ['2021-11-23T19:48:39.953Z'] }),
      ),
      updated_at: v.pipe(
        v.string(),
        v.description('The date and time of update.'),
        v.metadata({ examples: ['2021-11-23T19:48:39.953Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'pinned-search' }),
)

export type PinnedSearch = v.InferOutput<typeof PinnedSearchSchema>

export const SubjectSchema = v.pipe(
  v.partial(v.object({ title: v.string(), url: v.string(), type: v.string(), state: v.string() })),
  v.metadata({ ref: 'subject' }),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const RepoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      name: v.string(),
      owner: v.string(),
      repo_url: v.string(),
    }),
  ),
  v.metadata({ ref: 'repo' }),
)

export type Repo = v.InferOutput<typeof RepoSchema>

export const NotificationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      github_id: v.pipe(v.number(), v.integer()),
      reason: v.string(),
      unread: v.boolean(),
      archived: v.boolean(),
      starred: v.boolean(),
      url: v.string(),
      web_url: v.string(),
      last_read_at: v.string(),
      created_at: v.string(),
      updated_at: v.string(),
      subject: SubjectSchema,
      repo: RepoSchema,
    }),
  ),
  v.metadata({ ref: 'notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: v.partial(
        v.object({
          total_notifications: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          total_pages: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
      types: v.partial(v.object({ PullRequest: v.pipe(v.number(), v.integer()) })),
      reasons: v.partial(v.object({ mention: v.pipe(v.number(), v.integer()) })),
      unread_repositories: v.partial(
        v.object({ 'octobox/octobox': v.pipe(v.number(), v.integer()) }),
      ),
      notifications: v.array(NotificationSchema),
    }),
  ),
  v.metadata({ ref: 'notifications' }),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const SubjectUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      github_id: v.pipe(v.number(), v.integer()),
      reason: v.string(),
      unread: v.boolean(),
      archived: v.boolean(),
      starred: v.boolean(),
      url: v.string(),
      web_url: v.string(),
      last_read_at: v.string(),
      created_at: v.string(),
      updated_at: v.string(),
      subject: SubjectSchema,
      repo: RepoSchema,
    }),
  ),
  v.metadata({ ref: 'subject-url-response' }),
)

export type SubjectUrlResponse = v.InferOutput<typeof SubjectUrlResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }
