import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IntentSchema = Schema.Struct({ class: Schema.String, identifier: Schema.String })

export type Intent = Schema.Schema.Type<typeof IntentSchema>

export const MediaDestinationSchema = Schema.Struct({
  mediaDestinationType: Schema.Literals(['library', 'playlist']),
})

export type MediaDestination = Schema.Schema.Type<typeof MediaDestinationSchema>

export const MediaItemTypeSchema = Schema.Literals([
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
])

export type MediaItemType = Schema.Schema.Type<typeof MediaItemTypeSchema>

export const MediaItemSchema = Schema.Struct({
  artist: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ readOnly: true }),
  ),
  identifier: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ readOnly: true }),
  ),
  type: MediaItemTypeSchema,
})

export type MediaItem = Schema.Schema.Type<typeof MediaItemSchema>

export const MediaReferenceSchema = Schema.Literals(['unknown', 'currentlyPlaying', 'my'])

export type MediaReference = Schema.Schema.Type<typeof MediaReferenceSchema>

export const ExplicitDateComponentsSchema = Schema.Struct({
  calendarIdentifier: Schema.optionalKey(Schema.String),
  day: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  era: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  hour: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  minute: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  month: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  nanosecond: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  second: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  timeZone: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ExplicitDateComponents = Schema.Schema.Type<typeof ExplicitDateComponentsSchema>

export const DateComponentsSchema = Schema.Union([
  Schema.String.check(Schema.isPattern(/[0-9]{4}/)),
  Schema.String.check(Schema.isPattern(/[0-9]{4}-[0-9]{2}/)),
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  ExplicitDateComponentsSchema,
]).annotate({ jsonSchemaExamples: ['1980'] })

export type DateComponents = Schema.Schema.Type<typeof DateComponentsSchema>

export const DateComponentsRangeSchema = Schema.Struct({
  endDateComponents: Schema.optionalKey(DateComponentsSchema),
  startDateComponents: Schema.optionalKey(DateComponentsSchema),
})

export type DateComponentsRange = Schema.Schema.Type<typeof DateComponentsRangeSchema>

export const MediaSortOrderSchema = Schema.Literals([
  'unknown',
  'newest',
  'oldest',
  'best',
  'worst',
  'popular',
  'unpopular',
  'trending',
  'recommended',
])

export type MediaSortOrder = Schema.Schema.Type<typeof MediaSortOrderSchema>

export const MediaSearchSchema = Schema.Struct({
  albumName: Schema.optionalKey(Schema.String),
  artistName: Schema.optionalKey(Schema.String),
  genreNames: Schema.optionalKey(Schema.Array(Schema.String)),
  mediaIdentifier: Schema.optionalKey(Schema.String),
  mediaName: Schema.optionalKey(Schema.String),
  mediaType: Schema.optionalKey(MediaItemTypeSchema),
  moodNames: Schema.optionalKey(Schema.Array(Schema.String)),
  reference: Schema.optionalKey(MediaReferenceSchema),
  releaseDate: Schema.optionalKey(DateComponentsRangeSchema),
  sortOrder: Schema.optionalKey(MediaSortOrderSchema),
})

export type MediaSearch = Schema.Schema.Type<typeof MediaSearchSchema>

export const AddMediaIntentSchema = IntentSchema

export type AddMediaIntent = Schema.Schema.Type<typeof AddMediaIntentSchema>

export const ServiceDebugReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.makeFilter((input) => [...input].length <= 2000, {
    expected: 'a string of at most 2000 characters',
  }),
)

export type ServiceDebugReference = Schema.Schema.Type<typeof ServiceDebugReferenceSchema>

export const ExecutionMetricsSchema = Schema.Struct({
  completed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  received: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ExecutionMetrics = Schema.Schema.Type<typeof ExecutionMetricsSchema>

export const InvocationResponseSchema = Schema.Struct({
  debug: Schema.optionalKey(ServiceDebugReferenceSchema),
  method: Schema.String,
  metrics: Schema.optionalKey(ExecutionMetricsSchema),
  result: Schema.NullOr(Schema.Struct({})),
})

export type InvocationResponse = Schema.Schema.Type<typeof InvocationResponseSchema>

export const UserActivitySchema = Schema.NullOr(
  Schema.Struct({
    activityType: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['com.mediastreamingservice.playmedia'] }),
    persistentIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
    title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
    userInfo: Schema.optionalKey(Schema.Struct({})),
    version: Schema.String.check(
      Schema.isPattern(/[0-9]+\.[0-9]+\.[0-9]+/),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  }),
)

export type UserActivity = Schema.Schema.Type<typeof UserActivitySchema>

export const IntentResponseSchema = Schema.Struct({
  class: Schema.String,
  userActivity: UserActivitySchema,
})

export type IntentResponse = Schema.Schema.Type<typeof IntentResponseSchema>

export const AddMediaIntentResponseCodeSchema = Schema.Literals([
  'unspecified',
  'ready',
  'inProgress',
  'success',
  'failure',
  'failureRequiringAppLaunch',
])

export type AddMediaIntentResponseCode = Schema.Schema.Type<typeof AddMediaIntentResponseCodeSchema>

export const AddMediaIntentResponseSchema = IntentResponseSchema

export type AddMediaIntentResponse = Schema.Schema.Type<typeof AddMediaIntentResponseSchema>

export const AddMediaIntentHandlingConfirmInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingConfirmInvocationResponse = Schema.Schema.Type<
  typeof AddMediaIntentHandlingConfirmInvocationResponseSchema
>

export const AddMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingHandleInvocationResponse = Schema.Schema.Type<
  typeof AddMediaIntentHandlingHandleInvocationResponseSchema
>

export const ConstraintsSchema = Schema.Struct({
  allowExplicitContent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  maximumQueueSegmentItemCount: Schema.Number.check(
    Schema.isUint32(),
    Schema.isGreaterThanOrEqualTo(50),
    Schema.isLessThanOrEqualTo(1000),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
  updateUserTasteProfile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

export type Constraints = Schema.Schema.Type<typeof ConstraintsSchema>

export const ContentIdentifierSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1000, {
    expected: 'a string of at most 1000 characters',
  }),
).annotate({ jsonSchemaExamples: ['j15f8A3cuU0GG'] })

export type ContentIdentifier = Schema.Schema.Type<typeof ContentIdentifierSchema>

export const QueueIdentifierSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ jsonSchemaExamples: ['u104823q8201'] })

export type QueueIdentifier = Schema.Schema.Type<typeof QueueIdentifierSchema>

export const PlayerContextSchema = Schema.Struct({
  activityIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  contentIdentifier: Schema.optionalKey(ContentIdentifierSchema),
  offsetInMillis: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [10942] }),
  ),
  playbackSpeed: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  queueIdentifier: Schema.optionalKey(QueueIdentifierSchema),
})

export type PlayerContext = Schema.Schema.Type<typeof PlayerContextSchema>

export const SessionSchema = Schema.Struct({
  constraints: ConstraintsSchema,
  deadline: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  identifier: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  playerContext: Schema.optionalKey(PlayerContextSchema),
  requested: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  version: Schema.String.check(Schema.isPattern(/[0-9]+\.[0-9]+\.[0-9]+/)),
})

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const InvocationSchema = Schema.Struct({
  method: Schema.String,
  params: Schema.NullOr(Schema.Struct({})),
  session: Schema.optionalKey(SessionSchema),
})

export type Invocation = Schema.Schema.Type<typeof InvocationSchema>

export const AddMediaIntentHandlingInvocationSchema = InvocationSchema

export type AddMediaIntentHandlingInvocation = Schema.Schema.Type<
  typeof AddMediaIntentHandlingInvocationSchema
>

export const IntentResolutionResultSchema = Schema.Struct({
  class: Schema.String,
  needsValue: Schema.optionalKey(Schema.Struct({})),
  notRequired: Schema.optionalKey(Schema.Struct({})),
  unsupported: Schema.optionalKey(Schema.Struct({})),
})

export type IntentResolutionResult = Schema.Schema.Type<typeof IntentResolutionResultSchema>

export const AddMediaMediaItemUnsupportedReasonSchema = Schema.Literals([
  'loginRequired',
  'subscriptionRequired',
  'unsupportedMediaType',
  'explicitContentSettings',
  'restrictedContent',
  'regionRestriction',
])

export type AddMediaMediaItemUnsupportedReason = Schema.Schema.Type<
  typeof AddMediaMediaItemUnsupportedReasonSchema
>

export const AddMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaItemResolutionResult = Schema.Schema.Type<
  typeof AddMediaMediaItemResolutionResultSchema
>

export const AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaItemsInvocationResponse = Schema.Schema.Type<
  typeof AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const AddMediaMediaDestinationUnsupportedReasonSchema = Schema.Literals([
  'playlistNameNotFound',
  'playlistNotEditable',
])

export type AddMediaMediaDestinationUnsupportedReason = Schema.Schema.Type<
  typeof AddMediaMediaDestinationUnsupportedReasonSchema
>

export const AddMediaMediaDestinationResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaDestinationResolutionResult = Schema.Schema.Type<
  typeof AddMediaMediaDestinationResolutionResultSchema
>

export const AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaDestinationInvocationResponse = Schema.Schema.Type<
  typeof AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema
>

export const ProtocolExceptionReasonSchema = Schema.Literals([
  'unsupported',
  'unauthorized',
  'unexpected',
  'invalid',
  'unparseable',
  'deprecated',
  'internal',
  'complex',
  'busy',
])

export type ProtocolExceptionReason = Schema.Schema.Type<typeof ProtocolExceptionReasonSchema>

export const ProtocolExceptionSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  methodIndex: Schema.optionalKey(Schema.Number.check(Schema.isUint32())),
  methodName: Schema.optionalKey(Schema.String),
  reason: ProtocolExceptionReasonSchema,
  retryWithDelay: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(-1))),
  trace: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).check(Schema.isMaxLength(64)),
  ),
})

export type ProtocolException = Schema.Schema.Type<typeof ProtocolExceptionSchema>

export const ProtocolExceptionInvocationResponseSchema = InvocationResponseSchema

export type ProtocolExceptionInvocationResponse = Schema.Schema.Type<
  typeof ProtocolExceptionInvocationResponseSchema
>

export const AddMediaIntentHandlingInvocationResponseSchema = Schema.Union([
  (() => {
    const M0 = AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
    const M1 = Schema.Struct({ method: Schema.Literal('AddMediaIntentHandling.resolveMediaItems') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema
    const M1 = Schema.Struct({
      method: Schema.Literal('AddMediaIntentHandling.resolveMediaDestination'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AddMediaIntentHandlingConfirmInvocationResponseSchema
    const M1 = Schema.Struct({ method: Schema.Literal('AddMediaIntentHandling.confirm') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AddMediaIntentHandlingHandleInvocationResponseSchema
    const M1 = Schema.Struct({ method: Schema.Literal('AddMediaIntentHandling.handle') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ProtocolExceptionInvocationResponseSchema
    const M1 = Schema.Struct({ method: Schema.Literal('ProtocolException') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type AddMediaIntentHandlingInvocationResponse = Schema.Schema.Type<
  typeof AddMediaIntentHandlingInvocationResponseSchema
>

export const BooleanResolutionResultSchema = IntentResolutionResultSchema

export type BooleanResolutionResult = Schema.Schema.Type<typeof BooleanResolutionResultSchema>

export const ContentAttributesSchema = Schema.Struct({
  albumName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Blood On the Tracks'] }),
  ),
  artistName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Bob Dylan'] }),
  ),
  artwork: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2000, {
            expected: 'a string of at most 2000 characters',
          }),
        ),
      ),
    }),
  ),
  composerName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['B. Dylan'] }),
  ),
  durationInMillis: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  genreNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).check(Schema.isMaxLength(30)),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Tangled Up In Blue'] }),
  ),
  trackNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type ContentAttributes = Schema.Schema.Type<typeof ContentAttributesSchema>

export const ContentSchema = Schema.Struct({
  attributes: Schema.optionalKey(ContentAttributesSchema),
  control: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
    jsonSchemaExamples: ['song'],
  }),
  identifier: ContentIdentifierSchema,
  isLive: Schema.optionalKey(Schema.Boolean),
  playIndex: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
})

export type Content = Schema.Schema.Type<typeof ContentSchema>

export const ExtensionEndpointConfigSchema = Schema.Struct({
  hdr: Schema.optionalKey(Schema.Struct({})),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
})

export type ExtensionEndpointConfig = Schema.Schema.Type<typeof ExtensionEndpointConfigSchema>

export const ExtensionConfigSchema = Schema.Struct({
  hdr: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [{ 'x-client-type': 'headless', 'x-service-affinity': 'cluster1' }],
    }),
  ),
  intent: Schema.Struct({
    addMedia: Schema.optionalKey(ExtensionEndpointConfigSchema),
    hdr: Schema.optionalKey(
      Schema.Struct({}).annotate({ jsonSchemaExamples: [{ 'x-service-affinity': 'intent2' }] }),
    ),
    playMedia: ExtensionEndpointConfigSchema,
    updateMediaAffinity: Schema.optionalKey(ExtensionEndpointConfigSchema),
  }),
  media: Schema.Struct({
    queues: Schema.Struct({
      hdr: Schema.optionalKey(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [{ 'x-content-min-ttl': 1200, 'x-media-catalog-region': 'en_US' }],
        }),
      ),
      playMedia: Schema.Struct({
        hdr: Schema.optionalKey(
          Schema.Struct({}).annotate({ jsonSchemaExamples: [{ 'x-headless-client': true }] }),
        ),
        url: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ).pipe(Schema.withDecodingDefault(Effect.succeed('/queues/playMedia'))),
      }),
      updateActivity: Schema.Struct({
        hdr: Schema.optionalKey(Schema.Struct({})),
        url: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 4000, {
            expected: 'a string of at most 4000 characters',
          }),
        ).pipe(Schema.withDecodingDefault(Effect.succeed('/queues/updateActivity'))),
      }),
    }),
  }),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['/v2'] }),
  ),
  version: Schema.String.check(Schema.isPattern(/([0-9]+[.]){2}[0-9]+/)).annotate({
    jsonSchemaExamples: ['1.0.0'],
  }),
})

export type ExtensionConfig = Schema.Schema.Type<typeof ExtensionConfigSchema>

export const ExtensionConfigTagSchema = Schema.String.check(
  Schema.isPattern(/["][ -~]{1000}["]/),
  Schema.makeFilter((input) => [...input].length <= 1002, {
    expected: 'a string of at most 1002 characters',
  }),
)

export type ExtensionConfigTag = Schema.Schema.Type<typeof ExtensionConfigTagSchema>

export const MediaAffinityTypeSchema = Schema.Literals(['unknown', 'like', 'dislike'])

export type MediaAffinityType = Schema.Schema.Type<typeof MediaAffinityTypeSchema>

export const MediaAffinityTypeResolutionResultSchema = IntentResolutionResultSchema

export type MediaAffinityTypeResolutionResult = Schema.Schema.Type<
  typeof MediaAffinityTypeResolutionResultSchema
>

export const MediaDestinationLibrarySchema = MediaDestinationSchema

export type MediaDestinationLibrary = Schema.Schema.Type<typeof MediaDestinationLibrarySchema>

export const MediaDestinationPlaylistSchema = MediaDestinationSchema

export type MediaDestinationPlaylist = Schema.Schema.Type<typeof MediaDestinationPlaylistSchema>

export const PlayMediaControlActivitySchema = Schema.Struct({
  playElapsed: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(5)),
  ),
  playElapsedInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(5)),
  ),
  playPaused: Schema.Number.check(
    Schema.isUint32(),
    Schema.isGreaterThanOrEqualTo(5),
    Schema.isLessThanOrEqualTo(60),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
})

export type PlayMediaControlActivity = Schema.Schema.Type<typeof PlayMediaControlActivitySchema>

export const PlayMediaControlCommandSetSchema = Schema.Struct({
  bookmarkTrack: Schema.optionalKey(Schema.Boolean),
  dislikeTrack: Schema.optionalKey(Schema.Boolean),
  likeTrack: Schema.optionalKey(Schema.Boolean),
  nextTrack: Schema.optionalKey(Schema.Boolean),
  preferSkipBackward: Schema.optionalKey(Schema.Boolean),
  preferSkipForward: Schema.optionalKey(Schema.Boolean),
  previousTrack: Schema.optionalKey(Schema.Boolean),
  seekToPlaybackPosition: Schema.optionalKey(Schema.Boolean),
  skipBackward: Schema.optionalKey(Schema.Boolean),
  skipForward: Schema.optionalKey(Schema.Boolean),
})

export type PlayMediaControlCommandSet = Schema.Schema.Type<typeof PlayMediaControlCommandSetSchema>

export const PlayMediaControlSchemeSchema = Schema.Literals([
  'custom',
  'onDemand',
  'internetRadio',
  'liveStreaming',
  'audioBook',
  'podcast',
  'advertisement',
])

export type PlayMediaControlScheme = Schema.Schema.Type<typeof PlayMediaControlSchemeSchema>

export const PlayMediaControlSchema = Schema.Struct({
  activity: Schema.optionalKey(PlayMediaControlActivitySchema),
  commands: Schema.optionalKey(PlayMediaControlCommandSetSchema),
  scheme: PlayMediaControlSchemeSchema,
})

export type PlayMediaControl = Schema.Schema.Type<typeof PlayMediaControlSchema>

export const PlaybackQueueLocationSchema = Schema.Literals(['unknown', 'now', 'next', 'later'])

export type PlaybackQueueLocation = Schema.Schema.Type<typeof PlaybackQueueLocationSchema>

export const PlaybackRepeatModeSchema = Schema.Literals(['unknown', 'none', 'all', 'one'])

export type PlaybackRepeatMode = Schema.Schema.Type<typeof PlaybackRepeatModeSchema>

export const PlayMediaIntentSchema = IntentSchema

export type PlayMediaIntent = Schema.Schema.Type<typeof PlayMediaIntentSchema>

export const PlayMediaIntentResponseCodeSchema = Schema.Literals([
  'unspecified',
  'success',
  'failure',
  'failureRequiringAppLaunch',
  'failureUnknownMediaType',
  'failureNoUnplayedContent',
  'failureRestrictedContent',
])

export type PlayMediaIntentResponseCode = Schema.Schema.Type<
  typeof PlayMediaIntentResponseCodeSchema
>

export const PlayMediaIntentResponseSchema = IntentResponseSchema

export type PlayMediaIntentResponse = Schema.Schema.Type<typeof PlayMediaIntentResponseSchema>

export const PlayMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type PlayMediaIntentHandlingHandleInvocationResponse = Schema.Schema.Type<
  typeof PlayMediaIntentHandlingHandleInvocationResponseSchema
>

export const PlayMediaIntentHandlingInvocationSchema = InvocationSchema

export type PlayMediaIntentHandlingInvocation = Schema.Schema.Type<
  typeof PlayMediaIntentHandlingInvocationSchema
>

export const PlayMediaMediaItemUnsupportedReasonSchema = Schema.Literals([
  'loginRequired',
  'subscriptionRequired',
  'unsupportedMediaType',
  'explicitContentSettings',
  'restrictedContent',
  'regionRestriction',
])

export type PlayMediaMediaItemUnsupportedReason = Schema.Schema.Type<
  typeof PlayMediaMediaItemUnsupportedReasonSchema
>

export const PlayMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type PlayMediaMediaItemResolutionResult = Schema.Schema.Type<
  typeof PlayMediaMediaItemResolutionResultSchema
>

export const PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveMediaItemsInvocationResponse = Schema.Schema.Type<
  typeof PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlayShuffledInvocationResponse = Schema.Schema.Type<
  typeof PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema
>

export const PlaybackQueueLocationResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackQueueLocationResolutionResult = Schema.Schema.Type<
  typeof PlaybackQueueLocationResolutionResultSchema
>

export const PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponse =
  Schema.Schema.Type<
    typeof PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema
  >

export const PlaybackRepeatModeResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackRepeatModeResolutionResult = Schema.Schema.Type<
  typeof PlaybackRepeatModeResolutionResultSchema
>

export const PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponse = Schema.Schema.Type<
  typeof PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema
>

export const PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveResumePlaybackInvocationResponse = Schema.Schema.Type<
  typeof PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema
>

export const PlayMediaIntentHandlingInvocationResponseSchema = Schema.Union([
  (() => {
    const M0 = PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
    const M1 = Schema.Struct({
      method: Schema.Literal('PlayMediaIntentHandling.resolveMediaItems'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema
    const M1 = Schema.Struct({
      method: Schema.Literal('PlayMediaIntentHandling.resolvePlayShuffled'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema
    const M1 = Schema.Struct({
      method: Schema.Literal('PlayMediaIntentHandling.resolvePlaybackQueueLocation'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema
    const M1 = Schema.Struct({
      method: Schema.Literal('PlayMediaIntentHandling.resolvePlaybackRepeatMode'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema
    const M1 = Schema.Struct({
      method: Schema.Literal('PlayMediaIntentHandling.resolveResumePlayback'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PlayMediaIntentHandlingHandleInvocationResponseSchema
    const M1 = Schema.Struct({ method: Schema.Literal('PlayMediaIntentHandling.handle') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ProtocolExceptionInvocationResponseSchema
    const M1 = Schema.Struct({ method: Schema.Literal('ProtocolException') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type PlayMediaIntentHandlingInvocationResponse = Schema.Schema.Type<
  typeof PlayMediaIntentHandlingInvocationResponseSchema
>

export const PlayMediaRequestSchema = Schema.Struct({
  constraints: ConstraintsSchema,
  userActivity: UserActivitySchema,
  version: Schema.String.check(Schema.isPattern(/[0-9]+\.[0-9]+\.[0-9]+/)),
})

export type PlayMediaRequest = Schema.Schema.Type<typeof PlayMediaRequestSchema>

export const QueueControlMappingSchema = Schema.StructWithRest(
  Schema.Struct({ default: PlayMediaControlSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['default'].includes(key) || Schema.is(Schema.toEncoded(PlayMediaControlSchema))(value),
    ),
  ),
)

export type QueueControlMapping = Schema.Schema.Type<typeof QueueControlMappingSchema>

export const QueueInsertPointerSchema = Schema.Struct({
  afterIdentifier: Schema.optionalKey(ContentIdentifierSchema),
  replace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type QueueInsertPointer = Schema.Schema.Type<typeof QueueInsertPointerSchema>

export const QueuePlayPointerSchema = Schema.NullOr(
  Schema.Struct({
    contentIdentifier: Schema.optionalKey(ContentIdentifierSchema),
    offsetInMillis: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: [10942] }),
    ),
  }),
)

export type QueuePlayPointer = Schema.Schema.Type<typeof QueuePlayPointerSchema>

export const QueueSchema = Schema.Struct({
  content: Schema.Array(ContentSchema).check(Schema.isMaxLength(1000)),
  contentItemsCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isUint32()))),
  controls: Schema.optionalKey(QueueControlMappingSchema),
  identifier: QueueIdentifierSchema,
  insertPointer: Schema.optionalKey(QueueInsertPointerSchema),
  nextContentUrl: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ),
  ),
  playPointer: Schema.optionalKey(QueuePlayPointerSchema),
  prerollSeconds: Schema.optionalKey(Schema.Number),
  previousContentUrl: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ),
  ),
  skipsRemaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isUint32()))),
  version: Schema.String.check(
    Schema.isPattern(/[0-9]+\.[0-9]+\.[0-9]+/),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ),
})

export type Queue = Schema.Schema.Type<typeof QueueSchema>

export const QueueActivityReportEventSchema = Schema.Literals([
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
])

export type QueueActivityReportEvent = Schema.Schema.Type<typeof QueueActivityReportEventSchema>

export const UpdateActivityRequestSchema = Schema.Struct({
  constraints: Schema.optionalKey(ConstraintsSchema),
  nowPlaying: Schema.optionalKey(PlayerContextSchema),
  previouslyPlaying: Schema.optionalKey(PlayerContextSchema),
  report: QueueActivityReportEventSchema,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  userActivity: UserActivitySchema,
  version: Schema.String.check(Schema.isPattern(/[0-9]+\.[0-9]+\.[0-9]+/)),
})

export type UpdateActivityRequest = Schema.Schema.Type<typeof UpdateActivityRequestSchema>

export const UpdateActivityResponseSchema = Schema.Struct({
  queue: Schema.optionalKey(QueueSchema),
  userActivity: Schema.optionalKey(UserActivitySchema),
})

export type UpdateActivityResponse = Schema.Schema.Type<typeof UpdateActivityResponseSchema>

export const UpdateMediaAffinityIntentSchema = IntentSchema

export type UpdateMediaAffinityIntent = Schema.Schema.Type<typeof UpdateMediaAffinityIntentSchema>

export const UpdateMediaAffinityIntentResponseCodeSchema = Schema.Literals([
  'unspecified',
  'inProgress',
  'success',
  'failure',
  'failureRequiringAppLaunch',
])

export type UpdateMediaAffinityIntentResponseCode = Schema.Schema.Type<
  typeof UpdateMediaAffinityIntentResponseCodeSchema
>

export const UpdateMediaAffinityIntentResponseSchema = IntentResponseSchema

export type UpdateMediaAffinityIntentResponse = Schema.Schema.Type<
  typeof UpdateMediaAffinityIntentResponseSchema
>

export const UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingHandleInvocationResponse = Schema.Schema.Type<
  typeof UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingInvocationSchema = InvocationSchema

export type UpdateMediaAffinityIntentHandlingInvocation = Schema.Schema.Type<
  typeof UpdateMediaAffinityIntentHandlingInvocationSchema
>

export const UpdateMediaAffinityMediaItemUnsupportedReasonSchema = Schema.Literals([
  'loginRequired',
  'subscriptionRequired',
  'unsupportedMediaType',
  'explicitContentSettings',
])

export type UpdateMediaAffinityMediaItemUnsupportedReason = Schema.Schema.Type<
  typeof UpdateMediaAffinityMediaItemUnsupportedReasonSchema
>

export const UpdateMediaAffinityMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type UpdateMediaAffinityMediaItemResolutionResult = Schema.Schema.Type<
  typeof UpdateMediaAffinityMediaItemResolutionResultSchema
>

export const UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponse =
  Schema.Schema.Type<
    typeof UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema
  >

export const UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponse =
  Schema.Schema.Type<
    typeof UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema
  >

export const UpdateMediaAffinityIntentHandlingInvocationResponseSchema = Schema.Union([
  (() => {
    const M0 = UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema
    const M1 = Schema.Struct({
      method: Schema.Literal('UpdateMediaAffinityIntentHandling.resolveMediaItems'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema
    const M1 = Schema.Struct({
      method: Schema.Literal('UpdateMediaAffinityIntentHandling.resolveAffinityType'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema
    const M1 = Schema.Struct({ method: Schema.Literal('UpdateMediaAffinityIntentHandling.handle') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ProtocolExceptionInvocationResponseSchema
    const M1 = Schema.Struct({ method: Schema.Literal('ProtocolException') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type UpdateMediaAffinityIntentHandlingInvocationResponse = Schema.Schema.Type<
  typeof UpdateMediaAffinityIntentHandlingInvocationResponseSchema
>

export const getConfigurationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-applecloudextension-session-id': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
      'x-applecloudextension-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      'request-timeout': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1)),
      'user-agent': Schema.String.check(
        Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
      'accept-language': Schema.String,
      'if-none-match': Schema.optionalKey(ExtensionConfigTagSchema),
      'cache-control': Schema.String,
    }),
  ),
})

export const postIntentAddMediaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-applecloudextension-session-id': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
      'x-applecloudextension-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      'request-timeout': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1)),
      'user-agent': Schema.String.check(
        Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
      'accept-language': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(AddMediaIntentHandlingInvocationSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(AddMediaIntentHandlingInvocationResponseSchema)),
})

export const postIntentPlayMediaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-applecloudextension-session-id': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
      'x-applecloudextension-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      'request-timeout': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1)),
      'user-agent': Schema.String.check(
        Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
      'accept-language': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(PlayMediaIntentHandlingInvocationSchema)),
  response: Schema.toStandardSchemaV1(
    Schema.Array(PlayMediaIntentHandlingInvocationResponseSchema),
  ),
})

export const postIntentUpdateMediaAffinityHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-applecloudextension-session-id': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
      'x-applecloudextension-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      'request-timeout': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1)),
      'user-agent': Schema.String.check(
        Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
      'accept-language': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(UpdateMediaAffinityIntentHandlingInvocationSchema)),
  response: Schema.toStandardSchemaV1(
    Schema.Array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema),
  ),
})

export const postQueuesPlayMediaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-applecloudextension-session-id': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
      'x-applecloudextension-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      'user-agent': Schema.String.check(
        Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
      'accept-language': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PlayMediaRequestSchema),
  response: Schema.toStandardSchemaV1(QueueSchema),
})

export const postQueuesUpdateActivityHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-applecloudextension-session-id': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
      'x-applecloudextension-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      'user-agent': Schema.String.check(
        Schema.isPattern(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
      'accept-language': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateActivityRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateActivityResponseSchema),
})
