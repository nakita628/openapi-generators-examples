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

export const MetastoreV1DatasetSchema = Type.Object(
  {
    format: Type.Optional(Type.Integer()),
    tenant: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Integer()),
    minTime: Type.Optional(Type.String()),
    maxTime: Type.Optional(Type.String()),
    tableOfContents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
      }),
    ),
    size: Type.Optional(Type.String({ description: 'Size of the dataset in bytes.' })),
    labels: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
      }),
    ),
  },
  { ref: 'metastore.v1.Dataset', additionalProperties: false },
)

export type MetastoreV1Dataset = Static<typeof MetastoreV1DatasetSchema>

export const MetastoreV1BlockMetaSchema = Type.Object(
  {
    formatVersion: Type.Optional(Type.Integer()),
    id: Type.Optional(
      Type.String({
        description:
          'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
      }),
    ),
    tenant: Type.Optional(
      Type.Integer({ description: 'If empty, datasets belong to distinct tenants.' }),
    ),
    shard: Type.Optional(Type.Integer()),
    compactionLevel: Type.Optional(Type.Integer()),
    minTime: Type.Optional(Type.String()),
    maxTime: Type.Optional(Type.String()),
    createdBy: Type.Optional(Type.Integer()),
    metadataOffset: Type.Optional(Type.String()),
    size: Type.Optional(Type.String()),
    datasets: Type.Optional(Type.Array(MetastoreV1DatasetSchema)),
    stringTable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'String table contains strings of the block.\n By convention, the first string is always an empty string.',
      }),
    ),
  },
  {
    ref: 'metastore.v1.BlockMeta',
    additionalProperties: false,
    description:
      "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
  },
)

export type MetastoreV1BlockMeta = Static<typeof MetastoreV1BlockMetaSchema>

export const QuerierV1HeatmapQueryTypeSchema = Type.Union(
  [
    Type.Literal('HEATMAP_QUERY_TYPE_UNSPECIFIED'),
    Type.Literal('HEATMAP_QUERY_TYPE_INDIVIDUAL'),
    Type.Literal('HEATMAP_QUERY_TYPE_SPAN'),
  ],
  { ref: 'querier.v1.HeatmapQueryType' },
)

export type QuerierV1HeatmapQueryType = Static<typeof QuerierV1HeatmapQueryTypeSchema>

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

export const TypesV1LabelPairSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Label name', examples: ['service_name'] })),
    value: Type.Optional(Type.String({ description: 'Label value', examples: ['my_service'] })),
  },
  { ref: 'types.v1.LabelPair', additionalProperties: false },
)

export type TypesV1LabelPair = Static<typeof TypesV1LabelPairSchema>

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

export const QueryV1AttributeTableSchema = Type.Object(
  {
    keys: Type.Optional(Type.Array(Type.String())),
    values: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'query.v1.AttributeTable', additionalProperties: false },
)

export type QueryV1AttributeTable = Static<typeof QueryV1AttributeTableSchema>

export const QueryV1BlockExecutionSchema = Type.Object(
  {
    blockId: Type.Optional(Type.String()),
    startTimeNs: Type.Optional(Type.String()),
    endTimeNs: Type.Optional(Type.String()),
    datasetsProcessed: Type.Optional(Type.String()),
    size: Type.Optional(Type.String()),
    shard: Type.Optional(Type.Integer()),
    compactionLevel: Type.Optional(Type.Integer()),
  },
  {
    ref: 'query.v1.BlockExecution',
    additionalProperties: false,
    description: 'BlockExecution captures execution details for a single block.',
  },
)

export type QueryV1BlockExecution = Static<typeof QueryV1BlockExecutionSchema>

export const QueryV1QueryNodeTypeSchema = Type.Union(
  [Type.Literal('UNKNOWN'), Type.Literal('MERGE'), Type.Literal('READ')],
  { ref: 'query.v1.QueryNode.Type' },
)

export type QueryV1QueryNodeType = Static<typeof QueryV1QueryNodeTypeSchema>

export const QueryV1QueryNodeSchema = Type.Cyclic(
  {
    QueryV1QueryNodeSchema: Type.Object(
      {
        type: Type.Optional(QueryV1QueryNodeTypeSchema),
        children: Type.Optional(Type.Array(Type.Ref('QueryV1QueryNodeSchema'))),
        blocks: Type.Optional(Type.Array(MetastoreV1BlockMetaSchema)),
      },
      { additionalProperties: false },
    ),
  },
  'QueryV1QueryNodeSchema',
  { ref: 'query.v1.QueryNode' },
)

export type QueryV1QueryNode = Static<typeof QueryV1QueryNodeSchema>

export const QueryV1QueryPlanSchema = Type.Object(
  { root: Type.Optional(QueryV1QueryNodeSchema) },
  {
    ref: 'query.v1.QueryPlan',
    additionalProperties: false,
    description:
      'A query plan is represented by a directed acyclic graph (DAG),\n where each node is either a "merge" node or a "read" node.\n\n Merge nodes reference other nodes in the plan as their "children".\n Read nodes reference the blocks which contain the actual data to be processed.',
  },
)

export type QueryV1QueryPlan = Static<typeof QueryV1QueryPlanSchema>

export const QueryV1ExecutionStatsSchema = Type.Object(
  {
    blocksRead: Type.Optional(Type.String()),
    datasetsProcessed: Type.Optional(Type.String()),
    blockExecutions: Type.Optional(Type.Array(QueryV1BlockExecutionSchema)),
    bytesFetched: Type.Optional(
      Type.String({
        description:
          'bytes_fetched is the total number of bytes requested from object storage\n during this invocation. It counts only the bytes from this single,\n successful Invoke call: retried or hedged calls that did not produce a\n response are not included, so the value is deterministic across retries.',
      }),
    ),
    processingDurationNs: Type.Optional(
      Type.String({
        description:
          'processing_duration_ns is the critical-path time (in nanoseconds) spent\n executing successful invocations on query-backend nodes, including local\n aggregation but excluding client-side retry backoff and unaccounted time.',
      }),
    ),
    backoffDurationNs: Type.Optional(
      Type.String({
        description:
          'backoff_duration_ns is the critical-path time (in nanoseconds) spent waiting\n between query-backend RPC attempts (e.g. concurrency-limiter retry backoff).',
      }),
    ),
    unaccountedDurationNs: Type.Optional(
      Type.String({
        description:
          'unaccounted_duration_ns is the remaining critical-path client-observed time\n not classified as processing or backoff. It includes transport, connection\n waits, and failed attempts whose backend timings were not returned.',
      }),
    ),
  },
  {
    ref: 'query.v1.ExecutionStats',
    additionalProperties: false,
    description: 'ExecutionStats captures statistics for READ and MERGE node execution.',
  },
)

export type QueryV1ExecutionStats = Static<typeof QueryV1ExecutionStatsSchema>

export const QueryV1ExecutionNodeSchema = Type.Cyclic(
  {
    QueryV1ExecutionNodeSchema: Type.Object(
      {
        type: Type.Optional(QueryV1QueryNodeTypeSchema),
        executor: Type.Optional(Type.String()),
        startTimeNs: Type.Optional(Type.String()),
        endTimeNs: Type.Optional(Type.String()),
        children: Type.Optional(Type.Array(Type.Ref('QueryV1ExecutionNodeSchema'))),
        stats: Type.Optional(QueryV1ExecutionStatsSchema),
        error: Type.Optional(Type.String()),
      },
      {
        additionalProperties: false,
        description: 'ExecutionNode captures how a query plan node was actually executed.',
      },
    ),
  },
  'QueryV1ExecutionNodeSchema',
  { ref: 'query.v1.ExecutionNode' },
)

export type QueryV1ExecutionNode = Static<typeof QueryV1ExecutionNodeSchema>

export const QueryV1DiagnosticsSchema = Type.Object(
  {
    queryPlan: Type.Optional(QueryV1QueryPlanSchema),
    executionNode: Type.Optional(QueryV1ExecutionNodeSchema),
  },
  {
    ref: 'query.v1.Diagnostics',
    additionalProperties: false,
    description: 'Diagnostic messages, events, statistics, analytics, etc.',
  },
)

export type QueryV1Diagnostics = Static<typeof QueryV1DiagnosticsSchema>

export const QueryV1ExemplarSchema = Type.Object(
  {
    timestamp: Type.Optional(Type.String({ description: 'Milliseconds unix timestamp' })),
    profileId: Type.Optional(Type.String()),
    spanId: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    attributeRefs: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'query.v1.Exemplar', additionalProperties: false },
)

export type QueryV1Exemplar = Static<typeof QueryV1ExemplarSchema>

export const QueryV1HeatmapPointSchema = Type.Object(
  {
    timestamp: Type.Optional(
      Type.String({ description: 'Milliseconds since epoch when the profile was captured.' }),
    ),
    profileId: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the profile (UUID), reference into AttributeTable with only value set',
      }),
    ),
    spanId: Type.Optional(
      Type.String({ description: 'Span ID if this profile was split by span during ingestion' }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
      }),
    ),
    attributeRefs: Type.Optional(
      Type.Array(Type.String(), { description: 'labels as references into AttributeTable' }),
    ),
    traceId: Type.Optional(
      Type.String({ description: 'Trace ID associated with the span, if present.' }),
    ),
  },
  { ref: 'query.v1.HeatmapPoint', additionalProperties: false },
)

export type QueryV1HeatmapPoint = Static<typeof QueryV1HeatmapPointSchema>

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

export const QueryV1HeatmapQuerySchema = Type.Object(
  {
    step: Type.Optional(Type.Number()),
    groupBy: Type.Optional(Type.Array(Type.String())),
    queryType: Type.Optional(QuerierV1HeatmapQueryTypeSchema),
    limit: Type.Optional(Type.String()),
    exemplarType: Type.Optional(TypesV1ExemplarTypeSchema),
  },
  { ref: 'query.v1.HeatmapQuery', additionalProperties: false },
)

export type QueryV1HeatmapQuery = Static<typeof QueryV1HeatmapQuerySchema>

export const QueryV1HeatmapSeriesSchema = Type.Object(
  {
    attributeRefs: Type.Optional(Type.Array(Type.String())),
    points: Type.Optional(
      Type.Array(QueryV1HeatmapPointSchema, {
        description: 'Points are timestamp, then span_id, then porfile_id ordered',
      }),
    ),
  },
  { ref: 'query.v1.HeatmapSeries', additionalProperties: false },
)

export type QueryV1HeatmapSeries = Static<typeof QueryV1HeatmapSeriesSchema>

export const QueryV1HeatmapReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1HeatmapQuerySchema),
    heatmapSeries: Type.Optional(Type.Array(QueryV1HeatmapSeriesSchema)),
    attributeTable: Type.Optional(QueryV1AttributeTableSchema),
  },
  { ref: 'query.v1.HeatmapReport', additionalProperties: false },
)

export type QueryV1HeatmapReport = Static<typeof QueryV1HeatmapReportSchema>

export const QueryV1InvokeOptionsSchema = Type.Object(
  {
    sanitizeOnMerge: Type.Optional(
      Type.Boolean({
        description:
          'Query workers might not have access to the tenant\n overrides, therefore all the necessary options should\n be listed in the request explicitly.',
      }),
    ),
    collectDiagnostics: Type.Optional(Type.Boolean()),
    finalize: Type.Optional(
      Type.Boolean({
        description:
          'Run final report processing after this invocation completes. Set only for\n the root invocation; child invocations must clear this flag.',
      }),
    ),
  },
  { ref: 'query.v1.InvokeOptions', additionalProperties: false },
)

export type QueryV1InvokeOptions = Static<typeof QueryV1InvokeOptionsSchema>

export const QueryV1QueryTypeSchema = Type.Union(
  [
    Type.Literal('QUERY_UNSPECIFIED'),
    Type.Literal('QUERY_LABEL_NAMES'),
    Type.Literal('QUERY_LABEL_VALUES'),
    Type.Literal('QUERY_SERIES_LABELS'),
    Type.Literal('QUERY_TIME_SERIES'),
    Type.Literal('QUERY_TREE'),
    Type.Literal('QUERY_PPROF'),
    Type.Literal('QUERY_HEATMAP'),
    Type.Literal('QUERY_TIME_SERIES_COMPACT'),
    Type.Literal('QUERY_PROFILE_PRESENCE'),
    Type.Literal('QUERY_TIME_SERIES_ANALYSIS'),
  ],
  { ref: 'query.v1.QueryType' },
)

export type QueryV1QueryType = Static<typeof QueryV1QueryTypeSchema>

export const QueryV1LabelNamesQuerySchema = Type.Object(
  {},
  { ref: 'query.v1.LabelNamesQuery', additionalProperties: false },
)

export type QueryV1LabelNamesQuery = Static<typeof QueryV1LabelNamesQuerySchema>

export const QueryV1LabelValuesQuerySchema = Type.Object(
  { labelName: Type.Optional(Type.String()) },
  { ref: 'query.v1.LabelValuesQuery', additionalProperties: false },
)

export type QueryV1LabelValuesQuery = Static<typeof QueryV1LabelValuesQuerySchema>

export const QueryV1SeriesLabelsQuerySchema = Type.Object(
  { labelNames: Type.Optional(Type.Array(Type.String())) },
  { ref: 'query.v1.SeriesLabelsQuery', additionalProperties: false },
)

export type QueryV1SeriesLabelsQuery = Static<typeof QueryV1SeriesLabelsQuerySchema>

export const QueryV1TimeSeriesQuerySchema = Type.Object(
  {
    step: Type.Optional(Type.Number()),
    groupBy: Type.Optional(Type.Array(Type.String())),
    limit: Type.Optional(Type.String()),
    exemplarType: Type.Optional(TypesV1ExemplarTypeSchema),
  },
  { ref: 'query.v1.TimeSeriesQuery', additionalProperties: false },
)

export type QueryV1TimeSeriesQuery = Static<typeof QueryV1TimeSeriesQuerySchema>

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

export const QueryV1TreeQuerySchema = Type.Object(
  {
    maxNodes: Type.Optional(Type.String()),
    spanSelector: Type.Optional(Type.Array(Type.String())),
    stackTraceSelector: Type.Optional(Type.Union([TypesV1StackTraceSelectorSchema, Type.Null()])),
    profileIdSelector: Type.Optional(Type.Array(Type.String())),
    fullSymbols: Type.Optional(Type.Boolean()),
    traceIdSelector: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'query.v1.TreeQuery', additionalProperties: false },
)

export type QueryV1TreeQuery = Static<typeof QueryV1TreeQuerySchema>

export const QueryV1PprofQuerySchema = Type.Object(
  {
    maxNodes: Type.Optional(Type.String()),
    stackTraceSelector: Type.Optional(Type.Union([TypesV1StackTraceSelectorSchema, Type.Null()])),
    profileIdSelector: Type.Optional(Type.Array(Type.String())),
    spanSelector: Type.Optional(Type.Array(Type.String())),
    traceIdSelector: Type.Optional(
      Type.Array(Type.String(), { description: 'TODO(kolesnikovae): Go PGO options.' }),
    ),
  },
  { ref: 'query.v1.PprofQuery', additionalProperties: false },
)

export type QueryV1PprofQuery = Static<typeof QueryV1PprofQuerySchema>

export const QueryV1ProfilePresenceQuerySchema = Type.Object(
  { profileIdSelector: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'query.v1.ProfilePresenceQuery',
    additionalProperties: false,
    description:
      '(Experimental) ProfilePresenceQuery checks which of profile_id_selector are actually\n present in the queried data (matching the label selector and time range), without\n resolving symbols or building a merged profile.',
  },
)

export type QueryV1ProfilePresenceQuery = Static<typeof QueryV1ProfilePresenceQuerySchema>

export const QueryV1TimeSeriesAnalysisConfigSchema = Type.Object(
  {
    baselineWindow: Type.Optional(
      Type.Integer({
        description: 'Number of preceding observed points used to calculate the baseline.',
      }),
    ),
    confirmationWindow: Type.Optional(
      Type.Integer({
        description: 'Number of subsequent observed points used to classify an event.',
      }),
    ),
    minimumSustainedPoints: Type.Optional(
      Type.Integer({
        description: 'Number of elevated points required for an event to be sustained.',
      }),
    ),
    minimumRelativeChange: Type.Optional(
      Type.Number({ description: 'Minimum absolute fractional deviation from the baseline.' }),
    ),
    scoreThreshold: Type.Optional(
      Type.Number({ description: 'Minimum robust score, based on median absolute deviation.' }),
    ),
    recoveryThresholdRatio: Type.Optional(
      Type.Number({ description: 'Fraction of minimum_relative_change used to decide recovery.' }),
    ),
    flatnessThreshold: Type.Optional(
      Type.Number({ description: 'Maximum normalized range for a series to be considered flat.' }),
    ),
  },
  { ref: 'query.v1.TimeSeriesAnalysisConfig', additionalProperties: false },
)

export type QueryV1TimeSeriesAnalysisConfig = Static<typeof QueryV1TimeSeriesAnalysisConfigSchema>

export const QueryV1TimeSeriesAnalysisQuerySchema = Type.Object(
  {
    step: Type.Optional(Type.Number()),
    groupBy: Type.Optional(Type.Array(Type.String())),
    limit: Type.Optional(Type.String()),
    config: Type.Optional(QueryV1TimeSeriesAnalysisConfigSchema),
  },
  { ref: 'query.v1.TimeSeriesAnalysisQuery', additionalProperties: false },
)

export type QueryV1TimeSeriesAnalysisQuery = Static<typeof QueryV1TimeSeriesAnalysisQuerySchema>

export const QueryV1QuerySchema = Type.Object(
  {
    queryType: Type.Optional(QueryV1QueryTypeSchema),
    labelNames: Type.Optional(QueryV1LabelNamesQuerySchema),
    labelValues: Type.Optional(QueryV1LabelValuesQuerySchema),
    seriesLabels: Type.Optional(QueryV1SeriesLabelsQuerySchema),
    timeSeries: Type.Optional(QueryV1TimeSeriesQuerySchema),
    tree: Type.Optional(QueryV1TreeQuerySchema),
    pprof: Type.Optional(QueryV1PprofQuerySchema),
    heatmap: Type.Optional(QueryV1HeatmapQuerySchema),
    timeSeriesCompact: Type.Optional(QueryV1TimeSeriesQuerySchema),
    profilePresence: Type.Optional(QueryV1ProfilePresenceQuerySchema),
    timeSeriesAnalysis: Type.Optional(QueryV1TimeSeriesAnalysisQuerySchema),
  },
  { ref: 'query.v1.Query', additionalProperties: false },
)

export type QueryV1Query = Static<typeof QueryV1QuerySchema>

export const QueryV1InvokeRequestSchema = Type.Object(
  {
    tenant: Type.Optional(Type.Array(Type.String())),
    startTime: Type.Optional(Type.String()),
    endTime: Type.Optional(Type.String()),
    labelSelector: Type.Optional(Type.String()),
    query: Type.Optional(Type.Array(QueryV1QuerySchema)),
    queryPlan: Type.Optional(QueryV1QueryPlanSchema),
    options: Type.Optional(QueryV1InvokeOptionsSchema),
  },
  { ref: 'query.v1.InvokeRequest', additionalProperties: false },
)

export type QueryV1InvokeRequest = Static<typeof QueryV1InvokeRequestSchema>

export const QueryV1ReportTypeSchema = Type.Union(
  [
    Type.Literal('REPORT_UNSPECIFIED'),
    Type.Literal('REPORT_LABEL_NAMES'),
    Type.Literal('REPORT_LABEL_VALUES'),
    Type.Literal('REPORT_SERIES_LABELS'),
    Type.Literal('REPORT_TIME_SERIES'),
    Type.Literal('REPORT_TREE'),
    Type.Literal('REPORT_PPROF'),
    Type.Literal('REPORT_HEATMAP'),
    Type.Literal('REPORT_TIME_SERIES_COMPACT'),
    Type.Literal('REPORT_PROFILE_PRESENCE'),
    Type.Literal('REPORT_TIME_SERIES_ANALYSIS'),
  ],
  { ref: 'query.v1.ReportType' },
)

export type QueryV1ReportType = Static<typeof QueryV1ReportTypeSchema>

export const QueryV1LabelNamesReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1LabelNamesQuerySchema),
    labelNames: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'query.v1.LabelNamesReport', additionalProperties: false },
)

export type QueryV1LabelNamesReport = Static<typeof QueryV1LabelNamesReportSchema>

export const QueryV1LabelValuesReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1LabelValuesQuerySchema),
    labelValues: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'query.v1.LabelValuesReport', additionalProperties: false },
)

export type QueryV1LabelValuesReport = Static<typeof QueryV1LabelValuesReportSchema>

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

export const QueryV1SeriesLabelsReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1SeriesLabelsQuerySchema),
    seriesLabels: Type.Optional(Type.Array(TypesV1LabelsSchema)),
  },
  { ref: 'query.v1.SeriesLabelsReport', additionalProperties: false },
)

export type QueryV1SeriesLabelsReport = Static<typeof QueryV1SeriesLabelsReportSchema>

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

export const QueryV1TimeSeriesReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1TimeSeriesQuerySchema),
    timeSeries: Type.Optional(Type.Array(TypesV1SeriesSchema)),
  },
  { ref: 'query.v1.TimeSeriesReport', additionalProperties: false },
)

export type QueryV1TimeSeriesReport = Static<typeof QueryV1TimeSeriesReportSchema>

export const QueryV1TreeSymbolsSchema = Type.Object(
  {
    mappings: Type.Optional(Type.Array(GoogleV1MappingSchema)),
    locations: Type.Optional(Type.Array(GoogleV1LocationSchema)),
    functions: Type.Optional(Type.Array(GoogleV1FunctionSchema)),
    strings: Type.Optional(Type.Array(Type.String())),
    mappingHashes: Type.Optional(Type.Array(Type.String())),
    locationHashes: Type.Optional(Type.Array(Type.String())),
    functionHashes: Type.Optional(Type.Array(Type.String())),
    stringHashes: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'query.v1.TreeSymbols', additionalProperties: false },
)

export type QueryV1TreeSymbols = Static<typeof QueryV1TreeSymbolsSchema>

export const QueryV1TreeReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1TreeQuerySchema),
    tree: Type.Optional(Type.String()),
    symbols: Type.Optional(Type.Union([QueryV1TreeSymbolsSchema, Type.Null()])),
  },
  { ref: 'query.v1.TreeReport', additionalProperties: false },
)

export type QueryV1TreeReport = Static<typeof QueryV1TreeReportSchema>

export const QueryV1PprofReportSchema = Type.Object(
  { query: Type.Optional(QueryV1PprofQuerySchema), pprof: Type.Optional(Type.String()) },
  { ref: 'query.v1.PprofReport', additionalProperties: false },
)

export type QueryV1PprofReport = Static<typeof QueryV1PprofReportSchema>

export const QueryV1PointSchema = Type.Object(
  {
    value: Type.Optional(Type.Number()),
    timestamp: Type.Optional(Type.String({ description: 'Milliseconds unix timestamp' })),
    annotationRefs: Type.Optional(
      Type.Array(Type.String(), { description: 'Annotations as references into AttributeTable' }),
    ),
    exemplars: Type.Optional(
      Type.Array(QueryV1ExemplarSchema, {
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      }),
    ),
  },
  { ref: 'query.v1.Point', additionalProperties: false },
)

export type QueryV1Point = Static<typeof QueryV1PointSchema>

export const QueryV1SeriesSchema = Type.Object(
  {
    attributeRefs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'References to label key-value pairs in the AttributeTable that identify this series.',
      }),
    ),
    points: Type.Optional(
      Type.Array(QueryV1PointSchema, {
        description:
          'Time series data points. Each point may contain exemplars with their own attribute_refs.',
      }),
    ),
  },
  {
    ref: 'query.v1.Series',
    additionalProperties: false,
    description:
      'Series represents a time series with optimized label storage using attribute references.',
  },
)

export type QueryV1Series = Static<typeof QueryV1SeriesSchema>

export const QueryV1TimeSeriesCompactReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1TimeSeriesQuerySchema),
    timeSeries: Type.Optional(Type.Array(QueryV1SeriesSchema)),
    attributeTable: Type.Optional(QueryV1AttributeTableSchema),
  },
  { ref: 'query.v1.TimeSeriesCompactReport', additionalProperties: false },
)

export type QueryV1TimeSeriesCompactReport = Static<typeof QueryV1TimeSeriesCompactReportSchema>

export const QueryV1ProfilePresenceEntrySchema = Type.Object(
  {
    profileId: Type.Optional(Type.String()),
    labels: Type.Optional(
      Type.Array(TypesV1LabelPairSchema, {
        description:
          "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: "Milliseconds since epoch: the profile's own timestamp." }),
    ),
  },
  { ref: 'query.v1.ProfilePresenceEntry', additionalProperties: false },
)

export type QueryV1ProfilePresenceEntry = Static<typeof QueryV1ProfilePresenceEntrySchema>

export const QueryV1ProfilePresenceReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1ProfilePresenceQuerySchema),
    profiles: Type.Optional(
      Type.Array(QueryV1ProfilePresenceEntrySchema, {
        description:
          'The subset of query.profile_id_selector found present, one entry per profile.',
      }),
    ),
  },
  { ref: 'query.v1.ProfilePresenceReport', additionalProperties: false },
)

export type QueryV1ProfilePresenceReport = Static<typeof QueryV1ProfilePresenceReportSchema>

export const QueryV1TimeSeriesAnalysisReportSchema = Type.Object(
  {
    query: Type.Optional(QueryV1TimeSeriesAnalysisQuerySchema),
    timeSeries: Type.Optional(
      Type.Array(TypesV1SeriesSchema, {
        description:
          'Intermediate series retained so parent query-plan nodes can merge and\n analyze the complete series.',
      }),
    ),
    events: Type.Optional(Type.Array(QuerierV1TimeSeriesAnomalySchema)),
  },
  { ref: 'query.v1.TimeSeriesAnalysisReport', additionalProperties: false },
)

export type QueryV1TimeSeriesAnalysisReport = Static<typeof QueryV1TimeSeriesAnalysisReportSchema>

export const QueryV1ReportSchema = Type.Object(
  {
    reportType: Type.Optional(QueryV1ReportTypeSchema),
    labelNames: Type.Optional(QueryV1LabelNamesReportSchema),
    labelValues: Type.Optional(QueryV1LabelValuesReportSchema),
    seriesLabels: Type.Optional(QueryV1SeriesLabelsReportSchema),
    timeSeries: Type.Optional(QueryV1TimeSeriesReportSchema),
    tree: Type.Optional(QueryV1TreeReportSchema),
    pprof: Type.Optional(QueryV1PprofReportSchema),
    heatmap: Type.Optional(QueryV1HeatmapReportSchema),
    timeSeriesCompact: Type.Optional(QueryV1TimeSeriesCompactReportSchema),
    profilePresence: Type.Optional(QueryV1ProfilePresenceReportSchema),
    timeSeriesAnalysis: Type.Optional(QueryV1TimeSeriesAnalysisReportSchema),
  },
  { ref: 'query.v1.Report', additionalProperties: false },
)

export type QueryV1Report = Static<typeof QueryV1ReportSchema>

export const QueryV1InvokeResponseSchema = Type.Object(
  {
    reports: Type.Optional(Type.Array(QueryV1ReportSchema)),
    diagnostics: Type.Optional(QueryV1DiagnosticsSchema),
  },
  { ref: 'query.v1.InvokeResponse', additionalProperties: false },
)

export type QueryV1InvokeResponse = Static<typeof QueryV1InvokeResponseSchema>

export const QueryV1QueryRequestSchema = Type.Object(
  {
    startTime: Type.Optional(Type.String()),
    endTime: Type.Optional(Type.String()),
    labelSelector: Type.Optional(Type.String()),
    query: Type.Optional(Type.Array(QueryV1QuerySchema)),
  },
  { ref: 'query.v1.QueryRequest', additionalProperties: false },
)

export type QueryV1QueryRequest = Static<typeof QueryV1QueryRequestSchema>

export const QueryV1QueryResponseSchema = Type.Object(
  { reports: Type.Optional(Type.Array(QueryV1ReportSchema)) },
  { ref: 'query.v1.QueryResponse', additionalProperties: false },
)

export type QueryV1QueryResponse = Static<typeof QueryV1QueryResponseSchema>
