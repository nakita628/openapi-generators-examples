import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({ 'error?': 'string' }).describe('Structure for an error response')

export type Error = typeof ErrorSchema.infer

export const BaseAPIResponseSchema = type({ 'message?': 'string', 'success?': 'boolean' }).describe(
  'Simple API response',
)

export type BaseAPIResponse = typeof BaseAPIResponseSchema.infer

export const StatusSchema = type({
  'serverTime?': 'string',
  'lastConnectTime?': 'string | null',
  'lastDisconnectTime?': 'string | null',
  'versionNumber?': 'string',
  'viewerCount?': 'number.integer',
  'online?': 'boolean',
  'streamTitle?': 'string',
}).describe('Response for status')

export type Status = typeof StatusSchema.infer

export const EmojiSchema = type({
  'name?': type('string').describe('The name of the emoji'),
  'url?': type('string').describe('URL for the emoji image'),
}).describe('Name and url for an emoji')

export type Emoji = typeof EmojiSchema.infer

export const EmojisSchema = type(EmojiSchema).array()

export type Emojis = typeof EmojisSchema.infer

export const AnonymousUserSchema = type({
  'id?': 'string',
  'accessToken?': 'string',
  'displayName?': 'string',
})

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
})

export type User = typeof UserSchema.infer

export const UserWithDisabledReasonSchema = type(UserSchema).and(
  type({
    'disabledReason?': type('string').describe('Reason provided when the user was disabled.'),
  }),
)

export type UserWithDisabledReason = typeof UserWithDisabledReasonSchema.infer

export const UsersSchema = type(UserWithDisabledReasonSchema).array()

export type Users = typeof UsersSchema.infer

export const PaginatedUsersSchema = type({ 'total?': 'number.integer', 'results?': UsersSchema })

export type PaginatedUsers = typeof PaginatedUsersSchema.infer

export const FollowerSchema = type({
  'link?': type('string').describe('The IRI of the remote actor.'),
  'name?': type('string').describe('The display name of the follower.'),
  'username?': type('string').describe('The account username of the remote actor.'),
  'image?': type('string').describe('The avatar image of the follower.'),
  'timestamp?': type('string').describe('When this follow request was created.'),
  'disabledAt?': type('string').describe('When this follower was rejected or disabled.'),
})

export type Follower = typeof FollowerSchema.infer

export const FollowersSchema = type(FollowerSchema).array()

export type Followers = typeof FollowersSchema.infer

export const PaginatedFollowersSchema = type({
  'total?': 'number.integer',
  'results?': FollowersSchema,
})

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
}).describe('A federated Owncast server that we follow')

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
}).describe('A public featured Owncast server, ordered by canonical priority.')

export type PublicFederatedServer = typeof PublicFederatedServerSchema.infer

export const EventSchema = type({ 'timestamp?': 'string', 'type?': 'string', 'id?': 'string' })

export type Event = typeof EventSchema.infer

export const UserEventSchema = type({
  'user?': UserSchema,
  'hiddenAt?': 'string',
  'clientId?': 'number.integer',
})

export type UserEvent = typeof UserEventSchema.infer

export const MessageEventSchema = type({ 'body?': 'string' })

export type MessageEvent = typeof MessageEventSchema.infer

export const UserMessageSchema = type(type(EventSchema).and(UserEventSchema)).and(
  MessageEventSchema,
)

export type UserMessage = typeof UserMessageSchema.infer

export const SystemMessageSchema = type(EventSchema).and(MessageEventSchema)

export type SystemMessage = typeof SystemMessageSchema.infer

export const ActionMessageSchema = type(EventSchema).and(MessageEventSchema)

export type ActionMessage = typeof ActionMessageSchema.infer

export const FederatedActionSchema = type(type(EventSchema).and(MessageEventSchema)).and(
  type({ 'image?': 'string', 'link?': 'string', 'title?': 'string' }),
)

export type FederatedAction = typeof FederatedActionSchema.infer

export const ChatMessagesSchema = type(
  type(type(type(UserMessageSchema).or(SystemMessageSchema)).or(ActionMessageSchema)).or(
    FederatedActionSchema,
  ),
).array()

export type ChatMessages = typeof ChatMessagesSchema.infer

export const SystemActionEventSchema = type(EventSchema).and(MessageEventSchema)

export type SystemActionEvent = typeof SystemActionEventSchema.infer

export const SocialHandleSchema = type({
  'platform?': 'string',
  'url?': 'string',
  'icon?': 'string',
})

export type SocialHandle = typeof SocialHandleSchema.infer

export const ExternalActionSchema = type({
  'url?': 'string',
  'html?': 'string',
  'title?': 'string',
  'description?': 'string',
  'icon?': 'string',
  'color?': 'string',
  'openExternally?': 'boolean',
})

export type ExternalAction = typeof ExternalActionSchema.infer

export const BrowserConfigSchema = type({ 'publicKey?': 'string', 'enabled?': 'boolean' })

export type BrowserConfig = typeof BrowserConfigSchema.infer

export const NotificationConfigSchema = type({ 'browser?': BrowserConfigSchema })

export type NotificationConfig = typeof NotificationConfigSchema.infer

export const FederationConfigSchema = type({
  'account?': 'string',
  'followerCount?': 'number.integer',
  'enabled?': 'boolean',
  'hideFollowersTab?': 'boolean',
})

export type FederationConfig = typeof FederationConfigSchema.infer

export const AutoplayModeSchema = type("'off' | 'always' | 'sound-only'").describe(
  'Viewer autoplay behavior.',
)

export type AutoplayMode = typeof AutoplayModeSchema.infer

export const AuthenticationConfigSchema = type({ 'indieAuthEnabled?': 'boolean' })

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
})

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
})

export type YPDetails = typeof YPDetailsSchema.infer

export const VideoVariantSchema = type({ 'index?': 'number.integer', 'name?': 'string' })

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
}).describe(
  'A CMCD v2 (CTA-5004-A) report keyed by CMCD key names. Any valid CMCD key is accepted; the keys below are the ones consumed.',
)

export type CmcdReport = typeof CmcdReportSchema.infer

export const CmcdReportBodySchema = type(CmcdReportSchema).or(type(CmcdReportSchema).array())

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
})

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
})

export type InboundStreamDetails = typeof InboundStreamDetailsSchema.infer

export const BroadcasterSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'remoteAddr?': 'string',
  'streamDetails?': InboundStreamDetailsSchema,
})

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
})

export type StreamOutputVariant = typeof StreamOutputVariantSchema.infer

export const LatencyLevelSchema = type({ 'level?': 'number.integer' })

export type LatencyLevel = typeof LatencyLevelSchema.infer

export const CurrentBroadcastSchema = type({
  'outputSettings?': type(StreamOutputVariantSchema).array(),
  'latencyLevel?': LatencyLevelSchema,
})

export type CurrentBroadcast = typeof CurrentBroadcastSchema.infer

export const StreamHealthOverviewSchema = type({
  'message?': 'string',
  'healthPercentage?': 'number.integer',
  'representation?': 'number.integer',
  'healthy?': 'boolean',
})

export type StreamHealthOverview = typeof StreamHealthOverviewSchema.infer

export const BrowserNotificationConfigurationSchema = type({
  'goLiveMessage?': 'string',
  'enabled?': 'boolean',
})

export type BrowserNotificationConfiguration = typeof BrowserNotificationConfigurationSchema.infer

export const DiscordNotificationConfigurationSchema = type({
  'webhook?': 'string',
  'goLiveMessage?': 'string',
  'enabled?': 'boolean',
})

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
})

export type S3Info = typeof S3InfoSchema.infer

export const StreamKeySchema = type({ 'key?': 'string', 'comment?': 'string' })

export type StreamKey = typeof StreamKeySchema.infer

export const TimestampedValueSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'value?': 'number',
})

export type TimestampedValue = typeof TimestampedValueSchema.infer

export const GeoDetailsSchema = type({
  'countryCode?': 'string',
  'regionName?': 'string',
  'timeZone?': 'string',
})

export type GeoDetails = typeof GeoDetailsSchema.infer

export const ViewerSchema = type({
  'firstSeen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'geo?': type(GeoDetailsSchema).or('null'),
  'userAgent?': 'string',
  'ipAddress?': 'string',
  'clientID?': 'string',
})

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
}).describe(
  'The most recent playback measurements for one client. A measurement is null when it is\nunknown for this client rather than measured as zero, because not every player reports every\nvalue, server-side observation cannot measure latency at all, and a value the player has\nstopped reporting expires rather than standing in for the current one.',
)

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
}).describe('A single client currently playing back video, with its most recent playback health.')

export type PlaybackClient = typeof PlaybackClientSchema.infer

export const CollectedMetricsSchema = type({
  'disk?': type(TimestampedValueSchema).array(),
  'memory?': type(TimestampedValueSchema).array(),
  'cpu?': type(TimestampedValueSchema).array(),
})

export type CollectedMetrics = typeof CollectedMetricsSchema.infer

export const ChatClientSchema = type({
  'connectedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': UserSchema,
  'geo?': type(GeoDetailsSchema).or('null'),
  'userAgent?': 'string',
  'messageCount?': 'number.integer',
})

export type ChatClient = typeof ChatClientSchema.infer

export const ChatClientsSchema = type(ChatClientSchema).array()

export type ChatClients = typeof ChatClientsSchema.infer

export const IPAddressSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ipAddress?': 'string',
  'notes?': 'string',
})

export type IPAddress = typeof IPAddressSchema.infer

export const WebhookEventTypeSchema = type(
  "'CHAT' | 'USER_JOINED' | 'USER_PARTED' | 'NAME_CHANGE' | 'FEDIVERSE_ENGAGEMENT_FOLLOW' | 'VISIBILITY-UPDATE' | 'PING' | 'PONG' | 'STREAM_STARTED' | 'STREAM_STOPPED' | 'STREAM_TITLE_UPDATED' | 'SYSTEM' | 'CHAT_ACTION'",
)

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
})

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
})

export type ExternalAPIUser = typeof ExternalAPIUserSchema.infer

export const MessageVisibilityUpdateSchema = type({ 'idArray?': 'string[]', 'visible?': 'boolean' })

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
})

export type ModerationConnectedClient = typeof ModerationConnectedClientSchema.infer

export const ModerationUserDetailsSchema = type({
  'user?': UserWithDisabledReasonSchema,
  'connectedClients?': type(ModerationConnectedClientSchema).array(),
  'messages?': type(UserMessageSchema).array(),
})

export type ModerationUserDetails = typeof ModerationUserDetailsSchema.infer

export const FederatedActivitySchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'iri?': 'string',
  'actorIRI?': 'string',
  'type?': 'string',
})

export type FederatedActivity = typeof FederatedActivitySchema.infer

export const PaginatedFederatedActivitySchema = type({
  'total?': 'number.integer',
  'results?': FederatedActivitySchema,
})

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
})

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
})

export type AdminWebConfig = typeof AdminWebConfigSchema.infer

export const AdminNotificationsConfigSchema = type({
  'browser?': BrowserNotificationConfigurationSchema,
  'discord?': DiscordNotificationConfigurationSchema,
})

export type AdminNotificationsConfig = typeof AdminNotificationsConfigSchema.infer

export const AdminYPInfoSchema = type({ 'instanceUrl?': 'string', 'enabled?': 'boolean' })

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
})

export type AdminFederationConfig = typeof AdminFederationConfigSchema.infer

export const AdminVideoSettingsSchema = type({
  'videoQualityVariants?': type(StreamOutputVariantSchema).array(),
  'latencyLevel?': 'number.integer',
})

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
})

export type AdminServerConfig = typeof AdminServerConfigSchema.infer

export const AdminLogSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'message?': 'string',
  'level?': 'string',
})

export type AdminLog = typeof AdminLogSchema.infer

export const AdminConfigValueSchema = type({ 'value?': 'string | boolean | string[] | number' })

export type AdminConfigValue = typeof AdminConfigValueSchema.infer

export const IndieAuthProfileSchema = type({
  'name?': 'string',
  'url?': 'string',
  'photo?': 'string',
})

export type IndieAuthProfile = typeof IndieAuthProfileSchema.infer

export const IndieAuthResponseSchema = type({
  'me?': 'string',
  'profile?': IndieAuthProfileSchema,
  'error?': 'string',
  'errorDescription?': 'string',
})

export type IndieAuthResponse = typeof IndieAuthResponseSchema.infer

export const IndieAuthServerProfileSchema = type({
  'name?': 'string',
  'url?': 'string',
  'photo?': 'string',
})

export type IndieAuthServerProfile = typeof IndieAuthServerProfileSchema.infer

export const IndieAuthServerProfileResponseSchema = type({
  'me?': 'string',
  'profile?': IndieAuthServerProfileSchema,
  'error?': 'string',
  'errorDescription?': 'string',
})

export type IndieAuthServerProfileResponse = typeof IndieAuthServerProfileResponseSchema.infer

export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .describe('The number of items to skip before starting to collect the result set')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .describe('The numbers of items to return')
export const AccessTokenParamsSchema = type('string')
export const IndieAuthClientIdParamsSchema = type('string')
export const IndieAuthRedirectURIParamsSchema = type('string')
export const IndieAuthCodeChallengeParamsSchema = type('string')
export const IndieAuthStateParamsSchema = type('string')
export const IndieAuthMeParamsSchema = type('string')

export const AccessControlAllowOriginHeaderSchema = type('string')
export const AccessControlAllowCredentialsHeaderSchema = type('string')
export const AccessControlAllowHeadersHeaderSchema = type('string')
export const WWWAuthenticateHeaderSchema = type('string')
export const XContentTypeOptionsHeaderSchema = type('string')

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
      schema: type({
        'code?': 'string',
        'redirect_uri?': 'string',
        'client_id?': 'string',
        'codeVerifier?': 'string',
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
  content: { 'text/plain': { schema: type('string') } },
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
  content: { 'text/plain': { schema: type('string') } },
}

export const getStatusHandler = defineHandler({
  response: { '~standard': StatusSchema['~standard'] },
})

export const getEmojiHandler = defineHandler({
  response: { '~standard': EmojisSchema['~standard'] },
})

export const getChatHandler = defineHandler({
  query: { '~standard': type({ accessToken: 'string' })['~standard'] },
  response: { '~standard': ChatMessagesSchema['~standard'] },
})

export const postChatRegisterHandler = defineHandler({
  header: { '~standard': type({ 'x-forwarded-user?': 'string' })['~standard'] },
  json: { '~standard': type({ 'displayName?': 'string' })['~standard'] },
  response: { '~standard': AnonymousUserSchema['~standard'] },
})

export const optionsChatRegisterHandler = defineHandler({})

export const postChatMessagevisibilityHandler = defineHandler({
  query: { '~standard': type({ accessToken: 'string' })['~standard'] },
  json: { '~standard': MessageVisibilityUpdateSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const postChatUsersSetenabledHandler = defineHandler({
  query: { '~standard': type({ accessToken: 'string' })['~standard'] },
  json: { '~standard': type({ 'userId?': 'string', 'enabled?': 'boolean' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const getConfigHandler = defineHandler({
  response: { '~standard': WebConfigSchema['~standard'] },
})

export const getYpHandler = defineHandler({
  response: { '~standard': YPDetailsSchema['~standard'] },
})

export const getSocialplatformsHandler = defineHandler({
  response: { '~standard': type({ '[string]': SocialHandleSchema })['~standard'] },
})

export const getVideoVariantsHandler = defineHandler({
  response: { '~standard': type(VideoVariantSchema).array()['~standard'] },
})

export const getPingHandler = defineHandler({})

export const postRemotefollowHandler = defineHandler({
  json: { '~standard': type({ 'account?': 'string' })['~standard'] },
  response: { '~standard': type({ 'redirectUrl?': 'string' })['~standard'] },
})

export const getFollowersHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The number of items to skip before starting to collect the result set'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The numbers of items to return'),
    })['~standard'],
  },
  response: { '~standard': PaginatedFollowersSchema['~standard'] },
})

export const getMetricsCmcdHandler = defineHandler({
  query: { '~standard': type({ 'CMCD?': 'string' })['~standard'] },
})

export const postMetricsCmcdHandler = defineHandler({
  json: { '~standard': CmcdReportBodySchema['~standard'] },
})

export const optionsMetricsCmcdHandler = defineHandler({})

export const postMetricsPlaybackHandler = defineHandler({
  json: { '~standard': PlaybackMetricsSchema['~standard'] },
})

export const postNotificationsRegisterHandler = defineHandler({
  query: { '~standard': type({ accessToken: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'channel?': type('string').describe('Name of notification channel'),
      'destination?': type('string').describe('Target of the notification in the channel'),
    })['~standard'],
  },
})

export const getAdminStatusHandler = defineHandler({
  response: { '~standard': AdminStatusSchema['~standard'] },
})

export const optionsAdminStatusHandler = defineHandler({})

export const postAdminDisconnectHandler = defineHandler({
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminDisconnectHandler = defineHandler({})

export const getAdminServerconfigHandler = defineHandler({
  response: { '~standard': AdminServerConfigSchema['~standard'] },
})

export const optionsAdminServerconfigHandler = defineHandler({})

export const getAdminViewersOverTimeHandler = defineHandler({
  query: { '~standard': type({ 'windowStart?': 'string' })['~standard'] },
  response: { '~standard': type(TimestampedValueSchema).array()['~standard'] },
})

export const optionsAdminViewersOverTimeHandler = defineHandler({})

export const getAdminViewersHandler = defineHandler({
  response: { '~standard': type(ViewerSchema).array()['~standard'] },
})

export const optionsAdminViewersHandler = defineHandler({})

export const getAdminViewersPlaybackHandler = defineHandler({
  response: { '~standard': type(PlaybackClientSchema).array()['~standard'] },
})

export const optionsAdminViewersPlaybackHandler = defineHandler({})

export const getAdminHardwarestatsHandler = defineHandler({
  response: {
    '~standard': type(StreamHealthOverviewSchema).and(CollectedMetricsSchema)['~standard'],
  },
})

export const optionsAdminHardwarestatsHandler = defineHandler({})

export const getAdminChatClientsHandler = defineHandler({
  response: { '~standard': ChatClientsSchema['~standard'] },
})

export const optionsAdminChatClientsHandler = defineHandler({})

export const getAdminChatMessagesHandler = defineHandler({
  response: { '~standard': ChatMessagesSchema['~standard'] },
})

export const optionsAdminChatMessagesHandler = defineHandler({})

export const postAdminChatMessagevisibilityHandler = defineHandler({
  json: { '~standard': MessageVisibilityUpdateSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminChatMessagevisibilityHandler = defineHandler({})

export const postAdminChatUsersSetenabledHandler = defineHandler({
  json: { '~standard': type({ 'userId?': 'string', 'enabled?': 'boolean' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminChatUsersSetenabledHandler = defineHandler({})

export const getAdminChatUsersDisabledHandler = defineHandler({
  response: { '~standard': UsersSchema['~standard'] },
})

export const optionsAdminChatUsersDisabledHandler = defineHandler({})

export const postAdminChatUsersIpbansCreateHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminChatUsersIpbansCreateHandler = defineHandler({})

export const postAdminChatUsersIpbansRemoveHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminChatUsersIpbansRemoveHandler = defineHandler({})

export const getAdminChatUsersIpbansHandler = defineHandler({
  response: { '~standard': type(IPAddressSchema).array()['~standard'] },
})

export const optionsAdminChatUsersIpbansHandler = defineHandler({})

export const postAdminChatUsersSetmoderatorHandler = defineHandler({
  json: { '~standard': type({ 'userId?': 'string', 'isModerator?': 'boolean' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminChatUsersSetmoderatorHandler = defineHandler({})

export const getAdminChatUsersModeratorsHandler = defineHandler({
  response: { '~standard': UsersSchema['~standard'] },
})

export const optionsAdminChatUsersModeratorsHandler = defineHandler({})

export const getAdminUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The number of items to skip before starting to collect the result set'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The numbers of items to return'),
      'search?': 'string',
      'status?': "'all' | 'active' | 'bots'",
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': PaginatedUsersSchema['~standard'] },
})

export const optionsAdminUsersHandler = defineHandler({})

export const postAdminUsersDeleteHandler = defineHandler({
  json: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminUsersDeleteHandler = defineHandler({})

export const getAdminLogsHandler = defineHandler({
  response: { '~standard': type(AdminLogSchema).array()['~standard'] },
})

export const optionsAdminLogsHandler = defineHandler({})

export const getAdminLogsWarningsHandler = defineHandler({
  response: { '~standard': type(AdminLogSchema).array()['~standard'] },
})

export const optionsAdminLogsWarningsHandler = defineHandler({})

export const getAdminFollowersHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The number of items to skip before starting to collect the result set'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The numbers of items to return'),
    })['~standard'],
  },
  response: { '~standard': PaginatedFollowersSchema['~standard'] },
})

export const optionsAdminFollowersHandler = defineHandler({})

export const getAdminFollowersPendingHandler = defineHandler({
  response: { '~standard': FollowersSchema['~standard'] },
})

export const optionsAdminFollowersPendingHandler = defineHandler({})

export const getAdminFollowersBlockedHandler = defineHandler({
  response: { '~standard': FollowersSchema['~standard'] },
})

export const optionsAdminFollowersBlockedHandler = defineHandler({})

export const getAdminFollowersDirectoryHandler = defineHandler({
  response: { '~standard': FollowersSchema['~standard'] },
})

export const optionsAdminFollowersDirectoryHandler = defineHandler({})

export const postAdminFollowersApproveHandler = defineHandler({
  json: { '~standard': type({ 'actorIRI?': 'string', 'approved?': 'boolean' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminFollowersApproveHandler = defineHandler({})

export const postAdminFollowersRemoveHandler = defineHandler({
  json: {
    '~standard': type({ actorIRI: type('string').describe('IRI of the follower to remove') })[
      '~standard'
    ],
  },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminFollowersRemoveHandler = defineHandler({})

export const postAdminEmojiUploadHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': 'string',
      'data?': type('string').describe('Base 64 encoded image data'),
    })['~standard'],
  },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminEmojiUploadHandler = defineHandler({})

export const postAdminEmojiDeleteHandler = defineHandler({
  json: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminEmojiDeleteHandler = defineHandler({})

export const postAdminConfigAdminpassHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigAdminpassHandler = defineHandler({})

export const postAdminConfigStreamkeysHandler = defineHandler({
  json: { '~standard': type({ 'value?': type(StreamKeySchema).array() })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigStreamkeysHandler = defineHandler({})

export const postAdminConfigPagecontentHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigPagecontentHandler = defineHandler({})

export const postAdminConfigStreamtitleHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigStreamtitleHandler = defineHandler({})

export const postAdminConfigNameHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigNameHandler = defineHandler({})

export const postAdminConfigServersummaryHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigServersummaryHandler = defineHandler({})

export const postAdminConfigOfflinemessageHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigOfflinemessageHandler = defineHandler({})

export const postAdminConfigWelcomemessageHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigWelcomemessageHandler = defineHandler({})

export const postAdminConfigChatDisableHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigChatDisableHandler = defineHandler({})

export const postAdminConfigChatJoinmessagesenabledHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigChatJoinmessagesenabledHandler = defineHandler({})

export const postAdminConfigChatEstablishedusermodeHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigChatEstablishedusermodeHandler = defineHandler({})

export const postAdminConfigChatForbiddenusernamesHandler = defineHandler({
  json: { '~standard': type({ 'value?': 'string[]' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigChatForbiddenusernamesHandler = defineHandler({})

export const postAdminConfigChatSuggestedusernamesHandler = defineHandler({
  json: { '~standard': type({ 'value?': 'string[]' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigChatSuggestedusernamesHandler = defineHandler({})

export const postAdminConfigChatSpamprotectionenabledHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigChatSpamprotectionenabledHandler = defineHandler({})

export const postAdminConfigChatSlurfilterenabledHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigChatSlurfilterenabledHandler = defineHandler({})

export const postAdminConfigChatRequireauthenticationHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigChatRequireauthenticationHandler = defineHandler({})

export const postAdminConfigVideoCodecHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigVideoCodecHandler = defineHandler({})

export const postAdminConfigVideoStreamlatencylevelHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigVideoStreamlatencylevelHandler = defineHandler({})

export const postAdminConfigVideoStreamoutputvariantsHandler = defineHandler({
  json: { '~standard': type({ 'value?': type(StreamOutputVariantSchema).array() })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigVideoStreamoutputvariantsHandler = defineHandler({})

export const postAdminConfigAppearanceHandler = defineHandler({
  json: { '~standard': type({ 'value?': type({ '[string]': 'string' }) })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigAppearanceHandler = defineHandler({})

export const postAdminConfigLogoHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigLogoHandler = defineHandler({})

export const postAdminConfigFaviconHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const deleteAdminConfigFaviconHandler = defineHandler({
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFaviconHandler = defineHandler({})

export const postAdminConfigTagsHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigTagsHandler = defineHandler({})

export const postAdminConfigFfmpegpathHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFfmpegpathHandler = defineHandler({})

export const postAdminConfigWebserverportHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigWebserverportHandler = defineHandler({})

export const postAdminConfigWebserveripHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigWebserveripHandler = defineHandler({})

export const postAdminConfigRtmpserverportHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigRtmpserverportHandler = defineHandler({})

export const postAdminConfigRtmpserverbindaddressHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigRtmpserverbindaddressHandler = defineHandler({})

export const postAdminConfigSockethostoverrideHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigSockethostoverrideHandler = defineHandler({})

export const postAdminConfigVideoservingendpointHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigVideoservingendpointHandler = defineHandler({})

export const postAdminConfigNsfwHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigNsfwHandler = defineHandler({})

export const postAdminConfigAutoplayHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigAutoplayHandler = defineHandler({})

export const postAdminConfigDirectoryenabledHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigDirectoryenabledHandler = defineHandler({})

export const postAdminConfigSocialhandlesHandler = defineHandler({
  json: { '~standard': type({ 'value?': type(SocialHandleSchema).array() })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigSocialhandlesHandler = defineHandler({})

export const postAdminConfigS3Handler = defineHandler({
  json: { '~standard': type({ 'value?': S3InfoSchema })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigS3Handler = defineHandler({})

export const postAdminConfigServerurlHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigServerurlHandler = defineHandler({})

export const postAdminConfigExternalactionsHandler = defineHandler({
  json: { '~standard': type({ 'value?': type(ExternalActionSchema).array() })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigExternalactionsHandler = defineHandler({})

export const postAdminConfigCustomstylesHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigCustomstylesHandler = defineHandler({})

export const postAdminConfigCustomjavascriptHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigCustomjavascriptHandler = defineHandler({})

export const postAdminConfigHideviewercountHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigHideviewercountHandler = defineHandler({})

export const postAdminConfigDisablesearchindexingHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigDisablesearchindexingHandler = defineHandler({})

export const postAdminConfigFederationEnableHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFederationEnableHandler = defineHandler({})

export const postAdminConfigFederationPrivateHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFederationPrivateHandler = defineHandler({})

export const postAdminConfigFederationShowengagementHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFederationShowengagementHandler = defineHandler({})

export const postAdminConfigFederationEnablequotesHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFederationEnablequotesHandler = defineHandler({})

export const postAdminConfigFederationHidefollowersHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFederationHidefollowersHandler = defineHandler({})

export const postAdminConfigFederationUsernameHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFederationUsernameHandler = defineHandler({})

export const postAdminConfigFederationLivemessageHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFederationLivemessageHandler = defineHandler({})

export const postAdminConfigFederationBlockdomainsHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigFederationBlockdomainsHandler = defineHandler({})

export const getAdminFederationServersHandler = defineHandler({
  response: { '~standard': type({ 'servers?': type(FederatedServerSchema).array() })['~standard'] },
})

export const postAdminFederationServersHandler = defineHandler({
  json: {
    '~standard': type({ url: type('string.url').describe('URL of the federated Owncast server') })[
      '~standard'
    ],
  },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminFederationServersHandler = defineHandler({})

export const deleteAdminFederationServersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminFederationServersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putAdminFederationServersIdReorderHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      direction: type("'up' | 'down'").describe(
        'Move the server up (higher priority) or down (lower priority)',
      ),
    })['~standard'],
  },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminFederationServersIdReorderHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getAdminFederationFeatureRequestsHandler = defineHandler({
  response: { '~standard': type({ 'requests?': type(FollowerSchema).array() })['~standard'] },
})

export const postAdminConfigNotificationsDiscordHandler = defineHandler({
  json: { '~standard': type({ 'value?': DiscordNotificationConfigurationSchema })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigNotificationsDiscordHandler = defineHandler({})

export const postAdminConfigNotificationsBrowserHandler = defineHandler({
  json: { '~standard': type({ 'value?': BrowserNotificationConfigurationSchema })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminConfigNotificationsBrowserHandler = defineHandler({})

export const getAdminWebhooksHandler = defineHandler({
  response: { '~standard': type(WebhookSchema).array()['~standard'] },
})

export const optionsAdminWebhooksHandler = defineHandler({})

export const postAdminWebhooksDeleteHandler = defineHandler({
  json: { '~standard': type({ 'id?': 'number.integer' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminWebhooksDeleteHandler = defineHandler({})

export const postAdminWebhooksCreateHandler = defineHandler({
  json: {
    '~standard': type({
      'url?': 'string',
      'events?': type(WebhookEventTypeSchema).array(),
      'secret?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const optionsAdminWebhooksCreateHandler = defineHandler({})

export const getAdminAccesstokensHandler = defineHandler({
  response: { '~standard': type(ExternalAPIUserSchema).array()['~standard'] },
})

export const optionsAdminAccesstokensHandler = defineHandler({})

export const postAdminAccesstokensDeleteHandler = defineHandler({
  json: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminAccesstokensDeleteHandler = defineHandler({})

export const postAdminAccesstokensCreateHandler = defineHandler({
  json: { '~standard': type({ 'name?': 'string', 'scopes?': 'string[]' })['~standard'] },
  response: { '~standard': ExternalAPIUserSchema['~standard'] },
})

export const optionsAdminAccesstokensCreateHandler = defineHandler({})

export const postAdminYpResetHandler = defineHandler({
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminYpResetHandler = defineHandler({})

export const getAdminMetricsVideoHandler = defineHandler({
  response: {
    '~standard': type({
      'errors?': type(TimestampedValueSchema).array(),
      'qualityVariantChanges?': type(TimestampedValueSchema).array(),
      'highestLatency?': type(TimestampedValueSchema).array(),
      'medianLatency?': type(TimestampedValueSchema).array(),
      'lowestLatency?': type(TimestampedValueSchema).array(),
      'medianSegmentDownloadDuration?': type(TimestampedValueSchema).array(),
      'maximumSegmentDownloadDuration?': type(TimestampedValueSchema).array(),
      'minimumSegmentDownloadDuration?': type(TimestampedValueSchema).array(),
      'minPlayerBitrate?': type(TimestampedValueSchema).array(),
      'medianPlayerBitrate?': type(TimestampedValueSchema).array(),
      'maxPlayerBitrate?': type(TimestampedValueSchema).array(),
      'availableBitrates?': 'number.integer[]',
      'segmentLength?': 'number.integer',
      'representation?': 'number.integer',
    })['~standard'],
  },
})

export const optionsAdminMetricsVideoHandler = defineHandler({})

export const getAdminPrometheusHandler = defineHandler({})

export const putAdminPrometheusHandler = defineHandler({})

export const postAdminPrometheusHandler = defineHandler({})

export const deleteAdminPrometheusHandler = defineHandler({})

export const optionsAdminPrometheusHandler = defineHandler({})

export const postAdminFederationSendHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsAdminFederationSendHandler = defineHandler({})

export const getAdminFederationActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The number of items to skip before starting to collect the result set'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The numbers of items to return'),
    })['~standard'],
  },
  response: { '~standard': PaginatedFederatedActivitySchema['~standard'] },
})

export const optionsAdminFederationActionsHandler = defineHandler({})

export const getFederationServersHandler = defineHandler({
  response: {
    '~standard': type({ 'servers?': type(PublicFederatedServerSchema).array() })['~standard'],
  },
})

export const postIntegrationsChatSystemHandler = defineHandler({
  json: { '~standard': MessageEventSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsIntegrationsChatSystemHandler = defineHandler({})

export const postIntegrationsChatSystemClientClientIdHandler = defineHandler({
  param: {
    '~standard': type({
      clientId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SystemMessageSchema['~standard'] },
})

export const optionsIntegrationsChatSystemClientClientIdHandler = defineHandler({
  param: {
    '~standard': type({
      clientId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postIntegrationsChatUserHandler = defineHandler({})

export const optionsIntegrationsChatUserHandler = defineHandler({})

export const postIntegrationsChatSendHandler = defineHandler({
  json: { '~standard': MessageEventSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsIntegrationsChatSendHandler = defineHandler({})

export const postIntegrationsChatActionHandler = defineHandler({
  json: { '~standard': MessageEventSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsIntegrationsChatActionHandler = defineHandler({})

export const postIntegrationsChatMessagevisibilityHandler = defineHandler({
  json: { '~standard': MessageVisibilityUpdateSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsIntegrationsChatMessagevisibilityHandler = defineHandler({})

export const getIntegrationsStatusHandler = defineHandler({
  response: { '~standard': StatusSchema['~standard'] },
})

export const postIntegrationsStreamtitleHandler = defineHandler({
  json: { '~standard': AdminConfigValueSchema['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const optionsIntegrationsStreamtitleHandler = defineHandler({})

export const getIntegrationsChatHandler = defineHandler({
  response: { '~standard': ChatMessagesSchema['~standard'] },
})

export const optionsIntegrationsChatHandler = defineHandler({})

export const getIntegrationsClientsHandler = defineHandler({
  response: { '~standard': ChatClientsSchema['~standard'] },
})

export const optionsIntegrationsClientsHandler = defineHandler({})

export const getIntegrationsModerationChatUserUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': ModerationUserDetailsSchema['~standard'] },
})

export const getModerationChatUserUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ accessToken: 'string' })['~standard'] },
  response: { '~standard': ModerationUserDetailsSchema['~standard'] },
})

export const postAuthIndieauthHandler = defineHandler({
  query: { '~standard': type({ accessToken: 'string' })['~standard'] },
  json: { '~standard': type({ 'authHost?': 'string' })['~standard'] },
  response: { '~standard': type({ 'redirect?': 'string.url' })['~standard'] },
})

export const getAuthIndieauthCallbackHandler = defineHandler({
  query: { '~standard': type({ state: 'string' })['~standard'] },
})

export const getAuthProviderIndieauthHandler = defineHandler({
  query: {
    '~standard': type({
      client_id: 'string',
      redirect_uri: 'string',
      code_challenge: 'string',
      state: 'string',
    })['~standard'],
  },
  response: { '~standard': IndieAuthResponseSchema['~standard'] },
})

export const postAuthProviderIndieauthHandler = defineHandler({
  form: {
    '~standard': type({
      'code?': 'string',
      'redirect_uri?': 'string',
      'client_id?': 'string',
      'codeVerifier?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(IndieAuthResponseSchema).or(IndieAuthServerProfileResponseSchema)[
      '~standard'
    ],
  },
})

export const postAuthFediverseHandler = defineHandler({
  query: { '~standard': type({ accessToken: 'string' })['~standard'] },
  json: { '~standard': type({ 'account?': 'string' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})

export const postAuthFediverseVerifyHandler = defineHandler({
  json: { '~standard': type({ 'code?': 'string' })['~standard'] },
  response: { '~standard': BaseAPIResponseSchema['~standard'] },
})
