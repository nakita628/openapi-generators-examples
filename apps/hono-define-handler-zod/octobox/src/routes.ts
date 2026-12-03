import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserSchema = z.object({
  id: z
    .number()
    .meta({ description: 'The user ID.', examples: [1] })
    .exactOptional(),
  github_id: z
    .number()
    .meta({ description: 'The GitHub ID', examples: [3074765] })
    .exactOptional(),
  github_login: z
    .string()
    .meta({ description: "The user's GitHub login", examples: ['jules2689'] })
    .exactOptional(),
  last_synced_at: z
    .string()
    .meta({
      description: 'The date and time of the last sync.',
      examples: ['2017-02-22T15:49:32.104Z'],
    })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'The date and time of creation.', examples: ['2017-02-22T15:49:32.104Z'] })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({
      description: 'The date and time of the last update.',
      examples: ['2017-02-22T15:49:32.104Z'],
    })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const RefreshSettingSchema = z.object({
  refresh_interval: z
    .number()
    .meta({
      description:
        'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
      examples: [60000],
    })
    .exactOptional(),
})

export type RefreshSetting = z.infer<typeof RefreshSettingSchema>

export const WritePinnedSearchSchema = z.object({
  query: z
    .string()
    .meta({ examples: ['foo'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['bar'] })
    .exactOptional(),
})

export type WritePinnedSearch = z.infer<typeof WritePinnedSearchSchema>

export const PinnedSearchSchema = z.object({
  id: z
    .number()
    .meta({ description: 'The search ID.', examples: [35778] })
    .exactOptional(),
  user_id: z
    .number()
    .meta({ description: 'The User ID.', examples: [11741] })
    .exactOptional(),
  query: z
    .string()
    .meta({ description: 'The search query.', examples: ['owner:octobox inbox:true'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The search name.', examples: ['Work'] })
    .exactOptional(),
  count: z
    .number()
    .meta({ description: 'The count.', examples: [0] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'The date and time of creation.', examples: ['2021-11-23T19:48:39.953Z'] })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ description: 'The date and time of update.', examples: ['2021-11-23T19:48:39.953Z'] })
    .exactOptional(),
})

export type PinnedSearch = z.infer<typeof PinnedSearchSchema>

export const SubjectSchema = z.object({
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
  type: z.string().exactOptional(),
  state: z.string().exactOptional(),
})

export type Subject = z.infer<typeof SubjectSchema>

export const RepoSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
  owner: z.string().exactOptional(),
  repo_url: z.string().exactOptional(),
})

export type Repo = z.infer<typeof RepoSchema>

export const NotificationSchema = z.object({
  id: z.int().exactOptional(),
  github_id: z.int().exactOptional(),
  reason: z.string().exactOptional(),
  unread: z.boolean().exactOptional(),
  archived: z.boolean().exactOptional(),
  starred: z.boolean().exactOptional(),
  url: z.string().exactOptional(),
  web_url: z.string().exactOptional(),
  last_read_at: z.string().exactOptional(),
  created_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
  subject: SubjectSchema.exactOptional(),
  repo: RepoSchema.exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationsSchema = z.object({
  pagination: z
    .object({
      total_notifications: z.int().exactOptional(),
      page: z.int().exactOptional(),
      total_pages: z.int().exactOptional(),
      per_page: z.int().exactOptional(),
    })
    .exactOptional(),
  types: z.object({ PullRequest: z.int().exactOptional() }).exactOptional(),
  reasons: z.object({ mention: z.int().exactOptional() }).exactOptional(),
  unread_repositories: z.object({ 'octobox/octobox': z.int().exactOptional() }).exactOptional(),
  notifications: z.array(NotificationSchema).exactOptional(),
})

export type Notifications = z.infer<typeof NotificationsSchema>

export const SubjectUrlResponseSchema = z.object({
  id: z.int().exactOptional(),
  github_id: z.int().exactOptional(),
  reason: z.string().exactOptional(),
  unread: z.boolean().exactOptional(),
  archived: z.boolean().exactOptional(),
  starred: z.boolean().exactOptional(),
  url: z.string().exactOptional(),
  web_url: z.string().exactOptional(),
  last_read_at: z.string().exactOptional(),
  created_at: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
  subject: SubjectSchema.exactOptional(),
  repo: RepoSchema.exactOptional(),
})

export type SubjectUrlResponse = z.infer<typeof SubjectUrlResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }

export const postApiNotificationsArchiveSelectedJsonHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const deleteApiNotificationsDeleteSelectedJsonHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getApiNotificationsJsonHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .exactOptional(),
    starred: z.stringbool().exactOptional(),
    archive: z.stringbool().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: NotificationsSchema,
})

export const getApiNotificationsLookupJsonHandler = defineHandler({
  query: z.object({ url: z.string().exactOptional() }),
  response: SubjectUrlResponseSchema,
})

export const getApiNotificationsMarkReadSelectedJsonHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const postApiNotificationsMuteSelectedJsonHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const postApiNotificationsIdStarJsonHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiNotificationsSyncJsonHandler = defineHandler({
  response: z.object({}).meta({ examples: [{}] }),
})

export const getApiNotificationsSyncingJsonHandler = defineHandler({
  response: z
    .object({
      error: z
        .string()
        .nullable()
        .meta({ description: 'Any error from the last sync job' })
        .exactOptional(),
    })
    .meta({ examples: [{ error: null }] }),
})

export const getApiNotificationsUnreadCountJsonHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The number of unread notifications.', examples: [1] })
      .exactOptional(),
  }),
})

export const getApiPinnedSearchesJsonHandler = defineHandler({
  response: z.array(PinnedSearchSchema),
})

export const postApiPinnedSearchesJsonHandler = defineHandler({
  json: WritePinnedSearchSchema,
  response: PinnedSearchSchema,
})

export const getApiPinnedSearchesIdJsonHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: PinnedSearchSchema,
})

export const deleteApiPinnedSearchesIdJsonHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const patchApiPinnedSearchesIdJsonHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: WritePinnedSearchSchema,
  response: PinnedSearchSchema,
})

export const getApiUsersProfileJsonHandler = defineHandler({ response: UserSchema })

export const deleteApiUsersIdJsonHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: UserSchema,
})

export const patchApiUsersIdJsonHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({
    personal_access_token: z.string().exactOptional(),
    refresh_interval: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: RefreshSettingSchema,
})
