import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type({ 'error?': 'string' })
  .describe('Structure for an error response')
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const BaseAPIResponseSchema = type({ 'message?': 'string', 'success?': 'boolean' })
  .describe('Simple API response')
  .configure({ ref: 'BaseAPIResponse' })

export type BaseAPIResponse = typeof BaseAPIResponseSchema.infer

export const StatusSchema = type({
  'serverTime?': 'string',
  'lastConnectTime?': 'string | null',
  'lastDisconnectTime?': 'string | null',
  'versionNumber?': 'string',
  'viewerCount?': 'number.integer',
  'online?': 'boolean',
  'streamTitle?': 'string',
})
  .describe('Response for status')
  .configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const EmojiSchema = type({
  'name?': type('string').describe('The name of the emoji'),
  'url?': type('string').describe('URL for the emoji image'),
})
  .describe('Name and url for an emoji')
  .configure({ ref: 'Emoji' })

export type Emoji = typeof EmojiSchema.infer

export const EmojisSchema = type(EmojiSchema).array().configure({ ref: 'Emojis' })

export type Emojis = typeof EmojisSchema.infer

export const AnonymousUserSchema = type({
  'id?': 'string',
  'accessToken?': 'string',
  'displayName?': 'string',
}).configure({ ref: 'AnonymousUser' })

export type AnonymousUser = typeof AnonymousUserSchema.infer

export const UserSchema = type({
  'createdAt?': 'string',
  'disabledAt?': 'string',
  'nameChangedAt?': 'string',
  'id?': 'string',
  'displayName?': 'string',
  'previousNames?': 'string[]',
  'scopes?': 'string[]',
  'authProviders?': type('string[]').describe(
    'Friendly names of the external auth methods this user signed in with (e.g. IndieAuth, Fediverse, or a plugin slug). Absent for anonymous users.',
  ),
  'displayColor?': 'number.integer',
  'isBot?': 'boolean',
  'authenticated?': 'boolean',
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserWithDisabledReasonSchema = type(UserSchema)
  .and(
    type({
      'disabledReason?': type('string').describe('Reason provided when the user was disabled.'),
    }),
  )
  .configure({ ref: 'UserWithDisabledReason' })

export type UserWithDisabledReason = typeof UserWithDisabledReasonSchema.infer

export const UsersSchema = type(UserWithDisabledReasonSchema).array().configure({ ref: 'Users' })

export type Users = typeof UsersSchema.infer

export const PaginatedUsersSchema = type({
  'total?': 'number.integer',
  'results?': UsersSchema,
}).configure({ ref: 'PaginatedUsers' })

export type PaginatedUsers = typeof PaginatedUsersSchema.infer

export const FollowerSchema = type({
  'link?': type('string').describe('The IRI of the remote actor.'),
  'name?': type('string').describe('The display name of the follower.'),
  'username?': type('string').describe('The account username of the remote actor.'),
  'image?': type('string').describe('The avatar image of the follower.'),
  'timestamp?': type('string').describe('When this follow request was created.'),
  'disabledAt?': type('string').describe('When this follower was rejected or disabled.'),
}).configure({ ref: 'Follower' })

export type Follower = typeof FollowerSchema.infer

export const FollowersSchema = type(FollowerSchema).array().configure({ ref: 'Followers' })

export type Followers = typeof FollowersSchema.infer

export const PaginatedFollowersSchema = type({
  'total?': 'number.integer',
  'results?': FollowersSchema,
}).configure({ ref: 'PaginatedFollowers' })

export type PaginatedFollowers = typeof PaginatedFollowersSchema.infer

export const FederatedServerSchema = type({
  'id?': type('number.integer').describe('Unique identifier for the federated server'),
  'iri?': type('string.url').describe('IRI/URL of the federated server'),
  'name?': type('string').describe('Display name of the federated server'),
  'logoUrl?': type('string.url').describe("URL of the server's logo image"),
  'isOnline?': type('boolean').describe('Whether the server is currently online/streaming'),
  'streamTitle?': type('string').describe('Title of the current stream (when online)'),
  'streamDescription?': type('string').describe('Description of the current stream (when online)'),
  'tags?': type('string[]').describe('Tags associated with the current stream'),
  'thumbnailUrl?': type('string.url').describe('URL of the current stream thumbnail'),
  'displayName?': type('string').describe('Human-friendly display name of the federated server'),
  'summary?': 'string',
  'lastSeenOnline?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time the server was seen online'),
  'lastStatusUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time we received a status update'),
  'addedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When we started tracking this server'),
  'followedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When we started following this server'),
  'username?': 'string',
  'acceptedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rejectedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pending?': 'boolean',
  'followStatus?': 'string',
  'priority?': 'number.integer',
})
  .describe('A federated Owncast server that we follow')
  .configure({ ref: 'FederatedServer' })

export type FederatedServer = typeof FederatedServerSchema.infer

export const PublicFederatedServerSchema = type({
  'id?': 'number.integer',
  'iri?': 'string.url',
  'name?': 'string',
  'displayName?': 'string',
  'summary?': 'string',
  'logoUrl?': 'string.url',
  'isOnline?': 'boolean',
  'streamTitle?': 'string',
  'streamDescription?': 'string',
  'tags?': 'string[]',
  'thumbnailUrl?': 'string.url',
})
  .describe('A public featured Owncast server, ordered by canonical priority.')
  .configure({ ref: 'PublicFederatedServer' })

export type PublicFederatedServer = typeof PublicFederatedServerSchema.infer

export const EventSchema = type({
  'timestamp?': 'string',
  'type?': 'string',
  'id?': 'string',
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const UserEventSchema = type({
  'user?': UserSchema,
  'hiddenAt?': 'string',
  'clientId?': 'number.integer',
}).configure({ ref: 'UserEvent' })

export type UserEvent = typeof UserEventSchema.infer

export const MessageEventSchema = type({ 'body?': 'string' }).configure({ ref: 'MessageEvent' })

export type MessageEvent = typeof MessageEventSchema.infer

export const UserMessageSchema = type(type(EventSchema).and(UserEventSchema))
  .and(MessageEventSchema)
  .configure({ ref: 'UserMessage' })

export type UserMessage = typeof UserMessageSchema.infer

export const SystemMessageSchema = type(EventSchema)
  .and(MessageEventSchema)
  .configure({ ref: 'SystemMessage' })

export type SystemMessage = typeof SystemMessageSchema.infer

export const ActionMessageSchema = type(EventSchema)
  .and(MessageEventSchema)
  .configure({ ref: 'ActionMessage' })

export type ActionMessage = typeof ActionMessageSchema.infer

export const FederatedActionSchema = type(type(EventSchema).and(MessageEventSchema))
  .and(type({ 'image?': 'string', 'link?': 'string', 'title?': 'string' }))
  .configure({ ref: 'FederatedAction' })

export type FederatedAction = typeof FederatedActionSchema.infer

export const ChatMessagesSchema = type(
  type(type(type(UserMessageSchema).or(SystemMessageSchema)).or(ActionMessageSchema)).or(
    FederatedActionSchema,
  ),
)
  .array()
  .configure({ ref: 'ChatMessages' })

export type ChatMessages = typeof ChatMessagesSchema.infer

export const SystemActionEventSchema = type(EventSchema)
  .and(MessageEventSchema)
  .configure({ ref: 'SystemActionEvent' })

export type SystemActionEvent = typeof SystemActionEventSchema.infer

export const SocialHandleSchema = type({
  'platform?': 'string',
  'url?': 'string',
  'icon?': 'string',
}).configure({ ref: 'SocialHandle' })

export type SocialHandle = typeof SocialHandleSchema.infer

export const ExternalActionSchema = type({
  'url?': 'string',
  'html?': 'string',
  'title?': 'string',
  'description?': 'string',
  'icon?': 'string',
  'color?': 'string',
  'openExternally?': 'boolean',
}).configure({ ref: 'ExternalAction' })

export type ExternalAction = typeof ExternalActionSchema.infer

export const BrowserConfigSchema = type({
  'publicKey?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'BrowserConfig' })

export type BrowserConfig = typeof BrowserConfigSchema.infer

export const NotificationConfigSchema = type({ 'browser?': BrowserConfigSchema }).configure({
  ref: 'NotificationConfig',
})

export type NotificationConfig = typeof NotificationConfigSchema.infer

export const FederationConfigSchema = type({
  'account?': 'string',
  'followerCount?': 'number.integer',
  'enabled?': 'boolean',
  'hideFollowersTab?': 'boolean',
}).configure({ ref: 'FederationConfig' })

export type FederationConfig = typeof FederationConfigSchema.infer

export const AutoplayModeSchema = type("'off' | 'always' | 'sound-only'")
  .describe('Viewer autoplay behavior.')
  .configure({ ref: 'AutoplayMode' })

export type AutoplayMode = typeof AutoplayModeSchema.infer

export const AuthenticationConfigSchema = type({ 'indieAuthEnabled?': 'boolean' }).configure({
  ref: 'AuthenticationConfig',
})

export type AuthenticationConfig = typeof AuthenticationConfigSchema.infer

export const WebConfigSchema = type({
  'appearanceVariables?': type({ '[string]': 'string' }),
  'name?': 'string',
  'customStyles?': 'string',
  'streamTitle?': 'string',
  'offlineMessage?': 'string',
  'logo?': 'string',
  'version?': 'string',
  'socketHostOverride?': 'string',
  'extraPageContent?': 'string',
  'summary?': 'string',
  'tags?': 'string[]',
  'socialHandles?': type(SocialHandleSchema).array(),
  'externalActions?': type(ExternalActionSchema).array(),
  'notifications?': NotificationConfigSchema,
  'federation?': FederationConfigSchema,
  'maxSocketPayloadSize?': 'number.integer',
  'hideViewerCount?': 'boolean',
  'chatDisabled?': 'boolean',
  'chatRequireAuthentication?': type('boolean').describe(
    'Whether users must authenticate before sending chat messages',
  ),
  'nsfw?': 'boolean',
  'autoplay?': AutoplayModeSchema,
  'authentication?': AuthenticationConfigSchema,
}).configure({ ref: 'WebConfig' })

export type WebConfig = typeof WebConfigSchema.infer

export const YPDetailsSchema = type({
  'lastConnectTime?': 'string',
  'name?': 'string',
  'description?': 'string',
  'streamTitle?': 'string',
  'logo?': 'string',
  'tags?': 'string[]',
  'social?': type(SocialHandleSchema).array(),
  'viewerCount?': 'number.integer',
  'overallMaxViewerCount?': 'number.integer',
  'sessionMaxViewerCount?': 'number.integer',
  'nsfw?': 'boolean',
  'online?': 'boolean',
}).configure({ ref: 'YPDetails' })

export type YPDetails = typeof YPDetailsSchema.infer

export const VideoVariantSchema = type({ 'index?': 'number.integer', 'name?': 'string' }).configure(
  { ref: 'VideoVariant' },
)

export type VideoVariant = typeof VideoVariantSchema.infer

export const CmcdReportSchema = type({
  'v?': type('number.integer').describe('CMCD version of the report'),
  'sid?': type('string').describe('Session ID identifying the player session'),
  'e?': type('string').describe('Event type that triggered the report (event mode)'),
  'ts?': type('number').describe('Timestamp of the report in epoch milliseconds'),
  'sta?': type('string').describe('Player state token'),
  'mtp?': type('number').describe('Measured throughput in kbps'),
  'ltc?': type('number').describe('Live latency in milliseconds'),
  'bs?': type('boolean').describe('Buffer starvation occurred'),
  'ec?': type('string').describe('Error code accompanying an error event'),
  'ttlb?': type('number').describe('Time to last byte in milliseconds (response mode)'),
  'sn?': type('number').describe('Report sequence number'),
  '+': 'delete',
})
  .describe(
    'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
  )
  .configure({ ref: 'CmcdReport' })

export type CmcdReport = typeof CmcdReportSchema.infer

export const CmcdReportBodySchema = type(CmcdReportSchema)
  .or(type(CmcdReportSchema).array())
  .configure({ ref: 'CmcdReportBody' })

export type CmcdReportBody = typeof CmcdReportBodySchema.infer

export const PlaybackMetricsSchema = type({
  'bandwidth?': type('number').describe("The player's measured throughput in kbps."),
  'latency?': type('number').describe('How far behind the live edge the player is, in seconds.'),
  errors: type('number').describe(
    'Errors since the previous report, not a running total. Reports accumulate, so a client sending a cumulative count inflates the recorded figure.',
  ),
  'downloadDuration?': type('number').describe(
    "How long the player's most recent segment took to download, in seconds.",
  ),
  qualityVariantChanges: type('number').describe(
    'Quality variant switches since the previous report, not a running total.',
  ),
}).configure({ ref: 'PlaybackMetrics' })

export type PlaybackMetrics = typeof PlaybackMetricsSchema.infer

export const InboundStreamDetailsSchema = type({
  'videoCodec?': 'string',
  'audioCodec?': 'string',
  'encoder?': 'string',
  'width?': 'number.integer',
  'height?': 'number.integer',
  'videoBitrate?': 'number.integer',
  'audioBitrate?': 'number.integer',
  'framerate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).configure({ ref: 'InboundStreamDetails' })

export type InboundStreamDetails = typeof InboundStreamDetailsSchema.infer

export const BroadcasterSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'remoteAddr?': 'string',
  'streamDetails?': InboundStreamDetailsSchema,
}).configure({ ref: 'Broadcaster' })

export type Broadcaster = typeof BroadcasterSchema.infer

export const StreamOutputVariantSchema = type({
  'name?': 'string',
  'videoPassthrough?': 'boolean',
  'audioPassthrough?': 'boolean',
  'videoBitrate?': 'number.integer',
  'audioBitrate?': 'number.integer',
  'scaledWidth?': 'number.integer',
  'scaledHeight?': 'number.integer',
  'framerate?': 'number.integer',
  'cpuUsageLevel?': 'number.integer',
}).configure({ ref: 'StreamOutputVariant' })

export type StreamOutputVariant = typeof StreamOutputVariantSchema.infer

export const LatencyLevelSchema = type({ 'level?': 'number.integer' }).configure({
  ref: 'LatencyLevel',
})

export type LatencyLevel = typeof LatencyLevelSchema.infer

export const CurrentBroadcastSchema = type({
  'outputSettings?': type(StreamOutputVariantSchema).array(),
  'latencyLevel?': LatencyLevelSchema,
}).configure({ ref: 'CurrentBroadcast' })

export type CurrentBroadcast = typeof CurrentBroadcastSchema.infer

export const StreamHealthOverviewSchema = type({
  'message?': 'string',
  'healthPercentage?': 'number.integer',
  'representation?': 'number.integer',
  'healthy?': 'boolean',
}).configure({ ref: 'StreamHealthOverview' })

export type StreamHealthOverview = typeof StreamHealthOverviewSchema.infer

export const BrowserNotificationConfigurationSchema = type({
  'goLiveMessage?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'BrowserNotificationConfiguration' })

export type BrowserNotificationConfiguration = typeof BrowserNotificationConfigurationSchema.infer

export const DiscordNotificationConfigurationSchema = type({
  'webhook?': 'string',
  'goLiveMessage?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'DiscordNotificationConfiguration' })

export type DiscordNotificationConfiguration = typeof DiscordNotificationConfigurationSchema.infer

export const S3InfoSchema = type({
  'endpoint?': 'string',
  'accessKey?': 'string',
  'secret?': 'string',
  'bucket?': 'string',
  'region?': 'string',
  'acl?': 'string',
  'pathPrefix?': 'string',
  'enabled?': 'boolean',
  'forcePathStyle?': 'boolean',
}).configure({ ref: 'S3Info' })

export type S3Info = typeof S3InfoSchema.infer

export const StreamKeySchema = type({ 'key?': 'string', 'comment?': 'string' }).configure({
  ref: 'StreamKey',
})

export type StreamKey = typeof StreamKeySchema.infer

export const TimestampedValueSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'value?': 'number',
}).configure({ ref: 'TimestampedValue' })

export type TimestampedValue = typeof TimestampedValueSchema.infer

export const GeoDetailsSchema = type({
  'countryCode?': 'string',
  'regionName?': 'string',
  'timeZone?': 'string',
}).configure({ ref: 'GeoDetails' })

export type GeoDetails = typeof GeoDetailsSchema.infer

export const ViewerSchema = type({
  'firstSeen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'geo?': type(GeoDetailsSchema).or('null'),
  'userAgent?': 'string',
  'ipAddress?': 'string',
  'clientID?': 'string',
}).configure({ ref: 'Viewer' })

export type Viewer = typeof ViewerSchema.infer

export const PlaybackClientHealthSchema = type({
  source: type("'client' | 'server'").describe(
    'Whether the player is currently reporting its own playback, or the server is measuring it while serving segments. Individual values can still come from the other side, most often the segment download duration of a player that reports everything except how long its downloads took.',
  ),
  lastUpdate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the most recent measurement of any value for this client arrived.'),
  'playerState?': type("'p' | 'a' | 'w' | 'k' | 'e'").describe(
    'Latest player state from CMCD, where p is playing, a is paused, w is buffering, k is seeking, and e is ended.',
  ),
  'measurementStatus?': type("'unmeasurable'").describe(
    'Explains why the server could not produce a trustworthy segment measurement.',
  ),
  'bandwidthKbps?': type('number | null').describe(
    "How fast video is reaching the client, either the player's own throughput estimate or the rate at which the server served its most recent segment. Server-side measurement may be unavailable when the server cannot see a trustworthy transfer, so clients report null unless the player measures itself.",
  ),
  'latencySeconds?': type('number | null').describe(
    'How far behind the live edge the client is playing. Only players that report it provide this, currently those supporting CMCD and those using the deprecated playback metrics endpoint.',
  ),
  'downloadSeconds?': type('number | null').describe(
    "How long the client's most recent video segment took to transfer.",
  ),
  'bitrateKbps?': type('number | null').describe(
    'Encoded bitrate of the quality variant the client is playing, as advertised in the stream playlist. That figure includes audio, so it is near but not equal to the configured video bitrate of the matching output variant. Only players that report it provide this.',
  ),
  'errorCount?': type('number | null').describe(
    "Errors, including buffering, since this client started playing. Null for a client the server can only observe, which reveals nothing about the player's errors.",
  ),
  'qualityVariantChanges?': type('number | null').describe(
    'Quality variant switches since this client started playing. Null when the client reveals nothing about the quality it is playing.',
  ),
  '+': 'reject',
})
  .describe(
    'The most recent playback measurements for one client. A measurement is null when it is\nunknown for this client rather than measured as zero, because not every player reports every\nvalue, server-side observation cannot measure latency at all, and a value the player has\nstopped reporting expires rather than standing in for the current one.',
  )
  .configure({ ref: 'PlaybackClientHealth' })

export type PlaybackClientHealth = typeof PlaybackClientHealthSchema.infer

export const PlaybackClientSchema = type({
  clientID: type('string').describe(
    'Playback identity of the client. The player-supplied CMCD session ID when it provides one, otherwise the same request-derived identity used for viewers.',
  ),
  viewerID: type('string').describe(
    'Request-derived identity of the viewer this client belongs to. Clients sharing an address and user agent share a viewer identity.',
  ),
  'firstSeen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'geo?': type(GeoDetailsSchema).or('null'),
  'userAgent?': 'string',
  'ipAddress?': 'string',
  'playback?': type(PlaybackClientHealthSchema)
    .or('null')
    .describe(
      'Null when no playback measurements exist for this client. A non-null playback object with measurementStatus explains why server-side measurements are unavailable.',
    ),
  '+': 'reject',
})
  .describe('A single client currently playing back video, with its most recent playback health.')
  .configure({ ref: 'PlaybackClient' })

export type PlaybackClient = typeof PlaybackClientSchema.infer

export const CollectedMetricsSchema = type({
  'disk?': type(TimestampedValueSchema).array(),
  'memory?': type(TimestampedValueSchema).array(),
  'cpu?': type(TimestampedValueSchema).array(),
}).configure({ ref: 'CollectedMetrics' })

export type CollectedMetrics = typeof CollectedMetricsSchema.infer

export const ChatClientSchema = type({
  'connectedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': UserSchema,
  'geo?': type(GeoDetailsSchema).or('null'),
  'userAgent?': 'string',
  'messageCount?': 'number.integer',
}).configure({ ref: 'ChatClient' })

export type ChatClient = typeof ChatClientSchema.infer

export const ChatClientsSchema = type(ChatClientSchema).array().configure({ ref: 'ChatClients' })

export type ChatClients = typeof ChatClientsSchema.infer

export const IPAddressSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ipAddress?': 'string',
  'notes?': 'string',
}).configure({ ref: 'IPAddress' })

export type IPAddress = typeof IPAddressSchema.infer

export const WebhookEventTypeSchema = type(
  "'CHAT' | 'USER_JOINED' | 'USER_PARTED' | 'NAME_CHANGE' | 'FEDIVERSE_ENGAGEMENT_FOLLOW' | 'VISIBILITY-UPDATE' | 'PING' | 'PONG' | 'STREAM_STARTED' | 'STREAM_STOPPED' | 'STREAM_TITLE_UPDATED' | 'SYSTEM' | 'CHAT_ACTION'",
).configure({ ref: 'WebhookEventType' })

export type WebhookEventType = typeof WebhookEventTypeSchema.infer

export const WebhookSchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUsed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'url?': 'string',
  'events?': type(WebhookEventTypeSchema).array(),
  'id?': 'number.integer',
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const ExternalAPIUserSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUsedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'accessToken?': 'string',
  'displayName?': 'string',
  'type?': 'string',
  'scopes?': 'string[]',
  'displayColor?': 'number.integer',
  'isBot?': 'boolean',
}).configure({ ref: 'ExternalAPIUser' })

export type ExternalAPIUser = typeof ExternalAPIUserSchema.infer

export const MessageVisibilityUpdateSchema = type({
  'idArray?': 'string[]',
  'visible?': 'boolean',
}).configure({ ref: 'MessageVisibilityUpdate' })

export type MessageVisibilityUpdate = typeof MessageVisibilityUpdateSchema.infer

export const ModerationConnectedClientSchema = type({
  'connectedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userAgent?': 'string',
  'geo?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'messageCount?': 'number.integer',
}).configure({ ref: 'ModerationConnectedClient' })

export type ModerationConnectedClient = typeof ModerationConnectedClientSchema.infer

export const ModerationUserDetailsSchema = type({
  'user?': UserWithDisabledReasonSchema,
  'connectedClients?': type(ModerationConnectedClientSchema).array(),
  'messages?': type(UserMessageSchema).array(),
}).configure({ ref: 'ModerationUserDetails' })

export type ModerationUserDetails = typeof ModerationUserDetailsSchema.infer

export const FederatedActivitySchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'iri?': 'string',
  'actorIRI?': 'string',
  'type?': 'string',
}).configure({ ref: 'FederatedActivity' })

export type FederatedActivity = typeof FederatedActivitySchema.infer

export const PaginatedFederatedActivitySchema = type({
  'total?': 'number.integer',
  'results?': FederatedActivitySchema,
}).configure({ ref: 'PaginatedFederatedActivity' })

export type PaginatedFederatedActivity = typeof PaginatedFederatedActivitySchema.infer

export const AdminStatusSchema = type({
  'broadcaster?': BroadcasterSchema,
  'currentBroadcast?': CurrentBroadcastSchema,
  'health?': type(StreamHealthOverviewSchema).or('null'),
  'streamTitle?': 'string',
  'versionNumber?': 'string',
  'viewerCount?': 'number.integer',
  'overallPeakViewerCount?': 'number.integer',
  'sessionPeakViewerCount?': 'number.integer',
  'online?': 'boolean',
}).configure({ ref: 'AdminStatus' })

export type AdminStatus = typeof AdminStatusSchema.infer

export const AdminWebConfigSchema = type({
  'appearanceVariables?': type({ '[string]': 'string' }),
  'version?': 'string',
  'welcomeMessage?': 'string',
  'offlineMessage?': 'string',
  'logo?': 'string',
  'name?': 'string',
  'extraPageContent?': 'string',
  'streamTitle?': 'string',
  'customStyles?': 'string',
  'customJavascript?': 'string',
  'summary?': 'string',
  'tags?': 'string[]',
  'socialHandles?': type(SocialHandleSchema).array(),
  'nsfw?': 'boolean',
  'autoplay?': AutoplayModeSchema,
}).configure({ ref: 'AdminWebConfig' })

export type AdminWebConfig = typeof AdminWebConfigSchema.infer

export const AdminNotificationsConfigSchema = type({
  'browser?': BrowserNotificationConfigurationSchema,
  'discord?': DiscordNotificationConfigurationSchema,
}).configure({ ref: 'AdminNotificationsConfig' })

export type AdminNotificationsConfig = typeof AdminNotificationsConfigSchema.infer

export const AdminYPInfoSchema = type({
  'instanceUrl?': 'string',
  'enabled?': 'boolean',
}).configure({ ref: 'AdminYPInfo' })

export type AdminYPInfo = typeof AdminYPInfoSchema.infer

export const AdminFederationConfigSchema = type({
  'username?': 'string',
  'goLiveMessage?': 'string',
  'blockedDomains?': 'string[]',
  'enabled?': 'boolean',
  'isPrivate?': 'boolean',
  'showEngagement?': 'boolean',
  'enableQuotes?': 'boolean',
  'hideFollowersTab?': 'boolean',
}).configure({ ref: 'AdminFederationConfig' })

export type AdminFederationConfig = typeof AdminFederationConfigSchema.infer

export const AdminVideoSettingsSchema = type({
  'videoQualityVariants?': type(StreamOutputVariantSchema).array(),
  'latencyLevel?': 'number.integer',
}).configure({ ref: 'AdminVideoSettings' })

export type AdminVideoSettings = typeof AdminVideoSettingsSchema.infer

export const AdminServerConfigSchema = type({
  'instanceDetails?': AdminWebConfigSchema,
  'notifications?': AdminNotificationsConfigSchema,
  'yp?': AdminYPInfoSchema,
  'ffmpegPath?': 'string',
  'adminPassword?': 'string',
  'socketHostOverride?': 'string',
  'webServerIP?': 'string',
  'videoCodec?': 'string',
  'videoServingEndpoint?': 'string',
  's3?': S3InfoSchema,
  'federation?': AdminFederationConfigSchema,
  'supportedCodecs?': 'string[]',
  'externalActions?': type(ExternalActionSchema).array(),
  'forbiddenUsernames?': 'string[]',
  'suggestedUsernames?': 'string[]',
  'streamKeys?': type(StreamKeySchema).array(),
  'videoSettings?': AdminVideoSettingsSchema,
  'rtmpServerPort?': 'number.integer',
  'rtmpServerAddress?': 'string',
  'webServerPort?': 'number.integer',
  'chatDisabled?': 'boolean',
  'chatJoinMessagesEnabled?': 'boolean',
  'chatEstablishedUserMode?': 'boolean',
  'disableSearchIndexing?': 'boolean',
  'streamKeyOverridden?': 'boolean',
  'hideViewerCount?': 'boolean',
}).configure({ ref: 'AdminServerConfig' })

export type AdminServerConfig = typeof AdminServerConfigSchema.infer

export const AdminLogSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'message?': 'string',
  'level?': 'string',
}).configure({ ref: 'AdminLog' })

export type AdminLog = typeof AdminLogSchema.infer

export const AdminConfigValueSchema = type({
  'value?': 'string | boolean | string[] | number',
}).configure({ ref: 'AdminConfigValue' })

export type AdminConfigValue = typeof AdminConfigValueSchema.infer

export const IndieAuthProfileSchema = type({
  'name?': 'string',
  'url?': 'string',
  'photo?': 'string',
}).configure({ ref: 'IndieAuthProfile' })

export type IndieAuthProfile = typeof IndieAuthProfileSchema.infer

export const IndieAuthResponseSchema = type({
  'me?': 'string',
  'profile?': IndieAuthProfileSchema,
  'error?': 'string',
  'errorDescription?': 'string',
}).configure({ ref: 'IndieAuthResponse' })

export type IndieAuthResponse = typeof IndieAuthResponseSchema.infer

export const IndieAuthServerProfileSchema = type({
  'name?': 'string',
  'url?': 'string',
  'photo?': 'string',
}).configure({ ref: 'IndieAuthServerProfile' })

export type IndieAuthServerProfile = typeof IndieAuthServerProfileSchema.infer

export const IndieAuthServerProfileResponseSchema = type({
  'me?': 'string',
  'profile?': IndieAuthServerProfileSchema,
  'error?': 'string',
  'errorDescription?': 'string',
}).configure({ ref: 'IndieAuthServerProfileResponse' })

export type IndieAuthServerProfileResponse = typeof IndieAuthServerProfileResponseSchema.infer

export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .describe('The number of items to skip before starting to collect the result set'),
)
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .describe('The numbers of items to return'),
)
export const AccessTokenParamsSchema = resolver(type('string'))
export const IndieAuthClientIdParamsSchema = resolver(type('string'))
export const IndieAuthRedirectURIParamsSchema = resolver(type('string'))
export const IndieAuthCodeChallengeParamsSchema = resolver(type('string'))
export const IndieAuthStateParamsSchema = resolver(type('string'))
export const IndieAuthMeParamsSchema = resolver(type('string'))

export const AccessControlAllowOriginHeaderSchema = resolver(type('string'))
export const AccessControlAllowCredentialsHeaderSchema = resolver(type('string'))
export const AccessControlAllowHeadersHeaderSchema = resolver(type('string'))
export const WWWAuthenticateHeaderSchema = resolver(type('string'))
export const XContentTypeOptionsHeaderSchema = resolver(type('string'))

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
        type({
          'code?': 'string',
          'redirect_uri?': 'string',
          'client_id?': 'string',
          'codeVerifier?': 'string',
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
  content: { 'text/plain': { schema: resolver(type('string')) } },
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
  content: { 'text/plain': { schema: resolver(type('string')) } },
}
