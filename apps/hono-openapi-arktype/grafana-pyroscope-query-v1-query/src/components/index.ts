import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ConnectProtocolVersionSchema = type('1')
  .describe('Define the version of the Connect protocol')
  .configure({ ref: 'connect-protocol-version' })

export type ConnectProtocolVersion = typeof ConnectProtocolVersionSchema.infer

export const ConnectTimeoutHeaderSchema = type('number')
  .describe('Define the timeout, in ms')
  .configure({ ref: 'connect-timeout-header' })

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
})
  .describe(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  )
  .configure({ ref: 'connect.error_details.Any' })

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
})
  .describe(
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  )
  .configure({ ref: 'connect.error' })

export type ConnectError = typeof ConnectErrorSchema.infer

export const GoogleV1FunctionSchema = type({
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unique nonzero id for the function.'),
  'name?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Name of the function, in human-readable form if available. Index into string table'),
  'systemName?': type(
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
      'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
    ),
  'filename?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Source file containing the function. Index into string table'),
  'startLine?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Line number in source file.'),
  '+': 'reject',
}).configure({ ref: 'google.v1.Function' })

export type GoogleV1Function = typeof GoogleV1FunctionSchema.infer

export const GoogleV1LineSchema = type({
  'functionId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('The id of the corresponding profile.Function for this line.'),
  'line?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Line number in source code.'),
  '+': 'reject',
}).configure({ ref: 'google.v1.Line' })

export type GoogleV1Line = typeof GoogleV1LineSchema.infer

export const GoogleV1LocationSchema = type({
  'id?': type(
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
      'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
    ),
  'mappingId?': type(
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
      'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
    ),
  'address?': type(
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
      'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
    ),
  'line?': type(GoogleV1LineSchema)
    .array()
    .describe(
      'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
    ),
  'isFolded?': type('boolean').describe(
    "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
  ),
  '+': 'reject',
})
  .describe('Describes function and line table debug information.')
  .configure({ ref: 'google.v1.Location' })

export type GoogleV1Location = typeof GoogleV1LocationSchema.infer

export const GoogleV1MappingSchema = type({
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unique nonzero id for the mapping.'),
  'memoryStart?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Address at which the binary (or DLL) is loaded into memory.'),
  'memoryLimit?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('The limit of the address range occupied by this mapping.'),
  'fileOffset?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Offset in the binary that corresponds to the first mapped address.'),
  'filename?': type(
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
      'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
    ),
  'buildId?': type(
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
      'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
    ),
  'hasFunctions?': type('boolean').describe(
    'The following fields indicate the resolution of symbolic info.',
  ),
  'hasFilenames?': 'boolean',
  'hasLineNumbers?': 'boolean',
  'hasInlineFrames?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'google.v1.Mapping' })

export type GoogleV1Mapping = typeof GoogleV1MappingSchema.infer

export const MetastoreV1DatasetSchema = type({
  'format?': 'number.integer',
  'tenant?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
  'tableOfContents?': type(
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
    .array()
    .describe(
      'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
    ),
  'size?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Size of the dataset in bytes.'),
  'labels?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
    ),
  '+': 'reject',
}).configure({ ref: 'metastore.v1.Dataset' })

export type MetastoreV1Dataset = typeof MetastoreV1DatasetSchema.infer

export const MetastoreV1BlockMetaSchema = type({
  'formatVersion?': 'number.integer',
  'id?': type('string').describe(
    'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
  ),
  'tenant?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If empty, datasets belong to distinct tenants.',
  ),
  'shard?': 'number.integer',
  'compactionLevel?': 'number.integer',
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
  'createdBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metadataOffset?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'size?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'datasets?': type(MetastoreV1DatasetSchema).array(),
  'stringTable?': type('string[]').describe(
    'String table contains strings of the block.\n By convention, the first string is always an empty string.',
  ),
  '+': 'reject',
})
  .describe(
    "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
  )
  .configure({ ref: 'metastore.v1.BlockMeta' })

export type MetastoreV1BlockMeta = typeof MetastoreV1BlockMetaSchema.infer

export const QuerierV1HeatmapQueryTypeSchema = type(
  "'HEATMAP_QUERY_TYPE_UNSPECIFIED' | 'HEATMAP_QUERY_TYPE_INDIVIDUAL' | 'HEATMAP_QUERY_TYPE_SPAN'",
).configure({ ref: 'querier.v1.HeatmapQueryType' })

export type QuerierV1HeatmapQueryType = typeof QuerierV1HeatmapQueryTypeSchema.infer

export const QuerierV1TimeSeriesAnomalyTypeSchema = type(
  "'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED' | 'TIME_SERIES_ANOMALY_TYPE_SPIKE' | 'TIME_SERIES_ANOMALY_TYPE_DROP' | 'TIME_SERIES_ANOMALY_TYPE_INCREASE' | 'TIME_SERIES_ANOMALY_TYPE_DECREASE'",
).configure({ ref: 'querier.v1.TimeSeriesAnomalyType' })

export type QuerierV1TimeSeriesAnomalyType = typeof QuerierV1TimeSeriesAnomalyTypeSchema.infer

export const TypesV1LabelPairSchema = type({
  'name?': type('string').describe('Label name'),
  'value?': type('string').describe('Label value'),
  '+': 'reject',
}).configure({ ref: 'types.v1.LabelPair' })

export type TypesV1LabelPair = typeof TypesV1LabelPairSchema.infer

export const QuerierV1TimeSeriesAnomalySchema = type({
  'type?': QuerierV1TimeSeriesAnomalyTypeSchema,
  'labels?': type(TypesV1LabelPairSchema).array(),
  'timestampStart?': type(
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
  'timestampEnd?': type(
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
  'timestampPeak?': type(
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
  'baseline?': 'number',
  'peakValue?': 'number',
  'relativeChange?': 'number',
  'score?': type('number').describe(
    'Statistical anomaly score relative to pre-event baseline variability.',
  ),
  'priorityScore?': type('number').describe(
    'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
  ),
  '+': 'reject',
}).configure({ ref: 'querier.v1.TimeSeriesAnomaly' })

export type QuerierV1TimeSeriesAnomaly = typeof QuerierV1TimeSeriesAnomalySchema.infer

export const QueryV1AttributeTableSchema = type({
  'keys?': 'string[]',
  'values?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'query.v1.AttributeTable' })

export type QueryV1AttributeTable = typeof QueryV1AttributeTableSchema.infer

export const QueryV1BlockExecutionSchema = type({
  'blockId?': 'string',
  'startTimeNs?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'endTimeNs?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'datasetsProcessed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'size?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'shard?': 'number.integer',
  'compactionLevel?': 'number.integer',
  '+': 'reject',
})
  .describe('BlockExecution captures execution details for a single block.')
  .configure({ ref: 'query.v1.BlockExecution' })

export type QueryV1BlockExecution = typeof QueryV1BlockExecutionSchema.infer

export const QueryV1QueryNodeTypeSchema = type("'UNKNOWN' | 'MERGE' | 'READ'").configure({
  ref: 'query.v1.QueryNode.Type',
})

export type QueryV1QueryNodeType = typeof QueryV1QueryNodeTypeSchema.infer

export const QueryV1QueryNodeSchema = scope({
  QueryV1QueryNodeTypeSchema: QueryV1QueryNodeTypeSchema,
  MetastoreV1BlockMetaSchema: MetastoreV1BlockMetaSchema,
  QueryV1QueryNodeSchema: {
    'type?': 'QueryV1QueryNodeTypeSchema',
    'children?': 'QueryV1QueryNodeSchema[]',
    'blocks?': 'MetastoreV1BlockMetaSchema[]',
    '+': 'reject',
  },
})
  .export()
  .QueryV1QueryNodeSchema.configure({ ref: 'query.v1.QueryNode' })

export type QueryV1QueryNode = typeof QueryV1QueryNodeSchema.infer

export const QueryV1QueryPlanSchema = type({ 'root?': QueryV1QueryNodeSchema, '+': 'reject' })
  .describe(
    'A query plan is represented by a directed acyclic graph (DAG),\n where each node is either a "merge" node or a "read" node.\n\n Merge nodes reference other nodes in the plan as their "children".\n Read nodes reference the blocks which contain the actual data to be processed.',
  )
  .configure({ ref: 'query.v1.QueryPlan' })

export type QueryV1QueryPlan = typeof QueryV1QueryPlanSchema.infer

export const QueryV1ExecutionStatsSchema = type({
  'blocksRead?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'datasetsProcessed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'blockExecutions?': type(QueryV1BlockExecutionSchema).array(),
  'bytesFetched?': type(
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
      'bytes_fetched is the total number of bytes requested from object storage\n during this invocation. It counts only the bytes from this single,\n successful Invoke call: retried or hedged calls that did not produce a\n response are not included, so the value is deterministic across retries.',
    ),
  'processingDurationNs?': type(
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
      'processing_duration_ns is the critical-path time (in nanoseconds) spent\n executing successful invocations on query-backend nodes, including local\n aggregation but excluding client-side retry backoff and unaccounted time.',
    ),
  'backoffDurationNs?': type(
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
      'backoff_duration_ns is the critical-path time (in nanoseconds) spent waiting\n between query-backend RPC attempts (e.g. concurrency-limiter retry backoff).',
    ),
  'unaccountedDurationNs?': type(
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
      'unaccounted_duration_ns is the remaining critical-path client-observed time\n not classified as processing or backoff. It includes transport, connection\n waits, and failed attempts whose backend timings were not returned.',
    ),
  '+': 'reject',
})
  .describe('ExecutionStats captures statistics for READ and MERGE node execution.')
  .configure({ ref: 'query.v1.ExecutionStats' })

export type QueryV1ExecutionStats = typeof QueryV1ExecutionStatsSchema.infer

export const QueryV1ExecutionNodeSchema = scope({
  QueryV1QueryNodeTypeSchema: QueryV1QueryNodeTypeSchema,
  QueryV1ExecutionStatsSchema: QueryV1ExecutionStatsSchema,
  QueryV1ExecutionNodeSchema: [
    {
      'type?': 'QueryV1QueryNodeTypeSchema',
      'executor?': 'string',
      'startTimeNs?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('string'),
      'endTimeNs?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('string'),
      'children?': 'QueryV1ExecutionNodeSchema[]',
      'stats?': 'QueryV1ExecutionStatsSchema',
      'error?': 'string',
      '+': 'reject',
    },
    '@',
    'ExecutionNode captures how a query plan node was actually executed.',
  ],
})
  .export()
  .QueryV1ExecutionNodeSchema.configure({ ref: 'query.v1.ExecutionNode' })

export type QueryV1ExecutionNode = typeof QueryV1ExecutionNodeSchema.infer

export const QueryV1DiagnosticsSchema = type({
  'queryPlan?': QueryV1QueryPlanSchema,
  'executionNode?': QueryV1ExecutionNodeSchema,
  '+': 'reject',
})
  .describe('Diagnostic messages, events, statistics, analytics, etc.')
  .configure({ ref: 'query.v1.Diagnostics' })

export type QueryV1Diagnostics = typeof QueryV1DiagnosticsSchema.infer

export const QueryV1ExemplarSchema = type({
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
  'profileId?': 'string',
  'spanId?': 'string',
  'value?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'attributeRefs?': type(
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
}).configure({ ref: 'query.v1.Exemplar' })

export type QueryV1Exemplar = typeof QueryV1ExemplarSchema.infer

export const QueryV1HeatmapPointSchema = type({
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
  'profileId?': type(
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
      'Unique identifier for the profile (UUID), reference into AttributeTable with only value set',
    ),
  'spanId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Span ID if this profile was split by span during ingestion'),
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
  'attributeRefs?': type(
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
    .array()
    .describe('labels as references into AttributeTable'),
  'traceId?': type('string').describe('Trace ID associated with the span, if present.'),
  '+': 'reject',
}).configure({ ref: 'query.v1.HeatmapPoint' })

export type QueryV1HeatmapPoint = typeof QueryV1HeatmapPointSchema.infer

export const TypesV1ExemplarTypeSchema = type(
  "'EXEMPLAR_TYPE_UNSPECIFIED' | 'EXEMPLAR_TYPE_NONE' | 'EXEMPLAR_TYPE_INDIVIDUAL' | 'EXEMPLAR_TYPE_SPAN'",
).configure({ ref: 'types.v1.ExemplarType' })

export type TypesV1ExemplarType = typeof TypesV1ExemplarTypeSchema.infer

export const QueryV1HeatmapQuerySchema = type({
  'step?': 'number',
  'groupBy?': 'string[]',
  'queryType?': QuerierV1HeatmapQueryTypeSchema,
  'limit?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'exemplarType?': TypesV1ExemplarTypeSchema,
  '+': 'reject',
}).configure({ ref: 'query.v1.HeatmapQuery' })

export type QueryV1HeatmapQuery = typeof QueryV1HeatmapQuerySchema.infer

export const QueryV1HeatmapSeriesSchema = type({
  'attributeRefs?': type(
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
  'points?': type(QueryV1HeatmapPointSchema)
    .array()
    .describe('Points are timestamp, then span_id, then porfile_id ordered'),
  '+': 'reject',
}).configure({ ref: 'query.v1.HeatmapSeries' })

export type QueryV1HeatmapSeries = typeof QueryV1HeatmapSeriesSchema.infer

export const QueryV1HeatmapReportSchema = type({
  'query?': QueryV1HeatmapQuerySchema,
  'heatmapSeries?': type(QueryV1HeatmapSeriesSchema).array(),
  'attributeTable?': QueryV1AttributeTableSchema,
  '+': 'reject',
}).configure({ ref: 'query.v1.HeatmapReport' })

export type QueryV1HeatmapReport = typeof QueryV1HeatmapReportSchema.infer

export const QueryV1InvokeOptionsSchema = type({
  'sanitizeOnMerge?': type('boolean').describe(
    'Query workers might not have access to the tenant\n overrides, therefore all the necessary options should\n be listed in the request explicitly.',
  ),
  'collectDiagnostics?': 'boolean',
  'finalize?': type('boolean').describe(
    'Run final report processing after this invocation completes. Set only for\n the root invocation; child invocations must clear this flag.',
  ),
  '+': 'reject',
}).configure({ ref: 'query.v1.InvokeOptions' })

export type QueryV1InvokeOptions = typeof QueryV1InvokeOptionsSchema.infer

export const QueryV1QueryTypeSchema = type(
  "'QUERY_UNSPECIFIED' | 'QUERY_LABEL_NAMES' | 'QUERY_LABEL_VALUES' | 'QUERY_SERIES_LABELS' | 'QUERY_TIME_SERIES' | 'QUERY_TREE' | 'QUERY_PPROF' | 'QUERY_HEATMAP' | 'QUERY_TIME_SERIES_COMPACT' | 'QUERY_PROFILE_PRESENCE' | 'QUERY_TIME_SERIES_ANALYSIS'",
).configure({ ref: 'query.v1.QueryType' })

export type QueryV1QueryType = typeof QueryV1QueryTypeSchema.infer

export const QueryV1LabelNamesQuerySchema = type({ '+': 'reject' }).configure({
  ref: 'query.v1.LabelNamesQuery',
})

export type QueryV1LabelNamesQuery = typeof QueryV1LabelNamesQuerySchema.infer

export const QueryV1LabelValuesQuerySchema = type({
  'labelName?': 'string',
  '+': 'reject',
}).configure({ ref: 'query.v1.LabelValuesQuery' })

export type QueryV1LabelValuesQuery = typeof QueryV1LabelValuesQuerySchema.infer

export const QueryV1SeriesLabelsQuerySchema = type({
  'labelNames?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'query.v1.SeriesLabelsQuery' })

export type QueryV1SeriesLabelsQuery = typeof QueryV1SeriesLabelsQuerySchema.infer

export const QueryV1TimeSeriesQuerySchema = type({
  'step?': 'number',
  'groupBy?': 'string[]',
  'limit?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'exemplarType?': TypesV1ExemplarTypeSchema,
  '+': 'reject',
}).configure({ ref: 'query.v1.TimeSeriesQuery' })

export type QueryV1TimeSeriesQuery = typeof QueryV1TimeSeriesQuerySchema.infer

export const TypesV1LocationSchema = type({ 'name?': 'string', '+': 'reject' }).configure({
  ref: 'types.v1.Location',
})

export type TypesV1Location = typeof TypesV1LocationSchema.infer

export const TypesV1GoPGOSchema = type({
  'keepLocations?': type('number.integer').describe(
    'Specifies the number of leaf locations to keep.',
  ),
  'aggregateCallees?': type('boolean').describe(
    'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
  ),
  '+': 'reject',
}).configure({ ref: 'types.v1.GoPGO' })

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
})
  .describe('StackTraceSelector is used for filtering stack traces by locations.')
  .configure({ ref: 'types.v1.StackTraceSelector' })

export type TypesV1StackTraceSelector = typeof TypesV1StackTraceSelectorSchema.infer

export const QueryV1TreeQuerySchema = type({
  'maxNodes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'spanSelector?': 'string[]',
  'stackTraceSelector?': type(TypesV1StackTraceSelectorSchema).or('null'),
  'profileIdSelector?': 'string[]',
  'fullSymbols?': 'boolean',
  'traceIdSelector?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'query.v1.TreeQuery' })

export type QueryV1TreeQuery = typeof QueryV1TreeQuerySchema.infer

export const QueryV1PprofQuerySchema = type({
  'maxNodes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'stackTraceSelector?': type(TypesV1StackTraceSelectorSchema).or('null'),
  'profileIdSelector?': 'string[]',
  'spanSelector?': 'string[]',
  'traceIdSelector?': type('string[]').describe('TODO(kolesnikovae): Go PGO options.'),
  '+': 'reject',
}).configure({ ref: 'query.v1.PprofQuery' })

export type QueryV1PprofQuery = typeof QueryV1PprofQuerySchema.infer

export const QueryV1ProfilePresenceQuerySchema = type({
  'profileIdSelector?': 'string[]',
  '+': 'reject',
})
  .describe(
    '(Experimental) ProfilePresenceQuery checks which of profile_id_selector are actually\n present in the queried data (matching the label selector and time range), without\n resolving symbols or building a merged profile.',
  )
  .configure({ ref: 'query.v1.ProfilePresenceQuery' })

export type QueryV1ProfilePresenceQuery = typeof QueryV1ProfilePresenceQuerySchema.infer

export const QueryV1TimeSeriesAnalysisConfigSchema = type({
  'baselineWindow?': type('number.integer').describe(
    'Number of preceding observed points used to calculate the baseline.',
  ),
  'confirmationWindow?': type('number.integer').describe(
    'Number of subsequent observed points used to classify an event.',
  ),
  'minimumSustainedPoints?': type('number.integer').describe(
    'Number of elevated points required for an event to be sustained.',
  ),
  'minimumRelativeChange?': type('number').describe(
    'Minimum absolute fractional deviation from the baseline.',
  ),
  'scoreThreshold?': type('number').describe(
    'Minimum robust score, based on median absolute deviation.',
  ),
  'recoveryThresholdRatio?': type('number').describe(
    'Fraction of minimum_relative_change used to decide recovery.',
  ),
  'flatnessThreshold?': type('number').describe(
    'Maximum normalized range for a series to be considered flat.',
  ),
  '+': 'reject',
}).configure({ ref: 'query.v1.TimeSeriesAnalysisConfig' })

export type QueryV1TimeSeriesAnalysisConfig = typeof QueryV1TimeSeriesAnalysisConfigSchema.infer

export const QueryV1TimeSeriesAnalysisQuerySchema = type({
  'step?': 'number',
  'groupBy?': 'string[]',
  'limit?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'config?': QueryV1TimeSeriesAnalysisConfigSchema,
  '+': 'reject',
}).configure({ ref: 'query.v1.TimeSeriesAnalysisQuery' })

export type QueryV1TimeSeriesAnalysisQuery = typeof QueryV1TimeSeriesAnalysisQuerySchema.infer

export const QueryV1QuerySchema = type({
  'queryType?': QueryV1QueryTypeSchema,
  'labelNames?': QueryV1LabelNamesQuerySchema.describe(
    'Exactly one of the following fields should be set,\n depending on the query type.',
  ),
  'labelValues?': QueryV1LabelValuesQuerySchema,
  'seriesLabels?': QueryV1SeriesLabelsQuerySchema,
  'timeSeries?': QueryV1TimeSeriesQuerySchema,
  'tree?': QueryV1TreeQuerySchema,
  'pprof?': QueryV1PprofQuerySchema,
  'heatmap?': QueryV1HeatmapQuerySchema,
  'timeSeriesCompact?': QueryV1TimeSeriesQuerySchema,
  'profilePresence?': QueryV1ProfilePresenceQuerySchema,
  'timeSeriesAnalysis?': QueryV1TimeSeriesAnalysisQuerySchema.describe(
    'function_details\n call_graph\n top_table\n ...',
  ),
  '+': 'reject',
}).configure({ ref: 'query.v1.Query' })

export type QueryV1Query = typeof QueryV1QuerySchema.infer

export const QueryV1InvokeRequestSchema = type({
  'tenant?': 'string[]',
  'startTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'endTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'labelSelector?': 'string',
  'query?': type(QueryV1QuerySchema).array(),
  'queryPlan?': QueryV1QueryPlanSchema,
  'options?': QueryV1InvokeOptionsSchema,
  '+': 'reject',
}).configure({ ref: 'query.v1.InvokeRequest' })

export type QueryV1InvokeRequest = typeof QueryV1InvokeRequestSchema.infer

export const QueryV1ReportTypeSchema = type(
  "'REPORT_UNSPECIFIED' | 'REPORT_LABEL_NAMES' | 'REPORT_LABEL_VALUES' | 'REPORT_SERIES_LABELS' | 'REPORT_TIME_SERIES' | 'REPORT_TREE' | 'REPORT_PPROF' | 'REPORT_HEATMAP' | 'REPORT_TIME_SERIES_COMPACT' | 'REPORT_PROFILE_PRESENCE' | 'REPORT_TIME_SERIES_ANALYSIS'",
).configure({ ref: 'query.v1.ReportType' })

export type QueryV1ReportType = typeof QueryV1ReportTypeSchema.infer

export const QueryV1LabelNamesReportSchema = type({
  'query?': QueryV1LabelNamesQuerySchema,
  'labelNames?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'query.v1.LabelNamesReport' })

export type QueryV1LabelNamesReport = typeof QueryV1LabelNamesReportSchema.infer

export const QueryV1LabelValuesReportSchema = type({
  'query?': QueryV1LabelValuesQuerySchema,
  'labelValues?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'query.v1.LabelValuesReport' })

export type QueryV1LabelValuesReport = typeof QueryV1LabelValuesReportSchema.infer

export const TypesV1LabelsSchema = type({
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe('LabelPair is the key value pairs to identify the corresponding profile'),
  '+': 'reject',
}).configure({ ref: 'types.v1.Labels' })

export type TypesV1Labels = typeof TypesV1LabelsSchema.infer

export const QueryV1SeriesLabelsReportSchema = type({
  'query?': QueryV1SeriesLabelsQuerySchema,
  'seriesLabels?': type(TypesV1LabelsSchema).array(),
  '+': 'reject',
}).configure({ ref: 'query.v1.SeriesLabelsReport' })

export type QueryV1SeriesLabelsReport = typeof QueryV1SeriesLabelsReportSchema.infer

export const TypesV1ProfileAnnotationSchema = type({
  'key?': type('string').describe('Annotation key [hidden]'),
  'value?': type('string').describe('Annotation value [hidden]'),
  '+': 'reject',
})
  .describe(
    "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  )
  .configure({ ref: 'types.v1.ProfileAnnotation' })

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
})
  .describe(
    'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  )
  .configure({ ref: 'types.v1.Exemplar' })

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
}).configure({ ref: 'types.v1.Point' })

export type TypesV1Point = typeof TypesV1PointSchema.infer

export const TypesV1SeriesSchema = type({
  'labels?': type(TypesV1LabelPairSchema).array(),
  'points?': type(TypesV1PointSchema).array(),
  '+': 'reject',
}).configure({ ref: 'types.v1.Series' })

export type TypesV1Series = typeof TypesV1SeriesSchema.infer

export const QueryV1TimeSeriesReportSchema = type({
  'query?': QueryV1TimeSeriesQuerySchema,
  'timeSeries?': type(TypesV1SeriesSchema).array(),
  '+': 'reject',
}).configure({ ref: 'query.v1.TimeSeriesReport' })

export type QueryV1TimeSeriesReport = typeof QueryV1TimeSeriesReportSchema.infer

export const QueryV1TreeSymbolsSchema = type({
  'mappings?': type(GoogleV1MappingSchema).array(),
  'locations?': type(GoogleV1LocationSchema).array(),
  'functions?': type(GoogleV1FunctionSchema).array(),
  'strings?': 'string[]',
  'mappingHashes?': type(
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
  'locationHashes?': type(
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
  'functionHashes?': type(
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
  'stringHashes?': type(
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
}).configure({ ref: 'query.v1.TreeSymbols' })

export type QueryV1TreeSymbols = typeof QueryV1TreeSymbolsSchema.infer

export const QueryV1TreeReportSchema = type({
  'query?': QueryV1TreeQuerySchema,
  'tree?': 'string',
  'symbols?': type(QueryV1TreeSymbolsSchema).or('null'),
  '+': 'reject',
}).configure({ ref: 'query.v1.TreeReport' })

export type QueryV1TreeReport = typeof QueryV1TreeReportSchema.infer

export const QueryV1PprofReportSchema = type({
  'query?': QueryV1PprofQuerySchema,
  'pprof?': 'string',
  '+': 'reject',
}).configure({ ref: 'query.v1.PprofReport' })

export type QueryV1PprofReport = typeof QueryV1PprofReportSchema.infer

export const QueryV1PointSchema = type({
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
  'annotationRefs?': type(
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
    .array()
    .describe('Annotations as references into AttributeTable'),
  'exemplars?': type(QueryV1ExemplarSchema)
    .array()
    .describe(
      'Exemplars are samples of individual profiles that contributed to this aggregated point',
    ),
  '+': 'reject',
}).configure({ ref: 'query.v1.Point' })

export type QueryV1Point = typeof QueryV1PointSchema.infer

export const QueryV1SeriesSchema = type({
  'attributeRefs?': type(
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
    .array()
    .describe(
      'References to label key-value pairs in the AttributeTable that identify this series.',
    ),
  'points?': type(QueryV1PointSchema)
    .array()
    .describe(
      'Time series data points. Each point may contain exemplars with their own attribute_refs.',
    ),
  '+': 'reject',
})
  .describe(
    'Series represents a time series with optimized label storage using attribute references.',
  )
  .configure({ ref: 'query.v1.Series' })

export type QueryV1Series = typeof QueryV1SeriesSchema.infer

export const QueryV1TimeSeriesCompactReportSchema = type({
  'query?': QueryV1TimeSeriesQuerySchema,
  'timeSeries?': type(QueryV1SeriesSchema).array(),
  'attributeTable?': QueryV1AttributeTableSchema,
  '+': 'reject',
}).configure({ ref: 'query.v1.TimeSeriesCompactReport' })

export type QueryV1TimeSeriesCompactReport = typeof QueryV1TimeSeriesCompactReportSchema.infer

export const QueryV1ProfilePresenceEntrySchema = type({
  'profileId?': 'string',
  'labels?': type(TypesV1LabelPairSchema)
    .array()
    .describe(
      "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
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
    .describe("Milliseconds since epoch: the profile's own timestamp."),
  '+': 'reject',
}).configure({ ref: 'query.v1.ProfilePresenceEntry' })

export type QueryV1ProfilePresenceEntry = typeof QueryV1ProfilePresenceEntrySchema.infer

export const QueryV1ProfilePresenceReportSchema = type({
  'query?': QueryV1ProfilePresenceQuerySchema,
  'profiles?': type(QueryV1ProfilePresenceEntrySchema)
    .array()
    .describe('The subset of query.profile_id_selector found present, one entry per profile.'),
  '+': 'reject',
}).configure({ ref: 'query.v1.ProfilePresenceReport' })

export type QueryV1ProfilePresenceReport = typeof QueryV1ProfilePresenceReportSchema.infer

export const QueryV1TimeSeriesAnalysisReportSchema = type({
  'query?': QueryV1TimeSeriesAnalysisQuerySchema,
  'timeSeries?': type(TypesV1SeriesSchema)
    .array()
    .describe(
      'Intermediate series retained so parent query-plan nodes can merge and\n analyze the complete series.',
    ),
  'events?': type(QuerierV1TimeSeriesAnomalySchema).array(),
  '+': 'reject',
}).configure({ ref: 'query.v1.TimeSeriesAnalysisReport' })

export type QueryV1TimeSeriesAnalysisReport = typeof QueryV1TimeSeriesAnalysisReportSchema.infer

export const QueryV1ReportSchema = type({
  'reportType?': QueryV1ReportTypeSchema,
  'labelNames?': QueryV1LabelNamesReportSchema.describe(
    'Exactly one of the following fields should be set,\n depending on the report type.',
  ),
  'labelValues?': QueryV1LabelValuesReportSchema,
  'seriesLabels?': QueryV1SeriesLabelsReportSchema,
  'timeSeries?': QueryV1TimeSeriesReportSchema,
  'tree?': QueryV1TreeReportSchema,
  'pprof?': QueryV1PprofReportSchema,
  'heatmap?': QueryV1HeatmapReportSchema,
  'timeSeriesCompact?': QueryV1TimeSeriesCompactReportSchema,
  'profilePresence?': QueryV1ProfilePresenceReportSchema,
  'timeSeriesAnalysis?': QueryV1TimeSeriesAnalysisReportSchema,
  '+': 'reject',
}).configure({ ref: 'query.v1.Report' })

export type QueryV1Report = typeof QueryV1ReportSchema.infer

export const QueryV1InvokeResponseSchema = type({
  'reports?': type(QueryV1ReportSchema).array(),
  'diagnostics?': QueryV1DiagnosticsSchema,
  '+': 'reject',
}).configure({ ref: 'query.v1.InvokeResponse' })

export type QueryV1InvokeResponse = typeof QueryV1InvokeResponseSchema.infer

export const QueryV1QueryRequestSchema = type({
  'startTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'endTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'labelSelector?': 'string',
  'query?': type(QueryV1QuerySchema).array(),
  '+': 'reject',
}).configure({ ref: 'query.v1.QueryRequest' })

export type QueryV1QueryRequest = typeof QueryV1QueryRequestSchema.infer

export const QueryV1QueryResponseSchema = type({
  'reports?': type(QueryV1ReportSchema).array(),
  '+': 'reject',
}).configure({ ref: 'query.v1.QueryResponse' })

export type QueryV1QueryResponse = typeof QueryV1QueryResponseSchema.infer
