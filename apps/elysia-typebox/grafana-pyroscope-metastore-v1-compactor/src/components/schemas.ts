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

export const MetastoreV1BlockDeletionSummarySchema = t.Object(
  {
    blockId: t.Optional(t.String({ title: 'block_id' })),
    tenant: t.Optional(t.String({ title: 'tenant' })),
    shard: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'shard' })),
    compactionLevel: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'compaction_level' }),
    ),
    blockMinTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'block_min_time',
          description: 'Full block bounds in Unix nanoseconds.',
        }),
        t.String({
          title: 'block_min_time',
          description: 'Full block bounds in Unix nanoseconds.',
        }),
      ]),
    ),
    blockMaxTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'block_max_time' }),
        t.String({ title: 'block_max_time' }),
      ]),
    ),
    matchedMinTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'matched_min_time',
          description:
            'Matched dataset bounds in Unix nanoseconds, potentially outside the request.',
        }),
        t.String({
          title: 'matched_min_time',
          description:
            'Matched dataset bounds in Unix nanoseconds, potentially outside the request.',
        }),
      ]),
    ),
    matchedMaxTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'matched_max_time' }),
        t.String({ title: 'matched_max_time' }),
      ]),
    ),
    fullBlockPlanned: t.Optional(
      t.Boolean({
        title: 'full_block_planned',
        description: 'True when all service datasets match and the whole block will be removed.',
      }),
    ),
    matchedDatasetsCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'matched_datasets_count' }),
    ),
    remainingDatasetsCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'remaining_datasets_count' }),
    ),
    matchedServices: t.Optional(t.Array(t.String(), { title: 'matched_services' })),
    matchedBytes: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'matched_bytes',
          description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.',
        }),
        t.String({
          title: 'matched_bytes',
          description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'BlockDeletionSummary' },
)

export const MetastoreV1BlockListSchema = t.Object(
  {
    tenant: t.Optional(t.String({ title: 'tenant' })),
    shard: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'shard' })),
    blocks: t.Optional(t.Array(t.String(), { title: 'blocks' })),
  },
  { additionalProperties: false, title: 'BlockList' },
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

export const MetastoreV1BlockTombstonesSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name' })),
    shard: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'shard' })),
    tenant: t.Optional(t.String({ title: 'tenant' })),
    compactionLevel: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'compaction_level' }),
    ),
    blocks: t.Optional(t.Array(t.String(), { title: 'blocks' })),
  },
  { additionalProperties: false, title: 'BlockTombstones' },
)

export const MetastoreV1CompactedBlocksSchema = t.Object(
  {
    sourceBlocks: t.Optional(MetastoreV1BlockListSchema),
    newBlocks: t.Optional(t.Array(MetastoreV1BlockMetaSchema, { title: 'new_blocks' })),
  },
  { additionalProperties: false, title: 'CompactedBlocks' },
)

export const MetastoreV1ShardTombstoneSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name' })),
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'timestamp',
          description: 'Lower time boundary. Unix epoch in nanoseconds.',
        }),
        t.String({
          title: 'timestamp',
          description: 'Lower time boundary. Unix epoch in nanoseconds.',
        }),
      ]),
    ),
    duration: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'duration' }),
        t.String({ title: 'duration' }),
      ]),
    ),
    shard: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'shard' })),
    tenant: t.Optional(t.String({ title: 'tenant' })),
  },
  { additionalProperties: false, title: 'ShardTombstone' },
)

export const MetastoreV1TombstonesSchema = t.Object(
  {
    blocks: t.Optional(MetastoreV1BlockTombstonesSchema),
    shard: t.Optional(MetastoreV1ShardTombstoneSchema),
  },
  {
    additionalProperties: false,
    title: 'Tombstones',
    description: 'Tombstones represent objects removed from the index but still stored.',
  },
)

export const MetastoreV1DeleteFilterSchema = t.Object(
  { serviceNameRegex: t.Optional(t.String({ title: 'service_name_regex' })) },
  {
    additionalProperties: false,
    title: 'DeleteFilter',
    description:
      'Go/RE2 regular expression, matched against the entire dataset service_name.\n An empty regex matches only an empty service name, not all services.\n Use ".*" to match all services. Datasets without a service name are skipped.',
  },
)

export const MetastoreV1CompactionJobSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name' })),
    shard: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'shard' })),
    tenant: t.Optional(t.String({ title: 'tenant' })),
    compactionLevel: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'compaction_level' }),
    ),
    sourceBlocks: t.Optional(t.Array(t.String(), { title: 'source_blocks' })),
    tombstones: t.Optional(t.Array(MetastoreV1TombstonesSchema, { title: 'tombstones' })),
    deleteFilter: t.Optional(MetastoreV1DeleteFilterSchema),
  },
  { additionalProperties: false, title: 'CompactionJob' },
)

export const MetastoreV1CompactionJobAssignmentSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name' })),
    token: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'token' }),
        t.String({ title: 'token' }),
      ]),
    ),
    leaseExpiresAt: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'lease_expires_at' }),
        t.String({ title: 'lease_expires_at' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'CompactionJobAssignment' },
)

export const MetastoreV1CompactionJobStatusSchema = t.UnionEnum(
  ['COMPACTION_STATUS_UNSPECIFIED', 'COMPACTION_STATUS_IN_PROGRESS', 'COMPACTION_STATUS_SUCCESS'],
  { title: 'CompactionJobStatus', default: undefined },
)

export const MetastoreV1CompactionJobInfoSchema = t.Object(
  {
    job: t.Optional(MetastoreV1CompactionJobSchema),
    status: t.Optional(MetastoreV1CompactionJobStatusSchema),
    addedAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'added_at',
          description: 'Unix nanoseconds.',
        }),
        t.String({ title: 'added_at', description: 'Unix nanoseconds.' }),
      ]),
    ),
    leaseExpiresAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'lease_expires_at',
          description: 'Unix nanoseconds; zero when not leased.',
        }),
        t.String({
          title: 'lease_expires_at',
          description: 'Unix nanoseconds; zero when not leased.',
        }),
      ]),
    ),
    failures: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'failures' })),
  },
  { additionalProperties: false, title: 'CompactionJobInfo' },
)

export const MetastoreV1CompactionJobStatusUpdateSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name' })),
    token: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'token' }),
        t.String({ title: 'token' }),
      ]),
    ),
    status: t.Optional(MetastoreV1CompactionJobStatusSchema),
    compactedBlocks: t.Optional(MetastoreV1CompactedBlocksSchema),
  },
  { additionalProperties: false, title: 'CompactionJobStatusUpdate' },
)

export const MetastoreV1DeleteDatasetsRequestSchema = t.Object(
  {
    tenant: t.Optional(
      t.String({
        title: 'tenant',
        description: 'Required, non-blank tenant. Cross-tenant deletion is not supported.',
      }),
    ),
    minTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'min_time',
          description:
            'Inclusive Unix nanosecond time window. Entire matching datasets in\n overlapping blocks are removed, including data outside this window.\n min_time must not exceed max_time; zero is the Unix epoch.',
        }),
        t.String({
          title: 'min_time',
          description:
            'Inclusive Unix nanosecond time window. Entire matching datasets in\n overlapping blocks are removed, including data outside this window.\n min_time must not exceed max_time; zero is the Unix epoch.',
        }),
      ]),
    ),
    maxTime: t.Optional(
      t.Union([
        t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'max_time' }),
        t.String({ title: 'max_time' }),
      ]),
    ),
    filter: t.Optional(MetastoreV1DeleteFilterSchema),
    dryRun: t.Optional(
      t.Boolean({
        title: 'dry_run',
        description: 'Report planned work without scheduling jobs or changing state.',
      }),
    ),
    minCompactionLevel: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'min_compaction_level',
        description:
          'Minimum compaction level of blocks to consider (0 by default).\n Note that L0 multi-tenant segments are never eligible.',
      }),
    ),
  },
  { additionalProperties: false, title: 'DeleteDatasetsRequest' },
)

export const MetastoreV1DeleteDatasetsResponseSchema = t.Object(
  {
    dryRun: t.Optional(t.Boolean({ title: 'dry_run' })),
    matchedBlocksCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'matched_blocks_count' }),
    ),
    plannedFullBlockDeletionsCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'planned_full_block_deletions_count' }),
    ),
    plannedBlockRewritesCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'planned_block_rewrites_count' }),
    ),
    matchedDatasetsCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'matched_datasets_count' }),
    ),
    matchedBytes: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'matched_bytes',
          description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.',
        }),
        t.String({
          title: 'matched_bytes',
          description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.',
        }),
      ]),
    ),
    effectiveMatchedMinTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'effective_matched_min_time',
          description:
            'Overall matched dataset bounds in Unix nanoseconds; both zero if no matches.',
        }),
        t.String({
          title: 'effective_matched_min_time',
          description:
            'Overall matched dataset bounds in Unix nanoseconds; both zero if no matches.',
        }),
      ]),
    ),
    effectiveMatchedMaxTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'effective_matched_max_time',
        }),
        t.String({ title: 'effective_matched_max_time' }),
      ]),
    ),
    blocks: t.Optional(t.Array(MetastoreV1BlockDeletionSummarySchema, { title: 'blocks' })),
    scheduledJobNames: t.Optional(
      t.Array(t.String(), {
        title: 'scheduled_job_names',
        description: 'Non-dry-run jobs are asynchronous; this is not a completion acknowledgement.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'DeleteDatasetsResponse',
    description:
      'Impact plan, not a completion acknowledgement. Counts describe selected work\n for both dry runs and scheduled deletions. Only single-tenant compacted blocks\n are eligible; L0/multi-tenant blocks and already tombstoned blocks are skipped.',
  },
)

export const MetastoreV1ListCompactionJobsRequestSchema = t.Object(
  { tenant: t.Optional(t.String({ title: 'tenant', description: 'Empty selects all tenants.' })) },
  { additionalProperties: false, title: 'ListCompactionJobsRequest' },
)

export const MetastoreV1ListCompactionJobsResponseSchema = t.Object(
  { jobs: t.Optional(t.Array(MetastoreV1CompactionJobInfoSchema, { title: 'jobs' })) },
  { additionalProperties: false, title: 'ListCompactionJobsResponse' },
)

export const MetastoreV1PollCompactionJobsRequestSchema = t.Object(
  {
    statusUpdates: t.Optional(
      t.Array(MetastoreV1CompactionJobStatusUpdateSchema, { title: 'status_updates' }),
    ),
    jobCapacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'job_capacity',
        description: 'How many new jobs a worker can be assigned to.',
      }),
    ),
  },
  { additionalProperties: false, title: 'PollCompactionJobsRequest' },
)

export const MetastoreV1PollCompactionJobsResponseSchema = t.Object(
  {
    compactionJobs: t.Optional(
      t.Array(MetastoreV1CompactionJobSchema, { title: 'compaction_jobs' }),
    ),
    assignments: t.Optional(
      t.Array(MetastoreV1CompactionJobAssignmentSchema, { title: 'assignments' }),
    ),
  },
  { additionalProperties: false, title: 'PollCompactionJobsResponse' },
)
