import { Type, type Static } from 'typebox'

export const IntentSchema = Type.Object(
  { class: Type.String(), identifier: Type.String() },
  { ref: 'Intent' },
)

export type Intent = Static<typeof IntentSchema>

export const MediaDestinationSchema = Type.Object(
  { mediaDestinationType: Type.Union([Type.Literal('library'), Type.Literal('playlist')]) },
  { ref: 'MediaDestination' },
)

export type MediaDestination = Static<typeof MediaDestinationSchema>

export const MediaItemTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('song'),
    Type.Literal('album'),
    Type.Literal('artist'),
    Type.Literal('genre'),
    Type.Literal('playlist'),
    Type.Literal('podcastShow'),
    Type.Literal('podcastEpisode'),
    Type.Literal('podcastPlaylist'),
    Type.Literal('musicStation'),
    Type.Literal('audioBook'),
    Type.Literal('movie'),
    Type.Literal('tvShow'),
    Type.Literal('tvShowEpisode'),
    Type.Literal('musicVideo'),
    Type.Literal('podcastStation'),
    Type.Literal('radioStation'),
    Type.Literal('station'),
    Type.Literal('music'),
    Type.Literal('algorithmicRadioStation'),
    Type.Literal('news'),
  ],
  { ref: 'MediaItemType' },
)

export type MediaItemType = Static<typeof MediaItemTypeSchema>

export const MediaItemSchema = Type.Object(
  {
    artist: Type.Optional(Type.String({ maxLength: 1000, readOnly: true })),
    identifier: Type.String({ maxLength: 250 }),
    title: Type.Optional(Type.String({ maxLength: 1000, readOnly: true })),
    type: MediaItemTypeSchema,
  },
  { ref: 'MediaItem' },
)

export type MediaItem = Static<typeof MediaItemSchema>

export const MediaReferenceSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('currentlyPlaying'), Type.Literal('my')],
  { ref: 'MediaReference' },
)

export type MediaReference = Static<typeof MediaReferenceSchema>

export const ExplicitDateComponentsSchema = Type.Object(
  {
    calendarIdentifier: Type.Optional(Type.String()),
    day: Type.Optional(Type.Integer()),
    era: Type.Optional(Type.Integer()),
    hour: Type.Optional(Type.Integer()),
    minute: Type.Optional(Type.Integer()),
    month: Type.Optional(Type.Integer()),
    nanosecond: Type.Optional(Type.Integer()),
    second: Type.Optional(Type.Integer()),
    timeZone: Type.Optional(Type.String()),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'ExplicitDateComponents' },
)

export type ExplicitDateComponents = Static<typeof ExplicitDateComponentsSchema>

export const DateComponentsSchema = Type.Union(
  [
    Type.String({ pattern: '[0-9]{4}' }),
    Type.String({ pattern: '[0-9]{4}-[0-9]{2}' }),
    Type.String({ format: 'date' }),
    Type.String({ format: 'date-time' }),
    ExplicitDateComponentsSchema,
  ],
  { ref: 'DateComponents', examples: ['1980'] },
)

export type DateComponents = Static<typeof DateComponentsSchema>

export const DateComponentsRangeSchema = Type.Object(
  {
    endDateComponents: Type.Optional(DateComponentsSchema),
    startDateComponents: Type.Optional(DateComponentsSchema),
  },
  { ref: 'DateComponentsRange' },
)

export type DateComponentsRange = Static<typeof DateComponentsRangeSchema>

export const MediaSortOrderSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('newest'),
    Type.Literal('oldest'),
    Type.Literal('best'),
    Type.Literal('worst'),
    Type.Literal('popular'),
    Type.Literal('unpopular'),
    Type.Literal('trending'),
    Type.Literal('recommended'),
  ],
  { ref: 'MediaSortOrder' },
)

export type MediaSortOrder = Static<typeof MediaSortOrderSchema>

export const MediaSearchSchema = Type.Object(
  {
    albumName: Type.Optional(Type.String()),
    artistName: Type.Optional(Type.String()),
    genreNames: Type.Optional(Type.Array(Type.String())),
    mediaIdentifier: Type.Optional(Type.String()),
    mediaName: Type.Optional(Type.String()),
    mediaType: Type.Optional(MediaItemTypeSchema),
    moodNames: Type.Optional(Type.Array(Type.String())),
    reference: Type.Optional(MediaReferenceSchema),
    releaseDate: Type.Optional(DateComponentsRangeSchema),
    sortOrder: Type.Optional(MediaSortOrderSchema),
  },
  { ref: 'MediaSearch' },
)

export type MediaSearch = Static<typeof MediaSearchSchema>

export const AddMediaIntentSchema = IntentSchema

export type AddMediaIntent = Static<typeof AddMediaIntentSchema>

export const ServiceDebugReferenceSchema = Type.String({
  ref: 'ServiceDebugReference',
  format: 'uri',
  maxLength: 2000,
})

export type ServiceDebugReference = Static<typeof ServiceDebugReferenceSchema>

export const ExecutionMetricsSchema = Type.Object(
  {
    completed: Type.Optional(Type.String({ format: 'date-time' })),
    duration: Type.Optional(Type.Number()),
    received: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ExecutionMetrics' },
)

export type ExecutionMetrics = Static<typeof ExecutionMetricsSchema>

export const InvocationResponseSchema = Type.Object(
  {
    debug: Type.Optional(ServiceDebugReferenceSchema),
    method: Type.String(),
    metrics: Type.Optional(ExecutionMetricsSchema),
    result: Type.Union([Type.Object({}), Type.Null()]),
  },
  { ref: 'InvocationResponse' },
)

export type InvocationResponse = Static<typeof InvocationResponseSchema>

export const UserActivitySchema = Type.Union([
  Type.Object(
    {
      activityType: Type.String({
        maxLength: 250,
        examples: ['com.mediastreamingservice.playmedia'],
      }),
      persistentIdentifier: Type.Optional(Type.String({ maxLength: 250 })),
      title: Type.Optional(Type.String({ maxLength: 250 })),
      userInfo: Type.Optional(Type.Object({})),
      version: Type.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+', maxLength: 25 }),
    },
    { ref: 'UserActivity' },
  ),
  Type.Null(),
])

export type UserActivity = Static<typeof UserActivitySchema>

export const IntentResponseSchema = Type.Object(
  { class: Type.String(), userActivity: UserActivitySchema },
  { ref: 'IntentResponse' },
)

export type IntentResponse = Static<typeof IntentResponseSchema>

export const AddMediaIntentResponseCodeSchema = Type.Union(
  [
    Type.Literal('unspecified'),
    Type.Literal('ready'),
    Type.Literal('inProgress'),
    Type.Literal('success'),
    Type.Literal('failure'),
    Type.Literal('failureRequiringAppLaunch'),
  ],
  { ref: 'AddMediaIntentResponseCode' },
)

export type AddMediaIntentResponseCode = Static<typeof AddMediaIntentResponseCodeSchema>

export const AddMediaIntentResponseSchema = IntentResponseSchema

export type AddMediaIntentResponse = Static<typeof AddMediaIntentResponseSchema>

export const AddMediaIntentHandlingConfirmInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingConfirmInvocationResponse = Static<
  typeof AddMediaIntentHandlingConfirmInvocationResponseSchema
>

export const AddMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingHandleInvocationResponse = Static<
  typeof AddMediaIntentHandlingHandleInvocationResponseSchema
>

export const ConstraintsSchema = Type.Object(
  {
    allowExplicitContent: Type.Optional(Type.Boolean({ default: true })),
    maximumQueueSegmentItemCount: Type.Optional(
      Type.Integer({ minimum: 50, maximum: 1000, default: 1000 }),
    ),
    updateUserTasteProfile: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'Constraints' },
)

export type Constraints = Static<typeof ConstraintsSchema>

export const ContentIdentifierSchema = Type.String({
  ref: 'ContentIdentifier',
  minLength: 1,
  maxLength: 1000,
  examples: ['j15f8A3cuU0GG'],
})

export type ContentIdentifier = Static<typeof ContentIdentifierSchema>

export const QueueIdentifierSchema = Type.String({
  ref: 'QueueIdentifier',
  minLength: 1,
  maxLength: 1024,
  examples: ['u104823q8201'],
})

export type QueueIdentifier = Static<typeof QueueIdentifierSchema>

export const PlayerContextSchema = Type.Object(
  {
    activityIdentifier: Type.Optional(Type.String({ maxLength: 250 })),
    contentIdentifier: Type.Optional(ContentIdentifierSchema),
    offsetInMillis: Type.Optional(Type.Integer({ examples: [10942] })),
    playbackSpeed: Type.Optional(Type.Number({ default: 1 })),
    queueIdentifier: Type.Optional(QueueIdentifierSchema),
  },
  { ref: 'PlayerContext' },
)

export type PlayerContext = Static<typeof PlayerContextSchema>

export const SessionSchema = Type.Object(
  {
    constraints: ConstraintsSchema,
    deadline: Type.String({ format: 'date-time' }),
    identifier: Type.String({ minLength: 1, maxLength: 128 }),
    playerContext: Type.Optional(PlayerContextSchema),
    requested: Type.String({ format: 'date-time' }),
    version: Type.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+' }),
  },
  { ref: 'Session' },
)

export type Session = Static<typeof SessionSchema>

export const InvocationSchema = Type.Object(
  {
    method: Type.String(),
    params: Type.Union([Type.Object({}), Type.Null()]),
    session: Type.Optional(SessionSchema),
  },
  { ref: 'Invocation' },
)

export type Invocation = Static<typeof InvocationSchema>

export const AddMediaIntentHandlingInvocationSchema = InvocationSchema

export type AddMediaIntentHandlingInvocation = Static<typeof AddMediaIntentHandlingInvocationSchema>

export const IntentResolutionResultSchema = Type.Object(
  {
    class: Type.String(),
    needsValue: Type.Optional(Type.Object({})),
    notRequired: Type.Optional(Type.Object({})),
    unsupported: Type.Optional(Type.Object({})),
  },
  { ref: 'IntentResolutionResult' },
)

export type IntentResolutionResult = Static<typeof IntentResolutionResultSchema>

export const AddMediaMediaItemUnsupportedReasonSchema = Type.Union(
  [
    Type.Literal('loginRequired'),
    Type.Literal('subscriptionRequired'),
    Type.Literal('unsupportedMediaType'),
    Type.Literal('explicitContentSettings'),
    Type.Literal('restrictedContent'),
    Type.Literal('regionRestriction'),
  ],
  { ref: 'AddMediaMediaItemUnsupportedReason' },
)

export type AddMediaMediaItemUnsupportedReason = Static<
  typeof AddMediaMediaItemUnsupportedReasonSchema
>

export const AddMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaItemResolutionResult = Static<
  typeof AddMediaMediaItemResolutionResultSchema
>

export const AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaItemsInvocationResponse = Static<
  typeof AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const AddMediaMediaDestinationUnsupportedReasonSchema = Type.Union(
  [Type.Literal('playlistNameNotFound'), Type.Literal('playlistNotEditable')],
  { ref: 'AddMediaMediaDestinationUnsupportedReason' },
)

export type AddMediaMediaDestinationUnsupportedReason = Static<
  typeof AddMediaMediaDestinationUnsupportedReasonSchema
>

export const AddMediaMediaDestinationResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaDestinationResolutionResult = Static<
  typeof AddMediaMediaDestinationResolutionResultSchema
>

export const AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaDestinationInvocationResponse = Static<
  typeof AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema
>

export const ProtocolExceptionReasonSchema = Type.Union(
  [
    Type.Literal('unsupported'),
    Type.Literal('unauthorized'),
    Type.Literal('unexpected'),
    Type.Literal('invalid'),
    Type.Literal('unparseable'),
    Type.Literal('deprecated'),
    Type.Literal('internal'),
    Type.Literal('complex'),
    Type.Literal('busy'),
  ],
  { ref: 'ProtocolExceptionReason' },
)

export type ProtocolExceptionReason = Static<typeof ProtocolExceptionReasonSchema>

export const ProtocolExceptionSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    methodIndex: Type.Optional(Type.Integer()),
    methodName: Type.Optional(Type.String()),
    reason: ProtocolExceptionReasonSchema,
    retryWithDelay: Type.Optional(Type.Number({ default: -1 })),
    trace: Type.Optional(Type.Array(Type.String({ maxLength: 1000 }), { maxItems: 64 })),
  },
  { ref: 'ProtocolException' },
)

export type ProtocolException = Static<typeof ProtocolExceptionSchema>

export const ProtocolExceptionInvocationResponseSchema = InvocationResponseSchema

export type ProtocolExceptionInvocationResponse = Static<
  typeof ProtocolExceptionInvocationResponseSchema
>

export const AddMediaIntentHandlingInvocationResponseSchema = Type.Union(
  [
    Type.Intersect([
      AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema,
      Type.Object({ method: Type.Literal('AddMediaIntentHandling.resolveMediaItems') }),
    ]),
    Type.Intersect([
      AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema,
      Type.Object({ method: Type.Literal('AddMediaIntentHandling.resolveMediaDestination') }),
    ]),
    Type.Intersect([
      AddMediaIntentHandlingConfirmInvocationResponseSchema,
      Type.Object({ method: Type.Literal('AddMediaIntentHandling.confirm') }),
    ]),
    Type.Intersect([
      AddMediaIntentHandlingHandleInvocationResponseSchema,
      Type.Object({ method: Type.Literal('AddMediaIntentHandling.handle') }),
    ]),
    Type.Intersect([
      ProtocolExceptionInvocationResponseSchema,
      Type.Object({ method: Type.Literal('ProtocolException') }),
    ]),
  ],
  { ref: 'AddMediaIntentHandlingInvocationResponse' },
)

export type AddMediaIntentHandlingInvocationResponse = Static<
  typeof AddMediaIntentHandlingInvocationResponseSchema
>

export const BooleanResolutionResultSchema = IntentResolutionResultSchema

export type BooleanResolutionResult = Static<typeof BooleanResolutionResultSchema>

export const ContentAttributesSchema = Type.Object(
  {
    albumName: Type.Optional(Type.String({ maxLength: 250, examples: ['Blood On the Tracks'] })),
    artistName: Type.Optional(Type.String({ maxLength: 1000, examples: ['Bob Dylan'] })),
    artwork: Type.Optional(Type.Object({ url: Type.Optional(Type.String({ maxLength: 2000 })) })),
    composerName: Type.Optional(Type.String({ maxLength: 250, examples: ['B. Dylan'] })),
    durationInMillis: Type.Optional(Type.Integer()),
    genreNames: Type.Optional(Type.Array(Type.String({ maxLength: 250 }), { maxItems: 30 })),
    name: Type.Optional(Type.String({ maxLength: 250, examples: ['Tangled Up In Blue'] })),
    trackNumber: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'ContentAttributes' },
)

export type ContentAttributes = Static<typeof ContentAttributesSchema>

export const ContentSchema = Type.Object(
  {
    attributes: Type.Optional(ContentAttributesSchema),
    control: Type.Optional(Type.String({ examples: ['song'], default: 'default' })),
    identifier: ContentIdentifierSchema,
    isLive: Type.Optional(Type.Boolean()),
    playIndex: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.String({ maxLength: 2000 })),
  },
  { ref: 'Content' },
)

export type Content = Static<typeof ContentSchema>

export const ExtensionEndpointConfigSchema = Type.Object(
  {
    hdr: Type.Optional(Type.Object({})),
    url: Type.Optional(Type.String({ minLength: 0, maxLength: 2000 })),
  },
  { ref: 'ExtensionEndpointConfig' },
)

export type ExtensionEndpointConfig = Static<typeof ExtensionEndpointConfigSchema>

export const ExtensionConfigSchema = Type.Object(
  {
    hdr: Type.Optional(
      Type.Object(
        {},
        { examples: [{ 'x-client-type': 'headless', 'x-service-affinity': 'cluster1' }] },
      ),
    ),
    intent: Type.Object({
      addMedia: Type.Optional(ExtensionEndpointConfigSchema),
      hdr: Type.Optional(Type.Object({}, { examples: [{ 'x-service-affinity': 'intent2' }] })),
      playMedia: ExtensionEndpointConfigSchema,
      updateMediaAffinity: Type.Optional(ExtensionEndpointConfigSchema),
    }),
    media: Type.Object({
      queues: Type.Optional(
        Type.Object({
          hdr: Type.Optional(
            Type.Object(
              {},
              { examples: [{ 'x-content-min-ttl': 1200, 'x-media-catalog-region': 'en_US' }] },
            ),
          ),
          playMedia: Type.Optional(
            Type.Object({
              hdr: Type.Optional(Type.Object({}, { examples: [{ 'x-headless-client': true }] })),
              url: Type.Optional(
                Type.String({ minLength: 1, maxLength: 4000, default: '/queues/playMedia' }),
              ),
            }),
          ),
          updateActivity: Type.Optional(
            Type.Object({
              hdr: Type.Optional(Type.Object({})),
              url: Type.Optional(
                Type.String({ minLength: 1, maxLength: 4000, default: '/queues/updateActivity' }),
              ),
            }),
          ),
        }),
      ),
    }),
    url: Type.Optional(Type.String({ minLength: 1, maxLength: 2000, examples: ['/v2'] })),
    version: Type.String({ pattern: '([0-9]+[.]){2}[0-9]+', examples: ['1.0.0'] }),
  },
  { ref: 'ExtensionConfig' },
)

export type ExtensionConfig = Static<typeof ExtensionConfigSchema>

export const ExtensionConfigTagSchema = Type.String({
  ref: 'ExtensionConfigTag',
  pattern: '["][ -~]{1000}["]',
  maxLength: 1002,
})

export type ExtensionConfigTag = Static<typeof ExtensionConfigTagSchema>

export const MediaAffinityTypeSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('like'), Type.Literal('dislike')],
  { ref: 'MediaAffinityType' },
)

export type MediaAffinityType = Static<typeof MediaAffinityTypeSchema>

export const MediaAffinityTypeResolutionResultSchema = IntentResolutionResultSchema

export type MediaAffinityTypeResolutionResult = Static<
  typeof MediaAffinityTypeResolutionResultSchema
>

export const MediaDestinationLibrarySchema = MediaDestinationSchema

export type MediaDestinationLibrary = Static<typeof MediaDestinationLibrarySchema>

export const MediaDestinationPlaylistSchema = MediaDestinationSchema

export type MediaDestinationPlaylist = Static<typeof MediaDestinationPlaylistSchema>

export const PlayMediaControlActivitySchema = Type.Object(
  {
    playElapsed: Type.Optional(Type.Integer({ minimum: 5 })),
    playElapsedInterval: Type.Optional(Type.Integer({ minimum: 5 })),
    playPaused: Type.Optional(Type.Integer({ minimum: 5, maximum: 60, default: 5 })),
  },
  { ref: 'PlayMediaControlActivity' },
)

export type PlayMediaControlActivity = Static<typeof PlayMediaControlActivitySchema>

export const PlayMediaControlCommandSetSchema = Type.Object(
  {
    bookmarkTrack: Type.Optional(Type.Boolean()),
    dislikeTrack: Type.Optional(Type.Boolean()),
    likeTrack: Type.Optional(Type.Boolean()),
    nextTrack: Type.Optional(Type.Boolean()),
    preferSkipBackward: Type.Optional(Type.Boolean()),
    preferSkipForward: Type.Optional(Type.Boolean()),
    previousTrack: Type.Optional(Type.Boolean()),
    seekToPlaybackPosition: Type.Optional(Type.Boolean()),
    skipBackward: Type.Optional(Type.Boolean()),
    skipForward: Type.Optional(Type.Boolean()),
  },
  { ref: 'PlayMediaControlCommandSet' },
)

export type PlayMediaControlCommandSet = Static<typeof PlayMediaControlCommandSetSchema>

export const PlayMediaControlSchemeSchema = Type.Union(
  [
    Type.Literal('custom'),
    Type.Literal('onDemand'),
    Type.Literal('internetRadio'),
    Type.Literal('liveStreaming'),
    Type.Literal('audioBook'),
    Type.Literal('podcast'),
    Type.Literal('advertisement'),
  ],
  { ref: 'PlayMediaControlScheme' },
)

export type PlayMediaControlScheme = Static<typeof PlayMediaControlSchemeSchema>

export const PlayMediaControlSchema = Type.Object(
  {
    activity: Type.Optional(PlayMediaControlActivitySchema),
    commands: Type.Optional(PlayMediaControlCommandSetSchema),
    scheme: PlayMediaControlSchemeSchema,
  },
  { ref: 'PlayMediaControl' },
)

export type PlayMediaControl = Static<typeof PlayMediaControlSchema>

export const PlaybackQueueLocationSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('now'), Type.Literal('next'), Type.Literal('later')],
  { ref: 'PlaybackQueueLocation' },
)

export type PlaybackQueueLocation = Static<typeof PlaybackQueueLocationSchema>

export const PlaybackRepeatModeSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('none'), Type.Literal('all'), Type.Literal('one')],
  { ref: 'PlaybackRepeatMode' },
)

export type PlaybackRepeatMode = Static<typeof PlaybackRepeatModeSchema>

export const PlayMediaIntentSchema = IntentSchema

export type PlayMediaIntent = Static<typeof PlayMediaIntentSchema>

export const PlayMediaIntentResponseCodeSchema = Type.Union(
  [
    Type.Literal('unspecified'),
    Type.Literal('success'),
    Type.Literal('failure'),
    Type.Literal('failureRequiringAppLaunch'),
    Type.Literal('failureUnknownMediaType'),
    Type.Literal('failureNoUnplayedContent'),
    Type.Literal('failureRestrictedContent'),
  ],
  { ref: 'PlayMediaIntentResponseCode' },
)

export type PlayMediaIntentResponseCode = Static<typeof PlayMediaIntentResponseCodeSchema>

export const PlayMediaIntentResponseSchema = IntentResponseSchema

export type PlayMediaIntentResponse = Static<typeof PlayMediaIntentResponseSchema>

export const PlayMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type PlayMediaIntentHandlingHandleInvocationResponse = Static<
  typeof PlayMediaIntentHandlingHandleInvocationResponseSchema
>

export const PlayMediaIntentHandlingInvocationSchema = InvocationSchema

export type PlayMediaIntentHandlingInvocation = Static<
  typeof PlayMediaIntentHandlingInvocationSchema
>

export const PlayMediaMediaItemUnsupportedReasonSchema = Type.Union(
  [
    Type.Literal('loginRequired'),
    Type.Literal('subscriptionRequired'),
    Type.Literal('unsupportedMediaType'),
    Type.Literal('explicitContentSettings'),
    Type.Literal('restrictedContent'),
    Type.Literal('regionRestriction'),
  ],
  { ref: 'PlayMediaMediaItemUnsupportedReason' },
)

export type PlayMediaMediaItemUnsupportedReason = Static<
  typeof PlayMediaMediaItemUnsupportedReasonSchema
>

export const PlayMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type PlayMediaMediaItemResolutionResult = Static<
  typeof PlayMediaMediaItemResolutionResultSchema
>

export const PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveMediaItemsInvocationResponse = Static<
  typeof PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlayShuffledInvocationResponse = Static<
  typeof PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema
>

export const PlaybackQueueLocationResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackQueueLocationResolutionResult = Static<
  typeof PlaybackQueueLocationResolutionResultSchema
>

export const PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponse = Static<
  typeof PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema
>

export const PlaybackRepeatModeResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackRepeatModeResolutionResult = Static<
  typeof PlaybackRepeatModeResolutionResultSchema
>

export const PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponse = Static<
  typeof PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema
>

export const PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveResumePlaybackInvocationResponse = Static<
  typeof PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema
>

export const PlayMediaIntentHandlingInvocationResponseSchema = Type.Union(
  [
    Type.Intersect([
      PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema,
      Type.Object({ method: Type.Literal('PlayMediaIntentHandling.resolveMediaItems') }),
    ]),
    Type.Intersect([
      PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema,
      Type.Object({ method: Type.Literal('PlayMediaIntentHandling.resolvePlayShuffled') }),
    ]),
    Type.Intersect([
      PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema,
      Type.Object({ method: Type.Literal('PlayMediaIntentHandling.resolvePlaybackQueueLocation') }),
    ]),
    Type.Intersect([
      PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema,
      Type.Object({ method: Type.Literal('PlayMediaIntentHandling.resolvePlaybackRepeatMode') }),
    ]),
    Type.Intersect([
      PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema,
      Type.Object({ method: Type.Literal('PlayMediaIntentHandling.resolveResumePlayback') }),
    ]),
    Type.Intersect([
      PlayMediaIntentHandlingHandleInvocationResponseSchema,
      Type.Object({ method: Type.Literal('PlayMediaIntentHandling.handle') }),
    ]),
    Type.Intersect([
      ProtocolExceptionInvocationResponseSchema,
      Type.Object({ method: Type.Literal('ProtocolException') }),
    ]),
  ],
  { ref: 'PlayMediaIntentHandlingInvocationResponse' },
)

export type PlayMediaIntentHandlingInvocationResponse = Static<
  typeof PlayMediaIntentHandlingInvocationResponseSchema
>

export const PlayMediaRequestSchema = Type.Object(
  {
    constraints: ConstraintsSchema,
    userActivity: UserActivitySchema,
    version: Type.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+' }),
  },
  { ref: 'PlayMediaRequest' },
)

export type PlayMediaRequest = Static<typeof PlayMediaRequestSchema>

export const QueueControlMappingSchema = Type.Object(
  { default: PlayMediaControlSchema },
  { ref: 'QueueControlMapping', additionalProperties: PlayMediaControlSchema },
)

export type QueueControlMapping = Static<typeof QueueControlMappingSchema>

export const QueueInsertPointerSchema = Type.Object(
  {
    afterIdentifier: Type.Optional(ContentIdentifierSchema),
    replace: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'QueueInsertPointer' },
)

export type QueueInsertPointer = Static<typeof QueueInsertPointerSchema>

export const QueuePlayPointerSchema = Type.Union([
  Type.Object(
    {
      contentIdentifier: Type.Optional(ContentIdentifierSchema),
      offsetInMillis: Type.Optional(Type.Integer({ examples: [10942] })),
    },
    { ref: 'QueuePlayPointer' },
  ),
  Type.Null(),
])

export type QueuePlayPointer = Static<typeof QueuePlayPointerSchema>

export const QueueSchema = Type.Object(
  {
    content: Type.Array(ContentSchema, { maxItems: 1000 }),
    contentItemsCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    controls: Type.Optional(QueueControlMappingSchema),
    identifier: QueueIdentifierSchema,
    insertPointer: Type.Optional(QueueInsertPointerSchema),
    nextContentUrl: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 2000 }), Type.Null()]),
    ),
    playPointer: Type.Optional(QueuePlayPointerSchema),
    prerollSeconds: Type.Optional(Type.Number()),
    previousContentUrl: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 2000 }), Type.Null()]),
    ),
    skipsRemaining: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    version: Type.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+', maxLength: 25 }),
  },
  { ref: 'Queue' },
)

export type Queue = Static<typeof QueueSchema>

export const QueueActivityReportEventSchema = Type.Union(
  [
    Type.Literal('local.playing.elapsed'),
    Type.Literal('local.playing.paused'),
    Type.Literal('local.playing.continued'),
    Type.Literal('local.playing.scrub'),
    Type.Literal('local.playing.fastForward'),
    Type.Literal('local.playing.fastRewind'),
    Type.Literal('local.playing.transitioned.naturally'),
    Type.Literal('local.playing.transitioned.skip_next'),
    Type.Literal('local.playing.transitioned.skip_previous'),
    Type.Literal('local.playing.transitioned.queue_replaced'),
    Type.Literal('local.stopped.naturally'),
    Type.Literal('local.stopped.skip_past_end'),
    Type.Literal('local.command.like'),
    Type.Literal('local.command.dislike'),
    Type.Literal('local.command.bookmark'),
  ],
  { ref: 'QueueActivityReportEvent' },
)

export type QueueActivityReportEvent = Static<typeof QueueActivityReportEventSchema>

export const UpdateActivityRequestSchema = Type.Object(
  {
    constraints: Type.Optional(ConstraintsSchema),
    nowPlaying: Type.Optional(PlayerContextSchema),
    previouslyPlaying: Type.Optional(PlayerContextSchema),
    report: QueueActivityReportEventSchema,
    timestamp: Type.String({ format: 'date-time' }),
    userActivity: UserActivitySchema,
    version: Type.String({ pattern: '[0-9]+\\.[0-9]+\\.[0-9]+' }),
  },
  { ref: 'UpdateActivityRequest' },
)

export type UpdateActivityRequest = Static<typeof UpdateActivityRequestSchema>

export const UpdateActivityResponseSchema = Type.Object(
  { queue: Type.Optional(QueueSchema), userActivity: Type.Optional(UserActivitySchema) },
  { ref: 'UpdateActivityResponse' },
)

export type UpdateActivityResponse = Static<typeof UpdateActivityResponseSchema>

export const UpdateMediaAffinityIntentSchema = IntentSchema

export type UpdateMediaAffinityIntent = Static<typeof UpdateMediaAffinityIntentSchema>

export const UpdateMediaAffinityIntentResponseCodeSchema = Type.Union(
  [
    Type.Literal('unspecified'),
    Type.Literal('inProgress'),
    Type.Literal('success'),
    Type.Literal('failure'),
    Type.Literal('failureRequiringAppLaunch'),
  ],
  { ref: 'UpdateMediaAffinityIntentResponseCode' },
)

export type UpdateMediaAffinityIntentResponseCode = Static<
  typeof UpdateMediaAffinityIntentResponseCodeSchema
>

export const UpdateMediaAffinityIntentResponseSchema = IntentResponseSchema

export type UpdateMediaAffinityIntentResponse = Static<
  typeof UpdateMediaAffinityIntentResponseSchema
>

export const UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingHandleInvocationResponse = Static<
  typeof UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingInvocationSchema = InvocationSchema

export type UpdateMediaAffinityIntentHandlingInvocation = Static<
  typeof UpdateMediaAffinityIntentHandlingInvocationSchema
>

export const UpdateMediaAffinityMediaItemUnsupportedReasonSchema = Type.Union(
  [
    Type.Literal('loginRequired'),
    Type.Literal('subscriptionRequired'),
    Type.Literal('unsupportedMediaType'),
    Type.Literal('explicitContentSettings'),
  ],
  { ref: 'UpdateMediaAffinityMediaItemUnsupportedReason' },
)

export type UpdateMediaAffinityMediaItemUnsupportedReason = Static<
  typeof UpdateMediaAffinityMediaItemUnsupportedReasonSchema
>

export const UpdateMediaAffinityMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type UpdateMediaAffinityMediaItemResolutionResult = Static<
  typeof UpdateMediaAffinityMediaItemResolutionResultSchema
>

export const UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponse = Static<
  typeof UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponse = Static<
  typeof UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingInvocationResponseSchema = Type.Union(
  [
    Type.Intersect([
      UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema,
      Type.Object({ method: Type.Literal('UpdateMediaAffinityIntentHandling.resolveMediaItems') }),
    ]),
    Type.Intersect([
      UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema,
      Type.Object({
        method: Type.Literal('UpdateMediaAffinityIntentHandling.resolveAffinityType'),
      }),
    ]),
    Type.Intersect([
      UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema,
      Type.Object({ method: Type.Literal('UpdateMediaAffinityIntentHandling.handle') }),
    ]),
    Type.Intersect([
      ProtocolExceptionInvocationResponseSchema,
      Type.Object({ method: Type.Literal('ProtocolException') }),
    ]),
  ],
  { ref: 'UpdateMediaAffinityIntentHandlingInvocationResponse' },
)

export type UpdateMediaAffinityIntentHandlingInvocationResponse = Static<
  typeof UpdateMediaAffinityIntentHandlingInvocationResponseSchema
>
