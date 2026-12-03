import * as z from 'zod'

export const ConnectProtocolVersionSchema = z
  .literal(1)
  .meta({ description: 'Define the version of the Connect protocol' })
  .meta({ ref: 'connect-protocol-version' })

export type ConnectProtocolVersion = z.infer<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = z
  .number()
  .meta({ description: 'Define the timeout, in ms' })
  .meta({ ref: 'connect-timeout-header' })

export type ConnectTimeoutHeader = z.infer<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = z
  .looseObject({
    type: z
      .string()
      .meta({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      })
      .exactOptional(),
    value: z
      .file()
      .meta({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      })
      .exactOptional(),
    debug: z
      .discriminatedUnion('type', [z.any().meta({ description: 'Detailed error information.' })])
      .meta({
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  })
  .meta({ ref: 'connect.error_details.Any' })

export type ConnectErrorDetailsAny = z.infer<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = z
  .looseObject({
    code: z
      .enum([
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
      ])
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        examples: ['not_found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(ConnectErrorDetailsAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  })
  .meta({ ref: 'connect.error' })

export type ConnectError = z.infer<typeof ConnectErrorSchema>

export const GoogleV1FunctionSchema = z
  .strictObject({
    id: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Unique nonzero id for the function.' })
      .exactOptional(),
    name: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'Name of the function, in human-readable form if available. Index into string table',
      })
      .exactOptional(),
    systemName: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
      })
      .exactOptional(),
    filename: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Source file containing the function. Index into string table' })
      .exactOptional(),
    startLine: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Line number in source file.' })
      .exactOptional(),
  })
  .meta({ ref: 'google.v1.Function' })

export type GoogleV1Function = z.infer<typeof GoogleV1FunctionSchema>

export const GoogleV1LineSchema = z
  .strictObject({
    functionId: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'The id of the corresponding profile.Function for this line.' })
      .exactOptional(),
    line: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Line number in source code.' })
      .exactOptional(),
  })
  .meta({ ref: 'google.v1.Line' })

export type GoogleV1Line = z.infer<typeof GoogleV1LineSchema>

export const GoogleV1LocationSchema = z
  .strictObject({
    id: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
      })
      .exactOptional(),
    mappingId: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
      })
      .exactOptional(),
    address: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
      })
      .exactOptional(),
    line: z
      .array(GoogleV1LineSchema)
      .meta({
        description:
          'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
      })
      .exactOptional(),
    isFolded: z
      .boolean()
      .meta({
        description:
          "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes function and line table debug information.' })
  .meta({ ref: 'google.v1.Location' })

export type GoogleV1Location = z.infer<typeof GoogleV1LocationSchema>

export const GoogleV1MappingSchema = z
  .strictObject({
    id: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Unique nonzero id for the mapping.' })
      .exactOptional(),
    memoryStart: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Address at which the binary (or DLL) is loaded into memory.' })
      .exactOptional(),
    memoryLimit: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'The limit of the address range occupied by this mapping.' })
      .exactOptional(),
    fileOffset: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Offset in the binary that corresponds to the first mapped address.' })
      .exactOptional(),
    filename: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
      })
      .exactOptional(),
    buildId: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
      })
      .exactOptional(),
    hasFunctions: z
      .boolean()
      .meta({ description: 'The following fields indicate the resolution of symbolic info.' })
      .exactOptional(),
    hasFilenames: z.boolean().exactOptional(),
    hasLineNumbers: z.boolean().exactOptional(),
    hasInlineFrames: z.boolean().exactOptional(),
  })
  .meta({ ref: 'google.v1.Mapping' })

export type GoogleV1Mapping = z.infer<typeof GoogleV1MappingSchema>

export const MetastoreV1DatasetSchema = z
  .strictObject({
    format: z.int().exactOptional(),
    tenant: z.int32().exactOptional(),
    name: z.int32().exactOptional(),
    minTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    maxTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    tableOfContents: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .meta({
        description:
          'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
      })
      .exactOptional(),
    size: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Size of the dataset in bytes.' })
      .exactOptional(),
    labels: z
      .array(z.int32())
      .meta({
        description:
          "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'metastore.v1.Dataset' })

export type MetastoreV1Dataset = z.infer<typeof MetastoreV1DatasetSchema>

export const MetastoreV1BlockMetaSchema = z
  .strictObject({
    formatVersion: z.int().exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
      })
      .exactOptional(),
    tenant: z
      .int32()
      .meta({ description: 'If empty, datasets belong to distinct tenants.' })
      .exactOptional(),
    shard: z.int().exactOptional(),
    compactionLevel: z.int().exactOptional(),
    minTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    maxTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    createdBy: z.int32().exactOptional(),
    metadataOffset: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    size: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    datasets: z.array(MetastoreV1DatasetSchema).exactOptional(),
    stringTable: z
      .array(z.string())
      .meta({
        description:
          'String table contains strings of the block.\n By convention, the first string is always an empty string.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
  })
  .meta({ ref: 'metastore.v1.BlockMeta' })

export type MetastoreV1BlockMeta = z.infer<typeof MetastoreV1BlockMetaSchema>

export const QuerierV1HeatmapQueryTypeSchema = z
  .enum([
    'HEATMAP_QUERY_TYPE_UNSPECIFIED',
    'HEATMAP_QUERY_TYPE_INDIVIDUAL',
    'HEATMAP_QUERY_TYPE_SPAN',
  ])
  .meta({ ref: 'querier.v1.HeatmapQueryType' })

export type QuerierV1HeatmapQueryType = z.infer<typeof QuerierV1HeatmapQueryTypeSchema>

export const QuerierV1TimeSeriesAnomalyTypeSchema = z
  .enum([
    'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED',
    'TIME_SERIES_ANOMALY_TYPE_SPIKE',
    'TIME_SERIES_ANOMALY_TYPE_DROP',
    'TIME_SERIES_ANOMALY_TYPE_INCREASE',
    'TIME_SERIES_ANOMALY_TYPE_DECREASE',
  ])
  .meta({ ref: 'querier.v1.TimeSeriesAnomalyType' })

export type QuerierV1TimeSeriesAnomalyType = z.infer<typeof QuerierV1TimeSeriesAnomalyTypeSchema>

export const TypesV1LabelPairSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'Label name', examples: ['service_name'] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Label value', examples: ['my_service'] })
      .exactOptional(),
  })
  .meta({ ref: 'types.v1.LabelPair' })

export type TypesV1LabelPair = z.infer<typeof TypesV1LabelPairSchema>

export const QuerierV1TimeSeriesAnomalySchema = z
  .strictObject({
    type: QuerierV1TimeSeriesAnomalyTypeSchema.exactOptional(),
    labels: z.array(TypesV1LabelPairSchema).exactOptional(),
    timestampStart: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Milliseconds since epoch.' })
      .exactOptional(),
    timestampEnd: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Milliseconds since epoch.' })
      .exactOptional(),
    timestampPeak: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Milliseconds since epoch.' })
      .exactOptional(),
    baseline: z.number().exactOptional(),
    peakValue: z.number().exactOptional(),
    relativeChange: z.number().exactOptional(),
    score: z
      .number()
      .meta({
        description: 'Statistical anomaly score relative to pre-event baseline variability.',
      })
      .exactOptional(),
    priorityScore: z
      .number()
      .meta({
        description:
          'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'querier.v1.TimeSeriesAnomaly' })

export type QuerierV1TimeSeriesAnomaly = z.infer<typeof QuerierV1TimeSeriesAnomalySchema>

export const QueryV1AttributeTableSchema = z
  .strictObject({
    keys: z.array(z.string()).exactOptional(),
    values: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'query.v1.AttributeTable' })

export type QueryV1AttributeTable = z.infer<typeof QueryV1AttributeTableSchema>

export const QueryV1BlockExecutionSchema = z
  .strictObject({
    blockId: z.string().exactOptional(),
    startTimeNs: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    endTimeNs: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    datasetsProcessed: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    size: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    shard: z.int().exactOptional(),
    compactionLevel: z.int().exactOptional(),
  })
  .meta({ description: 'BlockExecution captures execution details for a single block.' })
  .meta({ ref: 'query.v1.BlockExecution' })

export type QueryV1BlockExecution = z.infer<typeof QueryV1BlockExecutionSchema>

export const QueryV1QueryNodeTypeSchema = z
  .enum(['UNKNOWN', 'MERGE', 'READ'])
  .meta({ ref: 'query.v1.QueryNode.Type' })

export type QueryV1QueryNodeType = z.infer<typeof QueryV1QueryNodeTypeSchema>

type QueryV1QueryNodeType2 = {
  type?: z.infer<typeof QueryV1QueryNodeTypeSchema>
  children?: QueryV1QueryNodeType2[]
  blocks?: z.infer<typeof MetastoreV1BlockMetaSchema>[]
}

export const QueryV1QueryNodeSchema: z.ZodType<QueryV1QueryNodeType2> = z
  .strictObject({
    type: QueryV1QueryNodeTypeSchema.exactOptional(),
    children: z.array(z.lazy(() => QueryV1QueryNodeSchema)).exactOptional(),
    blocks: z.array(MetastoreV1BlockMetaSchema).exactOptional(),
  })
  .meta({ ref: 'query.v1.QueryNode' })

export type QueryV1QueryNode = z.infer<typeof QueryV1QueryNodeSchema>

export const QueryV1QueryPlanSchema = z
  .strictObject({ root: QueryV1QueryNodeSchema.exactOptional() })
  .meta({
    description:
      'A query plan is represented by a directed acyclic graph (DAG),\n where each node is either a "merge" node or a "read" node.\n\n Merge nodes reference other nodes in the plan as their "children".\n Read nodes reference the blocks which contain the actual data to be processed.',
  })
  .meta({ ref: 'query.v1.QueryPlan' })

export type QueryV1QueryPlan = z.infer<typeof QueryV1QueryPlanSchema>

export const QueryV1ExecutionStatsSchema = z
  .strictObject({
    blocksRead: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    datasetsProcessed: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    blockExecutions: z.array(QueryV1BlockExecutionSchema).exactOptional(),
    bytesFetched: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'bytes_fetched is the total number of bytes requested from object storage\n during this invocation. It counts only the bytes from this single,\n successful Invoke call: retried or hedged calls that did not produce a\n response are not included, so the value is deterministic across retries.',
      })
      .exactOptional(),
    processingDurationNs: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'processing_duration_ns is the critical-path time (in nanoseconds) spent\n executing successful invocations on query-backend nodes, including local\n aggregation but excluding client-side retry backoff and unaccounted time.',
      })
      .exactOptional(),
    backoffDurationNs: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'backoff_duration_ns is the critical-path time (in nanoseconds) spent waiting\n between query-backend RPC attempts (e.g. concurrency-limiter retry backoff).',
      })
      .exactOptional(),
    unaccountedDurationNs: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'unaccounted_duration_ns is the remaining critical-path client-observed time\n not classified as processing or backoff. It includes transport, connection\n waits, and failed attempts whose backend timings were not returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ExecutionStats captures statistics for READ and MERGE node execution.' })
  .meta({ ref: 'query.v1.ExecutionStats' })

export type QueryV1ExecutionStats = z.infer<typeof QueryV1ExecutionStatsSchema>

type QueryV1ExecutionNodeType = {
  type?: z.infer<typeof QueryV1QueryNodeTypeSchema>
  executor?: string
  startTimeNs?: number | string
  endTimeNs?: number | string
  children?: QueryV1ExecutionNodeType[]
  stats?: z.infer<typeof QueryV1ExecutionStatsSchema>
  error?: string
}

export const QueryV1ExecutionNodeSchema: z.ZodType<QueryV1ExecutionNodeType> = z
  .strictObject({
    type: QueryV1QueryNodeTypeSchema.exactOptional(),
    executor: z.string().exactOptional(),
    startTimeNs: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    endTimeNs: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    children: z.array(z.lazy(() => QueryV1ExecutionNodeSchema)).exactOptional(),
    stats: QueryV1ExecutionStatsSchema.exactOptional(),
    error: z.string().exactOptional(),
  })
  .meta({ description: 'ExecutionNode captures how a query plan node was actually executed.' })
  .meta({ ref: 'query.v1.ExecutionNode' })

export type QueryV1ExecutionNode = z.infer<typeof QueryV1ExecutionNodeSchema>

export const QueryV1DiagnosticsSchema = z
  .strictObject({
    queryPlan: QueryV1QueryPlanSchema.exactOptional(),
    executionNode: QueryV1ExecutionNodeSchema.exactOptional(),
  })
  .meta({ description: 'Diagnostic messages, events, statistics, analytics, etc.' })
  .meta({ ref: 'query.v1.Diagnostics' })

export type QueryV1Diagnostics = z.infer<typeof QueryV1DiagnosticsSchema>

export const QueryV1ExemplarSchema = z
  .strictObject({
    timestamp: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Milliseconds unix timestamp' })
      .exactOptional(),
    profileId: z.string().exactOptional(),
    spanId: z.string().exactOptional(),
    value: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    attributeRefs: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.Exemplar' })

export type QueryV1Exemplar = z.infer<typeof QueryV1ExemplarSchema>

export const QueryV1HeatmapPointSchema = z
  .strictObject({
    timestamp: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Milliseconds since epoch when the profile was captured.' })
      .exactOptional(),
    profileId: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'Unique identifier for the profile (UUID), reference into AttributeTable with only value set',
      })
      .exactOptional(),
    spanId: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Span ID if this profile was split by span during ingestion' })
      .exactOptional(),
    value: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
      })
      .exactOptional(),
    attributeRefs: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .meta({ description: 'labels as references into AttributeTable' })
      .exactOptional(),
    traceId: z
      .string()
      .meta({ description: 'Trace ID associated with the span, if present.' })
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.HeatmapPoint' })

export type QueryV1HeatmapPoint = z.infer<typeof QueryV1HeatmapPointSchema>

export const TypesV1ExemplarTypeSchema = z
  .enum([
    'EXEMPLAR_TYPE_UNSPECIFIED',
    'EXEMPLAR_TYPE_NONE',
    'EXEMPLAR_TYPE_INDIVIDUAL',
    'EXEMPLAR_TYPE_SPAN',
  ])
  .meta({ ref: 'types.v1.ExemplarType' })

export type TypesV1ExemplarType = z.infer<typeof TypesV1ExemplarTypeSchema>

export const QueryV1HeatmapQuerySchema = z
  .strictObject({
    step: z.number().exactOptional(),
    groupBy: z.array(z.string()).exactOptional(),
    queryType: QuerierV1HeatmapQueryTypeSchema.exactOptional(),
    limit: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    exemplarType: TypesV1ExemplarTypeSchema.exactOptional(),
  })
  .meta({ ref: 'query.v1.HeatmapQuery' })

export type QueryV1HeatmapQuery = z.infer<typeof QueryV1HeatmapQuerySchema>

export const QueryV1HeatmapSeriesSchema = z
  .strictObject({
    attributeRefs: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .exactOptional(),
    points: z
      .array(QueryV1HeatmapPointSchema)
      .meta({ description: 'Points are timestamp, then span_id, then porfile_id ordered' })
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.HeatmapSeries' })

export type QueryV1HeatmapSeries = z.infer<typeof QueryV1HeatmapSeriesSchema>

export const QueryV1HeatmapReportSchema = z
  .strictObject({
    query: QueryV1HeatmapQuerySchema.exactOptional(),
    heatmapSeries: z.array(QueryV1HeatmapSeriesSchema).exactOptional(),
    attributeTable: QueryV1AttributeTableSchema.exactOptional(),
  })
  .meta({ ref: 'query.v1.HeatmapReport' })

export type QueryV1HeatmapReport = z.infer<typeof QueryV1HeatmapReportSchema>

export const QueryV1InvokeOptionsSchema = z
  .strictObject({
    sanitizeOnMerge: z
      .boolean()
      .meta({
        description:
          'Query workers might not have access to the tenant\n overrides, therefore all the necessary options should\n be listed in the request explicitly.',
      })
      .exactOptional(),
    collectDiagnostics: z.boolean().exactOptional(),
    finalize: z
      .boolean()
      .meta({
        description:
          'Run final report processing after this invocation completes. Set only for\n the root invocation; child invocations must clear this flag.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.InvokeOptions' })

export type QueryV1InvokeOptions = z.infer<typeof QueryV1InvokeOptionsSchema>

export const QueryV1QueryTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'query.v1.QueryType' })

export type QueryV1QueryType = z.infer<typeof QueryV1QueryTypeSchema>

export const QueryV1LabelNamesQuerySchema = z
  .strictObject({})
  .meta({ ref: 'query.v1.LabelNamesQuery' })

export type QueryV1LabelNamesQuery = z.infer<typeof QueryV1LabelNamesQuerySchema>

export const QueryV1LabelValuesQuerySchema = z
  .strictObject({ labelName: z.string().exactOptional() })
  .meta({ ref: 'query.v1.LabelValuesQuery' })

export type QueryV1LabelValuesQuery = z.infer<typeof QueryV1LabelValuesQuerySchema>

export const QueryV1SeriesLabelsQuerySchema = z
  .strictObject({ labelNames: z.array(z.string()).exactOptional() })
  .meta({ ref: 'query.v1.SeriesLabelsQuery' })

export type QueryV1SeriesLabelsQuery = z.infer<typeof QueryV1SeriesLabelsQuerySchema>

export const QueryV1TimeSeriesQuerySchema = z
  .strictObject({
    step: z.number().exactOptional(),
    groupBy: z.array(z.string()).exactOptional(),
    limit: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    exemplarType: TypesV1ExemplarTypeSchema.exactOptional(),
  })
  .meta({ ref: 'query.v1.TimeSeriesQuery' })

export type QueryV1TimeSeriesQuery = z.infer<typeof QueryV1TimeSeriesQuerySchema>

export const TypesV1LocationSchema = z
  .strictObject({ name: z.string().exactOptional() })
  .meta({ ref: 'types.v1.Location' })

export type TypesV1Location = z.infer<typeof TypesV1LocationSchema>

export const TypesV1GoPGOSchema = z
  .strictObject({
    keepLocations: z
      .int()
      .meta({ description: 'Specifies the number of leaf locations to keep.' })
      .exactOptional(),
    aggregateCallees: z
      .boolean()
      .meta({
        description:
          'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'types.v1.GoPGO' })

export type TypesV1GoPGO = z.infer<typeof TypesV1GoPGOSchema>

export const TypesV1StackTraceSelectorSchema = z
  .strictObject({
    callSite: z
      .array(TypesV1LocationSchema)
      .meta({
        description:
          'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
      })
      .exactOptional(),
    goPgo: TypesV1GoPGOSchema.meta({
      description:
        'Stack trace selector for profiles purposed for Go PGO.\n If set, call_site is ignored.',
    }).exactOptional(),
  })
  .meta({ description: 'StackTraceSelector is used for filtering stack traces by locations.' })
  .meta({ ref: 'types.v1.StackTraceSelector' })

export type TypesV1StackTraceSelector = z.infer<typeof TypesV1StackTraceSelectorSchema>

export const QueryV1TreeQuerySchema = z
  .strictObject({
    maxNodes: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    spanSelector: z.array(z.string()).exactOptional(),
    stackTraceSelector: TypesV1StackTraceSelectorSchema.nullable().exactOptional(),
    profileIdSelector: z.array(z.string()).exactOptional(),
    fullSymbols: z.boolean().exactOptional(),
    traceIdSelector: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'query.v1.TreeQuery' })

export type QueryV1TreeQuery = z.infer<typeof QueryV1TreeQuerySchema>

export const QueryV1PprofQuerySchema = z
  .strictObject({
    maxNodes: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    stackTraceSelector: TypesV1StackTraceSelectorSchema.nullable().exactOptional(),
    profileIdSelector: z.array(z.string()).exactOptional(),
    spanSelector: z.array(z.string()).exactOptional(),
    traceIdSelector: z
      .array(z.string())
      .meta({ description: 'TODO(kolesnikovae): Go PGO options.' })
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.PprofQuery' })

export type QueryV1PprofQuery = z.infer<typeof QueryV1PprofQuerySchema>

export const QueryV1ProfilePresenceQuerySchema = z
  .strictObject({ profileIdSelector: z.array(z.string()).exactOptional() })
  .meta({
    description:
      '(Experimental) ProfilePresenceQuery checks which of profile_id_selector are actually\n present in the queried data (matching the label selector and time range), without\n resolving symbols or building a merged profile.',
  })
  .meta({ ref: 'query.v1.ProfilePresenceQuery' })

export type QueryV1ProfilePresenceQuery = z.infer<typeof QueryV1ProfilePresenceQuerySchema>

export const QueryV1TimeSeriesAnalysisConfigSchema = z
  .strictObject({
    baselineWindow: z
      .int()
      .meta({ description: 'Number of preceding observed points used to calculate the baseline.' })
      .exactOptional(),
    confirmationWindow: z
      .int()
      .meta({ description: 'Number of subsequent observed points used to classify an event.' })
      .exactOptional(),
    minimumSustainedPoints: z
      .int()
      .meta({ description: 'Number of elevated points required for an event to be sustained.' })
      .exactOptional(),
    minimumRelativeChange: z
      .number()
      .meta({ description: 'Minimum absolute fractional deviation from the baseline.' })
      .exactOptional(),
    scoreThreshold: z
      .number()
      .meta({ description: 'Minimum robust score, based on median absolute deviation.' })
      .exactOptional(),
    recoveryThresholdRatio: z
      .number()
      .meta({ description: 'Fraction of minimum_relative_change used to decide recovery.' })
      .exactOptional(),
    flatnessThreshold: z
      .number()
      .meta({ description: 'Maximum normalized range for a series to be considered flat.' })
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.TimeSeriesAnalysisConfig' })

export type QueryV1TimeSeriesAnalysisConfig = z.infer<typeof QueryV1TimeSeriesAnalysisConfigSchema>

export const QueryV1TimeSeriesAnalysisQuerySchema = z
  .strictObject({
    step: z.number().exactOptional(),
    groupBy: z.array(z.string()).exactOptional(),
    limit: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    config: QueryV1TimeSeriesAnalysisConfigSchema.exactOptional(),
  })
  .meta({ ref: 'query.v1.TimeSeriesAnalysisQuery' })

export type QueryV1TimeSeriesAnalysisQuery = z.infer<typeof QueryV1TimeSeriesAnalysisQuerySchema>

export const QueryV1QuerySchema = z
  .strictObject({
    queryType: QueryV1QueryTypeSchema.exactOptional(),
    labelNames: QueryV1LabelNamesQuerySchema.meta({
      description:
        'Exactly one of the following fields should be set,\n depending on the query type.',
    }).exactOptional(),
    labelValues: QueryV1LabelValuesQuerySchema.exactOptional(),
    seriesLabels: QueryV1SeriesLabelsQuerySchema.exactOptional(),
    timeSeries: QueryV1TimeSeriesQuerySchema.exactOptional(),
    tree: QueryV1TreeQuerySchema.exactOptional(),
    pprof: QueryV1PprofQuerySchema.exactOptional(),
    heatmap: QueryV1HeatmapQuerySchema.exactOptional(),
    timeSeriesCompact: QueryV1TimeSeriesQuerySchema.exactOptional(),
    profilePresence: QueryV1ProfilePresenceQuerySchema.exactOptional(),
    timeSeriesAnalysis: QueryV1TimeSeriesAnalysisQuerySchema.meta({
      description: 'function_details\n call_graph\n top_table\n ...',
    }).exactOptional(),
  })
  .meta({ ref: 'query.v1.Query' })

export type QueryV1Query = z.infer<typeof QueryV1QuerySchema>

export const QueryV1InvokeRequestSchema = z
  .strictObject({
    tenant: z.array(z.string()).exactOptional(),
    startTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    endTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    labelSelector: z.string().exactOptional(),
    query: z.array(QueryV1QuerySchema).exactOptional(),
    queryPlan: QueryV1QueryPlanSchema.exactOptional(),
    options: QueryV1InvokeOptionsSchema.exactOptional(),
  })
  .meta({ ref: 'query.v1.InvokeRequest' })

export type QueryV1InvokeRequest = z.infer<typeof QueryV1InvokeRequestSchema>

export const QueryV1ReportTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'query.v1.ReportType' })

export type QueryV1ReportType = z.infer<typeof QueryV1ReportTypeSchema>

export const QueryV1LabelNamesReportSchema = z
  .strictObject({
    query: QueryV1LabelNamesQuerySchema.exactOptional(),
    labelNames: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'query.v1.LabelNamesReport' })

export type QueryV1LabelNamesReport = z.infer<typeof QueryV1LabelNamesReportSchema>

export const QueryV1LabelValuesReportSchema = z
  .strictObject({
    query: QueryV1LabelValuesQuerySchema.exactOptional(),
    labelValues: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'query.v1.LabelValuesReport' })

export type QueryV1LabelValuesReport = z.infer<typeof QueryV1LabelValuesReportSchema>

export const TypesV1LabelsSchema = z
  .strictObject({
    labels: z
      .array(TypesV1LabelPairSchema)
      .meta({
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      })
      .exactOptional(),
  })
  .meta({ ref: 'types.v1.Labels' })

export type TypesV1Labels = z.infer<typeof TypesV1LabelsSchema>

export const QueryV1SeriesLabelsReportSchema = z
  .strictObject({
    query: QueryV1SeriesLabelsQuerySchema.exactOptional(),
    seriesLabels: z.array(TypesV1LabelsSchema).exactOptional(),
  })
  .meta({ ref: 'query.v1.SeriesLabelsReport' })

export type QueryV1SeriesLabelsReport = z.infer<typeof QueryV1SeriesLabelsReportSchema>

export const TypesV1ProfileAnnotationSchema = z
  .strictObject({
    key: z.string().meta({ description: 'Annotation key [hidden]' }).exactOptional(),
    value: z.string().meta({ description: 'Annotation value [hidden]' }).exactOptional(),
  })
  .meta({
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  })
  .meta({ ref: 'types.v1.ProfileAnnotation' })

export type TypesV1ProfileAnnotation = z.infer<typeof TypesV1ProfileAnnotationSchema>

export const TypesV1ExemplarSchema = z
  .strictObject({
    timestamp: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description: 'Milliseconds since epoch when the profile was captured.',
        examples: ['1730000023000'],
      })
      .exactOptional(),
    profileId: z
      .string()
      .meta({
        description: 'Unique identifier for the profile (UUID).',
        examples: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
      })
      .exactOptional(),
    spanId: z
      .string()
      .meta({
        description: 'Span ID if this profile was split by span during ingestion.',
        examples: ['00f067aa0ba902b7'],
      })
      .exactOptional(),
    value: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        examples: ['2450000000'],
      })
      .exactOptional(),
    labels: z
      .array(TypesV1LabelPairSchema)
      .meta({
        description:
          'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
      })
      .exactOptional(),
    traceId: z
      .string()
      .meta({
        description:
          'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
        examples: ['4bf92f3577b34da6a3ce929d0e0e4736'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  })
  .meta({ ref: 'types.v1.Exemplar' })

export type TypesV1Exemplar = z.infer<typeof TypesV1ExemplarSchema>

export const TypesV1PointSchema = z
  .strictObject({
    value: z.number().exactOptional(),
    timestamp: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Milliseconds unix timestamp' })
      .exactOptional(),
    annotations: z.array(TypesV1ProfileAnnotationSchema).exactOptional(),
    exemplars: z
      .array(TypesV1ExemplarSchema)
      .meta({
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      })
      .exactOptional(),
  })
  .meta({ ref: 'types.v1.Point' })

export type TypesV1Point = z.infer<typeof TypesV1PointSchema>

export const TypesV1SeriesSchema = z
  .strictObject({
    labels: z.array(TypesV1LabelPairSchema).exactOptional(),
    points: z.array(TypesV1PointSchema).exactOptional(),
  })
  .meta({ ref: 'types.v1.Series' })

export type TypesV1Series = z.infer<typeof TypesV1SeriesSchema>

export const QueryV1TimeSeriesReportSchema = z
  .strictObject({
    query: QueryV1TimeSeriesQuerySchema.exactOptional(),
    timeSeries: z.array(TypesV1SeriesSchema).exactOptional(),
  })
  .meta({ ref: 'query.v1.TimeSeriesReport' })

export type QueryV1TimeSeriesReport = z.infer<typeof QueryV1TimeSeriesReportSchema>

export const QueryV1TreeSymbolsSchema = z
  .strictObject({
    mappings: z.array(GoogleV1MappingSchema).exactOptional(),
    locations: z.array(GoogleV1LocationSchema).exactOptional(),
    functions: z.array(GoogleV1FunctionSchema).exactOptional(),
    strings: z.array(z.string()).exactOptional(),
    mappingHashes: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .exactOptional(),
    locationHashes: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .exactOptional(),
    functionHashes: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .exactOptional(),
    stringHashes: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.TreeSymbols' })

export type QueryV1TreeSymbols = z.infer<typeof QueryV1TreeSymbolsSchema>

export const QueryV1TreeReportSchema = z
  .strictObject({
    query: QueryV1TreeQuerySchema.exactOptional(),
    tree: z.string().exactOptional(),
    symbols: QueryV1TreeSymbolsSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'query.v1.TreeReport' })

export type QueryV1TreeReport = z.infer<typeof QueryV1TreeReportSchema>

export const QueryV1PprofReportSchema = z
  .strictObject({
    query: QueryV1PprofQuerySchema.exactOptional(),
    pprof: z.string().exactOptional(),
  })
  .meta({ ref: 'query.v1.PprofReport' })

export type QueryV1PprofReport = z.infer<typeof QueryV1PprofReportSchema>

export const QueryV1PointSchema = z
  .strictObject({
    value: z.number().exactOptional(),
    timestamp: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Milliseconds unix timestamp' })
      .exactOptional(),
    annotationRefs: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .meta({ description: 'Annotations as references into AttributeTable' })
      .exactOptional(),
    exemplars: z
      .array(QueryV1ExemplarSchema)
      .meta({
        description:
          'Exemplars are samples of individual profiles that contributed to this aggregated point',
      })
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.Point' })

export type QueryV1Point = z.infer<typeof QueryV1PointSchema>

export const QueryV1SeriesSchema = z
  .strictObject({
    attributeRefs: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .meta({
        description:
          'References to label key-value pairs in the AttributeTable that identify this series.',
      })
      .exactOptional(),
    points: z
      .array(QueryV1PointSchema)
      .meta({
        description:
          'Time series data points. Each point may contain exemplars with their own attribute_refs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Series represents a time series with optimized label storage using attribute references.',
  })
  .meta({ ref: 'query.v1.Series' })

export type QueryV1Series = z.infer<typeof QueryV1SeriesSchema>

export const QueryV1TimeSeriesCompactReportSchema = z
  .strictObject({
    query: QueryV1TimeSeriesQuerySchema.exactOptional(),
    timeSeries: z.array(QueryV1SeriesSchema).exactOptional(),
    attributeTable: QueryV1AttributeTableSchema.exactOptional(),
  })
  .meta({ ref: 'query.v1.TimeSeriesCompactReport' })

export type QueryV1TimeSeriesCompactReport = z.infer<typeof QueryV1TimeSeriesCompactReportSchema>

export const QueryV1ProfilePresenceEntrySchema = z
  .strictObject({
    profileId: z.string().exactOptional(),
    labels: z
      .array(TypesV1LabelPairSchema)
      .meta({
        description:
          "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
      })
      .exactOptional(),
    timestamp: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: "Milliseconds since epoch: the profile's own timestamp." })
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.ProfilePresenceEntry' })

export type QueryV1ProfilePresenceEntry = z.infer<typeof QueryV1ProfilePresenceEntrySchema>

export const QueryV1ProfilePresenceReportSchema = z
  .strictObject({
    query: QueryV1ProfilePresenceQuerySchema.exactOptional(),
    profiles: z
      .array(QueryV1ProfilePresenceEntrySchema)
      .meta({
        description:
          'The subset of query.profile_id_selector found present, one entry per profile.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'query.v1.ProfilePresenceReport' })

export type QueryV1ProfilePresenceReport = z.infer<typeof QueryV1ProfilePresenceReportSchema>

export const QueryV1TimeSeriesAnalysisReportSchema = z
  .strictObject({
    query: QueryV1TimeSeriesAnalysisQuerySchema.exactOptional(),
    timeSeries: z
      .array(TypesV1SeriesSchema)
      .meta({
        description:
          'Intermediate series retained so parent query-plan nodes can merge and\n analyze the complete series.',
      })
      .exactOptional(),
    events: z.array(QuerierV1TimeSeriesAnomalySchema).exactOptional(),
  })
  .meta({ ref: 'query.v1.TimeSeriesAnalysisReport' })

export type QueryV1TimeSeriesAnalysisReport = z.infer<typeof QueryV1TimeSeriesAnalysisReportSchema>

export const QueryV1ReportSchema = z
  .strictObject({
    reportType: QueryV1ReportTypeSchema.exactOptional(),
    labelNames: QueryV1LabelNamesReportSchema.meta({
      description:
        'Exactly one of the following fields should be set,\n depending on the report type.',
    }).exactOptional(),
    labelValues: QueryV1LabelValuesReportSchema.exactOptional(),
    seriesLabels: QueryV1SeriesLabelsReportSchema.exactOptional(),
    timeSeries: QueryV1TimeSeriesReportSchema.exactOptional(),
    tree: QueryV1TreeReportSchema.exactOptional(),
    pprof: QueryV1PprofReportSchema.exactOptional(),
    heatmap: QueryV1HeatmapReportSchema.exactOptional(),
    timeSeriesCompact: QueryV1TimeSeriesCompactReportSchema.exactOptional(),
    profilePresence: QueryV1ProfilePresenceReportSchema.exactOptional(),
    timeSeriesAnalysis: QueryV1TimeSeriesAnalysisReportSchema.exactOptional(),
  })
  .meta({ ref: 'query.v1.Report' })

export type QueryV1Report = z.infer<typeof QueryV1ReportSchema>

export const QueryV1InvokeResponseSchema = z
  .strictObject({
    reports: z.array(QueryV1ReportSchema).exactOptional(),
    diagnostics: QueryV1DiagnosticsSchema.exactOptional(),
  })
  .meta({ ref: 'query.v1.InvokeResponse' })

export type QueryV1InvokeResponse = z.infer<typeof QueryV1InvokeResponseSchema>

export const QueryV1QueryRequestSchema = z
  .strictObject({
    startTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    endTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    labelSelector: z.string().exactOptional(),
    query: z.array(QueryV1QuerySchema).exactOptional(),
  })
  .meta({ ref: 'query.v1.QueryRequest' })

export type QueryV1QueryRequest = z.infer<typeof QueryV1QueryRequestSchema>

export const QueryV1QueryResponseSchema = z
  .strictObject({ reports: z.array(QueryV1ReportSchema).exactOptional() })
  .meta({ ref: 'query.v1.QueryResponse' })

export type QueryV1QueryResponse = z.infer<typeof QueryV1QueryResponseSchema>
