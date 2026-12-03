import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const RefreshSettingSchema = Schema.Struct({
  refresh_interval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The refresh interval on which a sync should be initiated (while viewing the app). In milliseconds.',
      jsonSchemaExamples: [60000],
    }),
  ),
})

export type RefreshSetting = Schema.Schema.Type<typeof RefreshSettingSchema>

export const WritePinnedSearchSchema = Schema.Struct({
  query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['foo'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bar'] })),
})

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
})

export type PinnedSearch = Schema.Schema.Type<typeof PinnedSearchSchema>

export const SubjectSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
})

export type Subject = Schema.Schema.Type<typeof SubjectSchema>

export const RepoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
  repo_url: Schema.optionalKey(Schema.String),
})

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
})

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
})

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
})

export type SubjectUrlResponse = Schema.Schema.Type<typeof SubjectUrlResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Octobox-API' }

export const postApiNotificationsArchiveSelectedJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const deleteApiNotificationsDeleteSelectedJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getApiNotificationsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)),
      ),
      starred: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      archive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationsSchema),
})

export const getApiNotificationsLookupJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SubjectUrlResponseSchema),
})

export const getApiNotificationsMarkReadSelectedJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const postApiNotificationsMuteSelectedJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const postApiNotificationsIdStarJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postApiNotificationsSyncJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
})

export const getApiNotificationsSyncingJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      error: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Any error from the last sync job' }),
      ),
    }).annotate({ jsonSchemaExamples: [{ error: null }] }),
  ),
})

export const getApiNotificationsUnreadCountJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The number of unread notifications.',
          jsonSchemaExamples: [1],
        }),
      ),
    }),
  ),
})

export const getApiPinnedSearchesJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PinnedSearchSchema)),
})

export const postApiPinnedSearchesJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritePinnedSearchSchema),
  response: Schema.toStandardSchemaV1(PinnedSearchSchema),
})

export const getApiPinnedSearchesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PinnedSearchSchema),
})

export const deleteApiPinnedSearchesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const patchApiPinnedSearchesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WritePinnedSearchSchema),
  response: Schema.toStandardSchemaV1(PinnedSearchSchema),
})

export const getApiUsersProfileJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteApiUsersIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchApiUsersIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      personal_access_token: Schema.optionalKey(Schema.String),
      refresh_interval: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RefreshSettingSchema),
})
