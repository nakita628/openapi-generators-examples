import * as v from 'valibot'

export const IntentSchema = v.pipe(
  v.object({ class: v.string(), identifier: v.string() }),
  v.metadata({ ref: 'Intent' }),
)

export type Intent = v.InferOutput<typeof IntentSchema>

export const MediaDestinationSchema = v.pipe(
  v.object({ mediaDestinationType: v.picklist(['library', 'playlist']) }),
  v.metadata({ ref: 'MediaDestination' }),
)

export type MediaDestination = v.InferOutput<typeof MediaDestinationSchema>

export const MediaItemTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'MediaItemType' }),
)

export type MediaItemType = v.InferOutput<typeof MediaItemTypeSchema>

export const MediaItemSchema = v.pipe(
  v.object({
    artist: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ readOnly: true })),
    ),
    identifier: v.pipe(v.string(), v.maxCodePoints(250)),
    title: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ readOnly: true })),
    ),
    type: MediaItemTypeSchema,
  }),
  v.metadata({ ref: 'MediaItem' }),
)

export type MediaItem = v.InferOutput<typeof MediaItemSchema>

export const MediaReferenceSchema = v.pipe(
  v.picklist(['unknown', 'currentlyPlaying', 'my']),
  v.metadata({ ref: 'MediaReference' }),
)

export type MediaReference = v.InferOutput<typeof MediaReferenceSchema>

export const ExplicitDateComponentsSchema = v.pipe(
  v.partial(
    v.object({
      calendarIdentifier: v.string(),
      day: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      era: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      hour: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      minute: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      month: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      nanosecond: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      second: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      timeZone: v.string(),
      year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ExplicitDateComponents' }),
)

export type ExplicitDateComponents = v.InferOutput<typeof ExplicitDateComponentsSchema>

export const DateComponentsSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.string(), v.regex(/[0-9]{4}/)),
      v.pipe(v.string(), v.regex(/[0-9]{4}-[0-9]{2}/)),
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ExplicitDateComponentsSchema,
    ]),
    v.metadata({ examples: ['1980'] }),
  ),
  v.metadata({ ref: 'DateComponents' }),
)

export type DateComponents = v.InferOutput<typeof DateComponentsSchema>

export const DateComponentsRangeSchema = v.pipe(
  v.partial(
    v.object({
      endDateComponents: DateComponentsSchema,
      startDateComponents: DateComponentsSchema,
    }),
  ),
  v.metadata({ ref: 'DateComponentsRange' }),
)

export type DateComponentsRange = v.InferOutput<typeof DateComponentsRangeSchema>

export const MediaSortOrderSchema = v.pipe(
  v.picklist([
    'unknown',
    'newest',
    'oldest',
    'best',
    'worst',
    'popular',
    'unpopular',
    'trending',
    'recommended',
  ]),
  v.metadata({ ref: 'MediaSortOrder' }),
)

export type MediaSortOrder = v.InferOutput<typeof MediaSortOrderSchema>

export const MediaSearchSchema = v.pipe(
  v.partial(
    v.object({
      albumName: v.string(),
      artistName: v.string(),
      genreNames: v.array(v.string()),
      mediaIdentifier: v.string(),
      mediaName: v.string(),
      mediaType: MediaItemTypeSchema,
      moodNames: v.array(v.string()),
      reference: MediaReferenceSchema,
      releaseDate: DateComponentsRangeSchema,
      sortOrder: MediaSortOrderSchema,
    }),
  ),
  v.metadata({ ref: 'MediaSearch' }),
)

export type MediaSearch = v.InferOutput<typeof MediaSearchSchema>

export const AddMediaIntentSchema = IntentSchema

export type AddMediaIntent = v.InferOutput<typeof AddMediaIntentSchema>

export const ServiceDebugReferenceSchema = v.pipe(
  v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
  v.metadata({ ref: 'ServiceDebugReference' }),
)

export type ServiceDebugReference = v.InferOutput<typeof ServiceDebugReferenceSchema>

export const ExecutionMetricsSchema = v.pipe(
  v.partial(
    v.object({
      completed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      duration: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      received: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ExecutionMetrics' }),
)

export type ExecutionMetrics = v.InferOutput<typeof ExecutionMetricsSchema>

export const InvocationResponseSchema = v.pipe(
  v.object({
    debug: v.optional(ServiceDebugReferenceSchema),
    method: v.string(),
    metrics: v.optional(ExecutionMetricsSchema),
    result: v.nullable(v.object({})),
  }),
  v.metadata({ ref: 'InvocationResponse' }),
)

export type InvocationResponse = v.InferOutput<typeof InvocationResponseSchema>

export const UserActivitySchema = v.pipe(
  v.nullable(
    v.object({
      activityType: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(250)),
        v.metadata({ examples: ['com.mediastreamingservice.playmedia'] }),
      ),
      persistentIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
      title: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
      userInfo: v.optional(v.object({})),
      version: v.pipe(v.string(), v.regex(/[0-9]+\.[0-9]+\.[0-9]+/), v.maxCodePoints(25)),
    }),
  ),
  v.metadata({ ref: 'UserActivity' }),
)

export type UserActivity = v.InferOutput<typeof UserActivitySchema>

export const IntentResponseSchema = v.pipe(
  v.object({ class: v.string(), userActivity: UserActivitySchema }),
  v.metadata({ ref: 'IntentResponse' }),
)

export type IntentResponse = v.InferOutput<typeof IntentResponseSchema>

export const AddMediaIntentResponseCodeSchema = v.pipe(
  v.picklist([
    'unspecified',
    'ready',
    'inProgress',
    'success',
    'failure',
    'failureRequiringAppLaunch',
  ]),
  v.metadata({ ref: 'AddMediaIntentResponseCode' }),
)

export type AddMediaIntentResponseCode = v.InferOutput<typeof AddMediaIntentResponseCodeSchema>

export const AddMediaIntentResponseSchema = IntentResponseSchema

export type AddMediaIntentResponse = v.InferOutput<typeof AddMediaIntentResponseSchema>

export const AddMediaIntentHandlingConfirmInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingConfirmInvocationResponse = v.InferOutput<
  typeof AddMediaIntentHandlingConfirmInvocationResponseSchema
>

export const AddMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingHandleInvocationResponse = v.InferOutput<
  typeof AddMediaIntentHandlingHandleInvocationResponseSchema
>

export const ConstraintsSchema = v.pipe(
  v.object({
    allowExplicitContent: v.optional(v.boolean(), true),
    maximumQueueSegmentItemCount: v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(4294967295),
        v.minValue(50),
        v.maxValue(1000),
      ),
      1000,
    ),
    updateUserTasteProfile: v.optional(v.boolean(), true),
  }),
  v.metadata({ ref: 'Constraints' }),
)

export type Constraints = v.InferOutput<typeof ConstraintsSchema>

export const ContentIdentifierSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
    v.metadata({ examples: ['j15f8A3cuU0GG'] }),
  ),
  v.metadata({ ref: 'ContentIdentifier' }),
)

export type ContentIdentifier = v.InferOutput<typeof ContentIdentifierSchema>

export const QueueIdentifierSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.metadata({ examples: ['u104823q8201'] }),
  ),
  v.metadata({ ref: 'QueueIdentifier' }),
)

export type QueueIdentifier = v.InferOutput<typeof QueueIdentifierSchema>

export const PlayerContextSchema = v.pipe(
  v.object({
    activityIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    contentIdentifier: v.optional(ContentIdentifierSchema),
    offsetInMillis: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10942] }),
      ),
    ),
    playbackSpeed: v.optional(v.number(), 1),
    queueIdentifier: v.optional(QueueIdentifierSchema),
  }),
  v.metadata({ ref: 'PlayerContext' }),
)

export type PlayerContext = v.InferOutput<typeof PlayerContextSchema>

export const SessionSchema = v.pipe(
  v.object({
    constraints: ConstraintsSchema,
    deadline: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    identifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    playerContext: v.optional(PlayerContextSchema),
    requested: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    version: v.pipe(v.string(), v.regex(/[0-9]+\.[0-9]+\.[0-9]+/)),
  }),
  v.metadata({ ref: 'Session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const InvocationSchema = v.pipe(
  v.object({
    method: v.string(),
    params: v.nullable(v.object({})),
    session: v.optional(SessionSchema),
  }),
  v.metadata({ ref: 'Invocation' }),
)

export type Invocation = v.InferOutput<typeof InvocationSchema>

export const AddMediaIntentHandlingInvocationSchema = InvocationSchema

export type AddMediaIntentHandlingInvocation = v.InferOutput<
  typeof AddMediaIntentHandlingInvocationSchema
>

export const IntentResolutionResultSchema = v.pipe(
  v.object({
    class: v.string(),
    needsValue: v.optional(v.object({})),
    notRequired: v.optional(v.object({})),
    unsupported: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'IntentResolutionResult' }),
)

export type IntentResolutionResult = v.InferOutput<typeof IntentResolutionResultSchema>

export const AddMediaMediaItemUnsupportedReasonSchema = v.pipe(
  v.picklist([
    'loginRequired',
    'subscriptionRequired',
    'unsupportedMediaType',
    'explicitContentSettings',
    'restrictedContent',
    'regionRestriction',
  ]),
  v.metadata({ ref: 'AddMediaMediaItemUnsupportedReason' }),
)

export type AddMediaMediaItemUnsupportedReason = v.InferOutput<
  typeof AddMediaMediaItemUnsupportedReasonSchema
>

export const AddMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaItemResolutionResult = v.InferOutput<
  typeof AddMediaMediaItemResolutionResultSchema
>

export const AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaItemsInvocationResponse = v.InferOutput<
  typeof AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const AddMediaMediaDestinationUnsupportedReasonSchema = v.pipe(
  v.picklist(['playlistNameNotFound', 'playlistNotEditable']),
  v.metadata({ ref: 'AddMediaMediaDestinationUnsupportedReason' }),
)

export type AddMediaMediaDestinationUnsupportedReason = v.InferOutput<
  typeof AddMediaMediaDestinationUnsupportedReasonSchema
>

export const AddMediaMediaDestinationResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaDestinationResolutionResult = v.InferOutput<
  typeof AddMediaMediaDestinationResolutionResultSchema
>

export const AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaDestinationInvocationResponse = v.InferOutput<
  typeof AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema
>

export const ProtocolExceptionReasonSchema = v.pipe(
  v.picklist([
    'unsupported',
    'unauthorized',
    'unexpected',
    'invalid',
    'unparseable',
    'deprecated',
    'internal',
    'complex',
    'busy',
  ]),
  v.metadata({ ref: 'ProtocolExceptionReason' }),
)

export type ProtocolExceptionReason = v.InferOutput<typeof ProtocolExceptionReasonSchema>

export const ProtocolExceptionSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    methodIndex: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
    methodName: v.optional(v.string()),
    reason: ProtocolExceptionReasonSchema,
    retryWithDelay: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      -1,
    ),
    trace: v.optional(v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(1000))), v.maxLength(64))),
  }),
  v.metadata({ ref: 'ProtocolException' }),
)

export type ProtocolException = v.InferOutput<typeof ProtocolExceptionSchema>

export const ProtocolExceptionInvocationResponseSchema = InvocationResponseSchema

export type ProtocolExceptionInvocationResponse = v.InferOutput<
  typeof ProtocolExceptionInvocationResponseSchema
>

export const AddMediaIntentHandlingInvocationResponseSchema = v.pipe(
  v.union([
    v.intersect([
      AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema,
      v.object({ method: v.literal('AddMediaIntentHandling.resolveMediaItems') }),
    ]),
    v.intersect([
      AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema,
      v.object({ method: v.literal('AddMediaIntentHandling.resolveMediaDestination') }),
    ]),
    v.intersect([
      AddMediaIntentHandlingConfirmInvocationResponseSchema,
      v.object({ method: v.literal('AddMediaIntentHandling.confirm') }),
    ]),
    v.intersect([
      AddMediaIntentHandlingHandleInvocationResponseSchema,
      v.object({ method: v.literal('AddMediaIntentHandling.handle') }),
    ]),
    v.intersect([
      ProtocolExceptionInvocationResponseSchema,
      v.object({ method: v.literal('ProtocolException') }),
    ]),
  ]),
  v.metadata({ ref: 'AddMediaIntentHandlingInvocationResponse' }),
)

export type AddMediaIntentHandlingInvocationResponse = v.InferOutput<
  typeof AddMediaIntentHandlingInvocationResponseSchema
>

export const BooleanResolutionResultSchema = IntentResolutionResultSchema

export type BooleanResolutionResult = v.InferOutput<typeof BooleanResolutionResultSchema>

export const ContentAttributesSchema = v.pipe(
  v.partial(
    v.object({
      albumName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(250)),
        v.metadata({ examples: ['Blood On the Tracks'] }),
      ),
      artistName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.metadata({ examples: ['Bob Dylan'] }),
      ),
      artwork: v.partial(v.object({ url: v.pipe(v.string(), v.maxCodePoints(2000)) })),
      composerName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(250)),
        v.metadata({ examples: ['B. Dylan'] }),
      ),
      durationInMillis: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      genreNames: v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(250))), v.maxLength(30)),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(250)),
        v.metadata({ examples: ['Tangled Up In Blue'] }),
      ),
      trackNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ContentAttributes' }),
)

export type ContentAttributes = v.InferOutput<typeof ContentAttributesSchema>

export const ContentSchema = v.pipe(
  v.object({
    attributes: v.optional(ContentAttributesSchema),
    control: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['song'] })),
    identifier: ContentIdentifierSchema,
    isLive: v.optional(v.boolean()),
    playIndex: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
    ),
    url: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
  }),
  v.metadata({ ref: 'Content' }),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const ExtensionEndpointConfigSchema = v.pipe(
  v.partial(
    v.object({
      hdr: v.object({}),
      url: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000)),
    }),
  ),
  v.metadata({ ref: 'ExtensionEndpointConfig' }),
)

export type ExtensionEndpointConfig = v.InferOutput<typeof ExtensionEndpointConfigSchema>

export const ExtensionConfigSchema = v.pipe(
  v.object({
    hdr: v.optional(
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [{ 'x-client-type': 'headless', 'x-service-affinity': 'cluster1' }],
        }),
      ),
    ),
    intent: v.object({
      addMedia: v.optional(ExtensionEndpointConfigSchema),
      hdr: v.optional(
        v.pipe(v.object({}), v.metadata({ examples: [{ 'x-service-affinity': 'intent2' }] })),
      ),
      playMedia: ExtensionEndpointConfigSchema,
      updateMediaAffinity: v.optional(ExtensionEndpointConfigSchema),
    }),
    media: v.partial(
      v.object({
        queues: v.partial(
          v.object({
            hdr: v.pipe(
              v.object({}),
              v.metadata({
                examples: [{ 'x-content-min-ttl': 1200, 'x-media-catalog-region': 'en_US' }],
              }),
            ),
            playMedia: v.object({
              hdr: v.optional(
                v.pipe(v.object({}), v.metadata({ examples: [{ 'x-headless-client': true }] })),
              ),
              url: v.optional(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                '/queues/playMedia',
              ),
            }),
            updateActivity: v.object({
              hdr: v.optional(v.object({})),
              url: v.optional(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                '/queues/updateActivity',
              ),
            }),
          }),
        ),
      }),
    ),
    url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.metadata({ examples: ['/v2'] }),
      ),
    ),
    version: v.pipe(
      v.pipe(v.string(), v.regex(/([0-9]+[.]){2}[0-9]+/)),
      v.metadata({ examples: ['1.0.0'] }),
    ),
  }),
  v.metadata({ ref: 'ExtensionConfig' }),
)

export type ExtensionConfig = v.InferOutput<typeof ExtensionConfigSchema>

export const ExtensionConfigTagSchema = v.pipe(
  v.pipe(v.string(), v.regex(/["][ -~]{1000}["]/), v.maxCodePoints(1002)),
  v.metadata({ ref: 'ExtensionConfigTag' }),
)

export type ExtensionConfigTag = v.InferOutput<typeof ExtensionConfigTagSchema>

export const MediaAffinityTypeSchema = v.pipe(
  v.picklist(['unknown', 'like', 'dislike']),
  v.metadata({ ref: 'MediaAffinityType' }),
)

export type MediaAffinityType = v.InferOutput<typeof MediaAffinityTypeSchema>

export const MediaAffinityTypeResolutionResultSchema = IntentResolutionResultSchema

export type MediaAffinityTypeResolutionResult = v.InferOutput<
  typeof MediaAffinityTypeResolutionResultSchema
>

export const MediaDestinationLibrarySchema = MediaDestinationSchema

export type MediaDestinationLibrary = v.InferOutput<typeof MediaDestinationLibrarySchema>

export const MediaDestinationPlaylistSchema = MediaDestinationSchema

export type MediaDestinationPlaylist = v.InferOutput<typeof MediaDestinationPlaylistSchema>

export const PlayMediaControlActivitySchema = v.pipe(
  v.object({
    playElapsed: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(5)),
    ),
    playElapsedInterval: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(5)),
    ),
    playPaused: v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(4294967295),
        v.minValue(5),
        v.maxValue(60),
      ),
      5,
    ),
  }),
  v.metadata({ ref: 'PlayMediaControlActivity' }),
)

export type PlayMediaControlActivity = v.InferOutput<typeof PlayMediaControlActivitySchema>

export const PlayMediaControlCommandSetSchema = v.pipe(
  v.partial(
    v.object({
      bookmarkTrack: v.boolean(),
      dislikeTrack: v.boolean(),
      likeTrack: v.boolean(),
      nextTrack: v.boolean(),
      preferSkipBackward: v.boolean(),
      preferSkipForward: v.boolean(),
      previousTrack: v.boolean(),
      seekToPlaybackPosition: v.boolean(),
      skipBackward: v.boolean(),
      skipForward: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'PlayMediaControlCommandSet' }),
)

export type PlayMediaControlCommandSet = v.InferOutput<typeof PlayMediaControlCommandSetSchema>

export const PlayMediaControlSchemeSchema = v.pipe(
  v.picklist([
    'custom',
    'onDemand',
    'internetRadio',
    'liveStreaming',
    'audioBook',
    'podcast',
    'advertisement',
  ]),
  v.metadata({ ref: 'PlayMediaControlScheme' }),
)

export type PlayMediaControlScheme = v.InferOutput<typeof PlayMediaControlSchemeSchema>

export const PlayMediaControlSchema = v.pipe(
  v.object({
    activity: v.optional(PlayMediaControlActivitySchema),
    commands: v.optional(PlayMediaControlCommandSetSchema),
    scheme: PlayMediaControlSchemeSchema,
  }),
  v.metadata({ ref: 'PlayMediaControl' }),
)

export type PlayMediaControl = v.InferOutput<typeof PlayMediaControlSchema>

export const PlaybackQueueLocationSchema = v.pipe(
  v.picklist(['unknown', 'now', 'next', 'later']),
  v.metadata({ ref: 'PlaybackQueueLocation' }),
)

export type PlaybackQueueLocation = v.InferOutput<typeof PlaybackQueueLocationSchema>

export const PlaybackRepeatModeSchema = v.pipe(
  v.picklist(['unknown', 'none', 'all', 'one']),
  v.metadata({ ref: 'PlaybackRepeatMode' }),
)

export type PlaybackRepeatMode = v.InferOutput<typeof PlaybackRepeatModeSchema>

export const PlayMediaIntentSchema = IntentSchema

export type PlayMediaIntent = v.InferOutput<typeof PlayMediaIntentSchema>

export const PlayMediaIntentResponseCodeSchema = v.pipe(
  v.picklist([
    'unspecified',
    'success',
    'failure',
    'failureRequiringAppLaunch',
    'failureUnknownMediaType',
    'failureNoUnplayedContent',
    'failureRestrictedContent',
  ]),
  v.metadata({ ref: 'PlayMediaIntentResponseCode' }),
)

export type PlayMediaIntentResponseCode = v.InferOutput<typeof PlayMediaIntentResponseCodeSchema>

export const PlayMediaIntentResponseSchema = IntentResponseSchema

export type PlayMediaIntentResponse = v.InferOutput<typeof PlayMediaIntentResponseSchema>

export const PlayMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type PlayMediaIntentHandlingHandleInvocationResponse = v.InferOutput<
  typeof PlayMediaIntentHandlingHandleInvocationResponseSchema
>

export const PlayMediaIntentHandlingInvocationSchema = InvocationSchema

export type PlayMediaIntentHandlingInvocation = v.InferOutput<
  typeof PlayMediaIntentHandlingInvocationSchema
>

export const PlayMediaMediaItemUnsupportedReasonSchema = v.pipe(
  v.picklist([
    'loginRequired',
    'subscriptionRequired',
    'unsupportedMediaType',
    'explicitContentSettings',
    'restrictedContent',
    'regionRestriction',
  ]),
  v.metadata({ ref: 'PlayMediaMediaItemUnsupportedReason' }),
)

export type PlayMediaMediaItemUnsupportedReason = v.InferOutput<
  typeof PlayMediaMediaItemUnsupportedReasonSchema
>

export const PlayMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type PlayMediaMediaItemResolutionResult = v.InferOutput<
  typeof PlayMediaMediaItemResolutionResultSchema
>

export const PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveMediaItemsInvocationResponse = v.InferOutput<
  typeof PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlayShuffledInvocationResponse = v.InferOutput<
  typeof PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema
>

export const PlaybackQueueLocationResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackQueueLocationResolutionResult = v.InferOutput<
  typeof PlaybackQueueLocationResolutionResultSchema
>

export const PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponse = v.InferOutput<
  typeof PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema
>

export const PlaybackRepeatModeResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackRepeatModeResolutionResult = v.InferOutput<
  typeof PlaybackRepeatModeResolutionResultSchema
>

export const PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponse = v.InferOutput<
  typeof PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema
>

export const PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveResumePlaybackInvocationResponse = v.InferOutput<
  typeof PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema
>

export const PlayMediaIntentHandlingInvocationResponseSchema = v.pipe(
  v.union([
    v.intersect([
      PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema,
      v.object({ method: v.literal('PlayMediaIntentHandling.resolveMediaItems') }),
    ]),
    v.intersect([
      PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema,
      v.object({ method: v.literal('PlayMediaIntentHandling.resolvePlayShuffled') }),
    ]),
    v.intersect([
      PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema,
      v.object({ method: v.literal('PlayMediaIntentHandling.resolvePlaybackQueueLocation') }),
    ]),
    v.intersect([
      PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema,
      v.object({ method: v.literal('PlayMediaIntentHandling.resolvePlaybackRepeatMode') }),
    ]),
    v.intersect([
      PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema,
      v.object({ method: v.literal('PlayMediaIntentHandling.resolveResumePlayback') }),
    ]),
    v.intersect([
      PlayMediaIntentHandlingHandleInvocationResponseSchema,
      v.object({ method: v.literal('PlayMediaIntentHandling.handle') }),
    ]),
    v.intersect([
      ProtocolExceptionInvocationResponseSchema,
      v.object({ method: v.literal('ProtocolException') }),
    ]),
  ]),
  v.metadata({ ref: 'PlayMediaIntentHandlingInvocationResponse' }),
)

export type PlayMediaIntentHandlingInvocationResponse = v.InferOutput<
  typeof PlayMediaIntentHandlingInvocationResponseSchema
>

export const PlayMediaRequestSchema = v.pipe(
  v.object({
    constraints: ConstraintsSchema,
    userActivity: UserActivitySchema,
    version: v.pipe(v.string(), v.regex(/[0-9]+\.[0-9]+\.[0-9]+/)),
  }),
  v.metadata({ ref: 'PlayMediaRequest' }),
)

export type PlayMediaRequest = v.InferOutput<typeof PlayMediaRequestSchema>

export const QueueControlMappingSchema = v.pipe(
  v.pipe(
    v.looseObject({ default: PlayMediaControlSchema }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['default'].includes(key) || v.safeParse(PlayMediaControlSchema, value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'QueueControlMapping' }),
)

export type QueueControlMapping = v.InferOutput<typeof QueueControlMappingSchema>

export const QueueInsertPointerSchema = v.pipe(
  v.object({
    afterIdentifier: v.optional(ContentIdentifierSchema),
    replace: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'QueueInsertPointer' }),
)

export type QueueInsertPointer = v.InferOutput<typeof QueueInsertPointerSchema>

export const QueuePlayPointerSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        contentIdentifier: ContentIdentifierSchema,
        offsetInMillis: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [10942] }),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'QueuePlayPointer' }),
)

export type QueuePlayPointer = v.InferOutput<typeof QueuePlayPointerSchema>

export const QueueSchema = v.pipe(
  v.object({
    content: v.pipe(v.array(ContentSchema), v.maxLength(1000)),
    contentItemsCount: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
    ),
    controls: v.optional(QueueControlMappingSchema),
    identifier: QueueIdentifierSchema,
    insertPointer: v.optional(QueueInsertPointerSchema),
    nextContentUrl: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
    ),
    playPointer: v.optional(QueuePlayPointerSchema),
    prerollSeconds: v.optional(v.number()),
    previousContentUrl: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
    ),
    skipsRemaining: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
    ),
    version: v.pipe(v.string(), v.regex(/[0-9]+\.[0-9]+\.[0-9]+/), v.maxCodePoints(25)),
  }),
  v.metadata({ ref: 'Queue' }),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const QueueActivityReportEventSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'QueueActivityReportEvent' }),
)

export type QueueActivityReportEvent = v.InferOutput<typeof QueueActivityReportEventSchema>

export const UpdateActivityRequestSchema = v.pipe(
  v.object({
    constraints: v.optional(ConstraintsSchema),
    nowPlaying: v.optional(PlayerContextSchema),
    previouslyPlaying: v.optional(PlayerContextSchema),
    report: QueueActivityReportEventSchema,
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userActivity: UserActivitySchema,
    version: v.pipe(v.string(), v.regex(/[0-9]+\.[0-9]+\.[0-9]+/)),
  }),
  v.metadata({ ref: 'UpdateActivityRequest' }),
)

export type UpdateActivityRequest = v.InferOutput<typeof UpdateActivityRequestSchema>

export const UpdateActivityResponseSchema = v.pipe(
  v.partial(v.object({ queue: QueueSchema, userActivity: UserActivitySchema })),
  v.metadata({ ref: 'UpdateActivityResponse' }),
)

export type UpdateActivityResponse = v.InferOutput<typeof UpdateActivityResponseSchema>

export const UpdateMediaAffinityIntentSchema = IntentSchema

export type UpdateMediaAffinityIntent = v.InferOutput<typeof UpdateMediaAffinityIntentSchema>

export const UpdateMediaAffinityIntentResponseCodeSchema = v.pipe(
  v.picklist(['unspecified', 'inProgress', 'success', 'failure', 'failureRequiringAppLaunch']),
  v.metadata({ ref: 'UpdateMediaAffinityIntentResponseCode' }),
)

export type UpdateMediaAffinityIntentResponseCode = v.InferOutput<
  typeof UpdateMediaAffinityIntentResponseCodeSchema
>

export const UpdateMediaAffinityIntentResponseSchema = IntentResponseSchema

export type UpdateMediaAffinityIntentResponse = v.InferOutput<
  typeof UpdateMediaAffinityIntentResponseSchema
>

export const UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingHandleInvocationResponse = v.InferOutput<
  typeof UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingInvocationSchema = InvocationSchema

export type UpdateMediaAffinityIntentHandlingInvocation = v.InferOutput<
  typeof UpdateMediaAffinityIntentHandlingInvocationSchema
>

export const UpdateMediaAffinityMediaItemUnsupportedReasonSchema = v.pipe(
  v.picklist([
    'loginRequired',
    'subscriptionRequired',
    'unsupportedMediaType',
    'explicitContentSettings',
  ]),
  v.metadata({ ref: 'UpdateMediaAffinityMediaItemUnsupportedReason' }),
)

export type UpdateMediaAffinityMediaItemUnsupportedReason = v.InferOutput<
  typeof UpdateMediaAffinityMediaItemUnsupportedReasonSchema
>

export const UpdateMediaAffinityMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type UpdateMediaAffinityMediaItemResolutionResult = v.InferOutput<
  typeof UpdateMediaAffinityMediaItemResolutionResultSchema
>

export const UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponse = v.InferOutput<
  typeof UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponse = v.InferOutput<
  typeof UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingInvocationResponseSchema = v.pipe(
  v.union([
    v.intersect([
      UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema,
      v.object({ method: v.literal('UpdateMediaAffinityIntentHandling.resolveMediaItems') }),
    ]),
    v.intersect([
      UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema,
      v.object({ method: v.literal('UpdateMediaAffinityIntentHandling.resolveAffinityType') }),
    ]),
    v.intersect([
      UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema,
      v.object({ method: v.literal('UpdateMediaAffinityIntentHandling.handle') }),
    ]),
    v.intersect([
      ProtocolExceptionInvocationResponseSchema,
      v.object({ method: v.literal('ProtocolException') }),
    ]),
  ]),
  v.metadata({ ref: 'UpdateMediaAffinityIntentHandlingInvocationResponse' }),
)

export type UpdateMediaAffinityIntentHandlingInvocationResponse = v.InferOutput<
  typeof UpdateMediaAffinityIntentHandlingInvocationResponseSchema
>
