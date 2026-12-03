import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({ error: Schema.optionalKey(Schema.String) }).annotate({
  description: 'Structure for an error response',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const BaseAPIResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Simple API response' })

export type BaseAPIResponse = Schema.Schema.Type<typeof BaseAPIResponseSchema>

export const StatusSchema = Schema.Struct({
  serverTime: Schema.optionalKey(Schema.String),
  lastConnectTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastDisconnectTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  versionNumber: Schema.optionalKey(Schema.String),
  viewerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  online: Schema.optionalKey(Schema.Boolean),
  streamTitle: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Response for status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const EmojiSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the emoji' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL for the emoji image' })),
}).annotate({ description: 'Name and url for an emoji' })

export type Emoji = Schema.Schema.Type<typeof EmojiSchema>

export const EmojisSchema = Schema.Array(EmojiSchema)

export type Emojis = Schema.Schema.Type<typeof EmojisSchema>

export const AnonymousUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  accessToken: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(Schema.String),
})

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
})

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
})()

export type UserWithDisabledReason = Schema.Schema.Type<typeof UserWithDisabledReasonSchema>

export const UsersSchema = Schema.Array(UserWithDisabledReasonSchema)

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const PaginatedUsersSchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  results: Schema.optionalKey(UsersSchema),
})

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
})

export type Follower = Schema.Schema.Type<typeof FollowerSchema>

export const FollowersSchema = Schema.Array(FollowerSchema)

export type Followers = Schema.Schema.Type<typeof FollowersSchema>

export const PaginatedFollowersSchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  results: Schema.optionalKey(FollowersSchema),
})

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
}).annotate({ description: 'A federated Owncast server that we follow' })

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
}).annotate({ description: 'A public featured Owncast server, ordered by canonical priority.' })

export type PublicFederatedServer = Schema.Schema.Type<typeof PublicFederatedServerSchema>

export const EventSchema = Schema.Struct({
  timestamp: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const UserEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
  hiddenAt: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type UserEvent = Schema.Schema.Type<typeof UserEventSchema>

export const MessageEventSchema = Schema.Struct({ body: Schema.optionalKey(Schema.String) })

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
})()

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
})()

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
})()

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
})()

export type FederatedAction = Schema.Schema.Type<typeof FederatedActionSchema>

export const ChatMessagesSchema = Schema.Array(
  Schema.Union([
    UserMessageSchema,
    SystemMessageSchema,
    ActionMessageSchema,
    FederatedActionSchema,
  ]),
)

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
})()

export type SystemActionEvent = Schema.Schema.Type<typeof SystemActionEventSchema>

export const SocialHandleSchema = Schema.Struct({
  platform: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  icon: Schema.optionalKey(Schema.String),
})

export type SocialHandle = Schema.Schema.Type<typeof SocialHandleSchema>

export const ExternalActionSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
  html: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  icon: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(Schema.String),
  openExternally: Schema.optionalKey(Schema.Boolean),
})

export type ExternalAction = Schema.Schema.Type<typeof ExternalActionSchema>

export const BrowserConfigSchema = Schema.Struct({
  publicKey: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type BrowserConfig = Schema.Schema.Type<typeof BrowserConfigSchema>

export const NotificationConfigSchema = Schema.Struct({
  browser: Schema.optionalKey(BrowserConfigSchema),
})

export type NotificationConfig = Schema.Schema.Type<typeof NotificationConfigSchema>

export const FederationConfigSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.String),
  followerCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
  hideFollowersTab: Schema.optionalKey(Schema.Boolean),
})

export type FederationConfig = Schema.Schema.Type<typeof FederationConfigSchema>

export const AutoplayModeSchema = Schema.Literals(['off', 'always', 'sound-only']).annotate({
  description: 'Viewer autoplay behavior.',
})

export type AutoplayMode = Schema.Schema.Type<typeof AutoplayModeSchema>

export const AuthenticationConfigSchema = Schema.Struct({
  indieAuthEnabled: Schema.optionalKey(Schema.Boolean),
})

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
})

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
})

export type YPDetails = Schema.Schema.Type<typeof YPDetailsSchema>

export const VideoVariantSchema = Schema.Struct({
  index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
})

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
}).annotate({
  description:
    'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
})

export type CmcdReport = Schema.Schema.Type<typeof CmcdReportSchema>

export const CmcdReportBodySchema = Schema.Union([CmcdReportSchema, Schema.Array(CmcdReportSchema)])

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
})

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
})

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
})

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
})

export type StreamOutputVariant = Schema.Schema.Type<typeof StreamOutputVariantSchema>

export const LatencyLevelSchema = Schema.Struct({
  level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type LatencyLevel = Schema.Schema.Type<typeof LatencyLevelSchema>

export const CurrentBroadcastSchema = Schema.Struct({
  outputSettings: Schema.optionalKey(Schema.Array(StreamOutputVariantSchema)),
  latencyLevel: Schema.optionalKey(LatencyLevelSchema),
})

export type CurrentBroadcast = Schema.Schema.Type<typeof CurrentBroadcastSchema>

export const StreamHealthOverviewSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  healthPercentage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  representation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  healthy: Schema.optionalKey(Schema.Boolean),
})

export type StreamHealthOverview = Schema.Schema.Type<typeof StreamHealthOverviewSchema>

export const BrowserNotificationConfigurationSchema = Schema.Struct({
  goLiveMessage: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type BrowserNotificationConfiguration = Schema.Schema.Type<
  typeof BrowserNotificationConfigurationSchema
>

export const DiscordNotificationConfigurationSchema = Schema.Struct({
  webhook: Schema.optionalKey(Schema.String),
  goLiveMessage: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
})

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
})

export type S3Info = Schema.Schema.Type<typeof S3InfoSchema>

export const StreamKeySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  comment: Schema.optionalKey(Schema.String),
})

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
})

export type TimestampedValue = Schema.Schema.Type<typeof TimestampedValueSchema>

export const GeoDetailsSchema = Schema.Struct({
  countryCode: Schema.optionalKey(Schema.String),
  regionName: Schema.optionalKey(Schema.String),
  timeZone: Schema.optionalKey(Schema.String),
})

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
})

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

export type PlaybackClient = Schema.Schema.Type<typeof PlaybackClientSchema>

export const CollectedMetricsSchema = Schema.Struct({
  disk: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
  memory: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
  cpu: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
})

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
})

export type ChatClient = Schema.Schema.Type<typeof ChatClientSchema>

export const ChatClientsSchema = Schema.Array(ChatClientSchema)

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
})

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
])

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
})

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
})

export type ExternalAPIUser = Schema.Schema.Type<typeof ExternalAPIUserSchema>

export const MessageVisibilityUpdateSchema = Schema.Struct({
  idArray: Schema.optionalKey(Schema.Array(Schema.String)),
  visible: Schema.optionalKey(Schema.Boolean),
})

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
})

export type ModerationConnectedClient = Schema.Schema.Type<typeof ModerationConnectedClientSchema>

export const ModerationUserDetailsSchema = Schema.Struct({
  user: Schema.optionalKey(UserWithDisabledReasonSchema),
  connectedClients: Schema.optionalKey(Schema.Array(ModerationConnectedClientSchema)),
  messages: Schema.optionalKey(Schema.Array(UserMessageSchema)),
})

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
})

export type FederatedActivity = Schema.Schema.Type<typeof FederatedActivitySchema>

export const PaginatedFederatedActivitySchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  results: Schema.optionalKey(FederatedActivitySchema),
})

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
})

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
})

export type AdminWebConfig = Schema.Schema.Type<typeof AdminWebConfigSchema>

export const AdminNotificationsConfigSchema = Schema.Struct({
  browser: Schema.optionalKey(BrowserNotificationConfigurationSchema),
  discord: Schema.optionalKey(DiscordNotificationConfigurationSchema),
})

export type AdminNotificationsConfig = Schema.Schema.Type<typeof AdminNotificationsConfigSchema>

export const AdminYPInfoSchema = Schema.Struct({
  instanceUrl: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
})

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
})

export type AdminFederationConfig = Schema.Schema.Type<typeof AdminFederationConfigSchema>

export const AdminVideoSettingsSchema = Schema.Struct({
  videoQualityVariants: Schema.optionalKey(Schema.Array(StreamOutputVariantSchema)),
  latencyLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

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
})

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
})

export type AdminLog = Schema.Schema.Type<typeof AdminLogSchema>

export const AdminConfigValueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Boolean, Schema.Array(Schema.String), Schema.Number]),
  ),
})

export type AdminConfigValue = Schema.Schema.Type<typeof AdminConfigValueSchema>

export const IndieAuthProfileSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  photo: Schema.optionalKey(Schema.String),
})

export type IndieAuthProfile = Schema.Schema.Type<typeof IndieAuthProfileSchema>

export const IndieAuthResponseSchema = Schema.Struct({
  me: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(IndieAuthProfileSchema),
  error: Schema.optionalKey(Schema.String),
  errorDescription: Schema.optionalKey(Schema.String),
})

export type IndieAuthResponse = Schema.Schema.Type<typeof IndieAuthResponseSchema>

export const IndieAuthServerProfileSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  photo: Schema.optionalKey(Schema.String),
})

export type IndieAuthServerProfile = Schema.Schema.Type<typeof IndieAuthServerProfileSchema>

export const IndieAuthServerProfileResponseSchema = Schema.Struct({
  me: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(IndieAuthServerProfileSchema),
  error: Schema.optionalKey(Schema.String),
  errorDescription: Schema.optionalKey(Schema.String),
})

export type IndieAuthServerProfileResponse = Schema.Schema.Type<
  typeof IndieAuthServerProfileResponseSchema
>

export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  })
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ description: 'The numbers of items to return' })
export const AccessTokenParamsSchema = Schema.String
export const IndieAuthClientIdParamsSchema = Schema.String
export const IndieAuthRedirectURIParamsSchema = Schema.String
export const IndieAuthCodeChallengeParamsSchema = Schema.String
export const IndieAuthStateParamsSchema = Schema.String
export const IndieAuthMeParamsSchema = Schema.String

export const AccessControlAllowOriginHeaderSchema = Schema.String
export const AccessControlAllowCredentialsHeaderSchema = Schema.String
export const AccessControlAllowHeadersHeaderSchema = Schema.String
export const WWWAuthenticateHeaderSchema = Schema.String
export const XContentTypeOptionsHeaderSchema = Schema.String

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const AdminConfigValueRequestBody = {
  description: 'A single value that is used in the request',
  content: { 'application/json': { schema: AdminConfigValueSchema } },
}
export const IndieAuthEndpointFormRequestBody = {
  description: 'Form submission from IndieAuth',
  content: {
    'application/x-www-form-urlencoded': {
      schema: Schema.Struct({
        code: Schema.optionalKey(Schema.String),
        redirect_uri: Schema.optionalKey(Schema.String),
        client_id: Schema.optionalKey(Schema.String),
        codeVerifier: Schema.optionalKey(Schema.String),
      }),
    },
  },
}

export const _204Response = { description: 'No Content' }
export const _400Response = {
  description: 'Bad request',
  content: { 'application/json': { schema: BaseAPIResponseSchema } },
}
export const _401Response = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: Schema.String } },
}
export const _403Response = { description: 'Forbidden' }
export const _404Response = { description: 'Not found' }
export const _500Response = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _501Response = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const DefaultResponse = {
  description: 'Unexpected error',
  content: { 'application/json': { schema: BaseAPIResponseSchema } },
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
  content: { 'text/plain': { schema: Schema.String } },
}

export const getStatusHandler = defineHandler({ response: Schema.toStandardSchemaV1(StatusSchema) })

export const getEmojiHandler = defineHandler({ response: Schema.toStandardSchemaV1(EmojisSchema) })

export const getChatHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })),
  response: Schema.toStandardSchemaV1(ChatMessagesSchema),
})

export const postChatRegisterHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-forwarded-user': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ displayName: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AnonymousUserSchema),
})

export const optionsChatRegisterHandler = defineHandler({})

export const postChatMessagevisibilityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })),
  json: Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const postChatUsersSetenabledHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const getConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebConfigSchema),
})

export const getYpHandler = defineHandler({ response: Schema.toStandardSchemaV1(YPDetailsSchema) })

export const getSocialplatformsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, SocialHandleSchema)),
})

export const getVideoVariantsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(VideoVariantSchema)),
})

export const getPingHandler = defineHandler({})

export const postRemotefollowHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ redirectUrl: Schema.optionalKey(Schema.String) }),
  ),
})

export const getFollowersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedFollowersSchema),
})

export const getMetricsCmcdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ CMCD: Schema.optionalKey(Schema.String) })),
})

export const postMetricsCmcdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CmcdReportBodySchema),
})

export const optionsMetricsCmcdHandler = defineHandler({})

export const postMetricsPlaybackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PlaybackMetricsSchema),
})

export const postNotificationsRegisterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of notification channel' }),
      ),
      destination: Schema.optionalKey(
        Schema.String.annotate({ description: 'Target of the notification in the channel' }),
      ),
    }),
  ),
})

export const getAdminStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AdminStatusSchema),
})

export const optionsAdminStatusHandler = defineHandler({})

export const postAdminDisconnectHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminDisconnectHandler = defineHandler({})

export const getAdminServerconfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AdminServerConfigSchema),
})

export const optionsAdminServerconfigHandler = defineHandler({})

export const getAdminViewersOverTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ windowStart: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TimestampedValueSchema)),
})

export const optionsAdminViewersOverTimeHandler = defineHandler({})

export const getAdminViewersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ViewerSchema)),
})

export const optionsAdminViewersHandler = defineHandler({})

export const getAdminViewersPlaybackHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PlaybackClientSchema)),
})

export const optionsAdminViewersPlaybackHandler = defineHandler({})

export const getAdminHardwarestatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = StreamHealthOverviewSchema
      const M1 = CollectedMetricsSchema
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
    })(),
  ),
})

export const optionsAdminHardwarestatsHandler = defineHandler({})

export const getAdminChatClientsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChatClientsSchema),
})

export const optionsAdminChatClientsHandler = defineHandler({})

export const getAdminChatMessagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChatMessagesSchema),
})

export const optionsAdminChatMessagesHandler = defineHandler({})

export const postAdminChatMessagevisibilityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminChatMessagevisibilityHandler = defineHandler({})

export const postAdminChatUsersSetenabledHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminChatUsersSetenabledHandler = defineHandler({})

export const getAdminChatUsersDisabledHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UsersSchema),
})

export const optionsAdminChatUsersDisabledHandler = defineHandler({})

export const postAdminChatUsersIpbansCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminChatUsersIpbansCreateHandler = defineHandler({})

export const postAdminChatUsersIpbansRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminChatUsersIpbansRemoveHandler = defineHandler({})

export const getAdminChatUsersIpbansHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IPAddressSchema)),
})

export const optionsAdminChatUsersIpbansHandler = defineHandler({})

export const postAdminChatUsersSetmoderatorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(Schema.String),
      isModerator: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminChatUsersSetmoderatorHandler = defineHandler({})

export const getAdminChatUsersModeratorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UsersSchema),
})

export const optionsAdminChatUsersModeratorsHandler = defineHandler({})

export const getAdminUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      search: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['all', 'active', 'bots'])),
      sort: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedUsersSchema),
})

export const optionsAdminUsersHandler = defineHandler({})

export const postAdminUsersDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminUsersDeleteHandler = defineHandler({})

export const getAdminLogsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AdminLogSchema)),
})

export const optionsAdminLogsHandler = defineHandler({})

export const getAdminLogsWarningsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AdminLogSchema)),
})

export const optionsAdminLogsWarningsHandler = defineHandler({})

export const getAdminFollowersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedFollowersSchema),
})

export const optionsAdminFollowersHandler = defineHandler({})

export const getAdminFollowersPendingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FollowersSchema),
})

export const optionsAdminFollowersPendingHandler = defineHandler({})

export const getAdminFollowersBlockedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FollowersSchema),
})

export const optionsAdminFollowersBlockedHandler = defineHandler({})

export const getAdminFollowersDirectoryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FollowersSchema),
})

export const optionsAdminFollowersDirectoryHandler = defineHandler({})

export const postAdminFollowersApproveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      actorIRI: Schema.optionalKey(Schema.String),
      approved: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminFollowersApproveHandler = defineHandler({})

export const postAdminFollowersRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      actorIRI: Schema.String.annotate({ description: 'IRI of the follower to remove' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminFollowersRemoveHandler = defineHandler({})

export const postAdminEmojiUploadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(
        Schema.String.annotate({ description: 'Base 64 encoded image data' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminEmojiUploadHandler = defineHandler({})

export const postAdminEmojiDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminEmojiDeleteHandler = defineHandler({})

export const postAdminConfigAdminpassHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigAdminpassHandler = defineHandler({})

export const postAdminConfigStreamkeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(StreamKeySchema)) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigStreamkeysHandler = defineHandler({})

export const postAdminConfigPagecontentHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigPagecontentHandler = defineHandler({})

export const postAdminConfigStreamtitleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigStreamtitleHandler = defineHandler({})

export const postAdminConfigNameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigNameHandler = defineHandler({})

export const postAdminConfigServersummaryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigServersummaryHandler = defineHandler({})

export const postAdminConfigOfflinemessageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigOfflinemessageHandler = defineHandler({})

export const postAdminConfigWelcomemessageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigWelcomemessageHandler = defineHandler({})

export const postAdminConfigChatDisableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigChatDisableHandler = defineHandler({})

export const postAdminConfigChatJoinmessagesenabledHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigChatJoinmessagesenabledHandler = defineHandler({})

export const postAdminConfigChatEstablishedusermodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigChatEstablishedusermodeHandler = defineHandler({})

export const postAdminConfigChatForbiddenusernamesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigChatForbiddenusernamesHandler = defineHandler({})

export const postAdminConfigChatSuggestedusernamesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigChatSuggestedusernamesHandler = defineHandler({})

export const postAdminConfigChatSpamprotectionenabledHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigChatSpamprotectionenabledHandler = defineHandler({})

export const postAdminConfigChatSlurfilterenabledHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigChatSlurfilterenabledHandler = defineHandler({})

export const postAdminConfigChatRequireauthenticationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigChatRequireauthenticationHandler = defineHandler({})

export const postAdminConfigVideoCodecHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigVideoCodecHandler = defineHandler({})

export const postAdminConfigVideoStreamlatencylevelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigVideoStreamlatencylevelHandler = defineHandler({})

export const postAdminConfigVideoStreamoutputvariantsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(StreamOutputVariantSchema)) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigVideoStreamoutputvariantsHandler = defineHandler({})

export const postAdminConfigAppearanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigAppearanceHandler = defineHandler({})

export const postAdminConfigLogoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigLogoHandler = defineHandler({})

export const postAdminConfigFaviconHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const deleteAdminConfigFaviconHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFaviconHandler = defineHandler({})

export const postAdminConfigTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigTagsHandler = defineHandler({})

export const postAdminConfigFfmpegpathHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFfmpegpathHandler = defineHandler({})

export const postAdminConfigWebserverportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigWebserverportHandler = defineHandler({})

export const postAdminConfigWebserveripHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigWebserveripHandler = defineHandler({})

export const postAdminConfigRtmpserverportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigRtmpserverportHandler = defineHandler({})

export const postAdminConfigRtmpserverbindaddressHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigRtmpserverbindaddressHandler = defineHandler({})

export const postAdminConfigSockethostoverrideHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigSockethostoverrideHandler = defineHandler({})

export const postAdminConfigVideoservingendpointHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigVideoservingendpointHandler = defineHandler({})

export const postAdminConfigNsfwHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigNsfwHandler = defineHandler({})

export const postAdminConfigAutoplayHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigAutoplayHandler = defineHandler({})

export const postAdminConfigDirectoryenabledHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigDirectoryenabledHandler = defineHandler({})

export const postAdminConfigSocialhandlesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(SocialHandleSchema)) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigSocialhandlesHandler = defineHandler({})

export const postAdminConfigS3Handler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(S3InfoSchema) })),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigS3Handler = defineHandler({})

export const postAdminConfigServerurlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigServerurlHandler = defineHandler({})

export const postAdminConfigExternalactionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(ExternalActionSchema)) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigExternalactionsHandler = defineHandler({})

export const postAdminConfigCustomstylesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigCustomstylesHandler = defineHandler({})

export const postAdminConfigCustomjavascriptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigCustomjavascriptHandler = defineHandler({})

export const postAdminConfigHideviewercountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigHideviewercountHandler = defineHandler({})

export const postAdminConfigDisablesearchindexingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigDisablesearchindexingHandler = defineHandler({})

export const postAdminConfigFederationEnableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFederationEnableHandler = defineHandler({})

export const postAdminConfigFederationPrivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFederationPrivateHandler = defineHandler({})

export const postAdminConfigFederationShowengagementHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFederationShowengagementHandler = defineHandler({})

export const postAdminConfigFederationEnablequotesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFederationEnablequotesHandler = defineHandler({})

export const postAdminConfigFederationHidefollowersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFederationHidefollowersHandler = defineHandler({})

export const postAdminConfigFederationUsernameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFederationUsernameHandler = defineHandler({})

export const postAdminConfigFederationLivemessageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFederationLivemessageHandler = defineHandler({})

export const postAdminConfigFederationBlockdomainsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigFederationBlockdomainsHandler = defineHandler({})

export const getAdminFederationServersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ servers: Schema.optionalKey(Schema.Array(FederatedServerSchema)) }),
  ),
})

export const postAdminFederationServersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'URL of the federated Owncast server',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminFederationServersHandler = defineHandler({})

export const deleteAdminFederationServersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminFederationServersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const putAdminFederationServersIdReorderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.Literals(['up', 'down']).annotate({
        description: 'Move the server up (higher priority) or down (lower priority)',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminFederationServersIdReorderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getAdminFederationFeatureRequestsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ requests: Schema.optionalKey(Schema.Array(FollowerSchema)) }),
  ),
})

export const postAdminConfigNotificationsDiscordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(DiscordNotificationConfigurationSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigNotificationsDiscordHandler = defineHandler({})

export const postAdminConfigNotificationsBrowserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.optionalKey(BrowserNotificationConfigurationSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminConfigNotificationsBrowserHandler = defineHandler({})

export const getAdminWebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(WebhookSchema)),
})

export const optionsAdminWebhooksHandler = defineHandler({})

export const postAdminWebhooksDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminWebhooksDeleteHandler = defineHandler({})

export const postAdminWebhooksCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      events: Schema.optionalKey(Schema.Array(WebhookEventTypeSchema)),
      secret: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const optionsAdminWebhooksCreateHandler = defineHandler({})

export const getAdminAccesstokensHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ExternalAPIUserSchema)),
})

export const optionsAdminAccesstokensHandler = defineHandler({})

export const postAdminAccesstokensDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminAccesstokensDeleteHandler = defineHandler({})

export const postAdminAccesstokensCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      scopes: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalAPIUserSchema),
})

export const optionsAdminAccesstokensCreateHandler = defineHandler({})

export const postAdminYpResetHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminYpResetHandler = defineHandler({})

export const getAdminMetricsVideoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      errors: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      qualityVariantChanges: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      highestLatency: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      medianLatency: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      lowestLatency: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      medianSegmentDownloadDuration: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      maximumSegmentDownloadDuration: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      minimumSegmentDownloadDuration: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      minPlayerBitrate: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      medianPlayerBitrate: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      maxPlayerBitrate: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
      availableBitrates: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      segmentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      representation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const optionsAdminMetricsVideoHandler = defineHandler({})

export const getAdminPrometheusHandler = defineHandler({})

export const putAdminPrometheusHandler = defineHandler({})

export const postAdminPrometheusHandler = defineHandler({})

export const deleteAdminPrometheusHandler = defineHandler({})

export const optionsAdminPrometheusHandler = defineHandler({})

export const postAdminFederationSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsAdminFederationSendHandler = defineHandler({})

export const getAdminFederationActionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedFederatedActivitySchema),
})

export const optionsAdminFederationActionsHandler = defineHandler({})

export const getFederationServersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ servers: Schema.optionalKey(Schema.Array(PublicFederatedServerSchema)) }),
  ),
})

export const postIntegrationsChatSystemHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageEventSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsIntegrationsChatSystemHandler = defineHandler({})

export const postIntegrationsChatSystemClientClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(SystemMessageSchema),
})

export const optionsIntegrationsChatSystemClientClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const postIntegrationsChatUserHandler = defineHandler({})

export const optionsIntegrationsChatUserHandler = defineHandler({})

export const postIntegrationsChatSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageEventSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsIntegrationsChatSendHandler = defineHandler({})

export const postIntegrationsChatActionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageEventSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsIntegrationsChatActionHandler = defineHandler({})

export const postIntegrationsChatMessagevisibilityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsIntegrationsChatMessagevisibilityHandler = defineHandler({})

export const getIntegrationsStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatusSchema),
})

export const postIntegrationsStreamtitleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminConfigValueSchema),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const optionsIntegrationsStreamtitleHandler = defineHandler({})

export const getIntegrationsChatHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChatMessagesSchema),
})

export const optionsIntegrationsChatHandler = defineHandler({})

export const getIntegrationsClientsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChatClientsSchema),
})

export const optionsIntegrationsClientsHandler = defineHandler({})

export const getIntegrationsModerationChatUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(ModerationUserDetailsSchema),
})

export const getModerationChatUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })),
  response: Schema.toStandardSchemaV1(ModerationUserDetailsSchema),
})

export const postAuthIndieauthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ authHost: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      redirect: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export const getAuthIndieauthCallbackHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String })),
})

export const getAuthProviderIndieauthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String,
      redirect_uri: Schema.String,
      code_challenge: Schema.String,
      state: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(IndieAuthResponseSchema),
})

export const postAuthProviderIndieauthHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      codeVerifier: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([IndieAuthResponseSchema, IndieAuthServerProfileResponseSchema]),
  ),
})

export const postAuthFediverseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})

export const postAuthFediverseVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BaseAPIResponseSchema),
})
