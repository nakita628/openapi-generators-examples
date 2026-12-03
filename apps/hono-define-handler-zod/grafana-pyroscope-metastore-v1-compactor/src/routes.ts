import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConnectProtocolVersionSchema = z
  .literal(1)
  .meta({ description: 'Define the version of the Connect protocol' })

export type ConnectProtocolVersion = z.infer<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = z
  .number()
  .meta({ description: 'Define the timeout, in ms' })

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

export type ConnectError = z.infer<typeof ConnectErrorSchema>

export const MetastoreV1BlockDeletionSummarySchema = z.strictObject({
  blockId: z.string().exactOptional(),
  tenant: z.string().exactOptional(),
  shard: z.int().exactOptional(),
  compactionLevel: z.int().exactOptional(),
  blockMinTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Full block bounds in Unix nanoseconds.' })
    .exactOptional(),
  blockMaxTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  matchedMinTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description: 'Matched dataset bounds in Unix nanoseconds, potentially outside the request.',
    })
    .exactOptional(),
  matchedMaxTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  fullBlockPlanned: z
    .boolean()
    .meta({
      description: 'True when all service datasets match and the whole block will be removed.',
    })
    .exactOptional(),
  matchedDatasetsCount: z.int().exactOptional(),
  remainingDatasetsCount: z.int().exactOptional(),
  matchedServices: z.array(z.string()).exactOptional(),
  matchedBytes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.' })
    .exactOptional(),
})

export type MetastoreV1BlockDeletionSummary = z.infer<typeof MetastoreV1BlockDeletionSummarySchema>

export const MetastoreV1BlockListSchema = z.strictObject({
  tenant: z.string().exactOptional(),
  shard: z.int().exactOptional(),
  blocks: z.array(z.string()).exactOptional(),
})

export type MetastoreV1BlockList = z.infer<typeof MetastoreV1BlockListSchema>

export const MetastoreV1DatasetSchema = z.strictObject({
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

export type MetastoreV1BlockMeta = z.infer<typeof MetastoreV1BlockMetaSchema>

export const MetastoreV1BlockTombstonesSchema = z.strictObject({
  name: z.string().exactOptional(),
  shard: z.int().exactOptional(),
  tenant: z.string().exactOptional(),
  compactionLevel: z.int().exactOptional(),
  blocks: z.array(z.string()).exactOptional(),
})

export type MetastoreV1BlockTombstones = z.infer<typeof MetastoreV1BlockTombstonesSchema>

export const MetastoreV1CompactedBlocksSchema = z.strictObject({
  sourceBlocks: MetastoreV1BlockListSchema.exactOptional(),
  newBlocks: z.array(MetastoreV1BlockMetaSchema).exactOptional(),
})

export type MetastoreV1CompactedBlocks = z.infer<typeof MetastoreV1CompactedBlocksSchema>

export const MetastoreV1ShardTombstoneSchema = z.strictObject({
  name: z.string().exactOptional(),
  timestamp: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Lower time boundary. Unix epoch in nanoseconds.' })
    .exactOptional(),
  duration: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  shard: z.int().exactOptional(),
  tenant: z.string().exactOptional(),
})

export type MetastoreV1ShardTombstone = z.infer<typeof MetastoreV1ShardTombstoneSchema>

export const MetastoreV1TombstonesSchema = z
  .strictObject({
    blocks: MetastoreV1BlockTombstonesSchema.exactOptional(),
    shard: MetastoreV1ShardTombstoneSchema.exactOptional(),
  })
  .meta({ description: 'Tombstones represent objects removed from the index but still stored.' })

export type MetastoreV1Tombstones = z.infer<typeof MetastoreV1TombstonesSchema>

export const MetastoreV1DeleteFilterSchema = z
  .strictObject({ serviceNameRegex: z.string().exactOptional() })
  .meta({
    description:
      'Go/RE2 regular expression, matched against the entire dataset service_name.\n An empty regex matches only an empty service name, not all services.\n Use ".*" to match all services. Datasets without a service name are skipped.',
  })

export type MetastoreV1DeleteFilter = z.infer<typeof MetastoreV1DeleteFilterSchema>

export const MetastoreV1CompactionJobSchema = z.strictObject({
  name: z.string().exactOptional(),
  shard: z.int().exactOptional(),
  tenant: z.string().exactOptional(),
  compactionLevel: z.int().exactOptional(),
  sourceBlocks: z.array(z.string()).exactOptional(),
  tombstones: z.array(MetastoreV1TombstonesSchema).exactOptional(),
  deleteFilter: MetastoreV1DeleteFilterSchema.exactOptional(),
})

export type MetastoreV1CompactionJob = z.infer<typeof MetastoreV1CompactionJobSchema>

export const MetastoreV1CompactionJobAssignmentSchema = z.strictObject({
  name: z.string().exactOptional(),
  token: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  leaseExpiresAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
})

export type MetastoreV1CompactionJobAssignment = z.infer<
  typeof MetastoreV1CompactionJobAssignmentSchema
>

export const MetastoreV1CompactionJobStatusSchema = z.enum([
  'COMPACTION_STATUS_UNSPECIFIED',
  'COMPACTION_STATUS_IN_PROGRESS',
  'COMPACTION_STATUS_SUCCESS',
])

export type MetastoreV1CompactionJobStatus = z.infer<typeof MetastoreV1CompactionJobStatusSchema>

export const MetastoreV1CompactionJobInfoSchema = z.strictObject({
  job: MetastoreV1CompactionJobSchema.exactOptional(),
  status: MetastoreV1CompactionJobStatusSchema.exactOptional(),
  addedAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Unix nanoseconds.' })
    .exactOptional(),
  leaseExpiresAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Unix nanoseconds; zero when not leased.' })
    .exactOptional(),
  failures: z.int().exactOptional(),
})

export type MetastoreV1CompactionJobInfo = z.infer<typeof MetastoreV1CompactionJobInfoSchema>

export const MetastoreV1CompactionJobStatusUpdateSchema = z.strictObject({
  name: z.string().exactOptional(),
  token: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  status: MetastoreV1CompactionJobStatusSchema.exactOptional(),
  compactedBlocks: MetastoreV1CompactedBlocksSchema.meta({
    description: 'Only present if the job completed successfully.',
  }).exactOptional(),
})

export type MetastoreV1CompactionJobStatusUpdate = z.infer<
  typeof MetastoreV1CompactionJobStatusUpdateSchema
>

export const MetastoreV1DeleteDatasetsRequestSchema = z.strictObject({
  tenant: z
    .string()
    .meta({ description: 'Required, non-blank tenant. Cross-tenant deletion is not supported.' })
    .exactOptional(),
  minTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Inclusive Unix nanosecond time window. Entire matching datasets in\n overlapping blocks are removed, including data outside this window.\n min_time must not exceed max_time; zero is the Unix epoch.',
    })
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
  filter: MetastoreV1DeleteFilterSchema.meta({
    description: 'Required selection filter.',
  }).exactOptional(),
  dryRun: z
    .boolean()
    .meta({ description: 'Report planned work without scheduling jobs or changing state.' })
    .exactOptional(),
  minCompactionLevel: z
    .int()
    .meta({
      description:
        'Minimum compaction level of blocks to consider (0 by default).\n Note that L0 multi-tenant segments are never eligible.',
    })
    .exactOptional(),
})

export type MetastoreV1DeleteDatasetsRequest = z.infer<
  typeof MetastoreV1DeleteDatasetsRequestSchema
>

export const MetastoreV1DeleteDatasetsResponseSchema = z
  .strictObject({
    dryRun: z.boolean().exactOptional(),
    matchedBlocksCount: z.int().exactOptional(),
    plannedFullBlockDeletionsCount: z.int().exactOptional(),
    plannedBlockRewritesCount: z.int().exactOptional(),
    matchedDatasetsCount: z.int().exactOptional(),
    matchedBytes: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Sum of matched dataset sizes, not reclaimed object-storage bytes.' })
      .exactOptional(),
    effectiveMatchedMinTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description: 'Overall matched dataset bounds in Unix nanoseconds; both zero if no matches.',
      })
      .exactOptional(),
    effectiveMatchedMaxTime: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    blocks: z.array(MetastoreV1BlockDeletionSummarySchema).exactOptional(),
    scheduledJobNames: z
      .array(z.string())
      .meta({
        description: 'Non-dry-run jobs are asynchronous; this is not a completion acknowledgement.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Impact plan, not a completion acknowledgement. Counts describe selected work\n for both dry runs and scheduled deletions. Only single-tenant compacted blocks\n are eligible; L0/multi-tenant blocks and already tombstoned blocks are skipped.',
  })

export type MetastoreV1DeleteDatasetsResponse = z.infer<
  typeof MetastoreV1DeleteDatasetsResponseSchema
>

export const MetastoreV1ListCompactionJobsRequestSchema = z.strictObject({
  tenant: z.string().meta({ description: 'Empty selects all tenants.' }).exactOptional(),
})

export type MetastoreV1ListCompactionJobsRequest = z.infer<
  typeof MetastoreV1ListCompactionJobsRequestSchema
>

export const MetastoreV1ListCompactionJobsResponseSchema = z.strictObject({
  jobs: z.array(MetastoreV1CompactionJobInfoSchema).exactOptional(),
})

export type MetastoreV1ListCompactionJobsResponse = z.infer<
  typeof MetastoreV1ListCompactionJobsResponseSchema
>

export const MetastoreV1PollCompactionJobsRequestSchema = z.strictObject({
  statusUpdates: z.array(MetastoreV1CompactionJobStatusUpdateSchema).exactOptional(),
  jobCapacity: z
    .int()
    .meta({ description: 'How many new jobs a worker can be assigned to.' })
    .exactOptional(),
})

export type MetastoreV1PollCompactionJobsRequest = z.infer<
  typeof MetastoreV1PollCompactionJobsRequestSchema
>

export const MetastoreV1PollCompactionJobsResponseSchema = z.strictObject({
  compactionJobs: z.array(MetastoreV1CompactionJobSchema).exactOptional(),
  assignments: z.array(MetastoreV1CompactionJobAssignmentSchema).exactOptional(),
})

export type MetastoreV1PollCompactionJobsResponse = z.infer<
  typeof MetastoreV1PollCompactionJobsResponseSchema
>

export const postMetastoreV1CompactionServiceDeleteDatasetsHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: MetastoreV1DeleteDatasetsRequestSchema,
  response: MetastoreV1DeleteDatasetsResponseSchema,
})

export const postMetastoreV1CompactionServiceListCompactionJobsHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: MetastoreV1ListCompactionJobsRequestSchema,
  response: MetastoreV1ListCompactionJobsResponseSchema,
})

export const postMetastoreV1CompactionServicePollCompactionJobsHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: MetastoreV1PollCompactionJobsRequestSchema,
  response: MetastoreV1PollCompactionJobsResponseSchema,
})
