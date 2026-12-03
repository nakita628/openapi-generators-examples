import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserSchema = v.partial(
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
)

export type User = v.InferOutput<typeof UserSchema>

export const RefreshSettingSchema = v.partial(
  v.object({
    refresh_interval: v.pipe(
      v.number(),
      v.description(
        'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
      ),
      v.metadata({ examples: [60000] }),
    ),
  }),
)

export type RefreshSetting = v.InferOutput<typeof RefreshSettingSchema>

export const WritePinnedSearchSchema = v.partial(
  v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['foo'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['bar'] })),
  }),
)

export type WritePinnedSearch = v.InferOutput<typeof WritePinnedSearchSchema>

export const PinnedSearchSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('The search ID.'), v.metadata({ examples: [35778] })),
    user_id: v.pipe(v.number(), v.description('The User ID.'), v.metadata({ examples: [11741] })),
    query: v.pipe(
      v.string(),
      v.description('The search query.'),
      v.metadata({ examples: ['owner:octobox inbox:true'] }),
    ),
    name: v.pipe(v.string(), v.description('The search name.'), v.metadata({ examples: ['Work'] })),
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
)

export type PinnedSearch = v.InferOutput<typeof PinnedSearchSchema>

export const SubjectSchema = v.partial(
  v.object({ title: v.string(), url: v.string(), type: v.string(), state: v.string() }),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const RepoSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    owner: v.string(),
    repo_url: v.string(),
  }),
)

export type Repo = v.InferOutput<typeof RepoSchema>

export const NotificationSchema = v.partial(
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
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationsSchema = v.partial(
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
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const SubjectUrlResponseSchema = v.partial(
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
)

export type SubjectUrlResponse = v.InferOutput<typeof SubjectUrlResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }

export const postApiNotificationsArchiveSelectedJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const deleteApiNotificationsDeleteSelectedJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getApiNotificationsJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(100),
      ),
      starred: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      archive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      q: v.string(),
    }),
  ),
  response: NotificationsSchema,
})

export const getApiNotificationsLookupJsonHandler = defineHandler({
  query: v.partial(v.object({ url: v.string() })),
  response: SubjectUrlResponseSchema,
})

export const getApiNotificationsMarkReadSelectedJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const postApiNotificationsMuteSelectedJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const postApiNotificationsIdStarJsonHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiNotificationsSyncJsonHandler = defineHandler({
  response: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
})

export const getApiNotificationsSyncingJsonHandler = defineHandler({
  response: v.pipe(
    v.partial(
      v.object({
        error: v.pipe(v.nullable(v.string()), v.description('Any error from the last sync job')),
      }),
    ),
    v.metadata({ examples: [{ error: null }] }),
  ),
})

export const getApiNotificationsUnreadCountJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(
        v.number(),
        v.description('The number of unread notifications.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
})

export const getApiPinnedSearchesJsonHandler = defineHandler({
  response: v.array(PinnedSearchSchema),
})

export const postApiPinnedSearchesJsonHandler = defineHandler({
  json: WritePinnedSearchSchema,
  response: PinnedSearchSchema,
})

export const getApiPinnedSearchesIdJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: PinnedSearchSchema,
})

export const deleteApiPinnedSearchesIdJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const patchApiPinnedSearchesIdJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: WritePinnedSearchSchema,
  response: PinnedSearchSchema,
})

export const getApiUsersProfileJsonHandler = defineHandler({ response: UserSchema })

export const deleteApiUsersIdJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: UserSchema,
})

export const patchApiUsersIdJsonHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.partial(
    v.object({
      personal_access_token: v.string(),
      refresh_interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: RefreshSettingSchema,
})
