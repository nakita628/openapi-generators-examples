import * as z from 'zod'

export const UserSchema = z
  .object({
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
      .meta({
        description: 'The date and time of creation.',
        examples: ['2017-02-22T15:49:32.104Z'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'The date and time of the last update.',
        examples: ['2017-02-22T15:49:32.104Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'user' })

export type User = z.infer<typeof UserSchema>

export const RefreshSettingSchema = z
  .object({
    refresh_interval: z
      .number()
      .meta({
        description:
          'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
        examples: [60000],
      })
      .exactOptional(),
  })
  .meta({ ref: 'refresh-setting' })

export type RefreshSetting = z.infer<typeof RefreshSettingSchema>

export const WritePinnedSearchSchema = z
  .object({
    query: z
      .string()
      .meta({ examples: ['foo'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['bar'] })
      .exactOptional(),
  })
  .meta({ ref: 'write-pinned-search' })

export type WritePinnedSearch = z.infer<typeof WritePinnedSearchSchema>

export const PinnedSearchSchema = z
  .object({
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
      .meta({
        description: 'The date and time of creation.',
        examples: ['2021-11-23T19:48:39.953Z'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'The date and time of update.', examples: ['2021-11-23T19:48:39.953Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'pinned-search' })

export type PinnedSearch = z.infer<typeof PinnedSearchSchema>

export const SubjectSchema = z
  .object({
    title: z.string().exactOptional(),
    url: z.string().exactOptional(),
    type: z.string().exactOptional(),
    state: z.string().exactOptional(),
  })
  .meta({ ref: 'subject' })

export type Subject = z.infer<typeof SubjectSchema>

export const RepoSchema = z
  .object({
    id: z.int().exactOptional(),
    name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
    repo_url: z.string().exactOptional(),
  })
  .meta({ ref: 'repo' })

export type Repo = z.infer<typeof RepoSchema>

export const NotificationSchema = z
  .object({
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
  .meta({ ref: 'notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationsSchema = z
  .object({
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
  .meta({ ref: 'notifications' })

export type Notifications = z.infer<typeof NotificationsSchema>

export const SubjectUrlResponseSchema = z
  .object({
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
  .meta({ ref: 'subject-url-response' })

export type SubjectUrlResponse = z.infer<typeof SubjectUrlResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }
