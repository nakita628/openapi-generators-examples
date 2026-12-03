import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.partial(v.object({ error: v.string() })),
  v.description('Structure for an error response'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const BaseAPIResponseSchema = v.pipe(
  v.partial(v.object({ message: v.string(), success: v.boolean() })),
  v.description('Simple API response'),
)

export type BaseAPIResponse = v.InferOutput<typeof BaseAPIResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      serverTime: v.string(),
      lastConnectTime: v.nullable(v.string()),
      lastDisconnectTime: v.nullable(v.string()),
      versionNumber: v.string(),
      viewerCount: v.pipe(v.number(), v.integer()),
      online: v.boolean(),
      streamTitle: v.string(),
    }),
  ),
  v.description('Response for status'),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const EmojiSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the emoji')),
      url: v.pipe(v.string(), v.description('URL for the emoji image')),
    }),
  ),
  v.description('Name and url for an emoji'),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const EmojisSchema = v.array(EmojiSchema)

export type Emojis = v.InferOutput<typeof EmojisSchema>

export const AnonymousUserSchema = v.partial(
  v.object({ id: v.string(), accessToken: v.string(), displayName: v.string() }),
)

export type AnonymousUser = v.InferOutput<typeof AnonymousUserSchema>

export const UserSchema = v.partial(
  v.object({
    createdAt: v.string(),
    disabledAt: v.string(),
    nameChangedAt: v.string(),
    id: v.string(),
    displayName: v.string(),
    previousNames: v.array(v.string()),
    scopes: v.array(v.string()),
    authProviders: v.pipe(
      v.array(v.string()),
      v.description(
        'Friendly names of the external auth methods this user signed in with (e.g. IndieAuth, Fediverse, or a plugin slug). Absent for anonymous users.',
      ),
    ),
    displayColor: v.pipe(v.number(), v.integer()),
    isBot: v.boolean(),
    authenticated: v.boolean(),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserWithDisabledReasonSchema = v.intersect([
  UserSchema,
  v.partial(
    v.object({
      disabledReason: v.pipe(
        v.string(),
        v.description('Reason provided when the user was disabled.'),
      ),
    }),
  ),
])

export type UserWithDisabledReason = v.InferOutput<typeof UserWithDisabledReasonSchema>

export const UsersSchema = v.array(UserWithDisabledReasonSchema)

export type Users = v.InferOutput<typeof UsersSchema>

export const PaginatedUsersSchema = v.partial(
  v.object({ total: v.pipe(v.number(), v.integer()), results: UsersSchema }),
)

export type PaginatedUsers = v.InferOutput<typeof PaginatedUsersSchema>

export const FollowerSchema = v.partial(
  v.object({
    link: v.pipe(v.string(), v.description('The IRI of the remote actor.')),
    name: v.pipe(v.string(), v.description('The display name of the follower.')),
    username: v.pipe(v.string(), v.description('The account username of the remote actor.')),
    image: v.pipe(v.string(), v.description('The avatar image of the follower.')),
    timestamp: v.pipe(v.string(), v.description('When this follow request was created.')),
    disabledAt: v.pipe(v.string(), v.description('When this follower was rejected or disabled.')),
  }),
)

export type Follower = v.InferOutput<typeof FollowerSchema>

export const FollowersSchema = v.array(FollowerSchema)

export type Followers = v.InferOutput<typeof FollowersSchema>

export const PaginatedFollowersSchema = v.partial(
  v.object({ total: v.pipe(v.number(), v.integer()), results: FollowersSchema }),
)

export type PaginatedFollowers = v.InferOutput<typeof PaginatedFollowersSchema>

export const FederatedServerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the federated server'),
      ),
      iri: v.pipe(v.pipe(v.string(), v.url()), v.description('IRI/URL of the federated server')),
      name: v.pipe(v.string(), v.description('Display name of the federated server')),
      logoUrl: v.pipe(v.pipe(v.string(), v.url()), v.description("URL of the server's logo image")),
      isOnline: v.pipe(
        v.boolean(),
        v.description('Whether the server is currently online/streaming'),
      ),
      streamTitle: v.pipe(v.string(), v.description('Title of the current stream (when online)')),
      streamDescription: v.pipe(
        v.string(),
        v.description('Description of the current stream (when online)'),
      ),
      tags: v.pipe(v.array(v.string()), v.description('Tags associated with the current stream')),
      thumbnailUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of the current stream thumbnail'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Human-friendly display name of the federated server'),
      ),
      summary: v.string(),
      lastSeenOnline: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last time the server was seen online'),
      ),
      lastStatusUpdate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last time we received a status update'),
      ),
      addedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When we started tracking this server'),
      ),
      followedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When we started following this server'),
      ),
      username: v.string(),
      acceptedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      rejectedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      pending: v.boolean(),
      followStatus: v.string(),
      priority: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('A federated Owncast server that we follow'),
)

export type FederatedServer = v.InferOutput<typeof FederatedServerSchema>

export const PublicFederatedServerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      iri: v.pipe(v.string(), v.url()),
      name: v.string(),
      displayName: v.string(),
      summary: v.string(),
      logoUrl: v.pipe(v.string(), v.url()),
      isOnline: v.boolean(),
      streamTitle: v.string(),
      streamDescription: v.string(),
      tags: v.array(v.string()),
      thumbnailUrl: v.pipe(v.string(), v.url()),
    }),
  ),
  v.description('A public featured Owncast server, ordered by canonical priority.'),
)

export type PublicFederatedServer = v.InferOutput<typeof PublicFederatedServerSchema>

export const EventSchema = v.partial(
  v.object({ timestamp: v.string(), type: v.string(), id: v.string() }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const UserEventSchema = v.partial(
  v.object({ user: UserSchema, hiddenAt: v.string(), clientId: v.pipe(v.number(), v.integer()) }),
)

export type UserEvent = v.InferOutput<typeof UserEventSchema>

export const MessageEventSchema = v.partial(v.object({ body: v.string() }))

export type MessageEvent = v.InferOutput<typeof MessageEventSchema>

export const UserMessageSchema = v.intersect([EventSchema, UserEventSchema, MessageEventSchema])

export type UserMessage = v.InferOutput<typeof UserMessageSchema>

export const SystemMessageSchema = v.intersect([EventSchema, MessageEventSchema])

export type SystemMessage = v.InferOutput<typeof SystemMessageSchema>

export const ActionMessageSchema = v.intersect([EventSchema, MessageEventSchema])

export type ActionMessage = v.InferOutput<typeof ActionMessageSchema>

export const FederatedActionSchema = v.intersect([
  EventSchema,
  MessageEventSchema,
  v.partial(v.object({ image: v.string(), link: v.string(), title: v.string() })),
])

export type FederatedAction = v.InferOutput<typeof FederatedActionSchema>

export const ChatMessagesSchema = v.array(
  v.union([UserMessageSchema, SystemMessageSchema, ActionMessageSchema, FederatedActionSchema]),
)

export type ChatMessages = v.InferOutput<typeof ChatMessagesSchema>

export const SystemActionEventSchema = v.intersect([EventSchema, MessageEventSchema])

export type SystemActionEvent = v.InferOutput<typeof SystemActionEventSchema>

export const SocialHandleSchema = v.partial(
  v.object({ platform: v.string(), url: v.string(), icon: v.string() }),
)

export type SocialHandle = v.InferOutput<typeof SocialHandleSchema>

export const ExternalActionSchema = v.partial(
  v.object({
    url: v.string(),
    html: v.string(),
    title: v.string(),
    description: v.string(),
    icon: v.string(),
    color: v.string(),
    openExternally: v.boolean(),
  }),
)

export type ExternalAction = v.InferOutput<typeof ExternalActionSchema>

export const BrowserConfigSchema = v.partial(
  v.object({ publicKey: v.string(), enabled: v.boolean() }),
)

export type BrowserConfig = v.InferOutput<typeof BrowserConfigSchema>

export const NotificationConfigSchema = v.partial(v.object({ browser: BrowserConfigSchema }))

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const FederationConfigSchema = v.partial(
  v.object({
    account: v.string(),
    followerCount: v.pipe(v.number(), v.integer()),
    enabled: v.boolean(),
    hideFollowersTab: v.boolean(),
  }),
)

export type FederationConfig = v.InferOutput<typeof FederationConfigSchema>

export const AutoplayModeSchema = v.pipe(
  v.picklist(['off', 'always', 'sound-only']),
  v.description('Viewer autoplay behavior.'),
)

export type AutoplayMode = v.InferOutput<typeof AutoplayModeSchema>

export const AuthenticationConfigSchema = v.partial(v.object({ indieAuthEnabled: v.boolean() }))

export type AuthenticationConfig = v.InferOutput<typeof AuthenticationConfigSchema>

export const WebConfigSchema = v.partial(
  v.object({
    appearanceVariables: v.record(v.string(), v.string()),
    name: v.string(),
    customStyles: v.string(),
    streamTitle: v.string(),
    offlineMessage: v.string(),
    logo: v.string(),
    version: v.string(),
    socketHostOverride: v.string(),
    extraPageContent: v.string(),
    summary: v.string(),
    tags: v.array(v.string()),
    socialHandles: v.array(SocialHandleSchema),
    externalActions: v.array(ExternalActionSchema),
    notifications: NotificationConfigSchema,
    federation: FederationConfigSchema,
    maxSocketPayloadSize: v.pipe(v.number(), v.integer()),
    hideViewerCount: v.boolean(),
    chatDisabled: v.boolean(),
    chatRequireAuthentication: v.pipe(
      v.boolean(),
      v.description('Whether users must authenticate before sending chat messages'),
    ),
    nsfw: v.boolean(),
    autoplay: AutoplayModeSchema,
    authentication: AuthenticationConfigSchema,
  }),
)

export type WebConfig = v.InferOutput<typeof WebConfigSchema>

export const YPDetailsSchema = v.partial(
  v.object({
    lastConnectTime: v.string(),
    name: v.string(),
    description: v.string(),
    streamTitle: v.string(),
    logo: v.string(),
    tags: v.array(v.string()),
    social: v.array(SocialHandleSchema),
    viewerCount: v.pipe(v.number(), v.integer()),
    overallMaxViewerCount: v.pipe(v.number(), v.integer()),
    sessionMaxViewerCount: v.pipe(v.number(), v.integer()),
    nsfw: v.boolean(),
    online: v.boolean(),
  }),
)

export type YPDetails = v.InferOutput<typeof YPDetailsSchema>

export const VideoVariantSchema = v.partial(
  v.object({ index: v.pipe(v.number(), v.integer()), name: v.string() }),
)

export type VideoVariant = v.InferOutput<typeof VideoVariantSchema>

export const CmcdReportSchema = v.pipe(
  v.partial(
    v.looseObject({
      v: v.pipe(v.pipe(v.number(), v.integer()), v.description('CMCD version of the report')),
      sid: v.pipe(v.string(), v.description('Session ID identifying the player session')),
      e: v.pipe(v.string(), v.description('Event type that triggered the report (event mode)')),
      ts: v.pipe(v.number(), v.description('Timestamp of the report in epoch milliseconds')),
      sta: v.pipe(v.string(), v.description('Player state token')),
      mtp: v.pipe(v.number(), v.description('Measured throughput in kbps')),
      ltc: v.pipe(v.number(), v.description('Live latency in milliseconds')),
      bs: v.pipe(v.boolean(), v.description('Buffer starvation occurred')),
      ec: v.pipe(v.string(), v.description('Error code accompanying an error event')),
      ttlb: v.pipe(v.number(), v.description('Time to last byte in milliseconds (response mode)')),
      sn: v.pipe(v.number(), v.description('Report sequence number')),
    }),
  ),
  v.description(
    'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
  ),
)

export type CmcdReport = v.InferOutput<typeof CmcdReportSchema>

export const CmcdReportBodySchema = v.union([CmcdReportSchema, v.array(CmcdReportSchema)])

export type CmcdReportBody = v.InferOutput<typeof CmcdReportBodySchema>

export const PlaybackMetricsSchema = v.object({
  bandwidth: v.optional(
    v.pipe(v.number(), v.description("The player's measured throughput in kbps.")),
  ),
  latency: v.optional(
    v.pipe(v.number(), v.description('How far behind the live edge the player is, in seconds.')),
  ),
  errors: v.pipe(
    v.number(),
    v.description(
      'Errors since the previous report, not a running total. Reports accumulate, so a client sending a cumulative count inflates the recorded figure.',
    ),
  ),
  downloadDuration: v.optional(
    v.pipe(
      v.number(),
      v.description("How long the player's most recent segment took to download, in seconds."),
    ),
  ),
  qualityVariantChanges: v.pipe(
    v.number(),
    v.description('Quality variant switches since the previous report, not a running total.'),
  ),
})

export type PlaybackMetrics = v.InferOutput<typeof PlaybackMetricsSchema>

export const InboundStreamDetailsSchema = v.partial(
  v.object({
    videoCodec: v.string(),
    audioCodec: v.string(),
    encoder: v.string(),
    width: v.pipe(v.number(), v.integer()),
    height: v.pipe(v.number(), v.integer()),
    videoBitrate: v.pipe(v.number(), v.integer()),
    audioBitrate: v.pipe(v.number(), v.integer()),
    framerate: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type InboundStreamDetails = v.InferOutput<typeof InboundStreamDetailsSchema>

export const BroadcasterSchema = v.partial(
  v.object({
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    remoteAddr: v.string(),
    streamDetails: InboundStreamDetailsSchema,
  }),
)

export type Broadcaster = v.InferOutput<typeof BroadcasterSchema>

export const StreamOutputVariantSchema = v.partial(
  v.object({
    name: v.string(),
    videoPassthrough: v.boolean(),
    audioPassthrough: v.boolean(),
    videoBitrate: v.pipe(v.number(), v.integer()),
    audioBitrate: v.pipe(v.number(), v.integer()),
    scaledWidth: v.pipe(v.number(), v.integer()),
    scaledHeight: v.pipe(v.number(), v.integer()),
    framerate: v.pipe(v.number(), v.integer()),
    cpuUsageLevel: v.pipe(v.number(), v.integer()),
  }),
)

export type StreamOutputVariant = v.InferOutput<typeof StreamOutputVariantSchema>

export const LatencyLevelSchema = v.partial(v.object({ level: v.pipe(v.number(), v.integer()) }))

export type LatencyLevel = v.InferOutput<typeof LatencyLevelSchema>

export const CurrentBroadcastSchema = v.partial(
  v.object({
    outputSettings: v.array(StreamOutputVariantSchema),
    latencyLevel: LatencyLevelSchema,
  }),
)

export type CurrentBroadcast = v.InferOutput<typeof CurrentBroadcastSchema>

export const StreamHealthOverviewSchema = v.partial(
  v.object({
    message: v.string(),
    healthPercentage: v.pipe(v.number(), v.integer()),
    representation: v.pipe(v.number(), v.integer()),
    healthy: v.boolean(),
  }),
)

export type StreamHealthOverview = v.InferOutput<typeof StreamHealthOverviewSchema>

export const BrowserNotificationConfigurationSchema = v.partial(
  v.object({ goLiveMessage: v.string(), enabled: v.boolean() }),
)

export type BrowserNotificationConfiguration = v.InferOutput<
  typeof BrowserNotificationConfigurationSchema
>

export const DiscordNotificationConfigurationSchema = v.partial(
  v.object({ webhook: v.string(), goLiveMessage: v.string(), enabled: v.boolean() }),
)

export type DiscordNotificationConfiguration = v.InferOutput<
  typeof DiscordNotificationConfigurationSchema
>

export const S3InfoSchema = v.partial(
  v.object({
    endpoint: v.string(),
    accessKey: v.string(),
    secret: v.string(),
    bucket: v.string(),
    region: v.string(),
    acl: v.string(),
    pathPrefix: v.string(),
    enabled: v.boolean(),
    forcePathStyle: v.boolean(),
  }),
)

export type S3Info = v.InferOutput<typeof S3InfoSchema>

export const StreamKeySchema = v.partial(v.object({ key: v.string(), comment: v.string() }))

export type StreamKey = v.InferOutput<typeof StreamKeySchema>

export const TimestampedValueSchema = v.partial(
  v.object({
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    value: v.number(),
  }),
)

export type TimestampedValue = v.InferOutput<typeof TimestampedValueSchema>

export const GeoDetailsSchema = v.partial(
  v.object({ countryCode: v.string(), regionName: v.string(), timeZone: v.string() }),
)

export type GeoDetails = v.InferOutput<typeof GeoDetailsSchema>

export const ViewerSchema = v.partial(
  v.object({
    firstSeen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    geo: v.union([GeoDetailsSchema, v.null()]),
    userAgent: v.string(),
    ipAddress: v.string(),
    clientID: v.string(),
  }),
)

export type Viewer = v.InferOutput<typeof ViewerSchema>

export const PlaybackClientHealthSchema = v.pipe(
  v.strictObject({
    source: v.pipe(
      v.picklist(['client', 'server']),
      v.description(
        'Whether the player is currently reporting its own playback, or the server is measuring it while serving segments. Individual values can still come from the other side, most often the segment download duration of a player that reports everything except how long its downloads took.',
      ),
    ),
    lastUpdate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the most recent measurement of any value for this client arrived.'),
    ),
    playerState: v.optional(
      v.pipe(
        v.picklist(['p', 'a', 'w', 'k', 'e']),
        v.description(
          'Latest player state from CMCD, where p is playing, a is paused, w is buffering, k is seeking, and e is ended.',
        ),
      ),
    ),
    measurementStatus: v.optional(
      v.pipe(
        v.literal('unmeasurable'),
        v.description(
          'Explains why the server could not produce a trustworthy segment measurement.',
        ),
      ),
    ),
    bandwidthKbps: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          "How fast video is reaching the client, either the player's own throughput estimate or the rate at which the server served its most recent segment. Server-side measurement may be unavailable when the server cannot see a trustworthy transfer, so clients report null unless the player measures itself.",
        ),
      ),
    ),
    latencySeconds: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'How far behind the live edge the client is playing. Only players that report it provide this, currently those supporting CMCD and those using the deprecated playback metrics endpoint.',
        ),
      ),
    ),
    downloadSeconds: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description("How long the client's most recent video segment took to transfer."),
      ),
    ),
    bitrateKbps: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'Encoded bitrate of the quality variant the client is playing, as advertised in the stream playlist. That figure includes audio, so it is near but not equal to the configured video bitrate of the matching output variant. Only players that report it provide this.',
        ),
      ),
    ),
    errorCount: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          "Errors, including buffering, since this client started playing. Null for a client the server can only observe, which reveals nothing about the player's errors.",
        ),
      ),
    ),
    qualityVariantChanges: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'Quality variant switches since this client started playing. Null when the client reveals nothing about the quality it is playing.',
        ),
      ),
    ),
  }),
  v.description(
    'The most recent playback measurements for one client. A measurement is null when it is\nunknown for this client rather than measured as zero, because not every player reports every\nvalue, server-side observation cannot measure latency at all, and a value the player has\nstopped reporting expires rather than standing in for the current one.',
  ),
)

export type PlaybackClientHealth = v.InferOutput<typeof PlaybackClientHealthSchema>

export const PlaybackClientSchema = v.pipe(
  v.strictObject({
    clientID: v.pipe(
      v.string(),
      v.description(
        'Playback identity of the client. The player-supplied CMCD session ID when it provides one, otherwise the same request-derived identity used for viewers.',
      ),
    ),
    viewerID: v.pipe(
      v.string(),
      v.description(
        'Request-derived identity of the viewer this client belongs to. Clients sharing an address and user agent share a viewer identity.',
      ),
    ),
    firstSeen: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    geo: v.optional(v.union([GeoDetailsSchema, v.null()])),
    userAgent: v.optional(v.string()),
    ipAddress: v.optional(v.string()),
    playback: v.optional(
      v.pipe(
        v.union([PlaybackClientHealthSchema, v.null()]),
        v.description(
          'Null when no playback measurements exist for this client. A non-null playback object with measurementStatus explains why server-side measurements are unavailable.',
        ),
      ),
    ),
  }),
  v.description(
    'A single client currently playing back video, with its most recent playback health.',
  ),
)

export type PlaybackClient = v.InferOutput<typeof PlaybackClientSchema>

export const CollectedMetricsSchema = v.partial(
  v.object({
    disk: v.array(TimestampedValueSchema),
    memory: v.array(TimestampedValueSchema),
    cpu: v.array(TimestampedValueSchema),
  }),
)

export type CollectedMetrics = v.InferOutput<typeof CollectedMetricsSchema>

export const ChatClientSchema = v.partial(
  v.object({
    connectedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: UserSchema,
    geo: v.union([GeoDetailsSchema, v.null()]),
    userAgent: v.string(),
    messageCount: v.pipe(v.number(), v.integer()),
  }),
)

export type ChatClient = v.InferOutput<typeof ChatClientSchema>

export const ChatClientsSchema = v.array(ChatClientSchema)

export type ChatClients = v.InferOutput<typeof ChatClientsSchema>

export const IPAddressSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ipAddress: v.string(),
    notes: v.string(),
  }),
)

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const WebhookEventTypeSchema = v.picklist([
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

export type WebhookEventType = v.InferOutput<typeof WebhookEventTypeSchema>

export const WebhookSchema = v.partial(
  v.object({
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastUsed: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    url: v.string(),
    events: v.array(WebhookEventTypeSchema),
    id: v.pipe(v.number(), v.integer()),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ExternalAPIUserSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastUsedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    accessToken: v.string(),
    displayName: v.string(),
    type: v.string(),
    scopes: v.array(v.string()),
    displayColor: v.pipe(v.number(), v.integer()),
    isBot: v.boolean(),
  }),
)

export type ExternalAPIUser = v.InferOutput<typeof ExternalAPIUserSchema>

export const MessageVisibilityUpdateSchema = v.partial(
  v.object({ idArray: v.array(v.string()), visible: v.boolean() }),
)

export type MessageVisibilityUpdate = v.InferOutput<typeof MessageVisibilityUpdateSchema>

export const ModerationConnectedClientSchema = v.partial(
  v.object({
    connectedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userAgent: v.string(),
    geo: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    messageCount: v.pipe(v.number(), v.integer()),
  }),
)

export type ModerationConnectedClient = v.InferOutput<typeof ModerationConnectedClientSchema>

export const ModerationUserDetailsSchema = v.partial(
  v.object({
    user: UserWithDisabledReasonSchema,
    connectedClients: v.array(ModerationConnectedClientSchema),
    messages: v.array(UserMessageSchema),
  }),
)

export type ModerationUserDetails = v.InferOutput<typeof ModerationUserDetailsSchema>

export const FederatedActivitySchema = v.partial(
  v.object({
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    iri: v.string(),
    actorIRI: v.string(),
    type: v.string(),
  }),
)

export type FederatedActivity = v.InferOutput<typeof FederatedActivitySchema>

export const PaginatedFederatedActivitySchema = v.partial(
  v.object({ total: v.pipe(v.number(), v.integer()), results: FederatedActivitySchema }),
)

export type PaginatedFederatedActivity = v.InferOutput<typeof PaginatedFederatedActivitySchema>

export const AdminStatusSchema = v.partial(
  v.object({
    broadcaster: BroadcasterSchema,
    currentBroadcast: CurrentBroadcastSchema,
    health: v.union([StreamHealthOverviewSchema, v.null()]),
    streamTitle: v.string(),
    versionNumber: v.string(),
    viewerCount: v.pipe(v.number(), v.integer()),
    overallPeakViewerCount: v.pipe(v.number(), v.integer()),
    sessionPeakViewerCount: v.pipe(v.number(), v.integer()),
    online: v.boolean(),
  }),
)

export type AdminStatus = v.InferOutput<typeof AdminStatusSchema>

export const AdminWebConfigSchema = v.partial(
  v.object({
    appearanceVariables: v.record(v.string(), v.string()),
    version: v.string(),
    welcomeMessage: v.string(),
    offlineMessage: v.string(),
    logo: v.string(),
    name: v.string(),
    extraPageContent: v.string(),
    streamTitle: v.string(),
    customStyles: v.string(),
    customJavascript: v.string(),
    summary: v.string(),
    tags: v.array(v.string()),
    socialHandles: v.array(SocialHandleSchema),
    nsfw: v.boolean(),
    autoplay: AutoplayModeSchema,
  }),
)

export type AdminWebConfig = v.InferOutput<typeof AdminWebConfigSchema>

export const AdminNotificationsConfigSchema = v.partial(
  v.object({
    browser: BrowserNotificationConfigurationSchema,
    discord: DiscordNotificationConfigurationSchema,
  }),
)

export type AdminNotificationsConfig = v.InferOutput<typeof AdminNotificationsConfigSchema>

export const AdminYPInfoSchema = v.partial(
  v.object({ instanceUrl: v.string(), enabled: v.boolean() }),
)

export type AdminYPInfo = v.InferOutput<typeof AdminYPInfoSchema>

export const AdminFederationConfigSchema = v.partial(
  v.object({
    username: v.string(),
    goLiveMessage: v.string(),
    blockedDomains: v.array(v.string()),
    enabled: v.boolean(),
    isPrivate: v.boolean(),
    showEngagement: v.boolean(),
    enableQuotes: v.boolean(),
    hideFollowersTab: v.boolean(),
  }),
)

export type AdminFederationConfig = v.InferOutput<typeof AdminFederationConfigSchema>

export const AdminVideoSettingsSchema = v.partial(
  v.object({
    videoQualityVariants: v.array(StreamOutputVariantSchema),
    latencyLevel: v.pipe(v.number(), v.integer()),
  }),
)

export type AdminVideoSettings = v.InferOutput<typeof AdminVideoSettingsSchema>

export const AdminServerConfigSchema = v.partial(
  v.object({
    instanceDetails: AdminWebConfigSchema,
    notifications: AdminNotificationsConfigSchema,
    yp: AdminYPInfoSchema,
    ffmpegPath: v.string(),
    adminPassword: v.string(),
    socketHostOverride: v.string(),
    webServerIP: v.string(),
    videoCodec: v.string(),
    videoServingEndpoint: v.string(),
    s3: S3InfoSchema,
    federation: AdminFederationConfigSchema,
    supportedCodecs: v.array(v.string()),
    externalActions: v.array(ExternalActionSchema),
    forbiddenUsernames: v.array(v.string()),
    suggestedUsernames: v.array(v.string()),
    streamKeys: v.array(StreamKeySchema),
    videoSettings: AdminVideoSettingsSchema,
    rtmpServerPort: v.pipe(v.number(), v.integer()),
    rtmpServerAddress: v.string(),
    webServerPort: v.pipe(v.number(), v.integer()),
    chatDisabled: v.boolean(),
    chatJoinMessagesEnabled: v.boolean(),
    chatEstablishedUserMode: v.boolean(),
    disableSearchIndexing: v.boolean(),
    streamKeyOverridden: v.boolean(),
    hideViewerCount: v.boolean(),
  }),
)

export type AdminServerConfig = v.InferOutput<typeof AdminServerConfigSchema>

export const AdminLogSchema = v.partial(
  v.object({
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    message: v.string(),
    level: v.string(),
  }),
)

export type AdminLog = v.InferOutput<typeof AdminLogSchema>

export const AdminConfigValueSchema = v.partial(
  v.object({ value: v.union([v.string(), v.boolean(), v.array(v.string()), v.number()]) }),
)

export type AdminConfigValue = v.InferOutput<typeof AdminConfigValueSchema>

export const IndieAuthProfileSchema = v.partial(
  v.object({ name: v.string(), url: v.string(), photo: v.string() }),
)

export type IndieAuthProfile = v.InferOutput<typeof IndieAuthProfileSchema>

export const IndieAuthResponseSchema = v.partial(
  v.object({
    me: v.string(),
    profile: IndieAuthProfileSchema,
    error: v.string(),
    errorDescription: v.string(),
  }),
)

export type IndieAuthResponse = v.InferOutput<typeof IndieAuthResponseSchema>

export const IndieAuthServerProfileSchema = v.partial(
  v.object({ name: v.string(), url: v.string(), photo: v.string() }),
)

export type IndieAuthServerProfile = v.InferOutput<typeof IndieAuthServerProfileSchema>

export const IndieAuthServerProfileResponseSchema = v.partial(
  v.object({
    me: v.string(),
    profile: IndieAuthServerProfileSchema,
    error: v.string(),
    errorDescription: v.string(),
  }),
)

export type IndieAuthServerProfileResponse = v.InferOutput<
  typeof IndieAuthServerProfileResponseSchema
>

export const OffsetParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.description('The number of items to skip before starting to collect the result set'),
)
export const LimitParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.description('The numbers of items to return'),
)
export const AccessTokenParamsSchema = v.string()
export const IndieAuthClientIdParamsSchema = v.string()
export const IndieAuthRedirectURIParamsSchema = v.string()
export const IndieAuthCodeChallengeParamsSchema = v.string()
export const IndieAuthStateParamsSchema = v.string()
export const IndieAuthMeParamsSchema = v.string()

export const AccessControlAllowOriginHeaderSchema = v.string()
export const AccessControlAllowCredentialsHeaderSchema = v.string()
export const AccessControlAllowHeadersHeaderSchema = v.string()
export const WWWAuthenticateHeaderSchema = v.string()
export const XContentTypeOptionsHeaderSchema = v.string()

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
      schema: v.partial(
        v.object({
          code: v.string(),
          redirect_uri: v.string(),
          client_id: v.string(),
          codeVerifier: v.string(),
        }),
      ),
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
  content: { 'text/plain': { schema: v.string() } },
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
  content: { 'text/plain': { schema: v.string() } },
}

export const getStatusHandler = defineHandler({ response: StatusSchema })

export const getEmojiHandler = defineHandler({ response: EmojisSchema })

export const getChatHandler = defineHandler({
  query: v.object({ accessToken: v.string() }),
  response: ChatMessagesSchema,
})

export const postChatRegisterHandler = defineHandler({
  header: v.partial(v.object({ 'x-forwarded-user': v.string() })),
  json: v.partial(v.object({ displayName: v.string() })),
  response: AnonymousUserSchema,
})

export const optionsChatRegisterHandler = defineHandler({})

export const postChatMessagevisibilityHandler = defineHandler({
  query: v.object({ accessToken: v.string() }),
  json: MessageVisibilityUpdateSchema,
  response: BaseAPIResponseSchema,
})

export const postChatUsersSetenabledHandler = defineHandler({
  query: v.object({ accessToken: v.string() }),
  json: v.partial(v.object({ userId: v.string(), enabled: v.boolean() })),
  response: BaseAPIResponseSchema,
})

export const getConfigHandler = defineHandler({ response: WebConfigSchema })

export const getYpHandler = defineHandler({ response: YPDetailsSchema })

export const getSocialplatformsHandler = defineHandler({
  response: v.record(v.string(), SocialHandleSchema),
})

export const getVideoVariantsHandler = defineHandler({ response: v.array(VideoVariantSchema) })

export const getPingHandler = defineHandler({})

export const postRemotefollowHandler = defineHandler({
  json: v.partial(v.object({ account: v.string() })),
  response: v.partial(v.object({ redirectUrl: v.string() })),
})

export const getFollowersHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The number of items to skip before starting to collect the result set'),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The numbers of items to return'),
      ),
    }),
  ),
  response: PaginatedFollowersSchema,
})

export const getMetricsCmcdHandler = defineHandler({
  query: v.partial(v.object({ CMCD: v.string() })),
})

export const postMetricsCmcdHandler = defineHandler({ json: CmcdReportBodySchema })

export const optionsMetricsCmcdHandler = defineHandler({})

export const postMetricsPlaybackHandler = defineHandler({ json: PlaybackMetricsSchema })

export const postNotificationsRegisterHandler = defineHandler({
  query: v.object({ accessToken: v.string() }),
  json: v.partial(
    v.object({
      channel: v.pipe(v.string(), v.description('Name of notification channel')),
      destination: v.pipe(v.string(), v.description('Target of the notification in the channel')),
    }),
  ),
})

export const getAdminStatusHandler = defineHandler({ response: AdminStatusSchema })

export const optionsAdminStatusHandler = defineHandler({})

export const postAdminDisconnectHandler = defineHandler({ response: BaseAPIResponseSchema })

export const optionsAdminDisconnectHandler = defineHandler({})

export const getAdminServerconfigHandler = defineHandler({ response: AdminServerConfigSchema })

export const optionsAdminServerconfigHandler = defineHandler({})

export const getAdminViewersOverTimeHandler = defineHandler({
  query: v.partial(v.object({ windowStart: v.string() })),
  response: v.array(TimestampedValueSchema),
})

export const optionsAdminViewersOverTimeHandler = defineHandler({})

export const getAdminViewersHandler = defineHandler({ response: v.array(ViewerSchema) })

export const optionsAdminViewersHandler = defineHandler({})

export const getAdminViewersPlaybackHandler = defineHandler({
  response: v.array(PlaybackClientSchema),
})

export const optionsAdminViewersPlaybackHandler = defineHandler({})

export const getAdminHardwarestatsHandler = defineHandler({
  response: v.intersect([StreamHealthOverviewSchema, CollectedMetricsSchema]),
})

export const optionsAdminHardwarestatsHandler = defineHandler({})

export const getAdminChatClientsHandler = defineHandler({ response: ChatClientsSchema })

export const optionsAdminChatClientsHandler = defineHandler({})

export const getAdminChatMessagesHandler = defineHandler({ response: ChatMessagesSchema })

export const optionsAdminChatMessagesHandler = defineHandler({})

export const postAdminChatMessagevisibilityHandler = defineHandler({
  json: MessageVisibilityUpdateSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminChatMessagevisibilityHandler = defineHandler({})

export const postAdminChatUsersSetenabledHandler = defineHandler({
  json: v.partial(v.object({ userId: v.string(), enabled: v.boolean() })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminChatUsersSetenabledHandler = defineHandler({})

export const getAdminChatUsersDisabledHandler = defineHandler({ response: UsersSchema })

export const optionsAdminChatUsersDisabledHandler = defineHandler({})

export const postAdminChatUsersIpbansCreateHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminChatUsersIpbansCreateHandler = defineHandler({})

export const postAdminChatUsersIpbansRemoveHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminChatUsersIpbansRemoveHandler = defineHandler({})

export const getAdminChatUsersIpbansHandler = defineHandler({ response: v.array(IPAddressSchema) })

export const optionsAdminChatUsersIpbansHandler = defineHandler({})

export const postAdminChatUsersSetmoderatorHandler = defineHandler({
  json: v.partial(v.object({ userId: v.string(), isModerator: v.boolean() })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminChatUsersSetmoderatorHandler = defineHandler({})

export const getAdminChatUsersModeratorsHandler = defineHandler({ response: UsersSchema })

export const optionsAdminChatUsersModeratorsHandler = defineHandler({})

export const getAdminUsersHandler = defineHandler({
  query: v.object({
    offset: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The number of items to skip before starting to collect the result set'),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The numbers of items to return'),
      ),
    ),
    search: v.optional(v.string()),
    status: v.optional(v.picklist(['all', 'active', 'bots'])),
    sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  response: PaginatedUsersSchema,
})

export const optionsAdminUsersHandler = defineHandler({})

export const postAdminUsersDeleteHandler = defineHandler({
  json: v.partial(v.object({ userId: v.string() })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminUsersDeleteHandler = defineHandler({})

export const getAdminLogsHandler = defineHandler({ response: v.array(AdminLogSchema) })

export const optionsAdminLogsHandler = defineHandler({})

export const getAdminLogsWarningsHandler = defineHandler({ response: v.array(AdminLogSchema) })

export const optionsAdminLogsWarningsHandler = defineHandler({})

export const getAdminFollowersHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The number of items to skip before starting to collect the result set'),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The numbers of items to return'),
      ),
    }),
  ),
  response: PaginatedFollowersSchema,
})

export const optionsAdminFollowersHandler = defineHandler({})

export const getAdminFollowersPendingHandler = defineHandler({ response: FollowersSchema })

export const optionsAdminFollowersPendingHandler = defineHandler({})

export const getAdminFollowersBlockedHandler = defineHandler({ response: FollowersSchema })

export const optionsAdminFollowersBlockedHandler = defineHandler({})

export const getAdminFollowersDirectoryHandler = defineHandler({ response: FollowersSchema })

export const optionsAdminFollowersDirectoryHandler = defineHandler({})

export const postAdminFollowersApproveHandler = defineHandler({
  json: v.partial(v.object({ actorIRI: v.string(), approved: v.boolean() })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminFollowersApproveHandler = defineHandler({})

export const postAdminFollowersRemoveHandler = defineHandler({
  json: v.object({ actorIRI: v.pipe(v.string(), v.description('IRI of the follower to remove')) }),
  response: BaseAPIResponseSchema,
})

export const optionsAdminFollowersRemoveHandler = defineHandler({})

export const postAdminEmojiUploadHandler = defineHandler({
  json: v.partial(
    v.object({
      name: v.string(),
      data: v.pipe(v.string(), v.description('Base 64 encoded image data')),
    }),
  ),
  response: BaseAPIResponseSchema,
})

export const optionsAdminEmojiUploadHandler = defineHandler({})

export const postAdminEmojiDeleteHandler = defineHandler({
  json: v.partial(v.object({ name: v.string() })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminEmojiDeleteHandler = defineHandler({})

export const postAdminConfigAdminpassHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigAdminpassHandler = defineHandler({})

export const postAdminConfigStreamkeysHandler = defineHandler({
  json: v.partial(v.object({ value: v.array(StreamKeySchema) })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigStreamkeysHandler = defineHandler({})

export const postAdminConfigPagecontentHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigPagecontentHandler = defineHandler({})

export const postAdminConfigStreamtitleHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigStreamtitleHandler = defineHandler({})

export const postAdminConfigNameHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigNameHandler = defineHandler({})

export const postAdminConfigServersummaryHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigServersummaryHandler = defineHandler({})

export const postAdminConfigOfflinemessageHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigOfflinemessageHandler = defineHandler({})

export const postAdminConfigWelcomemessageHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigWelcomemessageHandler = defineHandler({})

export const postAdminConfigChatDisableHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigChatDisableHandler = defineHandler({})

export const postAdminConfigChatJoinmessagesenabledHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigChatJoinmessagesenabledHandler = defineHandler({})

export const postAdminConfigChatEstablishedusermodeHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigChatEstablishedusermodeHandler = defineHandler({})

export const postAdminConfigChatForbiddenusernamesHandler = defineHandler({
  json: v.partial(v.object({ value: v.array(v.string()) })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigChatForbiddenusernamesHandler = defineHandler({})

export const postAdminConfigChatSuggestedusernamesHandler = defineHandler({
  json: v.partial(v.object({ value: v.array(v.string()) })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigChatSuggestedusernamesHandler = defineHandler({})

export const postAdminConfigChatSpamprotectionenabledHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigChatSpamprotectionenabledHandler = defineHandler({})

export const postAdminConfigChatSlurfilterenabledHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigChatSlurfilterenabledHandler = defineHandler({})

export const postAdminConfigChatRequireauthenticationHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigChatRequireauthenticationHandler = defineHandler({})

export const postAdminConfigVideoCodecHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigVideoCodecHandler = defineHandler({})

export const postAdminConfigVideoStreamlatencylevelHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigVideoStreamlatencylevelHandler = defineHandler({})

export const postAdminConfigVideoStreamoutputvariantsHandler = defineHandler({
  json: v.partial(v.object({ value: v.array(StreamOutputVariantSchema) })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigVideoStreamoutputvariantsHandler = defineHandler({})

export const postAdminConfigAppearanceHandler = defineHandler({
  json: v.partial(v.object({ value: v.record(v.string(), v.string()) })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigAppearanceHandler = defineHandler({})

export const postAdminConfigLogoHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigLogoHandler = defineHandler({})

export const postAdminConfigFaviconHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const deleteAdminConfigFaviconHandler = defineHandler({ response: BaseAPIResponseSchema })

export const optionsAdminConfigFaviconHandler = defineHandler({})

export const postAdminConfigTagsHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigTagsHandler = defineHandler({})

export const postAdminConfigFfmpegpathHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFfmpegpathHandler = defineHandler({})

export const postAdminConfigWebserverportHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigWebserverportHandler = defineHandler({})

export const postAdminConfigWebserveripHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigWebserveripHandler = defineHandler({})

export const postAdminConfigRtmpserverportHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigRtmpserverportHandler = defineHandler({})

export const postAdminConfigRtmpserverbindaddressHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigRtmpserverbindaddressHandler = defineHandler({})

export const postAdminConfigSockethostoverrideHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigSockethostoverrideHandler = defineHandler({})

export const postAdminConfigVideoservingendpointHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigVideoservingendpointHandler = defineHandler({})

export const postAdminConfigNsfwHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigNsfwHandler = defineHandler({})

export const postAdminConfigAutoplayHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigAutoplayHandler = defineHandler({})

export const postAdminConfigDirectoryenabledHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigDirectoryenabledHandler = defineHandler({})

export const postAdminConfigSocialhandlesHandler = defineHandler({
  json: v.partial(v.object({ value: v.array(SocialHandleSchema) })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigSocialhandlesHandler = defineHandler({})

export const postAdminConfigS3Handler = defineHandler({
  json: v.partial(v.object({ value: S3InfoSchema })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigS3Handler = defineHandler({})

export const postAdminConfigServerurlHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigServerurlHandler = defineHandler({})

export const postAdminConfigExternalactionsHandler = defineHandler({
  json: v.partial(v.object({ value: v.array(ExternalActionSchema) })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigExternalactionsHandler = defineHandler({})

export const postAdminConfigCustomstylesHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigCustomstylesHandler = defineHandler({})

export const postAdminConfigCustomjavascriptHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigCustomjavascriptHandler = defineHandler({})

export const postAdminConfigHideviewercountHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigHideviewercountHandler = defineHandler({})

export const postAdminConfigDisablesearchindexingHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigDisablesearchindexingHandler = defineHandler({})

export const postAdminConfigFederationEnableHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFederationEnableHandler = defineHandler({})

export const postAdminConfigFederationPrivateHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFederationPrivateHandler = defineHandler({})

export const postAdminConfigFederationShowengagementHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFederationShowengagementHandler = defineHandler({})

export const postAdminConfigFederationEnablequotesHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFederationEnablequotesHandler = defineHandler({})

export const postAdminConfigFederationHidefollowersHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFederationHidefollowersHandler = defineHandler({})

export const postAdminConfigFederationUsernameHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFederationUsernameHandler = defineHandler({})

export const postAdminConfigFederationLivemessageHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFederationLivemessageHandler = defineHandler({})

export const postAdminConfigFederationBlockdomainsHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigFederationBlockdomainsHandler = defineHandler({})

export const getAdminFederationServersHandler = defineHandler({
  response: v.partial(v.object({ servers: v.array(FederatedServerSchema) })),
})

export const postAdminFederationServersHandler = defineHandler({
  json: v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('URL of the federated Owncast server')),
  }),
  response: BaseAPIResponseSchema,
})

export const optionsAdminFederationServersHandler = defineHandler({})

export const deleteAdminFederationServersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BaseAPIResponseSchema,
})

export const optionsAdminFederationServersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putAdminFederationServersIdReorderHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    direction: v.pipe(
      v.picklist(['up', 'down']),
      v.description('Move the server up (higher priority) or down (lower priority)'),
    ),
  }),
  response: BaseAPIResponseSchema,
})

export const optionsAdminFederationServersIdReorderHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getAdminFederationFeatureRequestsHandler = defineHandler({
  response: v.partial(v.object({ requests: v.array(FollowerSchema) })),
})

export const postAdminConfigNotificationsDiscordHandler = defineHandler({
  json: v.partial(v.object({ value: DiscordNotificationConfigurationSchema })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigNotificationsDiscordHandler = defineHandler({})

export const postAdminConfigNotificationsBrowserHandler = defineHandler({
  json: v.partial(v.object({ value: BrowserNotificationConfigurationSchema })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminConfigNotificationsBrowserHandler = defineHandler({})

export const getAdminWebhooksHandler = defineHandler({ response: v.array(WebhookSchema) })

export const optionsAdminWebhooksHandler = defineHandler({})

export const postAdminWebhooksDeleteHandler = defineHandler({
  json: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminWebhooksDeleteHandler = defineHandler({})

export const postAdminWebhooksCreateHandler = defineHandler({
  json: v.partial(
    v.object({ url: v.string(), events: v.array(WebhookEventTypeSchema), secret: v.string() }),
  ),
  response: WebhookSchema,
})

export const optionsAdminWebhooksCreateHandler = defineHandler({})

export const getAdminAccesstokensHandler = defineHandler({
  response: v.array(ExternalAPIUserSchema),
})

export const optionsAdminAccesstokensHandler = defineHandler({})

export const postAdminAccesstokensDeleteHandler = defineHandler({
  json: v.partial(v.object({ token: v.string() })),
  response: BaseAPIResponseSchema,
})

export const optionsAdminAccesstokensDeleteHandler = defineHandler({})

export const postAdminAccesstokensCreateHandler = defineHandler({
  json: v.partial(v.object({ name: v.string(), scopes: v.array(v.string()) })),
  response: ExternalAPIUserSchema,
})

export const optionsAdminAccesstokensCreateHandler = defineHandler({})

export const postAdminYpResetHandler = defineHandler({ response: BaseAPIResponseSchema })

export const optionsAdminYpResetHandler = defineHandler({})

export const getAdminMetricsVideoHandler = defineHandler({
  response: v.partial(
    v.object({
      errors: v.array(TimestampedValueSchema),
      qualityVariantChanges: v.array(TimestampedValueSchema),
      highestLatency: v.array(TimestampedValueSchema),
      medianLatency: v.array(TimestampedValueSchema),
      lowestLatency: v.array(TimestampedValueSchema),
      medianSegmentDownloadDuration: v.array(TimestampedValueSchema),
      maximumSegmentDownloadDuration: v.array(TimestampedValueSchema),
      minimumSegmentDownloadDuration: v.array(TimestampedValueSchema),
      minPlayerBitrate: v.array(TimestampedValueSchema),
      medianPlayerBitrate: v.array(TimestampedValueSchema),
      maxPlayerBitrate: v.array(TimestampedValueSchema),
      availableBitrates: v.array(v.pipe(v.number(), v.integer())),
      segmentLength: v.pipe(v.number(), v.integer()),
      representation: v.pipe(v.number(), v.integer()),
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
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsAdminFederationSendHandler = defineHandler({})

export const getAdminFederationActionsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The number of items to skip before starting to collect the result set'),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The numbers of items to return'),
      ),
    }),
  ),
  response: PaginatedFederatedActivitySchema,
})

export const optionsAdminFederationActionsHandler = defineHandler({})

export const getFederationServersHandler = defineHandler({
  response: v.partial(v.object({ servers: v.array(PublicFederatedServerSchema) })),
})

export const postIntegrationsChatSystemHandler = defineHandler({
  json: MessageEventSchema,
  response: BaseAPIResponseSchema,
})

export const optionsIntegrationsChatSystemHandler = defineHandler({})

export const postIntegrationsChatSystemClientClientIdHandler = defineHandler({
  param: v.object({
    clientId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SystemMessageSchema,
})

export const optionsIntegrationsChatSystemClientClientIdHandler = defineHandler({
  param: v.object({
    clientId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postIntegrationsChatUserHandler = defineHandler({})

export const optionsIntegrationsChatUserHandler = defineHandler({})

export const postIntegrationsChatSendHandler = defineHandler({
  json: MessageEventSchema,
  response: BaseAPIResponseSchema,
})

export const optionsIntegrationsChatSendHandler = defineHandler({})

export const postIntegrationsChatActionHandler = defineHandler({
  json: MessageEventSchema,
  response: BaseAPIResponseSchema,
})

export const optionsIntegrationsChatActionHandler = defineHandler({})

export const postIntegrationsChatMessagevisibilityHandler = defineHandler({
  json: MessageVisibilityUpdateSchema,
  response: BaseAPIResponseSchema,
})

export const optionsIntegrationsChatMessagevisibilityHandler = defineHandler({})

export const getIntegrationsStatusHandler = defineHandler({ response: StatusSchema })

export const postIntegrationsStreamtitleHandler = defineHandler({
  json: AdminConfigValueSchema,
  response: BaseAPIResponseSchema,
})

export const optionsIntegrationsStreamtitleHandler = defineHandler({})

export const getIntegrationsChatHandler = defineHandler({ response: ChatMessagesSchema })

export const optionsIntegrationsChatHandler = defineHandler({})

export const getIntegrationsClientsHandler = defineHandler({ response: ChatClientsSchema })

export const optionsIntegrationsClientsHandler = defineHandler({})

export const getIntegrationsModerationChatUserUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: ModerationUserDetailsSchema,
})

export const getModerationChatUserUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({ accessToken: v.string() }),
  response: ModerationUserDetailsSchema,
})

export const postAuthIndieauthHandler = defineHandler({
  query: v.object({ accessToken: v.string() }),
  json: v.partial(v.object({ authHost: v.string() })),
  response: v.partial(v.object({ redirect: v.pipe(v.string(), v.url()) })),
})

export const getAuthIndieauthCallbackHandler = defineHandler({
  query: v.object({ state: v.string() }),
})

export const getAuthProviderIndieauthHandler = defineHandler({
  query: v.object({
    client_id: v.string(),
    redirect_uri: v.string(),
    code_challenge: v.string(),
    state: v.string(),
  }),
  response: IndieAuthResponseSchema,
})

export const postAuthProviderIndieauthHandler = defineHandler({
  form: v.partial(
    v.object({
      code: v.string(),
      redirect_uri: v.string(),
      client_id: v.string(),
      codeVerifier: v.string(),
    }),
  ),
  response: v.union([IndieAuthResponseSchema, IndieAuthServerProfileResponseSchema]),
})

export const postAuthFediverseHandler = defineHandler({
  query: v.object({ accessToken: v.string() }),
  json: v.partial(v.object({ account: v.string() })),
  response: BaseAPIResponseSchema,
})

export const postAuthFediverseVerifyHandler = defineHandler({
  json: v.partial(v.object({ code: v.string() })),
  response: BaseAPIResponseSchema,
})
