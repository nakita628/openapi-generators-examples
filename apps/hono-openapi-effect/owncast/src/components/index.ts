import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({ error: Schema.optionalKey(Schema.String) })
  .annotate({ description: 'Structure for an error response' })
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const BaseAPIResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  success: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ description: 'Simple API response' })
  .annotate({ identifier: 'BaseAPIResponse' })

export type BaseAPIResponse = Schema.Schema.Type<typeof BaseAPIResponseSchema>

export const StatusSchema = Schema.Struct({
  serverTime: Schema.optionalKey(Schema.String),
  lastConnectTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastDisconnectTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  versionNumber: Schema.optionalKey(Schema.String),
  viewerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  online: Schema.optionalKey(Schema.Boolean),
  streamTitle: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Response for status' })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const EmojiSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the emoji' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL for the emoji image' })),
})
  .annotate({ description: 'Name and url for an emoji' })
  .annotate({ identifier: 'Emoji' })

export type Emoji = Schema.Schema.Type<typeof EmojiSchema>

export const EmojisSchema = Schema.Array(EmojiSchema).annotate({ identifier: 'Emojis' })

export type Emojis = Schema.Schema.Type<typeof EmojisSchema>

export const AnonymousUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  accessToken: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AnonymousUser' })

export type AnonymousUser = Schema.Schema.Type<typeof AnonymousUserSchema>

export const UserSchema = Schema.Struct({
  createdAt: Schema.optionalKey(Schema.String),
  disabledAt: Schema.optionalKey(Schema.String),
  nameChangedAt: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  previousNames: Schema.optionalKey(Schema.Array(Schema.String)),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  authProviders: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Friendly names of the external auth methods this user signed in with (e.g. IndieAuth, Fediverse, or a plugin slug). Absent for anonymous users.',
    }),
  ),
  displayColor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  isBot: Schema.optionalKey(Schema.Boolean),
  authenticated: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserWithDisabledReasonSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    disabledReason: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reason provided when the user was disabled.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserWithDisabledReason' })

export type UserWithDisabledReason = Schema.Schema.Type<typeof UserWithDisabledReasonSchema>

export const UsersSchema = Schema.Array(UserWithDisabledReasonSchema).annotate({
  identifier: 'Users',
})

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const PaginatedUsersSchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  results: Schema.optionalKey(UsersSchema),
}).annotate({ identifier: 'PaginatedUsers' })

export type PaginatedUsers = Schema.Schema.Type<typeof PaginatedUsersSchema>

export const FollowerSchema = Schema.Struct({
  link: Schema.optionalKey(Schema.String.annotate({ description: 'The IRI of the remote actor.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the follower.' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account username of the remote actor.' }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({ description: 'The avatar image of the follower.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'When this follow request was created.' }),
  ),
  disabledAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'When this follower was rejected or disabled.' }),
  ),
}).annotate({ identifier: 'Follower' })

export type Follower = Schema.Schema.Type<typeof FollowerSchema>

export const FollowersSchema = Schema.Array(FollowerSchema).annotate({ identifier: 'Followers' })

export type Followers = Schema.Schema.Type<typeof FollowersSchema>

export const PaginatedFollowersSchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  results: Schema.optionalKey(FollowersSchema),
}).annotate({ identifier: 'PaginatedFollowers' })

export type PaginatedFollowers = Schema.Schema.Type<typeof PaginatedFollowersSchema>

export const FederatedServerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for the federated server',
    }),
  ),
  iri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'IRI/URL of the federated server',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the federated server' }),
  ),
  logoUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "URL of the server's logo image",
    }),
  ),
  isOnline: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the server is currently online/streaming' }),
  ),
  streamTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the current stream (when online)' }),
  ),
  streamDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the current stream (when online)' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags associated with the current stream',
    }),
  ),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the current stream thumbnail',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-friendly display name of the federated server' }),
  ),
  summary: Schema.optionalKey(Schema.String),
  lastSeenOnline: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last time the server was seen online' }),
  ),
  lastStatusUpdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last time we received a status update' }),
  ),
  addedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When we started tracking this server' }),
  ),
  followedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When we started following this server' }),
  ),
  username: Schema.optionalKey(Schema.String),
  acceptedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  rejectedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  pending: Schema.optionalKey(Schema.Boolean),
  followStatus: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'A federated Owncast server that we follow' })
  .annotate({ identifier: 'FederatedServer' })

export type FederatedServer = Schema.Schema.Type<typeof FederatedServerSchema>

export const PublicFederatedServerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iri: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  name: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  logoUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  isOnline: Schema.optionalKey(Schema.Boolean),
  streamTitle: Schema.optionalKey(Schema.String),
  streamDescription: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})
  .annotate({ description: 'A public featured Owncast server, ordered by canonical priority.' })
  .annotate({ identifier: 'PublicFederatedServer' })

export type PublicFederatedServer = Schema.Schema.Type<typeof PublicFederatedServerSchema>

export const EventSchema = Schema.Struct({
  timestamp: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const UserEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
  hiddenAt: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'UserEvent' })

export type UserEvent = Schema.Schema.Type<typeof UserEventSchema>

export const MessageEventSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'MessageEvent' })

export type MessageEvent = Schema.Schema.Type<typeof MessageEventSchema>

export const UserMessageSchema = (() => {
  const M0 = EventSchema
  const M1 = UserEventSchema
  const M2 = MessageEventSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserMessage' })

export type UserMessage = Schema.Schema.Type<typeof UserMessageSchema>

export const SystemMessageSchema = (() => {
  const M0 = EventSchema
  const M1 = MessageEventSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SystemMessage' })

export type SystemMessage = Schema.Schema.Type<typeof SystemMessageSchema>

export const ActionMessageSchema = (() => {
  const M0 = EventSchema
  const M1 = MessageEventSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ActionMessage' })

export type ActionMessage = Schema.Schema.Type<typeof ActionMessageSchema>

export const FederatedActionSchema = (() => {
  const M0 = EventSchema
  const M1 = MessageEventSchema
  const M2 = Schema.Struct({
    image: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'FederatedAction' })

export type FederatedAction = Schema.Schema.Type<typeof FederatedActionSchema>

export const ChatMessagesSchema = Schema.Array(
  Schema.Union([
    UserMessageSchema,
    SystemMessageSchema,
    ActionMessageSchema,
    FederatedActionSchema,
  ]),
).annotate({ identifier: 'ChatMessages' })

export type ChatMessages = Schema.Schema.Type<typeof ChatMessagesSchema>

export const SystemActionEventSchema = (() => {
  const M0 = EventSchema
  const M1 = MessageEventSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SystemActionEvent' })

export type SystemActionEvent = Schema.Schema.Type<typeof SystemActionEventSchema>

export const SocialHandleSchema = Schema.Struct({
  platform: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  icon: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SocialHandle' })

export type SocialHandle = Schema.Schema.Type<typeof SocialHandleSchema>

export const ExternalActionSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
  html: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  icon: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(Schema.String),
  openExternally: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ExternalAction' })

export type ExternalAction = Schema.Schema.Type<typeof ExternalActionSchema>

export const BrowserConfigSchema = Schema.Struct({
  publicKey: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'BrowserConfig' })

export type BrowserConfig = Schema.Schema.Type<typeof BrowserConfigSchema>

export const NotificationConfigSchema = Schema.Struct({
  browser: Schema.optionalKey(BrowserConfigSchema),
}).annotate({ identifier: 'NotificationConfig' })

export type NotificationConfig = Schema.Schema.Type<typeof NotificationConfigSchema>

export const FederationConfigSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.String),
  followerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
  hideFollowersTab: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'FederationConfig' })

export type FederationConfig = Schema.Schema.Type<typeof FederationConfigSchema>

export const AutoplayModeSchema = Schema.Literals(['off', 'always', 'sound-only'])
  .annotate({ description: 'Viewer autoplay behavior.' })
  .annotate({ identifier: 'AutoplayMode' })

export type AutoplayMode = Schema.Schema.Type<typeof AutoplayModeSchema>

export const AuthenticationConfigSchema = Schema.Struct({
  indieAuthEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AuthenticationConfig' })

export type AuthenticationConfig = Schema.Schema.Type<typeof AuthenticationConfigSchema>

export const WebConfigSchema = Schema.Struct({
  appearanceVariables: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.optionalKey(Schema.String),
  customStyles: Schema.optionalKey(Schema.String),
  streamTitle: Schema.optionalKey(Schema.String),
  offlineMessage: Schema.optionalKey(Schema.String),
  logo: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  socketHostOverride: Schema.optionalKey(Schema.String),
  extraPageContent: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  socialHandles: Schema.optionalKey(Schema.Array(SocialHandleSchema)),
  externalActions: Schema.optionalKey(Schema.Array(ExternalActionSchema)),
  notifications: Schema.optionalKey(NotificationConfigSchema),
  federation: Schema.optionalKey(FederationConfigSchema),
  maxSocketPayloadSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hideViewerCount: Schema.optionalKey(Schema.Boolean),
  chatDisabled: Schema.optionalKey(Schema.Boolean),
  chatRequireAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether users must authenticate before sending chat messages',
    }),
  ),
  nsfw: Schema.optionalKey(Schema.Boolean),
  autoplay: Schema.optionalKey(AutoplayModeSchema),
  authentication: Schema.optionalKey(AuthenticationConfigSchema),
}).annotate({ identifier: 'WebConfig' })

export type WebConfig = Schema.Schema.Type<typeof WebConfigSchema>

export const YPDetailsSchema = Schema.Struct({
  lastConnectTime: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  streamTitle: Schema.optionalKey(Schema.String),
  logo: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  social: Schema.optionalKey(Schema.Array(SocialHandleSchema)),
  viewerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  overallMaxViewerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sessionMaxViewerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nsfw: Schema.optionalKey(Schema.Boolean),
  online: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'YPDetails' })

export type YPDetails = Schema.Schema.Type<typeof YPDetailsSchema>

export const VideoVariantSchema = Schema.Struct({
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VideoVariant' })

export type VideoVariant = Schema.Schema.Type<typeof VideoVariantSchema>

export const CmcdReportSchema = Schema.Struct({
  v: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'CMCD version of the report' }),
  ),
  sid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Session ID identifying the player session' }),
  ),
  e: Schema.optionalKey(
    Schema.String.annotate({ description: 'Event type that triggered the report (event mode)' }),
  ),
  ts: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Timestamp of the report in epoch milliseconds' }),
  ),
  sta: Schema.optionalKey(Schema.String.annotate({ description: 'Player state token' })),
  mtp: Schema.optionalKey(Schema.Number.annotate({ description: 'Measured throughput in kbps' })),
  ltc: Schema.optionalKey(Schema.Number.annotate({ description: 'Live latency in milliseconds' })),
  bs: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Buffer starvation occurred' })),
  ec: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error code accompanying an error event' }),
  ),
  ttlb: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time to last byte in milliseconds (response mode)' }),
  ),
  sn: Schema.optionalKey(Schema.Number.annotate({ description: 'Report sequence number' })),
})
  .annotate({
    description:
      'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
  })
  .annotate({ identifier: 'CmcdReport' })

export type CmcdReport = Schema.Schema.Type<typeof CmcdReportSchema>

export const CmcdReportBodySchema = Schema.Union([
  CmcdReportSchema,
  Schema.Array(CmcdReportSchema),
]).annotate({ identifier: 'CmcdReportBody' })

export type CmcdReportBody = Schema.Schema.Type<typeof CmcdReportBodySchema>

export const PlaybackMetricsSchema = Schema.Struct({
  bandwidth: Schema.optionalKey(
    Schema.Number.annotate({ description: "The player's measured throughput in kbps." }),
  ),
  latency: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'How far behind the live edge the player is, in seconds.',
    }),
  ),
  errors: Schema.Number.annotate({
    description:
      'Errors since the previous report, not a running total. Reports accumulate, so a client sending a cumulative count inflates the recorded figure.',
  }),
  downloadDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description: "How long the player's most recent segment took to download, in seconds.",
    }),
  ),
  qualityVariantChanges: Schema.Number.annotate({
    description: 'Quality variant switches since the previous report, not a running total.',
  }),
}).annotate({ identifier: 'PlaybackMetrics' })

export type PlaybackMetrics = Schema.Schema.Type<typeof PlaybackMetricsSchema>

export const InboundStreamDetailsSchema = Schema.Struct({
  videoCodec: Schema.optionalKey(Schema.String),
  audioCodec: Schema.optionalKey(Schema.String),
  encoder: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  videoBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  audioBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  framerate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
}).annotate({ identifier: 'InboundStreamDetails' })

export type InboundStreamDetails = Schema.Schema.Type<typeof InboundStreamDetailsSchema>

export const BroadcasterSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  remoteAddr: Schema.optionalKey(Schema.String),
  streamDetails: Schema.optionalKey(InboundStreamDetailsSchema),
}).annotate({ identifier: 'Broadcaster' })

export type Broadcaster = Schema.Schema.Type<typeof BroadcasterSchema>

export const StreamOutputVariantSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  videoPassthrough: Schema.optionalKey(Schema.Boolean),
  audioPassthrough: Schema.optionalKey(Schema.Boolean),
  videoBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  audioBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  scaledWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  scaledHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  framerate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cpuUsageLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'StreamOutputVariant' })

export type StreamOutputVariant = Schema.Schema.Type<typeof StreamOutputVariantSchema>

export const LatencyLevelSchema = Schema.Struct({
  level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'LatencyLevel' })

export type LatencyLevel = Schema.Schema.Type<typeof LatencyLevelSchema>

export const CurrentBroadcastSchema = Schema.Struct({
  outputSettings: Schema.optionalKey(Schema.Array(StreamOutputVariantSchema)),
  latencyLevel: Schema.optionalKey(LatencyLevelSchema),
}).annotate({ identifier: 'CurrentBroadcast' })

export type CurrentBroadcast = Schema.Schema.Type<typeof CurrentBroadcastSchema>

export const StreamHealthOverviewSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  healthPercentage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  representation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  healthy: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'StreamHealthOverview' })

export type StreamHealthOverview = Schema.Schema.Type<typeof StreamHealthOverviewSchema>

export const BrowserNotificationConfigurationSchema = Schema.Struct({
  goLiveMessage: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'BrowserNotificationConfiguration' })

export type BrowserNotificationConfiguration = Schema.Schema.Type<
  typeof BrowserNotificationConfigurationSchema
>

export const DiscordNotificationConfigurationSchema = Schema.Struct({
  webhook: Schema.optionalKey(Schema.String),
  goLiveMessage: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DiscordNotificationConfiguration' })

export type DiscordNotificationConfiguration = Schema.Schema.Type<
  typeof DiscordNotificationConfigurationSchema
>

export const S3InfoSchema = Schema.Struct({
  endpoint: Schema.optionalKey(Schema.String),
  accessKey: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  bucket: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  acl: Schema.optionalKey(Schema.String),
  pathPrefix: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  forcePathStyle: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'S3Info' })

export type S3Info = Schema.Schema.Type<typeof S3InfoSchema>

export const StreamKeySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  comment: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'StreamKey' })

export type StreamKey = Schema.Schema.Type<typeof StreamKeySchema>

export const TimestampedValueSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  value: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'TimestampedValue' })

export type TimestampedValue = Schema.Schema.Type<typeof TimestampedValueSchema>

export const GeoDetailsSchema = Schema.Struct({
  countryCode: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
  timeZone: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GeoDetails' })

export type GeoDetails = Schema.Schema.Type<typeof GeoDetailsSchema>

export const ViewerSchema = Schema.Struct({
  firstSeen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  geo: Schema.optionalKey(Schema.Union([GeoDetailsSchema, Schema.Null])),
  userAgent: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  clientID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Viewer' })

export type Viewer = Schema.Schema.Type<typeof ViewerSchema>

export const PlaybackClientHealthSchema = Schema.StructWithRest(
  Schema.Struct({
    source: Schema.Literals(['client', 'server']).annotate({
      description:
        'Whether the player is currently reporting its own playback, or the server is measuring it while serving segments. Individual values can still come from the other side, most often the segment download duration of a player that reports everything except how long its downloads took.',
    }),
    lastUpdate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the most recent measurement of any value for this client arrived.',
    }),
    playerState: Schema.optionalKey(
      Schema.Literals(['p', 'a', 'w', 'k', 'e']).annotate({
        description:
          'Latest player state from CMCD, where p is playing, a is paused, w is buffering, k is seeking, and e is ended.',
      }),
    ),
    measurementStatus: Schema.optionalKey(
      Schema.Literal('unmeasurable').annotate({
        description: 'Explains why the server could not produce a trustworthy segment measurement.',
      }),
    ),
    bandwidthKbps: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          "How fast video is reaching the client, either the player's own throughput estimate or the rate at which the server served its most recent segment. Server-side measurement may be unavailable when the server cannot see a trustworthy transfer, so clients report null unless the player measures itself.",
      }),
    ),
    latencySeconds: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'How far behind the live edge the client is playing. Only players that report it provide this, currently those supporting CMCD and those using the deprecated playback metrics endpoint.',
      }),
    ),
    downloadSeconds: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: "How long the client's most recent video segment took to transfer.",
      }),
    ),
    bitrateKbps: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'Encoded bitrate of the quality variant the client is playing, as advertised in the stream playlist. That figure includes audio, so it is near but not equal to the configured video bitrate of the matching output variant. Only players that report it provide this.',
      }),
    ),
    errorCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          "Errors, including buffering, since this client started playing. Null for a client the server can only observe, which reveals nothing about the player's errors.",
      }),
    ),
    qualityVariantChanges: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'Quality variant switches since this client started playing. Null when the client reveals nothing about the quality it is playing.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'source',
          'lastUpdate',
          'playerState',
          'measurementStatus',
          'bandwidthKbps',
          'latencySeconds',
          'downloadSeconds',
          'bitrateKbps',
          'errorCount',
          'qualityVariantChanges',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The most recent playback measurements for one client. A measurement is null when it is\nunknown for this client rather than measured as zero, because not every player reports every\nvalue, server-side observation cannot measure latency at all, and a value the player has\nstopped reporting expires rather than standing in for the current one.',
  })
  .annotate({ identifier: 'PlaybackClientHealth' })

export type PlaybackClientHealth = Schema.Schema.Type<typeof PlaybackClientHealthSchema>

export const PlaybackClientSchema = Schema.StructWithRest(
  Schema.Struct({
    clientID: Schema.String.annotate({
      description:
        'Playback identity of the client. The player-supplied CMCD session ID when it provides one, otherwise the same request-derived identity used for viewers.',
    }),
    viewerID: Schema.String.annotate({
      description:
        'Request-derived identity of the viewer this client belongs to. Clients sharing an address and user agent share a viewer identity.',
    }),
    firstSeen: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    geo: Schema.optionalKey(Schema.Union([GeoDetailsSchema, Schema.Null])),
    userAgent: Schema.optionalKey(Schema.String),
    ipAddress: Schema.optionalKey(Schema.String),
    playback: Schema.optionalKey(
      Schema.Union([PlaybackClientHealthSchema, Schema.Null]).annotate({
        description:
          'Null when no playback measurements exist for this client. A non-null playback object with measurementStatus explains why server-side measurements are unavailable.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['clientID', 'viewerID', 'firstSeen', 'geo', 'userAgent', 'ipAddress', 'playback'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description:
      'A single client currently playing back video, with its most recent playback health.',
  })
  .annotate({ identifier: 'PlaybackClient' })

export type PlaybackClient = Schema.Schema.Type<typeof PlaybackClientSchema>

export const CollectedMetricsSchema = Schema.Struct({
  disk: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
  memory: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
  cpu: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
}).annotate({ identifier: 'CollectedMetrics' })

export type CollectedMetrics = Schema.Schema.Type<typeof CollectedMetricsSchema>

export const ChatClientSchema = Schema.Struct({
  connectedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(UserSchema),
  geo: Schema.optionalKey(Schema.Union([GeoDetailsSchema, Schema.Null])),
  userAgent: Schema.optionalKey(Schema.String),
  messageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ChatClient' })

export type ChatClient = Schema.Schema.Type<typeof ChatClientSchema>

export const ChatClientsSchema = Schema.Array(ChatClientSchema).annotate({
  identifier: 'ChatClients',
})

export type ChatClients = Schema.Schema.Type<typeof ChatClientsSchema>

export const IPAddressSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ipAddress: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'IPAddress' })

export type IPAddress = Schema.Schema.Type<typeof IPAddressSchema>

export const WebhookEventTypeSchema = Schema.Literals([
  'CHAT',
  'USER_JOINED',
  'USER_PARTED',
  'NAME_CHANGE',
  'FEDIVERSE_ENGAGEMENT_FOLLOW',
  'VISIBILITY-UPDATE',
  'PING',
  'PONG',
  'STREAM_STARTED',
  'STREAM_STOPPED',
  'STREAM_TITLE_UPDATED',
  'SYSTEM',
  'CHAT_ACTION',
]).annotate({ identifier: 'WebhookEventType' })

export type WebhookEventType = Schema.Schema.Type<typeof WebhookEventTypeSchema>

export const WebhookSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastUsed: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  url: Schema.optionalKey(Schema.String),
  events: Schema.optionalKey(Schema.Array(WebhookEventTypeSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ExternalAPIUserSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastUsedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  accessToken: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  displayColor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  isBot: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ExternalAPIUser' })

export type ExternalAPIUser = Schema.Schema.Type<typeof ExternalAPIUserSchema>

export const MessageVisibilityUpdateSchema = Schema.Struct({
  idArray: Schema.optionalKey(Schema.Array(Schema.String)),
  visible: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'MessageVisibilityUpdate' })

export type MessageVisibilityUpdate = Schema.Schema.Type<typeof MessageVisibilityUpdateSchema>

export const ModerationConnectedClientSchema = Schema.Struct({
  connectedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  userAgent: Schema.optionalKey(Schema.String),
  geo: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  messageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ModerationConnectedClient' })

export type ModerationConnectedClient = Schema.Schema.Type<typeof ModerationConnectedClientSchema>

export const ModerationUserDetailsSchema = Schema.Struct({
  user: Schema.optionalKey(UserWithDisabledReasonSchema),
  connectedClients: Schema.optionalKey(Schema.Array(ModerationConnectedClientSchema)),
  messages: Schema.optionalKey(Schema.Array(UserMessageSchema)),
}).annotate({ identifier: 'ModerationUserDetails' })

export type ModerationUserDetails = Schema.Schema.Type<typeof ModerationUserDetailsSchema>

export const FederatedActivitySchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  iri: Schema.optionalKey(Schema.String),
  actorIRI: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FederatedActivity' })

export type FederatedActivity = Schema.Schema.Type<typeof FederatedActivitySchema>

export const PaginatedFederatedActivitySchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  results: Schema.optionalKey(FederatedActivitySchema),
}).annotate({ identifier: 'PaginatedFederatedActivity' })

export type PaginatedFederatedActivity = Schema.Schema.Type<typeof PaginatedFederatedActivitySchema>

export const AdminStatusSchema = Schema.Struct({
  broadcaster: Schema.optionalKey(BroadcasterSchema),
  currentBroadcast: Schema.optionalKey(CurrentBroadcastSchema),
  health: Schema.optionalKey(Schema.Union([StreamHealthOverviewSchema, Schema.Null])),
  streamTitle: Schema.optionalKey(Schema.String),
  versionNumber: Schema.optionalKey(Schema.String),
  viewerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  overallPeakViewerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sessionPeakViewerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  online: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AdminStatus' })

export type AdminStatus = Schema.Schema.Type<typeof AdminStatusSchema>

export const AdminWebConfigSchema = Schema.Struct({
  appearanceVariables: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  version: Schema.optionalKey(Schema.String),
  welcomeMessage: Schema.optionalKey(Schema.String),
  offlineMessage: Schema.optionalKey(Schema.String),
  logo: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  extraPageContent: Schema.optionalKey(Schema.String),
  streamTitle: Schema.optionalKey(Schema.String),
  customStyles: Schema.optionalKey(Schema.String),
  customJavascript: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  socialHandles: Schema.optionalKey(Schema.Array(SocialHandleSchema)),
  nsfw: Schema.optionalKey(Schema.Boolean),
  autoplay: Schema.optionalKey(AutoplayModeSchema),
}).annotate({ identifier: 'AdminWebConfig' })

export type AdminWebConfig = Schema.Schema.Type<typeof AdminWebConfigSchema>

export const AdminNotificationsConfigSchema = Schema.Struct({
  browser: Schema.optionalKey(BrowserNotificationConfigurationSchema),
  discord: Schema.optionalKey(DiscordNotificationConfigurationSchema),
}).annotate({ identifier: 'AdminNotificationsConfig' })

export type AdminNotificationsConfig = Schema.Schema.Type<typeof AdminNotificationsConfigSchema>

export const AdminYPInfoSchema = Schema.Struct({
  instanceUrl: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AdminYPInfo' })

export type AdminYPInfo = Schema.Schema.Type<typeof AdminYPInfoSchema>

export const AdminFederationConfigSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
  goLiveMessage: Schema.optionalKey(Schema.String),
  blockedDomains: Schema.optionalKey(Schema.Array(Schema.String)),
  enabled: Schema.optionalKey(Schema.Boolean),
  isPrivate: Schema.optionalKey(Schema.Boolean),
  showEngagement: Schema.optionalKey(Schema.Boolean),
  enableQuotes: Schema.optionalKey(Schema.Boolean),
  hideFollowersTab: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AdminFederationConfig' })

export type AdminFederationConfig = Schema.Schema.Type<typeof AdminFederationConfigSchema>

export const AdminVideoSettingsSchema = Schema.Struct({
  videoQualityVariants: Schema.optionalKey(Schema.Array(StreamOutputVariantSchema)),
  latencyLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'AdminVideoSettings' })

export type AdminVideoSettings = Schema.Schema.Type<typeof AdminVideoSettingsSchema>

export const AdminServerConfigSchema = Schema.Struct({
  instanceDetails: Schema.optionalKey(AdminWebConfigSchema),
  notifications: Schema.optionalKey(AdminNotificationsConfigSchema),
  yp: Schema.optionalKey(AdminYPInfoSchema),
  ffmpegPath: Schema.optionalKey(Schema.String),
  adminPassword: Schema.optionalKey(Schema.String),
  socketHostOverride: Schema.optionalKey(Schema.String),
  webServerIP: Schema.optionalKey(Schema.String),
  videoCodec: Schema.optionalKey(Schema.String),
  videoServingEndpoint: Schema.optionalKey(Schema.String),
  s3: Schema.optionalKey(S3InfoSchema),
  federation: Schema.optionalKey(AdminFederationConfigSchema),
  supportedCodecs: Schema.optionalKey(Schema.Array(Schema.String)),
  externalActions: Schema.optionalKey(Schema.Array(ExternalActionSchema)),
  forbiddenUsernames: Schema.optionalKey(Schema.Array(Schema.String)),
  suggestedUsernames: Schema.optionalKey(Schema.Array(Schema.String)),
  streamKeys: Schema.optionalKey(Schema.Array(StreamKeySchema)),
  videoSettings: Schema.optionalKey(AdminVideoSettingsSchema),
  rtmpServerPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rtmpServerAddress: Schema.optionalKey(Schema.String),
  webServerPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  chatDisabled: Schema.optionalKey(Schema.Boolean),
  chatJoinMessagesEnabled: Schema.optionalKey(Schema.Boolean),
  chatEstablishedUserMode: Schema.optionalKey(Schema.Boolean),
  disableSearchIndexing: Schema.optionalKey(Schema.Boolean),
  streamKeyOverridden: Schema.optionalKey(Schema.Boolean),
  hideViewerCount: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AdminServerConfig' })

export type AdminServerConfig = Schema.Schema.Type<typeof AdminServerConfigSchema>

export const AdminLogSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  message: Schema.optionalKey(Schema.String),
  level: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AdminLog' })

export type AdminLog = Schema.Schema.Type<typeof AdminLogSchema>

export const AdminConfigValueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Boolean, Schema.Array(Schema.String), Schema.Number]),
  ),
}).annotate({ identifier: 'AdminConfigValue' })

export type AdminConfigValue = Schema.Schema.Type<typeof AdminConfigValueSchema>

export const IndieAuthProfileSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  photo: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'IndieAuthProfile' })

export type IndieAuthProfile = Schema.Schema.Type<typeof IndieAuthProfileSchema>

export const IndieAuthResponseSchema = Schema.Struct({
  me: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(IndieAuthProfileSchema),
  error: Schema.optionalKey(Schema.String),
  errorDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'IndieAuthResponse' })

export type IndieAuthResponse = Schema.Schema.Type<typeof IndieAuthResponseSchema>

export const IndieAuthServerProfileSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  photo: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'IndieAuthServerProfile' })

export type IndieAuthServerProfile = Schema.Schema.Type<typeof IndieAuthServerProfileSchema>

export const IndieAuthServerProfileResponseSchema = Schema.Struct({
  me: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(IndieAuthServerProfileSchema),
  error: Schema.optionalKey(Schema.String),
  errorDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'IndieAuthServerProfileResponse' })

export type IndieAuthServerProfileResponse = Schema.Schema.Type<
  typeof IndieAuthServerProfileResponseSchema
>

export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({
        description: 'The number of items to skip before starting to collect the result set',
      }),
  ),
)
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({ description: 'The numbers of items to return' }),
  ),
)
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IndieAuthClientIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IndieAuthRedirectURIParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IndieAuthCodeChallengeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IndieAuthStateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IndieAuthMeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const AccessControlAllowOriginHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const AccessControlAllowCredentialsHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const AccessControlAllowHeadersHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const WWWAuthenticateHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XContentTypeOptionsHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const AdminConfigValueRequestBody = {
  description: 'A single value that is used in the request',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdminConfigValueSchema)) },
  },
}
export const IndieAuthEndpointFormRequestBody = {
  description: 'Form submission from IndieAuth',
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String),
            redirect_uri: Schema.optionalKey(Schema.String),
            client_id: Schema.optionalKey(Schema.String),
            codeVerifier: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    },
  },
}

export const _204Response = { description: 'No Content' }
export const _400Response = {
  description: 'Bad request',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)) },
  },
}
export const _401Response = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
}
export const _403Response = { description: 'Forbidden' }
export const _404Response = { description: 'Not found' }
export const _500Response = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const _501Response = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const DefaultResponse = {
  description: 'Unexpected error',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)) },
  },
}
export const _204OptionsResponse = {
  description: 'No Content',
  'x-internal': true,
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
  },
}
export const _401BasicAuthResponse = {
  description: 'Basic auth failure',
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
    'Access-Control-Allow-Credentials': {
      $ref: '#/components/headers/Access-Control-Allow-Credentials',
    },
    'Access-Control-Allow-Headers': { $ref: '#/components/headers/Access-Control-Allow-Headers' },
    'WWW-Authenticate': { $ref: '#/components/headers/WWW-Authenticate' },
    'X-Content-Type-Options': { $ref: '#/components/headers/X-Content-Type-Options' },
  },
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
}
