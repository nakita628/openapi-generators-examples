import { t } from 'elysia'

export const MediaDestinationSchema = t.Object({
  mediaDestinationType: t.UnionEnum(['library', 'playlist'], { default: undefined }),
})

export const MediaItemTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const MediaItemSchema = t.Object({
  artist: t.ReadonlyOptional(t.String({ maxLength: 1000, readOnly: true })),
  identifier: t.String({ maxLength: 250 }),
  title: t.ReadonlyOptional(t.String({ maxLength: 1000, readOnly: true })),
  type: MediaItemTypeSchema,
})

export const MediaReferenceSchema = t.UnionEnum(['unknown', 'currentlyPlaying', 'my'], {
  default: undefined,
})

export const ExplicitDateComponentsSchema = t.Object({
  calendarIdentifier: t.Optional(t.String()),
  day: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  era: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  hour: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  minute: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  month: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  nanosecond: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  second: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  timeZone: t.Optional(t.String()),
  year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DateComponentsSchema = t.Union(
  [
    t.String({ pattern: '[0-9]{4}' }),
    t.String({ pattern: '[0-9]{4}-[0-9]{2}' }),
    t.Date(),
    t.Date(),
    ExplicitDateComponentsSchema,
  ],
  { example: '1980' },
)

export const DateComponentsRangeSchema = t.Object({
  endDateComponents: t.Optional(DateComponentsSchema),
  startDateComponents: t.Optional(DateComponentsSchema),
})

export const MediaSortOrderSchema = t.UnionEnum(
  [
    'unknown',
    'newest',
    'oldest',
    'best',
    'worst',
    'popular',
    'unpopular',
    'trending',
    'recommended',
  ],
  { default: undefined },
)

export const MediaSearchSchema = t.Object({
  albumName: t.Optional(t.String()),
  artistName: t.Optional(t.String()),
  genreNames: t.Optional(t.Array(t.String())),
  mediaIdentifier: t.Optional(t.String()),
  mediaName: t.Optional(t.String()),
  mediaType: t.Optional(MediaItemTypeSchema),
  moodNames: t.Optional(t.Array(t.String())),
  reference: t.Optional(MediaReferenceSchema),
  releaseDate: t.Optional(DateComponentsRangeSchema),
  sortOrder: t.Optional(MediaSortOrderSchema),
})

export const IntentSchema = t.Object({ class: t.String(), identifier: t.String() })

export const AddMediaIntentSchema = IntentSchema

export const AddMediaIntentResponseCodeSchema = t.UnionEnum(
  ['unspecified', 'ready', 'inProgress', 'success', 'failure', 'failureRequiringAppLaunch'],
  { default: undefined },
)

export const UserActivitySchema = t.Union([
  t.Object({
    activityType: t.String({ maxLength: 250, example: 'com.mediastreamingservice.playmedia' }),
    persistentIdentifier: t.Optional(t.String({ maxLength: 250 })),
    title: t.Optional(t.String({ maxLength: 250 })),
    userInfo: t.Optional(t.Object({}, { title: 'UserActivityUserInfo' })),
    version: t.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+', maxLength: 25 }),
  }),
  t.Null(),
])

export const IntentResponseSchema = t.Object({
  class: t.String(),
  userActivity: UserActivitySchema,
})

export const AddMediaIntentResponseSchema = IntentResponseSchema

export const ServiceDebugReferenceSchema = t.String({ format: 'uri', maxLength: 2000 })

export const ExecutionMetricsSchema = t.Object({
  completed: t.Optional(t.Date()),
  duration: t.Optional(t.Number({ format: 'float' })),
  received: t.Optional(t.Date()),
})

export const InvocationResponseSchema = t.Object({
  debug: t.Optional(ServiceDebugReferenceSchema),
  method: t.String(),
  metrics: t.Optional(ExecutionMetricsSchema),
  result: t.Union([t.Object({}), t.Null()]),
})

export const AddMediaIntentHandlingConfirmInvocationResponseSchema = InvocationResponseSchema

export const AddMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export const ConstraintsSchema = t.Object({
  allowExplicitContent: t.Optional(t.Boolean({ default: true })),
  maximumQueueSegmentItemCount: t.Optional(
    t.Integer({ format: 'uint32', minimum: 50, maximum: 1000, default: 1000 }),
  ),
  updateUserTasteProfile: t.Optional(t.Boolean({ default: true })),
})

export const ContentIdentifierSchema = t.String({
  minLength: 1,
  maxLength: 1000,
  example: 'j15f8A3cuU0GG',
})

export const QueueIdentifierSchema = t.String({
  minLength: 1,
  maxLength: 1024,
  example: 'u104823q8201',
})

export const PlayerContextSchema = t.Object({
  activityIdentifier: t.Optional(t.String({ maxLength: 250 })),
  contentIdentifier: t.Optional(ContentIdentifierSchema),
  offsetInMillis: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10942 }),
  ),
  playbackSpeed: t.Optional(t.Number({ format: 'double', default: 1 })),
  queueIdentifier: t.Optional(QueueIdentifierSchema),
})

export const SessionSchema = t.Object({
  constraints: ConstraintsSchema,
  deadline: t.Date(),
  identifier: t.String({ minLength: 1, maxLength: 128 }),
  playerContext: t.Optional(PlayerContextSchema),
  requested: t.Date(),
  version: t.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+' }),
})

export const InvocationSchema = t.Object({
  method: t.String(),
  params: t.Union([t.Object({}), t.Null()]),
  session: t.Optional(SessionSchema),
})

export const AddMediaIntentHandlingInvocationSchema = InvocationSchema

export const AddMediaMediaItemUnsupportedReasonSchema = t.UnionEnum(
  [
    'loginRequired',
    'subscriptionRequired',
    'unsupportedMediaType',
    'explicitContentSettings',
    'restrictedContent',
    'regionRestriction',
  ],
  { default: undefined },
)

export const IntentResolutionResultSchema = t.Object({
  class: t.String(),
  needsValue: t.Optional(t.Object({})),
  notRequired: t.Optional(t.Object({})),
  unsupported: t.Optional(t.Object({})),
})

export const AddMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export const AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export const AddMediaMediaDestinationUnsupportedReasonSchema = t.UnionEnum(
  ['playlistNameNotFound', 'playlistNotEditable'],
  { default: undefined },
)

export const AddMediaMediaDestinationResolutionResultSchema = IntentResolutionResultSchema

export const AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema =
  InvocationResponseSchema

export const ProtocolExceptionReasonSchema = t.UnionEnum(
  [
    'unsupported',
    'unauthorized',
    'unexpected',
    'invalid',
    'unparseable',
    'deprecated',
    'internal',
    'complex',
    'busy',
  ],
  { default: undefined },
)

export const ProtocolExceptionSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  methodIndex: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  methodName: t.Optional(t.String()),
  reason: ProtocolExceptionReasonSchema,
  retryWithDelay: t.Optional(t.Number({ format: 'float', default: -1 })),
  trace: t.Optional(t.Array(t.String({ maxLength: 1000 }), { maxItems: 64 })),
})

export const ProtocolExceptionInvocationResponseSchema = InvocationResponseSchema

export const AddMediaIntentHandlingInvocationResponseSchema = t.Union([
  AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema,
  AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema,
  AddMediaIntentHandlingConfirmInvocationResponseSchema,
  AddMediaIntentHandlingHandleInvocationResponseSchema,
  ProtocolExceptionInvocationResponseSchema,
])

export const BooleanResolutionResultSchema = IntentResolutionResultSchema

export const ContentAttributesSchema = t.Object({
  albumName: t.Optional(t.String({ maxLength: 250, example: 'Blood On the Tracks' })),
  artistName: t.Optional(t.String({ maxLength: 1000, example: 'Bob Dylan' })),
  artwork: t.Optional(t.Object({ url: t.Optional(t.String({ maxLength: 2000 })) })),
  composerName: t.Optional(t.String({ maxLength: 250, example: 'B. Dylan' })),
  durationInMillis: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  genreNames: t.Optional(t.Array(t.String({ maxLength: 250 }), { maxItems: 30 })),
  name: t.Optional(t.String({ maxLength: 250, example: 'Tangled Up In Blue' })),
  trackNumber: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991, example: 1 })),
})

export const ContentSchema = t.Object({
  attributes: t.Optional(ContentAttributesSchema),
  control: t.Optional(t.String({ example: 'song', default: 'default' })),
  identifier: ContentIdentifierSchema,
  isLive: t.Optional(t.Boolean()),
  playIndex: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
  url: t.Optional(t.String({ maxLength: 2000 })),
})

export const ExtensionEndpointConfigSchema = t.Object({
  hdr: t.Optional(t.Object({})),
  url: t.Optional(t.String({ minLength: 0, maxLength: 2000 })),
})

export const ExtensionConfigSchema = t.Object({
  hdr: t.Optional(
    t.Object({}, { example: { 'x-client-type': 'headless', 'x-service-affinity': 'cluster1' } }),
  ),
  intent: t.Object({
    addMedia: t.Optional(ExtensionEndpointConfigSchema),
    hdr: t.Optional(t.Object({}, { example: { 'x-service-affinity': 'intent2' } })),
    playMedia: ExtensionEndpointConfigSchema,
    updateMediaAffinity: t.Optional(ExtensionEndpointConfigSchema),
  }),
  media: t.Object({
    queues: t.Optional(
      t.Object({
        hdr: t.Optional(
          t.Object(
            {},
            { example: { 'x-content-min-ttl': 1200, 'x-media-catalog-region': 'en_US' } },
          ),
        ),
        playMedia: t.Optional(
          t.Object({
            hdr: t.Optional(t.Object({}, { example: { 'x-headless-client': true } })),
            url: t.Optional(
              t.String({ minLength: 1, maxLength: 4000, default: '/queues/playMedia' }),
            ),
          }),
        ),
        updateActivity: t.Optional(
          t.Object({
            hdr: t.Optional(t.Object({})),
            url: t.Optional(
              t.String({ minLength: 1, maxLength: 4000, default: '/queues/updateActivity' }),
            ),
          }),
        ),
      }),
    ),
  }),
  url: t.Optional(t.String({ minLength: 1, maxLength: 2000, example: '/v2' })),
  version: t.String({ pattern: '([0-9]+[.]){2}[0-9]+', example: '1.0.0' }),
})

export const ExtensionConfigTagSchema = t.String({ pattern: '["][ -~]{1000}["]', maxLength: 1002 })

export const MediaAffinityTypeSchema = t.UnionEnum(['unknown', 'like', 'dislike'], {
  default: undefined,
})

export const MediaAffinityTypeResolutionResultSchema = IntentResolutionResultSchema

export const MediaDestinationLibrarySchema = MediaDestinationSchema

export const MediaDestinationPlaylistSchema = MediaDestinationSchema

export const PlayMediaControlActivitySchema = t.Object({
  playElapsed: t.Optional(t.Integer({ format: 'uint32', minimum: 5, maximum: 9007199254740991 })),
  playElapsedInterval: t.Optional(
    t.Integer({ format: 'uint32', minimum: 5, maximum: 9007199254740991 }),
  ),
  playPaused: t.Optional(t.Integer({ format: 'uint32', minimum: 5, maximum: 60, default: 5 })),
})

export const PlayMediaControlCommandSetSchema = t.Object({
  bookmarkTrack: t.Optional(t.Boolean()),
  dislikeTrack: t.Optional(t.Boolean()),
  likeTrack: t.Optional(t.Boolean()),
  nextTrack: t.Optional(t.Boolean()),
  preferSkipBackward: t.Optional(t.Boolean()),
  preferSkipForward: t.Optional(t.Boolean()),
  previousTrack: t.Optional(t.Boolean()),
  seekToPlaybackPosition: t.Optional(t.Boolean()),
  skipBackward: t.Optional(t.Boolean()),
  skipForward: t.Optional(t.Boolean()),
})

export const PlayMediaControlSchemeSchema = t.UnionEnum(
  ['custom', 'onDemand', 'internetRadio', 'liveStreaming', 'audioBook', 'podcast', 'advertisement'],
  { default: undefined },
)

export const PlayMediaControlSchema = t.Object({
  activity: t.Optional(PlayMediaControlActivitySchema),
  commands: t.Optional(PlayMediaControlCommandSetSchema),
  scheme: PlayMediaControlSchemeSchema,
})

export const PlaybackQueueLocationSchema = t.UnionEnum(['unknown', 'now', 'next', 'later'], {
  default: undefined,
})

export const PlaybackRepeatModeSchema = t.UnionEnum(['unknown', 'none', 'all', 'one'], {
  default: undefined,
})

export const PlayMediaIntentSchema = IntentSchema

export const PlayMediaIntentResponseCodeSchema = t.UnionEnum(
  [
    'unspecified',
    'success',
    'failure',
    'failureRequiringAppLaunch',
    'failureUnknownMediaType',
    'failureNoUnplayedContent',
    'failureRestrictedContent',
  ],
  { default: undefined },
)

export const PlayMediaIntentResponseSchema = IntentResponseSchema

export const PlayMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export const PlayMediaIntentHandlingInvocationSchema = InvocationSchema

export const PlayMediaMediaItemUnsupportedReasonSchema = t.UnionEnum(
  [
    'loginRequired',
    'subscriptionRequired',
    'unsupportedMediaType',
    'explicitContentSettings',
    'restrictedContent',
    'regionRestriction',
  ],
  { default: undefined },
)

export const PlayMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export const PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export const PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema =
  InvocationResponseSchema

export const PlaybackQueueLocationResolutionResultSchema = IntentResolutionResultSchema

export const PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema =
  InvocationResponseSchema

export const PlaybackRepeatModeResolutionResultSchema = IntentResolutionResultSchema

export const PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema =
  InvocationResponseSchema

export const PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema =
  InvocationResponseSchema

export const PlayMediaIntentHandlingInvocationResponseSchema = t.Union([
  PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema,
  PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema,
  PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema,
  PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema,
  PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema,
  PlayMediaIntentHandlingHandleInvocationResponseSchema,
  ProtocolExceptionInvocationResponseSchema,
])

export const PlayMediaRequestSchema = t.Object({
  constraints: ConstraintsSchema,
  userActivity: UserActivitySchema,
  version: t.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+' }),
})

export const QueueControlMappingSchema = t.Object(
  { default: PlayMediaControlSchema },
  { additionalProperties: PlayMediaControlSchema },
)

export const QueueInsertPointerSchema = t.Object({
  afterIdentifier: t.Optional(ContentIdentifierSchema),
  replace: t.Optional(t.Boolean({ default: false })),
})

export const QueuePlayPointerSchema = t.Union([
  t.Object({
    contentIdentifier: t.Optional(ContentIdentifierSchema),
    offsetInMillis: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10942 }),
    ),
  }),
  t.Null(),
])

export const QueueSchema = t.Object({
  content: t.Array(ContentSchema, { maxItems: 1000 }),
  contentItemsCount: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  controls: t.Optional(QueueControlMappingSchema),
  identifier: QueueIdentifierSchema,
  insertPointer: t.Optional(QueueInsertPointerSchema),
  nextContentUrl: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 2000 }), t.Null()])),
  playPointer: t.Optional(QueuePlayPointerSchema),
  prerollSeconds: t.Optional(t.Number({ format: 'double' })),
  previousContentUrl: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 2000 }), t.Null()])),
  skipsRemaining: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  version: t.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+', maxLength: 25 }),
})

export const QueueActivityReportEventSchema = t.UnionEnum(
  [
    'local.playing.elapsed',
    'local.playing.paused',
    'local.playing.continued',
    'local.playing.scrub',
    'local.playing.fastForward',
    'local.playing.fastRewind',
    'local.playing.transitioned.naturally',
    'local.playing.transitioned.skip_next',
    'local.playing.transitioned.skip_previous',
    'local.playing.transitioned.queue_replaced',
    'local.stopped.naturally',
    'local.stopped.skip_past_end',
    'local.command.like',
    'local.command.dislike',
    'local.command.bookmark',
  ],
  { default: undefined },
)

export const UpdateActivityRequestSchema = t.Object({
  constraints: t.Optional(ConstraintsSchema),
  nowPlaying: t.Optional(PlayerContextSchema),
  previouslyPlaying: t.Optional(PlayerContextSchema),
  report: QueueActivityReportEventSchema,
  timestamp: t.Date(),
  userActivity: UserActivitySchema,
  version: t.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+' }),
})

export const UpdateActivityResponseSchema = t.Object({
  queue: t.Optional(QueueSchema),
  userActivity: t.Optional(UserActivitySchema),
})

export const UpdateMediaAffinityIntentSchema = IntentSchema

export const UpdateMediaAffinityIntentResponseCodeSchema = t.UnionEnum(
  ['unspecified', 'inProgress', 'success', 'failure', 'failureRequiringAppLaunch'],
  { default: undefined },
)

export const UpdateMediaAffinityIntentResponseSchema = IntentResponseSchema

export const UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema =
  InvocationResponseSchema

export const UpdateMediaAffinityIntentHandlingInvocationSchema = InvocationSchema

export const UpdateMediaAffinityMediaItemUnsupportedReasonSchema = t.UnionEnum(
  ['loginRequired', 'subscriptionRequired', 'unsupportedMediaType', 'explicitContentSettings'],
  { default: undefined },
)

export const UpdateMediaAffinityMediaItemResolutionResultSchema = IntentResolutionResultSchema

export const UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export const UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema =
  InvocationResponseSchema

export const UpdateMediaAffinityIntentHandlingInvocationResponseSchema = t.Union([
  UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema,
  ProtocolExceptionInvocationResponseSchema,
])
