import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ErrorSchema = z
  .object({ error: z.string().exactOptional() })
  .meta({ description: 'Structure for an error response' })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const BaseAPIResponseSchema = z
  .object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() })
  .meta({ description: 'Simple API response' })
  .meta({ ref: 'BaseAPIResponse' })

export type BaseAPIResponse = z.infer<typeof BaseAPIResponseSchema>

export const StatusSchema = z
  .object({
    serverTime: z.string().exactOptional(),
    lastConnectTime: z.string().nullable().exactOptional(),
    lastDisconnectTime: z.string().nullable().exactOptional(),
    versionNumber: z.string().exactOptional(),
    viewerCount: z.int().exactOptional(),
    online: z.boolean().exactOptional(),
    streamTitle: z.string().exactOptional(),
  })
  .meta({ description: 'Response for status' })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const EmojiSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the emoji' }).exactOptional(),
    url: z.string().meta({ description: 'URL for the emoji image' }).exactOptional(),
  })
  .meta({ description: 'Name and url for an emoji' })
  .meta({ ref: 'Emoji' })

export type Emoji = z.infer<typeof EmojiSchema>

export const EmojisSchema = z.array(EmojiSchema).meta({ ref: 'Emojis' })

export type Emojis = z.infer<typeof EmojisSchema>

export const AnonymousUserSchema = z
  .object({
    id: z.string().exactOptional(),
    accessToken: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
  })
  .meta({ ref: 'AnonymousUser' })

export type AnonymousUser = z.infer<typeof AnonymousUserSchema>

export const UserSchema = z
  .object({
    createdAt: z.string().exactOptional(),
    disabledAt: z.string().exactOptional(),
    nameChangedAt: z.string().exactOptional(),
    id: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    previousNames: z.array(z.string()).exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    authProviders: z
      .array(z.string())
      .meta({
        description:
          'Friendly names of the external auth methods this user signed in with (e.g. IndieAuth, Fediverse, or a plugin slug). Absent for anonymous users.',
      })
      .exactOptional(),
    displayColor: z.int().exactOptional(),
    isBot: z.boolean().exactOptional(),
    authenticated: z.boolean().exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserWithDisabledReasonSchema = z
  .intersection(
    UserSchema,
    z.object({
      disabledReason: z
        .string()
        .meta({ description: 'Reason provided when the user was disabled.' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'UserWithDisabledReason' })

export type UserWithDisabledReason = z.infer<typeof UserWithDisabledReasonSchema>

export const UsersSchema = z.array(UserWithDisabledReasonSchema).meta({ ref: 'Users' })

export type Users = z.infer<typeof UsersSchema>

export const PaginatedUsersSchema = z
  .object({ total: z.int().exactOptional(), results: UsersSchema.exactOptional() })
  .meta({ ref: 'PaginatedUsers' })

export type PaginatedUsers = z.infer<typeof PaginatedUsersSchema>

export const FollowerSchema = z
  .object({
    link: z.string().meta({ description: 'The IRI of the remote actor.' }).exactOptional(),
    name: z.string().meta({ description: 'The display name of the follower.' }).exactOptional(),
    username: z
      .string()
      .meta({ description: 'The account username of the remote actor.' })
      .exactOptional(),
    image: z.string().meta({ description: 'The avatar image of the follower.' }).exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'When this follow request was created.' })
      .exactOptional(),
    disabledAt: z
      .string()
      .meta({ description: 'When this follower was rejected or disabled.' })
      .exactOptional(),
  })
  .meta({ ref: 'Follower' })

export type Follower = z.infer<typeof FollowerSchema>

export const FollowersSchema = z.array(FollowerSchema).meta({ ref: 'Followers' })

export type Followers = z.infer<typeof FollowersSchema>

export const PaginatedFollowersSchema = z
  .object({ total: z.int().exactOptional(), results: FollowersSchema.exactOptional() })
  .meta({ ref: 'PaginatedFollowers' })

export type PaginatedFollowers = z.infer<typeof PaginatedFollowersSchema>

export const FederatedServerSchema = z
  .object({
    id: z.int().meta({ description: 'Unique identifier for the federated server' }).exactOptional(),
    iri: z.url().meta({ description: 'IRI/URL of the federated server' }).exactOptional(),
    name: z.string().meta({ description: 'Display name of the federated server' }).exactOptional(),
    logoUrl: z.url().meta({ description: "URL of the server's logo image" }).exactOptional(),
    isOnline: z
      .boolean()
      .meta({ description: 'Whether the server is currently online/streaming' })
      .exactOptional(),
    streamTitle: z
      .string()
      .meta({ description: 'Title of the current stream (when online)' })
      .exactOptional(),
    streamDescription: z
      .string()
      .meta({ description: 'Description of the current stream (when online)' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags associated with the current stream' })
      .exactOptional(),
    thumbnailUrl: z
      .url()
      .meta({ description: 'URL of the current stream thumbnail' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Human-friendly display name of the federated server' })
      .exactOptional(),
    summary: z.string().exactOptional(),
    lastSeenOnline: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last time the server was seen online' })
      .exactOptional(),
    lastStatusUpdate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last time we received a status update' })
      .exactOptional(),
    addedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When we started tracking this server' })
      .exactOptional(),
    followedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When we started following this server' })
      .exactOptional(),
    username: z.string().exactOptional(),
    acceptedAt: z.iso.datetime({ offset: true }).exactOptional(),
    rejectedAt: z.iso.datetime({ offset: true }).exactOptional(),
    pending: z.boolean().exactOptional(),
    followStatus: z.string().exactOptional(),
    priority: z.int().exactOptional(),
  })
  .meta({ description: 'A federated Owncast server that we follow' })
  .meta({ ref: 'FederatedServer' })

export type FederatedServer = z.infer<typeof FederatedServerSchema>

export const PublicFederatedServerSchema = z
  .object({
    id: z.int().exactOptional(),
    iri: z.url().exactOptional(),
    name: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    logoUrl: z.url().exactOptional(),
    isOnline: z.boolean().exactOptional(),
    streamTitle: z.string().exactOptional(),
    streamDescription: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    thumbnailUrl: z.url().exactOptional(),
  })
  .meta({ description: 'A public featured Owncast server, ordered by canonical priority.' })
  .meta({ ref: 'PublicFederatedServer' })

export type PublicFederatedServer = z.infer<typeof PublicFederatedServerSchema>

export const EventSchema = z
  .object({
    timestamp: z.string().exactOptional(),
    type: z.string().exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const UserEventSchema = z
  .object({
    user: UserSchema.exactOptional(),
    hiddenAt: z.string().exactOptional(),
    clientId: z.int().exactOptional(),
  })
  .meta({ ref: 'UserEvent' })

export type UserEvent = z.infer<typeof UserEventSchema>

export const MessageEventSchema = z
  .object({ body: z.string().exactOptional() })
  .meta({ ref: 'MessageEvent' })

export type MessageEvent = z.infer<typeof MessageEventSchema>

export const UserMessageSchema = z
  .intersection(z.intersection(EventSchema, UserEventSchema), MessageEventSchema)
  .meta({ ref: 'UserMessage' })

export type UserMessage = z.infer<typeof UserMessageSchema>

export const SystemMessageSchema = z
  .intersection(EventSchema, MessageEventSchema)
  .meta({ ref: 'SystemMessage' })

export type SystemMessage = z.infer<typeof SystemMessageSchema>

export const ActionMessageSchema = z
  .intersection(EventSchema, MessageEventSchema)
  .meta({ ref: 'ActionMessage' })

export type ActionMessage = z.infer<typeof ActionMessageSchema>

export const FederatedActionSchema = z
  .intersection(
    z.intersection(EventSchema, MessageEventSchema),
    z.object({
      image: z.string().exactOptional(),
      link: z.string().exactOptional(),
      title: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'FederatedAction' })

export type FederatedAction = z.infer<typeof FederatedActionSchema>

export const ChatMessagesSchema = z
  .array(
    z.union([UserMessageSchema, SystemMessageSchema, ActionMessageSchema, FederatedActionSchema]),
  )
  .meta({ ref: 'ChatMessages' })

export type ChatMessages = z.infer<typeof ChatMessagesSchema>

export const SystemActionEventSchema = z
  .intersection(EventSchema, MessageEventSchema)
  .meta({ ref: 'SystemActionEvent' })

export type SystemActionEvent = z.infer<typeof SystemActionEventSchema>

export const SocialHandleSchema = z
  .object({
    platform: z.string().exactOptional(),
    url: z.string().exactOptional(),
    icon: z.string().exactOptional(),
  })
  .meta({ ref: 'SocialHandle' })

export type SocialHandle = z.infer<typeof SocialHandleSchema>

export const ExternalActionSchema = z
  .object({
    url: z.string().exactOptional(),
    html: z.string().exactOptional(),
    title: z.string().exactOptional(),
    description: z.string().exactOptional(),
    icon: z.string().exactOptional(),
    color: z.string().exactOptional(),
    openExternally: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ExternalAction' })

export type ExternalAction = z.infer<typeof ExternalActionSchema>

export const BrowserConfigSchema = z
  .object({ publicKey: z.string().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ ref: 'BrowserConfig' })

export type BrowserConfig = z.infer<typeof BrowserConfigSchema>

export const NotificationConfigSchema = z
  .object({ browser: BrowserConfigSchema.exactOptional() })
  .meta({ ref: 'NotificationConfig' })

export type NotificationConfig = z.infer<typeof NotificationConfigSchema>

export const FederationConfigSchema = z
  .object({
    account: z.string().exactOptional(),
    followerCount: z.int().exactOptional(),
    enabled: z.boolean().exactOptional(),
    hideFollowersTab: z.boolean().exactOptional(),
  })
  .meta({ ref: 'FederationConfig' })

export type FederationConfig = z.infer<typeof FederationConfigSchema>

export const AutoplayModeSchema = z
  .enum(['off', 'always', 'sound-only'])
  .meta({ description: 'Viewer autoplay behavior.' })
  .meta({ ref: 'AutoplayMode' })

export type AutoplayMode = z.infer<typeof AutoplayModeSchema>

export const AuthenticationConfigSchema = z
  .object({ indieAuthEnabled: z.boolean().exactOptional() })
  .meta({ ref: 'AuthenticationConfig' })

export type AuthenticationConfig = z.infer<typeof AuthenticationConfigSchema>

export const WebConfigSchema = z
  .object({
    appearanceVariables: z.record(z.string(), z.string()).exactOptional(),
    name: z.string().exactOptional(),
    customStyles: z.string().exactOptional(),
    streamTitle: z.string().exactOptional(),
    offlineMessage: z.string().exactOptional(),
    logo: z.string().exactOptional(),
    version: z.string().exactOptional(),
    socketHostOverride: z.string().exactOptional(),
    extraPageContent: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    socialHandles: z.array(SocialHandleSchema).exactOptional(),
    externalActions: z.array(ExternalActionSchema).exactOptional(),
    notifications: NotificationConfigSchema.exactOptional(),
    federation: FederationConfigSchema.exactOptional(),
    maxSocketPayloadSize: z.int().exactOptional(),
    hideViewerCount: z.boolean().exactOptional(),
    chatDisabled: z.boolean().exactOptional(),
    chatRequireAuthentication: z
      .boolean()
      .meta({ description: 'Whether users must authenticate before sending chat messages' })
      .exactOptional(),
    nsfw: z.boolean().exactOptional(),
    autoplay: AutoplayModeSchema.exactOptional(),
    authentication: AuthenticationConfigSchema.exactOptional(),
  })
  .meta({ ref: 'WebConfig' })

export type WebConfig = z.infer<typeof WebConfigSchema>

export const YPDetailsSchema = z
  .object({
    lastConnectTime: z.string().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    streamTitle: z.string().exactOptional(),
    logo: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    social: z.array(SocialHandleSchema).exactOptional(),
    viewerCount: z.int().exactOptional(),
    overallMaxViewerCount: z.int().exactOptional(),
    sessionMaxViewerCount: z.int().exactOptional(),
    nsfw: z.boolean().exactOptional(),
    online: z.boolean().exactOptional(),
  })
  .meta({ ref: 'YPDetails' })

export type YPDetails = z.infer<typeof YPDetailsSchema>

export const VideoVariantSchema = z
  .object({ index: z.int().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'VideoVariant' })

export type VideoVariant = z.infer<typeof VideoVariantSchema>

export const CmcdReportSchema = z
  .looseObject({
    v: z.int().meta({ description: 'CMCD version of the report' }).exactOptional(),
    sid: z
      .string()
      .meta({ description: 'Session ID identifying the player session' })
      .exactOptional(),
    e: z
      .string()
      .meta({ description: 'Event type that triggered the report (event mode)' })
      .exactOptional(),
    ts: z
      .number()
      .meta({ description: 'Timestamp of the report in epoch milliseconds' })
      .exactOptional(),
    sta: z.string().meta({ description: 'Player state token' }).exactOptional(),
    mtp: z.number().meta({ description: 'Measured throughput in kbps' }).exactOptional(),
    ltc: z.number().meta({ description: 'Live latency in milliseconds' }).exactOptional(),
    bs: z.boolean().meta({ description: 'Buffer starvation occurred' }).exactOptional(),
    ec: z.string().meta({ description: 'Error code accompanying an error event' }).exactOptional(),
    ttlb: z
      .number()
      .meta({ description: 'Time to last byte in milliseconds (response mode)' })
      .exactOptional(),
    sn: z.number().meta({ description: 'Report sequence number' }).exactOptional(),
  })
  .meta({
    description:
      'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
  })
  .meta({ ref: 'CmcdReport' })

export type CmcdReport = z.infer<typeof CmcdReportSchema>

export const CmcdReportBodySchema = z
  .xor([CmcdReportSchema, z.array(CmcdReportSchema)])
  .meta({ ref: 'CmcdReportBody' })

export type CmcdReportBody = z.infer<typeof CmcdReportBodySchema>

export const PlaybackMetricsSchema = z
  .object({
    bandwidth: z
      .number()
      .meta({ description: "The player's measured throughput in kbps." })
      .exactOptional(),
    latency: z
      .number()
      .meta({ description: 'How far behind the live edge the player is, in seconds.' })
      .exactOptional(),
    errors: z
      .number()
      .meta({
        description:
          'Errors since the previous report, not a running total. Reports accumulate, so a client sending a cumulative count inflates the recorded figure.',
      }),
    downloadDuration: z
      .number()
      .meta({
        description: "How long the player's most recent segment took to download, in seconds.",
      })
      .exactOptional(),
    qualityVariantChanges: z
      .number()
      .meta({
        description: 'Quality variant switches since the previous report, not a running total.',
      }),
  })
  .meta({ ref: 'PlaybackMetrics' })

export type PlaybackMetrics = z.infer<typeof PlaybackMetricsSchema>

export const InboundStreamDetailsSchema = z
  .object({
    videoCodec: z.string().exactOptional(),
    audioCodec: z.string().exactOptional(),
    encoder: z.string().exactOptional(),
    width: z.int().exactOptional(),
    height: z.int().exactOptional(),
    videoBitrate: z.int().exactOptional(),
    audioBitrate: z.int().exactOptional(),
    framerate: z.float32().exactOptional(),
  })
  .meta({ ref: 'InboundStreamDetails' })

export type InboundStreamDetails = z.infer<typeof InboundStreamDetailsSchema>

export const BroadcasterSchema = z
  .object({
    time: z.iso.datetime({ offset: true }).exactOptional(),
    remoteAddr: z.string().exactOptional(),
    streamDetails: InboundStreamDetailsSchema.exactOptional(),
  })
  .meta({ ref: 'Broadcaster' })

export type Broadcaster = z.infer<typeof BroadcasterSchema>

export const StreamOutputVariantSchema = z
  .object({
    name: z.string().exactOptional(),
    videoPassthrough: z.boolean().exactOptional(),
    audioPassthrough: z.boolean().exactOptional(),
    videoBitrate: z.int().exactOptional(),
    audioBitrate: z.int().exactOptional(),
    scaledWidth: z.int().exactOptional(),
    scaledHeight: z.int().exactOptional(),
    framerate: z.int().exactOptional(),
    cpuUsageLevel: z.int().exactOptional(),
  })
  .meta({ ref: 'StreamOutputVariant' })

export type StreamOutputVariant = z.infer<typeof StreamOutputVariantSchema>

export const LatencyLevelSchema = z
  .object({ level: z.int().exactOptional() })
  .meta({ ref: 'LatencyLevel' })

export type LatencyLevel = z.infer<typeof LatencyLevelSchema>

export const CurrentBroadcastSchema = z
  .object({
    outputSettings: z.array(StreamOutputVariantSchema).exactOptional(),
    latencyLevel: LatencyLevelSchema.exactOptional(),
  })
  .meta({ ref: 'CurrentBroadcast' })

export type CurrentBroadcast = z.infer<typeof CurrentBroadcastSchema>

export const StreamHealthOverviewSchema = z
  .object({
    message: z.string().exactOptional(),
    healthPercentage: z.int().exactOptional(),
    representation: z.int().exactOptional(),
    healthy: z.boolean().exactOptional(),
  })
  .meta({ ref: 'StreamHealthOverview' })

export type StreamHealthOverview = z.infer<typeof StreamHealthOverviewSchema>

export const BrowserNotificationConfigurationSchema = z
  .object({ goLiveMessage: z.string().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ ref: 'BrowserNotificationConfiguration' })

export type BrowserNotificationConfiguration = z.infer<
  typeof BrowserNotificationConfigurationSchema
>

export const DiscordNotificationConfigurationSchema = z
  .object({
    webhook: z.string().exactOptional(),
    goLiveMessage: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DiscordNotificationConfiguration' })

export type DiscordNotificationConfiguration = z.infer<
  typeof DiscordNotificationConfigurationSchema
>

export const S3InfoSchema = z
  .object({
    endpoint: z.string().exactOptional(),
    accessKey: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    bucket: z.string().exactOptional(),
    region: z.string().exactOptional(),
    acl: z.string().exactOptional(),
    pathPrefix: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    forcePathStyle: z.boolean().exactOptional(),
  })
  .meta({ ref: 'S3Info' })

export type S3Info = z.infer<typeof S3InfoSchema>

export const StreamKeySchema = z
  .object({ key: z.string().exactOptional(), comment: z.string().exactOptional() })
  .meta({ ref: 'StreamKey' })

export type StreamKey = z.infer<typeof StreamKeySchema>

export const TimestampedValueSchema = z
  .object({
    time: z.iso.datetime({ offset: true }).exactOptional(),
    value: z.number().exactOptional(),
  })
  .meta({ ref: 'TimestampedValue' })

export type TimestampedValue = z.infer<typeof TimestampedValueSchema>

export const GeoDetailsSchema = z
  .object({
    countryCode: z.string().exactOptional(),
    regionName: z.string().exactOptional(),
    timeZone: z.string().exactOptional(),
  })
  .meta({ ref: 'GeoDetails' })

export type GeoDetails = z.infer<typeof GeoDetailsSchema>

export const ViewerSchema = z
  .object({
    firstSeen: z.iso.datetime({ offset: true }).exactOptional(),
    geo: z.union([GeoDetailsSchema, z.null()]).exactOptional(),
    userAgent: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    clientID: z.string().exactOptional(),
  })
  .meta({ ref: 'Viewer' })

export type Viewer = z.infer<typeof ViewerSchema>

export const PlaybackClientHealthSchema = z
  .strictObject({
    source: z
      .enum(['client', 'server'])
      .meta({
        description:
          'Whether the player is currently reporting its own playback, or the server is measuring it while serving segments. Individual values can still come from the other side, most often the segment download duration of a player that reports everything except how long its downloads took.',
      }),
    lastUpdate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the most recent measurement of any value for this client arrived.',
      }),
    playerState: z
      .enum(['p', 'a', 'w', 'k', 'e'])
      .meta({
        description:
          'Latest player state from CMCD, where p is playing, a is paused, w is buffering, k is seeking, and e is ended.',
      })
      .exactOptional(),
    measurementStatus: z
      .literal('unmeasurable')
      .meta({
        description: 'Explains why the server could not produce a trustworthy segment measurement.',
      })
      .exactOptional(),
    bandwidthKbps: z
      .number()
      .nullable()
      .meta({
        description:
          "How fast video is reaching the client, either the player's own throughput estimate or the rate at which the server served its most recent segment. Server-side measurement may be unavailable when the server cannot see a trustworthy transfer, so clients report null unless the player measures itself.",
      })
      .exactOptional(),
    latencySeconds: z
      .number()
      .nullable()
      .meta({
        description:
          'How far behind the live edge the client is playing. Only players that report it provide this, currently those supporting CMCD and those using the deprecated playback metrics endpoint.',
      })
      .exactOptional(),
    downloadSeconds: z
      .number()
      .nullable()
      .meta({ description: "How long the client's most recent video segment took to transfer." })
      .exactOptional(),
    bitrateKbps: z
      .number()
      .nullable()
      .meta({
        description:
          'Encoded bitrate of the quality variant the client is playing, as advertised in the stream playlist. That figure includes audio, so it is near but not equal to the configured video bitrate of the matching output variant. Only players that report it provide this.',
      })
      .exactOptional(),
    errorCount: z
      .number()
      .nullable()
      .meta({
        description:
          "Errors, including buffering, since this client started playing. Null for a client the server can only observe, which reveals nothing about the player's errors.",
      })
      .exactOptional(),
    qualityVariantChanges: z
      .number()
      .nullable()
      .meta({
        description:
          'Quality variant switches since this client started playing. Null when the client reveals nothing about the quality it is playing.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The most recent playback measurements for one client. A measurement is null when it is\nunknown for this client rather than measured as zero, because not every player reports every\nvalue, server-side observation cannot measure latency at all, and a value the player has\nstopped reporting expires rather than standing in for the current one.',
  })
  .meta({ ref: 'PlaybackClientHealth' })

export type PlaybackClientHealth = z.infer<typeof PlaybackClientHealthSchema>

export const PlaybackClientSchema = z
  .strictObject({
    clientID: z
      .string()
      .meta({
        description:
          'Playback identity of the client. The player-supplied CMCD session ID when it provides one, otherwise the same request-derived identity used for viewers.',
      }),
    viewerID: z
      .string()
      .meta({
        description:
          'Request-derived identity of the viewer this client belongs to. Clients sharing an address and user agent share a viewer identity.',
      }),
    firstSeen: z.iso.datetime({ offset: true }).exactOptional(),
    geo: z.union([GeoDetailsSchema, z.null()]).exactOptional(),
    userAgent: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    playback: z
      .union([PlaybackClientHealthSchema, z.null()])
      .meta({
        description:
          'Null when no playback measurements exist for this client. A non-null playback object with measurementStatus explains why server-side measurements are unavailable.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single client currently playing back video, with its most recent playback health.',
  })
  .meta({ ref: 'PlaybackClient' })

export type PlaybackClient = z.infer<typeof PlaybackClientSchema>

export const CollectedMetricsSchema = z
  .object({
    disk: z.array(TimestampedValueSchema).exactOptional(),
    memory: z.array(TimestampedValueSchema).exactOptional(),
    cpu: z.array(TimestampedValueSchema).exactOptional(),
  })
  .meta({ ref: 'CollectedMetrics' })

export type CollectedMetrics = z.infer<typeof CollectedMetricsSchema>

export const ChatClientSchema = z
  .object({
    connectedAt: z.iso.datetime({ offset: true }).exactOptional(),
    user: UserSchema.exactOptional(),
    geo: z.union([GeoDetailsSchema, z.null()]).exactOptional(),
    userAgent: z.string().exactOptional(),
    messageCount: z.int().exactOptional(),
  })
  .meta({ ref: 'ChatClient' })

export type ChatClient = z.infer<typeof ChatClientSchema>

export const ChatClientsSchema = z.array(ChatClientSchema).meta({ ref: 'ChatClients' })

export type ChatClients = z.infer<typeof ChatClientsSchema>

export const IPAddressSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    ipAddress: z.string().exactOptional(),
    notes: z.string().exactOptional(),
  })
  .meta({ ref: 'IPAddress' })

export type IPAddress = z.infer<typeof IPAddressSchema>

export const WebhookEventTypeSchema = z
  .enum([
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
  .meta({ ref: 'WebhookEventType' })

export type WebhookEventType = z.infer<typeof WebhookEventTypeSchema>

export const WebhookSchema = z
  .object({
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    lastUsed: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    url: z.string().exactOptional(),
    events: z.array(WebhookEventTypeSchema).exactOptional(),
    id: z.int().exactOptional(),
  })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const ExternalAPIUserSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    lastUsedAt: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.string().exactOptional(),
    accessToken: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    type: z.string().exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    displayColor: z.int().exactOptional(),
    isBot: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ExternalAPIUser' })

export type ExternalAPIUser = z.infer<typeof ExternalAPIUserSchema>

export const MessageVisibilityUpdateSchema = z
  .object({ idArray: z.array(z.string()).exactOptional(), visible: z.boolean().exactOptional() })
  .meta({ ref: 'MessageVisibilityUpdate' })

export type MessageVisibilityUpdate = z.infer<typeof MessageVisibilityUpdateSchema>

export const ModerationConnectedClientSchema = z
  .object({
    connectedAt: z.iso.datetime({ offset: true }).exactOptional(),
    userAgent: z.string().exactOptional(),
    geo: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    messageCount: z.int().exactOptional(),
  })
  .meta({ ref: 'ModerationConnectedClient' })

export type ModerationConnectedClient = z.infer<typeof ModerationConnectedClientSchema>

export const ModerationUserDetailsSchema = z
  .object({
    user: UserWithDisabledReasonSchema.exactOptional(),
    connectedClients: z.array(ModerationConnectedClientSchema).exactOptional(),
    messages: z.array(UserMessageSchema).exactOptional(),
  })
  .meta({ ref: 'ModerationUserDetails' })

export type ModerationUserDetails = z.infer<typeof ModerationUserDetailsSchema>

export const FederatedActivitySchema = z
  .object({
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    iri: z.string().exactOptional(),
    actorIRI: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'FederatedActivity' })

export type FederatedActivity = z.infer<typeof FederatedActivitySchema>

export const PaginatedFederatedActivitySchema = z
  .object({ total: z.int().exactOptional(), results: FederatedActivitySchema.exactOptional() })
  .meta({ ref: 'PaginatedFederatedActivity' })

export type PaginatedFederatedActivity = z.infer<typeof PaginatedFederatedActivitySchema>

export const AdminStatusSchema = z
  .object({
    broadcaster: BroadcasterSchema.exactOptional(),
    currentBroadcast: CurrentBroadcastSchema.exactOptional(),
    health: z.union([StreamHealthOverviewSchema, z.null()]).exactOptional(),
    streamTitle: z.string().exactOptional(),
    versionNumber: z.string().exactOptional(),
    viewerCount: z.int().exactOptional(),
    overallPeakViewerCount: z.int().exactOptional(),
    sessionPeakViewerCount: z.int().exactOptional(),
    online: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AdminStatus' })

export type AdminStatus = z.infer<typeof AdminStatusSchema>

export const AdminWebConfigSchema = z
  .object({
    appearanceVariables: z.record(z.string(), z.string()).exactOptional(),
    version: z.string().exactOptional(),
    welcomeMessage: z.string().exactOptional(),
    offlineMessage: z.string().exactOptional(),
    logo: z.string().exactOptional(),
    name: z.string().exactOptional(),
    extraPageContent: z.string().exactOptional(),
    streamTitle: z.string().exactOptional(),
    customStyles: z.string().exactOptional(),
    customJavascript: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    socialHandles: z.array(SocialHandleSchema).exactOptional(),
    nsfw: z.boolean().exactOptional(),
    autoplay: AutoplayModeSchema.exactOptional(),
  })
  .meta({ ref: 'AdminWebConfig' })

export type AdminWebConfig = z.infer<typeof AdminWebConfigSchema>

export const AdminNotificationsConfigSchema = z
  .object({
    browser: BrowserNotificationConfigurationSchema.exactOptional(),
    discord: DiscordNotificationConfigurationSchema.exactOptional(),
  })
  .meta({ ref: 'AdminNotificationsConfig' })

export type AdminNotificationsConfig = z.infer<typeof AdminNotificationsConfigSchema>

export const AdminYPInfoSchema = z
  .object({ instanceUrl: z.string().exactOptional(), enabled: z.boolean().exactOptional() })
  .meta({ ref: 'AdminYPInfo' })

export type AdminYPInfo = z.infer<typeof AdminYPInfoSchema>

export const AdminFederationConfigSchema = z
  .object({
    username: z.string().exactOptional(),
    goLiveMessage: z.string().exactOptional(),
    blockedDomains: z.array(z.string()).exactOptional(),
    enabled: z.boolean().exactOptional(),
    isPrivate: z.boolean().exactOptional(),
    showEngagement: z.boolean().exactOptional(),
    enableQuotes: z.boolean().exactOptional(),
    hideFollowersTab: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AdminFederationConfig' })

export type AdminFederationConfig = z.infer<typeof AdminFederationConfigSchema>

export const AdminVideoSettingsSchema = z
  .object({
    videoQualityVariants: z.array(StreamOutputVariantSchema).exactOptional(),
    latencyLevel: z.int().exactOptional(),
  })
  .meta({ ref: 'AdminVideoSettings' })

export type AdminVideoSettings = z.infer<typeof AdminVideoSettingsSchema>

export const AdminServerConfigSchema = z
  .object({
    instanceDetails: AdminWebConfigSchema.exactOptional(),
    notifications: AdminNotificationsConfigSchema.exactOptional(),
    yp: AdminYPInfoSchema.exactOptional(),
    ffmpegPath: z.string().exactOptional(),
    adminPassword: z.string().exactOptional(),
    socketHostOverride: z.string().exactOptional(),
    webServerIP: z.string().exactOptional(),
    videoCodec: z.string().exactOptional(),
    videoServingEndpoint: z.string().exactOptional(),
    s3: S3InfoSchema.exactOptional(),
    federation: AdminFederationConfigSchema.exactOptional(),
    supportedCodecs: z.array(z.string()).exactOptional(),
    externalActions: z.array(ExternalActionSchema).exactOptional(),
    forbiddenUsernames: z.array(z.string()).exactOptional(),
    suggestedUsernames: z.array(z.string()).exactOptional(),
    streamKeys: z.array(StreamKeySchema).exactOptional(),
    videoSettings: AdminVideoSettingsSchema.exactOptional(),
    rtmpServerPort: z.int().exactOptional(),
    rtmpServerAddress: z.string().exactOptional(),
    webServerPort: z.int().exactOptional(),
    chatDisabled: z.boolean().exactOptional(),
    chatJoinMessagesEnabled: z.boolean().exactOptional(),
    chatEstablishedUserMode: z.boolean().exactOptional(),
    disableSearchIndexing: z.boolean().exactOptional(),
    streamKeyOverridden: z.boolean().exactOptional(),
    hideViewerCount: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AdminServerConfig' })

export type AdminServerConfig = z.infer<typeof AdminServerConfigSchema>

export const AdminLogSchema = z
  .object({
    time: z.iso.datetime({ offset: true }).exactOptional(),
    message: z.string().exactOptional(),
    level: z.string().exactOptional(),
  })
  .meta({ ref: 'AdminLog' })

export type AdminLog = z.infer<typeof AdminLogSchema>

export const AdminConfigValueSchema = z
  .object({
    value: z.xor([z.string(), z.boolean(), z.array(z.string()), z.number()]).exactOptional(),
  })
  .meta({ ref: 'AdminConfigValue' })

export type AdminConfigValue = z.infer<typeof AdminConfigValueSchema>

export const IndieAuthProfileSchema = z
  .object({
    name: z.string().exactOptional(),
    url: z.string().exactOptional(),
    photo: z.string().exactOptional(),
  })
  .meta({ ref: 'IndieAuthProfile' })

export type IndieAuthProfile = z.infer<typeof IndieAuthProfileSchema>

export const IndieAuthResponseSchema = z
  .object({
    me: z.string().exactOptional(),
    profile: IndieAuthProfileSchema.exactOptional(),
    error: z.string().exactOptional(),
    errorDescription: z.string().exactOptional(),
  })
  .meta({ ref: 'IndieAuthResponse' })

export type IndieAuthResponse = z.infer<typeof IndieAuthResponseSchema>

export const IndieAuthServerProfileSchema = z
  .object({
    name: z.string().exactOptional(),
    url: z.string().exactOptional(),
    photo: z.string().exactOptional(),
  })
  .meta({ ref: 'IndieAuthServerProfile' })

export type IndieAuthServerProfile = z.infer<typeof IndieAuthServerProfileSchema>

export const IndieAuthServerProfileResponseSchema = z
  .object({
    me: z.string().exactOptional(),
    profile: IndieAuthServerProfileSchema.exactOptional(),
    error: z.string().exactOptional(),
    errorDescription: z.string().exactOptional(),
  })
  .meta({ ref: 'IndieAuthServerProfileResponse' })

export type IndieAuthServerProfileResponse = z.infer<typeof IndieAuthServerProfileResponseSchema>

export const OffsetParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ description: 'The number of items to skip before starting to collect the result set' }),
)
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ description: 'The numbers of items to return' }),
)
export const AccessTokenParamsSchema = resolver(z.string())
export const IndieAuthClientIdParamsSchema = resolver(z.string())
export const IndieAuthRedirectURIParamsSchema = resolver(z.string())
export const IndieAuthCodeChallengeParamsSchema = resolver(z.string())
export const IndieAuthStateParamsSchema = resolver(z.string())
export const IndieAuthMeParamsSchema = resolver(z.string())

export const AccessControlAllowOriginHeaderSchema = resolver(z.string())
export const AccessControlAllowCredentialsHeaderSchema = resolver(z.string())
export const AccessControlAllowHeadersHeaderSchema = resolver(z.string())
export const WWWAuthenticateHeaderSchema = resolver(z.string())
export const XContentTypeOptionsHeaderSchema = resolver(z.string())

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
        z.object({
          code: z.string().exactOptional(),
          redirect_uri: z.string().exactOptional(),
          client_id: z.string().exactOptional(),
          codeVerifier: z.string().exactOptional(),
        }),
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
  content: { 'text/plain': { schema: resolver(z.string()) } },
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
  content: { 'text/plain': { schema: resolver(z.string()) } },
}
