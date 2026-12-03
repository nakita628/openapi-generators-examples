import { Type, type Static } from 'typebox'

export const ConnectProtocolVersionSchema = Type.Literal(1, {
  ref: 'connect-protocol-version',
  description: 'Define the version of the Connect protocol',
})

export type ConnectProtocolVersion = Static<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Type.Number({
  ref: 'connect-timeout-header',
  description: 'Define the timeout, in ms',
})

export type ConnectTimeoutHeader = Static<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: Type.Optional(
      Type.Union([Type.Any({ description: 'Detailed error information.' })], {
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      }),
    ),
  },
  {
    ref: 'connect.error_details.Any',
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export type ConnectErrorDetailsAny = Static<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('canceled'),
          Type.Literal('unknown'),
          Type.Literal('invalid_argument'),
          Type.Literal('deadline_exceeded'),
          Type.Literal('not_found'),
          Type.Literal('already_exists'),
          Type.Literal('permission_denied'),
          Type.Literal('resource_exhausted'),
          Type.Literal('failed_precondition'),
          Type.Literal('aborted'),
          Type.Literal('out_of_range'),
          Type.Literal('unimplemented'),
          Type.Literal('internal'),
          Type.Literal('unavailable'),
          Type.Literal('data_loss'),
          Type.Literal('unauthenticated'),
        ],
        {
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          examples: ['not_found'],
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: Type.Optional(
      Type.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    ref: 'connect.error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export type ConnectError = Static<typeof ConnectErrorSchema>

export const IngesterV1BlockHintsSchema = Type.Object(
  {
    ulids: Type.Optional(Type.Array(Type.String(), { description: 'The ULID of blocks to query' })),
    deduplication: Type.Optional(
      Type.Boolean({
        description:
          'When all blocks are compacted, there is no effect of the replication factor, hence we do not need to run deduplication.',
      }),
    ),
  },
  { ref: 'ingester.v1.BlockHints', additionalProperties: false },
)

export type IngesterV1BlockHints = Static<typeof IngesterV1BlockHintsSchema>

export const IngesterV1BlockMetadataRequestSchema = Type.Object(
  {
    start: Type.Optional(
      Type.String({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      }),
    ),
    end: Type.Optional(
      Type.String({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      }),
    ),
  },
  { ref: 'ingester.v1.BlockMetadataRequest', additionalProperties: false },
)

export type IngesterV1BlockMetadataRequest = Static<typeof IngesterV1BlockMetadataRequestSchema>

export const TypesV1BlockCompactionSchema = Type.Object(
  {
    level: Type.Optional(Type.Integer()),
    sources: Type.Optional(Type.Array(Type.String())),
    parents: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'types.v1.BlockCompaction', additionalProperties: false },
)

export type TypesV1BlockCompaction = Static<typeof TypesV1BlockCompactionSchema>

export const TypesV1LabelPairSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Label name', examples: ['service_name'] })),
    value: Type.Optional(Type.String({ description: 'Label value', examples: ['my_service'] })),
  },
  { ref: 'types.v1.LabelPair', additionalProperties: false },
)

export type TypesV1LabelPair = Static<typeof TypesV1LabelPairSchema>

export const TypesV1BlockInfoSchema = Type.Object(
  {
    ulid: Type.Optional(Type.String()),
    minTime: Type.Optional(Type.String()),
    maxTime: Type.Optional(Type.String()),
    compaction: Type.Optional(TypesV1BlockCompactionSchema),
    labels: Type.Optional(Type.Array(TypesV1LabelPairSchema)),
  },
  { ref: 'types.v1.BlockInfo', additionalProperties: false },
)

export type TypesV1BlockInfo = Static<typeof TypesV1BlockInfoSchema>

export const IngesterV1BlockMetadataResponseSchema = Type.Object(
  {
    blocks: Type.Optional(
      Type.Array(TypesV1BlockInfoSchema, {
        description: 'Blocks that are present on the instance for the start to end period',
      }),
    ),
  },
  { ref: 'ingester.v1.BlockMetadataResponse', additionalProperties: false },
)

export type IngesterV1BlockMetadataResponse = Static<typeof IngesterV1BlockMetadataResponseSchema>

export const IngesterV1BlockStatsSchema = Type.Object(
  {
    seriesCount: Type.Optional(Type.String()),
    profileCount: Type.Optional(Type.String()),
    sampleCount: Type.Optional(Type.String()),
    indexBytes: Type.Optional(Type.String()),
    profileBytes: Type.Optional(Type.String()),
    symbolBytes: Type.Optional(Type.String()),
  },
  { ref: 'ingester.v1.BlockStats', additionalProperties: false },
)

export type IngesterV1BlockStats = Static<typeof IngesterV1BlockStatsSchema>

export const IngesterV1FlushRequestSchema = Type.Object(
  {},
  { ref: 'ingester.v1.FlushRequest', additionalProperties: false },
)

export type IngesterV1FlushRequest = Static<typeof IngesterV1FlushRequestSchema>

export const IngesterV1FlushResponseSchema = Type.Object(
  {},
  { ref: 'ingester.v1.FlushResponse', additionalProperties: false },
)

export type IngesterV1FlushResponse = Static<typeof IngesterV1FlushResponseSchema>

export const IngesterV1GetBlockStatsRequestSchema = Type.Object(
  { ulids: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ingester.v1.GetBlockStatsRequest', additionalProperties: false },
)

export type IngesterV1GetBlockStatsRequest = Static<typeof IngesterV1GetBlockStatsRequestSchema>

export const IngesterV1GetBlockStatsResponseSchema = Type.Object(
  { blockStats: Type.Optional(Type.Array(IngesterV1BlockStatsSchema)) },
  { ref: 'ingester.v1.GetBlockStatsResponse', additionalProperties: false },
)

export type IngesterV1GetBlockStatsResponse = Static<typeof IngesterV1GetBlockStatsResponseSchema>

export const IngesterV1HintsSchema = Type.Object(
  { block: Type.Optional(IngesterV1BlockHintsSchema) },
  {
    ref: 'ingester.v1.Hints',
    additionalProperties: false,
    description: 'Hints are used to propagate information about querying',
  },
)

export type IngesterV1Hints = Static<typeof IngesterV1HintsSchema>

export const TypesV1ProfileTypeSchema = Type.Object(
  {
    ID: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    sampleType: Type.Optional(Type.String()),
    sampleUnit: Type.Optional(Type.String()),
    periodType: Type.Optional(Type.String()),
    periodUnit: Type.Optional(Type.String()),
  },
  { ref: 'types.v1.ProfileType', additionalProperties: false },
)

export type TypesV1ProfileType = Static<typeof TypesV1ProfileTypeSchema>

export const TypesV1TimeSeriesAggregationTypeSchema = Type.Union(
  [
    Type.Literal('TIME_SERIES_AGGREGATION_TYPE_SUM'),
    Type.Literal('TIME_SERIES_AGGREGATION_TYPE_AVERAGE'),
  ],
  { ref: 'types.v1.TimeSeriesAggregationType' },
)

export type TypesV1TimeSeriesAggregationType = Static<typeof TypesV1TimeSeriesAggregationTypeSchema>

export const IngesterV1SelectProfilesRequestSchema = Type.Object(
  {
    labelSelector: Type.Optional(Type.String()),
    type: Type.Optional(TypesV1ProfileTypeSchema),
    start: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    end: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    hints: Type.Optional(Type.Union([IngesterV1HintsSchema, Type.Null()])),
    aggregation: Type.Optional(Type.Union([TypesV1TimeSeriesAggregationTypeSchema, Type.Null()])),
  },
  { ref: 'ingester.v1.SelectProfilesRequest', additionalProperties: false },
)

export type IngesterV1SelectProfilesRequest = Static<typeof IngesterV1SelectProfilesRequestSchema>

export const TypesV1LocationSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'types.v1.Location', additionalProperties: false },
)

export type TypesV1Location = Static<typeof TypesV1LocationSchema>

export const TypesV1GoPGOSchema = Type.Object(
  {
    keepLocations: Type.Optional(
      Type.Integer({ description: 'Specifies the number of leaf locations to keep.' }),
    ),
    aggregateCallees: Type.Optional(
      Type.Boolean({
        description:
          'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
      }),
    ),
  },
  { ref: 'types.v1.GoPGO', additionalProperties: false },
)

export type TypesV1GoPGO = Static<typeof TypesV1GoPGOSchema>

export const TypesV1StackTraceSelectorSchema = Type.Object(
  {
    callSite: Type.Optional(
      Type.Array(TypesV1LocationSchema, {
        description:
          'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
      }),
    ),
    goPgo: Type.Optional(TypesV1GoPGOSchema),
  },
  {
    ref: 'types.v1.StackTraceSelector',
    additionalProperties: false,
    description: 'StackTraceSelector is used for filtering stack traces by locations.',
  },
)

export type TypesV1StackTraceSelector = Static<typeof TypesV1StackTraceSelectorSchema>

export const IngesterV1MergeProfilesLabelsRequestSchema = Type.Object(
  {
    request: Type.Optional(IngesterV1SelectProfilesRequestSchema),
    by: Type.Optional(Type.Array(Type.String(), { description: 'The labels to merge by' })),
    stackTraceSelector: Type.Optional(Type.Union([TypesV1StackTraceSelectorSchema, Type.Null()])),
    profiles: Type.Optional(
      Type.Array(Type.Boolean(), {
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  },
  { ref: 'ingester.v1.MergeProfilesLabelsRequest', additionalProperties: false },
)

export type IngesterV1MergeProfilesLabelsRequest = Static<
  typeof IngesterV1MergeProfilesLabelsRequestSchema
>

export const TypesV1LabelsSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(TypesV1LabelPairSchema, {
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
  },
  { ref: 'types.v1.Labels', additionalProperties: false },
)

export type TypesV1Labels = Static<typeof TypesV1LabelsSchema>

export const IngesterV1SeriesProfileSchema = Type.Object(
  {
    labelIndex: Type.Optional(Type.Integer({ description: 'The labels index of the series' })),
    timestamp: Type.Optional(Type.String({ description: 'timestamp in milliseconds' })),
  },
  { ref: 'ingester.v1.SeriesProfile', additionalProperties: false },
)

export type IngesterV1SeriesProfile = Static<typeof IngesterV1SeriesProfileSchema>

export const IngesterV1ProfileSetsSchema = Type.Object(
  {
    labelsSets: Type.Optional(
      Type.Array(TypesV1LabelsSchema, { description: 'DEPRECATED: Use fingerprints instead.' }),
    ),
    profiles: Type.Optional(Type.Array(IngesterV1SeriesProfileSchema)),
    fingerprints: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ingester.v1.ProfileSets', additionalProperties: false },
)

export type IngesterV1ProfileSets = Static<typeof IngesterV1ProfileSetsSchema>

export const TypesV1ProfileAnnotationSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Annotation key [hidden]' })),
    value: Type.Optional(Type.String({ description: 'Annotation value [hidden]' })),
  },
  {
    ref: 'types.v1.ProfileAnnotation',
    additionalProperties: false,
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  },
)

export type TypesV1ProfileAnnotation = Static<typeof TypesV1ProfileAnnotationSchema>

export const TypesV1ExemplarSchema = Type.Object(
  {
    timestamp: Type.Optional(
      Type.String({
        description: 'Milliseconds since epoch when the profile was captured.',
        examples: ['1730000023000'],
      }),
    ),
    profileId: Type.Optional(
      Type.String({
        description: 'Unique identifier for the profile (UUID).',
        examples: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
      }),
    ),
    spanId: Type.Optional(
      Type.String({
        description: 'Span ID if this profile was split by span during ingestion.',
        examples: ['00f067aa0ba902b7'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        examples: ['2450000000'],
      }),
    ),
    labels: Type.Optional(
      Type.Array(TypesV1LabelPairSchema, {
        description:
          'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
      }),
    ),
    traceId: Type.Optional(
      Type.String({
        description:
          'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
        examples: ['4bf92f3577b34da6a3ce929d0e0e4736'],
      }),
    ),
  },
  {
    ref: 'types.v1.Exemplar',
    additionalProperties: false,
    description:
      'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  },
)

export type TypesV1Exemplar = Static<typeof TypesV1ExemplarSchema>

export const TypesV1PointSchema = Type.Object(
  {
    value: Type.Optional(Type.Number()),
    timestamp: Type.Optional(Type.String({ description: 'Milliseconds unix timestamp' })),
    annotations: Type.Optional(Type.Array(TypesV1ProfileAnnotationSchema)),
    exemplars: Type.Optional(
      Type.Array(TypesV1ExemplarSchema, {
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      }),
    ),
  },
  { ref: 'types.v1.Point', additionalProperties: false },
)

export type TypesV1Point = Static<typeof TypesV1PointSchema>

export const TypesV1SeriesSchema = Type.Object(
  {
    labels: Type.Optional(Type.Array(TypesV1LabelPairSchema)),
    points: Type.Optional(Type.Array(TypesV1PointSchema)),
  },
  { ref: 'types.v1.Series', additionalProperties: false },
)

export type TypesV1Series = Static<typeof TypesV1SeriesSchema>

export const IngesterV1MergeProfilesLabelsResponseSchema = Type.Object(
  {
    selectedProfiles: Type.Optional(IngesterV1ProfileSetsSchema),
    series: Type.Optional(
      Type.Array(TypesV1SeriesSchema, {
        description: 'The list of series for the profile with their respective value',
      }),
    ),
  },
  { ref: 'ingester.v1.MergeProfilesLabelsResponse', additionalProperties: false },
)

export type IngesterV1MergeProfilesLabelsResponse = Static<
  typeof IngesterV1MergeProfilesLabelsResponseSchema
>

export const IngesterV1MergeProfilesPprofRequestSchema = Type.Object(
  {
    request: Type.Optional(IngesterV1SelectProfilesRequestSchema),
    maxNodes: Type.Optional(
      Type.Union([
        Type.String({ description: 'Max nodes in the resulting profile.' }),
        Type.Null(),
      ]),
    ),
    stackTraceSelector: Type.Optional(Type.Union([TypesV1StackTraceSelectorSchema, Type.Null()])),
    profiles: Type.Optional(
      Type.Array(Type.Boolean(), {
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  },
  { ref: 'ingester.v1.MergeProfilesPprofRequest', additionalProperties: false },
)

export type IngesterV1MergeProfilesPprofRequest = Static<
  typeof IngesterV1MergeProfilesPprofRequestSchema
>

export const IngesterV1MergeProfilesPprofResponseSchema = Type.Object(
  {
    selectedProfiles: Type.Optional(IngesterV1ProfileSetsSchema),
    result: Type.Optional(Type.String({ description: 'The merge result in the pprof format.' })),
  },
  { ref: 'ingester.v1.MergeProfilesPprofResponse', additionalProperties: false },
)

export type IngesterV1MergeProfilesPprofResponse = Static<
  typeof IngesterV1MergeProfilesPprofResponseSchema
>

export const IngesterV1MergeProfilesStacktracesRequestSchema = Type.Object(
  {
    request: Type.Optional(IngesterV1SelectProfilesRequestSchema),
    maxNodes: Type.Optional(
      Type.Union([Type.String({ description: 'Max nodes in the resulting tree.' }), Type.Null()]),
    ),
    profiles: Type.Optional(
      Type.Array(Type.Boolean(), {
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  },
  { ref: 'ingester.v1.MergeProfilesStacktracesRequest', additionalProperties: false },
)

export type IngesterV1MergeProfilesStacktracesRequest = Static<
  typeof IngesterV1MergeProfilesStacktracesRequestSchema
>

export const IngesterV1StacktracesMergeFormatSchema = Type.Union(
  [
    Type.Literal('MERGE_FORMAT_UNSPECIFIED'),
    Type.Literal('MERGE_FORMAT_STACKTRACES'),
    Type.Literal('MERGE_FORMAT_TREE'),
  ],
  { ref: 'ingester.v1.StacktracesMergeFormat' },
)

export type IngesterV1StacktracesMergeFormat = Static<typeof IngesterV1StacktracesMergeFormatSchema>

export const IngesterV1StacktraceSampleSchema = Type.Object(
  { functionIds: Type.Optional(Type.Array(Type.Integer())), value: Type.Optional(Type.String()) },
  { ref: 'ingester.v1.StacktraceSample', additionalProperties: false },
)

export type IngesterV1StacktraceSample = Static<typeof IngesterV1StacktraceSampleSchema>

export const IngesterV1MergeProfilesStacktracesResultSchema = Type.Object(
  {
    format: Type.Optional(IngesterV1StacktracesMergeFormatSchema),
    stacktraces: Type.Optional(
      Type.Array(IngesterV1StacktraceSampleSchema, {
        description: 'The list of stracktraces with their respective value',
      }),
    ),
    functionNames: Type.Optional(Type.Array(Type.String())),
    treeBytes: Type.Optional(
      Type.String({ description: 'Merge result marshaled to pyroscope tree bytes.' }),
    ),
  },
  { ref: 'ingester.v1.MergeProfilesStacktracesResult', additionalProperties: false },
)

export type IngesterV1MergeProfilesStacktracesResult = Static<
  typeof IngesterV1MergeProfilesStacktracesResultSchema
>

export const IngesterV1MergeProfilesStacktracesResponseSchema = Type.Object(
  {
    selectedProfiles: Type.Optional(IngesterV1ProfileSetsSchema),
    result: Type.Optional(IngesterV1MergeProfilesStacktracesResultSchema),
  },
  { ref: 'ingester.v1.MergeProfilesStacktracesResponse', additionalProperties: false },
)

export type IngesterV1MergeProfilesStacktracesResponse = Static<
  typeof IngesterV1MergeProfilesStacktracesResponseSchema
>

export const IngesterV1SelectSpanProfileRequestSchema = Type.Object(
  {
    labelSelector: Type.Optional(Type.String()),
    type: Type.Optional(TypesV1ProfileTypeSchema),
    start: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    end: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    spanSelector: Type.Optional(
      Type.Array(Type.String(), { description: 'List of span identifiers.' }),
    ),
    hints: Type.Optional(Type.Union([IngesterV1HintsSchema, Type.Null()])),
  },
  { ref: 'ingester.v1.SelectSpanProfileRequest', additionalProperties: false },
)

export type IngesterV1SelectSpanProfileRequest = Static<
  typeof IngesterV1SelectSpanProfileRequestSchema
>

export const IngesterV1MergeSpanProfileRequestSchema = Type.Object(
  {
    request: Type.Optional(IngesterV1SelectSpanProfileRequestSchema),
    maxNodes: Type.Optional(
      Type.Union([Type.String({ description: 'Max nodes in the resulting tree.' }), Type.Null()]),
    ),
    profiles: Type.Optional(
      Type.Array(Type.Boolean(), {
        description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
      }),
    ),
  },
  { ref: 'ingester.v1.MergeSpanProfileRequest', additionalProperties: false },
)

export type IngesterV1MergeSpanProfileRequest = Static<
  typeof IngesterV1MergeSpanProfileRequestSchema
>

export const IngesterV1MergeSpanProfileResultSchema = Type.Object(
  { treeBytes: Type.Optional(Type.String()) },
  { ref: 'ingester.v1.MergeSpanProfileResult', additionalProperties: false },
)

export type IngesterV1MergeSpanProfileResult = Static<typeof IngesterV1MergeSpanProfileResultSchema>

export const IngesterV1MergeSpanProfileResponseSchema = Type.Object(
  {
    selectedProfiles: Type.Optional(IngesterV1ProfileSetsSchema),
    result: Type.Optional(IngesterV1MergeSpanProfileResultSchema),
  },
  { ref: 'ingester.v1.MergeSpanProfileResponse', additionalProperties: false },
)

export type IngesterV1MergeSpanProfileResponse = Static<
  typeof IngesterV1MergeSpanProfileResponseSchema
>

export const IngesterV1ProfileTypesRequestSchema = Type.Object(
  {
    start: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    end: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
  },
  { ref: 'ingester.v1.ProfileTypesRequest', additionalProperties: false },
)

export type IngesterV1ProfileTypesRequest = Static<typeof IngesterV1ProfileTypesRequestSchema>

export const IngesterV1ProfileTypesResponseSchema = Type.Object(
  { profileTypes: Type.Optional(Type.Array(TypesV1ProfileTypeSchema)) },
  { ref: 'ingester.v1.ProfileTypesResponse', additionalProperties: false },
)

export type IngesterV1ProfileTypesResponse = Static<typeof IngesterV1ProfileTypesResponseSchema>

export const IngesterV1SeriesRequestSchema = Type.Object(
  {
    matchers: Type.Optional(Type.Array(Type.String())),
    labelNames: Type.Optional(Type.Array(Type.String())),
    start: Type.Optional(
      Type.String({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      }),
    ),
    end: Type.Optional(
      Type.String({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      }),
    ),
  },
  { ref: 'ingester.v1.SeriesRequest', additionalProperties: false },
)

export type IngesterV1SeriesRequest = Static<typeof IngesterV1SeriesRequestSchema>

export const IngesterV1SeriesResponseSchema = Type.Object(
  { labelsSet: Type.Optional(Type.Array(TypesV1LabelsSchema)) },
  { ref: 'ingester.v1.SeriesResponse', additionalProperties: false },
)

export type IngesterV1SeriesResponse = Static<typeof IngesterV1SeriesResponseSchema>

export const PushV1RawSampleSchema = Type.Object(
  {
    rawProfile: Type.Optional(
      Type.String({
        description: 'raw_profile is the set of bytes of the pprof profile',
        examples: ['PROFILE_BASE64'],
      }),
    ),
    ID: Type.Optional(
      Type.String({
        description: 'UUID of the profile',
        examples: ['734FD599-6865-419E-9475-932762D8F469'],
      }),
    ),
  },
  {
    ref: 'push.v1.RawSample',
    additionalProperties: false,
    description: 'RawSample is the set of bytes that correspond to a pprof profile',
  },
)

export type PushV1RawSample = Static<typeof PushV1RawSampleSchema>

export const PushV1RawProfileSeriesSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(TypesV1LabelPairSchema, {
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
    samples: Type.Optional(
      Type.Array(PushV1RawSampleSchema, { description: 'samples are the set of profile bytes' }),
    ),
    annotations: Type.Optional(
      Type.Array(TypesV1ProfileAnnotationSchema, {
        description:
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
      }),
    ),
  },
  {
    ref: 'push.v1.RawProfileSeries',
    additionalProperties: false,
    description: 'RawProfileSeries represents the pprof profile and its associated labels',
  },
)

export type PushV1RawProfileSeries = Static<typeof PushV1RawProfileSeriesSchema>

export const PushV1PushRequestSchema = Type.Object(
  {
    series: Type.Optional(
      Type.Array(PushV1RawProfileSeriesSchema, {
        description: 'series is a set raw pprof profiles and accompanying labels',
      }),
    ),
  },
  {
    ref: 'push.v1.PushRequest',
    additionalProperties: false,
    description: 'WriteRawRequest writes a pprof profile',
  },
)

export type PushV1PushRequest = Static<typeof PushV1PushRequestSchema>

export const PushV1PushResponseSchema = Type.Object(
  {},
  { ref: 'push.v1.PushResponse', additionalProperties: false },
)

export type PushV1PushResponse = Static<typeof PushV1PushResponseSchema>

export const TypesV1GetProfileStatsRequestSchema = Type.Object(
  {},
  { ref: 'types.v1.GetProfileStatsRequest', additionalProperties: false },
)

export type TypesV1GetProfileStatsRequest = Static<typeof TypesV1GetProfileStatsRequestSchema>

export const TypesV1GetProfileStatsResponseSchema = Type.Object(
  {
    dataIngested: Type.Optional(
      Type.Boolean({ description: 'Whether we received any data at any time in the past.' }),
    ),
    oldestProfileTime: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    newestProfileTime: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
  },
  { ref: 'types.v1.GetProfileStatsResponse', additionalProperties: false },
)

export type TypesV1GetProfileStatsResponse = Static<typeof TypesV1GetProfileStatsResponseSchema>

export const TypesV1LabelNamesRequestSchema = Type.Object(
  {
    matchers: Type.Optional(Type.Array(Type.String(), { description: 'List of Label selectors' })),
    start: Type.Optional(
      Type.String({
        description: 'Query from this point in time, given in Milliseconds since epoch.',
        examples: ['1676282400000'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Query to this point in time, given in Milliseconds since epoch.',
        examples: ['1676289600000'],
      }),
    ),
  },
  { ref: 'types.v1.LabelNamesRequest', additionalProperties: false },
)

export type TypesV1LabelNamesRequest = Static<typeof TypesV1LabelNamesRequestSchema>

export const TypesV1LabelNamesResponseSchema = Type.Object(
  { names: Type.Optional(Type.Array(Type.String())) },
  { ref: 'types.v1.LabelNamesResponse', additionalProperties: false },
)

export type TypesV1LabelNamesResponse = Static<typeof TypesV1LabelNamesResponseSchema>

export const TypesV1LabelValuesRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the label', examples: ['service_name'] }),
    ),
    matchers: Type.Optional(Type.Array(Type.String(), { description: 'List of Label selectors' })),
    start: Type.Optional(
      Type.String({
        description: 'Query from this point in time, given in Milliseconds since epoch.',
        examples: ['1676282400000'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Query to this point in time, given in Milliseconds since epoch.',
        examples: ['1676289600000'],
      }),
    ),
  },
  { ref: 'types.v1.LabelValuesRequest', additionalProperties: false },
)

export type TypesV1LabelValuesRequest = Static<typeof TypesV1LabelValuesRequestSchema>

export const TypesV1LabelValuesResponseSchema = Type.Object(
  { names: Type.Optional(Type.Array(Type.String())) },
  { ref: 'types.v1.LabelValuesResponse', additionalProperties: false },
)

export type TypesV1LabelValuesResponse = Static<typeof TypesV1LabelValuesResponseSchema>
