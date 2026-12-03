import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorResponseSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Time spent to process this request' }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      error: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the occurred error.' }),
      ),
    }),
  ),
  result: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const CollectionDescriptionSchema = Schema.Struct({ name: Schema.String })

export type CollectionDescription = Schema.Schema.Type<typeof CollectionDescriptionSchema>

export const CollectionsResponseSchema = Schema.Struct({
  collections: Schema.Array(CollectionDescriptionSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      collections: [
        { name: 'arxiv-title' },
        { name: 'arxiv-abstract' },
        { name: 'medium-title' },
        { name: 'medium-text' },
      ],
    },
  ],
})

export type CollectionsResponse = Schema.Schema.Type<typeof CollectionsResponseSchema>

export const CollectionStatusSchema = Schema.Literals(['green', 'yellow', 'grey', 'red']).annotate({
  description:
    "Current state of the collection. `Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
})

export type CollectionStatus = Schema.Schema.Type<typeof CollectionStatusSchema>

export const OptimizersStatusSchema = Schema.Union([
  Schema.Literal('ok').annotate({ description: 'Optimizers are reporting as expected' }),
  Schema.StructWithRest(Schema.Struct({ error: Schema.String }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['error'].includes(key))))
    .annotate({ description: 'Something wrong happened with optimizers' }),
]).annotate({ description: 'Current state of the collection' })

export type OptimizersStatus = Schema.Schema.Type<typeof OptimizersStatusSchema>

export const CollectionWarningSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Warning message' }),
})

export type CollectionWarning = Schema.Schema.Type<typeof CollectionWarningSchema>

export const DistanceSchema = Schema.Literals(['Cosine', 'Euclid', 'Dot', 'Manhattan']).annotate({
  description:
    'Type of internal tags, build from payload Distance function types used to compare vectors',
})

export type Distance = Schema.Schema.Type<typeof DistanceSchema>

export const MemorySchema = Schema.Literals(['cold', 'cached', 'pinned']).annotate({
  description:
    "Memory placement of a component's data.\n\nData is always persisted on disk regardless of this setting; it only controls how the data is held in RAM.\n\nOptions:\n\n* `Cold` - Data is not pre-loaded from disk to RAM. Preferred for rarely queried components or components larger than RAM size. First request might be slow, but data is cached with usage.\n\n* `Cached` - Data is pre-loaded into disk-cache RAM on start. First request is fast, but data may be evicted if there is not enough memory and some other component's data is used more frequently.\n\n* `Pinned` - Data is loaded in RAM and never evicted. First request is fast, but the component must fit in RAM at all times. Recommended for frequently queried small components like quantized vectors or primary indexes.",
})

export type Memory = Schema.Schema.Type<typeof MemorySchema>

export const IndexingAlgorithmSchema = Schema.Literals(['auto', 'hnsw']).annotate({
  description:
    'Algorithm that builds the HNSW graph. Searches work the same way on graphs built by any of them.\n\n* `auto` - Pick per segment: PiPNN for the main graph of large segments with vectors it supports, HNSW otherwise. Default.\n\n* `hnsw` - Insert the points one by one into the graph. `ef_construct` controls the quality.',
})

export type IndexingAlgorithm = Schema.Schema.Type<typeof IndexingAlgorithmSchema>

export const IndexingEffortSchema = Schema.Literals(['low', 'medium', 'high', 'xhigh']).annotate({
  description:
    'How much work the graph build may spend on quality. Higher efforts take longer to build and give more accurate searches.\n\nSets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. An `ef_construct` set explicitly takes precedence.',
})

export type IndexingEffort = Schema.Schema.Type<typeof IndexingEffortSchema>

export const HnswConfigDiffSchema = Schema.Struct({
  m: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
    }),
  ),
  ef_construct: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(4))).annotate({
      description:
        'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build the index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
    }),
  ),
  full_scan_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(10))).annotate({
      description:
        'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
    }),
  ),
  max_indexing_threads: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of building broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, the index will be stored in RAM. Default: false',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
    }),
  ),
  payload_m: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
    }),
  ),
  inline_storage: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
    }),
  ),
  indexing_algorithm: Schema.optionalKey(
    Schema.Union([IndexingAlgorithmSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Algorithm that builds the graph. Default: `auto`.',
    }),
  ),
  indexing_effort: Schema.optionalKey(
    Schema.Union([IndexingEffortSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
    }),
  ),
})

export type HnswConfigDiff = Schema.Schema.Type<typeof HnswConfigDiffSchema>

export const ScalarTypeSchema = Schema.Literal('int8')

export type ScalarType = Schema.Schema.Type<typeof ScalarTypeSchema>

export const ScalarQuantizationConfigSchema = Schema.Struct({
  type: ScalarTypeSchema,
  quantile: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0.5),
        Schema.isLessThanOrEqualTo(1),
      ),
    ).annotate({
      description:
        'Quantile for quantization. Expected value range in [0.5, 1.0]. If not set - use the whole range of values',
    }),
  ),
  always_ram: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true - quantized vectors always will be stored in RAM, ignoring the config of main storage',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    }),
  ),
})

export type ScalarQuantizationConfig = Schema.Schema.Type<typeof ScalarQuantizationConfigSchema>

export const ScalarQuantizationSchema = Schema.Struct({ scalar: ScalarQuantizationConfigSchema })

export type ScalarQuantization = Schema.Schema.Type<typeof ScalarQuantizationSchema>

export const CompressionRatioSchema = Schema.Literals(['x4', 'x8', 'x16', 'x32', 'x64'])

export type CompressionRatio = Schema.Schema.Type<typeof CompressionRatioSchema>

export const ProductQuantizationConfigSchema = Schema.Struct({
  compression: CompressionRatioSchema,
  always_ram: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Deprecated: use `memory` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    }),
  ),
})

export type ProductQuantizationConfig = Schema.Schema.Type<typeof ProductQuantizationConfigSchema>

export const ProductQuantizationSchema = Schema.Struct({ product: ProductQuantizationConfigSchema })

export type ProductQuantization = Schema.Schema.Type<typeof ProductQuantizationSchema>

export const BinaryQuantizationEncodingSchema = Schema.Literals([
  'one_bit',
  'two_bits',
  'one_and_half_bits',
])

export type BinaryQuantizationEncoding = Schema.Schema.Type<typeof BinaryQuantizationEncodingSchema>

export const BinaryQuantizationQueryEncodingSchema = Schema.Literals([
  'default',
  'binary',
  'scalar4bits',
  'scalar8bits',
])

export type BinaryQuantizationQueryEncoding = Schema.Schema.Type<
  typeof BinaryQuantizationQueryEncodingSchema
>

export const BinaryQuantizationConfigSchema = Schema.Struct({
  always_ram: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Deprecated: use `memory` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.Union([BinaryQuantizationEncodingSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  query_encoding: Schema.optionalKey(
    Schema.Union([BinaryQuantizationQueryEncodingSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Asymmetric quantization configuration allows a query to have different quantization than stored vectors. It can increase the accuracy of search at the cost of performance.',
    }),
  ),
})

export type BinaryQuantizationConfig = Schema.Schema.Type<typeof BinaryQuantizationConfigSchema>

export const BinaryQuantizationSchema = Schema.Struct({ binary: BinaryQuantizationConfigSchema })

export type BinaryQuantization = Schema.Schema.Type<typeof BinaryQuantizationSchema>

export const TurboQuantBitSizeSchema = Schema.Literals([
  'bits1',
  'bits1_5',
  'bits2',
  'bits4',
  'bits8',
])

export type TurboQuantBitSize = Schema.Schema.Type<typeof TurboQuantBitSizeSchema>

export const TurboQuantQuantizationConfigSchema = Schema.Struct({
  always_ram: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Deprecated: use `memory` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    }),
  ),
  bits: Schema.optionalKey(Schema.Union([TurboQuantBitSizeSchema, Schema.NullOr(Schema.Unknown)])),
})

export type TurboQuantQuantizationConfig = Schema.Schema.Type<
  typeof TurboQuantQuantizationConfigSchema
>

export const TurboQuantizationSchema = Schema.Struct({ turbo: TurboQuantQuantizationConfigSchema })

export type TurboQuantization = Schema.Schema.Type<typeof TurboQuantizationSchema>

export const QuantizationConfigSchema = Schema.Union([
  ScalarQuantizationSchema,
  ProductQuantizationSchema,
  BinaryQuantizationSchema,
  TurboQuantizationSchema,
])

export type QuantizationConfig = Schema.Schema.Type<typeof QuantizationConfigSchema>

export const DatatypeSchema = Schema.Literals([
  'float32',
  'uint8',
  'float16',
  'turbo4',
  'turbo8',
  'turbo16',
])

export type Datatype = Schema.Schema.Type<typeof DatatypeSchema>

export const MultiVectorComparatorSchema = Schema.Literal('max_sim')

export type MultiVectorComparator = Schema.Schema.Type<typeof MultiVectorComparatorSchema>

export const MultiVectorConfigSchema = Schema.Struct({ comparator: MultiVectorComparatorSchema })

export type MultiVectorConfig = Schema.Schema.Type<typeof MultiVectorConfigSchema>

export const VectorParamsSchema = Schema.Struct({
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(65536n),
    )
    .annotate({ description: 'Size of a vectors used' }),
  distance: DistanceSchema,
  hnsw_config: Schema.optionalKey(
    Schema.Union([HnswConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Custom params for HNSW index. If none - values from collection configuration are used.',
    }),
  ),
  quantization_config: Schema.optionalKey(
    Schema.Union([QuantizationConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Custom params for quantization. If none - values from collection configuration are used.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency Default: false',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage. Default: `cached` (`cold` if `on_disk` is set to true).',
    }),
  ),
  datatype: Schema.optionalKey(
    Schema.Union([DatatypeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Defines which datatype should be used to represent vectors in the storage. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are stored as unsigned 8-bit integers, 1 byte. It expects vector elements to be in range `[0, 255]`. - For `turbo4` datatype - vectors are quantized to 4 bits per element using the TurboQuant algorithm. - For `turbo8` datatype - vectors are quantized to 8 bits per element using the TurboQuant algorithm. - For `turbo16` datatype - vectors are quantized to 16 bits per element using the TurboQuant algorithm.',
    }),
  ),
  multivector_config: Schema.optionalKey(
    Schema.Union([MultiVectorConfigSchema, Schema.NullOr(Schema.Unknown)]),
  ),
}).annotate({ description: 'Params of single vector data storage' })

export type VectorParams = Schema.Schema.Type<typeof VectorParamsSchema>

export const VectorsConfigSchema = Schema.Union([
  VectorParamsSchema,
  Schema.Record(Schema.String, VectorParamsSchema),
]).annotate({
  description:
    'Vector params separator for single and multiple vector modes Single mode:\n\n{ "size": 128, "distance": "Cosine" }\n\nor multiple mode:\n\n{ "default": { "size": 128, "distance": "Cosine" } }',
})

export type VectorsConfig = Schema.Schema.Type<typeof VectorsConfigSchema>

export const ShardingMethodSchema = Schema.Literals(['auto', 'custom'])

export type ShardingMethod = Schema.Schema.Type<typeof ShardingMethodSchema>

export const PayloadStorageParamsSchema = Schema.Struct({
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the payload storage. Overrides the deprecated `on_disk_payload` flag if both are set. `pinned` is not supported for payload storage. Default: `cold` (`cached` if `on_disk_payload` is set to false).',
    }),
  ),
}).annotate({ description: 'Params of the payload storage' })

export type PayloadStorageParams = Schema.Schema.Type<typeof PayloadStorageParamsSchema>

export const IdTrackerParamsSchema = Schema.Struct({
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the point id mapping in indexed segments: `cold` keeps it on disk and reads it on demand, `cached` keeps it on disk but primes the page cache with it on load, `pinned` keeps it in RAM. Default: `pinned`.',
    }),
  ),
}).annotate({ description: 'Params of the point id tracker' })

export type IdTrackerParams = Schema.Schema.Type<typeof IdTrackerParamsSchema>

export const SparseIndexParamsSchema = Schema.Struct({
  full_scan_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. Store index on disk. If set to false, the index will be stored in RAM. Default: false',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  datatype: Schema.optionalKey(
    Schema.Union([DatatypeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Defines which datatype should be used for the index. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are quantized to unsigned 8-bit integers, 1 byte. Quantization to fit byte range `[0, 255]` happens during indexing automatically, so the actual vector data does not need to conform to this range.',
    }),
  ),
}).annotate({ description: 'Configuration for sparse inverted index.' })

export type SparseIndexParams = Schema.Schema.Type<typeof SparseIndexParamsSchema>

export const ModifierSchema = Schema.Literals(['none', 'idf']).annotate({
  description:
    'If used, include weight modification, which will be applied to sparse vectors at query time: None - no modification (default) Idf - inverse document frequency, based on statistics of the collection',
})

export type Modifier = Schema.Schema.Type<typeof ModifierSchema>

export const SparseVectorParamsSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Union([SparseIndexParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Custom params for index. If none - values from collection configuration are used.',
    }),
  ),
  modifier: Schema.optionalKey(
    Schema.Union([ModifierSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Configures addition value modifications for sparse vectors. Default: none',
    }),
  ),
}).annotate({ description: 'Params of single sparse vector data storage' })

export type SparseVectorParams = Schema.Schema.Type<typeof SparseVectorParamsSchema>

export const CollectionParamsSchema = Schema.Struct({
  vectors: Schema.optionalKey(VectorsConfigSchema),
  shard_number: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Number of shards the collection has' }),
  sharding_method: Schema.optionalKey(
    Schema.Union([ShardingMethodSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
    }),
  ),
  replication_factor: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Number of replicas for each shard' }),
  write_consistency_factor: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
    }),
  read_fan_out_factor: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description:
        'Defines how many additional replicas should be processing read request at the same time. Default value is Auto, which means that fan-out will be determined automatically based on the busyness of the local replica. Having more than 0 might be useful to smooth latency spikes of individual nodes.',
    }),
  ),
  read_fan_out_delay_ms: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({
      description:
        'Define number of milliseconds to wait before attempting to read from another replica. This setting can help to reduce latency spikes in case of occasional slow replicas. Default is 0, which means delayed fan out request is disabled.',
    }),
  ),
  on_disk_payload: Schema.NullOr(Schema.Boolean)
    .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
    .annotate({
      description:
        "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
      jsonSchemaDeprecated: true,
    }),
  payload: Schema.optionalKey(
    Schema.Union([PayloadStorageParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Configuration of the payload storage',
    }),
  ),
  id_tracker: Schema.optionalKey(
    Schema.Union([IdTrackerParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Configuration of the point id tracker',
    }),
  ),
  sparse_vectors: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, SparseVectorParamsSchema)).annotate({
      description: 'Configuration of the sparse vector storage',
    }),
  ),
})

export type CollectionParams = Schema.Schema.Type<typeof CollectionParamsSchema>

export const HnswConfigSchema = Schema.Struct({
  m: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
  }),
  ef_construct: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(4))).annotate({
      description:
        'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
    }),
  ),
  full_scan_threshold: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({
    description:
      'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
  }),
  max_indexing_threads: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of slow building or broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
    }),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, index will be stored in RAM. Default: false',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
    }),
  ),
  payload_m: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
    }),
  ),
  inline_storage: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
    }),
  ),
  indexing_algorithm: Schema.optionalKey(
    Schema.Union([IndexingAlgorithmSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Algorithm that builds the graph. Default: `auto`.',
    }),
  ),
  indexing_effort: Schema.optionalKey(
    Schema.Union([IndexingEffortSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
    }),
  ),
}).annotate({ description: 'Config of HNSW index' })

export type HnswConfig = Schema.Schema.Type<typeof HnswConfigSchema>

export const OptimizersConfigSchema = Schema.Struct({
  deleted_threshold: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0.2)))
    .annotate({
      description:
        'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
    }),
  vacuum_min_vector_number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
    .annotate({
      description:
        'The minimal number of vectors in a segment, required to perform segment optimization',
    }),
  default_segment_number: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({
    description:
      'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads. If `default_segment_number = 0`, will be automatically selected by the number of available CPUs.',
  }),
  max_segment_size: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexing speed is more important - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256 If not set, will be automatically selected considering the number of available CPUs.',
    }),
  memmap_threshold: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`. Internally it will use the largest threshold possible.\n\nNote: 1Kb = 1 vector of size 256',
      jsonSchemaDeprecated: true,
    }),
  indexing_threshold: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 10,000, based on experiments and observations.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
    }),
  flush_interval_sec: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Minimum interval between forced flushes.' }),
  max_optimization_threads: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If null - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
    }),
  prevent_unoptimized: Schema.NullOr(Schema.Boolean)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
    }),
})

export type OptimizersConfig = Schema.Schema.Type<typeof OptimizersConfigSchema>

export const WalConfigSchema = Schema.Struct({
  wal_capacity_mb: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Size of a single WAL segment in MB',
  }),
  wal_segments_ahead: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'Number of WAL segments to create ahead of actually used ones' }),
  wal_retain_closed: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Number of closed WAL segments to keep' }),
})

export type WalConfig = Schema.Schema.Type<typeof WalConfigSchema>

export const StrictModeMultivectorOutputSchema = Schema.Struct({
  max_vectors: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max number of vectors in a multivector',
    }),
  ),
})

export type StrictModeMultivectorOutput = Schema.Schema.Type<
  typeof StrictModeMultivectorOutputSchema
>

export const StrictModeMultivectorConfigOutputSchema = Schema.Record(
  Schema.String,
  StrictModeMultivectorOutputSchema,
)

export type StrictModeMultivectorConfigOutput = Schema.Schema.Type<
  typeof StrictModeMultivectorConfigOutputSchema
>

export const StrictModeSparseOutputSchema = Schema.Struct({
  max_length: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max length of sparse vector',
    }),
  ),
})

export type StrictModeSparseOutput = Schema.Schema.Type<typeof StrictModeSparseOutputSchema>

export const StrictModeSparseConfigOutputSchema = Schema.Record(
  Schema.String,
  StrictModeSparseOutputSchema,
)

export type StrictModeSparseConfigOutput = Schema.Schema.Type<
  typeof StrictModeSparseConfigOutputSchema
>

export const StrictModeConfigOutputSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether strict mode is enabled for a collection or not.',
    }),
  ),
  max_query_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
    }),
  ),
  max_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max allowed `timeout` parameter.',
    }),
  ),
  unindexed_filtering_retrieve: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
    }),
  ),
  unindexed_filtering_update: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
    }),
  ),
  require_tenant_filter: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
    }),
  ),
  search_max_hnsw_ef: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max HNSW value allowed in search parameters.',
    }),
  ),
  search_allow_exact: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether exact search is allowed or not.',
    }),
  ),
  search_max_oversampling: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Max oversampling value allowed in search.',
    }),
  ),
  upsert_max_batchsize: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max batchsize when upserting',
    }),
  ),
  search_max_batchsize: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max batchsize when searching',
    }),
  ),
  max_collection_vector_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max size of a collections vector storage in bytes, ignoring replicas.',
    }),
  ),
  read_rate_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max number of read operations per minute per replica',
    }),
  ),
  write_rate_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max number of write operations per minute per replica',
    }),
  ),
  max_collection_payload_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max size of a collections payload storage in bytes',
    }),
  ),
  max_points_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max number of points estimated in a collection',
    }),
  ),
  filter_max_conditions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max conditions a filter can have.',
    }),
  ),
  condition_max_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max size of a condition, eg. items in `MatchAny`.',
    }),
  ),
  multivector_config: Schema.optionalKey(
    Schema.Union([StrictModeMultivectorConfigOutputSchema, Schema.NullOr(Schema.Unknown)]).annotate(
      { description: 'Multivector configuration' },
    ),
  ),
  sparse_config: Schema.optionalKey(
    Schema.Union([StrictModeSparseConfigOutputSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Sparse vector configuration',
    }),
  ),
  max_payload_index_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max number of payload indexes in a collection',
    }),
  ),
  max_resident_memory_percent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Deprecated: use the node-wide quota config instead. Reject memory-consuming update operations when resident memory exceeds this percentage of total RAM (1-100)',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type StrictModeConfigOutput = Schema.Schema.Type<typeof StrictModeConfigOutputSchema>

export const PayloadSchema = Schema.Unknown.annotate({
  jsonSchemaExamples: [{ city: 'London', color: 'green' }],
})

export type Payload = Schema.Schema.Type<typeof PayloadSchema>

export const CollectionConfigSchema = Schema.Struct({
  params: CollectionParamsSchema,
  hnsw_config: HnswConfigSchema,
  optimizer_config: OptimizersConfigSchema,
  wal_config: Schema.optionalKey(Schema.Union([WalConfigSchema, Schema.NullOr(Schema.Unknown)])),
  quantization_config: Schema.Union([QuantizationConfigSchema, Schema.NullOr(Schema.Unknown)]).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  strict_mode_config: Schema.optionalKey(
    Schema.Union([StrictModeConfigOutputSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
    }),
  ),
}).annotate({ description: 'Information about the collection configuration' })

export type CollectionConfig = Schema.Schema.Type<typeof CollectionConfigSchema>

export const PayloadSchemaTypeSchema = Schema.Literals([
  'keyword',
  'integer',
  'float',
  'geo',
  'text',
  'bool',
  'datetime',
  'uuid',
]).annotate({ description: 'All possible names of payload types' })

export type PayloadSchemaType = Schema.Schema.Type<typeof PayloadSchemaTypeSchema>

export const KeywordIndexTypeSchema = Schema.Literal('keyword')

export type KeywordIndexType = Schema.Schema.Type<typeof KeywordIndexTypeSchema>

export const KeywordIndexParamsSchema = Schema.Struct({
  type: KeywordIndexTypeSchema,
  is_tenant: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'If true - used for tenant optimization. Default: false.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, enable prefix matching (`match: { "prefix": ... }`) on this field. Default: false.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    }),
  ),
})

export type KeywordIndexParams = Schema.Schema.Type<typeof KeywordIndexParamsSchema>

export const IntegerIndexTypeSchema = Schema.Literal('integer')

export type IntegerIndexType = Schema.Schema.Type<typeof IntegerIndexTypeSchema>

export const IntegerIndexParamsSchema = Schema.Struct({
  type: IntegerIndexTypeSchema,
  lookup: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'If true - support direct lookups. Default is true.',
    }),
  ),
  range: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'If true - support ranges filters. Default is true.',
    }),
  ),
  is_principal: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests. Default is false.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    }),
  ),
})

export type IntegerIndexParams = Schema.Schema.Type<typeof IntegerIndexParamsSchema>

export const FloatIndexTypeSchema = Schema.Literal('float')

export type FloatIndexType = Schema.Schema.Type<typeof FloatIndexTypeSchema>

export const FloatIndexParamsSchema = Schema.Struct({
  type: FloatIndexTypeSchema,
  is_principal: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    }),
  ),
})

export type FloatIndexParams = Schema.Schema.Type<typeof FloatIndexParamsSchema>

export const GeoIndexTypeSchema = Schema.Literal('geo')

export type GeoIndexType = Schema.Schema.Type<typeof GeoIndexTypeSchema>

export const GeoIndexParamsSchema = Schema.Struct({
  type: GeoIndexTypeSchema,
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    }),
  ),
})

export type GeoIndexParams = Schema.Schema.Type<typeof GeoIndexParamsSchema>

export const TextIndexTypeSchema = Schema.Literal('text')

export type TextIndexType = Schema.Schema.Type<typeof TextIndexTypeSchema>

export const TokenizerTypeSchema = Schema.Literals([
  'prefix',
  'whitespace',
  'word',
  'multilingual',
  'code',
])

export type TokenizerType = Schema.Schema.Type<typeof TokenizerTypeSchema>

export const LanguageSchema = Schema.Literals([
  'arabic',
  'azerbaijani',
  'basque',
  'bengali',
  'catalan',
  'chinese',
  'danish',
  'dutch',
  'english',
  'finnish',
  'french',
  'german',
  'greek',
  'hebrew',
  'hinglish',
  'hungarian',
  'indonesian',
  'italian',
  'japanese',
  'kazakh',
  'nepali',
  'norwegian',
  'portuguese',
  'romanian',
  'russian',
  'slovene',
  'spanish',
  'swedish',
  'tajik',
  'turkish',
])

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const StopwordsSetSchema = Schema.Struct({
  languages: Schema.optionalKey(
    Schema.NullOr(Schema.Array(LanguageSchema).check(Schema.isUnique())).annotate({
      description:
        'Set of languages to use for stopwords. Multiple pre-defined lists of stopwords can be combined.',
    }),
  ),
  custom: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
      description: 'Custom stopwords set. Will be merged with the languages set.',
    }),
  ),
})

export type StopwordsSet = Schema.Schema.Type<typeof StopwordsSetSchema>

export const StopwordsInterfaceSchema = Schema.Union([LanguageSchema, StopwordsSetSchema])

export type StopwordsInterface = Schema.Schema.Type<typeof StopwordsInterfaceSchema>

export const SnowballSchema = Schema.Literal('snowball')

export type Snowball = Schema.Schema.Type<typeof SnowballSchema>

export const SnowballLanguageSchema = Schema.Literals([
  'arabic',
  'armenian',
  'danish',
  'dutch',
  'english',
  'finnish',
  'french',
  'german',
  'greek',
  'hungarian',
  'italian',
  'norwegian',
  'portuguese',
  'romanian',
  'russian',
  'spanish',
  'swedish',
  'tamil',
  'turkish',
]).annotate({ description: 'Languages supported by snowball stemmer.' })

export type SnowballLanguage = Schema.Schema.Type<typeof SnowballLanguageSchema>

export const SnowballParamsSchema = Schema.Struct({
  type: SnowballSchema,
  language: SnowballLanguageSchema,
})

export type SnowballParams = Schema.Schema.Type<typeof SnowballParamsSchema>

export const NoStemmerSchema = Schema.Literal('none').annotate({
  description: 'Tag selecting the explicit "no stemming" algorithm.',
})

export type NoStemmer = Schema.Schema.Type<typeof NoStemmerSchema>

export const DisabledStemmerParamsSchema = Schema.Struct({ type: NoStemmerSchema })

export type DisabledStemmerParams = Schema.Schema.Type<typeof DisabledStemmerParamsSchema>

export const StemmingAlgorithmSchema = Schema.Union([
  SnowballParamsSchema,
  DisabledStemmerParamsSchema,
]).annotate({ description: 'Different stemming algorithms with their configs.' })

export type StemmingAlgorithm = Schema.Schema.Type<typeof StemmingAlgorithmSchema>

export const TextScoringTypeSchema = Schema.Literal('bm25').annotate({
  description: 'How a text index ranks documents.',
})

export type TextScoringType = Schema.Schema.Type<typeof TextScoringTypeSchema>

export const TextScoringParamsSchema = Schema.Struct({ type: TextScoringTypeSchema }).annotate({
  description:
    'Parameters of ranking over a text index. The index records the length of each document, which BM25 normalizes by. `k1` and `b` are set per query.',
})

export type TextScoringParams = Schema.Schema.Type<typeof TextScoringParamsSchema>

export const TextScoringInterfaceSchema = Schema.Union([
  Schema.Boolean,
  TextScoringParamsSchema,
]).annotate({
  description:
    'BM25 scoring for a text index: `true` for the default parameters, `false` to disable it, or the parameters themselves.',
})

export type TextScoringInterface = Schema.Schema.Type<typeof TextScoringInterfaceSchema>

export const TextIndexParamsSchema = Schema.Struct({
  type: TextIndexTypeSchema,
  tokenizer: Schema.optionalKey(TokenizerTypeSchema),
  min_token_len: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Minimum characters to be tokenized.',
    }),
  ),
  max_token_len: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Maximum characters to be tokenized.',
    }),
  ),
  lowercase: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'If true, lowercase all tokens. Default: true.',
    }),
  ),
  ascii_folding: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default: false.',
    }),
  ),
  phrase_matching: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'If true, support phrase matching. Default: false.',
    }),
  ),
  stopwords: Schema.optionalKey(
    Schema.Union([StopwordsInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Ignore this set of tokens. Can select from predefined languages and/or provide a custom set.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  stemmer: Schema.optionalKey(
    Schema.Union([StemmingAlgorithmSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Algorithm for stemming. Default: disabled.',
    }),
  ),
  enable_hnsw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    }),
  ),
  scoring: Schema.optionalKey(
    Schema.Union([TextScoringInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Enable ranking points by BM25 over this field; `true` for the defaults. Changing it rebuilds the index. Default: disabled.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].title`. The field must be inside the array's elements. Every query on the field, not only nested filters, treats each element as its own document: a condition matches a point when a single element matches it, and BM25 scores elements separately. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    }),
  ),
})

export type TextIndexParams = Schema.Schema.Type<typeof TextIndexParamsSchema>

export const BoolIndexTypeSchema = Schema.Literal('bool')

export type BoolIndexType = Schema.Schema.Type<typeof BoolIndexTypeSchema>

export const BoolIndexParamsSchema = Schema.Struct({
  type: BoolIndexTypeSchema,
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    }),
  ),
})

export type BoolIndexParams = Schema.Schema.Type<typeof BoolIndexParamsSchema>

export const DatetimeIndexTypeSchema = Schema.Literal('datetime')

export type DatetimeIndexType = Schema.Schema.Type<typeof DatetimeIndexTypeSchema>

export const DatetimeIndexParamsSchema = Schema.Struct({
  type: DatetimeIndexTypeSchema,
  is_principal: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    }),
  ),
})

export type DatetimeIndexParams = Schema.Schema.Type<typeof DatetimeIndexParamsSchema>

export const UuidIndexTypeSchema = Schema.Literal('uuid')

export type UuidIndexType = Schema.Schema.Type<typeof UuidIndexTypeSchema>

export const UuidIndexParamsSchema = Schema.Struct({
  type: UuidIndexTypeSchema,
  is_tenant: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'If true - used for tenant optimization.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    }),
  ),
})

export type UuidIndexParams = Schema.Schema.Type<typeof UuidIndexParamsSchema>

export const PayloadSchemaParamsSchema = Schema.Union([
  KeywordIndexParamsSchema,
  IntegerIndexParamsSchema,
  FloatIndexParamsSchema,
  GeoIndexParamsSchema,
  TextIndexParamsSchema,
  BoolIndexParamsSchema,
  DatetimeIndexParamsSchema,
  UuidIndexParamsSchema,
]).annotate({ description: 'Payload type with parameters' })

export type PayloadSchemaParams = Schema.Schema.Type<typeof PayloadSchemaParamsSchema>

export const PayloadIndexInfoSchema = Schema.Struct({
  data_type: PayloadSchemaTypeSchema,
  params: Schema.optionalKey(
    Schema.Union([PayloadSchemaParamsSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  points: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of points indexed with this index',
  }),
}).annotate({ description: 'Display payload field type & index information' })

export type PayloadIndexInfo = Schema.Schema.Type<typeof PayloadIndexInfoSchema>

export const UpdateQueueInfoSchema = Schema.Struct({
  length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of elements in the queue',
  }),
  deferred_points: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
    }),
  ),
})

export type UpdateQueueInfo = Schema.Schema.Type<typeof UpdateQueueInfoSchema>

export const CollectionInfoSchema = Schema.Struct({
  status: CollectionStatusSchema,
  optimizer_status: OptimizersStatusSchema,
  warnings: Schema.optionalKey(
    Schema.Array(CollectionWarningSchema).annotate({
      description: 'Warnings related to the collection',
    }),
  ),
  indexed_vectors_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Approximate number of indexed vectors in the collection. Indexed vectors in large segments are faster to query, as it is stored in a specialized vector index.',
    }),
  ),
  points_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Approximate number of points (vectors + payloads) in collection. Each point could be accessed by unique id.',
    }),
  ),
  segments_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Number of segments in collection. Each segment has independent vector as payload indexes',
  }),
  config: CollectionConfigSchema,
  payload_schema: Schema.Record(Schema.String, PayloadIndexInfoSchema).annotate({
    description: 'Types of stored payload',
  }),
  update_queue: Schema.optionalKey(
    Schema.Union([UpdateQueueInfoSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Update queue info',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Time of the collection creation. Absent for collections created before Qdrant started recording it.',
    }),
  ),
}).annotate({ description: 'Current statistics and configuration of the collection' })

export type CollectionInfo = Schema.Schema.Type<typeof CollectionInfoSchema>

export const ShardKeySchema = Schema.Union([
  Schema.String.annotate({ jsonSchemaExamples: ['region_1'] }),
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ jsonSchemaExamples: [12] }),
])

export type ShardKey = Schema.Schema.Type<typeof ShardKeySchema>

export const ShardKeyWithFallbackSchema = Schema.Struct({
  target: ShardKeySchema,
  fallback: ShardKeySchema,
})

export type ShardKeyWithFallback = Schema.Schema.Type<typeof ShardKeyWithFallbackSchema>

export const ShardKeySelectorSchema = Schema.Union([
  ShardKeySchema,
  Schema.Array(ShardKeySchema),
  ShardKeyWithFallbackSchema,
])

export type ShardKeySelector = Schema.Schema.Type<typeof ShardKeySelectorSchema>

export const ExtendedPointIdSchema = Schema.Union([
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ jsonSchemaExamples: [42] }),
  Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
  }),
]).annotate({ description: 'Type, used for specifying point ID in user interface' })

export type ExtendedPointId = Schema.Schema.Type<typeof ExtendedPointIdSchema>

export const PayloadSelectorIncludeSchema = Schema.StructWithRest(
  Schema.Struct({
    include: Schema.Array(Schema.String).annotate({
      description: 'Only include this payload keys',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['include'].includes(key))))

export type PayloadSelectorInclude = Schema.Schema.Type<typeof PayloadSelectorIncludeSchema>

export const PayloadSelectorExcludeSchema = Schema.StructWithRest(
  Schema.Struct({
    exclude: Schema.Array(Schema.String).annotate({
      description: 'Exclude this fields from returning payload',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['exclude'].includes(key))))

export type PayloadSelectorExclude = Schema.Schema.Type<typeof PayloadSelectorExcludeSchema>

export const PayloadSelectorSchema = Schema.Union([
  PayloadSelectorIncludeSchema,
  PayloadSelectorExcludeSchema,
]).annotate({ description: 'Specifies how to treat payload selector' })

export type PayloadSelector = Schema.Schema.Type<typeof PayloadSelectorSchema>

export const WithPayloadInterfaceSchema = Schema.Union([
  Schema.Boolean.annotate({
    description: 'If `true` - return all payload, If `false` - do not return payload',
  }),
  Schema.Array(Schema.String).annotate({ description: 'Specify which fields to return' }),
  PayloadSelectorSchema,
]).annotate({ description: 'Options for specifying which payload to include or not' })

export type WithPayloadInterface = Schema.Schema.Type<typeof WithPayloadInterfaceSchema>

export const WithVectorSchema = Schema.Union([
  Schema.Boolean.annotate({
    description: 'If `true` - return all vector, If `false` - do not return vector',
  }),
  Schema.Array(Schema.String).annotate({ description: 'Specify which vector to return' }),
]).annotate({ description: 'Options for specifying which vector to include' })

export type WithVector = Schema.Schema.Type<typeof WithVectorSchema>

export const PointRequestSchema = Schema.Struct({
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    }),
  ),
  ids: Schema.Array(ExtendedPointIdSchema).annotate({ description: 'Look for points with ids' }),
  with_payload: Schema.optionalKey(
    Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Select which payload to return with the response. Default is true.',
    }),
  ),
  with_vector: Schema.optionalKey(WithVectorSchema),
})

export type PointRequest = Schema.Schema.Type<typeof PointRequestSchema>

export const SparseVectorSchema = Schema.Struct({
  indices: Schema.Array(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  ).annotate({ description: 'Indices must be unique' }),
  values: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({ description: 'Values and indices must be the same length' }),
}).annotate({ description: 'Sparse vector structure' })

export type SparseVector = Schema.Schema.Type<typeof SparseVectorSchema>

export const VectorOutputSchema = Schema.Union([
  Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  SparseVectorSchema,
  Schema.Array(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
]).annotate({ description: 'Vector Data stored in Point' })

export type VectorOutput = Schema.Schema.Type<typeof VectorOutputSchema>

export const VectorStructOutputSchema = Schema.Union([
  Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({ jsonSchemaExamples: [[0.875, 0.140625, 0.897599995136261]] }),
  Schema.Array(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ).annotate({
    jsonSchemaExamples: [
      [
        [0.875, 0.140625, 0.11020000278949738],
        [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
        [0.6209999918937683, 0.42187801003456116, 0.9375],
      ],
    ],
  }),
  Schema.Record(Schema.String, VectorOutputSchema).annotate({
    jsonSchemaExamples: [{ 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] }],
  }),
]).annotate({ description: 'Vector data stored in Point' })

export type VectorStructOutput = Schema.Schema.Type<typeof VectorStructOutputSchema>

export const OrderValueSchema = Schema.Union([
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [42] }),
  Schema.Number.annotate({ jsonSchemaExamples: [42.5] }),
])

export type OrderValue = Schema.Schema.Type<typeof OrderValueSchema>

export const RecordSchema = Schema.Struct({
  id: ExtendedPointIdSchema,
  payload: Schema.optionalKey(
    Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Payload - values assigned to the point',
    }),
  ),
  vector: Schema.optionalKey(
    Schema.Union([VectorStructOutputSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Vector of the point',
    }),
  ),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Shard Key',
    }),
  ),
  order_value: Schema.optionalKey(Schema.Union([OrderValueSchema, Schema.NullOr(Schema.Unknown)])),
}).annotate({ description: 'Point data' })

export type Record = Schema.Schema.Type<typeof RecordSchema>

export const ScoredPointSchema = Schema.Struct({
  id: ExtendedPointIdSchema,
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Point version', jsonSchemaExamples: [3] }),
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'Points vector distance to the query vector',
    jsonSchemaExamples: [0.75],
  }),
  payload: Schema.optionalKey(
    Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Payload - values assigned to the point',
    }),
  ),
  vector: Schema.optionalKey(
    Schema.Union([VectorStructOutputSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Vector of the point',
    }),
  ),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Shard Key',
    }),
  ),
  order_value: Schema.optionalKey(
    Schema.Union([OrderValueSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Order-by value',
    }),
  ),
}).annotate({ description: 'Search result' })

export type ScoredPoint = Schema.Schema.Type<typeof ScoredPointSchema>

export const UpdateStatusSchema = Schema.Literals([
  'acknowledged',
  'completed',
  'wait_timeout',
]).annotate({
  description:
    '`Acknowledged` - Request is saved to WAL and will be process in a queue. `Completed` - Request is completed, changes are actual. `WaitTimeout` - Request is waiting for timeout.',
})

export type UpdateStatus = Schema.Schema.Type<typeof UpdateStatusSchema>

export const UpdateResultSchema = Schema.Struct({
  operation_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ description: 'Sequential number of the operation' }),
  ),
  status: UpdateStatusSchema,
})

export type UpdateResult = Schema.Schema.Type<typeof UpdateResultSchema>

export const ValueVariantsSchema = Schema.Union([
  Schema.String,
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  Schema.Boolean,
])

export type ValueVariants = Schema.Schema.Type<typeof ValueVariantsSchema>

export const MatchValueSchema = Schema.Struct({ value: ValueVariantsSchema }).annotate({
  description: 'Exact match of the given value',
})

export type MatchValue = Schema.Schema.Type<typeof MatchValueSchema>

export const MatchTextSchema = Schema.Struct({ text: Schema.String }).annotate({
  description: 'Full-text match of the strings.',
})

export type MatchText = Schema.Schema.Type<typeof MatchTextSchema>

export const MatchTextAnySchema = Schema.Struct({ text_any: Schema.String }).annotate({
  description: 'Full-text match of at least one token of the string.',
})

export type MatchTextAny = Schema.Schema.Type<typeof MatchTextAnySchema>

export const MatchPhraseSchema = Schema.Struct({ phrase: Schema.String }).annotate({
  description: 'Full-text phrase match of the string.',
})

export type MatchPhrase = Schema.Schema.Type<typeof MatchPhraseSchema>

export const MatchPrefixSchema = Schema.Struct({ prefix: Schema.String }).annotate({
  description:
    'Match keyword values that start with the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword matching. Served efficiently by a keyword index created with the `prefix` option.',
})

export type MatchPrefix = Schema.Schema.Type<typeof MatchPrefixSchema>

export const MatchSubstringSchema = Schema.Struct({ substring: Schema.String }).annotate({
  description:
    'Match keyword values that contain the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword and prefix matching. Served by a keyword index with the `prefix` option, through a scan of its key dictionary; without one, falls back to reading the payload.',
})

export type MatchSubstring = Schema.Schema.Type<typeof MatchSubstringSchema>

export const AnyVariantsSchema = Schema.Union([
  Schema.Array(Schema.String).check(Schema.isUnique()),
  Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).check(Schema.isUnique()),
])

export type AnyVariants = Schema.Schema.Type<typeof AnyVariantsSchema>

export const MatchAnySchema = Schema.Struct({ any: AnyVariantsSchema }).annotate({
  description: 'Exact match on any of the given values',
})

export type MatchAny = Schema.Schema.Type<typeof MatchAnySchema>

export const MatchExceptSchema = Schema.Struct({ except: AnyVariantsSchema }).annotate({
  description: 'Should have at least one value not matching the any given values',
})

export type MatchExcept = Schema.Schema.Type<typeof MatchExceptSchema>

export const MatchSchema = Schema.Union([
  MatchValueSchema,
  MatchTextSchema,
  MatchTextAnySchema,
  MatchPhraseSchema,
  MatchPrefixSchema,
  MatchSubstringSchema,
  MatchAnySchema,
  MatchExceptSchema,
]).annotate({ description: 'Match filter request' })

export type Match = Schema.Schema.Type<typeof MatchSchema>

export const RangeSchema = Schema.Struct({
  lt: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'point.key < range.lt' }),
  ),
  gt: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'point.key > range.gt' }),
  ),
  gte: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'point.key >= range.gte' }),
  ),
  lte: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'point.key <= range.lte' }),
  ),
}).annotate({ description: 'Range filter request' })

export type Range = Schema.Schema.Type<typeof RangeSchema>

export const DatetimeRangeSchema = Schema.Struct({
  lt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'point.key < range.lt' }),
  ),
  gt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'point.key > range.gt' }),
  ),
  gte: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'point.key >= range.gte' }),
  ),
  lte: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'point.key <= range.lte' }),
  ),
}).annotate({ description: 'Range filter request' })

export type DatetimeRange = Schema.Schema.Type<typeof DatetimeRangeSchema>

export const RangeInterfaceSchema = Schema.Union([RangeSchema, DatetimeRangeSchema])

export type RangeInterface = Schema.Schema.Type<typeof RangeInterfaceSchema>

export const GeoPointSchema = Schema.Struct({ lon: Schema.Number, lat: Schema.Number }).annotate({
  description: 'Geo point payload schema',
})

export type GeoPoint = Schema.Schema.Type<typeof GeoPointSchema>

export const GeoBoundingBoxSchema = Schema.Struct({
  top_left: GeoPointSchema,
  bottom_right: GeoPointSchema,
}).annotate({
  description:
    'Geo filter request\n\nMatches coordinates inside the rectangle, described by coordinates of lop-left and bottom-right edges',
})

export type GeoBoundingBox = Schema.Schema.Type<typeof GeoBoundingBoxSchema>

export const GeoRadiusSchema = Schema.Struct({
  center: GeoPointSchema,
  radius: Schema.Number.annotate({ description: 'Radius of the area in meters' }),
}).annotate({
  description:
    'Geo filter request\n\nMatches coordinates inside the circle of `radius` and center with coordinates `center`',
})

export type GeoRadius = Schema.Schema.Type<typeof GeoRadiusSchema>

export const GeoLineStringSchema = Schema.Struct({ points: Schema.Array(GeoPointSchema) }).annotate(
  { description: 'Ordered sequence of GeoPoints representing the line' },
)

export type GeoLineString = Schema.Schema.Type<typeof GeoLineStringSchema>

export const GeoPolygonSchema = Schema.Struct({
  exterior: GeoLineStringSchema,
  interiors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(GeoLineStringSchema)).annotate({
      description:
        'Interior lines (if present) bound holes within the surface each GeoLineString must consist of a minimum of 4 points, and the first and last points must be the same.',
    }),
  ),
}).annotate({
  description:
    'Geo filter request\n\nMatches coordinates inside the polygon, defined by `exterior` and `interiors`',
})

export type GeoPolygon = Schema.Schema.Type<typeof GeoPolygonSchema>

export const ValuesCountSchema = Schema.Struct({
  lt: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'point.key.length() < values_count.lt',
    }),
  ),
  gt: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'point.key.length() > values_count.gt',
    }),
  ),
  gte: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'point.key.length() >= values_count.gte',
    }),
  ),
  lte: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'point.key.length() <= values_count.lte',
    }),
  ),
}).annotate({ description: 'Values count filter request' })

export type ValuesCount = Schema.Schema.Type<typeof ValuesCountSchema>

export const FieldConditionSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Payload key' }),
  match: Schema.optionalKey(
    Schema.Union([MatchSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Check if point has field with a given value',
    }),
  ),
  range: Schema.optionalKey(
    Schema.Union([RangeInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Check if points value lies in a given range',
    }),
  ),
  geo_bounding_box: Schema.optionalKey(
    Schema.Union([GeoBoundingBoxSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Check if points geolocation lies in a given area',
    }),
  ),
  geo_radius: Schema.optionalKey(
    Schema.Union([GeoRadiusSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Check if geo point is within a given radius',
    }),
  ),
  geo_polygon: Schema.optionalKey(
    Schema.Union([GeoPolygonSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Check if geo point is within a given polygon',
    }),
  ),
  values_count: Schema.optionalKey(
    Schema.Union([ValuesCountSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Check number of values of the field',
    }),
  ),
  is_empty: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Check that the field is empty, alternative syntax for `is_empty: "field_name"`',
    }),
  ),
  is_null: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Check that the field is null, alternative syntax for `is_null: "field_name"`',
    }),
  ),
}).annotate({ description: 'All possible payload filtering conditions' })

export type FieldCondition = Schema.Schema.Type<typeof FieldConditionSchema>

export const PayloadFieldSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Payload field name' }),
}).annotate({ description: 'Payload field' })

export type PayloadField = Schema.Schema.Type<typeof PayloadFieldSchema>

export const IsEmptyConditionSchema = Schema.Struct({ is_empty: PayloadFieldSchema }).annotate({
  description: 'Select points with empty payload for a specified field',
})

export type IsEmptyCondition = Schema.Schema.Type<typeof IsEmptyConditionSchema>

export const IsNullConditionSchema = Schema.Struct({ is_null: PayloadFieldSchema }).annotate({
  description: 'Select points with null payload for a specified field',
})

export type IsNullCondition = Schema.Schema.Type<typeof IsNullConditionSchema>

export const HasIdConditionSchema = Schema.Struct({
  has_id: Schema.Array(ExtendedPointIdSchema).check(Schema.isUnique()),
}).annotate({ description: 'ID-based filtering condition' })

export type HasIdCondition = Schema.Schema.Type<typeof HasIdConditionSchema>

export const HasVectorConditionSchema = Schema.Struct({ has_vector: Schema.String }).annotate({
  description: 'Filter points which have specific vector assigned',
})

export type HasVectorCondition = Schema.Schema.Type<typeof HasVectorConditionSchema>

export const SliceSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Total number of disjoint slices the id space is split into',
  }),
  index: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Which slice to select, must be in `0..total`',
  }),
}).annotate({
  description:
    'One of `total` disjoint deterministic slices of the id space.\n\nA point belongs to the slice iff `hash(id) % total == index`, where `hash` is SipHash-2-4 with a zero key over the canonical id bytes: 8 little-endian bytes for numeric ids, the 16 RFC 4122 bytes for UUIDs. For a fixed `total`, slices `0..total` are disjoint and together cover all points; membership is uniform regardless of the id scheme and stable across queries, segments, platforms and Qdrant versions.\n\nSlices with different `total` values are correlated (same hash, no salt): e.g. slice `0` of `total: 4` is a strict subset of slice `0` of `total: 2`. This keeps a smaller sample contained in a larger one.',
})

export type Slice = Schema.Schema.Type<typeof SliceSchema>

export const SliceConditionSchema = Schema.Struct({ slice: SliceSchema }).annotate({
  description:
    'Select points that fall into one of `total` disjoint deterministic slices of the id space, for parallel scans and reproducible sampling.',
})

export type SliceCondition = Schema.Schema.Type<typeof SliceConditionSchema>

type FilterType = {
  should?:
    | Schema.Schema.Type<typeof ConditionSchema>
    | readonly Schema.Schema.Type<typeof ConditionSchema>[]
    | ({ [key: string]: unknown } | null)
  min_should?: Schema.Schema.Type<typeof MinShouldSchema> | ({ [key: string]: unknown } | null)
  must?:
    | Schema.Schema.Type<typeof ConditionSchema>
    | readonly Schema.Schema.Type<typeof ConditionSchema>[]
    | ({ [key: string]: unknown } | null)
  must_not?:
    | Schema.Schema.Type<typeof ConditionSchema>
    | readonly Schema.Schema.Type<typeof ConditionSchema>[]
    | ({ [key: string]: unknown } | null)
}

export const FilterSchema: Schema.Codec<FilterType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    should: Schema.optionalKey(
      Schema.Union([
        Schema.suspend(() => ConditionSchema),
        Schema.Array(Schema.suspend(() => ConditionSchema)),
        Schema.NullOr(Schema.Unknown),
      ]).annotate({ description: 'At least one of those conditions should match' }),
    ),
    min_should: Schema.optionalKey(
      Schema.Union([Schema.suspend(() => MinShouldSchema), Schema.NullOr(Schema.Unknown)]).annotate(
        { description: 'At least minimum amount of given conditions should match' },
      ),
    ),
    must: Schema.optionalKey(
      Schema.Union([
        Schema.suspend(() => ConditionSchema),
        Schema.Array(Schema.suspend(() => ConditionSchema)),
        Schema.NullOr(Schema.Unknown),
      ]).annotate({ description: 'All conditions must match' }),
    ),
    must_not: Schema.optionalKey(
      Schema.Union([
        Schema.suspend(() => ConditionSchema),
        Schema.Array(Schema.suspend(() => ConditionSchema)),
        Schema.NullOr(Schema.Unknown),
      ]).annotate({ description: 'All conditions must NOT match' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['should', 'min_should', 'must', 'must_not'].includes(key)),
  ),
)

export type Filter = Schema.Schema.Type<typeof FilterSchema>

type ConditionType =
  | Schema.Schema.Type<typeof FieldConditionSchema>
  | Schema.Schema.Type<typeof IsEmptyConditionSchema>
  | Schema.Schema.Type<typeof IsNullConditionSchema>
  | Schema.Schema.Type<typeof HasIdConditionSchema>
  | Schema.Schema.Type<typeof HasVectorConditionSchema>
  | Schema.Schema.Type<typeof SliceConditionSchema>
  | Schema.Schema.Type<typeof NestedConditionSchema>
  | Schema.Schema.Type<typeof FilterSchema>

export const ConditionSchema: Schema.Codec<ConditionType, unknown> = Schema.Union([
  FieldConditionSchema,
  IsEmptyConditionSchema,
  IsNullConditionSchema,
  HasIdConditionSchema,
  HasVectorConditionSchema,
  SliceConditionSchema,
  Schema.suspend(() => NestedConditionSchema),
  Schema.suspend(() => FilterSchema),
])

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

type NestedConditionType = { nested: Schema.Schema.Type<typeof NestedSchema> }

export const NestedConditionSchema: Schema.Codec<NestedConditionType, unknown> = Schema.Struct({
  nested: Schema.suspend(() => NestedSchema),
})

export type NestedCondition = Schema.Schema.Type<typeof NestedConditionSchema>

type NestedType = { key: string; filter: Schema.Schema.Type<typeof FilterSchema> }

export const NestedSchema: Schema.Codec<NestedType, unknown> = Schema.Struct({
  key: Schema.String,
  filter: Schema.suspend(() => FilterSchema),
}).annotate({ description: 'Select points with payload for a specified nested field' })

export type Nested = Schema.Schema.Type<typeof NestedSchema>

type MinShouldType = {
  conditions: readonly Schema.Schema.Type<typeof ConditionSchema>[]
  min_count: number
}

export const MinShouldSchema: Schema.Codec<MinShouldType, unknown> = Schema.Struct({
  conditions: Schema.Array(Schema.suspend(() => ConditionSchema)),
  min_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
})

export type MinShould = Schema.Schema.Type<typeof MinShouldSchema>

export const DirectionSchema = Schema.Literals(['asc', 'desc'])

export type Direction = Schema.Schema.Type<typeof DirectionSchema>

export const StartFromSchema = Schema.Union([
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  Schema.Number,
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
])

export type StartFrom = Schema.Schema.Type<typeof StartFromSchema>

export const OrderBySchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Payload key to order by' }),
  direction: Schema.optionalKey(
    Schema.Union([DirectionSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Direction of ordering: `asc` or `desc`. Default is ascending.',
    }),
  ),
  start_from: Schema.optionalKey(
    Schema.Union([StartFromSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Which payload value to start scrolling from. Default is the lowest value for `asc` and the highest for `desc`',
    }),
  ),
})

export type OrderBy = Schema.Schema.Type<typeof OrderBySchema>

export const OrderByInterfaceSchema = Schema.Union([Schema.String, OrderBySchema])

export type OrderByInterface = Schema.Schema.Type<typeof OrderByInterfaceSchema>

export const ScrollRequestSchema = Schema.Struct({
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Union([ExtendedPointIdSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Start ID to read points from.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Page size. Default: 10',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Look only for points which satisfies this conditions. If not provided - all points.',
    }),
  ),
  with_payload: Schema.optionalKey(
    Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Select which payload to return with the response. Default is true.',
    }),
  ),
  with_vector: Schema.optionalKey(WithVectorSchema),
  order_by: Schema.optionalKey(
    Schema.Union([OrderByInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Order the records by a payload field.',
    }),
  ),
}).annotate({
  description: 'Scroll request - paginate over all points which matches given condition',
})

export type ScrollRequest = Schema.Schema.Type<typeof ScrollRequestSchema>

export const ScrollResultSchema = Schema.Struct({
  points: Schema.Array(RecordSchema).annotate({
    description: 'List of retrieved points',
    jsonSchemaExamples: [
      [
        {
          id: 40,
          payload: { city: 'London', color: 'green' },
          vector: [0.875, 0.140625, 0.897599995136261],
          shard_key: 'region_1',
        },
        {
          id: 41,
          payload: { city: 'Paris', color: 'red' },
          vector: [0.75, 0.640625, 0.8945000171661377],
          shard_key: 'region_1',
        },
      ],
    ],
  }),
  next_page_offset: Schema.optionalKey(
    Schema.Union([ExtendedPointIdSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Offset which should be used to retrieve a next page result',
    }),
  ),
}).annotate({ description: 'Result of the points read request' })

export type ScrollResult = Schema.Schema.Type<typeof ScrollResultSchema>

export const WalConfigDiffSchema = Schema.Struct({
  wal_capacity_mb: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Size of a single WAL segment in MB',
    }),
  ),
  wal_segments_ahead: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Number of WAL segments to create ahead of actually used ones',
    }),
  ),
  wal_retain_closed: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Number of closed WAL segments to retain',
    }),
  ),
})

export type WalConfigDiff = Schema.Schema.Type<typeof WalConfigDiffSchema>

export const MaxOptimizationThreadsSettingSchema = Schema.Literal('auto')

export type MaxOptimizationThreadsSetting = Schema.Schema.Type<
  typeof MaxOptimizationThreadsSettingSchema
>

export const MaxOptimizationThreadsSchema = Schema.Union([
  MaxOptimizationThreadsSettingSchema,
  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
])

export type MaxOptimizationThreads = Schema.Schema.Type<typeof MaxOptimizationThreadsSchema>

export const OptimizersConfigDiffSchema = Schema.Struct({
  deleted_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
    }),
  ),
  vacuum_min_vector_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100))).annotate(
      {
        description:
          'The minimal number of vectors in a segment, required to perform segment optimization',
      },
    ),
  ),
  default_segment_number: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads If `default_segment_number = 0`, will be automatically selected by the number of available CPUs',
    }),
  ),
  max_segment_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexation speed have more priority for your - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256',
    }),
  ),
  memmap_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`.\n\nNote: 1Kb = 1 vector of size 256\n\nDeprecated since Qdrant 1.15.0',
      jsonSchemaDeprecated: true,
    }),
  ),
  indexing_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 20,000, based on <https://github.com/google-research/google-research/blob/master/scann/docs/algorithms.md>.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
    }),
  ),
  flush_interval_sec: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ description: 'Minimum interval between forced flushes.' }),
  ),
  max_optimization_threads: Schema.optionalKey(
    Schema.Union([MaxOptimizationThreadsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If "auto" - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
    }),
  ),
  prevent_unoptimized: Schema.NullOr(Schema.Boolean)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
    }),
})

export type OptimizersConfigDiff = Schema.Schema.Type<typeof OptimizersConfigDiffSchema>

export const StrictModeMultivectorSchema = Schema.Struct({
  max_vectors: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max number of vectors in a multivector',
    }),
  ),
})

export type StrictModeMultivector = Schema.Schema.Type<typeof StrictModeMultivectorSchema>

export const StrictModeMultivectorConfigSchema = Schema.Record(
  Schema.String,
  StrictModeMultivectorSchema,
)

export type StrictModeMultivectorConfig = Schema.Schema.Type<
  typeof StrictModeMultivectorConfigSchema
>

export const StrictModeSparseSchema = Schema.Struct({
  max_length: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max length of sparse vector',
    }),
  ),
})

export type StrictModeSparse = Schema.Schema.Type<typeof StrictModeSparseSchema>

export const StrictModeSparseConfigSchema = Schema.Record(Schema.String, StrictModeSparseSchema)

export type StrictModeSparseConfig = Schema.Schema.Type<typeof StrictModeSparseConfigSchema>

export const StrictModeConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether strict mode is enabled for a collection or not.',
    }),
  ),
  max_query_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
    }),
  ),
  max_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max allowed `timeout` parameter.',
    }),
  ),
  unindexed_filtering_retrieve: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
    }),
  ),
  unindexed_filtering_update: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
    }),
  ),
  require_tenant_filter: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
    }),
  ),
  search_max_hnsw_ef: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max HNSW ef value allowed in search parameters.',
    }),
  ),
  search_allow_exact: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether exact search is allowed.' }),
  ),
  search_max_oversampling: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Max oversampling value allowed in search.',
    }),
  ),
  upsert_max_batchsize: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max batchsize when upserting',
    }),
  ),
  search_max_batchsize: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max batchsize when searching',
    }),
  ),
  max_collection_vector_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max size of a collections vector storage in bytes, ignoring replicas.',
    }),
  ),
  read_rate_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max number of read operations per minute per replica',
    }),
  ),
  write_rate_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max number of write operations per minute per replica',
    }),
  ),
  max_collection_payload_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max size of a collections payload storage in bytes',
    }),
  ),
  max_points_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max number of points estimated in a collection',
    }),
  ),
  filter_max_conditions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max conditions a filter can have.',
    }),
  ),
  condition_max_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max size of a condition, eg. items in `MatchAny`.',
    }),
  ),
  multivector_config: Schema.optionalKey(
    Schema.Union([StrictModeMultivectorConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Multivector strict mode configuration',
    }),
  ),
  sparse_config: Schema.optionalKey(
    Schema.Union([StrictModeSparseConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Sparse vector strict mode configuration',
    }),
  ),
  max_payload_index_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Max number of payload indexes in a collection',
    }),
  ),
  max_resident_memory_percent: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'Deprecated: use the node-wide quota config (`PUT /quotas`) instead, which caps the same resource for every collection. Scheduled for removal in 1.21.\n\nReject memory-consuming update operations (e.g. upsert, set payload) when the process resident memory exceeds this percentage of total system memory (or cgroup limit). Value in [1, 100]. Memory is a node-wide resource, so this only tightens the quota for one collection; it cannot lift it. Delete operations are not affected, so callers can still free memory.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type StrictModeConfig = Schema.Schema.Type<typeof StrictModeConfigSchema>

export const CreateCollectionSchema = Schema.Struct({
  vectors: Schema.optionalKey(VectorsConfigSchema),
  shard_number: Schema.NullOr(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
    }),
  sharding_method: Schema.Union([ShardingMethodSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
    }),
  replication_factor: Schema.NullOr(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Number of shards replicas. Default is 1 Minimum is 1' }),
  write_consistency_factor: Schema.NullOr(
    Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
    }),
  on_disk_payload: Schema.NullOr(Schema.Boolean)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
      jsonSchemaDeprecated: true,
    }),
  payload: Schema.Union([PayloadStorageParamsSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Configuration of the payload storage' }),
  id_tracker: Schema.Union([IdTrackerParamsSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Configuration of the point id tracker' }),
  hnsw_config: Schema.optionalKey(
    Schema.Union([HnswConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Custom params for HNSW index. If none - values from service configuration file are used.',
    }),
  ),
  wal_config: Schema.optionalKey(
    Schema.Union([WalConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Custom params for WAL. If none - values from service configuration file are used.',
    }),
  ),
  optimizers_config: Schema.optionalKey(
    Schema.Union([OptimizersConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Custom params for Optimizers.  If none - values from service configuration file are used.',
    }),
  ),
  quantization_config: Schema.Union([QuantizationConfigSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Quantization parameters. If none - quantization is disabled.' }),
  sparse_vectors: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, SparseVectorParamsSchema)).annotate({
      description: 'Sparse vector data config.',
    }),
  ),
  strict_mode_config: Schema.optionalKey(
    Schema.Union([StrictModeConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Strict-mode config.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
    }),
  ),
}).annotate({
  description: 'Operation for creating new collection and (optionally) specify index params',
})

export type CreateCollection = Schema.Schema.Type<typeof CreateCollectionSchema>

export const DisabledSchema = Schema.Literal('Disabled')

export type Disabled = Schema.Schema.Type<typeof DisabledSchema>

export const QuantizationConfigDiffSchema = Schema.Union([
  ScalarQuantizationSchema,
  ProductQuantizationSchema,
  BinaryQuantizationSchema,
  TurboQuantizationSchema,
  DisabledSchema,
])

export type QuantizationConfigDiff = Schema.Schema.Type<typeof QuantizationConfigDiffSchema>

export const VectorParamsDiffSchema = Schema.Struct({
  hnsw_config: Schema.optionalKey(
    Schema.Union([HnswConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Update params for HNSW index. If empty object - it will be unset.',
    }),
  ),
  quantization_config: Schema.optionalKey(
    Schema.Union([QuantizationConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Update params for quantization. If none - it is left unchanged.',
    }),
  ),
  on_disk: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency',
      jsonSchemaDeprecated: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage.',
    }),
  ),
})

export type VectorParamsDiff = Schema.Schema.Type<typeof VectorParamsDiffSchema>

export const VectorsConfigDiffSchema = Schema.Record(
  Schema.String,
  VectorParamsDiffSchema,
).annotate({
  description:
    'Vector update params for multiple vectors\n\n{ "vector_name": { "hnsw_config": { "m": 8 } } }',
})

export type VectorsConfigDiff = Schema.Schema.Type<typeof VectorsConfigDiffSchema>

export const CollectionParamsDiffSchema = Schema.Struct({
  replication_factor: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
    ).annotate({ description: 'Number of replicas for each shard' }),
  ),
  write_consistency_factor: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
    ).annotate({
      description:
        'Minimal number successful responses from replicas to consider operation successful',
    }),
  ),
  read_fan_out_factor: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description:
        'Fan-out every read request to these many additional remote nodes (and return first available response)',
    }),
  ),
  read_fan_out_delay_ms: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({
      description: 'Delay in milliseconds before sending read requests to remote nodes',
    }),
  ),
  on_disk_payload: Schema.NullOr(Schema.Boolean)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.",
      jsonSchemaDeprecated: true,
    }),
  payload: Schema.optionalKey(
    Schema.Union([PayloadStorageParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Update params of the payload storage. If none - it is left unchanged.',
    }),
  ),
  id_tracker: Schema.optionalKey(
    Schema.Union([IdTrackerParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Update params of the point id tracker. If none - it is left unchanged.',
    }),
  ),
})

export type CollectionParamsDiff = Schema.Schema.Type<typeof CollectionParamsDiffSchema>

export const SparseVectorsConfigSchema = Schema.Record(Schema.String, SparseVectorParamsSchema)

export type SparseVectorsConfig = Schema.Schema.Type<typeof SparseVectorsConfigSchema>

export const UpdateCollectionSchema = Schema.Struct({
  vectors: Schema.optionalKey(
    Schema.Union([VectorsConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
    }),
  ),
  optimizers_config: Schema.optionalKey(
    Schema.Union([OptimizersConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Union([CollectionParamsDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Collection base params. If none - it is left unchanged.',
    }),
  ),
  hnsw_config: Schema.optionalKey(
    Schema.Union([HnswConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'HNSW parameters to update for the collection index. If none - it is left unchanged.',
    }),
  ),
  quantization_config: Schema.Union([QuantizationConfigDiffSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description: 'Quantization parameters to update. If none - it is left unchanged.',
    }),
  sparse_vectors: Schema.optionalKey(
    Schema.Union([SparseVectorsConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Map of sparse vector data parameters to update for each sparse vector.',
    }),
  ),
  strict_mode_config: Schema.optionalKey(
    Schema.Union([StrictModeConfigSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
    }),
  ),
}).annotate({ description: 'Operation for updating parameters of the existing collection' })

export type UpdateCollection = Schema.Schema.Type<typeof UpdateCollectionSchema>

export const CreateAliasSchema = Schema.Struct({
  collection_name: Schema.String,
  alias_name: Schema.String,
}).annotate({
  description:
    'Create alternative name for a collection. Collection will be available under both names for search, retrieve,',
})

export type CreateAlias = Schema.Schema.Type<typeof CreateAliasSchema>

export const CreateAliasOperationSchema = Schema.Struct({ create_alias: CreateAliasSchema })

export type CreateAliasOperation = Schema.Schema.Type<typeof CreateAliasOperationSchema>

export const DeleteAliasSchema = Schema.Struct({ alias_name: Schema.String }).annotate({
  description: 'Delete alias if exists',
})

export type DeleteAlias = Schema.Schema.Type<typeof DeleteAliasSchema>

export const DeleteAliasOperationSchema = Schema.Struct({
  delete_alias: DeleteAliasSchema,
}).annotate({ description: 'Delete alias if exists' })

export type DeleteAliasOperation = Schema.Schema.Type<typeof DeleteAliasOperationSchema>

export const RenameAliasSchema = Schema.Struct({
  old_alias_name: Schema.String,
  new_alias_name: Schema.String,
}).annotate({ description: 'Change alias to a new one' })

export type RenameAlias = Schema.Schema.Type<typeof RenameAliasSchema>

export const RenameAliasOperationSchema = Schema.Struct({
  rename_alias: RenameAliasSchema,
}).annotate({ description: 'Change alias to a new one' })

export type RenameAliasOperation = Schema.Schema.Type<typeof RenameAliasOperationSchema>

export const AliasOperationsSchema = Schema.Union([
  CreateAliasOperationSchema,
  DeleteAliasOperationSchema,
  RenameAliasOperationSchema,
]).annotate({ description: 'Group of all the possible operations related to collection aliases' })

export type AliasOperations = Schema.Schema.Type<typeof AliasOperationsSchema>

export const ChangeAliasesOperationSchema = Schema.Struct({
  actions: Schema.Array(AliasOperationsSchema),
}).annotate({
  description:
    'Operation for performing changes of collection aliases. Alias changes are atomic, meaning that no collection modifications can happen between alias operations.',
})

export type ChangeAliasesOperation = Schema.Schema.Type<typeof ChangeAliasesOperationSchema>

export const PayloadFieldSchemaSchema = Schema.Union([
  PayloadSchemaTypeSchema,
  PayloadSchemaParamsSchema,
])

export type PayloadFieldSchema = Schema.Schema.Type<typeof PayloadFieldSchemaSchema>

export const CreateFieldIndexSchema = Schema.Struct({
  field_name: Schema.String,
  field_schema: Schema.optionalKey(
    Schema.Union([PayloadFieldSchemaSchema, Schema.NullOr(Schema.Unknown)]),
  ),
})

export type CreateFieldIndex = Schema.Schema.Type<typeof CreateFieldIndexSchema>

export const PointIdsListSchema = Schema.Struct({
  points: Schema.Array(ExtendedPointIdSchema),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
})

export type PointIdsList = Schema.Schema.Type<typeof PointIdsListSchema>

export const FilterSelectorSchema = Schema.Struct({
  filter: FilterSchema,
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
})

export type FilterSelector = Schema.Schema.Type<typeof FilterSelectorSchema>

export const PointsSelectorSchema = Schema.Union([PointIdsListSchema, FilterSelectorSchema])

export type PointsSelector = Schema.Schema.Type<typeof PointsSelectorSchema>

export const Bm25ConfigSchema = Schema.Struct({
  k: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1.2))).annotate({
    description:
      'Controls term frequency saturation. Higher values mean term frequency has more impact. Default is 1.2',
  }),
  b: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.75))).annotate({
    description:
      'Controls document length normalization. Ranges from 0 (no normalization) to 1 (full normalization). Higher values mean longer documents have less impact. Default is 0.75.',
  }),
  avg_len: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(256))).annotate({
    description: 'Expected average document length in the collection. Default is 256.',
  }),
  tokenizer: Schema.optionalKey(TokenizerTypeSchema),
  language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Defines which language to use for text preprocessing. This parameter is used to construct default stopwords filter and stemmer. To disable language-specific processing, set `stemmer` to `{"type": "none"}` and configure an empty stopword set. The legacy `"language": "none"` hack is deprecated and may be rejected in a future release. If not specified, English is assumed.',
    }),
  ),
  lowercase: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Lowercase the text before tokenization. Default is `true`.',
    }),
  ),
  ascii_folding: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default is `false`.',
    }),
  ),
  stopwords: Schema.optionalKey(
    Schema.Union([StopwordsInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Configuration of the stopwords filter. Supports list of pre-defined languages and custom stopwords. Default: initialized for specified `language` or English if not specified.',
    }),
  ),
  stemmer: Schema.optionalKey(
    Schema.Union([StemmingAlgorithmSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Configuration of the stemmer. Processes tokens to their root form. Default: initialized Snowball stemmer for specified `language` or English if not specified.',
    }),
  ),
  min_token_len: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Minimum token length to keep. If token is shorter than this, it will be discarded. Default is `None`, which means no minimum length.',
    }),
  ),
  max_token_len: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum token length to keep. If token is longer than this, it will be discarded. Default is `None`, which means no maximum length.',
    }),
  ),
}).annotate({ description: 'Configuration of the local bm25 models.' })

export type Bm25Config = Schema.Schema.Type<typeof Bm25ConfigSchema>

export const DocumentOptionsSchema = Schema.Union([Schema.Unknown, Bm25ConfigSchema]).annotate({
  description:
    'Option variants for text documents. Ether general-purpose options or BM25-specific options. BM25-specific will only take effect if the `qdrant/bm25` is specified as a model.',
})

export type DocumentOptions = Schema.Schema.Type<typeof DocumentOptionsSchema>

export const DocumentSchema = Schema.Struct({
  text: Schema.String.annotate({
    description: 'Text of the document. This field will be used as input for the embedding model.',
    jsonSchemaExamples: ['This is a document text'],
  }),
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Name of the model used to generate the vector. List of available models depends on a provider.',
    jsonSchemaExamples: ['jinaai/jina-embeddings-v2-base-en'],
  }),
  options: Schema.optionalKey(
    Schema.Union([DocumentOptionsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Additional options for the model, will be passed to the inference service as-is. See model cards for available options.',
    }),
  ),
}).annotate({
  description:
    'WARN: Work-in-progress, unimplemented\n\nText document for embedding. Requires inference infrastructure, unimplemented.',
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const ImageSchema = Schema.Struct({
  image: Schema.Unknown.annotate({
    description: 'Image data: base64 encoded image or an URL',
    jsonSchemaExamples: ['https://example.com/image.jpg'],
  }),
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Name of the model used to generate the vector. List of available models depends on a provider.',
    jsonSchemaExamples: ['Qdrant/clip-ViT-B-32-vision'],
  }),
  options: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Parameters for the model Values of the parameters are model-specific',
    }),
  ),
}).annotate({
  description:
    'WARN: Work-in-progress, unimplemented\n\nImage object for embedding. Requires inference infrastructure, unimplemented.',
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const InferenceObjectSchema = Schema.Struct({
  object: Schema.Unknown.annotate({
    description:
      'Arbitrary data, used as input for the embedding model. Used if the model requires more than one input or a custom input.',
  }),
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Name of the model used to generate the vector. List of available models depends on a provider.',
    jsonSchemaExamples: ['jinaai/jina-embeddings-v2-base-en'],
  }),
  options: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Parameters for the model Values of the parameters are model-specific',
    }),
  ),
}).annotate({
  description:
    'WARN: Work-in-progress, unimplemented\n\nCustom object for embedding. Requires inference infrastructure, unimplemented.',
})

export type InferenceObject = Schema.Schema.Type<typeof InferenceObjectSchema>

export const VectorSchema = Schema.Union([
  Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  SparseVectorSchema,
  Schema.Array(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  DocumentSchema,
  ImageSchema,
  InferenceObjectSchema,
]).annotate({
  description:
    'Vector Data Vectors can be described directly with values Or specified with source "objects" for inference',
})

export type Vector = Schema.Schema.Type<typeof VectorSchema>

export const BatchVectorStructSchema = Schema.Union([
  Schema.Array(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  Schema.Array(
    Schema.Array(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
  ),
  Schema.Record(Schema.String, Schema.Array(VectorSchema)),
  Schema.Array(DocumentSchema),
  Schema.Array(ImageSchema),
  Schema.Array(InferenceObjectSchema),
])

export type BatchVectorStruct = Schema.Schema.Type<typeof BatchVectorStructSchema>

export const BatchSchema = Schema.Struct({
  ids: Schema.Array(ExtendedPointIdSchema),
  vectors: BatchVectorStructSchema,
  payloads: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]))),
  ),
})

export type Batch = Schema.Schema.Type<typeof BatchSchema>

export const UpdateModeSchema = Schema.Literals(['upsert', 'insert_only', 'update_only']).annotate({
  description:
    'Defines the mode of the upsert operation\n\n* `upsert` - default mode, insert new points, update existing points * `insert_only` - only insert new points, do not update existing points * `update_only` - only update existing points, do not insert new points',
})

export type UpdateMode = Schema.Schema.Type<typeof UpdateModeSchema>

export const PointsBatchSchema = Schema.Struct({
  batch: BatchSchema,
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  update_filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
    }),
  ),
  update_mode: Schema.optionalKey(
    Schema.Union([UpdateModeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Mode of the upsert operation: insert_only, upsert (default), update_only',
    }),
  ),
})

export type PointsBatch = Schema.Schema.Type<typeof PointsBatchSchema>

export const VectorStructSchema = Schema.Union([
  Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({ jsonSchemaExamples: [[0.875, 0.140625, 0.897599995136261]] }),
  Schema.Array(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ).annotate({
    jsonSchemaExamples: [
      [
        [0.875, 0.140625, 0.11020000278949738],
        [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
        [0.6209999918937683, 0.42187801003456116, 0.9375],
      ],
    ],
  }),
  Schema.Record(Schema.String, VectorSchema).annotate({
    jsonSchemaExamples: [{ 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] }],
  }),
  DocumentSchema,
  ImageSchema,
  InferenceObjectSchema,
]).annotate({
  description: 'Full vector data per point separator with single and multiple vector modes',
})

export type VectorStruct = Schema.Schema.Type<typeof VectorStructSchema>

export const PointStructSchema = Schema.Struct({
  id: ExtendedPointIdSchema,
  vector: VectorStructSchema,
  payload: Schema.optionalKey(
    Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Payload values (optional)',
    }),
  ),
})

export type PointStruct = Schema.Schema.Type<typeof PointStructSchema>

export const PointsListSchema = Schema.Struct({
  points: Schema.Array(PointStructSchema),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  update_filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
    }),
  ),
  update_mode: Schema.optionalKey(
    Schema.Union([UpdateModeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Mode of the upsert operation: insert_only, upsert (default), update_only',
    }),
  ),
})

export type PointsList = Schema.Schema.Type<typeof PointsListSchema>

export const PointInsertOperationsSchema = Schema.Union([PointsBatchSchema, PointsListSchema])

export type PointInsertOperations = Schema.Schema.Type<typeof PointInsertOperationsSchema>

export const SetPayloadSchema = Schema.Struct({
  payload: PayloadSchema,
  points: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ExtendedPointIdSchema)).annotate({
      description: 'Assigns payload to each point in this list',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Assigns payload to each point that satisfy this filter condition',
    }),
  ),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Assigns payload to each point that satisfy this path of property',
    }),
  ),
}).annotate({
  description: 'This data structure is used in API interface and applied across multiple shards',
})

export type SetPayload = Schema.Schema.Type<typeof SetPayloadSchema>

export const DeletePayloadSchema = Schema.Struct({
  keys: Schema.Array(Schema.String).annotate({
    description: 'List of payload keys to remove from payload',
  }),
  points: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ExtendedPointIdSchema)).annotate({
      description: 'Deletes values from each point in this list',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Deletes values from points that satisfy this filter condition',
    }),
  ),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
}).annotate({
  description: 'This data structure is used in API interface and applied across multiple shards',
})

export type DeletePayload = Schema.Schema.Type<typeof DeletePayloadSchema>

export const PeerInfoSchema = Schema.Struct({ uri: Schema.String }).annotate({
  description: 'Information of a peer in the cluster',
})

export type PeerInfo = Schema.Schema.Type<typeof PeerInfoSchema>

export const StateRoleSchema = Schema.Literals([
  'Follower',
  'Candidate',
  'Leader',
  'PreCandidate',
]).annotate({ description: 'Role of the peer in the consensus' })

export type StateRole = Schema.Schema.Type<typeof StateRoleSchema>

export const RaftInfoSchema = Schema.Struct({
  term: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Raft divides time into terms of arbitrary length, each beginning with an election. If a candidate wins the election, it remains the leader for the rest of the term. The term number increases monotonically. Each server stores the current term number which is also exchanged in every communication.',
    }),
  commit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'The index of the latest committed (finalized) operation that this peer is aware of.',
    }),
  pending_operations: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'Number of consensus operations pending to be applied on this peer' }),
  leader: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ description: 'Leader of the current term' }),
  ),
  role: Schema.optionalKey(
    Schema.Union([StateRoleSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Role of this peer in the current term',
    }),
  ),
  is_voter: Schema.Boolean.annotate({ description: 'Is this peer a voter or a learner' }),
}).annotate({ description: 'Summary information about the current raft state' })

export type RaftInfo = Schema.Schema.Type<typeof RaftInfoSchema>

export const ConsensusThreadStatusSchema = Schema.Union([
  Schema.Struct({
    consensus_thread_status: Schema.Literal('working'),
    last_update: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  Schema.Struct({ consensus_thread_status: Schema.Literal('stopped') }),
  Schema.Struct({
    consensus_thread_status: Schema.Literal('stopped_with_err'),
    err: Schema.String,
  }),
]).annotate({ description: 'Information about current consensus thread status' })

export type ConsensusThreadStatus = Schema.Schema.Type<typeof ConsensusThreadStatusSchema>

export const MessageSendErrorsSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  latest_error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  latest_error_timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp of the latest error' }),
  ),
}).annotate({ description: 'Message send failures for a particular peer' })

export type MessageSendErrors = Schema.Schema.Type<typeof MessageSendErrorsSchema>

export const ClusterStatusSchema = Schema.Union([
  Schema.Struct({ status: Schema.Literal('disabled') }),
  Schema.Struct({
    status: Schema.Literal('enabled'),
    peer_id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: 'ID of this peer' }),
    peers: Schema.Record(Schema.String, PeerInfoSchema).annotate({
      description: 'Peers composition of the cluster with main information',
    }),
    raft_info: RaftInfoSchema,
    consensus_thread_status: ConsensusThreadStatusSchema,
    message_send_failures: Schema.Record(Schema.String, MessageSendErrorsSchema).annotate({
      description:
        'Consequent failures of message send operations in consensus by peer address. On the first success to send to that peer - entry is removed from this hashmap.',
    }),
  }).annotate({ description: 'Description of enabled cluster' }),
]).annotate({ description: 'Information about current cluster status and structure' })

export type ClusterStatus = Schema.Schema.Type<typeof ClusterStatusSchema>

export const SnapshotDescriptionSchema = Schema.Struct({
  name: Schema.String,
  creation_time: Schema.optionalKey(Schema.NullOr(Schema.String)),
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  checksum: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
    {
      name: 'my-collection-3766212330831337-2024-07-22-08-31-55.snapshot',
      creation_time: '2022-08-04T10:49:10',
      size: 1000000,
      checksum: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
    },
  ],
})

export type SnapshotDescription = Schema.Schema.Type<typeof SnapshotDescriptionSchema>

export const CountRequestSchema = Schema.Struct({
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Look only for points which satisfies this conditions',
    }),
  ),
  exact: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
  }),
}).annotate({
  description:
    'Count Request Counts the number of points which satisfy the given filter. If filter is not provided, the count of all points in the collection will be returned.',
})

export type CountRequest = Schema.Schema.Type<typeof CountRequestSchema>

export const CountResultSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of points which satisfy the conditions',
  }),
})

export type CountResult = Schema.Schema.Type<typeof CountResultSchema>

export const ReplicaStateSchema = Schema.Literals([
  'Active',
  'Dead',
  'Partial',
  'Initializing',
  'Listener',
  'PartialSnapshot',
  'Recovery',
  'Resharding',
  'ReshardingScaleDown',
  'ActiveRead',
  'ManualRecovery',
]).annotate({ description: 'State of the single shard within a replica set.' })

export type ReplicaState = Schema.Schema.Type<typeof ReplicaStateSchema>

export const LocalShardInfoSchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Local shard id',
  }),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'User-defined sharding key',
    }),
  ),
  points_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of points in the shard',
  }),
  state: ReplicaStateSchema,
})

export type LocalShardInfo = Schema.Schema.Type<typeof LocalShardInfoSchema>

export const RemoteShardInfoSchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Remote shard id',
  }),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'User-defined sharding key',
    }),
  ),
  peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Remote peer id' }),
  state: ReplicaStateSchema,
})

export type RemoteShardInfo = Schema.Schema.Type<typeof RemoteShardInfoSchema>

export const ShardTransferMethodSchema = Schema.Literals([
  'stream_records',
  'snapshot',
  'wal_delta',
  'resharding_stream_records',
]).annotate({
  description:
    'Methods for transferring a shard from one node to another.\n\n- `stream_records` - Stream all shard records in batches until the whole shard is transferred.\n\n- `snapshot` - Snapshot the shard, transfer and restore it on the receiver.\n\n- `wal_delta` - Attempt to transfer shard difference by WAL delta.\n\n- `resharding_stream_records` - Shard transfer for resharding: stream all records in batches until all points are transferred.',
})

export type ShardTransferMethod = Schema.Schema.Type<typeof ShardTransferMethodSchema>

export const ShardTransferInfoSchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  to_shard_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description:
        'Target shard ID if different than source shard ID\n\nUsed exclusively with `ReshardingStreamRecords` transfer method.',
    }),
  ),
  from: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Source peer id' }),
  to: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Destination peer id' }),
  sync: Schema.Boolean.annotate({
    description:
      'If `true` transfer is a synchronization of a replicas If `false` transfer is a moving of a shard from one peer to another',
  }),
  method: Schema.optionalKey(
    Schema.Union([ShardTransferMethodSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  comment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A human-readable report of the transfer progress. Available only on the source peer, and on the target peer during snapshot recovery.',
    }),
  ),
})

export type ShardTransferInfo = Schema.Schema.Type<typeof ShardTransferInfoSchema>

export const ReshardingDirectionSchema = Schema.Literals(['up', 'down']).annotate({
  description:
    'Resharding direction, scale up or down in number of shards\n\n- `up` - Scale up, add a new shard\n\n- `down` - Scale down, remove a shard',
})

export type ReshardingDirection = Schema.Schema.Type<typeof ReshardingDirectionSchema>

export const ReshardingInfoSchema = Schema.Struct({
  direction: ReshardingDirectionSchema,
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  shard_key: Schema.optionalKey(Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)])),
})

export type ReshardingInfo = Schema.Schema.Type<typeof ReshardingInfoSchema>

export const CollectionClusterInfoSchema = Schema.Struct({
  peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'ID of this peer' }),
  shard_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Total number of shards',
  }),
  local_shards: Schema.Array(LocalShardInfoSchema).annotate({ description: 'Local shards' }),
  remote_shards: Schema.Array(RemoteShardInfoSchema).annotate({ description: 'Remote shards' }),
  shard_transfers: Schema.Array(ShardTransferInfoSchema).annotate({
    description: 'Shard transfers',
  }),
  resharding_operations: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ReshardingInfoSchema)).annotate({
      description: 'Resharding operations',
    }),
  ),
}).annotate({ description: 'Current clustering distribution for the collection' })

export type CollectionClusterInfo = Schema.Schema.Type<typeof CollectionClusterInfoSchema>

export const AppFeaturesTelemetrySchema = Schema.Struct({
  debug: Schema.Boolean,
  service_debug_feature: Schema.Boolean,
  recovery_mode: Schema.Boolean,
  gpu: Schema.Boolean,
  rocksdb: Schema.Boolean,
  staging: Schema.Boolean,
})

export type AppFeaturesTelemetry = Schema.Schema.Type<typeof AppFeaturesTelemetrySchema>

export const FeatureFlagsSchema = Schema.Struct({
  all: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Magic feature flag that enables all features.\n\nNote that this will only be applied to all flags when passed into [`init_feature_flags`].',
  }),
  incremental_hnsw_building: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'Use incremental HNSW building.\n\nEnabled by default in Qdrant 1.14.1.',
  }),
  appendable_quantization: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Use appendable quantization in appendable plain segments.\n\nEnabled by default in Qdrant 1.16.0.',
  }),
  single_file_mmap_vector_storage: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Use single-file mmap in-ram vector storage (InRamMmap)\n\nEnabled by default in Qdrant 1.18.3+',
  }),
  async_payload_storage: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Allow the io_uring-based payload storage implementation. When disabled, io_uring payload storage is *never* used. When enabled, payload storage backend is decided based on `storage.performance.io_uring` option and payload storage type.',
  }),
  async_hnsw_graph: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Allow the batched io_uring-based HNSW graph search. When disabled, the HNSW graph is *never* opened on io_uring. When enabled, the graph backend is decided based on `storage.performance.io_uring` option and links placement.',
    },
  ),
  write_segment_manifest: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Write a segment manifest (`segments_manifest.json`, next to the `segments/` directory) listing the shard's segments and their state, so out-of-process readers can discover segments without scanning the filesystem.",
  }),
  append_only_mutations: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Build new segments in append-only mode: in-place point mutations become clone-and-tombstone appends instead. Intended for testing the append-only storage path.',
  }),
  compact_bitmask: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Persist write-once bitmasks in the compact `StoredBitmask` format instead of raw dense bitslices. Only gates writing: both formats are always readable.',
  }),
  append_only_storages: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Create Blobstore-backed storages (payload storage, appendable field indexes, sparse vectors) in the append-only Logstore mode. Gates creation only: an existing storage keeps its persisted mode, and both modes are always readable.\n\nImplies [`Self::append_only_mutations`], enforced by [`init_feature_flags`].',
  }),
  compact_logstore_tracker: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'In non-appendable segments built by the optimizer, store the tracker of an append-only payload storage in the compacted format: read into RAM whole on open instead of one lookup per value. Only has an effect together with [`Self::append_only_storages`]. Gates creation only: both formats are always readable.',
  }),
  transfer_raw_points: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Transfer points as storage-native bytes (raw points), for every collection rather than only those whose vector storage would lose precision in a decode-encode round-trip (TurboQuant).\n\nRead on the sending side only, where the transfer batch is prepared: nodes accept raw points regardless.',
  }),
  transfer_raw_payloads: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Send the payload of a raw point as the byte blob it is stored as, so the sending node does not parse it and neither node builds a protobuf value tree for it. The receiving node still parses the blob, once, when the operation is applied. Only has an effect on points transferred raw, see [`Self::transfer_raw_points`].\n\nRead on the sending side only: nodes accept raw payloads regardless.',
  }),
  combined_vector_storage: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'When `hnsw_config.inline_storage` enabled, use the `GraphInline` vector storage (aka inline-storage without standalone vector storage) for new segments.\n\nExisting `GraphInline` segments are always readable, regardless of this flag.',
  }),
  versioned_deletes: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Record the version of every delete, in formats older readers cannot parse: versioned delete entries in appendable mappings logs, and a delete log next to the deleted mask of immutable segments, which takes their deletes in place of the mask. Followers use the versions to never apply the delete of a moved point before they see its new copy. Gates writing only: both formats are always read, and the deletes of an immutable segment are the union of its mask and its log.',
  }),
  pipnn_graph_building: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Build the main HNSW graph of large segments with PiPNN instead of inserting point by point. When disabled, PiPNN is *never* used and graphs are built with HNSW, whatever the `indexing_algorithm` of the HNSW config. When enabled, the `auto` algorithm uses PiPNN where it applies: segments that are large enough, have no older graph to build from, and whose vectors support it. Only changes how graphs are built: the resulting graph has the same format either way.\n\nDisabled by default.',
  }),
  serverless_compatible: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Serverless-compatible deployment mode. Implies [`Self::write_segment_manifest`], [`Self::append_only_mutations`], [`Self::compact_bitmask`], [`Self::append_only_storages`], [`Self::compact_logstore_tracker`] and [`Self::versioned_deletes`].\n\nNote that this will only be applied when passed into [`init_feature_flags`].',
  }),
})

export type FeatureFlags = Schema.Schema.Type<typeof FeatureFlagsSchema>

export const LowMemoryModeSchema = Schema.Union([
  Schema.Literal('disabled').annotate({
    description: 'No special handling. Every component loads as persisted.',
  }),
  Schema.Literal('no_resident').annotate({
    description:
      'Load RAM-friendly components as their on-disk variants where possible:\n\n* Quantization is loaded as if `always_ram = false`. * Payload field indexes are loaded as if `on_disk = true`. * Payload storage is loaded as the mmap variant (lazy populate).',
  }),
  Schema.Literal('no_populate').annotate({
    description:
      'Same as [`LowMemoryMode::NoResident`], plus mmap page population is skipped on load (for original vectors, HNSW graph and payload storage).',
  }),
]).annotate({
  description:
    'Controls how segments are loaded on startup to reduce memory pressure.\n\nConfigured via `storage.low_memory_mode` in the configuration file.\n\nThis setting only affects *loading* — it never modifies the persisted configuration of any segment. The same data directory will behave differently depending on how this mode is set at startup, which makes it safe to toggle for recovery from out-of-memory crash loops.',
})

export type LowMemoryMode = Schema.Schema.Type<typeof LowMemoryModeSchema>

export const HnswGlobalConfigSchema = Schema.Struct({
  healing_threshold: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0.3)))
    .annotate({
      description:
        'Enable HNSW healing if the ratio of missing points is no more than this value. To disable healing completely, set this value to `0.0`.',
    }),
})

export type HnswGlobalConfig = Schema.Schema.Type<typeof HnswGlobalConfigSchema>

export const ContainerRuntimeSchema = Schema.Literals([
  'none',
  'docker',
  'kubernetes',
  'other',
]).annotate({ description: 'Container runtime Qdrant is running under (`none` if bare metal).' })

export type ContainerRuntime = Schema.Schema.Type<typeof ContainerRuntimeSchema>

export const CpuEndianSchema = Schema.Literals(['little', 'big', 'other'])

export type CpuEndian = Schema.Schema.Type<typeof CpuEndianSchema>

export const GpuDeviceTelemetrySchema = Schema.Struct({ name: Schema.String })

export type GpuDeviceTelemetry = Schema.Schema.Type<typeof GpuDeviceTelemetrySchema>

export const RunningEnvironmentTelemetrySchema = Schema.Struct({
  distribution: Schema.optionalKey(Schema.NullOr(Schema.String)),
  distribution_version: Schema.optionalKey(Schema.NullOr(Schema.String)),
  is_docker: Schema.Boolean,
  container_runtime: ContainerRuntimeSchema,
  cores: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  cpu_cores_used: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Average number of CPU cores used by this process over roughly the last two seconds. `None` on unsupported platforms, before two samples are collected, or on transient failures reading process CPU time.',
    }),
  ),
  ram_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Effective total memory for this process in KiB (cgroup limit or host RAM).',
    }),
  ),
  disk_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Size in KiB of the filesystem hosting Qdrant's /storage path (if not available, fallback to host disk size)",
    }),
  ),
  cpu_flags: Schema.String,
  cpu_endian: Schema.optionalKey(Schema.Union([CpuEndianSchema, Schema.NullOr(Schema.Unknown)])),
  gpu_devices: Schema.optionalKey(Schema.NullOr(Schema.Array(GpuDeviceTelemetrySchema))),
})

export type RunningEnvironmentTelemetry = Schema.Schema.Type<
  typeof RunningEnvironmentTelemetrySchema
>

export const AuditTelemetrySchema = Schema.Struct({
  dir: Schema.String,
  rotation: Schema.String,
  max_log_files: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  trust_forwarded_headers: Schema.Boolean,
  log_api: Schema.Boolean,
  output: Schema.String,
  dir_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
})

export type AuditTelemetry = Schema.Schema.Type<typeof AuditTelemetrySchema>

export const AppBuildTelemetrySchema = Schema.Struct({
  name: Schema.String,
  version: Schema.String,
  features: Schema.optionalKey(
    Schema.Union([AppFeaturesTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  runtime_features: Schema.optionalKey(
    Schema.Union([FeatureFlagsSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  low_memory_mode: Schema.optionalKey(
    Schema.Union([LowMemoryModeSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  hnsw_global_config: Schema.optionalKey(
    Schema.Union([HnswGlobalConfigSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  system: Schema.optionalKey(
    Schema.Union([RunningEnvironmentTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  jwt_rbac: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  hide_jwt_dashboard: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  audit: Schema.optionalKey(Schema.Union([AuditTelemetrySchema, Schema.NullOr(Schema.Unknown)])),
  startup: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type AppBuildTelemetry = Schema.Schema.Type<typeof AppBuildTelemetrySchema>

export const CollectionConfigTelemetrySchema = Schema.Struct({
  params: CollectionParamsSchema,
  hnsw_config: HnswConfigSchema,
  optimizer_config: OptimizersConfigSchema,
  wal_config: WalConfigSchema,
  quantization_config: Schema.Union([QuantizationConfigSchema, Schema.NullOr(Schema.Unknown)]).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  strict_mode_config: Schema.optionalKey(
    Schema.Union([StrictModeConfigOutputSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  uuid: Schema.NullOr(Schema.String.check(Schema.isUUID())).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  metadata: Schema.optionalKey(
    Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Arbitrary JSON metadata for the collection',
    }),
  ),
})

export type CollectionConfigTelemetry = Schema.Schema.Type<typeof CollectionConfigTelemetrySchema>

export const ShardStatusSchema = Schema.Literals(['green', 'yellow', 'grey', 'red']).annotate({
  description:
    "Current state of the shard (supports same states as the collection)\n\n`Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
})

export type ShardStatus = Schema.Schema.Type<typeof ShardStatusSchema>

export const SegmentTypeSchema = Schema.Literals(['plain', 'indexed', 'special']).annotate({
  description: 'Type of segment',
})

export type SegmentType = Schema.Schema.Type<typeof SegmentTypeSchema>

export const IoBackendSchema = Schema.Literals(['mmap', 'io_uring']).annotate({
  description:
    'Universal I/O backend that is used to read files.\n\nDecided when the component is opened based on `storage.performance.io_uring` option, component memory placement and kernel io_uring support.\n\nOptions:\n\n* `Mmap` - Reads are served by the page cache through a memory mapping.\n\n* `IoUring` - Reads are submitted to the kernel with io_uring.',
})

export type IoBackend = Schema.Schema.Type<typeof IoBackendSchema>

export const VectorDataInfoSchema = Schema.Struct({
  num_vectors: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  num_indexed_vectors: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  num_deleted_vectors: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  io_backend: Schema.optionalKey(
    Schema.Union([IoBackendSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Universal I/O backend that this vector storage reads files with. Absent if vector storage does not support configurable backends or only supports a single backend type.',
    }),
  ),
})

export type VectorDataInfo = Schema.Schema.Type<typeof VectorDataInfoSchema>

export const SegmentInfoSchema = Schema.Struct({
  uuid: Schema.String.check(Schema.isUUID()),
  segment_type: SegmentTypeSchema,
  num_vectors: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  num_points: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  num_deferred_points: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  num_deleted_deferred_points: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  num_indexed_vectors: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  num_deleted_vectors: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  vectors_size_bytes: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({
    description:
      'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
  }),
  payloads_size_bytes: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'An estimation of the effective amount of bytes used for payloads' }),
  ram_usage_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  disk_usage_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  is_appendable: Schema.Boolean,
  index_schema: Schema.Record(Schema.String, PayloadIndexInfoSchema),
  vector_data: Schema.Record(Schema.String, VectorDataInfoSchema),
  payload_storage_io_backend: Schema.optionalKey(
    Schema.Union([IoBackendSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Universal I/O backend that payload storage reads files with. Absent if payload storage does not support configurable backends or only supports a single backend type.',
    }),
  ),
  deferred_internal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description:
        'Internal ID from which points are deferred (hidden from reads). Only set for appendable segments.',
    }),
  ),
}).annotate({ description: 'Aggregated information about segment' })

export type SegmentInfo = Schema.Schema.Type<typeof SegmentInfoSchema>

export const VectorStorageTypeSchema = Schema.Union([
  Schema.Literal('Memory').annotate({
    description:
      'Storage in memory (RAM)\n\nWill be very fast at the cost of consuming a lot of memory.',
  }),
  Schema.Literal('Mmap').annotate({
    description:
      'Storage in mmap file, not appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
  }),
  Schema.Literal('ChunkedMmap').annotate({
    description:
      'Storage in chunked mmap files, appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
  }),
  Schema.Literal('InRamChunkedMmap').annotate({
    description:
      'Same as `ChunkedMmap`, but vectors are forced to be locked in RAM In this way we avoid cold requests to disk, but risk to run out of memory',
  }),
  Schema.Literal('InRamMmap').annotate({
    description: 'Storage in a single mmap file, not appendable Pre-fetched into RAM on load',
  }),
  Schema.Literal('GraphInline').annotate({
    description:
      'Vectors are inlined in the HNSW links file, not in a dedicated storage. Not appendable.',
  }),
]).annotate({ description: 'Storage types for vectors' })

export type VectorStorageType = Schema.Schema.Type<typeof VectorStorageTypeSchema>

export const IndexesSchema = Schema.Union([
  Schema.Struct({ type: Schema.Literal('plain'), options: Schema.Struct({}) }).annotate({
    description:
      'Do not use any index, scan whole vector collection during search. Guarantee 100% precision, but may be time consuming on large collections.',
  }),
  Schema.Struct({ type: Schema.Literal('hnsw'), options: HnswConfigSchema }).annotate({
    description:
      'Use filterable HNSW index for approximate search. Is very fast even on a very huge collections, but require additional space to store index and additional time to build it.',
  }),
]).annotate({ description: 'Vector index configuration' })

export type Indexes = Schema.Schema.Type<typeof IndexesSchema>

export const VectorStorageDatatypeSchema = Schema.Literals([
  'float32',
  'float16',
  'uint8',
  'turbo4',
  'turbo8',
  'turbo16',
]).annotate({ description: 'Storage types for vectors' })

export type VectorStorageDatatype = Schema.Schema.Type<typeof VectorStorageDatatypeSchema>

export const VectorDataConfigSchema = Schema.Struct({
  size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Size/dimensionality of the vectors used',
  }),
  distance: DistanceSchema,
  storage_type: VectorStorageTypeSchema,
  index: IndexesSchema,
  quantization_config: Schema.optionalKey(
    Schema.Union([QuantizationConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Vector specific quantization config that overrides collection config',
    }),
  ),
  multivector_config: Schema.optionalKey(
    Schema.Union([MultiVectorConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Vector specific configuration to enable multiple vectors per point',
    }),
  ),
  datatype: Schema.optionalKey(
    Schema.Union([VectorStorageDatatypeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Vector specific configuration to set specific storage element type',
    }),
  ),
}).annotate({ description: 'Config of single vector data storage' })

export type VectorDataConfig = Schema.Schema.Type<typeof VectorDataConfigSchema>

export const SparseIndexTypeSchema = Schema.Union([
  Schema.Literal('MutableRam').annotate({ description: 'Mutable RAM sparse index' }),
  Schema.Literal('ImmutableRam').annotate({ description: 'Immutable RAM sparse index' }),
  Schema.Literal('Mmap').annotate({ description: 'Mmap sparse index' }),
]).annotate({ description: 'Sparse index types' })

export type SparseIndexType = Schema.Schema.Type<typeof SparseIndexTypeSchema>

export const SparseIndexConfigSchema = Schema.Struct({
  full_scan_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
    }),
  ),
  index_type: SparseIndexTypeSchema,
  datatype: Schema.optionalKey(
    Schema.Union([VectorStorageDatatypeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Datatype used to store weights in the index.',
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Requested memory placement of the index.\n\nThe structural decision is carried by `index_type`; this field additionally distinguishes `cold` from `cached` for the mmap index variant.',
    }),
  ),
}).annotate({ description: 'Configuration for sparse inverted index.' })

export type SparseIndexConfig = Schema.Schema.Type<typeof SparseIndexConfigSchema>

export const SparseVectorStorageTypeSchema = Schema.Union([
  Schema.Literal('mmap').annotate({ description: 'Storage in memory maps (gridstore storage)' }),
])

export type SparseVectorStorageType = Schema.Schema.Type<typeof SparseVectorStorageTypeSchema>

export const SparseVectorDataConfigSchema = Schema.Struct({
  index: SparseIndexConfigSchema,
  storage_type: Schema.optionalKey(SparseVectorStorageTypeSchema),
  modifier: Schema.optionalKey(
    Schema.Union([ModifierSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Configures addition value modifications for sparse vectors. Default: none',
    }),
  ),
}).annotate({ description: 'Config of single sparse vector data storage' })

export type SparseVectorDataConfig = Schema.Schema.Type<typeof SparseVectorDataConfigSchema>

export const PayloadStorageTypeSchema = Schema.Union([
  Schema.Struct({ type: Schema.Literal('mmap') }),
  Schema.Struct({ type: Schema.Literal('in_ram_mmap') }),
]).annotate({ description: 'Type of payload storage' })

export type PayloadStorageType = Schema.Schema.Type<typeof PayloadStorageTypeSchema>

export const SegmentConfigSchema = Schema.Struct({
  vector_data: Schema.Record(Schema.String, VectorDataConfigSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  sparse_vector_data: Schema.optionalKey(
    Schema.Record(Schema.String, SparseVectorDataConfigSchema),
  ),
  payload_storage_type: PayloadStorageTypeSchema,
  id_tracker_memory: Schema.optionalKey(
    Schema.Union([MemorySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Memory placement of the id tracker in non-appendable segments. Unset means the deployment default: `cold` in serverless-compatible mode, `pinned` otherwise.',
    }),
  ),
})

export type SegmentConfig = Schema.Schema.Type<typeof SegmentConfigSchema>

export const OperationDurationStatisticsSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  fail_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  avg_duration_micros: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'The average time taken by 128 latest operations, calculated as a weighted mean.',
    }),
  ),
  min_duration_micros: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'The minimum duration of the operations across all the measurements.',
    }),
  ),
  max_duration_micros: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'The maximum duration of the operations across all the measurements.',
    }),
  ),
  total_duration_micros: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ description: 'The total duration of all operations in microseconds.' }),
  ),
  last_responded: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type OperationDurationStatistics = Schema.Schema.Type<
  typeof OperationDurationStatisticsSchema
>

export const VectorIndexSearchesTelemetrySchema = Schema.Struct({
  index_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unfiltered_plain: OperationDurationStatisticsSchema,
  unfiltered_hnsw: OperationDurationStatisticsSchema,
  unfiltered_sparse: OperationDurationStatisticsSchema,
  filtered_plain: OperationDurationStatisticsSchema,
  filtered_small_cardinality: OperationDurationStatisticsSchema,
  filtered_large_cardinality: OperationDurationStatisticsSchema,
  filtered_acorn: Schema.optionalKey(OperationDurationStatisticsSchema),
  filtered_exact: OperationDurationStatisticsSchema,
  filtered_sparse: OperationDurationStatisticsSchema,
  unfiltered_exact: OperationDurationStatisticsSchema,
})

export type VectorIndexSearchesTelemetry = Schema.Schema.Type<
  typeof VectorIndexSearchesTelemetrySchema
>

export const PayloadIndexTelemetrySchema = Schema.Struct({
  field_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  index_type: Schema.String,
  points_values_count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'The amount of values indexed for all points.' }),
  points_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The amount of points that have at least one value indexed.',
  }),
  histogram_bucket_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
})

export type PayloadIndexTelemetry = Schema.Schema.Type<typeof PayloadIndexTelemetrySchema>

export const SegmentTelemetrySchema = Schema.Struct({
  info: SegmentInfoSchema,
  config: SegmentConfigSchema,
  vector_index_searches: Schema.Array(VectorIndexSearchesTelemetrySchema),
  payload_field_indices: Schema.Array(PayloadIndexTelemetrySchema),
})

export type SegmentTelemetry = Schema.Schema.Type<typeof SegmentTelemetrySchema>

export const TrackerStatusSchema = Schema.Union([
  Schema.Literals(['optimizing', 'done']),
  Schema.StructWithRest(Schema.Struct({ cancelled: Schema.String }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['cancelled'].includes(key))),
  ),
  Schema.StructWithRest(Schema.Struct({ error: Schema.String }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['error'].includes(key))),
  ),
]).annotate({ description: 'Represents the current state of the optimizer being tracked' })

export type TrackerStatus = Schema.Schema.Type<typeof TrackerStatusSchema>

export const TrackerTelemetrySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the optimizer' }),
  uuid: Schema.String.check(Schema.isUUID()).annotate({
    description: 'UUID of the upcoming segment being created by the optimizer',
  }),
  segment_ids: Schema.Array(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ).annotate({
    description:
      'Internal segment IDs being optimized. These are local and in-memory, meaning that they can refer to different segments after a service restart.',
  }),
  segment_uuids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Segment UUIDs being optimized. Refers to same segments as in `segment_ids`, but trackable across restarts, and reflect their directory name.',
  }),
  status: TrackerStatusSchema,
  start_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Start time of the optimizer' }),
  end_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'End time of the optimizer' }),
  ),
}).annotate({ description: 'Tracker object used in telemetry' })

export type TrackerTelemetry = Schema.Schema.Type<typeof TrackerTelemetrySchema>

export const OptimizerTelemetrySchema = Schema.Struct({
  status: OptimizersStatusSchema,
  optimizations: OperationDurationStatisticsSchema,
  log: Schema.optionalKey(Schema.NullOr(Schema.Array(TrackerTelemetrySchema))),
})

export type OptimizerTelemetry = Schema.Schema.Type<typeof OptimizerTelemetrySchema>

export const ShardUpdateQueueInfoSchema = Schema.Struct({
  length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of elements in the queue',
  }),
  op_num: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'last operation number processed',
    }),
  ),
  deferred_points: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
    }),
  ),
})

export type ShardUpdateQueueInfo = Schema.Schema.Type<typeof ShardUpdateQueueInfoSchema>

export const LocalShardTelemetrySchema = Schema.Struct({
  variant_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  status: Schema.optionalKey(Schema.Union([ShardStatusSchema, Schema.NullOr(Schema.Unknown)])),
  total_optimized_points: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'Total number of optimized points since the last start.' }),
  vectors_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
    }),
  ),
  payloads_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'An estimation of the effective amount of bytes used for payloads Do NOT rely on this number unless you know what you are doing',
    }),
  ),
  num_points: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Sum of segment points This is an approximate number Do NOT rely on this number unless you know what you are doing',
    }),
  ),
  num_vectors: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Sum of number of vectors in all segments This is an approximate number Do NOT rely on this number unless you know what you are doing',
    }),
  ),
  num_vectors_by_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    ).annotate({
      description:
        'Sum of number of vectors across all segments, grouped by their name. This is an approximate number. Do NOT rely on this number unless you know what you are doing',
    }),
  ),
  segments: Schema.optionalKey(Schema.NullOr(Schema.Array(SegmentTelemetrySchema))),
  optimizations: Schema.optionalKey(
    Schema.Union([OptimizerTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  async_scorer: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  indexed_only_excluded_vectors: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    ),
  ),
  update_queue: Schema.optionalKey(
    Schema.Union([ShardUpdateQueueInfoSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Update queue status',
    }),
  ),
})

export type LocalShardTelemetry = Schema.Schema.Type<typeof LocalShardTelemetrySchema>

export const RemoteShardTelemetrySchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  searches: Schema.optionalKey(
    Schema.Union([OperationDurationStatisticsSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  updates: Schema.optionalKey(
    Schema.Union([OperationDurationStatisticsSchema, Schema.NullOr(Schema.Unknown)]),
  ),
})

export type RemoteShardTelemetry = Schema.Schema.Type<typeof RemoteShardTelemetrySchema>

export const PartialSnapshotTelemetrySchema = Schema.Struct({
  ongoing_create_snapshot_requests: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ),
  is_recovering: Schema.Boolean,
  recovery_timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
})

export type PartialSnapshotTelemetry = Schema.Schema.Type<typeof PartialSnapshotTelemetrySchema>

export const ReplicaSetTelemetrySchema = Schema.Struct({
  id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  key: Schema.optionalKey(Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)])),
  local: Schema.optionalKey(
    Schema.Union([LocalShardTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  remote: Schema.Array(RemoteShardTelemetrySchema),
  replicate_states: Schema.Record(Schema.String, ReplicaStateSchema),
  partial_snapshot: Schema.optionalKey(
    Schema.Union([PartialSnapshotTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
})

export type ReplicaSetTelemetry = Schema.Schema.Type<typeof ReplicaSetTelemetrySchema>

export const ReshardingStageSchema = Schema.Literals([
  'migrating_points',
  'read_hash_ring_committed',
  'write_hash_ring_committed',
]).annotate({ description: 'Resharding stages' })

export type ReshardingStage = Schema.Schema.Type<typeof ReshardingStageSchema>

export const ReshardingTelemetrySchema = Schema.Struct({
  stage: ReshardingStageSchema,
  direction: ReshardingDirectionSchema,
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  shard_key: Schema.optionalKey(Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)])),
  uuid: Schema.String.check(Schema.isUUID()),
})

export type ReshardingTelemetry = Schema.Schema.Type<typeof ReshardingTelemetrySchema>

export const ShardCleanStatusProgressTelemetrySchema = Schema.Struct({
  deleted_points: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type ShardCleanStatusProgressTelemetry = Schema.Schema.Type<
  typeof ShardCleanStatusProgressTelemetrySchema
>

export const ShardCleanStatusFailedTelemetrySchema = Schema.Struct({ reason: Schema.String })

export type ShardCleanStatusFailedTelemetry = Schema.Schema.Type<
  typeof ShardCleanStatusFailedTelemetrySchema
>

export const ShardCleanStatusTelemetrySchema = Schema.Union([
  Schema.Literals(['started', 'done', 'cancelled']),
  Schema.StructWithRest(Schema.Struct({ progress: ShardCleanStatusProgressTelemetrySchema }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['progress'].includes(key))),
  ),
  Schema.StructWithRest(Schema.Struct({ failed: ShardCleanStatusFailedTelemetrySchema }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['failed'].includes(key))),
  ),
])

export type ShardCleanStatusTelemetry = Schema.Schema.Type<typeof ShardCleanStatusTelemetrySchema>

export const CollectionTelemetrySchema = Schema.Struct({
  id: Schema.String,
  init_time_ms: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ),
  ),
  config: Schema.optionalKey(
    Schema.Union([CollectionConfigTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  shards: Schema.optionalKey(Schema.NullOr(Schema.Array(ReplicaSetTelemetrySchema))),
  transfers: Schema.optionalKey(Schema.NullOr(Schema.Array(ShardTransferInfoSchema))),
  resharding: Schema.optionalKey(Schema.NullOr(Schema.Array(ReshardingTelemetrySchema))),
  shard_clean_tasks: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, ShardCleanStatusTelemetrySchema)),
  ),
})

export type CollectionTelemetry = Schema.Schema.Type<typeof CollectionTelemetrySchema>

export const CollectionsAggregatedTelemetrySchema = Schema.Struct({
  vectors: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  optimizers_status: OptimizersStatusSchema,
  params: CollectionParamsSchema,
})

export type CollectionsAggregatedTelemetry = Schema.Schema.Type<
  typeof CollectionsAggregatedTelemetrySchema
>

export const CollectionTelemetryEnumSchema = Schema.Union([
  CollectionTelemetrySchema,
  CollectionsAggregatedTelemetrySchema,
])

export type CollectionTelemetryEnum = Schema.Schema.Type<typeof CollectionTelemetryEnumSchema>

export const CollectionSnapshotTelemetrySchema = Schema.Struct({
  id: Schema.String,
  running_snapshots: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  running_snapshot_recovery: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  total_snapshot_creations: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
})

export type CollectionSnapshotTelemetry = Schema.Schema.Type<
  typeof CollectionSnapshotTelemetrySchema
>

export const CollectionsTelemetrySchema = Schema.Struct({
  number_of_collections: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  max_collections: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  collections: Schema.optionalKey(Schema.NullOr(Schema.Array(CollectionTelemetryEnumSchema))),
  snapshots: Schema.optionalKey(Schema.NullOr(Schema.Array(CollectionSnapshotTelemetrySchema))),
})

export type CollectionsTelemetry = Schema.Schema.Type<typeof CollectionsTelemetrySchema>

export const ClusterStatusTelemetrySchema = Schema.Struct({
  number_of_peers: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  term: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  commit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  pending_operations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  role: Schema.optionalKey(Schema.Union([StateRoleSchema, Schema.NullOr(Schema.Unknown)])),
  is_voter: Schema.Boolean,
  peer_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ),
  ),
  consensus_thread_status: ConsensusThreadStatusSchema,
})

export type ClusterStatusTelemetry = Schema.Schema.Type<typeof ClusterStatusTelemetrySchema>

export const P2pConfigTelemetrySchema = Schema.Struct({
  connection_pool_size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type P2pConfigTelemetry = Schema.Schema.Type<typeof P2pConfigTelemetrySchema>

export const ConsensusConfigTelemetrySchema = Schema.Struct({
  max_message_queue_size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  tick_period_ms: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  bootstrap_timeout_sec: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
})

export type ConsensusConfigTelemetry = Schema.Schema.Type<typeof ConsensusConfigTelemetrySchema>

export const ClusterConfigTelemetrySchema = Schema.Struct({
  grpc_timeout_ms: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  p2p: P2pConfigTelemetrySchema,
  consensus: ConsensusConfigTelemetrySchema,
})

export type ClusterConfigTelemetry = Schema.Schema.Type<typeof ClusterConfigTelemetrySchema>

export const PeerMetadataSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Peer Qdrant version' }),
}).annotate({ description: 'Metadata describing extra properties for each peer' })

export type PeerMetadata = Schema.Schema.Type<typeof PeerMetadataSchema>

export const ClusterTelemetrySchema = Schema.Struct({
  enabled: Schema.Boolean,
  status: Schema.optionalKey(
    Schema.Union([ClusterStatusTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  config: Schema.optionalKey(
    Schema.Union([ClusterConfigTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  peers: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, PeerInfoSchema))),
  peer_metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, PeerMetadataSchema)),
  ),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  resharding_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type ClusterTelemetry = Schema.Schema.Type<typeof ClusterTelemetrySchema>

export const WebApiTelemetrySchema = Schema.Struct({
  responses: Schema.Record(
    Schema.String,
    Schema.Record(Schema.String, OperationDurationStatisticsSchema),
  ),
  per_collection_responses: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Record(Schema.String, Schema.Record(Schema.String, OperationDurationStatisticsSchema)),
    ),
  ),
})

export type WebApiTelemetry = Schema.Schema.Type<typeof WebApiTelemetrySchema>

export const GrpcTelemetrySchema = Schema.Struct({
  responses: Schema.Record(
    Schema.String,
    Schema.Record(Schema.String, OperationDurationStatisticsSchema),
  ),
  per_collection_responses: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Record(Schema.String, Schema.Record(Schema.String, OperationDurationStatisticsSchema)),
    ),
  ),
})

export type GrpcTelemetry = Schema.Schema.Type<typeof GrpcTelemetrySchema>

export const RequestsTelemetrySchema = Schema.Struct({
  rest: WebApiTelemetrySchema,
  grpc: GrpcTelemetrySchema,
})

export type RequestsTelemetry = Schema.Schema.Type<typeof RequestsTelemetrySchema>

export const MemoryTelemetrySchema = Schema.Struct({
  active_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Total number of bytes in active pages allocated by the application',
  }),
  allocated_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Total number of bytes allocated by the application',
  }),
  metadata_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Total number of bytes dedicated to metadata',
  }),
  resident_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Maximum number of bytes in physically resident data pages mapped',
  }),
  retained_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Total number of bytes in virtual memory mappings',
  }),
})

export type MemoryTelemetry = Schema.Schema.Type<typeof MemoryTelemetrySchema>

export const HardwareUsageSchema = Schema.Struct({
  cpu: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  payload_io_read: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  payload_io_write: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  payload_index_io_read: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  payload_index_io_write: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  vector_io_read: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  vector_io_write: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  remote_io_cached_read: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  remote_io_non_cached_read: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  updated_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  updated_indexed_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
}).annotate({ description: 'Usage of the hardware resources, spent to process the request' })

export type HardwareUsage = Schema.Schema.Type<typeof HardwareUsageSchema>

export const HardwareTelemetrySchema = Schema.Struct({
  collection_data: Schema.Record(Schema.String, HardwareUsageSchema),
})

export type HardwareTelemetry = Schema.Schema.Type<typeof HardwareTelemetrySchema>

export const SearchThreadPoolTelemetrySchema = Schema.Struct({
  mode: Schema.String.annotate({ description: 'Currently active mode (`high_cpu` or `high_io`).' }),
  high_cpu_threads: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Blocking-thread count of the high-CPU runtime.',
  }),
  high_io_threads: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Blocking-thread count of the high-IO runtime.',
  }),
}).annotate({
  description:
    'Live snapshot of the adaptive search routing.\n\n`mode` is the runtime currently selected by [`SearchMode`]; `high_cpu_threads` and `high_io_threads` are the blocking-thread budgets of the two underlying runtimes that the adaptive handle routes between.',
})

export type SearchThreadPoolTelemetry = Schema.Schema.Type<typeof SearchThreadPoolTelemetrySchema>

export const QuotaConfigSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the limits below are enforced.',
  }),
  max_resident_memory_percent: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
    }),
  ),
  max_disk_usage_percent: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
    }),
  ),
  release_margin_percent: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
    }),
  ),
}).annotate({
  description:
    'Cluster-wide limits on node resources.\n\nAn unset limit means the corresponding resource is not capped. Limits are only enforced while `enabled` is true.',
})

export type QuotaConfig = Schema.Schema.Type<typeof QuotaConfigSchema>

export const QuotaExceededSchema = Schema.Struct({
  resident_memory: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  disk_usage: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
}).annotate({
  description:
    'Which of the enforced limits a node is currently refusing work over.\n\nReported per resource because they are freed by different actions: disk by deleting or optimizing, memory by unloading. A single flag would not say which one to go and fix.\n\n`true` outlasts the reading that caused it: a resource that reaches its limit stays flagged until it has fallen a margin below, so that one resting near the limit does not flip the node in and out of service. Expect to see it set while the reported utilization is already back under the configured limit.\n\nA field is `null` when the node is not enforcing that resource — the quota is disabled, no limit is set for it, or it cannot be measured here. That is deliberately distinct from `false`: a resource that can never trip must not be reported as one that is within its limits, or it invites an alert that can never fire.',
})

export type QuotaExceeded = Schema.Schema.Type<typeof QuotaExceededSchema>

export const QuotaTelemetrySchema = Schema.Struct({
  config: QuotaConfigSchema,
  exceeded: QuotaExceededSchema,
}).annotate({
  description:
    'What a node reports about the quota it is enforcing.\n\nCarries the verdict rather than the raw utilization, because the point of reporting it is to know whether this node is currently refusing writes — which depends on the limits as well as the readings.',
})

export type QuotaTelemetry = Schema.Schema.Type<typeof QuotaTelemetrySchema>

export const TelemetryDataSchema = Schema.Struct({
  id: Schema.String,
  app: Schema.optionalKey(Schema.Union([AppBuildTelemetrySchema, Schema.NullOr(Schema.Unknown)])),
  collections: CollectionsTelemetrySchema,
  cluster: Schema.optionalKey(
    Schema.Union([ClusterTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  requests: Schema.optionalKey(
    Schema.Union([RequestsTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  memory: Schema.optionalKey(Schema.Union([MemoryTelemetrySchema, Schema.NullOr(Schema.Unknown)])),
  hardware: Schema.optionalKey(
    Schema.Union([HardwareTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  search_pool: Schema.optionalKey(
    Schema.Union([SearchThreadPoolTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
  quota: Schema.optionalKey(
    Schema.Union([QuotaTelemetrySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Resource quota this node is enforcing, and whether it is currently over it. The config is whatever this node last persisted, so a peer that missed a consensus update reports what it is actually applying rather than what the cluster agreed on. Absent for a token without global access, which `GET /quotas` requires as well.',
    }),
  ),
})

export type TelemetryData = Schema.Schema.Type<typeof TelemetryDataSchema>

export const MoveShardSchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  to_peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  from_peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  method: Schema.optionalKey(
    Schema.Union([ShardTransferMethodSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Method for transferring the shard from one node to another',
    }),
  ),
})

export type MoveShard = Schema.Schema.Type<typeof MoveShardSchema>

export const MoveShardOperationSchema = Schema.Struct({ move_shard: MoveShardSchema })

export type MoveShardOperation = Schema.Schema.Type<typeof MoveShardOperationSchema>

export const ReplicateShardSchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  to_peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  from_peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  method: Schema.optionalKey(
    Schema.Union([ShardTransferMethodSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Method for transferring the shard from one node to another',
    }),
  ),
})

export type ReplicateShard = Schema.Schema.Type<typeof ReplicateShardSchema>

export const ReplicateShardOperationSchema = Schema.Struct({
  replicate_shard: ReplicateShardSchema,
})

export type ReplicateShardOperation = Schema.Schema.Type<typeof ReplicateShardOperationSchema>

export const AbortShardTransferSchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  to_peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  from_peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
})

export type AbortShardTransfer = Schema.Schema.Type<typeof AbortShardTransferSchema>

export const AbortTransferOperationSchema = Schema.Struct({
  abort_transfer: AbortShardTransferSchema,
})

export type AbortTransferOperation = Schema.Schema.Type<typeof AbortTransferOperationSchema>

export const ReplicaSchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
})

export type Replica = Schema.Schema.Type<typeof ReplicaSchema>

export const DropReplicaOperationSchema = Schema.Struct({ drop_replica: ReplicaSchema })

export type DropReplicaOperation = Schema.Schema.Type<typeof DropReplicaOperationSchema>

export const CreateShardingKeySchema = Schema.Struct({
  shard_key: ShardKeySchema,
  shards_number: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
    ).annotate({
      description:
        'How many shards to create for this key If not specified, will use the default value from config',
    }),
  ),
  replication_factor: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
    ).annotate({
      description:
        'How many replicas to create for each shard If not specified, will use the default value from config',
    }),
  ),
  placement: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ),
      ),
    ).annotate({
      description:
        'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
    }),
  ),
  initial_state: Schema.optionalKey(
    Schema.Union([ReplicaStateSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
    }),
  ),
})

export type CreateShardingKey = Schema.Schema.Type<typeof CreateShardingKeySchema>

export const CreateShardingKeyOperationSchema = Schema.Struct({
  create_sharding_key: CreateShardingKeySchema,
})

export type CreateShardingKeyOperation = Schema.Schema.Type<typeof CreateShardingKeyOperationSchema>

export const DropShardingKeySchema = Schema.Struct({ shard_key: ShardKeySchema })

export type DropShardingKey = Schema.Schema.Type<typeof DropShardingKeySchema>

export const DropShardingKeyOperationSchema = Schema.Struct({
  drop_sharding_key: DropShardingKeySchema,
})

export type DropShardingKeyOperation = Schema.Schema.Type<typeof DropShardingKeyOperationSchema>

export const RestartTransferSchema = Schema.Struct({
  shard_id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
  from_peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  to_peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  method: ShardTransferMethodSchema,
})

export type RestartTransfer = Schema.Schema.Type<typeof RestartTransferSchema>

export const RestartTransferOperationSchema = Schema.Struct({
  restart_transfer: RestartTransferSchema,
})

export type RestartTransferOperation = Schema.Schema.Type<typeof RestartTransferOperationSchema>

export const StartReshardingSchema = Schema.Struct({
  direction: ReshardingDirectionSchema,
  peer_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({
      description:
        'Peer to create the new shard on, or to migrate points away from when scaling down. If not specified, the least loaded peer is picked when scaling up, a peer holding the removed shard when scaling down.',
    }),
  ),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Custom shard key to reshard, must already exist. If not specified, shards without a shard key are resharded.',
    }),
  ),
})

export type StartResharding = Schema.Schema.Type<typeof StartReshardingSchema>

export const StartReshardingOperationSchema = Schema.Struct({
  start_resharding: StartReshardingSchema,
})

export type StartReshardingOperation = Schema.Schema.Type<typeof StartReshardingOperationSchema>

export const AbortReshardingSchema = Schema.Struct({})

export type AbortResharding = Schema.Schema.Type<typeof AbortReshardingSchema>

export const AbortReshardingOperationSchema = Schema.Struct({
  abort_resharding: AbortReshardingSchema,
})

export type AbortReshardingOperation = Schema.Schema.Type<typeof AbortReshardingOperationSchema>

export const ReplicatePointsSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)])),
  from_shard_key: ShardKeySchema,
  to_shard_key: ShardKeySchema,
})

export type ReplicatePoints = Schema.Schema.Type<typeof ReplicatePointsSchema>

export const ReplicatePointsOperationSchema = Schema.Struct({
  replicate_points: ReplicatePointsSchema,
})

export type ReplicatePointsOperation = Schema.Schema.Type<typeof ReplicatePointsOperationSchema>

export const ClusterOperationsSchema = Schema.Union([
  MoveShardOperationSchema,
  ReplicateShardOperationSchema,
  AbortTransferOperationSchema,
  DropReplicaOperationSchema,
  CreateShardingKeyOperationSchema,
  DropShardingKeyOperationSchema,
  RestartTransferOperationSchema,
  StartReshardingOperationSchema,
  AbortReshardingOperationSchema,
  ReplicatePointsOperationSchema,
])

export type ClusterOperations = Schema.Schema.Type<typeof ClusterOperationsSchema>

export const SnapshotPrioritySchema = Schema.Literals(['no_sync', 'snapshot', 'replica']).annotate({
  description:
    'Defines source of truth for snapshot recovery:\n\n`NoSync` means - restore snapshot without *any* additional synchronization. `Snapshot` means - prefer snapshot data over the current state. `Replica` means - prefer existing data over the snapshot.',
})

export type SnapshotPriority = Schema.Schema.Type<typeof SnapshotPrioritySchema>

export const SnapshotRecoverSchema = Schema.Struct({
  location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
  }),
  priority: Schema.Union([SnapshotPrioritySchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
    }),
  checksum: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
    }),
  api_key: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description: 'Optional API key used when fetching the snapshot from a remote URL.',
    }),
})

export type SnapshotRecover = Schema.Schema.Type<typeof SnapshotRecoverSchema>

export const AliasDescriptionSchema = Schema.Struct({
  alias_name: Schema.String,
  collection_name: Schema.String,
}).annotate({ jsonSchemaExamples: [{ alias_name: 'blogs-title', collection_name: 'arivx-title' }] })

export type AliasDescription = Schema.Schema.Type<typeof AliasDescriptionSchema>

export const CollectionsAliasesResponseSchema = Schema.Struct({
  aliases: Schema.Array(AliasDescriptionSchema),
})

export type CollectionsAliasesResponse = Schema.Schema.Type<typeof CollectionsAliasesResponseSchema>

export const WriteOrderingSchema = Schema.Literals(['weak', 'medium', 'strong']).annotate({
  description:
    'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
})

export type WriteOrdering = Schema.Schema.Type<typeof WriteOrderingSchema>

export const ReadConsistencyTypeSchema = Schema.Literals(['majority', 'quorum', 'all']).annotate({
  description:
    '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
})

export type ReadConsistencyType = Schema.Schema.Type<typeof ReadConsistencyTypeSchema>

export const ReadConsistencySchema = Schema.Union([
  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ReadConsistencyTypeSchema,
]).annotate({
  description:
    'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
})

export type ReadConsistency = Schema.Schema.Type<typeof ReadConsistencySchema>

export const PointVectorsSchema = Schema.Struct({
  id: ExtendedPointIdSchema,
  vector: VectorStructSchema,
})

export type PointVectors = Schema.Schema.Type<typeof PointVectorsSchema>

export const UpdateVectorsSchema = Schema.Struct({
  points: Schema.Array(PointVectorsSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Points with named vectors' }),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  update_filter: Schema.optionalKey(Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)])),
})

export type UpdateVectors = Schema.Schema.Type<typeof UpdateVectorsSchema>

export const DeleteVectorsSchema = Schema.Struct({
  points: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ExtendedPointIdSchema)).annotate({
      description: 'Deletes values from each point in this list',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Deletes values from points that satisfy this filter condition',
    }),
  ),
  vector: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'Vector names' }),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
})

export type DeleteVectors = Schema.Schema.Type<typeof DeleteVectorsSchema>

export const GroupIdSchema = Schema.Union([
  Schema.String,
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
]).annotate({ description: 'Value of the group_by key, shared across all the hits in the group' })

export type GroupId = Schema.Schema.Type<typeof GroupIdSchema>

export const PointGroupSchema = Schema.Struct({
  hits: Schema.Array(ScoredPointSchema).annotate({
    description: 'Scored points that have the same value of the group_by key',
  }),
  id: GroupIdSchema,
  lookup: Schema.optionalKey(
    Schema.Union([RecordSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Record that has been looked up using the group id',
    }),
  ),
})

export type PointGroup = Schema.Schema.Type<typeof PointGroupSchema>

export const GroupsResultSchema = Schema.Struct({ groups: Schema.Array(PointGroupSchema) })

export type GroupsResult = Schema.Schema.Type<typeof GroupsResultSchema>

export const UpsertOperationSchema = Schema.Struct({ upsert: PointInsertOperationsSchema })

export type UpsertOperation = Schema.Schema.Type<typeof UpsertOperationSchema>

export const DeleteOperationSchema = Schema.Struct({ delete: PointsSelectorSchema })

export type DeleteOperation = Schema.Schema.Type<typeof DeleteOperationSchema>

export const SetPayloadOperationSchema = Schema.Struct({ set_payload: SetPayloadSchema })

export type SetPayloadOperation = Schema.Schema.Type<typeof SetPayloadOperationSchema>

export const OverwritePayloadOperationSchema = Schema.Struct({
  overwrite_payload: SetPayloadSchema,
})

export type OverwritePayloadOperation = Schema.Schema.Type<typeof OverwritePayloadOperationSchema>

export const DeletePayloadOperationSchema = Schema.Struct({ delete_payload: DeletePayloadSchema })

export type DeletePayloadOperation = Schema.Schema.Type<typeof DeletePayloadOperationSchema>

export const ClearPayloadOperationSchema = Schema.Struct({ clear_payload: PointsSelectorSchema })

export type ClearPayloadOperation = Schema.Schema.Type<typeof ClearPayloadOperationSchema>

export const UpdateVectorsOperationSchema = Schema.Struct({ update_vectors: UpdateVectorsSchema })

export type UpdateVectorsOperation = Schema.Schema.Type<typeof UpdateVectorsOperationSchema>

export const DeleteVectorsOperationSchema = Schema.Struct({ delete_vectors: DeleteVectorsSchema })

export type DeleteVectorsOperation = Schema.Schema.Type<typeof DeleteVectorsOperationSchema>

export const UpdateOperationSchema = Schema.Union([
  UpsertOperationSchema,
  DeleteOperationSchema,
  SetPayloadOperationSchema,
  OverwritePayloadOperationSchema,
  DeletePayloadOperationSchema,
  ClearPayloadOperationSchema,
  UpdateVectorsOperationSchema,
  DeleteVectorsOperationSchema,
])

export type UpdateOperation = Schema.Schema.Type<typeof UpdateOperationSchema>

export const UpdateOperationsSchema = Schema.Struct({
  operations: Schema.Array(UpdateOperationSchema),
})

export type UpdateOperations = Schema.Schema.Type<typeof UpdateOperationsSchema>

export const ShardSnapshotLocationSchema = Schema.Union([
  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  Schema.String,
])

export type ShardSnapshotLocation = Schema.Schema.Type<typeof ShardSnapshotLocationSchema>

export const ShardSnapshotRecoverSchema = Schema.Struct({
  location: ShardSnapshotLocationSchema,
  priority: Schema.Union([SnapshotPrioritySchema, Schema.NullOr(Schema.Unknown)]).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  checksum: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
    }),
  api_key: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description: 'Optional API key used when fetching the snapshot from a remote URL.',
    }),
})

export type ShardSnapshotRecover = Schema.Schema.Type<typeof ShardSnapshotRecoverSchema>

export const VersionInfoSchema = Schema.Struct({
  title: Schema.String,
  version: Schema.String,
  commit: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type VersionInfo = Schema.Schema.Type<typeof VersionInfoSchema>

export const CollectionExistenceSchema = Schema.Struct({ exists: Schema.Boolean }).annotate({
  description: 'State of existence of a collection, true = exists, false = does not exist',
})

export type CollectionExistence = Schema.Schema.Type<typeof CollectionExistenceSchema>

export const VectorInputSchema = Schema.Union([
  Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  SparseVectorSchema,
  Schema.Array(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  ExtendedPointIdSchema,
  DocumentSchema,
  ImageSchema,
  InferenceObjectSchema,
])

export type VectorInput = Schema.Schema.Type<typeof VectorInputSchema>

export const MmrSchema = Schema.Struct({
  diversity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1),
      ),
    ).annotate({
      description:
        'Tunable parameter for the MMR algorithm. Determines the balance between diversity and relevance.\n\nA higher value favors diversity (dissimilarity to selected results), while a lower value favors relevance (similarity to the query vector).\n\nMust be in the range [0, 1]. Default value is 0.5.',
    }),
  ),
  candidates_limit: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(16384),
      ),
    ).annotate({
      description:
        'The maximum number of candidates to consider for re-ranking.\n\nIf not specified, the `limit` value is used.',
    }),
  ),
}).annotate({
  description: 'Maximal Marginal Relevance (MMR) algorithm for re-ranking the points.',
})

export type Mmr = Schema.Schema.Type<typeof MmrSchema>

export const NearestQuerySchema = Schema.Struct({
  nearest: VectorInputSchema,
  mmr: Schema.optionalKey(
    Schema.Union([MmrSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Perform MMR (Maximal Marginal Relevance) reranking after search, using the same vector in this query to calculate relevance.',
    }),
  ),
})

export type NearestQuery = Schema.Schema.Type<typeof NearestQuerySchema>

export const RecommendStrategySchema = Schema.Literals([
  'average_vector',
  'best_score',
  'sum_scores',
]).annotate({
  description:
    'How to use positive and negative examples to find the results, default is `average_vector`:\n\n* `average_vector` - Average positive and negative vectors and create a single query with the formula `query = avg_pos + avg_pos - avg_neg`. Then performs normal search.\n\n* `best_score` - Uses custom search objective. Each candidate is compared against all examples, its score is then chosen from the `max(max_pos_score, max_neg_score)`. If the `max_neg_score` is chosen then it is squared and negated, otherwise it is just the `max_pos_score`.\n\n* `sum_scores` - Uses custom search objective. Compares against all inputs, sums all the scores. Scores against positive vectors are added, against negatives are subtracted.',
})

export type RecommendStrategy = Schema.Schema.Type<typeof RecommendStrategySchema>

export const RecommendInputSchema = Schema.Struct({
  positive: Schema.optionalKey(
    Schema.NullOr(Schema.Array(VectorInputSchema)).annotate({
      description: 'Look for vectors closest to the vectors from these points',
    }),
  ),
  negative: Schema.optionalKey(
    Schema.NullOr(Schema.Array(VectorInputSchema)).annotate({
      description: 'Try to avoid vectors like the vector from these points',
    }),
  ),
  strategy: Schema.optionalKey(
    Schema.Union([RecommendStrategySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'How to use the provided vectors to find the results',
    }),
  ),
})

export type RecommendInput = Schema.Schema.Type<typeof RecommendInputSchema>

export const RecommendQuerySchema = Schema.Struct({ recommend: RecommendInputSchema })

export type RecommendQuery = Schema.Schema.Type<typeof RecommendQuerySchema>

export const ContextPairSchema = Schema.Struct({
  positive: VectorInputSchema,
  negative: VectorInputSchema,
})

export type ContextPair = Schema.Schema.Type<typeof ContextPairSchema>

export const DiscoverInputSchema = Schema.Struct({
  target: VectorInputSchema,
  context: Schema.Union([
    ContextPairSchema,
    Schema.Array(ContextPairSchema),
    Schema.NullOr(Schema.Unknown),
  ]).annotate({ description: 'Search space will be constrained by these pairs of vectors' }),
})

export type DiscoverInput = Schema.Schema.Type<typeof DiscoverInputSchema>

export const DiscoverQuerySchema = Schema.Struct({ discover: DiscoverInputSchema })

export type DiscoverQuery = Schema.Schema.Type<typeof DiscoverQuerySchema>

export const ContextInputSchema = Schema.Union([
  ContextPairSchema,
  Schema.Array(ContextPairSchema),
  Schema.NullOr(Schema.Unknown),
])

export type ContextInput = Schema.Schema.Type<typeof ContextInputSchema>

export const ContextQuerySchema = Schema.Struct({ context: ContextInputSchema })

export type ContextQuery = Schema.Schema.Type<typeof ContextQuerySchema>

export const OrderByQuerySchema = Schema.Struct({ order_by: OrderByInterfaceSchema })

export type OrderByQuery = Schema.Schema.Type<typeof OrderByQuerySchema>

export const FusionSchema = Schema.Literals(['rrf', 'dbsf']).annotate({
  description:
    'Fusion algorithm allows to combine results of multiple prefetches.\n\nAvailable fusion algorithms:\n\n* `rrf` - Reciprocal Rank Fusion (with default parameters) * `dbsf` - Distribution-Based Score Fusion',
})

export type Fusion = Schema.Schema.Type<typeof FusionSchema>

export const FusionQuerySchema = Schema.Struct({ fusion: FusionSchema })

export type FusionQuery = Schema.Schema.Type<typeof FusionQuerySchema>

export const RrfSchema = Schema.Struct({
  k: Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)))
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'K parameter for reciprocal rank fusion' }),
  weights: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ).annotate({
      description:
        'Weights for each prefetch source. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches.',
    }),
  ),
}).annotate({ description: 'Parameters for Reciprocal Rank Fusion' })

export type Rrf = Schema.Schema.Type<typeof RrfSchema>

export const RrfQuerySchema = Schema.Struct({ rrf: RrfSchema })

export type RrfQuery = Schema.Schema.Type<typeof RrfQuerySchema>

export const DbsfSchema = Schema.Struct({
  weights: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ).annotate({
      description:
        'Weights for each prefetch source. Normalized scores of each prefetch are multiplied by its weight before being summed. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches. Weights must be non-negative.',
    }),
  ),
}).annotate({ description: 'Parameters for Distribution-Based Score Fusion' })

export type Dbsf = Schema.Schema.Type<typeof DbsfSchema>

export const DbsfQuerySchema = Schema.Struct({ dbsf: DbsfSchema })

export type DbsfQuery = Schema.Schema.Type<typeof DbsfQuerySchema>

export const GeoDistanceParamsSchema = Schema.Struct({
  origin: GeoPointSchema,
  to: Schema.String.annotate({
    description:
      'Payload field with the destination geo point. If the field holds several geo points, the distance to the nearest one is used',
  }),
})

export type GeoDistanceParams = Schema.Schema.Type<typeof GeoDistanceParamsSchema>

export const GeoDistanceSchema = Schema.Struct({ geo_distance: GeoDistanceParamsSchema })

export type GeoDistance = Schema.Schema.Type<typeof GeoDistanceSchema>

export const DatetimeExpressionSchema = Schema.Struct({ datetime: Schema.String })

export type DatetimeExpression = Schema.Schema.Type<typeof DatetimeExpressionSchema>

export const DatetimeKeyExpressionSchema = Schema.Struct({ datetime_key: Schema.String })

export type DatetimeKeyExpression = Schema.Schema.Type<typeof DatetimeKeyExpressionSchema>

type ExpressionType =
  | number
  | string
  | Schema.Schema.Type<typeof ConditionSchema>
  | Schema.Schema.Type<typeof GeoDistanceSchema>
  | Schema.Schema.Type<typeof DatetimeExpressionSchema>
  | Schema.Schema.Type<typeof DatetimeKeyExpressionSchema>
  | Schema.Schema.Type<typeof MultExpressionSchema>
  | Schema.Schema.Type<typeof SumExpressionSchema>
  | Schema.Schema.Type<typeof MaxExpressionSchema>
  | Schema.Schema.Type<typeof MinExpressionSchema>
  | Schema.Schema.Type<typeof NegExpressionSchema>
  | Schema.Schema.Type<typeof AbsExpressionSchema>
  | Schema.Schema.Type<typeof DivExpressionSchema>
  | Schema.Schema.Type<typeof SqrtExpressionSchema>
  | Schema.Schema.Type<typeof PowExpressionSchema>
  | Schema.Schema.Type<typeof ExpExpressionSchema>
  | Schema.Schema.Type<typeof Log10ExpressionSchema>
  | Schema.Schema.Type<typeof LnExpressionSchema>
  | Schema.Schema.Type<typeof AcoshExpressionSchema>
  | Schema.Schema.Type<typeof LinDecayExpressionSchema>
  | Schema.Schema.Type<typeof ExpDecayExpressionSchema>
  | Schema.Schema.Type<typeof GaussDecayExpressionSchema>

export const ExpressionSchema: Schema.Codec<ExpressionType, unknown> = Schema.Union([
  Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  Schema.String,
  ConditionSchema,
  GeoDistanceSchema,
  DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema,
  Schema.suspend(() => MultExpressionSchema),
  Schema.suspend(() => SumExpressionSchema),
  Schema.suspend(() => MaxExpressionSchema),
  Schema.suspend(() => MinExpressionSchema),
  Schema.suspend(() => NegExpressionSchema),
  Schema.suspend(() => AbsExpressionSchema),
  Schema.suspend(() => DivExpressionSchema),
  Schema.suspend(() => SqrtExpressionSchema),
  Schema.suspend(() => PowExpressionSchema),
  Schema.suspend(() => ExpExpressionSchema),
  Schema.suspend(() => Log10ExpressionSchema),
  Schema.suspend(() => LnExpressionSchema),
  Schema.suspend(() => AcoshExpressionSchema),
  Schema.suspend(() => LinDecayExpressionSchema),
  Schema.suspend(() => ExpDecayExpressionSchema),
  Schema.suspend(() => GaussDecayExpressionSchema),
])

export type Expression = Schema.Schema.Type<typeof ExpressionSchema>

type MultExpressionType = { mult: readonly Schema.Schema.Type<typeof ExpressionSchema>[] }

export const MultExpressionSchema: Schema.Codec<MultExpressionType, unknown> = Schema.Struct({
  mult: Schema.Array(Schema.suspend(() => ExpressionSchema)),
})

export type MultExpression = Schema.Schema.Type<typeof MultExpressionSchema>

type SumExpressionType = { sum: readonly Schema.Schema.Type<typeof ExpressionSchema>[] }

export const SumExpressionSchema: Schema.Codec<SumExpressionType, unknown> = Schema.Struct({
  sum: Schema.Array(Schema.suspend(() => ExpressionSchema)),
})

export type SumExpression = Schema.Schema.Type<typeof SumExpressionSchema>

type MaxExpressionType = { max: readonly Schema.Schema.Type<typeof ExpressionSchema>[] }

export const MaxExpressionSchema: Schema.Codec<MaxExpressionType, unknown> = Schema.Struct({
  max: Schema.Array(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'Largest of the given expressions. Requires at least one operand.' })

export type MaxExpression = Schema.Schema.Type<typeof MaxExpressionSchema>

type MinExpressionType = { min: readonly Schema.Schema.Type<typeof ExpressionSchema>[] }

export const MinExpressionSchema: Schema.Codec<MinExpressionType, unknown> = Schema.Struct({
  min: Schema.Array(Schema.suspend(() => ExpressionSchema)),
}).annotate({ description: 'Smallest of the given expressions. Requires at least one operand.' })

export type MinExpression = Schema.Schema.Type<typeof MinExpressionSchema>

type NegExpressionType = { neg: Schema.Schema.Type<typeof ExpressionSchema> }

export const NegExpressionSchema: Schema.Codec<NegExpressionType, unknown> = Schema.Struct({
  neg: Schema.suspend(() => ExpressionSchema),
})

export type NegExpression = Schema.Schema.Type<typeof NegExpressionSchema>

type AbsExpressionType = { abs: Schema.Schema.Type<typeof ExpressionSchema> }

export const AbsExpressionSchema: Schema.Codec<AbsExpressionType, unknown> = Schema.Struct({
  abs: Schema.suspend(() => ExpressionSchema),
})

export type AbsExpression = Schema.Schema.Type<typeof AbsExpressionSchema>

type DivExpressionType = { div: Schema.Schema.Type<typeof DivParamsSchema> }

export const DivExpressionSchema: Schema.Codec<DivExpressionType, unknown> = Schema.Struct({
  div: Schema.suspend(() => DivParamsSchema),
})

export type DivExpression = Schema.Schema.Type<typeof DivExpressionSchema>

type DivParamsType = {
  left: Schema.Schema.Type<typeof ExpressionSchema>
  right: Schema.Schema.Type<typeof ExpressionSchema>
  by_zero_default?: number | null
}

export const DivParamsSchema: Schema.Codec<DivParamsType, unknown> = Schema.Struct({
  left: Schema.suspend(() => ExpressionSchema),
  right: Schema.suspend(() => ExpressionSchema),
  by_zero_default: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
})

export type DivParams = Schema.Schema.Type<typeof DivParamsSchema>

type SqrtExpressionType = { sqrt: Schema.Schema.Type<typeof ExpressionSchema> }

export const SqrtExpressionSchema: Schema.Codec<SqrtExpressionType, unknown> = Schema.Struct({
  sqrt: Schema.suspend(() => ExpressionSchema),
})

export type SqrtExpression = Schema.Schema.Type<typeof SqrtExpressionSchema>

type PowExpressionType = { pow: Schema.Schema.Type<typeof PowParamsSchema> }

export const PowExpressionSchema: Schema.Codec<PowExpressionType, unknown> = Schema.Struct({
  pow: Schema.suspend(() => PowParamsSchema),
})

export type PowExpression = Schema.Schema.Type<typeof PowExpressionSchema>

type PowParamsType = {
  base: Schema.Schema.Type<typeof ExpressionSchema>
  exponent: Schema.Schema.Type<typeof ExpressionSchema>
}

export const PowParamsSchema: Schema.Codec<PowParamsType, unknown> = Schema.Struct({
  base: Schema.suspend(() => ExpressionSchema),
  exponent: Schema.suspend(() => ExpressionSchema),
})

export type PowParams = Schema.Schema.Type<typeof PowParamsSchema>

type ExpExpressionType = { exp: Schema.Schema.Type<typeof ExpressionSchema> }

export const ExpExpressionSchema: Schema.Codec<ExpExpressionType, unknown> = Schema.Struct({
  exp: Schema.suspend(() => ExpressionSchema),
})

export type ExpExpression = Schema.Schema.Type<typeof ExpExpressionSchema>

type Log10ExpressionType = { log10: Schema.Schema.Type<typeof ExpressionSchema> }

export const Log10ExpressionSchema: Schema.Codec<Log10ExpressionType, unknown> = Schema.Struct({
  log10: Schema.suspend(() => ExpressionSchema),
})

export type Log10Expression = Schema.Schema.Type<typeof Log10ExpressionSchema>

type LnExpressionType = { ln: Schema.Schema.Type<typeof ExpressionSchema> }

export const LnExpressionSchema: Schema.Codec<LnExpressionType, unknown> = Schema.Struct({
  ln: Schema.suspend(() => ExpressionSchema),
})

export type LnExpression = Schema.Schema.Type<typeof LnExpressionSchema>

type AcoshExpressionType = { acosh: Schema.Schema.Type<typeof ExpressionSchema> }

export const AcoshExpressionSchema: Schema.Codec<AcoshExpressionType, unknown> = Schema.Struct({
  acosh: Schema.suspend(() => ExpressionSchema),
})

export type AcoshExpression = Schema.Schema.Type<typeof AcoshExpressionSchema>

type LinDecayExpressionType = { lin_decay: Schema.Schema.Type<typeof DecayParamsExpressionSchema> }

export const LinDecayExpressionSchema: Schema.Codec<LinDecayExpressionType, unknown> =
  Schema.Struct({ lin_decay: Schema.suspend(() => DecayParamsExpressionSchema) })

export type LinDecayExpression = Schema.Schema.Type<typeof LinDecayExpressionSchema>

type DecayParamsExpressionType = {
  x: Schema.Schema.Type<typeof ExpressionSchema>
  target?: Schema.Schema.Type<typeof ExpressionSchema> | ({ [key: string]: unknown } | null)
  scale?: number | null
  midpoint?: number | null
}

export const DecayParamsExpressionSchema: Schema.Codec<DecayParamsExpressionType, unknown> =
  Schema.Struct({
    x: Schema.suspend(() => ExpressionSchema),
    target: Schema.optionalKey(
      Schema.Union([
        Schema.suspend(() => ExpressionSchema),
        Schema.NullOr(Schema.Unknown),
      ]).annotate({ description: 'The target value to start decaying from. Defaults to 0.' }),
    ),
    scale: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      }),
    ),
    midpoint: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      }),
    ),
  })

export type DecayParamsExpression = Schema.Schema.Type<typeof DecayParamsExpressionSchema>

type ExpDecayExpressionType = { exp_decay: Schema.Schema.Type<typeof DecayParamsExpressionSchema> }

export const ExpDecayExpressionSchema: Schema.Codec<ExpDecayExpressionType, unknown> =
  Schema.Struct({ exp_decay: Schema.suspend(() => DecayParamsExpressionSchema) })

export type ExpDecayExpression = Schema.Schema.Type<typeof ExpDecayExpressionSchema>

type GaussDecayExpressionType = {
  gauss_decay: Schema.Schema.Type<typeof DecayParamsExpressionSchema>
}

export const GaussDecayExpressionSchema: Schema.Codec<GaussDecayExpressionType, unknown> =
  Schema.Struct({ gauss_decay: Schema.suspend(() => DecayParamsExpressionSchema) })

export type GaussDecayExpression = Schema.Schema.Type<typeof GaussDecayExpressionSchema>

export const FormulaQuerySchema = Schema.Struct({
  formula: ExpressionSchema,
  defaults: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))),
})

export type FormulaQuery = Schema.Schema.Type<typeof FormulaQuerySchema>

export const SampleSchema = Schema.Literal('random')

export type Sample = Schema.Schema.Type<typeof SampleSchema>

export const SampleQuerySchema = Schema.Struct({ sample: SampleSchema })

export type SampleQuery = Schema.Schema.Type<typeof SampleQuerySchema>

export const FeedbackItemSchema = Schema.Struct({
  example: VectorInputSchema,
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type FeedbackItem = Schema.Schema.Type<typeof FeedbackItemSchema>

export const NaiveFeedbackStrategyParamsSchema = Schema.Struct({
  a: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  b: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
  ),
  c: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
})

export type NaiveFeedbackStrategyParams = Schema.Schema.Type<
  typeof NaiveFeedbackStrategyParamsSchema
>

export const NaiveFeedbackStrategySchema = Schema.Struct({
  naive: NaiveFeedbackStrategyParamsSchema,
})

export type NaiveFeedbackStrategy = Schema.Schema.Type<typeof NaiveFeedbackStrategySchema>

export const FeedbackStrategySchema = Schema.Union([NaiveFeedbackStrategySchema])

export type FeedbackStrategy = Schema.Schema.Type<typeof FeedbackStrategySchema>

export const RelevanceFeedbackInputSchema = Schema.Struct({
  target: VectorInputSchema,
  feedback: Schema.Array(FeedbackItemSchema),
  strategy: FeedbackStrategySchema,
})

export type RelevanceFeedbackInput = Schema.Schema.Type<typeof RelevanceFeedbackInputSchema>

export const RelevanceFeedbackQuerySchema = Schema.Struct({
  relevance_feedback: RelevanceFeedbackInputSchema,
})

export type RelevanceFeedbackQuery = Schema.Schema.Type<typeof RelevanceFeedbackQuerySchema>

export const Bm25ParamsSchema = Schema.Struct({
  k: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
      ),
    ).annotate({ description: 'Term frequency saturation. Default is 1.2.' }),
  ),
  b: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1),
      ),
    ).annotate({
      description: 'Document length normalization, from 0 (none) to 1 (full). Default is 0.75.',
    }),
  ),
})

export type Bm25Params = Schema.Schema.Type<typeof Bm25ParamsSchema>

export const Bm25ScoringSchema = Schema.Struct({ bm25: Bm25ParamsSchema })

export type Bm25Scoring = Schema.Schema.Type<typeof Bm25ScoringSchema>

export const TextQueryScoringSchema = Schema.Union([Bm25ScoringSchema]).annotate({
  description: 'Parameters of one scorer, keyed by its name.',
})

export type TextQueryScoring = Schema.Schema.Type<typeof TextQueryScoringSchema>

export const TextQueryInputSchema = Schema.Struct({
  query: Schema.String.annotate({
    description: "Text to search for, tokenized by the field's text index.",
  }),
  scoring: Schema.optionalKey(
    Schema.Union([TextQueryScoringSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        "Parameters of the scorer, keyed by its name. They must match the `scoring` type of the field's text index. If absent, the scorer runs with its defaults.",
    }),
  ),
})

export type TextQueryInput = Schema.Schema.Type<typeof TextQueryInputSchema>

export const TextInterfaceSchema = Schema.Union([Schema.String, TextQueryInputSchema]).annotate({
  description: 'The text to search for, or the text with scorer parameters.',
})

export type TextInterface = Schema.Schema.Type<typeof TextInterfaceSchema>

export const TextQuerySchema = Schema.Struct({ text: TextInterfaceSchema }).annotate({
  description:
    "Rank by BM25 over the text index of the payload field named by `using`, which must have `scoring` set. A point scores when it holds any of the query's terms: required or excluded terms belong in the request's `filter`.",
})

export type TextQuery = Schema.Schema.Type<typeof TextQuerySchema>

export const QuerySchema = Schema.Union([
  NearestQuerySchema,
  RecommendQuerySchema,
  DiscoverQuerySchema,
  ContextQuerySchema,
  OrderByQuerySchema,
  FusionQuerySchema,
  RrfQuerySchema,
  DbsfQuerySchema,
  FormulaQuerySchema,
  SampleQuerySchema,
  RelevanceFeedbackQuerySchema,
  TextQuerySchema,
])

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const QueryInterfaceSchema = Schema.Union([VectorInputSchema, QuerySchema])

export type QueryInterface = Schema.Schema.Type<typeof QueryInterfaceSchema>

export const QuantizationSearchParamsSchema = Schema.Struct({
  ignore: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If true, quantized vectors are ignored. Default is false.',
  }),
  rescore: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, use original vectors to re-score top-k results. Might require more time in case if original vectors are stored on disk. If not set, qdrant decides automatically apply rescoring or not.',
    }),
  ),
  oversampling: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Oversampling factor for quantization. Default is 1.0.\n\nDefines how many extra vectors should be preselected using quantized index, and then re-scored using original vectors.\n\nFor example, if `oversampling` is 2.4 and `limit` is 100, then 240 vectors will be preselected using quantized index, and then top-100 will be returned after re-scoring.',
    }),
  ),
}).annotate({ description: 'Additional parameters of the search' })

export type QuantizationSearchParams = Schema.Schema.Type<typeof QuantizationSearchParamsSchema>

export const AcornSearchParamsSchema = Schema.Struct({
  enable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true, then ACORN may be used for the HNSW search based on filters selectivity. Improves search recall for searches with multiple low-selectivity payload filters, at cost of performance.',
  }),
  max_selectivity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'Maximum selectivity of filters to enable ACORN.\n\nIf estimated filters selectivity is higher than this value, ACORN will not be used. Selectivity is estimated as: `estimated number of points satisfying the filters / total number of points`.\n\n0.0 for never, 1.0 for always. Default is 0.4.',
    }),
  ),
}).annotate({ description: 'ACORN-related search parameters' })

export type AcornSearchParams = Schema.Schema.Type<typeof AcornSearchParamsSchema>

export const IdfScopeSchema = Schema.Literal('global').annotate({
  description: 'Named IDF scope without a corpus filter.',
})

export type IdfScope = Schema.Schema.Type<typeof IdfScopeSchema>

export const IdfCorpusParamsSchema = Schema.Struct({ corpus: FilterSchema }).annotate({
  description: 'IDF statistics computed over the points matching a corpus filter.',
})

export type IdfCorpusParams = Schema.Schema.Type<typeof IdfCorpusParamsSchema>

export const IdfParamsSchema = Schema.Union([IdfScopeSchema, IdfCorpusParamsSchema]).annotate({
  description:
    'Population over which IDF statistics are computed for scoring — the *IDF corpus*.\n\n- `"global"` — collection-wide statistics, same as omitting the parameter. - `{ "corpus": <filter> }` — document count and per-term document frequencies (and, for BM25 over a text index, the average document length) are computed over the points matching the corpus filter only. The corpus is independent of the retrieval filter and is usually broader than it.',
})

export type IdfParams = Schema.Schema.Type<typeof IdfParamsSchema>

export const SearchParamsSchema = Schema.Struct({
  hnsw_ef: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Params relevant to HNSW index Size of the beam in a beam-search. Larger the value - more accurate the result, more time required for search.',
    }),
  ),
  exact: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Search without approximation. If set to true, search may run long but with exact results. Cannot be used together with `max_sparse_dims`.',
  }),
  quantization: Schema.optionalKey(
    Schema.Union([QuantizationSearchParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Quantization params',
    }),
  ),
  indexed_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If enabled, the engine will only perform search among indexed or small segments. Using this option prevents slow searches in case of delayed index, but does not guarantee that all uploaded vectors will be included in search results',
  }),
  acorn: Schema.optionalKey(
    Schema.Union([AcornSearchParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'ACORN search params',
    }),
  ),
  idf: Schema.optionalKey(
    Schema.Union([IdfParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Which population IDF statistics are computed over. By default (or with explicit `"global"`) statistics are collection-wide. Only applicable to sparse vectors with the IDF modifier enabled, and to BM25 over a text index.',
    }),
  ),
  max_sparse_dims: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "Only applicable to sparse vectors. Keep only the provided number of dimensions from the query. Dimensions are selected by largest absolute weight. This parameter enables approximate sparse search (Qdrant's default is exact): use with caution. Cannot be used together with `exact`.",
    }),
  ),
}).annotate({ description: 'Additional parameters of the search' })

export type SearchParams = Schema.Schema.Type<typeof SearchParamsSchema>

export const LookupLocationSchema = Schema.Struct({
  collection: Schema.String.annotate({ description: 'Name of the collection used for lookup' }),
  vector: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Optional name of the vector field within the collection. If not provided, the default vector field will be used.',
    }),
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    }),
  ),
}).annotate({
  description:
    'Defines a location to use for looking up the vector. Specifies collection and vector field name.',
})

export type LookupLocation = Schema.Schema.Type<typeof LookupLocationSchema>

type PrefetchType = {
  prefetch?: PrefetchType | readonly PrefetchType[] | ({ [key: string]: unknown } | null)
  query?: Schema.Schema.Type<typeof QueryInterfaceSchema> | ({ [key: string]: unknown } | null)
  using?: string | null
  filter?: Schema.Schema.Type<typeof FilterSchema> | ({ [key: string]: unknown } | null)
  params?: Schema.Schema.Type<typeof SearchParamsSchema> | ({ [key: string]: unknown } | null)
  score_threshold?: number | null
  limit?: number | null
  lookup_from?:
    | Schema.Schema.Type<typeof LookupLocationSchema>
    | ({ [key: string]: unknown } | null)
}

export const PrefetchSchema: Schema.Codec<PrefetchType, unknown> = Schema.Struct({
  prefetch: Schema.Union([
    Schema.suspend(() => PrefetchSchema),
    Schema.Array(Schema.suspend(() => PrefetchSchema)),
    Schema.NullOr(Schema.Unknown),
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetches.',
    }),
  query: Schema.optionalKey(
    Schema.Union([QueryInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    }),
  ),
  using: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Filter conditions - return only those points that satisfy the specified conditions.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Union([SearchParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Search params for when there is no prefetch',
    }),
  ),
  score_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Return points with scores better than this threshold.' }),
  ),
  limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max number of points to return. Default is 10.',
    }),
  ),
  lookup_from: Schema.Union([LookupLocationSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    }),
})

export type Prefetch = Schema.Schema.Type<typeof PrefetchSchema>

export const QueryRequestSchema = Schema.Struct({
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  prefetch: Schema.Union([
    PrefetchSchema,
    Schema.Array(PrefetchSchema),
    Schema.NullOr(Schema.Unknown),
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
    }),
  query: Schema.optionalKey(
    Schema.Union([QueryInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    }),
  ),
  using: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Filter conditions - return only those points that satisfy the specified conditions.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Union([SearchParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Search params for when there is no prefetch',
    }),
  ),
  score_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Return points with scores better than this threshold.' }),
  ),
  limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max number of points to return. Default is 10.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Offset of the result. Skip this many points. Default is 0',
    }),
  ),
  with_vector: Schema.optionalKey(
    Schema.Union([WithVectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Options for specifying which vectors to include into the response. Default is false.',
    }),
  ),
  with_payload: Schema.optionalKey(
    Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Options for specifying which payload to include or not. Default is false.',
    }),
  ),
  lookup_from: Schema.Union([LookupLocationSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    }),
})

export type QueryRequest = Schema.Schema.Type<typeof QueryRequestSchema>

export const BatchErrorModeSchema = Schema.Literals(['fail_batch', 'fail_query']).annotate({
  description:
    'Defines how an error in one of the queries of a batch affects the whole batch\n\n* `fail_batch` - default, an error in any query fails the whole batch request * `fail_query` - an error caused by a query itself (e.g. a referenced point is not found) fails only that query. Its result is returned with empty `points` and the `error` field set, other queries are executed normally. Errors not related to a specific query (e.g. timeout, unavailable shards, strict mode) still fail the whole batch.',
})

export type BatchErrorMode = Schema.Schema.Type<typeof BatchErrorModeSchema>

export const QueryRequestBatchSchema = Schema.Struct({
  searches: Schema.Array(QueryRequestSchema),
  on_error: Schema.optionalKey(
    Schema.Union([BatchErrorModeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'What to do if one of the queries in the batch fails. Default: `fail_batch`',
    }),
  ),
})

export type QueryRequestBatch = Schema.Schema.Type<typeof QueryRequestBatchSchema>

export const QueryBatchErrorCodeSchema = Schema.Literals([
  'point_not_found',
  'not_found',
  'bad_request',
  'other',
]).annotate({
  description:
    'Category of an error of a single query in a batch\n\n* `point_not_found` - a point referenced by the query (e.g. as a recommend example) does not exist * `not_found` - some other object referenced by the query does not exist * `bad_request` - the query is invalid * `other` - any other error',
})

export type QueryBatchErrorCode = Schema.Schema.Type<typeof QueryBatchErrorCodeSchema>

export const QueryBatchErrorSchema = Schema.Struct({
  code: QueryBatchErrorCodeSchema,
  message: Schema.String.annotate({ description: 'Human-readable description of the error' }),
  point_id: Schema.optionalKey(
    Schema.Union([ExtendedPointIdSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'ID of the point which was not found, if `code` is `point_not_found`',
    }),
  ),
}).annotate({ description: 'Error of a single query in a batch' })

export type QueryBatchError = Schema.Schema.Type<typeof QueryBatchErrorSchema>

export const QueryResponseSchema = Schema.Struct({
  points: Schema.Array(ScoredPointSchema),
  error: Schema.optionalKey(
    Schema.Union([QueryBatchErrorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Error of this query, if it failed. Only set in batch responses requested with `on_error: fail_query`.',
    }),
  ),
})

export type QueryResponse = Schema.Schema.Type<typeof QueryResponseSchema>

export const WithLookupSchema = Schema.Struct({
  collection: Schema.String.annotate({
    description: 'Name of the collection to use for points lookup',
  }),
  with_payload: Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
    .annotate({ description: 'Options for specifying which payload to include (or not)' }),
  with_vectors: Schema.Union([WithVectorSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Options for specifying which vectors to include (or not)' }),
})

export type WithLookup = Schema.Schema.Type<typeof WithLookupSchema>

export const WithLookupInterfaceSchema = Schema.Union([Schema.String, WithLookupSchema])

export type WithLookupInterface = Schema.Schema.Type<typeof WithLookupInterfaceSchema>

export const QueryGroupsRequestSchema = Schema.Struct({
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  prefetch: Schema.Union([
    PrefetchSchema,
    Schema.Array(PrefetchSchema),
    Schema.NullOr(Schema.Unknown),
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
    }),
  query: Schema.optionalKey(
    Schema.Union([QueryInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    }),
  ),
  using: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Filter conditions - return only those points that satisfy the specified conditions.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Union([SearchParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Search params for when there is no prefetch',
    }),
  ),
  score_threshold: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Return points with scores better than this threshold.' }),
  ),
  with_vector: Schema.optionalKey(
    Schema.Union([WithVectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Options for specifying which vectors to include into the response. Default is false.',
    }),
  ),
  with_payload: Schema.optionalKey(
    Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Options for specifying which payload to include or not. Default is false.',
    }),
  ),
  lookup_from: Schema.Union([LookupLocationSchema, Schema.NullOr(Schema.Unknown)])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    }),
  group_by: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
  }),
  group_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Maximum amount of points to return per group. Default is 3.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Maximum amount of groups to return. Default is 10.',
    }),
  ),
  with_lookup: Schema.optionalKey(
    Schema.Union([WithLookupInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Look for points in another collection using the group ids',
    }),
  ),
})

export type QueryGroupsRequest = Schema.Schema.Type<typeof QueryGroupsRequestSchema>

export const SearchMatrixRequestSchema = Schema.Struct({
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Look only for points which satisfies this conditions',
    }),
  ),
  sample: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2))).annotate({
      description: 'How many points to select and search within. Default is 10.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'How many neighbours per sample to find. Default is 3.',
    }),
  ),
  using: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Define which vector name to use for querying. If missing, the default vector is used.',
    }),
  ),
})

export type SearchMatrixRequest = Schema.Schema.Type<typeof SearchMatrixRequestSchema>

export const SearchMatrixOffsetsResponseSchema = Schema.Struct({
  offsets_row: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
  ).annotate({ description: 'Row indices of the matrix' }),
  offsets_col: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
  ).annotate({ description: 'Column indices of the matrix' }),
  scores: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({ description: 'Scores associated with matrix coordinates' }),
  ids: Schema.Array(ExtendedPointIdSchema).annotate({ description: 'Ids of the points in order' }),
})

export type SearchMatrixOffsetsResponse = Schema.Schema.Type<
  typeof SearchMatrixOffsetsResponseSchema
>

export const SearchMatrixPairSchema = Schema.Struct({
  a: ExtendedPointIdSchema,
  b: ExtendedPointIdSchema,
  score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
}).annotate({ description: 'Pair of points (a, b) with score' })

export type SearchMatrixPair = Schema.Schema.Type<typeof SearchMatrixPairSchema>

export const SearchMatrixPairsResponseSchema = Schema.Struct({
  pairs: Schema.Array(SearchMatrixPairSchema).annotate({
    description: 'List of pairs of points with scores',
  }),
})

export type SearchMatrixPairsResponse = Schema.Schema.Type<typeof SearchMatrixPairsResponseSchema>

export const FacetRequestSchema = Schema.Struct({
  shard_key: Schema.optionalKey(
    Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
  ),
  key: Schema.String.annotate({ description: 'Payload key to use for faceting.' }),
  limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Max number of hits to return. Default is 10.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Filter conditions - only consider points that satisfy these conditions.',
    }),
  ),
  exact: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
    }),
  ),
})

export type FacetRequest = Schema.Schema.Type<typeof FacetRequestSchema>

export const FacetValueSchema = Schema.Union([
  Schema.String,
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  Schema.Boolean,
])

export type FacetValue = Schema.Schema.Type<typeof FacetValueSchema>

export const FacetValueHitSchema = Schema.Struct({
  value: FacetValueSchema,
  count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type FacetValueHit = Schema.Schema.Type<typeof FacetValueHitSchema>

export const FacetResponseSchema = Schema.Struct({ hits: Schema.Array(FacetValueHitSchema) })

export type FacetResponse = Schema.Schema.Type<typeof FacetResponseSchema>

export const ModelUsageSchema = Schema.Struct({
  tokens: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
})

export type ModelUsage = Schema.Schema.Type<typeof ModelUsageSchema>

export const InferenceUsageSchema = Schema.Struct({
  models: Schema.Record(Schema.String, ModelUsageSchema),
})

export type InferenceUsage = Schema.Schema.Type<typeof InferenceUsageSchema>

export const UsageSchema = Schema.Struct({
  hardware: Schema.optionalKey(Schema.Union([HardwareUsageSchema, Schema.NullOr(Schema.Unknown)])),
  inference: Schema.optionalKey(
    Schema.Union([InferenceUsageSchema, Schema.NullOr(Schema.Unknown)]),
  ),
}).annotate({ description: 'Usage of the hardware resources, spent to process the request' })

export type Usage = Schema.Schema.Type<typeof UsageSchema>

export const ShardKeyDescriptionSchema = Schema.Struct({ key: ShardKeySchema })

export type ShardKeyDescription = Schema.Schema.Type<typeof ShardKeyDescriptionSchema>

export const ShardKeysResponseSchema = Schema.Struct({
  shard_keys: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ShardKeyDescriptionSchema)).annotate({
      description: 'The existing shard keys. Only available when sharding method is `custom`',
    }),
  ),
})

export type ShardKeysResponse = Schema.Schema.Type<typeof ShardKeysResponseSchema>

export const OptimizationsSummarySchema = Schema.Struct({
  queued_optimizations: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({
    description:
      'Number of pending optimizations in the queue. Each optimization will take one or more unoptimized segments and produce one optimized segment.',
  }),
  queued_segments: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of unoptimized segments in the queue.',
  }),
  queued_points: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of points in unoptimized segments in the queue.',
  }),
  idle_segments: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: "Number of segments that don't require optimization.",
  }),
})

export type OptimizationsSummary = Schema.Schema.Type<typeof OptimizationsSummarySchema>

export const OptimizationSegmentInfoSchema = Schema.Struct({
  uuid: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the segment.',
  }),
  points_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of non-deleted points in the segment.',
  }),
})

export type OptimizationSegmentInfo = Schema.Schema.Type<typeof OptimizationSegmentInfoSchema>

type ProgressTreeType = {
  name: string
  started_at?: string | null
  finished_at?: string | null
  duration_sec?: number | null
  done?: number | null
  total?: number | null
  children?: readonly ProgressTreeType[]
}

export const ProgressTreeSchema: Schema.Codec<ProgressTreeType, unknown> = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the operation.' }),
  started_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'When the operation started.' }),
  ),
  finished_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'When the operation finished.' }),
  ),
  duration_sec: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'For finished operations, how long they took, in seconds.',
    }),
  ),
  done: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ description: 'Number of completed units of work, if applicable.' }),
  ),
  total: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ description: 'Total number of units of work, if applicable and known.' }),
  ),
  children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ProgressTreeSchema)).annotate({
      description: 'Child operations.',
    }),
  ),
})

export type ProgressTree = Schema.Schema.Type<typeof ProgressTreeSchema>

export const OptimizationSchema = Schema.Struct({
  uuid: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier of the optimization process.\n\nAfter the optimization is complete, a new segment will be created with this UUID.',
  }),
  optimizer: Schema.String.annotate({
    description: 'Name of the optimizer that performed this optimization.',
  }),
  status: TrackerStatusSchema,
  segments: Schema.Array(OptimizationSegmentInfoSchema).annotate({
    description:
      'Segments being optimized.\n\nAfter the optimization is complete, these segments will be replaced by the new optimized segment.',
  }),
  progress: ProgressTreeSchema,
})

export type Optimization = Schema.Schema.Type<typeof OptimizationSchema>

export const PendingOptimizationSchema = Schema.Struct({
  optimizer: Schema.String.annotate({
    description: 'Name of the optimizer that scheduled this optimization.',
  }),
  segments: Schema.Array(OptimizationSegmentInfoSchema).annotate({
    description: 'Segments that will be optimized.',
  }),
})

export type PendingOptimization = Schema.Schema.Type<typeof PendingOptimizationSchema>

export const OptimizationsResponseSchema = Schema.Struct({
  summary: OptimizationsSummarySchema,
  running: Schema.Array(OptimizationSchema).annotate({
    description: 'Currently running optimizations.',
  }),
  queued: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PendingOptimizationSchema)).annotate({
      description: 'An estimated queue of pending optimizations. Requires `?with=queued`.',
    }),
  ),
  completed: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OptimizationSchema)).annotate({
      description:
        'Completed optimizations. Requires `?with=completed`. Limited by `?completed_limit=N`.',
    }),
  ),
  idle_segments: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OptimizationSegmentInfoSchema)).annotate({
      description: "Segments that don't require optimization. Requires `?with=idle_segments`.",
    }),
  ),
}).annotate({ description: 'Optimizations progress for the collection' })

export type OptimizationsResponse = Schema.Schema.Type<typeof OptimizationsResponseSchema>

export const DistributedReplicaTelemetrySchema = Schema.Struct({
  peer_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Peer ID hosting this replica' }),
  state: ReplicaStateSchema,
  status: Schema.optionalKey(
    Schema.Union([ShardStatusSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Shard status',
    }),
  ),
  total_optimized_points: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Total optimized points',
    }),
  ),
  vectors_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Estimated vectors size in bytes',
    }),
  ),
  payloads_size_bytes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Estimated payloads size in bytes',
    }),
  ),
  num_points: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Approximate number of points',
    }),
  ),
  num_vectors: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Approximate number of vectors',
    }),
  ),
  num_vectors_by_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    ).annotate({ description: 'Approximate number of vectors by name' }),
  ),
  shard_cleaning_status: Schema.optionalKey(
    Schema.Union([ShardCleanStatusTelemetrySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'Shard cleaning task status. After a resharding, a cleanup task is performed to remove outdated points from this shard.',
    }),
  ),
  partial_snapshot: Schema.optionalKey(
    Schema.Union([PartialSnapshotTelemetrySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Partial snapshot telemetry',
    }),
  ),
})

export type DistributedReplicaTelemetry = Schema.Schema.Type<
  typeof DistributedReplicaTelemetrySchema
>

export const DistributedShardTelemetrySchema = Schema.Struct({
  id: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Shard ID',
  }),
  key: Schema.optionalKey(
    Schema.Union([ShardKeySchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Optional shard key',
    }),
  ),
  replicas: Schema.Array(DistributedReplicaTelemetrySchema).annotate({
    description: 'Replica information',
  }),
})

export type DistributedShardTelemetry = Schema.Schema.Type<typeof DistributedShardTelemetrySchema>

export const DistributedCollectionTelemetrySchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Collection name' }),
  shards: Schema.optionalKey(
    Schema.NullOr(Schema.Array(DistributedShardTelemetrySchema)).annotate({
      description: 'Shards topology',
    }),
  ),
  reshardings: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ReshardingInfoSchema)).annotate({
      description: 'Ongoing resharding operations',
    }),
  ),
  shard_transfers: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ShardTransferInfoSchema)).annotate({
      description: 'Ongoing shard transfers',
    }),
  ),
})

export type DistributedCollectionTelemetry = Schema.Schema.Type<
  typeof DistributedCollectionTelemetrySchema
>

export const DistributedPeerDetailsSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Qdrant version' }),
  role: Schema.optionalKey(
    Schema.Union([StateRoleSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Consensus role for the peer',
    }),
  ),
  is_voter: Schema.Boolean.annotate({
    description: 'Whether it can participate in leader elections',
  }),
  term: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Election term' }),
  commit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Latest accepted commit' }),
  num_pending_operations: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Number of operations pending for being applied' }),
  consensus_thread_status: ConsensusThreadStatusSchema,
})

export type DistributedPeerDetails = Schema.Schema.Type<typeof DistributedPeerDetailsSchema>

export const DistributedPeerInfoSchema = Schema.Struct({
  uri: Schema.String.annotate({ description: 'URI of the peer' }),
  responsive: Schema.Boolean.annotate({
    description: 'Whether this peer responded for this request',
  }),
  details: Schema.optionalKey(
    Schema.Union([DistributedPeerDetailsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'If responsive, these details should be available',
    }),
  ),
})

export type DistributedPeerInfo = Schema.Schema.Type<typeof DistributedPeerInfoSchema>

export const DistributedClusterTelemetrySchema = Schema.Struct({
  enabled: Schema.Boolean,
  number_of_peers: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ),
  ),
  peers: Schema.Record(Schema.String, DistributedPeerInfoSchema),
})

export type DistributedClusterTelemetry = Schema.Schema.Type<
  typeof DistributedClusterTelemetrySchema
>

export const DistributedTelemetryDataSchema = Schema.Struct({
  collections: Schema.Record(Schema.String, DistributedCollectionTelemetrySchema),
  cluster: Schema.optionalKey(
    Schema.Union([DistributedClusterTelemetrySchema, Schema.NullOr(Schema.Unknown)]),
  ),
})

export type DistributedTelemetryData = Schema.Schema.Type<typeof DistributedTelemetryDataSchema>

export const DenseVectorConfigSchema = Schema.Struct({
  size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65536),
  ).annotate({ description: 'Dimensionality of the vectors' }),
  distance: DistanceSchema,
  multivector_config: Schema.optionalKey(
    Schema.Union([MultiVectorConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Configuration for multi-vector points (e.g., ColBERT)',
    }),
  ),
  datatype: Schema.optionalKey(
    Schema.Union([VectorStorageDatatypeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Element storage type (Float32, Float16, Uint8, Turbo4, Turbo8, Turbo16)',
    }),
  ),
}).annotate({
  description:
    'Configuration for creating a new dense named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation. Storage type, index type, and quantization are inferred.',
})

export type DenseVectorConfig = Schema.Schema.Type<typeof DenseVectorConfigSchema>

export const DenseVectorNameConfigSchema = Schema.Struct({
  dense: DenseVectorConfigSchema,
}).annotate({ description: 'Wrapper for dense vector creation config.' })

export type DenseVectorNameConfig = Schema.Schema.Type<typeof DenseVectorNameConfigSchema>

export const SparseVectorConfigSchema = Schema.Struct({
  modifier: Schema.optionalKey(
    Schema.Union([ModifierSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Value modifier for sparse vectors (e.g., IDF)',
    }),
  ),
  datatype: Schema.optionalKey(
    Schema.Union([VectorStorageDatatypeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'Datatype used to store weights in the index',
    }),
  ),
}).annotate({
  description:
    'Configuration for creating a new sparse named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation.',
})

export type SparseVectorConfig = Schema.Schema.Type<typeof SparseVectorConfigSchema>

export const SparseVectorNameConfigSchema = Schema.Struct({
  sparse: SparseVectorConfigSchema,
}).annotate({ description: 'Wrapper for sparse vector creation config.' })

export type SparseVectorNameConfig = Schema.Schema.Type<typeof SparseVectorNameConfigSchema>

export const VectorNameConfigSchema = Schema.Union([
  DenseVectorNameConfigSchema,
  SparseVectorNameConfigSchema,
]).annotate({
  description:
    'Configuration for creating a new named vector.\n\nContains only the immutable properties that define a vector space. Storage type, index, and quantization are determined automatically based on the segment type and can be configured separately later.\n\nExample JSON for a dense vector: ```json { "dense": { "size": 768, "distance": "Cosine" } } ```\n\nExample JSON for a sparse vector: ```json { "sparse": { "modifier": "Idf" } } ```',
})

export type VectorNameConfig = Schema.Schema.Type<typeof VectorNameConfigSchema>

export const QuotaUsageSchema = Schema.Struct({
  resident_memory_percent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
    }),
  ),
  disk_usage_percent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: "Used space of this node's storage filesystem, as a percentage of its capacity.",
    }),
  ),
}).annotate({
  description:
    'Utilization of the quota-managed resources **on this node alone** — memory and disk are node-local, so a peer under its limit says nothing about the rest of the cluster.\n\nA field is `null` when the platform does not expose the underlying stat.',
})

export type QuotaUsage = Schema.Schema.Type<typeof QuotaUsageSchema>

export const PeerQuotaUsageSchema = Schema.Struct({
  exceeded: Schema.Boolean.annotate({
    description:
      'Whether this peer is at or over one of the enforced limits, and so is currently refusing updates. Always false while the quota is disabled.',
  }),
  resident_memory_percent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
    }),
  ),
  disk_usage_percent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: "Used space of this node's storage filesystem, as a percentage of its capacity.",
    }),
  ),
}).annotate({ description: 'What one peer reports about the quota it is enforcing.' })

export type PeerQuotaUsage = Schema.Schema.Type<typeof PeerQuotaUsageSchema>

export const QuotaStatusSchema = Schema.Struct({
  config: QuotaConfigSchema,
  usage: QuotaUsageSchema,
  peers: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, PeerQuotaUsageSchema)).annotate({
      description:
        'Utilization reported by each peer, keyed by peer ID, including the one that served the request.\n\nOnly peers that answered are listed: a peer missing from the map could not be reached, which is itself worth seeing. Absent entirely outside distributed mode, where there are no peers to ask.',
    }),
  ),
}).annotate({
  description:
    'Quota configuration in effect, and how close each peer is to it.\n\nThe configuration is cluster-wide; the utilization is not. `usage` is the node that served the request, and `peers` is what every peer that answered reports about itself — memory and disk are node-local, so one peer being under its limit says nothing about the others.',
})

export type QuotaStatus = Schema.Schema.Type<typeof QuotaStatusSchema>

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api-key',
  description: 'Authorization key, either read-write or read-only',
}
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getCollectionsCollectionNameShardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(ShardKeysResponseSchema),
    }),
  ),
})

export const putCollectionsCollectionNameShardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateShardingKeySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postCollectionsCollectionNameShardsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DropShardingKeySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getCollectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(CollectionsResponseSchema),
    }),
  ),
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(CollectionInfoSchema),
    }),
  ),
})

export const putCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateCollectionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const patchCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCollectionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postCollectionsAliasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangeAliasesOperationSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putCollectionsCollectionNameIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateFieldIndexSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const getCollectionsCollectionNameExistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(CollectionExistenceSchema),
    }),
  ),
})

export const deleteCollectionsCollectionNameIndexFieldNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collection_name: Schema.String, field_name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const putCollectionsCollectionNameVectorsVectorNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collection_name: Schema.String, vector_name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VectorNameConfigSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const deleteCollectionsCollectionNameVectorsVectorNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collection_name: Schema.String, vector_name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const getCollectionsCollectionNameClusterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(CollectionClusterInfoSchema),
    }),
  ),
})

export const postCollectionsCollectionNameClusterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClusterOperationsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getCollectionsCollectionNameOptimizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      with: Schema.optionalKey(Schema.String),
      completed_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(16))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(OptimizationsResponseSchema),
    }),
  ),
})

export const getCollectionsCollectionNameAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(CollectionsAliasesResponseSchema),
    }),
  ),
})

export const postCollectionsCollectionNameSnapshotsUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      priority: Schema.optionalKey(SnapshotPrioritySchema),
      checksum: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ snapshot: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(Schema.Boolean),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const putCollectionsCollectionNameSnapshotsRecoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SnapshotRecoverSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(Schema.Boolean),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const getCollectionsCollectionNameSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Array(SnapshotDescriptionSchema)),
    }),
  ),
})

export const postCollectionsCollectionNameSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(SnapshotDescriptionSchema),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const getCollectionsCollectionNameSnapshotsSnapshotNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collection_name: Schema.String, snapshot_name: Schema.String }),
  ),
})

export const deleteCollectionsCollectionNameSnapshotsSnapshotNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collection_name: Schema.String, snapshot_name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(Schema.Boolean),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const getCollectionsCollectionNameShardsShardIdSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_name: Schema.String,
      shard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postCollectionsCollectionNameShardsShardIdSnapshotsUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_name: Schema.String,
      shard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      priority: Schema.optionalKey(SnapshotPrioritySchema),
      checksum: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ snapshot: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(Schema.Boolean),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const putCollectionsCollectionNameShardsShardIdSnapshotsRecoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_name: Schema.String,
      shard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ShardSnapshotRecoverSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(Schema.Boolean),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const getCollectionsCollectionNameShardsShardIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_name: Schema.String,
      shard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Array(SnapshotDescriptionSchema)),
    }),
  ),
})

export const postCollectionsCollectionNameShardsShardIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_name: Schema.String,
      shard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(SnapshotDescriptionSchema),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_name: Schema.String,
      shard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      snapshot_name: Schema.String,
    }),
  ),
})

export const deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        collection_name: Schema.String,
        shard_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        snapshot_name: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        wait: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Time spent to process this request' }),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ]),
    ),
  })

export const getCollectionsCollectionNamePointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_name: Schema.String,
      id: Schema.Union([
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ jsonSchemaExamples: [42] }),
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
        }),
      ]).annotate({ description: 'Type, used for specifying point ID in user interface' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(RecordSchema),
    }),
  ),
})

export const putCollectionsCollectionNamePointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PointInsertOperationsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PointRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Array(RecordSchema)),
    }),
  ),
})

export const postCollectionsCollectionNamePointsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PointsSelectorSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const putCollectionsCollectionNamePointsVectorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateVectorsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsVectorsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeleteVectorsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const putCollectionsCollectionNamePointsPayloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetPayloadSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsPayloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetPayloadSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsPayloadDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeletePayloadSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsPayloadClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PointsSelectorSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(UpdateResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(WriteOrderingSchema),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOperationsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Array(UpdateResultSchema)),
    }),
  ),
})

export const postCollectionsCollectionNamePointsScrollHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ScrollRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(ScrollResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CountRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(CountResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNameFacetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FacetRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(FacetResponseSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(QueryResponseSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsQueryBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryRequestBatchSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Array(QueryResponseSchema)),
    }),
  ),
})

export const postCollectionsCollectionNamePointsQueryGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryGroupsRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(GroupsResultSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsSearchMatrixPairsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchMatrixRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(SearchMatrixPairsResponseSchema),
    }),
  ),
})

export const postCollectionsCollectionNamePointsSearchMatrixOffsetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consistency: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ReadConsistencyTypeSchema,
        ]).annotate({
          description:
            'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchMatrixRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(SearchMatrixOffsetsResponseSchema),
    }),
  ),
})

export const getHandler = defineHandler({ response: Schema.toStandardSchemaV1(VersionInfoSchema) })

export const getTelemetryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      anonymize: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      details_level: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      per_collection: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(TelemetryDataSchema),
    }),
  ),
})

export const getMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      anonymize: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      per_collection: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
    }),
  ),
})

export const getHealthzHandler = defineHandler({})

export const getLivezHandler = defineHandler({})

export const getReadyzHandler = defineHandler({})

export const getIssuesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteIssuesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getClusterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(ClusterStatusSchema),
    }),
  ),
})

export const getClusterTelemetryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      details_level: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(DistributedTelemetryDataSchema),
    }),
  ),
})

export const postClusterRecoverHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteClusterPeerPeerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      peer_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getQuotasHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(QuotaStatusSchema),
    }),
  ),
})

export const putQuotasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotaConfigSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getAliasesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(CollectionsAliasesResponseSchema),
    }),
  ),
})

export const getSnapshotsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
        Schema.withDecodingDefault(Effect.succeed(null)),
      ),
      time: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'Time spent to process this request',
          jsonSchemaExamples: [0.002],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      result: Schema.optionalKey(Schema.Array(SnapshotDescriptionSchema)),
    }),
  ),
})

export const postSnapshotsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(SnapshotDescriptionSchema),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const getSnapshotsSnapshotNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String })),
})

export const deleteSnapshotsSnapshotNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Time spent to process this request',
            jsonSchemaExamples: [0.002],
          }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        result: Schema.optionalKey(Schema.Boolean),
      }),
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Time spent to process this request' }),
        ),
        status: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})
