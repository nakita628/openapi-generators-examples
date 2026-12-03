import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectProtocolVersionSchema = type('1').describe(
  'Define the version of the Connect protocol',
)

export type ConnectProtocolVersion = typeof ConnectProtocolVersionSchema.infer

export const ConnectTimeoutHeaderSchema = type('number').describe('Define the timeout, in ms')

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
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
)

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
}).describe(
  'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
)

export type ConnectError = typeof ConnectErrorSchema.infer

export const MetastoreV1BlockDeletionSummarySchema = type({
  'blockId?': 'string',
  'tenant?': 'string',
  'shard?': 'number.integer',
  'compactionLevel?': 'number.integer',
  'blockMinTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Full block bounds in Unix nanoseconds.'),
  'blockMaxTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'matchedMinTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Matched dataset bounds in Unix nanoseconds, potentially outside the request.'),
  'matchedMaxTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'fullBlockPlanned?': type('boolean').describe(
    'True when all service datasets match and the whole block will be removed.',
  ),
  'matchedDatasetsCount?': 'number.integer',
  'remainingDatasetsCount?': 'number.integer',
  'matchedServices?': 'string[]',
  'matchedBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Sum of matched dataset sizes, not reclaimed object-storage bytes.'),
  '+': 'reject',
})

export type MetastoreV1BlockDeletionSummary = typeof MetastoreV1BlockDeletionSummarySchema.infer

export const MetastoreV1BlockListSchema = type({
  'tenant?': 'string',
  'shard?': 'number.integer',
  'blocks?': 'string[]',
  '+': 'reject',
})

export type MetastoreV1BlockList = typeof MetastoreV1BlockListSchema.infer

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
})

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
}).describe(
  "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
)

export type MetastoreV1BlockMeta = typeof MetastoreV1BlockMetaSchema.infer

export const MetastoreV1BlockTombstonesSchema = type({
  'name?': 'string',
  'shard?': 'number.integer',
  'tenant?': 'string',
  'compactionLevel?': 'number.integer',
  'blocks?': 'string[]',
  '+': 'reject',
})

export type MetastoreV1BlockTombstones = typeof MetastoreV1BlockTombstonesSchema.infer

export const MetastoreV1CompactedBlocksSchema = type({
  'sourceBlocks?': MetastoreV1BlockListSchema,
  'newBlocks?': type(MetastoreV1BlockMetaSchema).array(),
  '+': 'reject',
})

export type MetastoreV1CompactedBlocks = typeof MetastoreV1CompactedBlocksSchema.infer

export const MetastoreV1ShardTombstoneSchema = type({
  'name?': 'string',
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
    .describe('Lower time boundary. Unix epoch in nanoseconds.'),
  'duration?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'shard?': 'number.integer',
  'tenant?': 'string',
  '+': 'reject',
})

export type MetastoreV1ShardTombstone = typeof MetastoreV1ShardTombstoneSchema.infer

export const MetastoreV1TombstonesSchema = type({
  'blocks?': MetastoreV1BlockTombstonesSchema,
  'shard?': MetastoreV1ShardTombstoneSchema,
  '+': 'reject',
}).describe('Tombstones represent objects removed from the index but still stored.')

export type MetastoreV1Tombstones = typeof MetastoreV1TombstonesSchema.infer

export const MetastoreV1DeleteFilterSchema = type({
  'serviceNameRegex?': 'string',
  '+': 'reject',
}).describe(
  'Go/RE2 regular expression, matched against the entire dataset service_name.\n An empty regex matches only an empty service name, not all services.\n Use ".*" to match all services. Datasets without a service name are skipped.',
)

export type MetastoreV1DeleteFilter = typeof MetastoreV1DeleteFilterSchema.infer

export const MetastoreV1CompactionJobSchema = type({
  'name?': 'string',
  'shard?': 'number.integer',
  'tenant?': 'string',
  'compactionLevel?': 'number.integer',
  'sourceBlocks?': 'string[]',
  'tombstones?': type(MetastoreV1TombstonesSchema).array(),
  'deleteFilter?': MetastoreV1DeleteFilterSchema,
  '+': 'reject',
})

export type MetastoreV1CompactionJob = typeof MetastoreV1CompactionJobSchema.infer

export const MetastoreV1CompactionJobAssignmentSchema = type({
  'name?': 'string',
  'token?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'leaseExpiresAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  '+': 'reject',
})

export type MetastoreV1CompactionJobAssignment =
  typeof MetastoreV1CompactionJobAssignmentSchema.infer

export const MetastoreV1CompactionJobStatusSchema = type(
  "'COMPACTION_STATUS_UNSPECIFIED' | 'COMPACTION_STATUS_IN_PROGRESS' | 'COMPACTION_STATUS_SUCCESS'",
)

export type MetastoreV1CompactionJobStatus = typeof MetastoreV1CompactionJobStatusSchema.infer

export const MetastoreV1CompactionJobInfoSchema = type({
  'job?': MetastoreV1CompactionJobSchema,
  'status?': MetastoreV1CompactionJobStatusSchema,
  'addedAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unix nanoseconds.'),
  'leaseExpiresAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unix nanoseconds; zero when not leased.'),
  'failures?': 'number.integer',
  '+': 'reject',
})

export type MetastoreV1CompactionJobInfo = typeof MetastoreV1CompactionJobInfoSchema.infer

export const MetastoreV1CompactionJobStatusUpdateSchema = type({
  'name?': 'string',
  'token?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'status?': MetastoreV1CompactionJobStatusSchema,
  'compactedBlocks?': MetastoreV1CompactedBlocksSchema.describe(
    'Only present if the job completed successfully.',
  ),
  '+': 'reject',
})

export type MetastoreV1CompactionJobStatusUpdate =
  typeof MetastoreV1CompactionJobStatusUpdateSchema.infer

export const MetastoreV1DeleteDatasetsRequestSchema = type({
  'tenant?': type('string').describe(
    'Required, non-blank tenant. Cross-tenant deletion is not supported.',
  ),
  'minTime?': type(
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
      'Inclusive Unix nanosecond time window. Entire matching datasets in\n overlapping blocks are removed, including data outside this window.\n min_time must not exceed max_time; zero is the Unix epoch.',
    ),
  'maxTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'filter?': MetastoreV1DeleteFilterSchema.describe('Required selection filter.'),
  'dryRun?': type('boolean').describe(
    'Report planned work without scheduling jobs or changing state.',
  ),
  'minCompactionLevel?': type('number.integer').describe(
    'Minimum compaction level of blocks to consider (0 by default).\n Note that L0 multi-tenant segments are never eligible.',
  ),
  '+': 'reject',
})

export type MetastoreV1DeleteDatasetsRequest = typeof MetastoreV1DeleteDatasetsRequestSchema.infer

export const MetastoreV1DeleteDatasetsResponseSchema = type({
  'dryRun?': 'boolean',
  'matchedBlocksCount?': 'number.integer',
  'plannedFullBlockDeletionsCount?': 'number.integer',
  'plannedBlockRewritesCount?': 'number.integer',
  'matchedDatasetsCount?': 'number.integer',
  'matchedBytes?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Sum of matched dataset sizes, not reclaimed object-storage bytes.'),
  'effectiveMatchedMinTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Overall matched dataset bounds in Unix nanoseconds; both zero if no matches.'),
  'effectiveMatchedMaxTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('string'),
  'blocks?': type(MetastoreV1BlockDeletionSummarySchema).array(),
  'scheduledJobNames?': type('string[]').describe(
    'Non-dry-run jobs are asynchronous; this is not a completion acknowledgement.',
  ),
  '+': 'reject',
}).describe(
  'Impact plan, not a completion acknowledgement. Counts describe selected work\n for both dry runs and scheduled deletions. Only single-tenant compacted blocks\n are eligible; L0/multi-tenant blocks and already tombstoned blocks are skipped.',
)

export type MetastoreV1DeleteDatasetsResponse = typeof MetastoreV1DeleteDatasetsResponseSchema.infer

export const MetastoreV1ListCompactionJobsRequestSchema = type({
  'tenant?': type('string').describe('Empty selects all tenants.'),
  '+': 'reject',
})

export type MetastoreV1ListCompactionJobsRequest =
  typeof MetastoreV1ListCompactionJobsRequestSchema.infer

export const MetastoreV1ListCompactionJobsResponseSchema = type({
  'jobs?': type(MetastoreV1CompactionJobInfoSchema).array(),
  '+': 'reject',
})

export type MetastoreV1ListCompactionJobsResponse =
  typeof MetastoreV1ListCompactionJobsResponseSchema.infer

export const MetastoreV1PollCompactionJobsRequestSchema = type({
  'statusUpdates?': type(MetastoreV1CompactionJobStatusUpdateSchema).array(),
  'jobCapacity?': type('number.integer').describe('How many new jobs a worker can be assigned to.'),
  '+': 'reject',
})

export type MetastoreV1PollCompactionJobsRequest =
  typeof MetastoreV1PollCompactionJobsRequestSchema.infer

export const MetastoreV1PollCompactionJobsResponseSchema = type({
  'compactionJobs?': type(MetastoreV1CompactionJobSchema).array(),
  'assignments?': type(MetastoreV1CompactionJobAssignmentSchema).array(),
  '+': 'reject',
})

export type MetastoreV1PollCompactionJobsResponse =
  typeof MetastoreV1PollCompactionJobsResponseSchema.infer

export const postMetastoreV1CompactionServiceDeleteDatasetsHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': MetastoreV1DeleteDatasetsRequestSchema['~standard'] },
  response: { '~standard': MetastoreV1DeleteDatasetsResponseSchema['~standard'] },
})

export const postMetastoreV1CompactionServiceListCompactionJobsHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': MetastoreV1ListCompactionJobsRequestSchema['~standard'] },
  response: { '~standard': MetastoreV1ListCompactionJobsResponseSchema['~standard'] },
})

export const postMetastoreV1CompactionServicePollCompactionJobsHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': MetastoreV1PollCompactionJobsRequestSchema['~standard'] },
  response: { '~standard': MetastoreV1PollCompactionJobsResponseSchema['~standard'] },
})
