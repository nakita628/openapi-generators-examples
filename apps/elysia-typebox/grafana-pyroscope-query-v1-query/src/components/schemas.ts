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

export const GoogleV1FunctionSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'id',
          description: 'Unique nonzero id for the function.',
        }),
        t.String({ title: 'id', description: 'Unique nonzero id for the function.' }),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'name',
          description:
            'Name of the function, in human-readable form if available. Index into string table',
        }),
        t.String({
          title: 'name',
          description:
            'Name of the function, in human-readable form if available. Index into string table',
        }),
      ]),
    ),
    systemName: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'system_name',
          description:
            'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
        }),
        t.String({
          title: 'system_name',
          description:
            'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
        }),
      ]),
    ),
    filename: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'filename',
          description: 'Source file containing the function. Index into string table',
        }),
        t.String({
          title: 'filename',
          description: 'Source file containing the function. Index into string table',
        }),
      ]),
    ),
    startLine: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'start_line',
          description: 'Line number in source file.',
        }),
        t.String({ title: 'start_line', description: 'Line number in source file.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Function' },
)

export const GoogleV1LineSchema = t.Object(
  {
    functionId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'function_id',
          description: 'The id of the corresponding profile.Function for this line.',
        }),
        t.String({
          title: 'function_id',
          description: 'The id of the corresponding profile.Function for this line.',
        }),
      ]),
    ),
    line: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'line',
          description: 'Line number in source code.',
        }),
        t.String({ title: 'line', description: 'Line number in source code.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Line' },
)

export const GoogleV1LocationSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'id',
          description:
            'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
        }),
        t.String({
          title: 'id',
          description:
            'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
        }),
      ]),
    ),
    mappingId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'mapping_id',
          description:
            'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
        }),
        t.String({
          title: 'mapping_id',
          description:
            'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
        }),
      ]),
    ),
    address: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'address',
          description:
            'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
        }),
        t.String({
          title: 'address',
          description:
            'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
        }),
      ]),
    ),
    line: t.Optional(
      t.Array(GoogleV1LineSchema, {
        title: 'line',
        description:
          'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
      }),
    ),
    isFolded: t.Optional(
      t.Boolean({
        title: 'is_folded',
        description:
          "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Location',
    description: 'Describes function and line table debug information.',
  },
)

export const GoogleV1MappingSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'id',
          description: 'Unique nonzero id for the mapping.',
        }),
        t.String({ title: 'id', description: 'Unique nonzero id for the mapping.' }),
      ]),
    ),
    memoryStart: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'memory_start',
          description: 'Address at which the binary (or DLL) is loaded into memory.',
        }),
        t.String({
          title: 'memory_start',
          description: 'Address at which the binary (or DLL) is loaded into memory.',
        }),
      ]),
    ),
    memoryLimit: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'memory_limit',
          description: 'The limit of the address range occupied by this mapping.',
        }),
        t.String({
          title: 'memory_limit',
          description: 'The limit of the address range occupied by this mapping.',
        }),
      ]),
    ),
    fileOffset: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'file_offset',
          description: 'Offset in the binary that corresponds to the first mapped address.',
        }),
        t.String({
          title: 'file_offset',
          description: 'Offset in the binary that corresponds to the first mapped address.',
        }),
      ]),
    ),
    filename: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'filename',
          description:
            'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
        }),
        t.String({
          title: 'filename',
          description:
            'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
        }),
      ]),
    ),
    buildId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'build_id',
          description:
            'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
        }),
        t.String({
          title: 'build_id',
          description:
            'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
        }),
      ]),
    ),
    hasFunctions: t.Optional(
      t.Boolean({
        title: 'has_functions',
        description: 'The following fields indicate the resolution of symbolic info.',
      }),
    ),
    hasFilenames: t.Optional(t.Boolean({ title: 'has_filenames' })),
    hasLineNumbers: t.Optional(t.Boolean({ title: 'has_line_numbers' })),
    hasInlineFrames: t.Optional(t.Boolean({ title: 'has_inline_frames' })),
  },
  { additionalProperties: false, title: 'Mapping' },
)

export const MetastoreV1DatasetSchema = t.Object(
  {
    format: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'format' })),
    tenant: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'tenant' }),
    ),
    name: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'name' }),
    ),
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
    tableOfContents: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'table_of_contents',
        description:
          'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
      }),
    ),
    size: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'size',
          description: 'Size of the dataset in bytes.',
        }),
        t.String({ title: 'size', description: 'Size of the dataset in bytes.' }),
      ]),
    ),
    labels: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        title: 'labels',
        description:
          "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
      }),
    ),
  },
  { additionalProperties: false, title: 'Dataset' },
)

export const MetastoreV1BlockMetaSchema = t.Object(
  {
    formatVersion: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'format_version' })),
    id: t.Optional(
      t.String({
        title: 'id',
        description:
          'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
      }),
    ),
    tenant: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'tenant',
        description: 'If empty, datasets belong to distinct tenants.',
      }),
    ),
    shard: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'shard' })),
    compactionLevel: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'compaction_level' }),
    ),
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
    createdBy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'created_by',
      }),
    ),
    metadataOffset: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'metadata_offset' }),
        t.String({ title: 'metadata_offset' }),
      ]),
    ),
    size: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'size' }),
        t.String({ title: 'size' }),
      ]),
    ),
    datasets: t.Optional(t.Array(MetastoreV1DatasetSchema, { title: 'datasets' })),
    stringTable: t.Optional(
      t.Array(t.String(), {
        title: 'string_table',
        description:
          'String table contains strings of the block.\n By convention, the first string is always an empty string.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'BlockMeta',
    description:
      "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
  },
)

export const QuerierV1HeatmapQueryTypeSchema = t.UnionEnum(
  ['HEATMAP_QUERY_TYPE_UNSPECIFIED', 'HEATMAP_QUERY_TYPE_INDIVIDUAL', 'HEATMAP_QUERY_TYPE_SPAN'],
  { title: 'HeatmapQueryType', default: undefined },
)

export const QuerierV1TimeSeriesAnomalyTypeSchema = t.UnionEnum(
  [
    'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED',
    'TIME_SERIES_ANOMALY_TYPE_SPIKE',
    'TIME_SERIES_ANOMALY_TYPE_DROP',
    'TIME_SERIES_ANOMALY_TYPE_INCREASE',
    'TIME_SERIES_ANOMALY_TYPE_DECREASE',
  ],
  { title: 'TimeSeriesAnomalyType', default: undefined },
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

export const QuerierV1TimeSeriesAnomalySchema = t.Object(
  {
    type: t.Optional(QuerierV1TimeSeriesAnomalyTypeSchema),
    labels: t.Optional(t.Array(TypesV1LabelPairSchema, { title: 'labels' })),
    timestampStart: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp_start',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'timestamp_start', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    timestampEnd: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp_end',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'timestamp_end', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    timestampPeak: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp_peak',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'timestamp_peak', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    baseline: t.Optional(t.Number({ format: 'double', title: 'baseline' })),
    peakValue: t.Optional(t.Number({ format: 'double', title: 'peak_value' })),
    relativeChange: t.Optional(t.Number({ format: 'double', title: 'relative_change' })),
    score: t.Optional(
      t.Number({
        format: 'double',
        title: 'score',
        description: 'Statistical anomaly score relative to pre-event baseline variability.',
      }),
    ),
    priorityScore: t.Optional(
      t.Number({
        format: 'double',
        title: 'priority_score',
        description:
          'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
      }),
    ),
  },
  { additionalProperties: false, title: 'TimeSeriesAnomaly' },
)

export const QueryV1AttributeTableSchema = t.Object(
  {
    keys: t.Optional(t.Array(t.String(), { title: 'keys' })),
    values: t.Optional(t.Array(t.String(), { title: 'values' })),
  },
  { additionalProperties: false, title: 'AttributeTable' },
)

export const QueryV1BlockExecutionSchema = t.Object(
  {
    blockId: t.Optional(t.String({ title: 'block_id' })),
    startTimeNs: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'start_time_ns' }),
        t.String({ title: 'start_time_ns' }),
      ]),
    ),
    endTimeNs: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'end_time_ns' }),
        t.String({ title: 'end_time_ns' }),
      ]),
    ),
    datasetsProcessed: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'datasets_processed' }),
        t.String({ title: 'datasets_processed' }),
      ]),
    ),
    size: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'size' }),
        t.String({ title: 'size' }),
      ]),
    ),
    shard: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'shard' })),
    compactionLevel: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'compaction_level' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'BlockExecution',
    description: 'BlockExecution captures execution details for a single block.',
  },
)

export const QueryV1QueryNodeTypeSchema = t.UnionEnum(['UNKNOWN', 'MERGE', 'READ'], {
  title: 'Type',
  default: undefined,
})

export const QueryV1QueryNodeSchema = t.Recursive((Self) =>
  t.Object(
    {
      type: t.Optional(QueryV1QueryNodeTypeSchema),
      children: t.Optional(t.Array(Self, { title: 'children' })),
      blocks: t.Optional(t.Array(MetastoreV1BlockMetaSchema, { title: 'blocks' })),
    },
    { additionalProperties: false, title: 'QueryNode' },
  ),
)

export const QueryV1QueryPlanSchema = t.Object(
  { root: t.Optional(QueryV1QueryNodeSchema) },
  {
    additionalProperties: false,
    title: 'QueryPlan',
    description:
      'A query plan is represented by a directed acyclic graph (DAG),\n where each node is either a "merge" node or a "read" node.\n\n Merge nodes reference other nodes in the plan as their "children".\n Read nodes reference the blocks which contain the actual data to be processed.',
  },
)

export const QueryV1ExecutionStatsSchema = t.Object(
  {
    blocksRead: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'blocks_read' }),
        t.String({ title: 'blocks_read' }),
      ]),
    ),
    datasetsProcessed: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'datasets_processed' }),
        t.String({ title: 'datasets_processed' }),
      ]),
    ),
    blockExecutions: t.Optional(
      t.Array(QueryV1BlockExecutionSchema, { title: 'block_executions' }),
    ),
    bytesFetched: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'bytes_fetched',
          description:
            'bytes_fetched is the total number of bytes requested from object storage\n during this invocation. It counts only the bytes from this single,\n successful Invoke call: retried or hedged calls that did not produce a\n response are not included, so the value is deterministic across retries.',
        }),
        t.String({
          title: 'bytes_fetched',
          description:
            'bytes_fetched is the total number of bytes requested from object storage\n during this invocation. It counts only the bytes from this single,\n successful Invoke call: retried or hedged calls that did not produce a\n response are not included, so the value is deterministic across retries.',
        }),
      ]),
    ),
    processingDurationNs: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'processing_duration_ns',
          description:
            'processing_duration_ns is the critical-path time (in nanoseconds) spent\n executing successful invocations on query-backend nodes, including local\n aggregation but excluding client-side retry backoff and unaccounted time.',
        }),
        t.String({
          title: 'processing_duration_ns',
          description:
            'processing_duration_ns is the critical-path time (in nanoseconds) spent\n executing successful invocations on query-backend nodes, including local\n aggregation but excluding client-side retry backoff and unaccounted time.',
        }),
      ]),
    ),
    backoffDurationNs: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'backoff_duration_ns',
          description:
            'backoff_duration_ns is the critical-path time (in nanoseconds) spent waiting\n between query-backend RPC attempts (e.g. concurrency-limiter retry backoff).',
        }),
        t.String({
          title: 'backoff_duration_ns',
          description:
            'backoff_duration_ns is the critical-path time (in nanoseconds) spent waiting\n between query-backend RPC attempts (e.g. concurrency-limiter retry backoff).',
        }),
      ]),
    ),
    unaccountedDurationNs: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'unaccounted_duration_ns',
          description:
            'unaccounted_duration_ns is the remaining critical-path client-observed time\n not classified as processing or backoff. It includes transport, connection\n waits, and failed attempts whose backend timings were not returned.',
        }),
        t.String({
          title: 'unaccounted_duration_ns',
          description:
            'unaccounted_duration_ns is the remaining critical-path client-observed time\n not classified as processing or backoff. It includes transport, connection\n waits, and failed attempts whose backend timings were not returned.',
        }),
      ]),
    ),
  },
  {
    additionalProperties: false,
    title: 'ExecutionStats',
    description: 'ExecutionStats captures statistics for READ and MERGE node execution.',
  },
)

export const QueryV1ExecutionNodeSchema = t.Recursive((Self) =>
  t.Object(
    {
      type: t.Optional(QueryV1QueryNodeTypeSchema),
      executor: t.Optional(t.String({ title: 'executor' })),
      startTimeNs: t.Optional(
        t.Union([
          t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'start_time_ns' }),
          t.String({ title: 'start_time_ns' }),
        ]),
      ),
      endTimeNs: t.Optional(
        t.Union([
          t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'end_time_ns' }),
          t.String({ title: 'end_time_ns' }),
        ]),
      ),
      children: t.Optional(t.Array(Self, { title: 'children' })),
      stats: t.Optional(QueryV1ExecutionStatsSchema),
      error: t.Optional(t.String({ title: 'error' })),
    },
    {
      additionalProperties: false,
      title: 'ExecutionNode',
      description: 'ExecutionNode captures how a query plan node was actually executed.',
    },
  ),
)

export const QueryV1DiagnosticsSchema = t.Object(
  {
    queryPlan: t.Optional(QueryV1QueryPlanSchema),
    executionNode: t.Optional(QueryV1ExecutionNodeSchema),
  },
  {
    additionalProperties: false,
    title: 'Diagnostics',
    description: 'Diagnostic messages, events, statistics, analytics, etc.',
  },
)

export const QueryV1ExemplarSchema = t.Object(
  {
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
    profileId: t.Optional(t.String({ title: 'profile_id' })),
    spanId: t.Optional(t.String({ title: 'span_id' })),
    value: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'value' }),
        t.String({ title: 'value' }),
      ]),
    ),
    attributeRefs: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'attribute_refs',
      }),
    ),
  },
  { additionalProperties: false, title: 'Exemplar' },
)

export const QueryV1HeatmapPointSchema = t.Object(
  {
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp',
          description: 'Milliseconds since epoch when the profile was captured.',
        }),
        t.String({
          title: 'timestamp',
          description: 'Milliseconds since epoch when the profile was captured.',
        }),
      ]),
    ),
    profileId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'profile_id',
          description:
            'Unique identifier for the profile (UUID), reference into AttributeTable with only value set',
        }),
        t.String({
          title: 'profile_id',
          description:
            'Unique identifier for the profile (UUID), reference into AttributeTable with only value set',
        }),
      ]),
    ),
    spanId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'span_id',
          description: 'Span ID if this profile was split by span during ingestion',
        }),
        t.String({
          title: 'span_id',
          description: 'Span ID if this profile was split by span during ingestion',
        }),
      ]),
    ),
    value: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'value',
          description:
            'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        }),
        t.String({
          title: 'value',
          description:
            'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        }),
      ]),
    ),
    attributeRefs: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'attribute_refs',
        description: 'labels as references into AttributeTable',
      }),
    ),
    traceId: t.Optional(
      t.String({
        format: 'byte',
        title: 'trace_id',
        description: 'Trace ID associated with the span, if present.',
      }),
    ),
  },
  { additionalProperties: false, title: 'HeatmapPoint' },
)

export const TypesV1ExemplarTypeSchema = t.UnionEnum(
  [
    'EXEMPLAR_TYPE_UNSPECIFIED',
    'EXEMPLAR_TYPE_NONE',
    'EXEMPLAR_TYPE_INDIVIDUAL',
    'EXEMPLAR_TYPE_SPAN',
  ],
  { title: 'ExemplarType', default: undefined },
)

export const QueryV1HeatmapQuerySchema = t.Object(
  {
    step: t.Optional(t.Number({ format: 'double', title: 'step' })),
    groupBy: t.Optional(t.Array(t.String(), { title: 'group_by' })),
    queryType: t.Optional(QuerierV1HeatmapQueryTypeSchema),
    limit: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'limit' }),
        t.String({ title: 'limit' }),
      ]),
    ),
    exemplarType: t.Optional(TypesV1ExemplarTypeSchema),
  },
  { additionalProperties: false, title: 'HeatmapQuery' },
)

export const QueryV1HeatmapSeriesSchema = t.Object(
  {
    attributeRefs: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'attribute_refs',
      }),
    ),
    points: t.Optional(
      t.Array(QueryV1HeatmapPointSchema, {
        title: 'points',
        description: 'Points are timestamp, then span_id, then porfile_id ordered',
      }),
    ),
  },
  { additionalProperties: false, title: 'HeatmapSeries' },
)

export const QueryV1HeatmapReportSchema = t.Object(
  {
    query: t.Optional(QueryV1HeatmapQuerySchema),
    heatmapSeries: t.Optional(t.Array(QueryV1HeatmapSeriesSchema, { title: 'heatmap_series' })),
    attributeTable: t.Optional(QueryV1AttributeTableSchema),
  },
  { additionalProperties: false, title: 'HeatmapReport' },
)

export const QueryV1InvokeOptionsSchema = t.Object(
  {
    sanitizeOnMerge: t.Optional(
      t.Boolean({
        title: 'sanitize_on_merge',
        description:
          'Query workers might not have access to the tenant\n overrides, therefore all the necessary options should\n be listed in the request explicitly.',
      }),
    ),
    collectDiagnostics: t.Optional(t.Boolean({ title: 'collect_diagnostics' })),
    finalize: t.Optional(
      t.Boolean({
        title: 'finalize',
        description:
          'Run final report processing after this invocation completes. Set only for\n the root invocation; child invocations must clear this flag.',
      }),
    ),
  },
  { additionalProperties: false, title: 'InvokeOptions' },
)

export const QueryV1QueryTypeSchema = t.UnionEnum(
  [
    'QUERY_UNSPECIFIED',
    'QUERY_LABEL_NAMES',
    'QUERY_LABEL_VALUES',
    'QUERY_SERIES_LABELS',
    'QUERY_TIME_SERIES',
    'QUERY_TREE',
    'QUERY_PPROF',
    'QUERY_HEATMAP',
    'QUERY_TIME_SERIES_COMPACT',
    'QUERY_PROFILE_PRESENCE',
    'QUERY_TIME_SERIES_ANALYSIS',
  ],
  { title: 'QueryType', default: undefined },
)

export const QueryV1LabelNamesQuerySchema = t.Object(
  {},
  { additionalProperties: false, title: 'LabelNamesQuery' },
)

export const QueryV1LabelValuesQuerySchema = t.Object(
  { labelName: t.Optional(t.String({ title: 'label_name' })) },
  { additionalProperties: false, title: 'LabelValuesQuery' },
)

export const QueryV1SeriesLabelsQuerySchema = t.Object(
  { labelNames: t.Optional(t.Array(t.String(), { title: 'label_names' })) },
  { additionalProperties: false, title: 'SeriesLabelsQuery' },
)

export const QueryV1TimeSeriesQuerySchema = t.Object(
  {
    step: t.Optional(t.Number({ format: 'double', title: 'step' })),
    groupBy: t.Optional(t.Array(t.String(), { title: 'group_by' })),
    limit: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'limit' }),
        t.String({ title: 'limit' }),
      ]),
    ),
    exemplarType: t.Optional(TypesV1ExemplarTypeSchema),
  },
  { additionalProperties: false, title: 'TimeSeriesQuery' },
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

export const QueryV1TreeQuerySchema = t.Object(
  {
    maxNodes: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'max_nodes' }),
        t.String({ title: 'max_nodes' }),
      ]),
    ),
    spanSelector: t.Optional(t.Array(t.String(), { title: 'span_selector' })),
    stackTraceSelector: t.Optional(TypesV1StackTraceSelectorSchema),
    profileIdSelector: t.Optional(t.Array(t.String(), { title: 'profile_id_selector' })),
    fullSymbols: t.Optional(t.Boolean({ title: 'full_symbols' })),
    traceIdSelector: t.Optional(t.Array(t.String(), { title: 'trace_id_selector' })),
  },
  { additionalProperties: false, title: 'TreeQuery' },
)

export const QueryV1PprofQuerySchema = t.Object(
  {
    maxNodes: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'max_nodes' }),
        t.String({ title: 'max_nodes' }),
      ]),
    ),
    stackTraceSelector: t.Optional(TypesV1StackTraceSelectorSchema),
    profileIdSelector: t.Optional(t.Array(t.String(), { title: 'profile_id_selector' })),
    spanSelector: t.Optional(t.Array(t.String(), { title: 'span_selector' })),
    traceIdSelector: t.Optional(
      t.Array(t.String(), {
        title: 'trace_id_selector',
        description: 'TODO(kolesnikovae): Go PGO options.',
      }),
    ),
  },
  { additionalProperties: false, title: 'PprofQuery' },
)

export const QueryV1ProfilePresenceQuerySchema = t.Object(
  { profileIdSelector: t.Optional(t.Array(t.String(), { title: 'profile_id_selector' })) },
  {
    additionalProperties: false,
    title: 'ProfilePresenceQuery',
    description:
      '(Experimental) ProfilePresenceQuery checks which of profile_id_selector are actually\n present in the queried data (matching the label selector and time range), without\n resolving symbols or building a merged profile.',
  },
)

export const QueryV1TimeSeriesAnalysisConfigSchema = t.Object(
  {
    baselineWindow: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'baseline_window',
        description: 'Number of preceding observed points used to calculate the baseline.',
      }),
    ),
    confirmationWindow: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'confirmation_window',
        description: 'Number of subsequent observed points used to classify an event.',
      }),
    ),
    minimumSustainedPoints: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'minimum_sustained_points',
        description: 'Number of elevated points required for an event to be sustained.',
      }),
    ),
    minimumRelativeChange: t.Optional(
      t.Number({
        format: 'double',
        title: 'minimum_relative_change',
        description: 'Minimum absolute fractional deviation from the baseline.',
      }),
    ),
    scoreThreshold: t.Optional(
      t.Number({
        format: 'double',
        title: 'score_threshold',
        description: 'Minimum robust score, based on median absolute deviation.',
      }),
    ),
    recoveryThresholdRatio: t.Optional(
      t.Number({
        format: 'double',
        title: 'recovery_threshold_ratio',
        description: 'Fraction of minimum_relative_change used to decide recovery.',
      }),
    ),
    flatnessThreshold: t.Optional(
      t.Number({
        format: 'double',
        title: 'flatness_threshold',
        description: 'Maximum normalized range for a series to be considered flat.',
      }),
    ),
  },
  { additionalProperties: false, title: 'TimeSeriesAnalysisConfig' },
)

export const QueryV1TimeSeriesAnalysisQuerySchema = t.Object(
  {
    step: t.Optional(t.Number({ format: 'double', title: 'step' })),
    groupBy: t.Optional(t.Array(t.String(), { title: 'group_by' })),
    limit: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'limit' }),
        t.String({ title: 'limit' }),
      ]),
    ),
    config: t.Optional(QueryV1TimeSeriesAnalysisConfigSchema),
  },
  { additionalProperties: false, title: 'TimeSeriesAnalysisQuery' },
)

export const QueryV1QuerySchema = t.Object(
  {
    queryType: t.Optional(QueryV1QueryTypeSchema),
    labelNames: t.Optional(QueryV1LabelNamesQuerySchema),
    labelValues: t.Optional(QueryV1LabelValuesQuerySchema),
    seriesLabels: t.Optional(QueryV1SeriesLabelsQuerySchema),
    timeSeries: t.Optional(QueryV1TimeSeriesQuerySchema),
    tree: t.Optional(QueryV1TreeQuerySchema),
    pprof: t.Optional(QueryV1PprofQuerySchema),
    heatmap: t.Optional(QueryV1HeatmapQuerySchema),
    timeSeriesCompact: t.Optional(QueryV1TimeSeriesQuerySchema),
    profilePresence: t.Optional(QueryV1ProfilePresenceQuerySchema),
    timeSeriesAnalysis: t.Optional(QueryV1TimeSeriesAnalysisQuerySchema),
  },
  { additionalProperties: false, title: 'Query' },
)

export const QueryV1InvokeRequestSchema = t.Object(
  {
    tenant: t.Optional(t.Array(t.String(), { title: 'tenant' })),
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'start_time' }),
        t.String({ title: 'start_time' }),
      ]),
    ),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'end_time' }),
        t.String({ title: 'end_time' }),
      ]),
    ),
    labelSelector: t.Optional(t.String({ title: 'label_selector' })),
    query: t.Optional(t.Array(QueryV1QuerySchema, { title: 'query' })),
    queryPlan: t.Optional(QueryV1QueryPlanSchema),
    options: t.Optional(QueryV1InvokeOptionsSchema),
  },
  { additionalProperties: false, title: 'InvokeRequest' },
)

export const QueryV1ReportTypeSchema = t.UnionEnum(
  [
    'REPORT_UNSPECIFIED',
    'REPORT_LABEL_NAMES',
    'REPORT_LABEL_VALUES',
    'REPORT_SERIES_LABELS',
    'REPORT_TIME_SERIES',
    'REPORT_TREE',
    'REPORT_PPROF',
    'REPORT_HEATMAP',
    'REPORT_TIME_SERIES_COMPACT',
    'REPORT_PROFILE_PRESENCE',
    'REPORT_TIME_SERIES_ANALYSIS',
  ],
  { title: 'ReportType', default: undefined },
)

export const QueryV1LabelNamesReportSchema = t.Object(
  {
    query: t.Optional(QueryV1LabelNamesQuerySchema),
    labelNames: t.Optional(t.Array(t.String(), { title: 'label_names' })),
  },
  { additionalProperties: false, title: 'LabelNamesReport' },
)

export const QueryV1LabelValuesReportSchema = t.Object(
  {
    query: t.Optional(QueryV1LabelValuesQuerySchema),
    labelValues: t.Optional(t.Array(t.String(), { title: 'label_values' })),
  },
  { additionalProperties: false, title: 'LabelValuesReport' },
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

export const QueryV1SeriesLabelsReportSchema = t.Object(
  {
    query: t.Optional(QueryV1SeriesLabelsQuerySchema),
    seriesLabels: t.Optional(t.Array(TypesV1LabelsSchema, { title: 'series_labels' })),
  },
  { additionalProperties: false, title: 'SeriesLabelsReport' },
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

export const QueryV1TimeSeriesReportSchema = t.Object(
  {
    query: t.Optional(QueryV1TimeSeriesQuerySchema),
    timeSeries: t.Optional(t.Array(TypesV1SeriesSchema, { title: 'time_series' })),
  },
  { additionalProperties: false, title: 'TimeSeriesReport' },
)

export const QueryV1TreeSymbolsSchema = t.Object(
  {
    mappings: t.Optional(t.Array(GoogleV1MappingSchema, { title: 'mappings' })),
    locations: t.Optional(t.Array(GoogleV1LocationSchema, { title: 'locations' })),
    functions: t.Optional(t.Array(GoogleV1FunctionSchema, { title: 'functions' })),
    strings: t.Optional(t.Array(t.String(), { title: 'strings' })),
    mappingHashes: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'mapping_hashes',
      }),
    ),
    locationHashes: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'location_hashes',
      }),
    ),
    functionHashes: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'function_hashes',
      }),
    ),
    stringHashes: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'string_hashes',
      }),
    ),
  },
  { additionalProperties: false, title: 'TreeSymbols' },
)

export const QueryV1TreeReportSchema = t.Object(
  {
    query: t.Optional(QueryV1TreeQuerySchema),
    tree: t.Optional(t.String({ format: 'byte', title: 'tree' })),
    symbols: t.Optional(QueryV1TreeSymbolsSchema),
  },
  { additionalProperties: false, title: 'TreeReport' },
)

export const QueryV1PprofReportSchema = t.Object(
  {
    query: t.Optional(QueryV1PprofQuerySchema),
    pprof: t.Optional(t.String({ format: 'byte', title: 'pprof' })),
  },
  { additionalProperties: false, title: 'PprofReport' },
)

export const QueryV1PointSchema = t.Object(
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
    annotationRefs: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'annotation_refs',
        description: 'Annotations as references into AttributeTable',
      }),
    ),
    exemplars: t.Optional(
      t.Array(QueryV1ExemplarSchema, {
        title: 'exemplars',
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      }),
    ),
  },
  { additionalProperties: false, title: 'Point' },
)

export const QueryV1SeriesSchema = t.Object(
  {
    attributeRefs: t.Optional(
      t.Array(t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()]), {
        title: 'attribute_refs',
        description:
          'References to label key-value pairs in the AttributeTable that identify this series.',
      }),
    ),
    points: t.Optional(
      t.Array(QueryV1PointSchema, {
        title: 'points',
        description:
          'Time series data points. Each point may contain exemplars with their own attribute_refs.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Series',
    description:
      'Series represents a time series with optimized label storage using attribute references.',
  },
)

export const QueryV1TimeSeriesCompactReportSchema = t.Object(
  {
    query: t.Optional(QueryV1TimeSeriesQuerySchema),
    timeSeries: t.Optional(t.Array(QueryV1SeriesSchema, { title: 'time_series' })),
    attributeTable: t.Optional(QueryV1AttributeTableSchema),
  },
  { additionalProperties: false, title: 'TimeSeriesCompactReport' },
)

export const QueryV1ProfilePresenceEntrySchema = t.Object(
  {
    profileId: t.Optional(t.String({ title: 'profile_id' })),
    labels: t.Optional(
      t.Array(TypesV1LabelPairSchema, {
        title: 'labels',
        description:
          "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      }),
    ),
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp',
          description: "Milliseconds since epoch: the profile's own timestamp.",
        }),
        t.String({
          title: 'timestamp',
          description: "Milliseconds since epoch: the profile's own timestamp.",
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'ProfilePresenceEntry' },
)

export const QueryV1ProfilePresenceReportSchema = t.Object(
  {
    query: t.Optional(QueryV1ProfilePresenceQuerySchema),
    profiles: t.Optional(
      t.Array(QueryV1ProfilePresenceEntrySchema, {
        title: 'profiles',
        description:
          'The subset of query.profile_id_selector found present, one entry per profile.',
      }),
    ),
  },
  { additionalProperties: false, title: 'ProfilePresenceReport' },
)

export const QueryV1TimeSeriesAnalysisReportSchema = t.Object(
  {
    query: t.Optional(QueryV1TimeSeriesAnalysisQuerySchema),
    timeSeries: t.Optional(
      t.Array(TypesV1SeriesSchema, {
        title: 'time_series',
        description:
          'Intermediate series retained so parent query-plan nodes can merge and\n analyze the complete series.',
      }),
    ),
    events: t.Optional(t.Array(QuerierV1TimeSeriesAnomalySchema, { title: 'events' })),
  },
  { additionalProperties: false, title: 'TimeSeriesAnalysisReport' },
)

export const QueryV1ReportSchema = t.Object(
  {
    reportType: t.Optional(QueryV1ReportTypeSchema),
    labelNames: t.Optional(QueryV1LabelNamesReportSchema),
    labelValues: t.Optional(QueryV1LabelValuesReportSchema),
    seriesLabels: t.Optional(QueryV1SeriesLabelsReportSchema),
    timeSeries: t.Optional(QueryV1TimeSeriesReportSchema),
    tree: t.Optional(QueryV1TreeReportSchema),
    pprof: t.Optional(QueryV1PprofReportSchema),
    heatmap: t.Optional(QueryV1HeatmapReportSchema),
    timeSeriesCompact: t.Optional(QueryV1TimeSeriesCompactReportSchema),
    profilePresence: t.Optional(QueryV1ProfilePresenceReportSchema),
    timeSeriesAnalysis: t.Optional(QueryV1TimeSeriesAnalysisReportSchema),
  },
  { additionalProperties: false, title: 'Report' },
)

export const QueryV1InvokeResponseSchema = t.Object(
  {
    reports: t.Optional(t.Array(QueryV1ReportSchema, { title: 'reports' })),
    diagnostics: t.Optional(QueryV1DiagnosticsSchema),
  },
  { additionalProperties: false, title: 'InvokeResponse' },
)

export const QueryV1QueryRequestSchema = t.Object(
  {
    startTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'start_time' }),
        t.String({ title: 'start_time' }),
      ]),
    ),
    endTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'end_time' }),
        t.String({ title: 'end_time' }),
      ]),
    ),
    labelSelector: t.Optional(t.String({ title: 'label_selector' })),
    query: t.Optional(t.Array(QueryV1QuerySchema, { title: 'query' })),
  },
  { additionalProperties: false, title: 'QueryRequest' },
)

export const QueryV1QueryResponseSchema = t.Object(
  { reports: t.Optional(t.Array(QueryV1ReportSchema, { title: 'reports' })) },
  { additionalProperties: false, title: 'QueryResponse' },
)
