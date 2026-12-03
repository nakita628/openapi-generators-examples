import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectProtocolVersionSchema = type('1').describe(
  'Define the version of the Connect protocol',
)

export type ConnectProtocolVersion = typeof ConnectProtocolVersionSchema.infer

export const ConnectTimeoutHeaderSchema = type('number').describe('Define the timeout, in ms')

export type ConnectTimeoutHeader = typeof ConnectTimeoutHeaderSchema.infer

export const ConnectErrorDetailsAnySchema = type({
  'type?': type('string').describe(
    'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
  ),
  'value?': type('File').describe(
    'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
  ),
  'debug?': type('unknown')
    .describe('Detailed error information.')
    .describe(
      "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
    ),
  '+': 'delete',
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
)

export type ConnectErrorDetailsAny = typeof ConnectErrorDetailsAnySchema.infer

export const ConnectErrorSchema = type({
  'code?': type(
    "'canceled' | 'unknown' | 'invalid_argument' | 'deadline_exceeded' | 'not_found' | 'already_exists' | 'permission_denied' | 'resource_exhausted' | 'failed_precondition' | 'aborted' | 'out_of_range' | 'unimplemented' | 'internal' | 'unavailable' | 'data_loss' | 'unauthenticated'",
  ).describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
  'details?': type(ConnectErrorDetailsAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details. There is no limit on the number of messages.',
    ),
  '+': 'delete',
}).describe(
  'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
)

export type ConnectError = typeof ConnectErrorSchema.infer

export const IngesterV1BlockHintsSchema = type({
  'ulids?': type('string[]').describe('The ULID of blocks to query'),
  'deduplication?': type('boolean').describe(
    'When all blocks are compacted, there is no effect of the replication factor, hence we do not need to run deduplication.',
  ),
  '+': 'reject',
})

export type IngesterV1BlockHints = typeof IngesterV1BlockHintsSchema.infer

export const IngesterV1BlockMetadataRequestSchema = type({
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    ),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    ),
  '+': 'reject',
})

export type IngesterV1BlockMetadataRequest = typeof IngesterV1BlockMetadataRequestSchema.infer

export const TypesV1BlockCompactionSchema = type({
  'level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sources?': 'string[]',
  'parents?': 'string[]',
  '+': 'reject',
})

export type TypesV1BlockCompaction = typeof TypesV1BlockCompactionSchema.infer

export const TypesV1LabelPairSchema = type({
  'name?': type('string').describe('Label name'),
  'value?': type('string').describe('Label value'),
  '+': 'reject',
})

export type TypesV1LabelPair = typeof TypesV1LabelPairSchema.infer

export const TypesV1BlockInfoSchema = type({
  'ulid?': 'string',
  'minTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'maxTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'compaction?': TypesV1BlockCompactionSchema,
  'labels?': type(TypesV1LabelPairSchema).array(),
  '+': 'reject',
})

export type TypesV1BlockInfo = typeof TypesV1BlockInfoSchema.infer

export const IngesterV1BlockMetadataResponseSchema = type({
  'blocks?': type(TypesV1BlockInfoSchema)
    .array()
    .describe('Blocks that are present on the instance for the start to end period'),
  '+': 'reject',
})

export type IngesterV1BlockMetadataResponse = typeof IngesterV1BlockMetadataResponseSchema.infer

export const IngesterV1BlockStatsSchema = type({
  'seriesCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'profileCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'sampleCount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'indexBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'profileBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'symbolBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  '+': 'reject',
})

export type IngesterV1BlockStats = typeof IngesterV1BlockStatsSchema.infer

export const IngesterV1FlushRequestSchema = type({ '+': 'reject' })

export type IngesterV1FlushRequest = typeof IngesterV1FlushRequestSchema.infer

export const IngesterV1FlushResponseSchema = type({ '+': 'reject' })

export type IngesterV1FlushResponse = typeof IngesterV1FlushResponseSchema.infer

export const IngesterV1GetBlockStatsRequestSchema = type({ 'ulids?': 'string[]', '+': 'reject' })

export type IngesterV1GetBlockStatsRequest = typeof IngesterV1GetBlockStatsRequestSchema.infer

export const IngesterV1GetBlockStatsResponseSchema = type({
  'blockStats?': type(IngesterV1BlockStatsSchema).array(),
  '+': 'reject',
})

export type IngesterV1GetBlockStatsResponse = typeof IngesterV1GetBlockStatsResponseSchema.infer

export const IngesterV1HintsSchema = type({
  'block?': IngesterV1BlockHintsSchema,
  '+': 'reject',
}).describe('Hints are used to propagate information about querying')

export type IngesterV1Hints = typeof IngesterV1HintsSchema.infer

export const TypesV1ProfileTypeSchema = type({
  'ID?': 'string',
  'name?': 'string',
  'sampleType?': 'string',
  'sampleUnit?': 'string',
  'periodType?': 'string',
  'periodUnit?': 'string',
  '+': 'reject',
})

export type TypesV1ProfileType = typeof TypesV1ProfileTypeSchema.infer

export const TypesV1TimeSeriesAggregationTypeSchema = type(
  "'TIME_SERIES_AGGREGATION_TYPE_SUM' | 'TIME_SERIES_AGGREGATION_TYPE_AVERAGE'",
)

export type TypesV1TimeSeriesAggregationType = typeof TypesV1TimeSeriesAggregationTypeSchema.infer

export const IngesterV1SelectProfilesRequestSchema = type({
  'labelSelector?': 'string',
  'type?': TypesV1ProfileTypeSchema,
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'hints?': type(IngesterV1HintsSchema).or('null').describe('Optional: Hints for querying'),
  'aggregation?': type(TypesV1TimeSeriesAggregationTypeSchema)
    .or('null')
    .describe('Optional: Aggregation'),
  '+': 'reject',
})

export type IngesterV1SelectProfilesRequest = typeof IngesterV1SelectProfilesRequestSchema.infer

export const TypesV1LocationSchema = type({ 'name?': 'string', '+': 'reject' })

export type TypesV1Location = typeof TypesV1LocationSchema.infer

export const TypesV1GoPGOSchema = type({
  'keepLocations?': type('number.integer').describe(
    'Specifies the number of leaf locations to keep.',
  ),
  'aggregateCallees?': type('boolean').describe(
    'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
  ),
  '+': 'reject',
})

export type TypesV1GoPGO = typeof TypesV1GoPGOSchema.infer

export const TypesV1StackTraceSelectorSchema = type({
  'callSite?': type(TypesV1LocationSchema)
    .array()
    .describe(
      'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
    ),
  'goPgo?': TypesV1GoPGOSchema.describe(
    'Stack trace selector for profiles purposed for Go PGO.\n If set, call_site is ignored.',
  ),
  '+': 'reject',
}).describe('StackTraceSelector is used for filtering stack traces by locations.')

export type TypesV1StackTraceSelector = typeof TypesV1StackTraceSelectorSchema.infer

export const IngesterV1MergeProfilesLabelsRequestSchema = type({
  'request?': IngesterV1SelectProfilesRequestSchema.describe(
    'The client starts the stream with a request containing the profile type and the labels.',
  ),
  'by?': type('string[]').describe('The labels to merge by'),
  'stackTraceSelector?': type(TypesV1StackTraceSelectorSchema)
    .or('null')
    .describe('Select stack traces that match the provided selector.'),
  'profiles?': type('boolean[]').describe(
    'On a batch of profiles, the client sends the profiles to keep for merging.',
  ),
  '+': 'reject',
})

export type IngesterV1MergeProfilesLabelsRequest =
  typeof IngesterV1MergeProfilesLabelsRequestSchema.infer

export const TypesV1LabelsSchema = type({
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe('LabelPair is the key value pairs to identify the corresponding profile'),
  '+': 'reject',
})

export type TypesV1Labels = typeof TypesV1LabelsSchema.infer

export const IngesterV1SeriesProfileSchema = type({
  'labelIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The labels index of the series',
  ),
  'timestamp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('timestamp in milliseconds'),
  '+': 'reject',
})

export type IngesterV1SeriesProfile = typeof IngesterV1SeriesProfileSchema.infer

export const IngesterV1ProfileSetsSchema = type({
  'labelsSets?': type(TypesV1LabelsSchema)
    .array()
    .describe('DEPRECATED: Use fingerprints instead.'),
  'profiles?': type(IngesterV1SeriesProfileSchema).array(),
  'fingerprints?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  ).array(),
  '+': 'reject',
})

export type IngesterV1ProfileSets = typeof IngesterV1ProfileSetsSchema.infer

export const TypesV1ProfileAnnotationSchema = type({
  'key?': type('string').describe('Annotation key [hidden]'),
  'value?': type('string').describe('Annotation value [hidden]'),
  '+': 'reject',
}).describe(
  "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
)

export type TypesV1ProfileAnnotation = typeof TypesV1ProfileAnnotationSchema.infer

export const TypesV1ExemplarSchema = type({
  'timestamp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch when the profile was captured.'),
  'profileId?': type('string').describe('Unique identifier for the profile (UUID).'),
  'spanId?': type('string').describe('Span ID if this profile was split by span during ingestion.'),
  'value?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).'),
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe(
      'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
    ),
  'traceId?': type('string').describe(
    'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
  ),
  '+': 'reject',
}).describe(
  'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
)

export type TypesV1Exemplar = typeof TypesV1ExemplarSchema.infer

export const TypesV1PointSchema = type({
  'value?': 'number',
  'timestamp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds unix timestamp'),
  'annotations?': type(TypesV1ProfileAnnotationSchema).array(),
  'exemplars?': type(TypesV1ExemplarSchema)
    .array()
    .describe(
      'Exemplars are samples of individual profiles that contributed to this aggregated point',
    ),
  '+': 'reject',
})

export type TypesV1Point = typeof TypesV1PointSchema.infer

export const TypesV1SeriesSchema = type({
  'labels?': type(TypesV1LabelPairSchema).array(),
  'points?': type(TypesV1PointSchema).array(),
  '+': 'reject',
})

export type TypesV1Series = typeof TypesV1SeriesSchema.infer

export const IngesterV1MergeProfilesLabelsResponseSchema = type({
  'selectedProfiles?': IngesterV1ProfileSetsSchema.describe(
    'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
  ),
  'series?': type(TypesV1SeriesSchema)
    .array()
    .describe('The list of series for the profile with their respective value'),
  '+': 'reject',
})

export type IngesterV1MergeProfilesLabelsResponse =
  typeof IngesterV1MergeProfilesLabelsResponseSchema.infer

export const IngesterV1MergeProfilesPprofRequestSchema = type({
  'request?': IngesterV1SelectProfilesRequestSchema.describe(
    'The client starts the stream with a request containing the profile type and the labels.',
  ),
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe('Max nodes in the resulting profile.'),
  'stackTraceSelector?': type(TypesV1StackTraceSelectorSchema)
    .or('null')
    .describe('Select stack traces that match the provided selector.'),
  'profiles?': type('boolean[]').describe(
    'On a batch of profiles, the client sends the profiles to keep for merging.',
  ),
  '+': 'reject',
})

export type IngesterV1MergeProfilesPprofRequest =
  typeof IngesterV1MergeProfilesPprofRequestSchema.infer

export const IngesterV1MergeProfilesPprofResponseSchema = type({
  'selectedProfiles?': IngesterV1ProfileSetsSchema.describe(
    'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
  ),
  'result?': type('string').describe('The merge result in the pprof format.'),
  '+': 'reject',
})

export type IngesterV1MergeProfilesPprofResponse =
  typeof IngesterV1MergeProfilesPprofResponseSchema.infer

export const IngesterV1MergeProfilesStacktracesRequestSchema = type({
  'request?': IngesterV1SelectProfilesRequestSchema.describe(
    'The client starts the stream with a request containing the profile type and the labels.',
  ),
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe('Max nodes in the resulting tree.'),
  'profiles?': type('boolean[]').describe(
    'On a batch of profiles, the client sends the profiles to keep for merging.',
  ),
  '+': 'reject',
})

export type IngesterV1MergeProfilesStacktracesRequest =
  typeof IngesterV1MergeProfilesStacktracesRequestSchema.infer

export const IngesterV1StacktracesMergeFormatSchema = type(
  "'MERGE_FORMAT_UNSPECIFIED' | 'MERGE_FORMAT_STACKTRACES' | 'MERGE_FORMAT_TREE'",
)

export type IngesterV1StacktracesMergeFormat = typeof IngesterV1StacktracesMergeFormatSchema.infer

export const IngesterV1StacktraceSampleSchema = type({
  'functionIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'value?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  '+': 'reject',
})

export type IngesterV1StacktraceSample = typeof IngesterV1StacktraceSampleSchema.infer

export const IngesterV1MergeProfilesStacktracesResultSchema = type({
  'format?': IngesterV1StacktracesMergeFormatSchema,
  'stacktraces?': type(IngesterV1StacktraceSampleSchema)
    .array()
    .describe('The list of stracktraces with their respective value'),
  'functionNames?': 'string[]',
  'treeBytes?': type('string').describe('Merge result marshaled to pyroscope tree bytes.'),
  '+': 'reject',
})

export type IngesterV1MergeProfilesStacktracesResult =
  typeof IngesterV1MergeProfilesStacktracesResultSchema.infer

export const IngesterV1MergeProfilesStacktracesResponseSchema = type({
  'selectedProfiles?': IngesterV1ProfileSetsSchema.describe(
    'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
  ),
  'result?': IngesterV1MergeProfilesStacktracesResultSchema.describe(
    'The list of stracktraces for the profile with their respective value',
  ),
  '+': 'reject',
})

export type IngesterV1MergeProfilesStacktracesResponse =
  typeof IngesterV1MergeProfilesStacktracesResponseSchema.infer

export const IngesterV1SelectSpanProfileRequestSchema = type({
  'labelSelector?': 'string',
  'type?': TypesV1ProfileTypeSchema,
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'spanSelector?': type('string[]').describe('List of span identifiers.'),
  'hints?': type(IngesterV1HintsSchema).or('null').describe('Optional: Hints for querying'),
  '+': 'reject',
})

export type IngesterV1SelectSpanProfileRequest =
  typeof IngesterV1SelectSpanProfileRequestSchema.infer

export const IngesterV1MergeSpanProfileRequestSchema = type({
  'request?': IngesterV1SelectSpanProfileRequestSchema.describe(
    'The client starts the stream with a request containing the profile type and the labels.',
  ),
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe('Max nodes in the resulting tree.'),
  'profiles?': type('boolean[]').describe(
    'On a batch of profiles, the client sends the profiles to keep for merging.',
  ),
  '+': 'reject',
})

export type IngesterV1MergeSpanProfileRequest = typeof IngesterV1MergeSpanProfileRequestSchema.infer

export const IngesterV1MergeSpanProfileResultSchema = type({
  'treeBytes?': 'string',
  '+': 'reject',
})

export type IngesterV1MergeSpanProfileResult = typeof IngesterV1MergeSpanProfileResultSchema.infer

export const IngesterV1MergeSpanProfileResponseSchema = type({
  'selectedProfiles?': IngesterV1ProfileSetsSchema.describe(
    'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
  ),
  'result?': IngesterV1MergeSpanProfileResultSchema.describe(
    'The list of stracktraces for the profile with their respective value',
  ),
  '+': 'reject',
})

export type IngesterV1MergeSpanProfileResponse =
  typeof IngesterV1MergeSpanProfileResponseSchema.infer

export const IngesterV1ProfileTypesRequestSchema = type({
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  '+': 'reject',
})

export type IngesterV1ProfileTypesRequest = typeof IngesterV1ProfileTypesRequestSchema.infer

export const IngesterV1ProfileTypesResponseSchema = type({
  'profileTypes?': type(TypesV1ProfileTypeSchema).array(),
  '+': 'reject',
})

export type IngesterV1ProfileTypesResponse = typeof IngesterV1ProfileTypesResponseSchema.infer

export const IngesterV1SeriesRequestSchema = type({
  'matchers?': 'string[]',
  'labelNames?': 'string[]',
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    ),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe(
      'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    ),
  '+': 'reject',
})

export type IngesterV1SeriesRequest = typeof IngesterV1SeriesRequestSchema.infer

export const IngesterV1SeriesResponseSchema = type({
  'labelsSet?': type(TypesV1LabelsSchema).array(),
  '+': 'reject',
})

export type IngesterV1SeriesResponse = typeof IngesterV1SeriesResponseSchema.infer

export const PushV1RawSampleSchema = type({
  'rawProfile?': type('string').describe('raw_profile is the set of bytes of the pprof profile'),
  'ID?': type('string').describe('UUID of the profile'),
  '+': 'reject',
}).describe('RawSample is the set of bytes that correspond to a pprof profile')

export type PushV1RawSample = typeof PushV1RawSampleSchema.infer

export const PushV1RawProfileSeriesSchema = type({
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe('LabelPair is the key value pairs to identify the corresponding profile'),
  'samples?': type(PushV1RawSampleSchema).array().describe('samples are the set of profile bytes'),
  'annotations?': type(TypesV1ProfileAnnotationSchema)
    .array()
    .describe(
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
    ),
  '+': 'reject',
}).describe('RawProfileSeries represents the pprof profile and its associated labels')

export type PushV1RawProfileSeries = typeof PushV1RawProfileSeriesSchema.infer

export const PushV1PushRequestSchema = type({
  'series?': type(PushV1RawProfileSeriesSchema)
    .array()
    .describe('series is a set raw pprof profiles and accompanying labels'),
  '+': 'reject',
}).describe('WriteRawRequest writes a pprof profile')

export type PushV1PushRequest = typeof PushV1PushRequestSchema.infer

export const PushV1PushResponseSchema = type({ '+': 'reject' })

export type PushV1PushResponse = typeof PushV1PushResponseSchema.infer

export const TypesV1GetProfileStatsRequestSchema = type({ '+': 'reject' })

export type TypesV1GetProfileStatsRequest = typeof TypesV1GetProfileStatsRequestSchema.infer

export const TypesV1GetProfileStatsResponseSchema = type({
  'dataIngested?': type('boolean').describe(
    'Whether we received any data at any time in the past.',
  ),
  'oldestProfileTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'newestProfileTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  '+': 'reject',
})

export type TypesV1GetProfileStatsResponse = typeof TypesV1GetProfileStatsResponseSchema.infer

export const TypesV1LabelNamesRequestSchema = type({
  'matchers?': type('string[]').describe('List of Label selectors'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Query from this point in time, given in Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Query to this point in time, given in Milliseconds since epoch.'),
  '+': 'reject',
})

export type TypesV1LabelNamesRequest = typeof TypesV1LabelNamesRequestSchema.infer

export const TypesV1LabelNamesResponseSchema = type({ 'names?': 'string[]', '+': 'reject' })

export type TypesV1LabelNamesResponse = typeof TypesV1LabelNamesResponseSchema.infer

export const TypesV1LabelValuesRequestSchema = type({
  'name?': type('string').describe('Name of the label'),
  'matchers?': type('string[]').describe('List of Label selectors'),
  'start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Query from this point in time, given in Milliseconds since epoch.'),
  'end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Query to this point in time, given in Milliseconds since epoch.'),
  '+': 'reject',
})

export type TypesV1LabelValuesRequest = typeof TypesV1LabelValuesRequestSchema.infer

export const TypesV1LabelValuesResponseSchema = type({ 'names?': 'string[]', '+': 'reject' })

export type TypesV1LabelValuesResponse = typeof TypesV1LabelValuesResponseSchema.infer

export const postIngesterV1IngesterServiceBlockMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': IngesterV1BlockMetadataRequestSchema['~standard'] },
  response: { '~standard': IngesterV1BlockMetadataResponseSchema['~standard'] },
})

export const postIngesterV1IngesterServiceFlushHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': IngesterV1FlushRequestSchema['~standard'] },
  response: { '~standard': IngesterV1FlushResponseSchema['~standard'] },
})

export const postIngesterV1IngesterServiceGetBlockStatsHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': IngesterV1GetBlockStatsRequestSchema['~standard'] },
  response: { '~standard': IngesterV1GetBlockStatsResponseSchema['~standard'] },
})

export const postIngesterV1IngesterServiceGetProfileStatsHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': TypesV1GetProfileStatsRequestSchema['~standard'] },
  response: { '~standard': TypesV1GetProfileStatsResponseSchema['~standard'] },
})

export const postIngesterV1IngesterServiceLabelNamesHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': TypesV1LabelNamesRequestSchema['~standard'] },
  response: { '~standard': TypesV1LabelNamesResponseSchema['~standard'] },
})

export const postIngesterV1IngesterServiceLabelValuesHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': TypesV1LabelValuesRequestSchema['~standard'] },
  response: { '~standard': TypesV1LabelValuesResponseSchema['~standard'] },
})

export const postIngesterV1IngesterServiceProfileTypesHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': IngesterV1ProfileTypesRequestSchema['~standard'] },
  response: { '~standard': IngesterV1ProfileTypesResponseSchema['~standard'] },
})

export const postIngesterV1IngesterServicePushHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': PushV1PushRequestSchema['~standard'] },
  response: { '~standard': PushV1PushResponseSchema['~standard'] },
})

export const postIngesterV1IngesterServiceSeriesHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': IngesterV1SeriesRequestSchema['~standard'] },
  response: { '~standard': IngesterV1SeriesResponseSchema['~standard'] },
})
