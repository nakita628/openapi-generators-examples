import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ErrorSchema = Type.Object(
  { error: Type.Optional(Type.String()) },
  { ref: 'Error', description: 'Structure for an error response' },
)

export type Error = Static<typeof ErrorSchema>

export const BaseAPIResponseSchema = Type.Object(
  { message: Type.Optional(Type.String()), success: Type.Optional(Type.Boolean()) },
  { ref: 'BaseAPIResponse', description: 'Simple API response' },
)

export type BaseAPIResponse = Static<typeof BaseAPIResponseSchema>

export const StatusSchema = Type.Object(
  {
    serverTime: Type.Optional(Type.String()),
    lastConnectTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastDisconnectTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    versionNumber: Type.Optional(Type.String()),
    viewerCount: Type.Optional(Type.Integer()),
    online: Type.Optional(Type.Boolean()),
    streamTitle: Type.Optional(Type.String()),
  },
  { ref: 'Status', description: 'Response for status' },
)

export type Status = Static<typeof StatusSchema>

export const EmojiSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the emoji' })),
    url: Type.Optional(Type.String({ description: 'URL for the emoji image' })),
  },
  { ref: 'Emoji', description: 'Name and url for an emoji' },
)

export type Emoji = Static<typeof EmojiSchema>

export const EmojisSchema = Type.Array(EmojiSchema, { ref: 'Emojis' })

export type Emojis = Static<typeof EmojisSchema>

export const AnonymousUserSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    accessToken: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
  },
  { ref: 'AnonymousUser' },
)

export type AnonymousUser = Static<typeof AnonymousUserSchema>

export const UserSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String()),
    disabledAt: Type.Optional(Type.String()),
    nameChangedAt: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    previousNames: Type.Optional(Type.Array(Type.String())),
    scopes: Type.Optional(Type.Array(Type.String())),
    authProviders: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Friendly names of the external auth methods this user signed in with (e.g. IndieAuth, Fediverse, or a plugin slug). Absent for anonymous users.',
      }),
    ),
    displayColor: Type.Optional(Type.Integer()),
    isBot: Type.Optional(Type.Boolean()),
    authenticated: Type.Optional(Type.Boolean()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserWithDisabledReasonSchema = Type.Intersect(
  [
    UserSchema,
    Type.Object({
      disabledReason: Type.Optional(
        Type.String({ description: 'Reason provided when the user was disabled.' }),
      ),
    }),
  ],
  { ref: 'UserWithDisabledReason' },
)

export type UserWithDisabledReason = Static<typeof UserWithDisabledReasonSchema>

export const UsersSchema = Type.Array(UserWithDisabledReasonSchema, { ref: 'Users' })

export type Users = Static<typeof UsersSchema>

export const PaginatedUsersSchema = Type.Object(
  { total: Type.Optional(Type.Integer()), results: Type.Optional(UsersSchema) },
  { ref: 'PaginatedUsers' },
)

export type PaginatedUsers = Static<typeof PaginatedUsersSchema>

export const FollowerSchema = Type.Object(
  {
    link: Type.Optional(Type.String({ description: 'The IRI of the remote actor.' })),
    name: Type.Optional(Type.String({ description: 'The display name of the follower.' })),
    username: Type.Optional(
      Type.String({ description: 'The account username of the remote actor.' }),
    ),
    image: Type.Optional(Type.String({ description: 'The avatar image of the follower.' })),
    timestamp: Type.Optional(Type.String({ description: 'When this follow request was created.' })),
    disabledAt: Type.Optional(
      Type.String({ description: 'When this follower was rejected or disabled.' }),
    ),
  },
  { ref: 'Follower' },
)

export type Follower = Static<typeof FollowerSchema>

export const FollowersSchema = Type.Array(FollowerSchema, { ref: 'Followers' })

export type Followers = Static<typeof FollowersSchema>

export const PaginatedFollowersSchema = Type.Object(
  { total: Type.Optional(Type.Integer()), results: Type.Optional(FollowersSchema) },
  { ref: 'PaginatedFollowers' },
)

export type PaginatedFollowers = Static<typeof PaginatedFollowersSchema>

export const FederatedServerSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the federated server' })),
    iri: Type.Optional(
      Type.String({ format: 'uri', description: 'IRI/URL of the federated server' }),
    ),
    name: Type.Optional(Type.String({ description: 'Display name of the federated server' })),
    logoUrl: Type.Optional(
      Type.String({ format: 'uri', description: "URL of the server's logo image" }),
    ),
    isOnline: Type.Optional(
      Type.Boolean({ description: 'Whether the server is currently online/streaming' }),
    ),
    streamTitle: Type.Optional(
      Type.String({ description: 'Title of the current stream (when online)' }),
    ),
    streamDescription: Type.Optional(
      Type.String({ description: 'Description of the current stream (when online)' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags associated with the current stream' }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({ format: 'uri', description: 'URL of the current stream thumbnail' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human-friendly display name of the federated server' }),
    ),
    summary: Type.Optional(Type.String()),
    lastSeenOnline: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last time the server was seen online' }),
    ),
    lastStatusUpdate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last time we received a status update' }),
    ),
    addedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'When we started tracking this server' }),
    ),
    followedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'When we started following this server' }),
    ),
    username: Type.Optional(Type.String()),
    acceptedAt: Type.Optional(Type.String({ format: 'date-time' })),
    rejectedAt: Type.Optional(Type.String({ format: 'date-time' })),
    pending: Type.Optional(Type.Boolean()),
    followStatus: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
  },
  { ref: 'FederatedServer', description: 'A federated Owncast server that we follow' },
)

export type FederatedServer = Static<typeof FederatedServerSchema>

export const PublicFederatedServerSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    iri: Type.Optional(Type.String({ format: 'uri' })),
    name: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    logoUrl: Type.Optional(Type.String({ format: 'uri' })),
    isOnline: Type.Optional(Type.Boolean()),
    streamTitle: Type.Optional(Type.String()),
    streamDescription: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    thumbnailUrl: Type.Optional(Type.String({ format: 'uri' })),
  },
  {
    ref: 'PublicFederatedServer',
    description: 'A public featured Owncast server, ordered by canonical priority.',
  },
)

export type PublicFederatedServer = Static<typeof PublicFederatedServerSchema>

export const EventSchema = Type.Object(
  {
    timestamp: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const UserEventSchema = Type.Object(
  {
    user: Type.Optional(UserSchema),
    hiddenAt: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.Integer()),
  },
  { ref: 'UserEvent' },
)

export type UserEvent = Static<typeof UserEventSchema>

export const MessageEventSchema = Type.Object(
  { body: Type.Optional(Type.String()) },
  { ref: 'MessageEvent' },
)

export type MessageEvent = Static<typeof MessageEventSchema>

export const UserMessageSchema = Type.Intersect(
  [EventSchema, UserEventSchema, MessageEventSchema],
  { ref: 'UserMessage' },
)

export type UserMessage = Static<typeof UserMessageSchema>

export const SystemMessageSchema = Type.Intersect([EventSchema, MessageEventSchema], {
  ref: 'SystemMessage',
})

export type SystemMessage = Static<typeof SystemMessageSchema>

export const ActionMessageSchema = Type.Intersect([EventSchema, MessageEventSchema], {
  ref: 'ActionMessage',
})

export type ActionMessage = Static<typeof ActionMessageSchema>

export const FederatedActionSchema = Type.Intersect(
  [
    EventSchema,
    MessageEventSchema,
    Type.Object({
      image: Type.Optional(Type.String()),
      link: Type.Optional(Type.String()),
      title: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'FederatedAction' },
)

export type FederatedAction = Static<typeof FederatedActionSchema>

export const ChatMessagesSchema = Type.Array(
  Type.Union([UserMessageSchema, SystemMessageSchema, ActionMessageSchema, FederatedActionSchema]),
  { ref: 'ChatMessages' },
)

export type ChatMessages = Static<typeof ChatMessagesSchema>

export const SystemActionEventSchema = Type.Intersect([EventSchema, MessageEventSchema], {
  ref: 'SystemActionEvent',
})

export type SystemActionEvent = Static<typeof SystemActionEventSchema>

export const SocialHandleSchema = Type.Object(
  {
    platform: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
  },
  { ref: 'SocialHandle' },
)

export type SocialHandle = Static<typeof SocialHandleSchema>

export const ExternalActionSchema = Type.Object(
  {
    url: Type.Optional(Type.String()),
    html: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    openExternally: Type.Optional(Type.Boolean()),
  },
  { ref: 'ExternalAction' },
)

export type ExternalAction = Static<typeof ExternalActionSchema>

export const BrowserConfigSchema = Type.Object(
  { publicKey: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'BrowserConfig' },
)

export type BrowserConfig = Static<typeof BrowserConfigSchema>

export const NotificationConfigSchema = Type.Object(
  { browser: Type.Optional(BrowserConfigSchema) },
  { ref: 'NotificationConfig' },
)

export type NotificationConfig = Static<typeof NotificationConfigSchema>

export const FederationConfigSchema = Type.Object(
  {
    account: Type.Optional(Type.String()),
    followerCount: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
    hideFollowersTab: Type.Optional(Type.Boolean()),
  },
  { ref: 'FederationConfig' },
)

export type FederationConfig = Static<typeof FederationConfigSchema>

export const AutoplayModeSchema = Type.Union(
  [Type.Literal('off'), Type.Literal('always'), Type.Literal('sound-only')],
  { ref: 'AutoplayMode', description: 'Viewer autoplay behavior.' },
)

export type AutoplayMode = Static<typeof AutoplayModeSchema>

export const AuthenticationConfigSchema = Type.Object(
  { indieAuthEnabled: Type.Optional(Type.Boolean()) },
  { ref: 'AuthenticationConfig' },
)

export type AuthenticationConfig = Static<typeof AuthenticationConfigSchema>

export const WebConfigSchema = Type.Object(
  {
    appearanceVariables: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.String()),
    customStyles: Type.Optional(Type.String()),
    streamTitle: Type.Optional(Type.String()),
    offlineMessage: Type.Optional(Type.String()),
    logo: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
    socketHostOverride: Type.Optional(Type.String()),
    extraPageContent: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    socialHandles: Type.Optional(Type.Array(SocialHandleSchema)),
    externalActions: Type.Optional(Type.Array(ExternalActionSchema)),
    notifications: Type.Optional(NotificationConfigSchema),
    federation: Type.Optional(FederationConfigSchema),
    maxSocketPayloadSize: Type.Optional(Type.Integer()),
    hideViewerCount: Type.Optional(Type.Boolean()),
    chatDisabled: Type.Optional(Type.Boolean()),
    chatRequireAuthentication: Type.Optional(
      Type.Boolean({ description: 'Whether users must authenticate before sending chat messages' }),
    ),
    nsfw: Type.Optional(Type.Boolean()),
    autoplay: Type.Optional(AutoplayModeSchema),
    authentication: Type.Optional(AuthenticationConfigSchema),
  },
  { ref: 'WebConfig' },
)

export type WebConfig = Static<typeof WebConfigSchema>

export const YPDetailsSchema = Type.Object(
  {
    lastConnectTime: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    streamTitle: Type.Optional(Type.String()),
    logo: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    social: Type.Optional(Type.Array(SocialHandleSchema)),
    viewerCount: Type.Optional(Type.Integer()),
    overallMaxViewerCount: Type.Optional(Type.Integer()),
    sessionMaxViewerCount: Type.Optional(Type.Integer()),
    nsfw: Type.Optional(Type.Boolean()),
    online: Type.Optional(Type.Boolean()),
  },
  { ref: 'YPDetails' },
)

export type YPDetails = Static<typeof YPDetailsSchema>

export const VideoVariantSchema = Type.Object(
  { index: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'VideoVariant' },
)

export type VideoVariant = Static<typeof VideoVariantSchema>

export const CmcdReportSchema = Type.Object(
  {
    v: Type.Optional(Type.Integer({ description: 'CMCD version of the report' })),
    sid: Type.Optional(Type.String({ description: 'Session ID identifying the player session' })),
    e: Type.Optional(
      Type.String({ description: 'Event type that triggered the report (event mode)' }),
    ),
    ts: Type.Optional(
      Type.Number({ description: 'Timestamp of the report in epoch milliseconds' }),
    ),
    sta: Type.Optional(Type.String({ description: 'Player state token' })),
    mtp: Type.Optional(Type.Number({ description: 'Measured throughput in kbps' })),
    ltc: Type.Optional(Type.Number({ description: 'Live latency in milliseconds' })),
    bs: Type.Optional(Type.Boolean({ description: 'Buffer starvation occurred' })),
    ec: Type.Optional(Type.String({ description: 'Error code accompanying an error event' })),
    ttlb: Type.Optional(
      Type.Number({ description: 'Time to last byte in milliseconds (response mode)' }),
    ),
    sn: Type.Optional(Type.Number({ description: 'Report sequence number' })),
  },
  {
    ref: 'CmcdReport',
    description:
      'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
  },
)

export type CmcdReport = Static<typeof CmcdReportSchema>

export const CmcdReportBodySchema = Type.Union([CmcdReportSchema, Type.Array(CmcdReportSchema)], {
  ref: 'CmcdReportBody',
})

export type CmcdReportBody = Static<typeof CmcdReportBodySchema>

export const PlaybackMetricsSchema = Type.Object(
  {
    bandwidth: Type.Optional(
      Type.Number({ description: "The player's measured throughput in kbps." }),
    ),
    latency: Type.Optional(
      Type.Number({ description: 'How far behind the live edge the player is, in seconds.' }),
    ),
    errors: Type.Number({
      description:
        'Errors since the previous report, not a running total. Reports accumulate, so a client sending a cumulative count inflates the recorded figure.',
    }),
    downloadDuration: Type.Optional(
      Type.Number({
        description: "How long the player's most recent segment took to download, in seconds.",
      }),
    ),
    qualityVariantChanges: Type.Number({
      description: 'Quality variant switches since the previous report, not a running total.',
    }),
  },
  { ref: 'PlaybackMetrics' },
)

export type PlaybackMetrics = Static<typeof PlaybackMetricsSchema>

export const InboundStreamDetailsSchema = Type.Object(
  {
    videoCodec: Type.Optional(Type.String()),
    audioCodec: Type.Optional(Type.String()),
    encoder: Type.Optional(Type.String()),
    width: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer()),
    videoBitrate: Type.Optional(Type.Integer()),
    audioBitrate: Type.Optional(Type.Integer()),
    framerate: Type.Optional(Type.Number()),
  },
  { ref: 'InboundStreamDetails' },
)

export type InboundStreamDetails = Static<typeof InboundStreamDetailsSchema>

export const BroadcasterSchema = Type.Object(
  {
    time: Type.Optional(Type.String({ format: 'date-time' })),
    remoteAddr: Type.Optional(Type.String()),
    streamDetails: Type.Optional(InboundStreamDetailsSchema),
  },
  { ref: 'Broadcaster' },
)

export type Broadcaster = Static<typeof BroadcasterSchema>

export const StreamOutputVariantSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    videoPassthrough: Type.Optional(Type.Boolean()),
    audioPassthrough: Type.Optional(Type.Boolean()),
    videoBitrate: Type.Optional(Type.Integer()),
    audioBitrate: Type.Optional(Type.Integer()),
    scaledWidth: Type.Optional(Type.Integer()),
    scaledHeight: Type.Optional(Type.Integer()),
    framerate: Type.Optional(Type.Integer()),
    cpuUsageLevel: Type.Optional(Type.Integer()),
  },
  { ref: 'StreamOutputVariant' },
)

export type StreamOutputVariant = Static<typeof StreamOutputVariantSchema>

export const LatencyLevelSchema = Type.Object(
  { level: Type.Optional(Type.Integer()) },
  { ref: 'LatencyLevel' },
)

export type LatencyLevel = Static<typeof LatencyLevelSchema>

export const CurrentBroadcastSchema = Type.Object(
  {
    outputSettings: Type.Optional(Type.Array(StreamOutputVariantSchema)),
    latencyLevel: Type.Optional(LatencyLevelSchema),
  },
  { ref: 'CurrentBroadcast' },
)

export type CurrentBroadcast = Static<typeof CurrentBroadcastSchema>

export const StreamHealthOverviewSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    healthPercentage: Type.Optional(Type.Integer()),
    representation: Type.Optional(Type.Integer()),
    healthy: Type.Optional(Type.Boolean()),
  },
  { ref: 'StreamHealthOverview' },
)

export type StreamHealthOverview = Static<typeof StreamHealthOverviewSchema>

export const BrowserNotificationConfigurationSchema = Type.Object(
  { goLiveMessage: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'BrowserNotificationConfiguration' },
)

export type BrowserNotificationConfiguration = Static<typeof BrowserNotificationConfigurationSchema>

export const DiscordNotificationConfigurationSchema = Type.Object(
  {
    webhook: Type.Optional(Type.String()),
    goLiveMessage: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'DiscordNotificationConfiguration' },
)

export type DiscordNotificationConfiguration = Static<typeof DiscordNotificationConfigurationSchema>

export const S3InfoSchema = Type.Object(
  {
    endpoint: Type.Optional(Type.String()),
    accessKey: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    bucket: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    acl: Type.Optional(Type.String()),
    pathPrefix: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    forcePathStyle: Type.Optional(Type.Boolean()),
  },
  { ref: 'S3Info' },
)

export type S3Info = Static<typeof S3InfoSchema>

export const StreamKeySchema = Type.Object(
  { key: Type.Optional(Type.String()), comment: Type.Optional(Type.String()) },
  { ref: 'StreamKey' },
)

export type StreamKey = Static<typeof StreamKeySchema>

export const TimestampedValueSchema = Type.Object(
  {
    time: Type.Optional(Type.String({ format: 'date-time' })),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'TimestampedValue' },
)

export type TimestampedValue = Static<typeof TimestampedValueSchema>

export const GeoDetailsSchema = Type.Object(
  {
    countryCode: Type.Optional(Type.String()),
    regionName: Type.Optional(Type.String()),
    timeZone: Type.Optional(Type.String()),
  },
  { ref: 'GeoDetails' },
)

export type GeoDetails = Static<typeof GeoDetailsSchema>

export const ViewerSchema = Type.Object(
  {
    firstSeen: Type.Optional(Type.String({ format: 'date-time' })),
    geo: Type.Optional(Type.Union([GeoDetailsSchema, Type.Null()])),
    userAgent: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    clientID: Type.Optional(Type.String()),
  },
  { ref: 'Viewer' },
)

export type Viewer = Static<typeof ViewerSchema>

export const PlaybackClientHealthSchema = Type.Object(
  {
    source: Type.Union([Type.Literal('client'), Type.Literal('server')], {
      description:
        'Whether the player is currently reporting its own playback, or the server is measuring it while serving segments. Individual values can still come from the other side, most often the segment download duration of a player that reports everything except how long its downloads took.',
    }),
    lastUpdate: Type.String({
      format: 'date-time',
      description: 'When the most recent measurement of any value for this client arrived.',
    }),
    playerState: Type.Optional(
      Type.Union(
        [
          Type.Literal('p'),
          Type.Literal('a'),
          Type.Literal('w'),
          Type.Literal('k'),
          Type.Literal('e'),
        ],
        {
          description:
            'Latest player state from CMCD, where p is playing, a is paused, w is buffering, k is seeking, and e is ended.',
        },
      ),
    ),
    measurementStatus: Type.Optional(
      Type.Literal('unmeasurable', {
        description: 'Explains why the server could not produce a trustworthy segment measurement.',
      }),
    ),
    bandwidthKbps: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "How fast video is reaching the client, either the player's own throughput estimate or the rate at which the server served its most recent segment. Server-side measurement may be unavailable when the server cannot see a trustworthy transfer, so clients report null unless the player measures itself.",
        }),
        Type.Null(),
      ]),
    ),
    latencySeconds: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'How far behind the live edge the client is playing. Only players that report it provide this, currently those supporting CMCD and those using the deprecated playback metrics endpoint.',
        }),
        Type.Null(),
      ]),
    ),
    downloadSeconds: Type.Optional(
      Type.Union([
        Type.Number({
          description: "How long the client's most recent video segment took to transfer.",
        }),
        Type.Null(),
      ]),
    ),
    bitrateKbps: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Encoded bitrate of the quality variant the client is playing, as advertised in the stream playlist. That figure includes audio, so it is near but not equal to the configured video bitrate of the matching output variant. Only players that report it provide this.',
        }),
        Type.Null(),
      ]),
    ),
    errorCount: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "Errors, including buffering, since this client started playing. Null for a client the server can only observe, which reveals nothing about the player's errors.",
        }),
        Type.Null(),
      ]),
    ),
    qualityVariantChanges: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Quality variant switches since this client started playing. Null when the client reveals nothing about the quality it is playing.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PlaybackClientHealth',
    additionalProperties: false,
    description:
      'The most recent playback measurements for one client. A measurement is null when it is\nunknown for this client rather than measured as zero, because not every player reports every\nvalue, server-side observation cannot measure latency at all, and a value the player has\nstopped reporting expires rather than standing in for the current one.',
  },
)

export type PlaybackClientHealth = Static<typeof PlaybackClientHealthSchema>

export const PlaybackClientSchema = Type.Object(
  {
    clientID: Type.String({
      description:
        'Playback identity of the client. The player-supplied CMCD session ID when it provides one, otherwise the same request-derived identity used for viewers.',
    }),
    viewerID: Type.String({
      description:
        'Request-derived identity of the viewer this client belongs to. Clients sharing an address and user agent share a viewer identity.',
    }),
    firstSeen: Type.Optional(Type.String({ format: 'date-time' })),
    geo: Type.Optional(Type.Union([GeoDetailsSchema, Type.Null()])),
    userAgent: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    playback: Type.Optional(
      Type.Union([PlaybackClientHealthSchema, Type.Null()], {
        description:
          'Null when no playback measurements exist for this client. A non-null playback object with measurementStatus explains why server-side measurements are unavailable.',
      }),
    ),
  },
  {
    ref: 'PlaybackClient',
    additionalProperties: false,
    description:
      'A single client currently playing back video, with its most recent playback health.',
  },
)

export type PlaybackClient = Static<typeof PlaybackClientSchema>

export const CollectedMetricsSchema = Type.Object(
  {
    disk: Type.Optional(Type.Array(TimestampedValueSchema)),
    memory: Type.Optional(Type.Array(TimestampedValueSchema)),
    cpu: Type.Optional(Type.Array(TimestampedValueSchema)),
  },
  { ref: 'CollectedMetrics' },
)

export type CollectedMetrics = Static<typeof CollectedMetricsSchema>

export const ChatClientSchema = Type.Object(
  {
    connectedAt: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(UserSchema),
    geo: Type.Optional(Type.Union([GeoDetailsSchema, Type.Null()])),
    userAgent: Type.Optional(Type.String()),
    messageCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ChatClient' },
)

export type ChatClient = Static<typeof ChatClientSchema>

export const ChatClientsSchema = Type.Array(ChatClientSchema, { ref: 'ChatClients' })

export type ChatClients = Static<typeof ChatClientsSchema>

export const IPAddressSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    ipAddress: Type.Optional(Type.String()),
    notes: Type.Optional(Type.String()),
  },
  { ref: 'IPAddress' },
)

export type IPAddress = Static<typeof IPAddressSchema>

export const WebhookEventTypeSchema = Type.Union(
  [
    Type.Literal('CHAT'),
    Type.Literal('USER_JOINED'),
    Type.Literal('USER_PARTED'),
    Type.Literal('NAME_CHANGE'),
    Type.Literal('FEDIVERSE_ENGAGEMENT_FOLLOW'),
    Type.Literal('VISIBILITY-UPDATE'),
    Type.Literal('PING'),
    Type.Literal('PONG'),
    Type.Literal('STREAM_STARTED'),
    Type.Literal('STREAM_STOPPED'),
    Type.Literal('STREAM_TITLE_UPDATED'),
    Type.Literal('SYSTEM'),
    Type.Literal('CHAT_ACTION'),
  ],
  { ref: 'WebhookEventType' },
)

export type WebhookEventType = Static<typeof WebhookEventTypeSchema>

export const WebhookSchema = Type.Object(
  {
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    lastUsed: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    url: Type.Optional(Type.String()),
    events: Type.Optional(Type.Array(WebhookEventTypeSchema)),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const ExternalAPIUserSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    lastUsedAt: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.String()),
    accessToken: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String())),
    displayColor: Type.Optional(Type.Integer()),
    isBot: Type.Optional(Type.Boolean()),
  },
  { ref: 'ExternalAPIUser' },
)

export type ExternalAPIUser = Static<typeof ExternalAPIUserSchema>

export const MessageVisibilityUpdateSchema = Type.Object(
  { idArray: Type.Optional(Type.Array(Type.String())), visible: Type.Optional(Type.Boolean()) },
  { ref: 'MessageVisibilityUpdate' },
)

export type MessageVisibilityUpdate = Static<typeof MessageVisibilityUpdateSchema>

export const ModerationConnectedClientSchema = Type.Object(
  {
    connectedAt: Type.Optional(Type.String({ format: 'date-time' })),
    userAgent: Type.Optional(Type.String()),
    geo: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    messageCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ModerationConnectedClient' },
)

export type ModerationConnectedClient = Static<typeof ModerationConnectedClientSchema>

export const ModerationUserDetailsSchema = Type.Object(
  {
    user: Type.Optional(UserWithDisabledReasonSchema),
    connectedClients: Type.Optional(Type.Array(ModerationConnectedClientSchema)),
    messages: Type.Optional(Type.Array(UserMessageSchema)),
  },
  { ref: 'ModerationUserDetails' },
)

export type ModerationUserDetails = Static<typeof ModerationUserDetailsSchema>

export const FederatedActivitySchema = Type.Object(
  {
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    iri: Type.Optional(Type.String()),
    actorIRI: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'FederatedActivity' },
)

export type FederatedActivity = Static<typeof FederatedActivitySchema>

export const PaginatedFederatedActivitySchema = Type.Object(
  { total: Type.Optional(Type.Integer()), results: Type.Optional(FederatedActivitySchema) },
  { ref: 'PaginatedFederatedActivity' },
)

export type PaginatedFederatedActivity = Static<typeof PaginatedFederatedActivitySchema>

export const AdminStatusSchema = Type.Object(
  {
    broadcaster: Type.Optional(BroadcasterSchema),
    currentBroadcast: Type.Optional(CurrentBroadcastSchema),
    health: Type.Optional(Type.Union([StreamHealthOverviewSchema, Type.Null()])),
    streamTitle: Type.Optional(Type.String()),
    versionNumber: Type.Optional(Type.String()),
    viewerCount: Type.Optional(Type.Integer()),
    overallPeakViewerCount: Type.Optional(Type.Integer()),
    sessionPeakViewerCount: Type.Optional(Type.Integer()),
    online: Type.Optional(Type.Boolean()),
  },
  { ref: 'AdminStatus' },
)

export type AdminStatus = Static<typeof AdminStatusSchema>

export const AdminWebConfigSchema = Type.Object(
  {
    appearanceVariables: Type.Optional(Type.Record(Type.String(), Type.String())),
    version: Type.Optional(Type.String()),
    welcomeMessage: Type.Optional(Type.String()),
    offlineMessage: Type.Optional(Type.String()),
    logo: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    extraPageContent: Type.Optional(Type.String()),
    streamTitle: Type.Optional(Type.String()),
    customStyles: Type.Optional(Type.String()),
    customJavascript: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    socialHandles: Type.Optional(Type.Array(SocialHandleSchema)),
    nsfw: Type.Optional(Type.Boolean()),
    autoplay: Type.Optional(AutoplayModeSchema),
  },
  { ref: 'AdminWebConfig' },
)

export type AdminWebConfig = Static<typeof AdminWebConfigSchema>

export const AdminNotificationsConfigSchema = Type.Object(
  {
    browser: Type.Optional(BrowserNotificationConfigurationSchema),
    discord: Type.Optional(DiscordNotificationConfigurationSchema),
  },
  { ref: 'AdminNotificationsConfig' },
)

export type AdminNotificationsConfig = Static<typeof AdminNotificationsConfigSchema>

export const AdminYPInfoSchema = Type.Object(
  { instanceUrl: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'AdminYPInfo' },
)

export type AdminYPInfo = Static<typeof AdminYPInfoSchema>

export const AdminFederationConfigSchema = Type.Object(
  {
    username: Type.Optional(Type.String()),
    goLiveMessage: Type.Optional(Type.String()),
    blockedDomains: Type.Optional(Type.Array(Type.String())),
    enabled: Type.Optional(Type.Boolean()),
    isPrivate: Type.Optional(Type.Boolean()),
    showEngagement: Type.Optional(Type.Boolean()),
    enableQuotes: Type.Optional(Type.Boolean()),
    hideFollowersTab: Type.Optional(Type.Boolean()),
  },
  { ref: 'AdminFederationConfig' },
)

export type AdminFederationConfig = Static<typeof AdminFederationConfigSchema>

export const AdminVideoSettingsSchema = Type.Object(
  {
    videoQualityVariants: Type.Optional(Type.Array(StreamOutputVariantSchema)),
    latencyLevel: Type.Optional(Type.Integer()),
  },
  { ref: 'AdminVideoSettings' },
)

export type AdminVideoSettings = Static<typeof AdminVideoSettingsSchema>

export const AdminServerConfigSchema = Type.Object(
  {
    instanceDetails: Type.Optional(AdminWebConfigSchema),
    notifications: Type.Optional(AdminNotificationsConfigSchema),
    yp: Type.Optional(AdminYPInfoSchema),
    ffmpegPath: Type.Optional(Type.String()),
    adminPassword: Type.Optional(Type.String()),
    socketHostOverride: Type.Optional(Type.String()),
    webServerIP: Type.Optional(Type.String()),
    videoCodec: Type.Optional(Type.String()),
    videoServingEndpoint: Type.Optional(Type.String()),
    s3: Type.Optional(S3InfoSchema),
    federation: Type.Optional(AdminFederationConfigSchema),
    supportedCodecs: Type.Optional(Type.Array(Type.String())),
    externalActions: Type.Optional(Type.Array(ExternalActionSchema)),
    forbiddenUsernames: Type.Optional(Type.Array(Type.String())),
    suggestedUsernames: Type.Optional(Type.Array(Type.String())),
    streamKeys: Type.Optional(Type.Array(StreamKeySchema)),
    videoSettings: Type.Optional(AdminVideoSettingsSchema),
    rtmpServerPort: Type.Optional(Type.Integer()),
    rtmpServerAddress: Type.Optional(Type.String()),
    webServerPort: Type.Optional(Type.Integer()),
    chatDisabled: Type.Optional(Type.Boolean()),
    chatJoinMessagesEnabled: Type.Optional(Type.Boolean()),
    chatEstablishedUserMode: Type.Optional(Type.Boolean()),
    disableSearchIndexing: Type.Optional(Type.Boolean()),
    streamKeyOverridden: Type.Optional(Type.Boolean()),
    hideViewerCount: Type.Optional(Type.Boolean()),
  },
  { ref: 'AdminServerConfig' },
)

export type AdminServerConfig = Static<typeof AdminServerConfigSchema>

export const AdminLogSchema = Type.Object(
  {
    time: Type.Optional(Type.String({ format: 'date-time' })),
    message: Type.Optional(Type.String()),
    level: Type.Optional(Type.String()),
  },
  { ref: 'AdminLog' },
)

export type AdminLog = Static<typeof AdminLogSchema>

export const AdminConfigValueSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Union([Type.String(), Type.Boolean(), Type.Array(Type.String()), Type.Number()]),
    ),
  },
  { ref: 'AdminConfigValue' },
)

export type AdminConfigValue = Static<typeof AdminConfigValueSchema>

export const IndieAuthProfileSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    photo: Type.Optional(Type.String()),
  },
  { ref: 'IndieAuthProfile' },
)

export type IndieAuthProfile = Static<typeof IndieAuthProfileSchema>

export const IndieAuthResponseSchema = Type.Object(
  {
    me: Type.Optional(Type.String()),
    profile: Type.Optional(IndieAuthProfileSchema),
    error: Type.Optional(Type.String()),
    errorDescription: Type.Optional(Type.String()),
  },
  { ref: 'IndieAuthResponse' },
)

export type IndieAuthResponse = Static<typeof IndieAuthResponseSchema>

export const IndieAuthServerProfileSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    photo: Type.Optional(Type.String()),
  },
  { ref: 'IndieAuthServerProfile' },
)

export type IndieAuthServerProfile = Static<typeof IndieAuthServerProfileSchema>

export const IndieAuthServerProfileResponseSchema = Type.Object(
  {
    me: Type.Optional(Type.String()),
    profile: Type.Optional(IndieAuthServerProfileSchema),
    error: Type.Optional(Type.String()),
    errorDescription: Type.Optional(Type.String()),
  },
  { ref: 'IndieAuthServerProfileResponse' },
)

export type IndieAuthServerProfileResponse = Static<typeof IndieAuthServerProfileResponseSchema>

export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IndieAuthClientIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IndieAuthRedirectURIParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IndieAuthCodeChallengeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IndieAuthStateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IndieAuthMeParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AccessControlAllowOriginHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const AccessControlAllowCredentialsHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const AccessControlAllowHeadersHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const WWWAuthenticateHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const XContentTypeOptionsHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const AdminConfigValueRequestBody = {
  description: 'A single value that is used in the request',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdminConfigValueSchema)) } },
}
export const IndieAuthEndpointFormRequestBody = {
  description: 'Form submission from IndieAuth',
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Optional(Type.String()),
            redirect_uri: Type.Optional(Type.String()),
            client_id: Type.Optional(Type.String()),
            codeVerifier: Type.Optional(Type.String()),
          }),
        ),
      ),
    },
  },
}

export const _204Response = { description: 'No Content' }
export const _400Response = {
  description: 'Bad request',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BaseAPIResponseSchema)) } },
}
export const _401Response = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
}
export const _403Response = { description: 'Forbidden' }
export const _404Response = { description: 'Not found' }
export const _500Response = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _501Response = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const DefaultResponse = {
  description: 'Unexpected error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BaseAPIResponseSchema)) } },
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
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
}
