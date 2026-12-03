import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ error: v.string() })),
    v.description('Structure for an error response'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const BaseAPIResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: v.string(), success: v.boolean() })),
    v.description('Simple API response'),
  ),
  v.metadata({ ref: 'BaseAPIResponse' }),
)

export type BaseAPIResponse = v.InferOutput<typeof BaseAPIResponseSchema>

export const StatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const EmojiSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the emoji')),
        url: v.pipe(v.string(), v.description('URL for the emoji image')),
      }),
    ),
    v.description('Name and url for an emoji'),
  ),
  v.metadata({ ref: 'Emoji' }),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const EmojisSchema = v.pipe(v.array(EmojiSchema), v.metadata({ ref: 'Emojis' }))

export type Emojis = v.InferOutput<typeof EmojisSchema>

export const AnonymousUserSchema = v.pipe(
  v.partial(v.object({ id: v.string(), accessToken: v.string(), displayName: v.string() })),
  v.metadata({ ref: 'AnonymousUser' }),
)

export type AnonymousUser = v.InferOutput<typeof AnonymousUserSchema>

export const UserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserWithDisabledReasonSchema = v.pipe(
  v.intersect([
    UserSchema,
    v.partial(
      v.object({
        disabledReason: v.pipe(
          v.string(),
          v.description('Reason provided when the user was disabled.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'UserWithDisabledReason' }),
)

export type UserWithDisabledReason = v.InferOutput<typeof UserWithDisabledReasonSchema>

export const UsersSchema = v.pipe(
  v.array(UserWithDisabledReasonSchema),
  v.metadata({ ref: 'Users' }),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const PaginatedUsersSchema = v.pipe(
  v.partial(v.object({ total: v.pipe(v.number(), v.integer()), results: UsersSchema })),
  v.metadata({ ref: 'PaginatedUsers' }),
)

export type PaginatedUsers = v.InferOutput<typeof PaginatedUsersSchema>

export const FollowerSchema = v.pipe(
  v.partial(
    v.object({
      link: v.pipe(v.string(), v.description('The IRI of the remote actor.')),
      name: v.pipe(v.string(), v.description('The display name of the follower.')),
      username: v.pipe(v.string(), v.description('The account username of the remote actor.')),
      image: v.pipe(v.string(), v.description('The avatar image of the follower.')),
      timestamp: v.pipe(v.string(), v.description('When this follow request was created.')),
      disabledAt: v.pipe(v.string(), v.description('When this follower was rejected or disabled.')),
    }),
  ),
  v.metadata({ ref: 'Follower' }),
)

export type Follower = v.InferOutput<typeof FollowerSchema>

export const FollowersSchema = v.pipe(v.array(FollowerSchema), v.metadata({ ref: 'Followers' }))

export type Followers = v.InferOutput<typeof FollowersSchema>

export const PaginatedFollowersSchema = v.pipe(
  v.partial(v.object({ total: v.pipe(v.number(), v.integer()), results: FollowersSchema })),
  v.metadata({ ref: 'PaginatedFollowers' }),
)

export type PaginatedFollowers = v.InferOutput<typeof PaginatedFollowersSchema>

export const FederatedServerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier for the federated server'),
        ),
        iri: v.pipe(v.pipe(v.string(), v.url()), v.description('IRI/URL of the federated server')),
        name: v.pipe(v.string(), v.description('Display name of the federated server')),
        logoUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description("URL of the server's logo image"),
        ),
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
  ),
  v.metadata({ ref: 'FederatedServer' }),
)

export type FederatedServer = v.InferOutput<typeof FederatedServerSchema>

export const PublicFederatedServerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PublicFederatedServer' }),
)

export type PublicFederatedServer = v.InferOutput<typeof PublicFederatedServerSchema>

export const EventSchema = v.pipe(
  v.partial(v.object({ timestamp: v.string(), type: v.string(), id: v.string() })),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const UserEventSchema = v.pipe(
  v.partial(
    v.object({ user: UserSchema, hiddenAt: v.string(), clientId: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({ ref: 'UserEvent' }),
)

export type UserEvent = v.InferOutput<typeof UserEventSchema>

export const MessageEventSchema = v.pipe(
  v.partial(v.object({ body: v.string() })),
  v.metadata({ ref: 'MessageEvent' }),
)

export type MessageEvent = v.InferOutput<typeof MessageEventSchema>

export const UserMessageSchema = v.pipe(
  v.intersect([EventSchema, UserEventSchema, MessageEventSchema]),
  v.metadata({ ref: 'UserMessage' }),
)

export type UserMessage = v.InferOutput<typeof UserMessageSchema>

export const SystemMessageSchema = v.pipe(
  v.intersect([EventSchema, MessageEventSchema]),
  v.metadata({ ref: 'SystemMessage' }),
)

export type SystemMessage = v.InferOutput<typeof SystemMessageSchema>

export const ActionMessageSchema = v.pipe(
  v.intersect([EventSchema, MessageEventSchema]),
  v.metadata({ ref: 'ActionMessage' }),
)

export type ActionMessage = v.InferOutput<typeof ActionMessageSchema>

export const FederatedActionSchema = v.pipe(
  v.intersect([
    EventSchema,
    MessageEventSchema,
    v.partial(v.object({ image: v.string(), link: v.string(), title: v.string() })),
  ]),
  v.metadata({ ref: 'FederatedAction' }),
)

export type FederatedAction = v.InferOutput<typeof FederatedActionSchema>

export const ChatMessagesSchema = v.pipe(
  v.array(
    v.union([UserMessageSchema, SystemMessageSchema, ActionMessageSchema, FederatedActionSchema]),
  ),
  v.metadata({ ref: 'ChatMessages' }),
)

export type ChatMessages = v.InferOutput<typeof ChatMessagesSchema>

export const SystemActionEventSchema = v.pipe(
  v.intersect([EventSchema, MessageEventSchema]),
  v.metadata({ ref: 'SystemActionEvent' }),
)

export type SystemActionEvent = v.InferOutput<typeof SystemActionEventSchema>

export const SocialHandleSchema = v.pipe(
  v.partial(v.object({ platform: v.string(), url: v.string(), icon: v.string() })),
  v.metadata({ ref: 'SocialHandle' }),
)

export type SocialHandle = v.InferOutput<typeof SocialHandleSchema>

export const ExternalActionSchema = v.pipe(
  v.partial(
    v.object({
      url: v.string(),
      html: v.string(),
      title: v.string(),
      description: v.string(),
      icon: v.string(),
      color: v.string(),
      openExternally: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ExternalAction' }),
)

export type ExternalAction = v.InferOutput<typeof ExternalActionSchema>

export const BrowserConfigSchema = v.pipe(
  v.partial(v.object({ publicKey: v.string(), enabled: v.boolean() })),
  v.metadata({ ref: 'BrowserConfig' }),
)

export type BrowserConfig = v.InferOutput<typeof BrowserConfigSchema>

export const NotificationConfigSchema = v.pipe(
  v.partial(v.object({ browser: BrowserConfigSchema })),
  v.metadata({ ref: 'NotificationConfig' }),
)

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const FederationConfigSchema = v.pipe(
  v.partial(
    v.object({
      account: v.string(),
      followerCount: v.pipe(v.number(), v.integer()),
      enabled: v.boolean(),
      hideFollowersTab: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'FederationConfig' }),
)

export type FederationConfig = v.InferOutput<typeof FederationConfigSchema>

export const AutoplayModeSchema = v.pipe(
  v.pipe(v.picklist(['off', 'always', 'sound-only']), v.description('Viewer autoplay behavior.')),
  v.metadata({ ref: 'AutoplayMode' }),
)

export type AutoplayMode = v.InferOutput<typeof AutoplayModeSchema>

export const AuthenticationConfigSchema = v.pipe(
  v.partial(v.object({ indieAuthEnabled: v.boolean() })),
  v.metadata({ ref: 'AuthenticationConfig' }),
)

export type AuthenticationConfig = v.InferOutput<typeof AuthenticationConfigSchema>

export const WebConfigSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'WebConfig' }),
)

export type WebConfig = v.InferOutput<typeof WebConfigSchema>

export const YPDetailsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'YPDetails' }),
)

export type YPDetails = v.InferOutput<typeof YPDetailsSchema>

export const VideoVariantSchema = v.pipe(
  v.partial(v.object({ index: v.pipe(v.number(), v.integer()), name: v.string() })),
  v.metadata({ ref: 'VideoVariant' }),
)

export type VideoVariant = v.InferOutput<typeof VideoVariantSchema>

export const CmcdReportSchema = v.pipe(
  v.pipe(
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
        ttlb: v.pipe(
          v.number(),
          v.description('Time to last byte in milliseconds (response mode)'),
        ),
        sn: v.pipe(v.number(), v.description('Report sequence number')),
      }),
    ),
    v.description(
      'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
    ),
  ),
  v.metadata({ ref: 'CmcdReport' }),
)

export type CmcdReport = v.InferOutput<typeof CmcdReportSchema>

export const CmcdReportBodySchema = v.pipe(
  v.union([CmcdReportSchema, v.array(CmcdReportSchema)]),
  v.metadata({ ref: 'CmcdReportBody' }),
)

export type CmcdReportBody = v.InferOutput<typeof CmcdReportBodySchema>

export const PlaybackMetricsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PlaybackMetrics' }),
)

export type PlaybackMetrics = v.InferOutput<typeof PlaybackMetricsSchema>

export const InboundStreamDetailsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'InboundStreamDetails' }),
)

export type InboundStreamDetails = v.InferOutput<typeof InboundStreamDetailsSchema>

export const BroadcasterSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Broadcaster' }),
)

export type Broadcaster = v.InferOutput<typeof BroadcasterSchema>

export const StreamOutputVariantSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StreamOutputVariant' }),
)

export type StreamOutputVariant = v.InferOutput<typeof StreamOutputVariantSchema>

export const LatencyLevelSchema = v.pipe(
  v.partial(v.object({ level: v.pipe(v.number(), v.integer()) })),
  v.metadata({ ref: 'LatencyLevel' }),
)

export type LatencyLevel = v.InferOutput<typeof LatencyLevelSchema>

export const CurrentBroadcastSchema = v.pipe(
  v.partial(
    v.object({
      outputSettings: v.array(StreamOutputVariantSchema),
      latencyLevel: LatencyLevelSchema,
    }),
  ),
  v.metadata({ ref: 'CurrentBroadcast' }),
)

export type CurrentBroadcast = v.InferOutput<typeof CurrentBroadcastSchema>

export const StreamHealthOverviewSchema = v.pipe(
  v.partial(
    v.object({
      message: v.string(),
      healthPercentage: v.pipe(v.number(), v.integer()),
      representation: v.pipe(v.number(), v.integer()),
      healthy: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'StreamHealthOverview' }),
)

export type StreamHealthOverview = v.InferOutput<typeof StreamHealthOverviewSchema>

export const BrowserNotificationConfigurationSchema = v.pipe(
  v.partial(v.object({ goLiveMessage: v.string(), enabled: v.boolean() })),
  v.metadata({ ref: 'BrowserNotificationConfiguration' }),
)

export type BrowserNotificationConfiguration = v.InferOutput<
  typeof BrowserNotificationConfigurationSchema
>

export const DiscordNotificationConfigurationSchema = v.pipe(
  v.partial(v.object({ webhook: v.string(), goLiveMessage: v.string(), enabled: v.boolean() })),
  v.metadata({ ref: 'DiscordNotificationConfiguration' }),
)

export type DiscordNotificationConfiguration = v.InferOutput<
  typeof DiscordNotificationConfigurationSchema
>

export const S3InfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'S3Info' }),
)

export type S3Info = v.InferOutput<typeof S3InfoSchema>

export const StreamKeySchema = v.pipe(
  v.partial(v.object({ key: v.string(), comment: v.string() })),
  v.metadata({ ref: 'StreamKey' }),
)

export type StreamKey = v.InferOutput<typeof StreamKeySchema>

export const TimestampedValueSchema = v.pipe(
  v.partial(
    v.object({
      time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      value: v.number(),
    }),
  ),
  v.metadata({ ref: 'TimestampedValue' }),
)

export type TimestampedValue = v.InferOutput<typeof TimestampedValueSchema>

export const GeoDetailsSchema = v.pipe(
  v.partial(v.object({ countryCode: v.string(), regionName: v.string(), timeZone: v.string() })),
  v.metadata({ ref: 'GeoDetails' }),
)

export type GeoDetails = v.InferOutput<typeof GeoDetailsSchema>

export const ViewerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Viewer' }),
)

export type Viewer = v.InferOutput<typeof ViewerSchema>

export const PlaybackClientHealthSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PlaybackClientHealth' }),
)

export type PlaybackClientHealth = v.InferOutput<typeof PlaybackClientHealthSchema>

export const PlaybackClientSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PlaybackClient' }),
)

export type PlaybackClient = v.InferOutput<typeof PlaybackClientSchema>

export const CollectedMetricsSchema = v.pipe(
  v.partial(
    v.object({
      disk: v.array(TimestampedValueSchema),
      memory: v.array(TimestampedValueSchema),
      cpu: v.array(TimestampedValueSchema),
    }),
  ),
  v.metadata({ ref: 'CollectedMetrics' }),
)

export type CollectedMetrics = v.InferOutput<typeof CollectedMetricsSchema>

export const ChatClientSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChatClient' }),
)

export type ChatClient = v.InferOutput<typeof ChatClientSchema>

export const ChatClientsSchema = v.pipe(
  v.array(ChatClientSchema),
  v.metadata({ ref: 'ChatClients' }),
)

export type ChatClients = v.InferOutput<typeof ChatClientsSchema>

export const IPAddressSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IPAddress' }),
)

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const WebhookEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'WebhookEventType' }),
)

export type WebhookEventType = v.InferOutput<typeof WebhookEventTypeSchema>

export const WebhookSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ExternalAPIUserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ExternalAPIUser' }),
)

export type ExternalAPIUser = v.InferOutput<typeof ExternalAPIUserSchema>

export const MessageVisibilityUpdateSchema = v.pipe(
  v.partial(v.object({ idArray: v.array(v.string()), visible: v.boolean() })),
  v.metadata({ ref: 'MessageVisibilityUpdate' }),
)

export type MessageVisibilityUpdate = v.InferOutput<typeof MessageVisibilityUpdateSchema>

export const ModerationConnectedClientSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ModerationConnectedClient' }),
)

export type ModerationConnectedClient = v.InferOutput<typeof ModerationConnectedClientSchema>

export const ModerationUserDetailsSchema = v.pipe(
  v.partial(
    v.object({
      user: UserWithDisabledReasonSchema,
      connectedClients: v.array(ModerationConnectedClientSchema),
      messages: v.array(UserMessageSchema),
    }),
  ),
  v.metadata({ ref: 'ModerationUserDetails' }),
)

export type ModerationUserDetails = v.InferOutput<typeof ModerationUserDetailsSchema>

export const FederatedActivitySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FederatedActivity' }),
)

export type FederatedActivity = v.InferOutput<typeof FederatedActivitySchema>

export const PaginatedFederatedActivitySchema = v.pipe(
  v.partial(v.object({ total: v.pipe(v.number(), v.integer()), results: FederatedActivitySchema })),
  v.metadata({ ref: 'PaginatedFederatedActivity' }),
)

export type PaginatedFederatedActivity = v.InferOutput<typeof PaginatedFederatedActivitySchema>

export const AdminStatusSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AdminStatus' }),
)

export type AdminStatus = v.InferOutput<typeof AdminStatusSchema>

export const AdminWebConfigSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AdminWebConfig' }),
)

export type AdminWebConfig = v.InferOutput<typeof AdminWebConfigSchema>

export const AdminNotificationsConfigSchema = v.pipe(
  v.partial(
    v.object({
      browser: BrowserNotificationConfigurationSchema,
      discord: DiscordNotificationConfigurationSchema,
    }),
  ),
  v.metadata({ ref: 'AdminNotificationsConfig' }),
)

export type AdminNotificationsConfig = v.InferOutput<typeof AdminNotificationsConfigSchema>

export const AdminYPInfoSchema = v.pipe(
  v.partial(v.object({ instanceUrl: v.string(), enabled: v.boolean() })),
  v.metadata({ ref: 'AdminYPInfo' }),
)

export type AdminYPInfo = v.InferOutput<typeof AdminYPInfoSchema>

export const AdminFederationConfigSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AdminFederationConfig' }),
)

export type AdminFederationConfig = v.InferOutput<typeof AdminFederationConfigSchema>

export const AdminVideoSettingsSchema = v.pipe(
  v.partial(
    v.object({
      videoQualityVariants: v.array(StreamOutputVariantSchema),
      latencyLevel: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'AdminVideoSettings' }),
)

export type AdminVideoSettings = v.InferOutput<typeof AdminVideoSettingsSchema>

export const AdminServerConfigSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AdminServerConfig' }),
)

export type AdminServerConfig = v.InferOutput<typeof AdminServerConfigSchema>

export const AdminLogSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AdminLog' }),
)

export type AdminLog = v.InferOutput<typeof AdminLogSchema>

export const AdminConfigValueSchema = v.pipe(
  v.partial(
    v.object({ value: v.union([v.string(), v.boolean(), v.array(v.string()), v.number()]) }),
  ),
  v.metadata({ ref: 'AdminConfigValue' }),
)

export type AdminConfigValue = v.InferOutput<typeof AdminConfigValueSchema>

export const IndieAuthProfileSchema = v.pipe(
  v.partial(v.object({ name: v.string(), url: v.string(), photo: v.string() })),
  v.metadata({ ref: 'IndieAuthProfile' }),
)

export type IndieAuthProfile = v.InferOutput<typeof IndieAuthProfileSchema>

export const IndieAuthResponseSchema = v.pipe(
  v.partial(
    v.object({
      me: v.string(),
      profile: IndieAuthProfileSchema,
      error: v.string(),
      errorDescription: v.string(),
    }),
  ),
  v.metadata({ ref: 'IndieAuthResponse' }),
)

export type IndieAuthResponse = v.InferOutput<typeof IndieAuthResponseSchema>

export const IndieAuthServerProfileSchema = v.pipe(
  v.partial(v.object({ name: v.string(), url: v.string(), photo: v.string() })),
  v.metadata({ ref: 'IndieAuthServerProfile' }),
)

export type IndieAuthServerProfile = v.InferOutput<typeof IndieAuthServerProfileSchema>

export const IndieAuthServerProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      me: v.string(),
      profile: IndieAuthServerProfileSchema,
      error: v.string(),
      errorDescription: v.string(),
    }),
  ),
  v.metadata({ ref: 'IndieAuthServerProfileResponse' }),
)

export type IndieAuthServerProfileResponse = v.InferOutput<
  typeof IndieAuthServerProfileResponseSchema
>

export const OffsetParamsSchema = resolver(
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
)
export const LimitParamsSchema = resolver(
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
)
export const AccessTokenParamsSchema = resolver(v.string())
export const IndieAuthClientIdParamsSchema = resolver(v.string())
export const IndieAuthRedirectURIParamsSchema = resolver(v.string())
export const IndieAuthCodeChallengeParamsSchema = resolver(v.string())
export const IndieAuthStateParamsSchema = resolver(v.string())
export const IndieAuthMeParamsSchema = resolver(v.string())

export const AccessControlAllowOriginHeaderSchema = resolver(v.string())
export const AccessControlAllowCredentialsHeaderSchema = resolver(v.string())
export const AccessControlAllowHeadersHeaderSchema = resolver(v.string())
export const WWWAuthenticateHeaderSchema = resolver(v.string())
export const XContentTypeOptionsHeaderSchema = resolver(v.string())

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const AdminConfigValueRequestBody = {
  description: 'A single value that is used in the request',
  content: { 'application/json': { schema: resolver(AdminConfigValueSchema) } },
}
export const IndieAuthEndpointFormRequestBody = {
  description: 'Form submission from IndieAuth',
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        v.partial(
          v.object({
            code: v.string(),
            redirect_uri: v.string(),
            client_id: v.string(),
            codeVerifier: v.string(),
          }),
        ),
      ),
    },
  },
}

export const _204Response = { description: 'No Content' }
export const _400Response = {
  description: 'Bad request',
  content: { 'application/json': { schema: resolver(BaseAPIResponseSchema) } },
}
export const _401Response = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: resolver(v.string()) } },
}
export const _403Response = { description: 'Forbidden' }
export const _404Response = { description: 'Not found' }
export const _500Response = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _501Response = {
  description: 'Not Implemented',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const DefaultResponse = {
  description: 'Unexpected error',
  content: { 'application/json': { schema: resolver(BaseAPIResponseSchema) } },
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
  content: { 'text/plain': { schema: resolver(v.string()) } },
}
