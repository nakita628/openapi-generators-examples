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

export const MetastoreV1BlockDeletionSummarySchema = Type.Object(
  {
    blockId: Type.Optional(Type.String()),
    tenant: Type.Optional(Type.String()),
    shard: Type.Optional(Type.Integer()),
    compactionLevel: Type.Optional(Type.Integer()),
    blockMinTime: Type.Optional(
      Type.String({ description: 'Full block bounds in Unix nanoseconds.' }),
    ),
    blockMaxTime: Type.Optional(Type.String()),
    matchedMinTime: Type.Optional(
      Type.String({
        description: 'Matched dataset bounds in Unix nanoseconds, potentially outside the request.',
      }),
    ),
    matchedMaxTime: Type.Optional(Type.String()),
    fullBlockPlanned: Type.Optional(
      Type.Boolean({
        description: 'True when all service datasets match and the whole block will be removed.',
      }),
    ),
    matchedDatasetsCount: Type.Optional(Type.Integer()),
    remainingDatasetsCount: Type.Optional(Type.Integer()),
    matchedServices: Type.Optional(Type.Array(Type.String())),
    matchedBytes: Type.Optional(
      Type.String({
        description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.',
      }),
    ),
  },
  { ref: 'metastore.v1.BlockDeletionSummary', additionalProperties: false },
)

export type MetastoreV1BlockDeletionSummary = Static<typeof MetastoreV1BlockDeletionSummarySchema>

export const MetastoreV1BlockListSchema = Type.Object(
  {
    tenant: Type.Optional(Type.String()),
    shard: Type.Optional(Type.Integer()),
    blocks: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'metastore.v1.BlockList', additionalProperties: false },
)

export type MetastoreV1BlockList = Static<typeof MetastoreV1BlockListSchema>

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

export const MetastoreV1BlockTombstonesSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    shard: Type.Optional(Type.Integer()),
    tenant: Type.Optional(Type.String()),
    compactionLevel: Type.Optional(Type.Integer()),
    blocks: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'metastore.v1.BlockTombstones', additionalProperties: false },
)

export type MetastoreV1BlockTombstones = Static<typeof MetastoreV1BlockTombstonesSchema>

export const MetastoreV1CompactedBlocksSchema = Type.Object(
  {
    sourceBlocks: Type.Optional(MetastoreV1BlockListSchema),
    newBlocks: Type.Optional(Type.Array(MetastoreV1BlockMetaSchema)),
  },
  { ref: 'metastore.v1.CompactedBlocks', additionalProperties: false },
)

export type MetastoreV1CompactedBlocks = Static<typeof MetastoreV1CompactedBlocksSchema>

export const MetastoreV1ShardTombstoneSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    timestamp: Type.Optional(
      Type.String({ description: 'Lower time boundary. Unix epoch in nanoseconds.' }),
    ),
    duration: Type.Optional(Type.String()),
    shard: Type.Optional(Type.Integer()),
    tenant: Type.Optional(Type.String()),
  },
  { ref: 'metastore.v1.ShardTombstone', additionalProperties: false },
)

export type MetastoreV1ShardTombstone = Static<typeof MetastoreV1ShardTombstoneSchema>

export const MetastoreV1TombstonesSchema = Type.Object(
  {
    blocks: Type.Optional(MetastoreV1BlockTombstonesSchema),
    shard: Type.Optional(MetastoreV1ShardTombstoneSchema),
  },
  {
    ref: 'metastore.v1.Tombstones',
    additionalProperties: false,
    description: 'Tombstones represent objects removed from the index but still stored.',
  },
)

export type MetastoreV1Tombstones = Static<typeof MetastoreV1TombstonesSchema>

export const MetastoreV1DeleteFilterSchema = Type.Object(
  { serviceNameRegex: Type.Optional(Type.String()) },
  {
    ref: 'metastore.v1.DeleteFilter',
    additionalProperties: false,
    description:
      'Go/RE2 regular expression, matched against the entire dataset service_name.\n An empty regex matches only an empty service name, not all services.\n Use ".*" to match all services. Datasets without a service name are skipped.',
  },
)

export type MetastoreV1DeleteFilter = Static<typeof MetastoreV1DeleteFilterSchema>

export const MetastoreV1CompactionJobSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    shard: Type.Optional(Type.Integer()),
    tenant: Type.Optional(Type.String()),
    compactionLevel: Type.Optional(Type.Integer()),
    sourceBlocks: Type.Optional(Type.Array(Type.String())),
    tombstones: Type.Optional(Type.Array(MetastoreV1TombstonesSchema)),
    deleteFilter: Type.Optional(MetastoreV1DeleteFilterSchema),
  },
  { ref: 'metastore.v1.CompactionJob', additionalProperties: false },
)

export type MetastoreV1CompactionJob = Static<typeof MetastoreV1CompactionJobSchema>

export const MetastoreV1CompactionJobAssignmentSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    leaseExpiresAt: Type.Optional(Type.String()),
  },
  { ref: 'metastore.v1.CompactionJobAssignment', additionalProperties: false },
)

export type MetastoreV1CompactionJobAssignment = Static<
  typeof MetastoreV1CompactionJobAssignmentSchema
>

export const MetastoreV1CompactionJobStatusSchema = Type.Union(
  [
    Type.Literal('COMPACTION_STATUS_UNSPECIFIED'),
    Type.Literal('COMPACTION_STATUS_IN_PROGRESS'),
    Type.Literal('COMPACTION_STATUS_SUCCESS'),
  ],
  { ref: 'metastore.v1.CompactionJobStatus' },
)

export type MetastoreV1CompactionJobStatus = Static<typeof MetastoreV1CompactionJobStatusSchema>

export const MetastoreV1CompactionJobInfoSchema = Type.Object(
  {
    job: Type.Optional(MetastoreV1CompactionJobSchema),
    status: Type.Optional(MetastoreV1CompactionJobStatusSchema),
    addedAt: Type.Optional(Type.String({ description: 'Unix nanoseconds.' })),
    leaseExpiresAt: Type.Optional(
      Type.String({ description: 'Unix nanoseconds; zero when not leased.' }),
    ),
    failures: Type.Optional(Type.Integer()),
  },
  { ref: 'metastore.v1.CompactionJobInfo', additionalProperties: false },
)

export type MetastoreV1CompactionJobInfo = Static<typeof MetastoreV1CompactionJobInfoSchema>

export const MetastoreV1CompactionJobStatusUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    status: Type.Optional(MetastoreV1CompactionJobStatusSchema),
    compactedBlocks: Type.Optional(MetastoreV1CompactedBlocksSchema),
  },
  { ref: 'metastore.v1.CompactionJobStatusUpdate', additionalProperties: false },
)

export type MetastoreV1CompactionJobStatusUpdate = Static<
  typeof MetastoreV1CompactionJobStatusUpdateSchema
>

export const MetastoreV1DeleteDatasetsRequestSchema = Type.Object(
  {
    tenant: Type.Optional(
      Type.String({
        description: 'Required, non-blank tenant. Cross-tenant deletion is not supported.',
      }),
    ),
    minTime: Type.Optional(
      Type.String({
        description:
          'Inclusive Unix nanosecond time window. Entire matching datasets in\n overlapping blocks are removed, including data outside this window.\n min_time must not exceed max_time; zero is the Unix epoch.',
      }),
    ),
    maxTime: Type.Optional(Type.String()),
    filter: Type.Optional(MetastoreV1DeleteFilterSchema),
    dryRun: Type.Optional(
      Type.Boolean({
        description: 'Report planned work without scheduling jobs or changing state.',
      }),
    ),
    minCompactionLevel: Type.Optional(
      Type.Integer({
        description:
          'Minimum compaction level of blocks to consider (0 by default).\n Note that L0 multi-tenant segments are never eligible.',
      }),
    ),
  },
  { ref: 'metastore.v1.DeleteDatasetsRequest', additionalProperties: false },
)

export type MetastoreV1DeleteDatasetsRequest = Static<typeof MetastoreV1DeleteDatasetsRequestSchema>

export const MetastoreV1DeleteDatasetsResponseSchema = Type.Object(
  {
    dryRun: Type.Optional(Type.Boolean()),
    matchedBlocksCount: Type.Optional(Type.Integer()),
    plannedFullBlockDeletionsCount: Type.Optional(Type.Integer()),
    plannedBlockRewritesCount: Type.Optional(Type.Integer()),
    matchedDatasetsCount: Type.Optional(Type.Integer()),
    matchedBytes: Type.Optional(
      Type.String({
        description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.',
      }),
    ),
    effectiveMatchedMinTime: Type.Optional(
      Type.String({
        description: 'Overall matched dataset bounds in Unix nanoseconds; both zero if no matches.',
      }),
    ),
    effectiveMatchedMaxTime: Type.Optional(Type.String()),
    blocks: Type.Optional(Type.Array(MetastoreV1BlockDeletionSummarySchema)),
    scheduledJobNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Non-dry-run jobs are asynchronous; this is not a completion acknowledgement.',
      }),
    ),
  },
  {
    ref: 'metastore.v1.DeleteDatasetsResponse',
    additionalProperties: false,
    description:
      'Impact plan, not a completion acknowledgement. Counts describe selected work\n for both dry runs and scheduled deletions. Only single-tenant compacted blocks\n are eligible; L0/multi-tenant blocks and already tombstoned blocks are skipped.',
  },
)

export type MetastoreV1DeleteDatasetsResponse = Static<
  typeof MetastoreV1DeleteDatasetsResponseSchema
>

export const MetastoreV1ListCompactionJobsRequestSchema = Type.Object(
  { tenant: Type.Optional(Type.String({ description: 'Empty selects all tenants.' })) },
  { ref: 'metastore.v1.ListCompactionJobsRequest', additionalProperties: false },
)

export type MetastoreV1ListCompactionJobsRequest = Static<
  typeof MetastoreV1ListCompactionJobsRequestSchema
>

export const MetastoreV1ListCompactionJobsResponseSchema = Type.Object(
  { jobs: Type.Optional(Type.Array(MetastoreV1CompactionJobInfoSchema)) },
  { ref: 'metastore.v1.ListCompactionJobsResponse', additionalProperties: false },
)

export type MetastoreV1ListCompactionJobsResponse = Static<
  typeof MetastoreV1ListCompactionJobsResponseSchema
>

export const MetastoreV1PollCompactionJobsRequestSchema = Type.Object(
  {
    statusUpdates: Type.Optional(Type.Array(MetastoreV1CompactionJobStatusUpdateSchema)),
    jobCapacity: Type.Optional(
      Type.Integer({ description: 'How many new jobs a worker can be assigned to.' }),
    ),
  },
  { ref: 'metastore.v1.PollCompactionJobsRequest', additionalProperties: false },
)

export type MetastoreV1PollCompactionJobsRequest = Static<
  typeof MetastoreV1PollCompactionJobsRequestSchema
>

export const MetastoreV1PollCompactionJobsResponseSchema = Type.Object(
  {
    compactionJobs: Type.Optional(Type.Array(MetastoreV1CompactionJobSchema)),
    assignments: Type.Optional(Type.Array(MetastoreV1CompactionJobAssignmentSchema)),
  },
  { ref: 'metastore.v1.PollCompactionJobsResponse', additionalProperties: false },
)

export type MetastoreV1PollCompactionJobsResponse = Static<
  typeof MetastoreV1PollCompactionJobsResponseSchema
>
