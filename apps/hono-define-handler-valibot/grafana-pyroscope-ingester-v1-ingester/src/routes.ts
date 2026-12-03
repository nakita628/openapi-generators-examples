import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConnectProtocolVersionSchema = v.pipe(
  v.literal(1),
  v.description('Define the version of the Connect protocol'),
)

export type ConnectProtocolVersion = v.InferOutput<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = v.pipe(
  v.number(),
  v.description('Define the timeout, in ms'),
)

export type ConnectTimeoutHeader = v.InferOutput<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = v.pipe(
  v.partial(
    v.looseObject({
      type: v.pipe(
        v.string(),
        v.description(
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
        ),
      ),
      value: v.pipe(
        v.file(),
        v.description(
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
        ),
      ),
      debug: v.pipe(
        v.variant('type', [v.pipe(v.any(), v.description('Detailed error information.'))]),
        v.description(
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
        ),
      ),
    }),
  ),
  v.description(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  ),
)

export type ConnectErrorDetailsAny = v.InferOutput<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = v.pipe(
  v.partial(
    v.looseObject({
      code: v.pipe(
        v.picklist([
          'canceled',
          'unknown',
          'invalid_argument',
          'deadline_exceeded',
          'not_found',
          'already_exists',
          'permission_denied',
          'resource_exhausted',
          'failed_precondition',
          'aborted',
          'out_of_range',
          'unimplemented',
          'internal',
          'unavailable',
          'data_loss',
          'unauthenticated',
        ]),
        v.description(
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        ),
        v.metadata({ examples: ['not_found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
        ),
      ),
      details: v.pipe(
        v.array(ConnectErrorDetailsAnySchema),
        v.description(
          'A list of messages that carry the error details. There is no limit on the number of messages.',
        ),
      ),
    }),
  ),
  v.description(
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  ),
)

export type ConnectError = v.InferOutput<typeof ConnectErrorSchema>

export const IngesterV1BlockHintsSchema = v.partial(
  v.strictObject({
    ulids: v.pipe(v.array(v.string()), v.description('The ULID of blocks to query')),
    deduplication: v.pipe(
      v.boolean(),
      v.description(
        'When all blocks are compacted, there is no effect of the replication factor, hence we do not need to run deduplication.',
      ),
    ),
  }),
)

export type IngesterV1BlockHints = v.InferOutput<typeof IngesterV1BlockHintsSchema>

export const IngesterV1BlockMetadataRequestSchema = v.partial(
  v.strictObject({
    start: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description(
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      ),
    ),
    end: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description(
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      ),
    ),
  }),
)

export type IngesterV1BlockMetadataRequest = v.InferOutput<
  typeof IngesterV1BlockMetadataRequestSchema
>

export const TypesV1BlockCompactionSchema = v.partial(
  v.strictObject({
    level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sources: v.array(v.string()),
    parents: v.array(v.string()),
  }),
)

export type TypesV1BlockCompaction = v.InferOutput<typeof TypesV1BlockCompactionSchema>

export const TypesV1LabelPairSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('Label name'),
      v.metadata({ examples: ['service_name'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('Label value'),
      v.metadata({ examples: ['my_service'] }),
    ),
  }),
)

export type TypesV1LabelPair = v.InferOutput<typeof TypesV1LabelPairSchema>

export const TypesV1BlockInfoSchema = v.partial(
  v.strictObject({
    ulid: v.string(),
    minTime: v.union([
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
      v.string(),
    ]),
    maxTime: v.union([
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
      v.string(),
    ]),
    compaction: TypesV1BlockCompactionSchema,
    labels: v.array(TypesV1LabelPairSchema),
  }),
)

export type TypesV1BlockInfo = v.InferOutput<typeof TypesV1BlockInfoSchema>

export const IngesterV1BlockMetadataResponseSchema = v.partial(
  v.strictObject({
    blocks: v.pipe(
      v.array(TypesV1BlockInfoSchema),
      v.description('Blocks that are present on the instance for the start to end period'),
    ),
  }),
)

export type IngesterV1BlockMetadataResponse = v.InferOutput<
  typeof IngesterV1BlockMetadataResponseSchema
>

export const IngesterV1BlockStatsSchema = v.partial(
  v.strictObject({
    seriesCount: v.union([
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
      v.string(),
    ]),
    profileCount: v.union([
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
      v.string(),
    ]),
    sampleCount: v.union([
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
      v.string(),
    ]),
    indexBytes: v.union([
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
      v.string(),
    ]),
    profileBytes: v.union([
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
      v.string(),
    ]),
    symbolBytes: v.union([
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
      v.string(),
    ]),
  }),
)

export type IngesterV1BlockStats = v.InferOutput<typeof IngesterV1BlockStatsSchema>

export const IngesterV1FlushRequestSchema = v.partial(v.strictObject({}))

export type IngesterV1FlushRequest = v.InferOutput<typeof IngesterV1FlushRequestSchema>

export const IngesterV1FlushResponseSchema = v.partial(v.strictObject({}))

export type IngesterV1FlushResponse = v.InferOutput<typeof IngesterV1FlushResponseSchema>

export const IngesterV1GetBlockStatsRequestSchema = v.partial(
  v.strictObject({ ulids: v.array(v.string()) }),
)

export type IngesterV1GetBlockStatsRequest = v.InferOutput<
  typeof IngesterV1GetBlockStatsRequestSchema
>

export const IngesterV1GetBlockStatsResponseSchema = v.partial(
  v.strictObject({ blockStats: v.array(IngesterV1BlockStatsSchema) }),
)

export type IngesterV1GetBlockStatsResponse = v.InferOutput<
  typeof IngesterV1GetBlockStatsResponseSchema
>

export const IngesterV1HintsSchema = v.pipe(
  v.partial(v.strictObject({ block: IngesterV1BlockHintsSchema })),
  v.description('Hints are used to propagate information about querying'),
)

export type IngesterV1Hints = v.InferOutput<typeof IngesterV1HintsSchema>

export const TypesV1ProfileTypeSchema = v.partial(
  v.strictObject({
    ID: v.string(),
    name: v.string(),
    sampleType: v.string(),
    sampleUnit: v.string(),
    periodType: v.string(),
    periodUnit: v.string(),
  }),
)

export type TypesV1ProfileType = v.InferOutput<typeof TypesV1ProfileTypeSchema>

export const TypesV1TimeSeriesAggregationTypeSchema = v.picklist([
  'TIME_SERIES_AGGREGATION_TYPE_SUM',
  'TIME_SERIES_AGGREGATION_TYPE_AVERAGE',
])

export type TypesV1TimeSeriesAggregationType = v.InferOutput<
  typeof TypesV1TimeSeriesAggregationTypeSchema
>

export const IngesterV1SelectProfilesRequestSchema = v.partial(
  v.strictObject({
    labelSelector: v.string(),
    type: TypesV1ProfileTypeSchema,
    start: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds since epoch.'),
    ),
    end: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds since epoch.'),
    ),
    hints: v.pipe(v.nullable(IngesterV1HintsSchema), v.description('Optional: Hints for querying')),
    aggregation: v.pipe(
      v.nullable(TypesV1TimeSeriesAggregationTypeSchema),
      v.description('Optional: Aggregation'),
    ),
  }),
)

export type IngesterV1SelectProfilesRequest = v.InferOutput<
  typeof IngesterV1SelectProfilesRequestSchema
>

export const TypesV1LocationSchema = v.partial(v.strictObject({ name: v.string() }))

export type TypesV1Location = v.InferOutput<typeof TypesV1LocationSchema>

export const TypesV1GoPGOSchema = v.partial(
  v.strictObject({
    keepLocations: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Specifies the number of leaf locations to keep.'),
    ),
    aggregateCallees: v.pipe(
      v.boolean(),
      v.description(
        'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
      ),
    ),
  }),
)

export type TypesV1GoPGO = v.InferOutput<typeof TypesV1GoPGOSchema>

export const TypesV1StackTraceSelectorSchema = v.pipe(
  v.partial(
    v.strictObject({
      callSite: v.pipe(
        v.array(TypesV1LocationSchema),
        v.description(
          'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
        ),
      ),
      goPgo: v.pipe(
        TypesV1GoPGOSchema,
        v.description(
          'Stack trace selector for profiles purposed for Go PGO.\n If set, call_site is ignored.',
        ),
      ),
    }),
  ),
  v.description('StackTraceSelector is used for filtering stack traces by locations.'),
)

export type TypesV1StackTraceSelector = v.InferOutput<typeof TypesV1StackTraceSelectorSchema>

export const IngesterV1MergeProfilesLabelsRequestSchema = v.partial(
  v.strictObject({
    request: v.pipe(
      IngesterV1SelectProfilesRequestSchema,
      v.description(
        'The client starts the stream with a request containing the profile type and the labels.',
      ),
    ),
    by: v.pipe(v.array(v.string()), v.description('The labels to merge by')),
    stackTraceSelector: v.pipe(
      v.nullable(TypesV1StackTraceSelectorSchema),
      v.description('Select stack traces that match the provided selector.'),
    ),
    profiles: v.pipe(
      v.array(v.boolean()),
      v.description('On a batch of profiles, the client sends the profiles to keep for merging.'),
    ),
  }),
)

export type IngesterV1MergeProfilesLabelsRequest = v.InferOutput<
  typeof IngesterV1MergeProfilesLabelsRequestSchema
>

export const TypesV1LabelsSchema = v.partial(
  v.strictObject({
    labels: v.pipe(
      v.array(TypesV1LabelPairSchema),
      v.description('LabelPair is the key value pairs to identify the corresponding profile'),
    ),
  }),
)

export type TypesV1Labels = v.InferOutput<typeof TypesV1LabelsSchema>

export const IngesterV1SeriesProfileSchema = v.partial(
  v.strictObject({
    labelIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The labels index of the series'),
    ),
    timestamp: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('timestamp in milliseconds'),
    ),
  }),
)

export type IngesterV1SeriesProfile = v.InferOutput<typeof IngesterV1SeriesProfileSchema>

export const IngesterV1ProfileSetsSchema = v.partial(
  v.strictObject({
    labelsSets: v.pipe(
      v.array(TypesV1LabelsSchema),
      v.description('DEPRECATED: Use fingerprints instead.'),
    ),
    profiles: v.array(IngesterV1SeriesProfileSchema),
    fingerprints: v.array(
      v.union([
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
        v.string(),
      ]),
    ),
  }),
)

export type IngesterV1ProfileSets = v.InferOutput<typeof IngesterV1ProfileSetsSchema>

export const TypesV1ProfileAnnotationSchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(v.string(), v.description('Annotation key [hidden]')),
      value: v.pipe(v.string(), v.description('Annotation value [hidden]')),
    }),
  ),
  v.description(
    "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  ),
)

export type TypesV1ProfileAnnotation = v.InferOutput<typeof TypesV1ProfileAnnotationSchema>

export const TypesV1ExemplarSchema = v.pipe(
  v.partial(
    v.strictObject({
      timestamp: v.pipe(
        v.union([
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
          v.string(),
        ]),
        v.description('Milliseconds since epoch when the profile was captured.'),
        v.metadata({ examples: ['1730000023000'] }),
      ),
      profileId: v.pipe(
        v.string(),
        v.description('Unique identifier for the profile (UUID).'),
        v.metadata({ examples: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'] }),
      ),
      spanId: v.pipe(
        v.string(),
        v.description('Span ID if this profile was split by span during ingestion.'),
        v.metadata({ examples: ['00f067aa0ba902b7'] }),
      ),
      value: v.pipe(
        v.union([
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
          v.string(),
        ]),
        v.description(
          'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        ),
        v.metadata({ examples: ['2450000000'] }),
      ),
      labels: v.pipe(
        v.array(TypesV1LabelPairSchema),
        v.description(
          'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
        ),
      ),
      traceId: v.pipe(
        v.string(),
        v.description(
          'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
        ),
        v.metadata({ examples: ['4bf92f3577b34da6a3ce929d0e0e4736'] }),
      ),
    }),
  ),
  v.description(
    'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  ),
)

export type TypesV1Exemplar = v.InferOutput<typeof TypesV1ExemplarSchema>

export const TypesV1PointSchema = v.partial(
  v.strictObject({
    value: v.number(),
    timestamp: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds unix timestamp'),
    ),
    annotations: v.array(TypesV1ProfileAnnotationSchema),
    exemplars: v.pipe(
      v.array(TypesV1ExemplarSchema),
      v.description(
        'Exemplars are samples of individual profiles that contributed to this aggregated point',
      ),
    ),
  }),
)

export type TypesV1Point = v.InferOutput<typeof TypesV1PointSchema>

export const TypesV1SeriesSchema = v.partial(
  v.strictObject({ labels: v.array(TypesV1LabelPairSchema), points: v.array(TypesV1PointSchema) }),
)

export type TypesV1Series = v.InferOutput<typeof TypesV1SeriesSchema>

export const IngesterV1MergeProfilesLabelsResponseSchema = v.partial(
  v.strictObject({
    selectedProfiles: v.pipe(
      IngesterV1ProfileSetsSchema,
      v.description(
        'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
      ),
    ),
    series: v.pipe(
      v.array(TypesV1SeriesSchema),
      v.description('The list of series for the profile with their respective value'),
    ),
  }),
)

export type IngesterV1MergeProfilesLabelsResponse = v.InferOutput<
  typeof IngesterV1MergeProfilesLabelsResponseSchema
>

export const IngesterV1MergeProfilesPprofRequestSchema = v.partial(
  v.strictObject({
    request: v.pipe(
      IngesterV1SelectProfilesRequestSchema,
      v.description(
        'The client starts the stream with a request containing the profile type and the labels.',
      ),
    ),
    maxNodes: v.pipe(
      v.nullable(
        v.union([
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
          v.string(),
        ]),
      ),
      v.description('Max nodes in the resulting profile.'),
    ),
    stackTraceSelector: v.pipe(
      v.nullable(TypesV1StackTraceSelectorSchema),
      v.description('Select stack traces that match the provided selector.'),
    ),
    profiles: v.pipe(
      v.array(v.boolean()),
      v.description('On a batch of profiles, the client sends the profiles to keep for merging.'),
    ),
  }),
)

export type IngesterV1MergeProfilesPprofRequest = v.InferOutput<
  typeof IngesterV1MergeProfilesPprofRequestSchema
>

export const IngesterV1MergeProfilesPprofResponseSchema = v.partial(
  v.strictObject({
    selectedProfiles: v.pipe(
      IngesterV1ProfileSetsSchema,
      v.description(
        'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
      ),
    ),
    result: v.pipe(v.string(), v.description('The merge result in the pprof format.')),
  }),
)

export type IngesterV1MergeProfilesPprofResponse = v.InferOutput<
  typeof IngesterV1MergeProfilesPprofResponseSchema
>

export const IngesterV1MergeProfilesStacktracesRequestSchema = v.partial(
  v.strictObject({
    request: v.pipe(
      IngesterV1SelectProfilesRequestSchema,
      v.description(
        'The client starts the stream with a request containing the profile type and the labels.',
      ),
    ),
    maxNodes: v.pipe(
      v.nullable(
        v.union([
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
          v.string(),
        ]),
      ),
      v.description('Max nodes in the resulting tree.'),
    ),
    profiles: v.pipe(
      v.array(v.boolean()),
      v.description('On a batch of profiles, the client sends the profiles to keep for merging.'),
    ),
  }),
)

export type IngesterV1MergeProfilesStacktracesRequest = v.InferOutput<
  typeof IngesterV1MergeProfilesStacktracesRequestSchema
>

export const IngesterV1StacktracesMergeFormatSchema = v.picklist([
  'MERGE_FORMAT_UNSPECIFIED',
  'MERGE_FORMAT_STACKTRACES',
  'MERGE_FORMAT_TREE',
])

export type IngesterV1StacktracesMergeFormat = v.InferOutput<
  typeof IngesterV1StacktracesMergeFormatSchema
>

export const IngesterV1StacktraceSampleSchema = v.partial(
  v.strictObject({
    functionIds: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    value: v.union([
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
      v.string(),
    ]),
  }),
)

export type IngesterV1StacktraceSample = v.InferOutput<typeof IngesterV1StacktraceSampleSchema>

export const IngesterV1MergeProfilesStacktracesResultSchema = v.partial(
  v.strictObject({
    format: IngesterV1StacktracesMergeFormatSchema,
    stacktraces: v.pipe(
      v.array(IngesterV1StacktraceSampleSchema),
      v.description('The list of stracktraces with their respective value'),
    ),
    functionNames: v.array(v.string()),
    treeBytes: v.pipe(v.string(), v.description('Merge result marshaled to pyroscope tree bytes.')),
  }),
)

export type IngesterV1MergeProfilesStacktracesResult = v.InferOutput<
  typeof IngesterV1MergeProfilesStacktracesResultSchema
>

export const IngesterV1MergeProfilesStacktracesResponseSchema = v.partial(
  v.strictObject({
    selectedProfiles: v.pipe(
      IngesterV1ProfileSetsSchema,
      v.description(
        'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
      ),
    ),
    result: v.pipe(
      IngesterV1MergeProfilesStacktracesResultSchema,
      v.description('The list of stracktraces for the profile with their respective value'),
    ),
  }),
)

export type IngesterV1MergeProfilesStacktracesResponse = v.InferOutput<
  typeof IngesterV1MergeProfilesStacktracesResponseSchema
>

export const IngesterV1SelectSpanProfileRequestSchema = v.partial(
  v.strictObject({
    labelSelector: v.string(),
    type: TypesV1ProfileTypeSchema,
    start: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds since epoch.'),
    ),
    end: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds since epoch.'),
    ),
    spanSelector: v.pipe(v.array(v.string()), v.description('List of span identifiers.')),
    hints: v.pipe(v.nullable(IngesterV1HintsSchema), v.description('Optional: Hints for querying')),
  }),
)

export type IngesterV1SelectSpanProfileRequest = v.InferOutput<
  typeof IngesterV1SelectSpanProfileRequestSchema
>

export const IngesterV1MergeSpanProfileRequestSchema = v.partial(
  v.strictObject({
    request: v.pipe(
      IngesterV1SelectSpanProfileRequestSchema,
      v.description(
        'The client starts the stream with a request containing the profile type and the labels.',
      ),
    ),
    maxNodes: v.pipe(
      v.nullable(
        v.union([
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
          v.string(),
        ]),
      ),
      v.description('Max nodes in the resulting tree.'),
    ),
    profiles: v.pipe(
      v.array(v.boolean()),
      v.description('On a batch of profiles, the client sends the profiles to keep for merging.'),
    ),
  }),
)

export type IngesterV1MergeSpanProfileRequest = v.InferOutput<
  typeof IngesterV1MergeSpanProfileRequestSchema
>

export const IngesterV1MergeSpanProfileResultSchema = v.partial(
  v.strictObject({ treeBytes: v.string() }),
)

export type IngesterV1MergeSpanProfileResult = v.InferOutput<
  typeof IngesterV1MergeSpanProfileResultSchema
>

export const IngesterV1MergeSpanProfileResponseSchema = v.partial(
  v.strictObject({
    selectedProfiles: v.pipe(
      IngesterV1ProfileSetsSchema,
      v.description(
        'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
      ),
    ),
    result: v.pipe(
      IngesterV1MergeSpanProfileResultSchema,
      v.description('The list of stracktraces for the profile with their respective value'),
    ),
  }),
)

export type IngesterV1MergeSpanProfileResponse = v.InferOutput<
  typeof IngesterV1MergeSpanProfileResponseSchema
>

export const IngesterV1ProfileTypesRequestSchema = v.partial(
  v.strictObject({
    start: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds since epoch.'),
    ),
    end: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds since epoch.'),
    ),
  }),
)

export type IngesterV1ProfileTypesRequest = v.InferOutput<
  typeof IngesterV1ProfileTypesRequestSchema
>

export const IngesterV1ProfileTypesResponseSchema = v.partial(
  v.strictObject({ profileTypes: v.array(TypesV1ProfileTypeSchema) }),
)

export type IngesterV1ProfileTypesResponse = v.InferOutput<
  typeof IngesterV1ProfileTypesResponseSchema
>

export const IngesterV1SeriesRequestSchema = v.partial(
  v.strictObject({
    matchers: v.array(v.string()),
    labelNames: v.array(v.string()),
    start: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description(
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      ),
    ),
    end: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description(
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      ),
    ),
  }),
)

export type IngesterV1SeriesRequest = v.InferOutput<typeof IngesterV1SeriesRequestSchema>

export const IngesterV1SeriesResponseSchema = v.partial(
  v.strictObject({ labelsSet: v.array(TypesV1LabelsSchema) }),
)

export type IngesterV1SeriesResponse = v.InferOutput<typeof IngesterV1SeriesResponseSchema>

export const PushV1RawSampleSchema = v.pipe(
  v.partial(
    v.strictObject({
      rawProfile: v.pipe(
        v.string(),
        v.description('raw_profile is the set of bytes of the pprof profile'),
        v.metadata({ examples: ['PROFILE_BASE64'] }),
      ),
      ID: v.pipe(
        v.string(),
        v.description('UUID of the profile'),
        v.metadata({ examples: ['734FD599-6865-419E-9475-932762D8F469'] }),
      ),
    }),
  ),
  v.description('RawSample is the set of bytes that correspond to a pprof profile'),
)

export type PushV1RawSample = v.InferOutput<typeof PushV1RawSampleSchema>

export const PushV1RawProfileSeriesSchema = v.pipe(
  v.partial(
    v.strictObject({
      labels: v.pipe(
        v.array(TypesV1LabelPairSchema),
        v.description('LabelPair is the key value pairs to identify the corresponding profile'),
      ),
      samples: v.pipe(
        v.array(PushV1RawSampleSchema),
        v.description('samples are the set of profile bytes'),
      ),
      annotations: v.pipe(
        v.array(TypesV1ProfileAnnotationSchema),
        v.description(
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
        ),
      ),
    }),
  ),
  v.description('RawProfileSeries represents the pprof profile and its associated labels'),
)

export type PushV1RawProfileSeries = v.InferOutput<typeof PushV1RawProfileSeriesSchema>

export const PushV1PushRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      series: v.pipe(
        v.array(PushV1RawProfileSeriesSchema),
        v.description('series is a set raw pprof profiles and accompanying labels'),
      ),
    }),
  ),
  v.description('WriteRawRequest writes a pprof profile'),
)

export type PushV1PushRequest = v.InferOutput<typeof PushV1PushRequestSchema>

export const PushV1PushResponseSchema = v.partial(v.strictObject({}))

export type PushV1PushResponse = v.InferOutput<typeof PushV1PushResponseSchema>

export const TypesV1GetProfileStatsRequestSchema = v.partial(v.strictObject({}))

export type TypesV1GetProfileStatsRequest = v.InferOutput<
  typeof TypesV1GetProfileStatsRequestSchema
>

export const TypesV1GetProfileStatsResponseSchema = v.partial(
  v.strictObject({
    dataIngested: v.pipe(
      v.boolean(),
      v.description('Whether we received any data at any time in the past.'),
    ),
    oldestProfileTime: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds since epoch.'),
    ),
    newestProfileTime: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Milliseconds since epoch.'),
    ),
  }),
)

export type TypesV1GetProfileStatsResponse = v.InferOutput<
  typeof TypesV1GetProfileStatsResponseSchema
>

export const TypesV1LabelNamesRequestSchema = v.partial(
  v.strictObject({
    matchers: v.pipe(v.array(v.string()), v.description('List of Label selectors')),
    start: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Query from this point in time, given in Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Query to this point in time, given in Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
  }),
)

export type TypesV1LabelNamesRequest = v.InferOutput<typeof TypesV1LabelNamesRequestSchema>

export const TypesV1LabelNamesResponseSchema = v.partial(
  v.strictObject({ names: v.array(v.string()) }),
)

export type TypesV1LabelNamesResponse = v.InferOutput<typeof TypesV1LabelNamesResponseSchema>

export const TypesV1LabelValuesRequestSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('Name of the label'),
      v.metadata({ examples: ['service_name'] }),
    ),
    matchers: v.pipe(v.array(v.string()), v.description('List of Label selectors')),
    start: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Query from this point in time, given in Milliseconds since epoch.'),
      v.metadata({ examples: ['1676282400000'] }),
    ),
    end: v.pipe(
      v.union([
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
        v.string(),
      ]),
      v.description('Query to this point in time, given in Milliseconds since epoch.'),
      v.metadata({ examples: ['1676289600000'] }),
    ),
  }),
)

export type TypesV1LabelValuesRequest = v.InferOutput<typeof TypesV1LabelValuesRequestSchema>

export const TypesV1LabelValuesResponseSchema = v.partial(
  v.strictObject({ names: v.array(v.string()) }),
)

export type TypesV1LabelValuesResponse = v.InferOutput<typeof TypesV1LabelValuesResponseSchema>

export const postIngesterV1IngesterServiceBlockMetadataHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: IngesterV1BlockMetadataRequestSchema,
  response: IngesterV1BlockMetadataResponseSchema,
})

export const postIngesterV1IngesterServiceFlushHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: IngesterV1FlushRequestSchema,
  response: IngesterV1FlushResponseSchema,
})

export const postIngesterV1IngesterServiceGetBlockStatsHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: IngesterV1GetBlockStatsRequestSchema,
  response: IngesterV1GetBlockStatsResponseSchema,
})

export const postIngesterV1IngesterServiceGetProfileStatsHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: TypesV1GetProfileStatsRequestSchema,
  response: TypesV1GetProfileStatsResponseSchema,
})

export const postIngesterV1IngesterServiceLabelNamesHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: TypesV1LabelNamesRequestSchema,
  response: TypesV1LabelNamesResponseSchema,
})

export const postIngesterV1IngesterServiceLabelValuesHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: TypesV1LabelValuesRequestSchema,
  response: TypesV1LabelValuesResponseSchema,
})

export const postIngesterV1IngesterServiceProfileTypesHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: IngesterV1ProfileTypesRequestSchema,
  response: IngesterV1ProfileTypesResponseSchema,
})

export const postIngesterV1IngesterServicePushHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: PushV1PushRequestSchema,
  response: PushV1PushResponseSchema,
})

export const postIngesterV1IngesterServiceSeriesHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: IngesterV1SeriesRequestSchema,
  response: IngesterV1SeriesResponseSchema,
})
