import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IntentSchema = type({ class: 'string', identifier: 'string' }).configure({
  ref: 'Intent',
})

export type Intent = typeof IntentSchema.infer

export const MediaDestinationSchema = type({
  mediaDestinationType: "'library' | 'playlist'",
}).configure({ ref: 'MediaDestination' })

export type MediaDestination = typeof MediaDestinationSchema.infer

export const MediaItemTypeSchema = type
  .enumerated(
    'unknown',
    'song',
    'album',
    'artist',
    'genre',
    'playlist',
    'podcastShow',
    'podcastEpisode',
    'podcastPlaylist',
    'musicStation',
    'audioBook',
    'movie',
    'tvShow',
    'tvShowEpisode',
    'musicVideo',
    'podcastStation',
    'radioStation',
    'station',
    'music',
    'algorithmicRadioStation',
    'news',
  )
  .configure({ ref: 'MediaItemType' })

export type MediaItemType = typeof MediaItemTypeSchema.infer

export const MediaItemSchema = type({
  'artist?': type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  identifier: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'title?': type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  type: MediaItemTypeSchema,
}).configure({ ref: 'MediaItem' })

export type MediaItem = typeof MediaItemSchema.infer

export const MediaReferenceSchema = type("'unknown' | 'currentlyPlaying' | 'my'").configure({
  ref: 'MediaReference',
})

export type MediaReference = typeof MediaReferenceSchema.infer

export const ExplicitDateComponentsSchema = type({
  'calendarIdentifier?': 'string',
  'day?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'era?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hour?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minute?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'month?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'nanosecond?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'second?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeZone?': 'string',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ExplicitDateComponents' })

export type ExplicitDateComponents = typeof ExplicitDateComponentsSchema.infer

export const DateComponentsSchema = type(
  type(
    type(type(type('string').and(/[0-9]{4}/)).or(type('string').and(/[0-9]{4}-[0-9]{2}/))).or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).or(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
  .or(ExplicitDateComponentsSchema)
  .configure({ ref: 'DateComponents' })

export type DateComponents = typeof DateComponentsSchema.infer

export const DateComponentsRangeSchema = type({
  'endDateComponents?': DateComponentsSchema,
  'startDateComponents?': DateComponentsSchema,
}).configure({ ref: 'DateComponentsRange' })

export type DateComponentsRange = typeof DateComponentsRangeSchema.infer

export const MediaSortOrderSchema = type(
  "'unknown' | 'newest' | 'oldest' | 'best' | 'worst' | 'popular' | 'unpopular' | 'trending' | 'recommended'",
).configure({ ref: 'MediaSortOrder' })

export type MediaSortOrder = typeof MediaSortOrderSchema.infer

export const MediaSearchSchema = type({
  'albumName?': 'string',
  'artistName?': 'string',
  'genreNames?': 'string[]',
  'mediaIdentifier?': 'string',
  'mediaName?': 'string',
  'mediaType?': MediaItemTypeSchema,
  'moodNames?': 'string[]',
  'reference?': MediaReferenceSchema,
  'releaseDate?': DateComponentsRangeSchema,
  'sortOrder?': MediaSortOrderSchema,
}).configure({ ref: 'MediaSearch' })

export type MediaSearch = typeof MediaSearchSchema.infer

export const AddMediaIntentSchema = IntentSchema

export type AddMediaIntent = typeof AddMediaIntentSchema.infer

export const ServiceDebugReferenceSchema = type('string.url')
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'ServiceDebugReference' })

export type ServiceDebugReference = typeof ServiceDebugReferenceSchema.infer

export const ExecutionMetricsSchema = type({
  'completed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'received?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ExecutionMetrics' })

export type ExecutionMetrics = typeof ExecutionMetricsSchema.infer

export const InvocationResponseSchema = type({
  'debug?': ServiceDebugReferenceSchema,
  method: 'string',
  'metrics?': ExecutionMetricsSchema,
  result: type(type({})).or('null'),
}).configure({ ref: 'InvocationResponse' })

export type InvocationResponse = typeof InvocationResponseSchema.infer

export const UserActivitySchema = type(
  type({
    activityType: type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
    'persistentIdentifier?': type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
    'title?': type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
    'userInfo?': type({}),
    version: type('string')
      .and(/[0-9]+\.[0-9]+\.[0-9]+/)
      .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  }),
)
  .or('null')
  .configure({ ref: 'UserActivity' })

export type UserActivity = typeof UserActivitySchema.infer

export const IntentResponseSchema = type({
  class: 'string',
  userActivity: UserActivitySchema,
}).configure({ ref: 'IntentResponse' })

export type IntentResponse = typeof IntentResponseSchema.infer

export const AddMediaIntentResponseCodeSchema = type(
  "'unspecified' | 'ready' | 'inProgress' | 'success' | 'failure' | 'failureRequiringAppLaunch'",
).configure({ ref: 'AddMediaIntentResponseCode' })

export type AddMediaIntentResponseCode = typeof AddMediaIntentResponseCodeSchema.infer

export const AddMediaIntentResponseSchema = IntentResponseSchema

export type AddMediaIntentResponse = typeof AddMediaIntentResponseSchema.infer

export const AddMediaIntentHandlingConfirmInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingConfirmInvocationResponse =
  typeof AddMediaIntentHandlingConfirmInvocationResponseSchema.infer

export const AddMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingHandleInvocationResponse =
  typeof AddMediaIntentHandlingHandleInvocationResponseSchema.infer

export const ConstraintsSchema = type({
  'allowExplicitContent?': 'boolean',
  'maximumQueueSegmentItemCount?':
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 50 & number.integer <= 1000',
  'updateUserTasteProfile?': 'boolean',
}).configure({ ref: 'Constraints' })

export type Constraints = typeof ConstraintsSchema.infer

export const ContentIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'ContentIdentifier' })

export type ContentIdentifier = typeof ContentIdentifierSchema.infer

export const QueueIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'QueueIdentifier' })

export type QueueIdentifier = typeof QueueIdentifierSchema.infer

export const PlayerContextSchema = type({
  'activityIdentifier?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'contentIdentifier?': ContentIdentifierSchema,
  'offsetInMillis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'playbackSpeed?': 'number',
  'queueIdentifier?': QueueIdentifierSchema,
}).configure({ ref: 'PlayerContext' })

export type PlayerContext = typeof PlayerContextSchema.infer

export const SessionSchema = type({
  constraints: ConstraintsSchema,
  deadline: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  identifier: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'playerContext?': PlayerContextSchema,
  requested: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  version: type('string').and(/[0-9]+\.[0-9]+\.[0-9]+/),
}).configure({ ref: 'Session' })

export type Session = typeof SessionSchema.infer

export const InvocationSchema = type({
  method: 'string',
  params: type(type({})).or('null'),
  'session?': SessionSchema,
}).configure({ ref: 'Invocation' })

export type Invocation = typeof InvocationSchema.infer

export const AddMediaIntentHandlingInvocationSchema = InvocationSchema

export type AddMediaIntentHandlingInvocation = typeof AddMediaIntentHandlingInvocationSchema.infer

export const IntentResolutionResultSchema = type({
  class: 'string',
  'needsValue?': type({}),
  'notRequired?': type({}),
  'unsupported?': type({}),
}).configure({ ref: 'IntentResolutionResult' })

export type IntentResolutionResult = typeof IntentResolutionResultSchema.infer

export const AddMediaMediaItemUnsupportedReasonSchema = type(
  "'loginRequired' | 'subscriptionRequired' | 'unsupportedMediaType' | 'explicitContentSettings' | 'restrictedContent' | 'regionRestriction'",
).configure({ ref: 'AddMediaMediaItemUnsupportedReason' })

export type AddMediaMediaItemUnsupportedReason =
  typeof AddMediaMediaItemUnsupportedReasonSchema.infer

export const AddMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaItemResolutionResult = typeof AddMediaMediaItemResolutionResultSchema.infer

export const AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaItemsInvocationResponse =
  typeof AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema.infer

export const AddMediaMediaDestinationUnsupportedReasonSchema = type(
  "'playlistNameNotFound' | 'playlistNotEditable'",
).configure({ ref: 'AddMediaMediaDestinationUnsupportedReason' })

export type AddMediaMediaDestinationUnsupportedReason =
  typeof AddMediaMediaDestinationUnsupportedReasonSchema.infer

export const AddMediaMediaDestinationResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaDestinationResolutionResult =
  typeof AddMediaMediaDestinationResolutionResultSchema.infer

export const AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaDestinationInvocationResponse =
  typeof AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema.infer

export const ProtocolExceptionReasonSchema = type(
  "'unsupported' | 'unauthorized' | 'unexpected' | 'invalid' | 'unparseable' | 'deprecated' | 'internal' | 'complex' | 'busy'",
).configure({ ref: 'ProtocolExceptionReason' })

export type ProtocolExceptionReason = typeof ProtocolExceptionReasonSchema.infer

export const ProtocolExceptionSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'methodIndex?': 'number.integer >= 0 & number.integer <= 4294967295',
  'methodName?': 'string',
  reason: ProtocolExceptionReasonSchema,
  'retryWithDelay?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'trace?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    ).array(),
  ).and(type('unknown[] <= 64')),
}).configure({ ref: 'ProtocolException' })

export type ProtocolException = typeof ProtocolExceptionSchema.infer

export const ProtocolExceptionInvocationResponseSchema = InvocationResponseSchema

export type ProtocolExceptionInvocationResponse =
  typeof ProtocolExceptionInvocationResponseSchema.infer

export const AddMediaIntentHandlingInvocationResponseSchema = type(
  type(
    type(
      type(
        type(AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema).and({
          method: "'AddMediaIntentHandling.resolveMediaItems'",
        }),
      ).or(
        type(AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema).and({
          method: "'AddMediaIntentHandling.resolveMediaDestination'",
        }),
      ),
    ).or(
      type(AddMediaIntentHandlingConfirmInvocationResponseSchema).and({
        method: "'AddMediaIntentHandling.confirm'",
      }),
    ),
  ).or(
    type(AddMediaIntentHandlingHandleInvocationResponseSchema).and({
      method: "'AddMediaIntentHandling.handle'",
    }),
  ),
)
  .or(type(ProtocolExceptionInvocationResponseSchema).and({ method: "'ProtocolException'" }))
  .configure({ ref: 'AddMediaIntentHandlingInvocationResponse' })

export type AddMediaIntentHandlingInvocationResponse =
  typeof AddMediaIntentHandlingInvocationResponseSchema.infer

export const BooleanResolutionResultSchema = IntentResolutionResultSchema

export type BooleanResolutionResult = typeof BooleanResolutionResultSchema.infer

export const ContentAttributesSchema = type({
  'albumName?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'artistName?': type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  'artwork?': type({
    'url?': type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  }),
  'composerName?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'durationInMillis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'genreNames?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    ).array(),
  ).and(type('unknown[] <= 30')),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'trackNumber?': 'number.integer >= 0 & number.integer <= 4294967295',
}).configure({ ref: 'ContentAttributes' })

export type ContentAttributes = typeof ContentAttributesSchema.infer

export const ContentSchema = type({
  'attributes?': ContentAttributesSchema,
  'control?': 'string',
  identifier: ContentIdentifierSchema,
  'isLive?': 'boolean',
  'playIndex?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'url?': type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
}).configure({ ref: 'Content' })

export type Content = typeof ContentSchema.infer

export const ExtensionEndpointConfigSchema = type({
  'hdr?': type({}),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
}).configure({ ref: 'ExtensionEndpointConfig' })

export type ExtensionEndpointConfig = typeof ExtensionEndpointConfigSchema.infer

export const ExtensionConfigSchema = type({
  'hdr?': type({}),
  intent: type({
    'addMedia?': ExtensionEndpointConfigSchema,
    'hdr?': type({}),
    playMedia: ExtensionEndpointConfigSchema,
    'updateMediaAffinity?': ExtensionEndpointConfigSchema,
  }),
  media: type({
    'queues?': type({
      'hdr?': type({}),
      'playMedia?': type({
        'hdr?': type({}),
        'url?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters')),
      }),
      'updateActivity?': type({
        'hdr?': type({}),
        'url?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters')),
      }),
    }),
  }),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  version: type('string').and(/([0-9]+[.]){2}[0-9]+/),
}).configure({ ref: 'ExtensionConfig' })

export type ExtensionConfig = typeof ExtensionConfigSchema.infer

export const ExtensionConfigTagSchema = type('string')
  .and(/["][ -~]{1000}["]/)
  .narrow((data, ctx) => [...data].length <= 1002 || ctx.mustBe('at most 1002 characters'))
  .configure({ ref: 'ExtensionConfigTag' })

export type ExtensionConfigTag = typeof ExtensionConfigTagSchema.infer

export const MediaAffinityTypeSchema = type("'unknown' | 'like' | 'dislike'").configure({
  ref: 'MediaAffinityType',
})

export type MediaAffinityType = typeof MediaAffinityTypeSchema.infer

export const MediaAffinityTypeResolutionResultSchema = IntentResolutionResultSchema

export type MediaAffinityTypeResolutionResult = typeof MediaAffinityTypeResolutionResultSchema.infer

export const MediaDestinationLibrarySchema = MediaDestinationSchema

export type MediaDestinationLibrary = typeof MediaDestinationLibrarySchema.infer

export const MediaDestinationPlaylistSchema = MediaDestinationSchema

export type MediaDestinationPlaylist = typeof MediaDestinationPlaylistSchema.infer

export const PlayMediaControlActivitySchema = type({
  'playElapsed?': 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 5',
  'playElapsedInterval?':
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 5',
  'playPaused?':
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 5 & number.integer <= 60',
}).configure({ ref: 'PlayMediaControlActivity' })

export type PlayMediaControlActivity = typeof PlayMediaControlActivitySchema.infer

export const PlayMediaControlCommandSetSchema = type({
  'bookmarkTrack?': 'boolean',
  'dislikeTrack?': 'boolean',
  'likeTrack?': 'boolean',
  'nextTrack?': 'boolean',
  'preferSkipBackward?': 'boolean',
  'preferSkipForward?': 'boolean',
  'previousTrack?': 'boolean',
  'seekToPlaybackPosition?': 'boolean',
  'skipBackward?': 'boolean',
  'skipForward?': 'boolean',
}).configure({ ref: 'PlayMediaControlCommandSet' })

export type PlayMediaControlCommandSet = typeof PlayMediaControlCommandSetSchema.infer

export const PlayMediaControlSchemeSchema = type(
  "'custom' | 'onDemand' | 'internetRadio' | 'liveStreaming' | 'audioBook' | 'podcast' | 'advertisement'",
).configure({ ref: 'PlayMediaControlScheme' })

export type PlayMediaControlScheme = typeof PlayMediaControlSchemeSchema.infer

export const PlayMediaControlSchema = type({
  'activity?': PlayMediaControlActivitySchema,
  'commands?': PlayMediaControlCommandSetSchema,
  scheme: PlayMediaControlSchemeSchema,
}).configure({ ref: 'PlayMediaControl' })

export type PlayMediaControl = typeof PlayMediaControlSchema.infer

export const PlaybackQueueLocationSchema = type("'unknown' | 'now' | 'next' | 'later'").configure({
  ref: 'PlaybackQueueLocation',
})

export type PlaybackQueueLocation = typeof PlaybackQueueLocationSchema.infer

export const PlaybackRepeatModeSchema = type("'unknown' | 'none' | 'all' | 'one'").configure({
  ref: 'PlaybackRepeatMode',
})

export type PlaybackRepeatMode = typeof PlaybackRepeatModeSchema.infer

export const PlayMediaIntentSchema = IntentSchema

export type PlayMediaIntent = typeof PlayMediaIntentSchema.infer

export const PlayMediaIntentResponseCodeSchema = type(
  "'unspecified' | 'success' | 'failure' | 'failureRequiringAppLaunch' | 'failureUnknownMediaType' | 'failureNoUnplayedContent' | 'failureRestrictedContent'",
).configure({ ref: 'PlayMediaIntentResponseCode' })

export type PlayMediaIntentResponseCode = typeof PlayMediaIntentResponseCodeSchema.infer

export const PlayMediaIntentResponseSchema = IntentResponseSchema

export type PlayMediaIntentResponse = typeof PlayMediaIntentResponseSchema.infer

export const PlayMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type PlayMediaIntentHandlingHandleInvocationResponse =
  typeof PlayMediaIntentHandlingHandleInvocationResponseSchema.infer

export const PlayMediaIntentHandlingInvocationSchema = InvocationSchema

export type PlayMediaIntentHandlingInvocation = typeof PlayMediaIntentHandlingInvocationSchema.infer

export const PlayMediaMediaItemUnsupportedReasonSchema = type(
  "'loginRequired' | 'subscriptionRequired' | 'unsupportedMediaType' | 'explicitContentSettings' | 'restrictedContent' | 'regionRestriction'",
).configure({ ref: 'PlayMediaMediaItemUnsupportedReason' })

export type PlayMediaMediaItemUnsupportedReason =
  typeof PlayMediaMediaItemUnsupportedReasonSchema.infer

export const PlayMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type PlayMediaMediaItemResolutionResult =
  typeof PlayMediaMediaItemResolutionResultSchema.infer

export const PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveMediaItemsInvocationResponse =
  typeof PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema.infer

export const PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlayShuffledInvocationResponse =
  typeof PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema.infer

export const PlaybackQueueLocationResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackQueueLocationResolutionResult =
  typeof PlaybackQueueLocationResolutionResultSchema.infer

export const PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponse =
  typeof PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema.infer

export const PlaybackRepeatModeResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackRepeatModeResolutionResult =
  typeof PlaybackRepeatModeResolutionResultSchema.infer

export const PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponse =
  typeof PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema.infer

export const PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveResumePlaybackInvocationResponse =
  typeof PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema.infer

export const PlayMediaIntentHandlingInvocationResponseSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema).and({
              method: "'PlayMediaIntentHandling.resolveMediaItems'",
            }),
          ).or(
            type(PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema).and({
              method: "'PlayMediaIntentHandling.resolvePlayShuffled'",
            }),
          ),
        ).or(
          type(PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema).and({
            method: "'PlayMediaIntentHandling.resolvePlaybackQueueLocation'",
          }),
        ),
      ).or(
        type(PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema).and({
          method: "'PlayMediaIntentHandling.resolvePlaybackRepeatMode'",
        }),
      ),
    ).or(
      type(PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema).and({
        method: "'PlayMediaIntentHandling.resolveResumePlayback'",
      }),
    ),
  ).or(
    type(PlayMediaIntentHandlingHandleInvocationResponseSchema).and({
      method: "'PlayMediaIntentHandling.handle'",
    }),
  ),
)
  .or(type(ProtocolExceptionInvocationResponseSchema).and({ method: "'ProtocolException'" }))
  .configure({ ref: 'PlayMediaIntentHandlingInvocationResponse' })

export type PlayMediaIntentHandlingInvocationResponse =
  typeof PlayMediaIntentHandlingInvocationResponseSchema.infer

export const PlayMediaRequestSchema = type({
  constraints: ConstraintsSchema,
  userActivity: UserActivitySchema,
  version: type('string').and(/[0-9]+\.[0-9]+\.[0-9]+/),
}).configure({ ref: 'PlayMediaRequest' })

export type PlayMediaRequest = typeof PlayMediaRequestSchema.infer

export const QueueControlMappingSchema = type({ default: PlayMediaControlSchema })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['default'].includes(key) || PlayMediaControlSchema.allows(value),
    ),
  )
  .configure({ ref: 'QueueControlMapping' })

export type QueueControlMapping = typeof QueueControlMappingSchema.infer

export const QueueInsertPointerSchema = type({
  'afterIdentifier?': ContentIdentifierSchema,
  'replace?': 'boolean',
}).configure({ ref: 'QueueInsertPointer' })

export type QueueInsertPointer = typeof QueueInsertPointerSchema.infer

export const QueuePlayPointerSchema = type(
  type({
    'contentIdentifier?': ContentIdentifierSchema,
    'offsetInMillis?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
)
  .or('null')
  .configure({ ref: 'QueuePlayPointer' })

export type QueuePlayPointer = typeof QueuePlayPointerSchema.infer

export const QueueSchema = type({
  content: type(type(ContentSchema).array()).and(type('unknown[] <= 1000')),
  'contentItemsCount?': 'number.integer >= 0 & number.integer <= 4294967295 | null',
  'controls?': QueueControlMappingSchema,
  identifier: QueueIdentifierSchema,
  'insertPointer?': QueueInsertPointerSchema,
  'nextContentUrl?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  ).or('null'),
  'playPointer?': QueuePlayPointerSchema,
  'prerollSeconds?': 'number',
  'previousContentUrl?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
  ).or('null'),
  'skipsRemaining?': 'number.integer >= 0 & number.integer <= 4294967295 | null',
  version: type('string')
    .and(/[0-9]+\.[0-9]+\.[0-9]+/)
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
}).configure({ ref: 'Queue' })

export type Queue = typeof QueueSchema.infer

export const QueueActivityReportEventSchema = type(
  "'local.playing.elapsed' | 'local.playing.paused' | 'local.playing.continued' | 'local.playing.scrub' | 'local.playing.fastForward' | 'local.playing.fastRewind' | 'local.playing.transitioned.naturally' | 'local.playing.transitioned.skip_next' | 'local.playing.transitioned.skip_previous' | 'local.playing.transitioned.queue_replaced' | 'local.stopped.naturally' | 'local.stopped.skip_past_end' | 'local.command.like' | 'local.command.dislike' | 'local.command.bookmark'",
).configure({ ref: 'QueueActivityReportEvent' })

export type QueueActivityReportEvent = typeof QueueActivityReportEventSchema.infer

export const UpdateActivityRequestSchema = type({
  'constraints?': ConstraintsSchema,
  'nowPlaying?': PlayerContextSchema,
  'previouslyPlaying?': PlayerContextSchema,
  report: QueueActivityReportEventSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  userActivity: UserActivitySchema,
  version: type('string').and(/[0-9]+\.[0-9]+\.[0-9]+/),
}).configure({ ref: 'UpdateActivityRequest' })

export type UpdateActivityRequest = typeof UpdateActivityRequestSchema.infer

export const UpdateActivityResponseSchema = type({
  'queue?': QueueSchema,
  'userActivity?': UserActivitySchema,
}).configure({ ref: 'UpdateActivityResponse' })

export type UpdateActivityResponse = typeof UpdateActivityResponseSchema.infer

export const UpdateMediaAffinityIntentSchema = IntentSchema

export type UpdateMediaAffinityIntent = typeof UpdateMediaAffinityIntentSchema.infer

export const UpdateMediaAffinityIntentResponseCodeSchema = type(
  "'unspecified' | 'inProgress' | 'success' | 'failure' | 'failureRequiringAppLaunch'",
).configure({ ref: 'UpdateMediaAffinityIntentResponseCode' })

export type UpdateMediaAffinityIntentResponseCode =
  typeof UpdateMediaAffinityIntentResponseCodeSchema.infer

export const UpdateMediaAffinityIntentResponseSchema = IntentResponseSchema

export type UpdateMediaAffinityIntentResponse = typeof UpdateMediaAffinityIntentResponseSchema.infer

export const UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingHandleInvocationResponse =
  typeof UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema.infer

export const UpdateMediaAffinityIntentHandlingInvocationSchema = InvocationSchema

export type UpdateMediaAffinityIntentHandlingInvocation =
  typeof UpdateMediaAffinityIntentHandlingInvocationSchema.infer

export const UpdateMediaAffinityMediaItemUnsupportedReasonSchema = type(
  "'loginRequired' | 'subscriptionRequired' | 'unsupportedMediaType' | 'explicitContentSettings'",
).configure({ ref: 'UpdateMediaAffinityMediaItemUnsupportedReason' })

export type UpdateMediaAffinityMediaItemUnsupportedReason =
  typeof UpdateMediaAffinityMediaItemUnsupportedReasonSchema.infer

export const UpdateMediaAffinityMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type UpdateMediaAffinityMediaItemResolutionResult =
  typeof UpdateMediaAffinityMediaItemResolutionResultSchema.infer

export const UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponse =
  typeof UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema.infer

export const UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponse =
  typeof UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema.infer

export const UpdateMediaAffinityIntentHandlingInvocationResponseSchema = type(
  type(
    type(
      type(UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema).and({
        method: "'UpdateMediaAffinityIntentHandling.resolveMediaItems'",
      }),
    ).or(
      type(UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema).and({
        method: "'UpdateMediaAffinityIntentHandling.resolveAffinityType'",
      }),
    ),
  ).or(
    type(UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema).and({
      method: "'UpdateMediaAffinityIntentHandling.handle'",
    }),
  ),
)
  .or(type(ProtocolExceptionInvocationResponseSchema).and({ method: "'ProtocolException'" }))
  .configure({ ref: 'UpdateMediaAffinityIntentHandlingInvocationResponse' })

export type UpdateMediaAffinityIntentHandlingInvocationResponse =
  typeof UpdateMediaAffinityIntentHandlingInvocationResponseSchema.infer
