import { t } from 'elysia'

export const ErrorSchema = t.Object(
  { error: t.Optional(t.String()) },
  { description: 'Structure for an error response' },
)

export const BaseAPIResponseSchema = t.Object(
  { message: t.Optional(t.String()), success: t.Optional(t.Boolean()) },
  { description: 'Simple API response' },
)

export const StatusSchema = t.Object(
  {
    serverTime: t.Optional(t.String()),
    lastConnectTime: t.Optional(t.Union([t.String(), t.Null()])),
    lastDisconnectTime: t.Optional(t.Union([t.String(), t.Null()])),
    versionNumber: t.Optional(t.String()),
    viewerCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    online: t.Optional(t.Boolean()),
    streamTitle: t.Optional(t.String()),
  },
  { description: 'Response for status' },
)

export const EmojiSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the emoji' })),
    url: t.Optional(t.String({ description: 'URL for the emoji image' })),
  },
  { description: 'Name and url for an emoji' },
)

export const EmojisSchema = t.Array(EmojiSchema)

export const AnonymousUserSchema = t.Object({
  id: t.Optional(t.String()),
  accessToken: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
})

export const UserSchema = t.Object({
  createdAt: t.Optional(t.String()),
  disabledAt: t.Optional(t.String()),
  nameChangedAt: t.Optional(t.String()),
  id: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  previousNames: t.Optional(t.Array(t.String())),
  scopes: t.Optional(t.Array(t.String())),
  authProviders: t.Optional(
    t.Array(t.String(), {
      description:
        'Friendly names of the external auth methods this user signed in with (e.g. IndieAuth, Fediverse, or a plugin slug). Absent for anonymous users.',
    }),
  ),
  displayColor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  isBot: t.Optional(t.Boolean()),
  authenticated: t.Optional(t.Boolean()),
})

export const UserWithDisabledReasonSchema = t.Intersect([
  UserSchema,
  t.Object({
    disabledReason: t.Optional(
      t.String({ description: 'Reason provided when the user was disabled.' }),
    ),
  }),
])

export const UsersSchema = t.Array(UserWithDisabledReasonSchema)

export const PaginatedUsersSchema = t.Object({
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  results: t.Optional(UsersSchema),
})

export const FollowerSchema = t.Object({
  link: t.Optional(t.String({ description: 'The IRI of the remote actor.' })),
  name: t.Optional(t.String({ description: 'The display name of the follower.' })),
  username: t.Optional(t.String({ description: 'The account username of the remote actor.' })),
  image: t.Optional(t.String({ description: 'The avatar image of the follower.' })),
  timestamp: t.Optional(t.String({ description: 'When this follow request was created.' })),
  disabledAt: t.Optional(t.String({ description: 'When this follower was rejected or disabled.' })),
})

export const FollowersSchema = t.Array(FollowerSchema)

export const PaginatedFollowersSchema = t.Object({
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  results: t.Optional(FollowersSchema),
})

export const FederatedServerSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Unique identifier for the federated server',
      }),
    ),
    iri: t.Optional(t.String({ format: 'uri', description: 'IRI/URL of the federated server' })),
    name: t.Optional(t.String({ description: 'Display name of the federated server' })),
    logoUrl: t.Optional(t.String({ format: 'uri', description: "URL of the server's logo image" })),
    isOnline: t.Optional(
      t.Boolean({ description: 'Whether the server is currently online/streaming' }),
    ),
    streamTitle: t.Optional(t.String({ description: 'Title of the current stream (when online)' })),
    streamDescription: t.Optional(
      t.String({ description: 'Description of the current stream (when online)' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'Tags associated with the current stream' }),
    ),
    thumbnailUrl: t.Optional(
      t.String({ format: 'uri', description: 'URL of the current stream thumbnail' }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Human-friendly display name of the federated server' }),
    ),
    summary: t.Optional(t.String()),
    lastSeenOnline: t.Optional(t.Date({ description: 'Last time the server was seen online' })),
    lastStatusUpdate: t.Optional(t.Date({ description: 'Last time we received a status update' })),
    addedAt: t.Optional(t.Date({ description: 'When we started tracking this server' })),
    followedAt: t.Optional(t.Date({ description: 'When we started following this server' })),
    username: t.Optional(t.String()),
    acceptedAt: t.Optional(t.Date()),
    rejectedAt: t.Optional(t.Date()),
    pending: t.Optional(t.Boolean()),
    followStatus: t.Optional(t.String()),
    priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'A federated Owncast server that we follow' },
)

export const PublicFederatedServerSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    iri: t.Optional(t.String({ format: 'uri' })),
    name: t.Optional(t.String()),
    displayName: t.Optional(t.String()),
    summary: t.Optional(t.String()),
    logoUrl: t.Optional(t.String({ format: 'uri' })),
    isOnline: t.Optional(t.Boolean()),
    streamTitle: t.Optional(t.String()),
    streamDescription: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.String())),
    thumbnailUrl: t.Optional(t.String({ format: 'uri' })),
  },
  { description: 'A public featured Owncast server, ordered by canonical priority.' },
)

export const EventSchema = t.Object({
  timestamp: t.Optional(t.String()),
  type: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const UserEventSchema = t.Object({
  user: t.Optional(UserSchema),
  hiddenAt: t.Optional(t.String()),
  clientId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MessageEventSchema = t.Object({ body: t.Optional(t.String()) })

export const UserMessageSchema = t.Intersect([EventSchema, UserEventSchema, MessageEventSchema])

export const SystemMessageSchema = t.Intersect([EventSchema, MessageEventSchema])

export const ActionMessageSchema = t.Intersect([EventSchema, MessageEventSchema])

export const FederatedActionSchema = t.Intersect([
  EventSchema,
  MessageEventSchema,
  t.Object({
    image: t.Optional(t.String()),
    link: t.Optional(t.String()),
    title: t.Optional(t.String()),
  }),
])

export const ChatMessagesSchema = t.Array(
  t.Union([UserMessageSchema, SystemMessageSchema, ActionMessageSchema, FederatedActionSchema]),
)

export const SystemActionEventSchema = t.Intersect([EventSchema, MessageEventSchema])

export const SocialHandleSchema = t.Object({
  platform: t.Optional(t.String()),
  url: t.Optional(t.String()),
  icon: t.Optional(t.String()),
})

export const ExternalActionSchema = t.Object({
  url: t.Optional(t.String()),
  html: t.Optional(t.String()),
  title: t.Optional(t.String()),
  description: t.Optional(t.String()),
  icon: t.Optional(t.String()),
  color: t.Optional(t.String()),
  openExternally: t.Optional(t.Boolean()),
})

export const BrowserConfigSchema = t.Object({
  publicKey: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const NotificationConfigSchema = t.Object({ browser: t.Optional(BrowserConfigSchema) })

export const FederationConfigSchema = t.Object({
  account: t.Optional(t.String()),
  followerCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  enabled: t.Optional(t.Boolean()),
  hideFollowersTab: t.Optional(t.Boolean()),
})

export const AutoplayModeSchema = t.UnionEnum(['off', 'always', 'sound-only'], {
  description: 'Viewer autoplay behavior.',
  default: undefined,
})

export const AuthenticationConfigSchema = t.Object({ indieAuthEnabled: t.Optional(t.Boolean()) })

export const WebConfigSchema = t.Object({
  appearanceVariables: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.String()),
  customStyles: t.Optional(t.String()),
  streamTitle: t.Optional(t.String()),
  offlineMessage: t.Optional(t.String()),
  logo: t.Optional(t.String()),
  version: t.Optional(t.String()),
  socketHostOverride: t.Optional(t.String()),
  extraPageContent: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  socialHandles: t.Optional(t.Array(SocialHandleSchema)),
  externalActions: t.Optional(t.Array(ExternalActionSchema)),
  notifications: t.Optional(NotificationConfigSchema),
  federation: t.Optional(FederationConfigSchema),
  maxSocketPayloadSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hideViewerCount: t.Optional(t.Boolean()),
  chatDisabled: t.Optional(t.Boolean()),
  chatRequireAuthentication: t.Optional(
    t.Boolean({ description: 'Whether users must authenticate before sending chat messages' }),
  ),
  nsfw: t.Optional(t.Boolean()),
  autoplay: t.Optional(AutoplayModeSchema),
  authentication: t.Optional(AuthenticationConfigSchema),
})

export const YPDetailsSchema = t.Object({
  lastConnectTime: t.Optional(t.String()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  streamTitle: t.Optional(t.String()),
  logo: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  social: t.Optional(t.Array(SocialHandleSchema)),
  viewerCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  overallMaxViewerCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sessionMaxViewerCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  nsfw: t.Optional(t.Boolean()),
  online: t.Optional(t.Boolean()),
})

export const VideoVariantSchema = t.Object({
  index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const CmcdReportSchema = t.Object(
  {
    v: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'CMCD version of the report' }),
    ),
    sid: t.Optional(t.String({ description: 'Session ID identifying the player session' })),
    e: t.Optional(t.String({ description: 'Event type that triggered the report (event mode)' })),
    ts: t.Optional(t.Number({ description: 'Timestamp of the report in epoch milliseconds' })),
    sta: t.Optional(t.String({ description: 'Player state token' })),
    mtp: t.Optional(t.Number({ description: 'Measured throughput in kbps' })),
    ltc: t.Optional(t.Number({ description: 'Live latency in milliseconds' })),
    bs: t.Optional(t.Boolean({ description: 'Buffer starvation occurred' })),
    ec: t.Optional(t.String({ description: 'Error code accompanying an error event' })),
    ttlb: t.Optional(
      t.Number({ description: 'Time to last byte in milliseconds (response mode)' }),
    ),
    sn: t.Optional(t.Number({ description: 'Report sequence number' })),
  },
  {
    description:
      'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
  },
)

export const CmcdReportBodySchema = t.Union([CmcdReportSchema, t.Array(CmcdReportSchema)])

export const PlaybackMetricsSchema = t.Object({
  bandwidth: t.Optional(
    t.Number({ format: 'double', description: "The player's measured throughput in kbps." }),
  ),
  latency: t.Optional(
    t.Number({
      format: 'double',
      description: 'How far behind the live edge the player is, in seconds.',
    }),
  ),
  errors: t.Number({
    format: 'double',
    description:
      'Errors since the previous report, not a running total. Reports accumulate, so a client sending a cumulative count inflates the recorded figure.',
  }),
  downloadDuration: t.Optional(
    t.Number({
      format: 'double',
      description: "How long the player's most recent segment took to download, in seconds.",
    }),
  ),
  qualityVariantChanges: t.Number({
    format: 'double',
    description: 'Quality variant switches since the previous report, not a running total.',
  }),
})

export const InboundStreamDetailsSchema = t.Object({
  videoCodec: t.Optional(t.String()),
  audioCodec: t.Optional(t.String()),
  encoder: t.Optional(t.String()),
  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  videoBitrate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  audioBitrate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  framerate: t.Optional(t.Number({ format: 'float' })),
})

export const BroadcasterSchema = t.Object({
  time: t.Optional(t.Date()),
  remoteAddr: t.Optional(t.String()),
  streamDetails: t.Optional(InboundStreamDetailsSchema),
})

export const StreamOutputVariantSchema = t.Object({
  name: t.Optional(t.String()),
  videoPassthrough: t.Optional(t.Boolean()),
  audioPassthrough: t.Optional(t.Boolean()),
  videoBitrate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  audioBitrate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  scaledWidth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  scaledHeight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  framerate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cpuUsageLevel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const LatencyLevelSchema = t.Object({
  level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CurrentBroadcastSchema = t.Object({
  outputSettings: t.Optional(t.Array(StreamOutputVariantSchema)),
  latencyLevel: t.Optional(LatencyLevelSchema),
})

export const StreamHealthOverviewSchema = t.Object({
  message: t.Optional(t.String()),
  healthPercentage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  representation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  healthy: t.Optional(t.Boolean()),
})

export const BrowserNotificationConfigurationSchema = t.Object({
  goLiveMessage: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const DiscordNotificationConfigurationSchema = t.Object({
  webhook: t.Optional(t.String()),
  goLiveMessage: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const S3InfoSchema = t.Object({
  endpoint: t.Optional(t.String()),
  accessKey: t.Optional(t.String()),
  secret: t.Optional(t.String()),
  bucket: t.Optional(t.String()),
  region: t.Optional(t.String()),
  acl: t.Optional(t.String()),
  pathPrefix: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  forcePathStyle: t.Optional(t.Boolean()),
})

export const StreamKeySchema = t.Object({
  key: t.Optional(t.String()),
  comment: t.Optional(t.String()),
})

export const TimestampedValueSchema = t.Object({
  time: t.Optional(t.Date()),
  value: t.Optional(t.Number({ format: 'double' })),
})

export const GeoDetailsSchema = t.Object({
  countryCode: t.Optional(t.String()),
  regionName: t.Optional(t.String()),
  timeZone: t.Optional(t.String()),
})

export const ViewerSchema = t.Object({
  firstSeen: t.Optional(t.Date()),
  geo: t.Optional(t.Union([GeoDetailsSchema, t.Null()])),
  userAgent: t.Optional(t.String()),
  ipAddress: t.Optional(t.String()),
  clientID: t.Optional(t.String()),
})

export const PlaybackClientHealthSchema = t.Object(
  {
    source: t.UnionEnum(['client', 'server'], {
      description:
        'Whether the player is currently reporting its own playback, or the server is measuring it while serving segments. Individual values can still come from the other side, most often the segment download duration of a player that reports everything except how long its downloads took.',
      default: undefined,
    }),
    lastUpdate: t.Date({
      description: 'When the most recent measurement of any value for this client arrived.',
    }),
    playerState: t.Optional(
      t.UnionEnum(['p', 'a', 'w', 'k', 'e'], {
        description:
          'Latest player state from CMCD, where p is playing, a is paused, w is buffering, k is seeking, and e is ended.',
        default: undefined,
      }),
    ),
    measurementStatus: t.Optional(
      t.Literal('unmeasurable', {
        description: 'Explains why the server could not produce a trustworthy segment measurement.',
      }),
    ),
    bandwidthKbps: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            "How fast video is reaching the client, either the player's own throughput estimate or the rate at which the server served its most recent segment. Server-side measurement may be unavailable when the server cannot see a trustworthy transfer, so clients report null unless the player measures itself.",
        }),
        t.Null(),
      ]),
    ),
    latencySeconds: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'How far behind the live edge the client is playing. Only players that report it provide this, currently those supporting CMCD and those using the deprecated playback metrics endpoint.',
        }),
        t.Null(),
      ]),
    ),
    downloadSeconds: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: "How long the client's most recent video segment took to transfer.",
        }),
        t.Null(),
      ]),
    ),
    bitrateKbps: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Encoded bitrate of the quality variant the client is playing, as advertised in the stream playlist. That figure includes audio, so it is near but not equal to the configured video bitrate of the matching output variant. Only players that report it provide this.',
        }),
        t.Null(),
      ]),
    ),
    errorCount: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            "Errors, including buffering, since this client started playing. Null for a client the server can only observe, which reveals nothing about the player's errors.",
        }),
        t.Null(),
      ]),
    ),
    qualityVariantChanges: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Quality variant switches since this client started playing. Null when the client reveals nothing about the quality it is playing.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The most recent playback measurements for one client. A measurement is null when it is\nunknown for this client rather than measured as zero, because not every player reports every\nvalue, server-side observation cannot measure latency at all, and a value the player has\nstopped reporting expires rather than standing in for the current one.',
  },
)

export const PlaybackClientSchema = t.Object(
  {
    clientID: t.String({
      description:
        'Playback identity of the client. The player-supplied CMCD session ID when it provides one, otherwise the same request-derived identity used for viewers.',
    }),
    viewerID: t.String({
      description:
        'Request-derived identity of the viewer this client belongs to. Clients sharing an address and user agent share a viewer identity.',
    }),
    firstSeen: t.Optional(t.Date()),
    geo: t.Optional(t.Union([GeoDetailsSchema, t.Null()])),
    userAgent: t.Optional(t.String()),
    ipAddress: t.Optional(t.String()),
    playback: t.Optional(
      t.Union([PlaybackClientHealthSchema, t.Null()], {
        description:
          'Null when no playback measurements exist for this client. A non-null playback object with measurementStatus explains why server-side measurements are unavailable.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A single client currently playing back video, with its most recent playback health.',
  },
)

export const CollectedMetricsSchema = t.Object({
  disk: t.Optional(t.Array(TimestampedValueSchema)),
  memory: t.Optional(t.Array(TimestampedValueSchema)),
  cpu: t.Optional(t.Array(TimestampedValueSchema)),
})

export const ChatClientSchema = t.Object({
  connectedAt: t.Optional(t.Date()),
  user: t.Optional(UserSchema),
  geo: t.Optional(t.Union([GeoDetailsSchema, t.Null()])),
  userAgent: t.Optional(t.String()),
  messageCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ChatClientsSchema = t.Array(ChatClientSchema)

export const IPAddressSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  ipAddress: t.Optional(t.String()),
  notes: t.Optional(t.String()),
})

export const WebhookEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const WebhookSchema = t.Object({
  timestamp: t.Optional(t.Date()),
  lastUsed: t.Optional(t.Union([t.Date(), t.Null()])),
  url: t.Optional(t.String()),
  events: t.Optional(t.Array(WebhookEventTypeSchema)),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ExternalAPIUserSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  lastUsedAt: t.Optional(t.Date()),
  id: t.Optional(t.String()),
  accessToken: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  type: t.Optional(t.String()),
  scopes: t.Optional(t.Array(t.String())),
  displayColor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  isBot: t.Optional(t.Boolean()),
})

export const MessageVisibilityUpdateSchema = t.Object({
  idArray: t.Optional(t.Array(t.String())),
  visible: t.Optional(t.Boolean()),
})

export const ModerationConnectedClientSchema = t.Object({
  connectedAt: t.Optional(t.Date()),
  userAgent: t.Optional(t.String()),
  geo: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  messageCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModerationUserDetailsSchema = t.Object({
  user: t.Optional(UserWithDisabledReasonSchema),
  connectedClients: t.Optional(t.Array(ModerationConnectedClientSchema)),
  messages: t.Optional(t.Array(UserMessageSchema)),
})

export const FederatedActivitySchema = t.Object({
  timestamp: t.Optional(t.Date()),
  iri: t.Optional(t.String()),
  actorIRI: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const PaginatedFederatedActivitySchema = t.Object({
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  results: t.Optional(FederatedActivitySchema),
})

export const AdminStatusSchema = t.Object({
  broadcaster: t.Optional(BroadcasterSchema),
  currentBroadcast: t.Optional(CurrentBroadcastSchema),
  health: t.Optional(t.Union([StreamHealthOverviewSchema, t.Null()])),
  streamTitle: t.Optional(t.String()),
  versionNumber: t.Optional(t.String()),
  viewerCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  overallPeakViewerCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sessionPeakViewerCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  online: t.Optional(t.Boolean()),
})

export const AdminWebConfigSchema = t.Object({
  appearanceVariables: t.Optional(t.Record(t.String(), t.String())),
  version: t.Optional(t.String()),
  welcomeMessage: t.Optional(t.String()),
  offlineMessage: t.Optional(t.String()),
  logo: t.Optional(t.String()),
  name: t.Optional(t.String()),
  extraPageContent: t.Optional(t.String()),
  streamTitle: t.Optional(t.String()),
  customStyles: t.Optional(t.String()),
  customJavascript: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  socialHandles: t.Optional(t.Array(SocialHandleSchema)),
  nsfw: t.Optional(t.Boolean()),
  autoplay: t.Optional(AutoplayModeSchema),
})

export const AdminNotificationsConfigSchema = t.Object({
  browser: t.Optional(BrowserNotificationConfigurationSchema),
  discord: t.Optional(DiscordNotificationConfigurationSchema),
})

export const AdminYPInfoSchema = t.Object({
  instanceUrl: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const AdminFederationConfigSchema = t.Object({
  username: t.Optional(t.String()),
  goLiveMessage: t.Optional(t.String()),
  blockedDomains: t.Optional(t.Array(t.String())),
  enabled: t.Optional(t.Boolean()),
  isPrivate: t.Optional(t.Boolean()),
  showEngagement: t.Optional(t.Boolean()),
  enableQuotes: t.Optional(t.Boolean()),
  hideFollowersTab: t.Optional(t.Boolean()),
})

export const AdminVideoSettingsSchema = t.Object({
  videoQualityVariants: t.Optional(t.Array(StreamOutputVariantSchema)),
  latencyLevel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AdminServerConfigSchema = t.Object({
  instanceDetails: t.Optional(AdminWebConfigSchema),
  notifications: t.Optional(AdminNotificationsConfigSchema),
  yp: t.Optional(AdminYPInfoSchema),
  ffmpegPath: t.Optional(t.String()),
  adminPassword: t.Optional(t.String()),
  socketHostOverride: t.Optional(t.String()),
  webServerIP: t.Optional(t.String()),
  videoCodec: t.Optional(t.String()),
  videoServingEndpoint: t.Optional(t.String()),
  s3: t.Optional(S3InfoSchema),
  federation: t.Optional(AdminFederationConfigSchema),
  supportedCodecs: t.Optional(t.Array(t.String())),
  externalActions: t.Optional(t.Array(ExternalActionSchema)),
  forbiddenUsernames: t.Optional(t.Array(t.String())),
  suggestedUsernames: t.Optional(t.Array(t.String())),
  streamKeys: t.Optional(t.Array(StreamKeySchema)),
  videoSettings: t.Optional(AdminVideoSettingsSchema),
  rtmpServerPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rtmpServerAddress: t.Optional(t.String()),
  webServerPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  chatDisabled: t.Optional(t.Boolean()),
  chatJoinMessagesEnabled: t.Optional(t.Boolean()),
  chatEstablishedUserMode: t.Optional(t.Boolean()),
  disableSearchIndexing: t.Optional(t.Boolean()),
  streamKeyOverridden: t.Optional(t.Boolean()),
  hideViewerCount: t.Optional(t.Boolean()),
})

export const AdminLogSchema = t.Object({
  time: t.Optional(t.Date()),
  message: t.Optional(t.String()),
  level: t.Optional(t.String()),
})

export const AdminConfigValueSchema = t.Object({
  value: t.Optional(t.Union([t.String(), t.Boolean(), t.Array(t.String()), t.Number()])),
})

export const IndieAuthProfileSchema = t.Object({
  name: t.Optional(t.String()),
  url: t.Optional(t.String()),
  photo: t.Optional(t.String()),
})

export const IndieAuthResponseSchema = t.Object({
  me: t.Optional(t.String()),
  profile: t.Optional(IndieAuthProfileSchema),
  error: t.Optional(t.String()),
  errorDescription: t.Optional(t.String()),
})

export const IndieAuthServerProfileSchema = t.Object({
  name: t.Optional(t.String()),
  url: t.Optional(t.String()),
  photo: t.Optional(t.String()),
})

export const IndieAuthServerProfileResponseSchema = t.Object({
  me: t.Optional(t.String()),
  profile: t.Optional(IndieAuthServerProfileSchema),
  error: t.Optional(t.String()),
  errorDescription: t.Optional(t.String()),
})
