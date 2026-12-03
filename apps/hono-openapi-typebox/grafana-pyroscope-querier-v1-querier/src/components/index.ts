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

export const GoogleV1FunctionSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique nonzero id for the function.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the function, in human-readable form if available. Index into string table',
      }),
    ),
    systemName: Type.Optional(
      Type.String({
        description:
          'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
      }),
    ),
    filename: Type.Optional(
      Type.String({ description: 'Source file containing the function. Index into string table' }),
    ),
    startLine: Type.Optional(Type.String({ description: 'Line number in source file.' })),
  },
  { ref: 'google.v1.Function', additionalProperties: false },
)

export type GoogleV1Function = Static<typeof GoogleV1FunctionSchema>

export const GoogleV1LabelSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Index into string table' })),
    str: Type.Optional(
      Type.String({
        description: 'At most one of the following must be present Index into string table',
      }),
    ),
    num: Type.Optional(Type.String()),
    numUnit: Type.Optional(
      Type.String({
        description:
          'Should only be present when num is present.\n Specifies the units of num.\n Use arbitrary string (for example, "requests") as a custom count unit.\n If no unit is specified, consumer may apply heuristic to deduce the unit.\n Consumers may also  interpret units like "bytes" and "kilobytes" as memory\n units and units like "seconds" and "nanoseconds" as time units,\n and apply appropriate unit conversions to these. Index into string table',
      }),
    ),
  },
  { ref: 'google.v1.Label', additionalProperties: false },
)

export type GoogleV1Label = Static<typeof GoogleV1LabelSchema>

export const GoogleV1LineSchema = Type.Object(
  {
    functionId: Type.Optional(
      Type.String({ description: 'The id of the corresponding profile.Function for this line.' }),
    ),
    line: Type.Optional(Type.String({ description: 'Line number in source code.' })),
  },
  { ref: 'google.v1.Line', additionalProperties: false },
)

export type GoogleV1Line = Static<typeof GoogleV1LineSchema>

export const GoogleV1LocationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
      }),
    ),
    mappingId: Type.Optional(
      Type.String({
        description:
          'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
      }),
    ),
    address: Type.Optional(
      Type.String({
        description:
          'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
      }),
    ),
    line: Type.Optional(
      Type.Array(GoogleV1LineSchema, {
        description:
          'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
      }),
    ),
    isFolded: Type.Optional(
      Type.Boolean({
        description:
          "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
      }),
    ),
  },
  {
    ref: 'google.v1.Location',
    additionalProperties: false,
    description: 'Describes function and line table debug information.',
  },
)

export type GoogleV1Location = Static<typeof GoogleV1LocationSchema>

export const GoogleV1MappingSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique nonzero id for the mapping.' })),
    memoryStart: Type.Optional(
      Type.String({ description: 'Address at which the binary (or DLL) is loaded into memory.' }),
    ),
    memoryLimit: Type.Optional(
      Type.String({ description: 'The limit of the address range occupied by this mapping.' }),
    ),
    fileOffset: Type.Optional(
      Type.String({
        description: 'Offset in the binary that corresponds to the first mapped address.',
      }),
    ),
    filename: Type.Optional(
      Type.String({
        description:
          'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
      }),
    ),
    buildId: Type.Optional(
      Type.String({
        description:
          'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
      }),
    ),
    hasFunctions: Type.Optional(
      Type.Boolean({
        description: 'The following fields indicate the resolution of symbolic info.',
      }),
    ),
    hasFilenames: Type.Optional(Type.Boolean()),
    hasLineNumbers: Type.Optional(Type.Boolean()),
    hasInlineFrames: Type.Optional(Type.Boolean()),
  },
  { ref: 'google.v1.Mapping', additionalProperties: false },
)

export type GoogleV1Mapping = Static<typeof GoogleV1MappingSchema>

export const GoogleV1ValueTypeSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'Index into string table.' })),
    unit: Type.Optional(Type.String({ description: 'Index into string table.' })),
  },
  {
    ref: 'google.v1.ValueType',
    additionalProperties: false,
    description: 'ValueType describes the semantics and measurement units of a value.',
  },
)

export type GoogleV1ValueType = Static<typeof GoogleV1ValueTypeSchema>

export const GoogleV1SampleSchema = Type.Object(
  {
    locationId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ids recorded here correspond to a Profile.location.id.\n The leaf is at location_id[0].',
      }),
    ),
    value: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The type and unit of each value is defined by the corresponding\n entry in Profile.sample_type. All samples must have the same\n number of values, the same as the length of Profile.sample_type.\n When aggregating multiple samples into a single sample, the\n result has a list of values that is the element-wise sum of the\n lists of the originals.',
      }),
    ),
    label: Type.Optional(
      Type.Array(GoogleV1LabelSchema, {
        description:
          'label includes additional context for this sample. It can include\n things like a thread id, allocation size, etc',
      }),
    ),
  },
  {
    ref: 'google.v1.Sample',
    additionalProperties: false,
    description:
      'Each Sample records values encountered in some program\n context. The program context is typically a stack trace, perhaps\n augmented with auxiliary information like the thread-id, some\n indicator of a higher level request being handled etc.',
  },
)

export type GoogleV1Sample = Static<typeof GoogleV1SampleSchema>

export const GoogleV1ProfileSchema = Type.Object(
  {
    sampleType: Type.Optional(
      Type.Array(GoogleV1ValueTypeSchema, {
        description:
          'A description of the samples associated with each Sample.value.\n For a cpu profile this might be:\n   [["cpu","nanoseconds"]] or [["wall","seconds"]] or [["syscall","count"]]\n For a heap profile, this might be:\n   [["allocations","count"], ["space","bytes"]],\n If one of the values represents the number of events represented\n by the sample, by convention it should be at index 0 and use\n sample_type.unit == "count".',
      }),
    ),
    sample: Type.Optional(
      Type.Array(GoogleV1SampleSchema, {
        description: 'The set of samples recorded in this profile.',
      }),
    ),
    mapping: Type.Optional(
      Type.Array(GoogleV1MappingSchema, {
        description:
          'Mapping from address ranges to the image/binary/library mapped\n into that address range.  mapping[0] will be the main binary.',
      }),
    ),
    location: Type.Optional(
      Type.Array(GoogleV1LocationSchema, { description: 'Useful program location' }),
    ),
    function: Type.Optional(
      Type.Array(GoogleV1FunctionSchema, { description: 'Functions referenced by locations' }),
    ),
    stringTable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A common table for strings referenced by various messages.\n string_table[0] must always be "".',
      }),
    ),
    dropFrames: Type.Optional(
      Type.String({
        description:
          'frames with Function.function_name fully matching the following\n regexp will be dropped from the samples, along with their successors. Index into string table.',
      }),
    ),
    keepFrames: Type.Optional(
      Type.String({
        description:
          'frames with Function.function_name fully matching the following\n regexp will be kept, even if it matches drop_frames. Index into string table.',
      }),
    ),
    timeNanos: Type.Optional(
      Type.String({
        description: 'Time of collection (UTC) represented as nanoseconds past the epoch.',
      }),
    ),
    durationNanos: Type.Optional(
      Type.String({ description: 'Duration of the profile, if a duration makes sense.' }),
    ),
    periodType: Type.Optional(GoogleV1ValueTypeSchema),
    period: Type.Optional(
      Type.String({ description: 'The number of events between sampled occurrences.' }),
    ),
    comment: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Freeform text associated to the profile. Indices into string table.',
      }),
    ),
    defaultSampleType: Type.Optional(
      Type.String({
        description:
          'Index into the string table of the type of the preferred sample\n value. If unset, clients should default to the last sample value.',
      }),
    ),
  },
  { ref: 'google.v1.Profile', additionalProperties: false },
)

export type GoogleV1Profile = Static<typeof GoogleV1ProfileSchema>

export const QuerierV1AnalyzeQueryRequestSchema = Type.Object(
  {
    start: Type.Optional(Type.String()),
    end: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
  },
  { ref: 'querier.v1.AnalyzeQueryRequest', additionalProperties: false },
)

export type QuerierV1AnalyzeQueryRequest = Static<typeof QuerierV1AnalyzeQueryRequestSchema>

export const QuerierV1QueryScopeSchema = Type.Object(
  {
    componentType: Type.Optional(
      Type.String({
        description: 'a descriptive high level name of the component processing one part',
      }),
    ),
    componentCount: Type.Optional(
      Type.String({
        description:
          'of the query (e.g., "short term storage") how many components of this type will process',
      }),
    ),
    blockCount: Type.Optional(Type.String()),
    seriesCount: Type.Optional(Type.String()),
    profileCount: Type.Optional(Type.String()),
    sampleCount: Type.Optional(Type.String()),
    indexBytes: Type.Optional(Type.String()),
    profileBytes: Type.Optional(Type.String()),
    symbolBytes: Type.Optional(Type.String()),
  },
  { ref: 'querier.v1.QueryScope', additionalProperties: false },
)

export type QuerierV1QueryScope = Static<typeof QuerierV1QueryScopeSchema>

export const QuerierV1QueryImpactSchema = Type.Object(
  {
    totalBytesInTimeRange: Type.Optional(Type.String()),
    totalQueriedSeries: Type.Optional(Type.String()),
    deduplicationNeeded: Type.Optional(Type.Boolean()),
  },
  { ref: 'querier.v1.QueryImpact', additionalProperties: false },
)

export type QuerierV1QueryImpact = Static<typeof QuerierV1QueryImpactSchema>

export const QuerierV1AnalyzeQueryResponseSchema = Type.Object(
  {
    queryScopes: Type.Optional(
      Type.Array(QuerierV1QueryScopeSchema, {
        description: 'detailed view of what the query will require',
      }),
    ),
    queryImpact: Type.Optional(QuerierV1QueryImpactSchema),
  },
  { ref: 'querier.v1.AnalyzeQueryResponse', additionalProperties: false },
)

export type QuerierV1AnalyzeQueryResponse = Static<typeof QuerierV1AnalyzeQueryResponseSchema>

export const QuerierV1AnomalyTimeSeriesRequestSchema = Type.Object(
  {
    groupBy: Type.Optional(
      Type.Array(Type.String({ examples: [['pod']] }), {
        description:
          'Labels used to group matching profiles into series.\n If empty, all matching profiles are aggregated into a single series.',
        examples: [['pod']],
      }),
    ),
    step: Type.Optional(
      Type.Number({
        description:
          'Query resolution step width in seconds. Must be at least 0.001 (1 ms).\n Unset or zero is invalid; there is no default.',
      }),
    ),
    limit: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Retain all anomalies from the top N series by highest event priority_score.\n If unset, zero, or negative, no limit is applied.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'querier.v1.AnomalyTimeSeriesRequest', additionalProperties: false },
)

export type QuerierV1AnomalyTimeSeriesRequest = Static<
  typeof QuerierV1AnomalyTimeSeriesRequestSchema
>

export const QuerierV1AnomalyTypeSchema = Type.Union(
  [
    Type.Literal('ANOMALY_TYPE_UNSPECIFIED'),
    Type.Literal('ANOMALY_TYPE_STACKTRACE'),
    Type.Literal('ANOMALY_TYPE_TIME_SERIES'),
  ],
  { ref: 'querier.v1.AnomalyType' },
)

export type QuerierV1AnomalyType = Static<typeof QuerierV1AnomalyTypeSchema>

export const QuerierV1AsyncQueryTypeSchema = Type.Union(
  [Type.Literal('ASYNC_QUERY_TYPE_DISABLED'), Type.Literal('ASYNC_QUERY_TYPE_FORCE')],
  { ref: 'querier.v1.AsyncQueryType' },
)

export type QuerierV1AsyncQueryType = Static<typeof QuerierV1AsyncQueryTypeSchema>

export const QuerierV1AsyncQueryRequestSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'If set, this is a polling request.' })),
    type: Type.Optional(QuerierV1AsyncQueryTypeSchema),
  },
  { ref: 'querier.v1.AsyncQueryRequest', additionalProperties: false },
)

export type QuerierV1AsyncQueryRequest = Static<typeof QuerierV1AsyncQueryRequestSchema>

export const QuerierV1AsyncQueryStatusSchema = Type.Union(
  [
    Type.Literal('ASYNC_QUERY_STATUS_UNKNOWN'),
    Type.Literal('ASYNC_QUERY_STATUS_IN_PROGRESS'),
    Type.Literal('ASYNC_QUERY_STATUS_SUCCESS'),
    Type.Literal('ASYNC_QUERY_STATUS_FAILURE'),
  ],
  { ref: 'querier.v1.AsyncQueryStatus' },
)

export type QuerierV1AsyncQueryStatus = Static<typeof QuerierV1AsyncQueryStatusSchema>

export const QuerierV1AsyncQueryResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Id of the async query.' })),
    status: Type.Optional(QuerierV1AsyncQueryStatusSchema),
    errorMessage: Type.Optional(Type.String({ description: 'Populated on FAILURE.' })),
  },
  { ref: 'querier.v1.AsyncQueryResponse', additionalProperties: false },
)

export type QuerierV1AsyncQueryResponse = Static<typeof QuerierV1AsyncQueryResponseSchema>

export const QuerierV1ProfileFormatSchema = Type.Union(
  [
    Type.Literal('PROFILE_FORMAT_UNSPECIFIED'),
    Type.Literal('PROFILE_FORMAT_FLAMEGRAPH'),
    Type.Literal('PROFILE_FORMAT_TREE'),
    Type.Literal('PROFILE_FORMAT_DOT'),
    Type.Literal('PROFILE_FORMAT_PPROF'),
  ],
  { ref: 'querier.v1.ProfileFormat' },
)

export type QuerierV1ProfileFormat = Static<typeof QuerierV1ProfileFormatSchema>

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

export const QuerierV1SelectMergeStacktracesRequestSchema = Type.Object(
  {
    profileTypeID: Type.Optional(
      Type.String({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Type.Optional(
      Type.String({
        description: 'Label selector string',
        examples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] }),
    ),
    end: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] }),
    ),
    maxNodes: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Limit the nodes returned to only show the node with the max_node's biggest\n total",
        }),
        Type.Null(),
      ]),
    ),
    format: Type.Optional(QuerierV1ProfileFormatSchema),
    stackTraceSelector: Type.Optional(Type.Union([TypesV1StackTraceSelectorSchema, Type.Null()])),
    profileIdSelector: Type.Optional(
      Type.Array(Type.String({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }), {
        description: 'List of Profile UUIDs to query',
        examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']],
      }),
    ),
    async: Type.Optional(Type.Union([QuerierV1AsyncQueryRequestSchema, Type.Null()])),
    traceIdSelector: Type.Optional(
      Type.Array(Type.String({ examples: [['7c9e66797425440de944be07fc1f90ae']] }), {
        description: 'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
        examples: [['7c9e66797425440de944be07fc1f90ae']],
      }),
    ),
    spanSelector: Type.Optional(
      Type.Array(Type.String({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }), {
        description: 'List of span IDs (16 hex characters, 64-bit) to filter samples by.',
        examples: [['9a517183f26a089d', '5a4fe264a9c987fe']],
      }),
    ),
  },
  { ref: 'querier.v1.SelectMergeStacktracesRequest', additionalProperties: false },
)

export type QuerierV1SelectMergeStacktracesRequest = Static<
  typeof QuerierV1SelectMergeStacktracesRequestSchema
>

export const QuerierV1DiffRequestSchema = Type.Object(
  {
    left: Type.Optional(QuerierV1SelectMergeStacktracesRequestSchema),
    right: Type.Optional(QuerierV1SelectMergeStacktracesRequestSchema),
  },
  { ref: 'querier.v1.DiffRequest', additionalProperties: false },
)

export type QuerierV1DiffRequest = Static<typeof QuerierV1DiffRequestSchema>

export const QuerierV1LevelSchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.String())) },
  { ref: 'querier.v1.Level', additionalProperties: false },
)

export type QuerierV1Level = Static<typeof QuerierV1LevelSchema>

export const QuerierV1FlameGraphDiffSchema = Type.Object(
  {
    names: Type.Optional(Type.Array(Type.String())),
    levels: Type.Optional(Type.Array(QuerierV1LevelSchema)),
    total: Type.Optional(Type.String()),
    maxSelf: Type.Optional(Type.String()),
    leftTicks: Type.Optional(Type.String()),
    rightTicks: Type.Optional(Type.String()),
  },
  { ref: 'querier.v1.FlameGraphDiff', additionalProperties: false },
)

export type QuerierV1FlameGraphDiff = Static<typeof QuerierV1FlameGraphDiffSchema>

export const QuerierV1DiffResponseSchema = Type.Object(
  { flamegraph: Type.Optional(QuerierV1FlameGraphDiffSchema) },
  { ref: 'querier.v1.DiffResponse', additionalProperties: false },
)

export type QuerierV1DiffResponse = Static<typeof QuerierV1DiffResponseSchema>

export const QuerierV1FlameGraphSchema = Type.Object(
  {
    names: Type.Optional(Type.Array(Type.String())),
    levels: Type.Optional(Type.Array(QuerierV1LevelSchema)),
    total: Type.Optional(Type.String()),
    maxSelf: Type.Optional(Type.String()),
  },
  { ref: 'querier.v1.FlameGraph', additionalProperties: false },
)

export type QuerierV1FlameGraph = Static<typeof QuerierV1FlameGraphSchema>

export const QuerierV1HeatmapQueryTypeSchema = Type.Union(
  [
    Type.Literal('HEATMAP_QUERY_TYPE_UNSPECIFIED'),
    Type.Literal('HEATMAP_QUERY_TYPE_INDIVIDUAL'),
    Type.Literal('HEATMAP_QUERY_TYPE_SPAN'),
  ],
  { ref: 'querier.v1.HeatmapQueryType' },
)

export type QuerierV1HeatmapQueryType = Static<typeof QuerierV1HeatmapQueryTypeSchema>

export const QuerierV1PprofProfileSchema = Type.Object(
  { profile: Type.Optional(GoogleV1ProfileSchema) },
  {
    ref: 'querier.v1.PprofProfile',
    additionalProperties: false,
    description: 'PprofProfile contains pprof output and related response metadata.',
  },
)

export type QuerierV1PprofProfile = Static<typeof QuerierV1PprofProfileSchema>

export const QuerierV1ProfileTypesRequestSchema = Type.Object(
  {
    start: Type.Optional(
      Type.String({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        examples: ['1676282400000'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        examples: ['1676289600000'],
      }),
    ),
  },
  { ref: 'querier.v1.ProfileTypesRequest', additionalProperties: false },
)

export type QuerierV1ProfileTypesRequest = Static<typeof QuerierV1ProfileTypesRequestSchema>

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

export const QuerierV1ProfileTypesResponseSchema = Type.Object(
  { profileTypes: Type.Optional(Type.Array(TypesV1ProfileTypeSchema)) },
  { ref: 'querier.v1.ProfileTypesResponse', additionalProperties: false },
)

export type QuerierV1ProfileTypesResponse = Static<typeof QuerierV1ProfileTypesResponseSchema>

export const QuerierV1QueryAnomaliesRequestSchema = Type.Object(
  {
    profileTypeID: Type.Optional(
      Type.String({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Type.Optional(
      Type.String({
        description: 'Label selector string',
        examples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] }),
    ),
    end: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] }),
    ),
    anomalyTypes: Type.Optional(
      Type.Array(QuerierV1AnomalyTypeSchema, { description: 'Which anomaly sources to consult.' }),
    ),
    timeSeries: Type.Optional(Type.Union([QuerierV1AnomalyTimeSeriesRequestSchema, Type.Null()])),
  },
  { ref: 'querier.v1.QueryAnomaliesRequest', additionalProperties: false },
)

export type QuerierV1QueryAnomaliesRequest = Static<typeof QuerierV1QueryAnomaliesRequestSchema>

export const TypesV1LabelPairSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Label name', examples: ['service_name'] })),
    value: Type.Optional(Type.String({ description: 'Label value', examples: ['my_service'] })),
  },
  { ref: 'types.v1.LabelPair', additionalProperties: false },
)

export type TypesV1LabelPair = Static<typeof TypesV1LabelPairSchema>

export const QuerierV1StacktraceAnomalySchema = Type.Object(
  {
    profileId: Type.Optional(Type.String({ description: 'Profile ID (UUID).' })),
    timestamp: Type.Optional(
      Type.String({
        description: "Milliseconds since epoch: the profile's own timestamp.",
        examples: ['1676282400000'],
      }),
    ),
    labels: Type.Optional(
      Type.Array(TypesV1LabelPairSchema, {
        description:
          "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: "The anomaly source's score for this profile." }),
    ),
  },
  { ref: 'querier.v1.StacktraceAnomaly', additionalProperties: false },
)

export type QuerierV1StacktraceAnomaly = Static<typeof QuerierV1StacktraceAnomalySchema>

export const QuerierV1TimeSeriesAnomalyTypeSchema = Type.Union(
  [
    Type.Literal('TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED'),
    Type.Literal('TIME_SERIES_ANOMALY_TYPE_SPIKE'),
    Type.Literal('TIME_SERIES_ANOMALY_TYPE_DROP'),
    Type.Literal('TIME_SERIES_ANOMALY_TYPE_INCREASE'),
    Type.Literal('TIME_SERIES_ANOMALY_TYPE_DECREASE'),
  ],
  { ref: 'querier.v1.TimeSeriesAnomalyType' },
)

export type QuerierV1TimeSeriesAnomalyType = Static<typeof QuerierV1TimeSeriesAnomalyTypeSchema>

export const QuerierV1TimeSeriesAnomalySchema = Type.Object(
  {
    type: Type.Optional(QuerierV1TimeSeriesAnomalyTypeSchema),
    labels: Type.Optional(Type.Array(TypesV1LabelPairSchema)),
    timestampStart: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    timestampEnd: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    timestampPeak: Type.Optional(Type.String({ description: 'Milliseconds since epoch.' })),
    baseline: Type.Optional(Type.Number()),
    peakValue: Type.Optional(Type.Number()),
    relativeChange: Type.Optional(Type.Number()),
    score: Type.Optional(
      Type.Number({
        description: 'Statistical anomaly score relative to pre-event baseline variability.',
      }),
    ),
    priorityScore: Type.Optional(
      Type.Number({
        description:
          'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
      }),
    ),
  },
  { ref: 'querier.v1.TimeSeriesAnomaly', additionalProperties: false },
)

export type QuerierV1TimeSeriesAnomaly = Static<typeof QuerierV1TimeSeriesAnomalySchema>

export const QuerierV1QueryAnomaliesResponseSchema = Type.Object(
  {
    stacktraceAnomalies: Type.Optional(
      Type.Array(QuerierV1StacktraceAnomalySchema, {
        description:
          'Profiles flagged by the stacktrace anomaly source and confirmed present for the given\n label selector and time range. Populated when ANOMALY_TYPE_STACKTRACE is requested.',
      }),
    ),
    timeSeriesAnomalies: Type.Optional(
      Type.Array(QuerierV1TimeSeriesAnomalySchema, {
        description:
          'Detected time-series changes, populated when ANOMALY_TYPE_TIME_SERIES is requested.',
      }),
    ),
  },
  { ref: 'querier.v1.QueryAnomaliesResponse', additionalProperties: false },
)

export type QuerierV1QueryAnomaliesResponse = Static<typeof QuerierV1QueryAnomaliesResponseSchema>

export const TypesV1ExemplarTypeSchema = Type.Union(
  [
    Type.Literal('EXEMPLAR_TYPE_UNSPECIFIED'),
    Type.Literal('EXEMPLAR_TYPE_NONE'),
    Type.Literal('EXEMPLAR_TYPE_INDIVIDUAL'),
    Type.Literal('EXEMPLAR_TYPE_SPAN'),
  ],
  { ref: 'types.v1.ExemplarType' },
)

export type TypesV1ExemplarType = Static<typeof TypesV1ExemplarTypeSchema>

export const QuerierV1SelectHeatmapRequestSchema = Type.Object(
  {
    profileTypeID: Type.Optional(
      Type.String({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Type.Optional(
      Type.String({
        description: 'Label selector string',
        examples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] }),
    ),
    end: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] }),
    ),
    step: Type.Optional(Type.Number({ description: 'Query resolution step width in seconds' })),
    groupBy: Type.Optional(
      Type.Array(Type.String({ examples: [['pod']] }), {
        description: 'Group by labels',
        examples: [['pod']],
      }),
    ),
    queryType: Type.Optional(QuerierV1HeatmapQueryTypeSchema),
    exemplarType: Type.Optional(TypesV1ExemplarTypeSchema),
    limit: Type.Optional(
      Type.Union([
        Type.String({ description: 'Select the top N series by total value.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'querier.v1.SelectHeatmapRequest', additionalProperties: false },
)

export type QuerierV1SelectHeatmapRequest = Static<typeof QuerierV1SelectHeatmapRequestSchema>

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

export const TypesV1HeatmapSlotSchema = Type.Object(
  {
    timestamp: Type.Optional(
      Type.String({
        description:
          'Milliseconds unix timestamp of the right edge (x_max) of this slot.\n The slot covers the half-open interval (timestamp - step, timestamp].',
      }),
    ),
    yMin: Type.Optional(Type.Array(Type.Number(), { description: 'Minimum y value' })),
    counts: Type.Optional(Type.Array(Type.Integer(), { description: 'How many matches' })),
    exemplars: Type.Optional(
      Type.Array(TypesV1ExemplarSchema, { description: 'Provide exemplars' }),
    ),
  },
  { ref: 'types.v1.HeatmapSlot', additionalProperties: false },
)

export type TypesV1HeatmapSlot = Static<typeof TypesV1HeatmapSlotSchema>

export const TypesV1HeatmapSeriesSchema = Type.Object(
  {
    labels: Type.Optional(Type.Array(TypesV1LabelPairSchema)),
    slots: Type.Optional(Type.Array(TypesV1HeatmapSlotSchema)),
  },
  { ref: 'types.v1.HeatmapSeries', additionalProperties: false },
)

export type TypesV1HeatmapSeries = Static<typeof TypesV1HeatmapSeriesSchema>

export const QuerierV1SelectHeatmapResponseSchema = Type.Object(
  { series: Type.Optional(Type.Array(TypesV1HeatmapSeriesSchema)) },
  { ref: 'querier.v1.SelectHeatmapResponse', additionalProperties: false },
)

export type QuerierV1SelectHeatmapResponse = Static<typeof QuerierV1SelectHeatmapResponseSchema>

export const QuerierV1SelectMergeProfileRequestSchema = Type.Object(
  {
    profileTypeID: Type.Optional(
      Type.String({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Type.Optional(
      Type.String({
        description: 'Label selector string',
        examples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] }),
    ),
    end: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] }),
    ),
    maxNodes: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Limit the nodes returned to only show the node with the max_node's biggest\n total",
        }),
        Type.Null(),
      ]),
    ),
    stackTraceSelector: Type.Optional(Type.Union([TypesV1StackTraceSelectorSchema, Type.Null()])),
    profileIdSelector: Type.Optional(
      Type.Array(Type.String({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }), {
        description: 'List of Profile UUIDs to query',
        examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']],
      }),
    ),
    traceIdSelector: Type.Optional(
      Type.Array(Type.String({ examples: [['7c9e66797425440de944be07fc1f90ae']] }), {
        description: 'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
        examples: [['7c9e66797425440de944be07fc1f90ae']],
      }),
    ),
  },
  { ref: 'querier.v1.SelectMergeProfileRequest', additionalProperties: false },
)

export type QuerierV1SelectMergeProfileRequest = Static<
  typeof QuerierV1SelectMergeProfileRequestSchema
>

export const QuerierV1SelectMergeSpanProfileRequestSchema = Type.Object(
  {
    profileTypeID: Type.Optional(
      Type.String({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Type.Optional(
      Type.String({
        description: 'Label selector string',
        examples: ['{namespace="my-namespace"}'],
      }),
    ),
    spanSelector: Type.Optional(
      Type.Array(Type.String({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }), {
        description: 'List of Span IDs to query',
        examples: [['9a517183f26a089d', '5a4fe264a9c987fe']],
      }),
    ),
    start: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] }),
    ),
    end: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] }),
    ),
    maxNodes: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Limit the nodes returned to only show the node with the max_node's biggest\n total",
        }),
        Type.Null(),
      ]),
    ),
    format: Type.Optional(QuerierV1ProfileFormatSchema),
  },
  { ref: 'querier.v1.SelectMergeSpanProfileRequest', additionalProperties: false },
)

export type QuerierV1SelectMergeSpanProfileRequest = Static<
  typeof QuerierV1SelectMergeSpanProfileRequestSchema
>

export const QuerierV1SelectMergeSpanProfileResponseSchema = Type.Object(
  {
    flamegraph: Type.Optional(QuerierV1FlameGraphSchema),
    tree: Type.Optional(Type.String({ description: 'Pyroscope tree bytes.' })),
  },
  { ref: 'querier.v1.SelectMergeSpanProfileResponse', additionalProperties: false },
)

export type QuerierV1SelectMergeSpanProfileResponse = Static<
  typeof QuerierV1SelectMergeSpanProfileResponseSchema
>

export const QuerierV1SelectMergeStacktracesResponseSchema = Type.Object(
  {
    flamegraph: Type.Optional(QuerierV1FlameGraphSchema),
    tree: Type.Optional(Type.String({ description: 'Pyroscope tree bytes.' })),
    dot: Type.Optional(Type.String({ description: 'DOT graph representation.' })),
    async: Type.Optional(Type.Union([QuerierV1AsyncQueryResponseSchema, Type.Null()])),
    pprof: Type.Optional(QuerierV1PprofProfileSchema),
  },
  { ref: 'querier.v1.SelectMergeStacktracesResponse', additionalProperties: false },
)

export type QuerierV1SelectMergeStacktracesResponse = Static<
  typeof QuerierV1SelectMergeStacktracesResponseSchema
>

export const TypesV1TimeSeriesAggregationTypeSchema = Type.Union(
  [
    Type.Literal('TIME_SERIES_AGGREGATION_TYPE_SUM'),
    Type.Literal('TIME_SERIES_AGGREGATION_TYPE_AVERAGE'),
  ],
  { ref: 'types.v1.TimeSeriesAggregationType' },
)

export type TypesV1TimeSeriesAggregationType = Static<typeof TypesV1TimeSeriesAggregationTypeSchema>

export const QuerierV1SelectSeriesRequestSchema = Type.Object(
  {
    profileTypeID: Type.Optional(
      Type.String({
        description:
          'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
        examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
      }),
    ),
    labelSelector: Type.Optional(
      Type.String({
        description: 'Label selector string',
        examples: ['{namespace="my-namespace"}'],
      }),
    ),
    start: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] }),
    ),
    end: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] }),
    ),
    groupBy: Type.Optional(
      Type.Array(Type.String({ examples: [['pod']] }), { examples: [['pod']] }),
    ),
    step: Type.Optional(Type.Number()),
    aggregation: Type.Optional(Type.Union([TypesV1TimeSeriesAggregationTypeSchema, Type.Null()])),
    stackTraceSelector: Type.Optional(Type.Union([TypesV1StackTraceSelectorSchema, Type.Null()])),
    limit: Type.Optional(
      Type.Union([
        Type.String({ description: 'Select the top N series by total value.' }),
        Type.Null(),
      ]),
    ),
    exemplarType: Type.Optional(TypesV1ExemplarTypeSchema),
  },
  { ref: 'querier.v1.SelectSeriesRequest', additionalProperties: false },
)

export type QuerierV1SelectSeriesRequest = Static<typeof QuerierV1SelectSeriesRequestSchema>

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

export const QuerierV1SelectSeriesResponseSchema = Type.Object(
  { series: Type.Optional(Type.Array(TypesV1SeriesSchema)) },
  { ref: 'querier.v1.SelectSeriesResponse', additionalProperties: false },
)

export type QuerierV1SelectSeriesResponse = Static<typeof QuerierV1SelectSeriesResponseSchema>

export const QuerierV1SeriesRequestSchema = Type.Object(
  {
    matchers: Type.Optional(
      Type.Array(Type.String({ examples: [['{namespace="my-namespace"}']] }), {
        description: 'List of label selector to apply to the result.',
        examples: [['{namespace="my-namespace"}']],
      }),
    ),
    labelNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of label_names to request. If empty will return all label names in the\n result.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description:
          'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
        examples: ['1676282400000'],
      }),
    ),
    end: Type.Optional(Type.String({ description: 'queried.', examples: ['1676289600000'] })),
  },
  { ref: 'querier.v1.SeriesRequest', additionalProperties: false },
)

export type QuerierV1SeriesRequest = Static<typeof QuerierV1SeriesRequestSchema>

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

export const QuerierV1SeriesResponseSchema = Type.Object(
  { labelsSet: Type.Optional(Type.Array(TypesV1LabelsSchema)) },
  { ref: 'querier.v1.SeriesResponse', additionalProperties: false },
)

export type QuerierV1SeriesResponse = Static<typeof QuerierV1SeriesResponseSchema>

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
