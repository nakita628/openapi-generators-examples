import { t } from 'elysia'

export const ConnectProtocolVersionSchema = t.Literal(1, {
  title: 'Connect-Protocol-Version',
  description: 'Define the version of the Connect protocol',
})

export const ConnectTimeoutHeaderSchema = t.Number({
  title: 'Connect-Timeout-Ms',
  description: 'Define the timeout, in ms',
})

export const ConnectErrorDetailsAnySchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: t.Optional(
      t.File({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: t.Optional(t.Object({}, { title: 'Any', description: 'Detailed error information.' })),
  },
  {
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export const ConnectErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          examples: ['not_found'],
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          default: undefined,
        },
      ),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: t.Optional(
      t.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    title: 'Connect Error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export const IngesterV1BlockHintsSchema = t.Object(
  {
    ulids: t.Optional(
      t.Array(t.String(), { title: 'ulids', description: 'The ULID of blocks to query' }),
    ),
    deduplication: t.Optional(
      t.Boolean({
        title: 'deduplication',
        description:
          'When all blocks are compacted, there is no effect of the replication factor, hence we do not need to run deduplication.',
      }),
    ),
  },
  { additionalProperties: false, title: 'BlockHints' },
)

export const IngesterV1BlockMetadataRequestSchema = t.Object(
  {
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'start',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
        t.String({
          title: 'start',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'end',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
        t.String({
          title: 'end',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'BlockMetadataRequest' },
)

export const TypesV1BlockCompactionSchema = t.Object(
  {
    level: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'level' }),
    ),
    sources: t.Optional(t.Array(t.String(), { title: 'sources' })),
    parents: t.Optional(t.Array(t.String(), { title: 'parents' })),
  },
  { additionalProperties: false, title: 'BlockCompaction' },
)

export const TypesV1LabelPairSchema = t.Object(
  {
    name: t.Optional(
      t.String({ examples: ['service_name'], title: 'name', description: 'Label name' }),
    ),
    value: t.Optional(
      t.String({ examples: ['my_service'], title: 'value', description: 'Label value' }),
    ),
  },
  { additionalProperties: false, title: 'LabelPair' },
)

export const TypesV1BlockInfoSchema = t.Object(
  {
    ulid: t.Optional(t.String({ title: 'ulid' })),
    minTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'min_time' }),
        t.String({ title: 'min_time' }),
      ]),
    ),
    maxTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'max_time' }),
        t.String({ title: 'max_time' }),
      ]),
    ),
    compaction: t.Optional(TypesV1BlockCompactionSchema),
    labels: t.Optional(t.Array(TypesV1LabelPairSchema, { title: 'labels' })),
  },
  { additionalProperties: false, title: 'BlockInfo' },
)

export const IngesterV1BlockMetadataResponseSchema = t.Object(
  {
    blocks: t.Optional(
      t.Array(TypesV1BlockInfoSchema, {
        title: 'blocks',
        description: 'Blocks that are present on the instance for the start to end period',
      }),
    ),
  },
  { additionalProperties: false, title: 'BlockMetadataResponse' },
)

export const IngesterV1BlockStatsSchema = t.Object(
  {
    seriesCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'series_count' }),
        t.String({ title: 'series_count' }),
      ]),
    ),
    profileCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'profile_count' }),
        t.String({ title: 'profile_count' }),
      ]),
    ),
    sampleCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'sample_count' }),
        t.String({ title: 'sample_count' }),
      ]),
    ),
    indexBytes: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'index_bytes' }),
        t.String({ title: 'index_bytes' }),
      ]),
    ),
    profileBytes: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'profile_bytes' }),
        t.String({ title: 'profile_bytes' }),
      ]),
    ),
    symbolBytes: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'symbol_bytes' }),
        t.String({ title: 'symbol_bytes' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'BlockStats' },
)

export const IngesterV1FlushRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'FlushRequest' },
)

export const IngesterV1FlushResponseSchema = t.Object(
  {},
  { additionalProperties: false, title: 'FlushResponse' },
)

export const IngesterV1GetBlockStatsRequestSchema = t.Object(
  { ulids: t.Optional(t.Array(t.String(), { title: 'ulids' })) },
  { additionalProperties: false, title: 'GetBlockStatsRequest' },
)

export const IngesterV1GetBlockStatsResponseSchema = t.Object(
  { blockStats: t.Optional(t.Array(IngesterV1BlockStatsSchema, { title: 'block_stats' })) },
  { additionalProperties: false, title: 'GetBlockStatsResponse' },
)

export const IngesterV1HintsSchema = t.Object(
  { block: t.Optional(IngesterV1BlockHintsSchema) },
  {
    additionalProperties: false,
    title: 'Hints',
    description: 'Hints are used to propagate information about querying',
  },
)

export const TypesV1ProfileTypeSchema = t.Object(
  {
    ID: t.Optional(t.String({ title: 'ID' })),
    name: t.Optional(t.String({ title: 'name' })),
    sampleType: t.Optional(t.String({ title: 'sample_type' })),
    sampleUnit: t.Optional(t.String({ title: 'sample_unit' })),
    periodType: t.Optional(t.String({ title: 'period_type' })),
    periodUnit: t.Optional(t.String({ title: 'period_unit' })),
  },
  { additionalProperties: false, title: 'ProfileType' },
)

export const TypesV1TimeSeriesAggregationTypeSchema = t.UnionEnum(
  ['TIME_SERIES_AGGREGATION_TYPE_SUM', 'TIME_SERIES_AGGREGATION_TYPE_AVERAGE'],
  { title: 'TimeSeriesAggregationType', default: undefined },
)

export const IngesterV1SelectProfilesRequestSchema = t.Object(
  {
    labelSelector: t.Optional(t.String({ title: 'label_selector' })),
    type: t.Optional(TypesV1ProfileTypeSchema),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'start', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'end', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    hints: t.Optional(IngesterV1HintsSchema),
    aggregation: t.Optional(TypesV1TimeSeriesAggregationTypeSchema),
  },
  { additionalProperties: false, title: 'SelectProfilesRequest' },
)

export const TypesV1LocationSchema = t.Object(
  { name: t.Optional(t.String({ title: 'name' })) },
  { additionalProperties: false, title: 'Location' },
)

export const TypesV1GoPGOSchema = t.Object(
  {
    keepLocations: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'keep_locations',
        description: 'Specifies the number of leaf locations to keep.',
      }),
    ),
    aggregateCallees: t.Optional(
      t.Boolean({
        title: 'aggregate_callees',
        description:
          'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
      }),
    ),
  },
  { additionalProperties: false, title: 'GoPGO' },
)

export const TypesV1StackTraceSelectorSchema = t.Object(
  {
    callSite: t.Optional(
      t.Array(TypesV1LocationSchema, {
        title: 'call_site',
        description:
          'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
      }),
    ),
    goPgo: t.Optional(TypesV1GoPGOSchema),
  },
  {
    additionalProperties: false,
    title: 'StackTraceSelector',
    description: 'StackTraceSelector is used for filtering stack traces by locations.',
  },
)

export const IngesterV1MergeProfilesLabelsRequestSchema = t.Object(
  {
    request: t.Optional(IngesterV1SelectProfilesRequestSchema),
    by: t.Optional(t.Array(t.String(), { title: 'by', description: 'The labels to merge by' })),
    stackTraceSelector: t.Optional(TypesV1StackTraceSelectorSchema),
    profiles: t.Optional(
      t.Array(t.Boolean(), {
        title: 'profiles',
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  },
  { additionalProperties: false, title: 'MergeProfilesLabelsRequest' },
)

export const TypesV1LabelsSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
  },
  { additionalProperties: false, title: 'Labels' },
)

export const IngesterV1SeriesProfileSchema = t.Object(
  {
    labelIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'labelIndex',
        description: 'The labels index of the series',
      }),
    ),
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp',
          description: 'timestamp in milliseconds',
        }),
        t.String({ title: 'timestamp', description: 'timestamp in milliseconds' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'SeriesProfile' },
)

export const IngesterV1ProfileSetsSchema = t.Object(
  {
    labelsSets: t.Optional(
      t.Array(TypesV1LabelsSchema, {
        title: 'labelsSets',
        description: 'DEPRECATED: Use fingerprints instead.',
      }),
    ),
    profiles: t.Optional(t.Array(IngesterV1SeriesProfileSchema, { title: 'profiles' })),
    fingerprints: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'fingerprints',
      }),
    ),
  },
  { additionalProperties: false, title: 'ProfileSets' },
)

export const TypesV1ProfileAnnotationSchema = t.Object(
  {
    key: t.Optional(t.String({ title: 'key', description: 'Annotation key [hidden]' })),
    value: t.Optional(t.String({ title: 'value', description: 'Annotation value [hidden]' })),
  },
  {
    additionalProperties: false,
    title: 'ProfileAnnotation',
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  },
)

export const TypesV1ExemplarSchema = t.Object(
  {
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1730000023000'],
          title: 'timestamp',
          description: 'Milliseconds since epoch when the profile was captured.',
        }),
        t.String({
          examples: ['1730000023000'],
          title: 'timestamp',
          description: 'Milliseconds since epoch when the profile was captured.',
        }),
      ]),
    ),
    profileId: t.Optional(
      t.String({
        examples: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
        title: 'profile_id',
        description: 'Unique identifier for the profile (UUID).',
      }),
    ),
    spanId: t.Optional(
      t.String({
        examples: ['00f067aa0ba902b7'],
        title: 'span_id',
        description: 'Span ID if this profile was split by span during ingestion.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['2450000000'],
          title: 'value',
          description:
            'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        }),
        t.String({
          examples: ['2450000000'],
          title: 'value',
          description:
            'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        }),
      ]),
    ),
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description:
          'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
      }),
    ),
    traceId: t.Optional(
      t.String({
        examples: ['4bf92f3577b34da6a3ce929d0e0e4736'],
        title: 'trace_id',
        description:
          'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Exemplar',
    description:
      'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  },
)

export const TypesV1PointSchema = t.Object(
  {
    value: t.Optional(t.Number({ format: 'double', title: 'value' })),
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp',
          description: 'Milliseconds unix timestamp',
        }),
        t.String({ title: 'timestamp', description: 'Milliseconds unix timestamp' }),
      ]),
    ),
    annotations: t.Optional(t.Array(TypesV1ProfileAnnotationSchema, { title: 'annotations' })),
    exemplars: t.Optional(
      t.Array(TypesV1ExemplarSchema, {
        title: 'exemplars',
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      }),
    ),
  },
  { additionalProperties: false, title: 'Point' },
)

export const TypesV1SeriesSchema = t.Object(
  {
    labels: t.Optional(t.Array(TypesV1LabelPairSchema, { title: 'labels' })),
    points: t.Optional(t.Array(TypesV1PointSchema, { title: 'points' })),
  },
  { additionalProperties: false, title: 'Series' },
)

export const IngesterV1MergeProfilesLabelsResponseSchema = t.Object(
  {
    selectedProfiles: t.Optional(IngesterV1ProfileSetsSchema),
    series: t.Optional(
      t.Array(TypesV1SeriesSchema, {
        title: 'series',
        description: 'The list of series for the profile with their respective value',
      }),
    ),
  },
  { additionalProperties: false, title: 'MergeProfilesLabelsResponse' },
)

export const IngesterV1MergeProfilesPprofRequestSchema = t.Object(
  {
    request: t.Optional(IngesterV1SelectProfilesRequestSchema),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'max_nodes',
            description: 'Max nodes in the resulting profile.',
          }),
          t.String({ title: 'max_nodes', description: 'Max nodes in the resulting profile.' }),
        ]),
        t.Null(),
      ]),
    ),
    stackTraceSelector: t.Optional(TypesV1StackTraceSelectorSchema),
    profiles: t.Optional(
      t.Array(t.Boolean(), {
        title: 'profiles',
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  },
  { additionalProperties: false, title: 'MergeProfilesPprofRequest' },
)

export const IngesterV1MergeProfilesPprofResponseSchema = t.Object(
  {
    selectedProfiles: t.Optional(IngesterV1ProfileSetsSchema),
    result: t.Optional(
      t.String({
        format: 'byte',
        title: 'result',
        description: 'The merge result in the pprof format.',
      }),
    ),
  },
  { additionalProperties: false, title: 'MergeProfilesPprofResponse' },
)

export const IngesterV1MergeProfilesStacktracesRequestSchema = t.Object(
  {
    request: t.Optional(IngesterV1SelectProfilesRequestSchema),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'max_nodes',
            description: 'Max nodes in the resulting tree.',
          }),
          t.String({ title: 'max_nodes', description: 'Max nodes in the resulting tree.' }),
        ]),
        t.Null(),
      ]),
    ),
    profiles: t.Optional(
      t.Array(t.Boolean(), {
        title: 'profiles',
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  },
  { additionalProperties: false, title: 'MergeProfilesStacktracesRequest' },
)

export const IngesterV1StacktracesMergeFormatSchema = t.UnionEnum(
  ['MERGE_FORMAT_UNSPECIFIED', 'MERGE_FORMAT_STACKTRACES', 'MERGE_FORMAT_TREE'],
  { title: 'StacktracesMergeFormat', default: undefined },
)

export const IngesterV1StacktraceSampleSchema = t.Object(
  {
    functionIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        title: 'function_ids',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'value' }),
        t.String({ title: 'value' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'StacktraceSample' },
)

export const IngesterV1MergeProfilesStacktracesResultSchema = t.Object(
  {
    format: t.Optional(IngesterV1StacktracesMergeFormatSchema),
    stacktraces: t.Optional(
      t.Array(IngesterV1StacktraceSampleSchema, {
        title: 'stacktraces',
        description: 'The list of stracktraces with their respective value',
      }),
    ),
    functionNames: t.Optional(t.Array(t.String(), { title: 'function_names' })),
    treeBytes: t.Optional(
      t.String({
        format: 'byte',
        title: 'tree_bytes',
        description: 'Merge result marshaled to pyroscope tree bytes.',
      }),
    ),
  },
  { additionalProperties: false, title: 'MergeProfilesStacktracesResult' },
)

export const IngesterV1MergeProfilesStacktracesResponseSchema = t.Object(
  {
    selectedProfiles: t.Optional(IngesterV1ProfileSetsSchema),
    result: t.Optional(IngesterV1MergeProfilesStacktracesResultSchema),
  },
  { additionalProperties: false, title: 'MergeProfilesStacktracesResponse' },
)

export const IngesterV1SelectSpanProfileRequestSchema = t.Object(
  {
    labelSelector: t.Optional(t.String({ title: 'label_selector' })),
    type: t.Optional(TypesV1ProfileTypeSchema),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'start', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'end', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    spanSelector: t.Optional(
      t.Array(t.String(), { title: 'span_selector', description: 'List of span identifiers.' }),
    ),
    hints: t.Optional(IngesterV1HintsSchema),
  },
  { additionalProperties: false, title: 'SelectSpanProfileRequest' },
)

export const IngesterV1MergeSpanProfileRequestSchema = t.Object(
  {
    request: t.Optional(IngesterV1SelectSpanProfileRequestSchema),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'max_nodes',
            description: 'Max nodes in the resulting tree.',
          }),
          t.String({ title: 'max_nodes', description: 'Max nodes in the resulting tree.' }),
        ]),
        t.Null(),
      ]),
    ),
    profiles: t.Optional(
      t.Array(t.Boolean(), {
        title: 'profiles',
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  },
  { additionalProperties: false, title: 'MergeSpanProfileRequest' },
)

export const IngesterV1MergeSpanProfileResultSchema = t.Object(
  { treeBytes: t.Optional(t.String({ format: 'byte', title: 'tree_bytes' })) },
  { additionalProperties: false, title: 'MergeSpanProfileResult' },
)

export const IngesterV1MergeSpanProfileResponseSchema = t.Object(
  {
    selectedProfiles: t.Optional(IngesterV1ProfileSetsSchema),
    result: t.Optional(IngesterV1MergeSpanProfileResultSchema),
  },
  { additionalProperties: false, title: 'MergeSpanProfileResponse' },
)

export const IngesterV1ProfileTypesRequestSchema = t.Object(
  {
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'start', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'end', description: 'Milliseconds since epoch.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'ProfileTypesRequest' },
)

export const IngesterV1ProfileTypesResponseSchema = t.Object(
  { profileTypes: t.Optional(t.Array(TypesV1ProfileTypeSchema, { title: 'profile_types' })) },
  { additionalProperties: false, title: 'ProfileTypesResponse' },
)

export const IngesterV1SeriesRequestSchema = t.Object(
  {
    matchers: t.Optional(t.Array(t.String(), { title: 'matchers' })),
    labelNames: t.Optional(t.Array(t.String(), { title: 'label_names' })),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'start',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
        t.String({
          title: 'start',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'end',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
        t.String({
          title: 'end',
          description:
            'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'SeriesRequest' },
)

export const IngesterV1SeriesResponseSchema = t.Object(
  { labelsSet: t.Optional(t.Array(TypesV1LabelsSchema, { title: 'labels_set' })) },
  { additionalProperties: false, title: 'SeriesResponse' },
)

export const PushV1RawSampleSchema = t.Object(
  {
    rawProfile: t.Optional(
      t.String({
        format: 'byte',
        examples: ['PROFILE_BASE64'],
        title: 'raw_profile',
        description: 'raw_profile is the set of bytes of the pprof profile',
      }),
    ),
    ID: t.Optional(
      t.String({
        examples: ['734FD599-6865-419E-9475-932762D8F469'],
        title: 'ID',
        description: 'UUID of the profile',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'RawSample',
    description: 'RawSample is the set of bytes that correspond to a pprof profile',
  },
)

export const PushV1RawProfileSeriesSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
    samples: t.Optional(
      t.Array(PushV1RawSampleSchema, {
        title: 'samples',
        description: 'samples are the set of profile bytes',
      }),
    ),
    annotations: t.Optional(
      t.Array(TypesV1ProfileAnnotationSchema, {
        title: 'annotations',
        description:
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'RawProfileSeries',
    description: 'RawProfileSeries represents the pprof profile and its associated labels',
  },
)

export const PushV1PushRequestSchema = t.Object(
  {
    series: t.Optional(
      t.Array(PushV1RawProfileSeriesSchema, {
        title: 'series',
        description: 'series is a set raw pprof profiles and accompanying labels',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PushRequest',
    description: 'WriteRawRequest writes a pprof profile',
  },
)

export const PushV1PushResponseSchema = t.Object(
  {},
  { additionalProperties: false, title: 'PushResponse' },
)

export const TypesV1GetProfileStatsRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'GetProfileStatsRequest' },
)

export const TypesV1GetProfileStatsResponseSchema = t.Object(
  {
    dataIngested: t.Optional(
      t.Boolean({
        title: 'data_ingested',
        description: 'Whether we received any data at any time in the past.',
      }),
    ),
    oldestProfileTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'oldest_profile_time',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'oldest_profile_time', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    newestProfileTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'newest_profile_time',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'newest_profile_time', description: 'Milliseconds since epoch.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'GetProfileStatsResponse' },
)

export const TypesV1LabelNamesRequestSchema = t.Object(
  {
    matchers: t.Optional(
      t.Array(t.String(), { title: 'matchers', description: 'List of Label selectors' }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Query from this point in time, given in Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Query from this point in time, given in Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Query to this point in time, given in Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Query to this point in time, given in Milliseconds since epoch.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'LabelNamesRequest' },
)

export const TypesV1LabelNamesResponseSchema = t.Object(
  { names: t.Optional(t.Array(t.String(), { title: 'names' })) },
  { additionalProperties: false, title: 'LabelNamesResponse' },
)

export const TypesV1LabelValuesRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({ examples: ['service_name'], title: 'name', description: 'Name of the label' }),
    ),
    matchers: t.Optional(
      t.Array(t.String(), { title: 'matchers', description: 'List of Label selectors' }),
    ),
    start: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676282400000'],
          title: 'start',
          description: 'Query from this point in time, given in Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676282400000'],
          title: 'start',
          description: 'Query from this point in time, given in Milliseconds since epoch.',
        }),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          examples: ['1676289600000'],
          title: 'end',
          description: 'Query to this point in time, given in Milliseconds since epoch.',
        }),
        t.String({
          examples: ['1676289600000'],
          title: 'end',
          description: 'Query to this point in time, given in Milliseconds since epoch.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'LabelValuesRequest' },
)

export const TypesV1LabelValuesResponseSchema = t.Object(
  { names: t.Optional(t.Array(t.String(), { title: 'names' })) },
  { additionalProperties: false, title: 'LabelValuesResponse' },
)
