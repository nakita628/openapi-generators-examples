import * as v from 'valibot'

export const ConnectProtocolVersionSchema = v.pipe(
  v.pipe(v.literal(1), v.description('Define the version of the Connect protocol')),
  v.metadata({ ref: 'connect-protocol-version' }),
)

export type ConnectProtocolVersion = v.InferOutput<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = v.pipe(
  v.pipe(v.number(), v.description('Define the timeout, in ms')),
  v.metadata({ ref: 'connect-timeout-header' }),
)

export type ConnectTimeoutHeader = v.InferOutput<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        type: v.pipe(
          v.string(),
          v.description(
            'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
          ),
        ),
        value: v.pipe(
          v.file(),
          v.description(
            'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
          ),
        ),
        debug: v.pipe(
          v.variant('type', [v.pipe(v.any(), v.description('Detailed error information.'))]),
          v.description(
            "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
          ),
        ),
      }),
    ),
    v.description(
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
    ),
  ),
  v.metadata({ ref: 'connect.error_details.Any' }),
)

export type ConnectErrorDetailsAny = v.InferOutput<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        code: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          ),
          v.metadata({ examples: ['not_found'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
          ),
        ),
        details: v.pipe(
          v.array(ConnectErrorDetailsAnySchema),
          v.description(
            'A list of messages that carry the error details. There is no limit on the number of messages.',
          ),
        ),
      }),
    ),
    v.description(
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
    ),
  ),
  v.metadata({ ref: 'connect.error' }),
)

export type ConnectError = v.InferOutput<typeof ConnectErrorSchema>

export const MetastoreV1BlockDeletionSummarySchema = v.pipe(
  v.partial(
    v.strictObject({
      blockId: v.string(),
      tenant: v.string(),
      shard: v.pipe(v.number(), v.integer()),
      compactionLevel: v.pipe(v.number(), v.integer()),
      blockMinTime: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Full block bounds in Unix nanoseconds.'),
      ),
      blockMaxTime: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      matchedMinTime: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description(
          'Matched dataset bounds in Unix nanoseconds, potentially outside the request.',
        ),
      ),
      matchedMaxTime: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      fullBlockPlanned: v.pipe(
        v.boolean(),
        v.description('True when all service datasets match and the whole block will be removed.'),
      ),
      matchedDatasetsCount: v.pipe(v.number(), v.integer()),
      remainingDatasetsCount: v.pipe(v.number(), v.integer()),
      matchedServices: v.array(v.string()),
      matchedBytes: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Sum of matched dataset sizes, not reclaimed object-storage bytes.'),
      ),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.BlockDeletionSummary' }),
)

export type MetastoreV1BlockDeletionSummary = v.InferOutput<
  typeof MetastoreV1BlockDeletionSummarySchema
>

export const MetastoreV1BlockListSchema = v.pipe(
  v.partial(
    v.strictObject({
      tenant: v.string(),
      shard: v.pipe(v.number(), v.integer()),
      blocks: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.BlockList' }),
)

export type MetastoreV1BlockList = v.InferOutput<typeof MetastoreV1BlockListSchema>

export const MetastoreV1DatasetSchema = v.pipe(
  v.partial(
    v.strictObject({
      format: v.pipe(v.number(), v.integer()),
      tenant: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      minTime: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      maxTime: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      tableOfContents: v.pipe(
        v.array(
          v.union([
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.string(),
          ]),
        ),
        v.description(
          'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
        ),
      ),
      size: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Size of the dataset in bytes.'),
      ),
      labels: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.Dataset' }),
)

export type MetastoreV1Dataset = v.InferOutput<typeof MetastoreV1DatasetSchema>

export const MetastoreV1BlockMetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        formatVersion: v.pipe(v.number(), v.integer()),
        id: v.pipe(
          v.string(),
          v.description(
            'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
          ),
        ),
        tenant: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('If empty, datasets belong to distinct tenants.'),
        ),
        shard: v.pipe(v.number(), v.integer()),
        compactionLevel: v.pipe(v.number(), v.integer()),
        minTime: v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        maxTime: v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        createdBy: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        metadataOffset: v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        size: v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        datasets: v.array(MetastoreV1DatasetSchema),
        stringTable: v.pipe(
          v.array(v.string()),
          v.description(
            'String table contains strings of the block.\n By convention, the first string is always an empty string.',
          ),
        ),
      }),
    ),
    v.description(
      "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
    ),
  ),
  v.metadata({ ref: 'metastore.v1.BlockMeta' }),
)

export type MetastoreV1BlockMeta = v.InferOutput<typeof MetastoreV1BlockMetaSchema>

export const MetastoreV1BlockTombstonesSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.string(),
      shard: v.pipe(v.number(), v.integer()),
      tenant: v.string(),
      compactionLevel: v.pipe(v.number(), v.integer()),
      blocks: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.BlockTombstones' }),
)

export type MetastoreV1BlockTombstones = v.InferOutput<typeof MetastoreV1BlockTombstonesSchema>

export const MetastoreV1CompactedBlocksSchema = v.pipe(
  v.partial(
    v.strictObject({
      sourceBlocks: MetastoreV1BlockListSchema,
      newBlocks: v.array(MetastoreV1BlockMetaSchema),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.CompactedBlocks' }),
)

export type MetastoreV1CompactedBlocks = v.InferOutput<typeof MetastoreV1CompactedBlocksSchema>

export const MetastoreV1ShardTombstoneSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.string(),
      timestamp: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Lower time boundary. Unix epoch in nanoseconds.'),
      ),
      duration: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      shard: v.pipe(v.number(), v.integer()),
      tenant: v.string(),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.ShardTombstone' }),
)

export type MetastoreV1ShardTombstone = v.InferOutput<typeof MetastoreV1ShardTombstoneSchema>

export const MetastoreV1TombstonesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        blocks: MetastoreV1BlockTombstonesSchema,
        shard: MetastoreV1ShardTombstoneSchema,
      }),
    ),
    v.description('Tombstones represent objects removed from the index but still stored.'),
  ),
  v.metadata({ ref: 'metastore.v1.Tombstones' }),
)

export type MetastoreV1Tombstones = v.InferOutput<typeof MetastoreV1TombstonesSchema>

export const MetastoreV1DeleteFilterSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ serviceNameRegex: v.string() })),
    v.description(
      'Go/RE2 regular expression, matched against the entire dataset service_name.\n An empty regex matches only an empty service name, not all services.\n Use ".*" to match all services. Datasets without a service name are skipped.',
    ),
  ),
  v.metadata({ ref: 'metastore.v1.DeleteFilter' }),
)

export type MetastoreV1DeleteFilter = v.InferOutput<typeof MetastoreV1DeleteFilterSchema>

export const MetastoreV1CompactionJobSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.string(),
      shard: v.pipe(v.number(), v.integer()),
      tenant: v.string(),
      compactionLevel: v.pipe(v.number(), v.integer()),
      sourceBlocks: v.array(v.string()),
      tombstones: v.array(MetastoreV1TombstonesSchema),
      deleteFilter: MetastoreV1DeleteFilterSchema,
    }),
  ),
  v.metadata({ ref: 'metastore.v1.CompactionJob' }),
)

export type MetastoreV1CompactionJob = v.InferOutput<typeof MetastoreV1CompactionJobSchema>

export const MetastoreV1CompactionJobAssignmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.string(),
      token: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      leaseExpiresAt: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.CompactionJobAssignment' }),
)

export type MetastoreV1CompactionJobAssignment = v.InferOutput<
  typeof MetastoreV1CompactionJobAssignmentSchema
>

export const MetastoreV1CompactionJobStatusSchema = v.pipe(
  v.picklist([
    'COMPACTION_STATUS_UNSPECIFIED',
    'COMPACTION_STATUS_IN_PROGRESS',
    'COMPACTION_STATUS_SUCCESS',
  ]),
  v.metadata({ ref: 'metastore.v1.CompactionJobStatus' }),
)

export type MetastoreV1CompactionJobStatus = v.InferOutput<
  typeof MetastoreV1CompactionJobStatusSchema
>

export const MetastoreV1CompactionJobInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      job: MetastoreV1CompactionJobSchema,
      status: MetastoreV1CompactionJobStatusSchema,
      addedAt: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Unix nanoseconds.'),
      ),
      leaseExpiresAt: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Unix nanoseconds; zero when not leased.'),
      ),
      failures: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.CompactionJobInfo' }),
)

export type MetastoreV1CompactionJobInfo = v.InferOutput<typeof MetastoreV1CompactionJobInfoSchema>

export const MetastoreV1CompactionJobStatusUpdateSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.string(),
      token: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      status: MetastoreV1CompactionJobStatusSchema,
      compactedBlocks: v.pipe(
        MetastoreV1CompactedBlocksSchema,
        v.description('Only present if the job completed successfully.'),
      ),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.CompactionJobStatusUpdate' }),
)

export type MetastoreV1CompactionJobStatusUpdate = v.InferOutput<
  typeof MetastoreV1CompactionJobStatusUpdateSchema
>

export const MetastoreV1DeleteDatasetsRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      tenant: v.pipe(
        v.string(),
        v.description('Required, non-blank tenant. Cross-tenant deletion is not supported.'),
      ),
      minTime: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description(
          'Inclusive Unix nanosecond time window. Entire matching datasets in\n overlapping blocks are removed, including data outside this window.\n min_time must not exceed max_time; zero is the Unix epoch.',
        ),
      ),
      maxTime: v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      filter: v.pipe(MetastoreV1DeleteFilterSchema, v.description('Required selection filter.')),
      dryRun: v.pipe(
        v.boolean(),
        v.description('Report planned work without scheduling jobs or changing state.'),
      ),
      minCompactionLevel: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Minimum compaction level of blocks to consider (0 by default).\n Note that L0 multi-tenant segments are never eligible.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.DeleteDatasetsRequest' }),
)

export type MetastoreV1DeleteDatasetsRequest = v.InferOutput<
  typeof MetastoreV1DeleteDatasetsRequestSchema
>

export const MetastoreV1DeleteDatasetsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        dryRun: v.boolean(),
        matchedBlocksCount: v.pipe(v.number(), v.integer()),
        plannedFullBlockDeletionsCount: v.pipe(v.number(), v.integer()),
        plannedBlockRewritesCount: v.pipe(v.number(), v.integer()),
        matchedDatasetsCount: v.pipe(v.number(), v.integer()),
        matchedBytes: v.pipe(
          v.union([
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.string(),
          ]),
          v.description('Sum of matched dataset sizes, not reclaimed object-storage bytes.'),
        ),
        effectiveMatchedMinTime: v.pipe(
          v.union([
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.string(),
          ]),
          v.description(
            'Overall matched dataset bounds in Unix nanoseconds; both zero if no matches.',
          ),
        ),
        effectiveMatchedMaxTime: v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        blocks: v.array(MetastoreV1BlockDeletionSummarySchema),
        scheduledJobNames: v.pipe(
          v.array(v.string()),
          v.description(
            'Non-dry-run jobs are asynchronous; this is not a completion acknowledgement.',
          ),
        ),
      }),
    ),
    v.description(
      'Impact plan, not a completion acknowledgement. Counts describe selected work\n for both dry runs and scheduled deletions. Only single-tenant compacted blocks\n are eligible; L0/multi-tenant blocks and already tombstoned blocks are skipped.',
    ),
  ),
  v.metadata({ ref: 'metastore.v1.DeleteDatasetsResponse' }),
)

export type MetastoreV1DeleteDatasetsResponse = v.InferOutput<
  typeof MetastoreV1DeleteDatasetsResponseSchema
>

export const MetastoreV1ListCompactionJobsRequestSchema = v.pipe(
  v.partial(
    v.strictObject({ tenant: v.pipe(v.string(), v.description('Empty selects all tenants.')) }),
  ),
  v.metadata({ ref: 'metastore.v1.ListCompactionJobsRequest' }),
)

export type MetastoreV1ListCompactionJobsRequest = v.InferOutput<
  typeof MetastoreV1ListCompactionJobsRequestSchema
>

export const MetastoreV1ListCompactionJobsResponseSchema = v.pipe(
  v.partial(v.strictObject({ jobs: v.array(MetastoreV1CompactionJobInfoSchema) })),
  v.metadata({ ref: 'metastore.v1.ListCompactionJobsResponse' }),
)

export type MetastoreV1ListCompactionJobsResponse = v.InferOutput<
  typeof MetastoreV1ListCompactionJobsResponseSchema
>

export const MetastoreV1PollCompactionJobsRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      statusUpdates: v.array(MetastoreV1CompactionJobStatusUpdateSchema),
      jobCapacity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many new jobs a worker can be assigned to.'),
      ),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.PollCompactionJobsRequest' }),
)

export type MetastoreV1PollCompactionJobsRequest = v.InferOutput<
  typeof MetastoreV1PollCompactionJobsRequestSchema
>

export const MetastoreV1PollCompactionJobsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      compactionJobs: v.array(MetastoreV1CompactionJobSchema),
      assignments: v.array(MetastoreV1CompactionJobAssignmentSchema),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.PollCompactionJobsResponse' }),
)

export type MetastoreV1PollCompactionJobsResponse = v.InferOutput<
  typeof MetastoreV1PollCompactionJobsResponseSchema
>
