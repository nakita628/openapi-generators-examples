import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ErrorResponseSchema = type({
  'time?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Time spent to process this request'),
  'status?': type({ 'error?': type('string').describe('Description of the occurred error.') }),
  'result?': type(type({})).or('null'),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const CollectionDescriptionSchema = type({ name: 'string' })

export type CollectionDescription = typeof CollectionDescriptionSchema.infer

export const CollectionsResponseSchema = type({
  collections: type(CollectionDescriptionSchema).array(),
})

export type CollectionsResponse = typeof CollectionsResponseSchema.infer

export const CollectionStatusSchema = type("'green' | 'yellow' | 'grey' | 'red'").describe(
  "Current state of the collection. `Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
)

export type CollectionStatus = typeof CollectionStatusSchema.infer

export const OptimizersStatusSchema = type(
  type("'ok'").describe('Optimizers are reporting as expected'),
)
  .or(type({ error: 'string', '+': 'reject' }).describe('Something wrong happened with optimizers'))
  .describe('Current state of the collection')

export type OptimizersStatus = typeof OptimizersStatusSchema.infer

export const CollectionWarningSchema = type({ message: type('string').describe('Warning message') })

export type CollectionWarning = typeof CollectionWarningSchema.infer

export const DistanceSchema = type("'Cosine' | 'Euclid' | 'Dot' | 'Manhattan'").describe(
  'Type of internal tags, build from payload Distance function types used to compare vectors',
)

export type Distance = typeof DistanceSchema.infer

export const MemorySchema = type("'cold' | 'cached' | 'pinned'").describe(
  "Memory placement of a component's data.\n\nData is always persisted on disk regardless of this setting; it only controls how the data is held in RAM.\n\nOptions:\n\n* `Cold` - Data is not pre-loaded from disk to RAM. Preferred for rarely queried components or components larger than RAM size. First request might be slow, but data is cached with usage.\n\n* `Cached` - Data is pre-loaded into disk-cache RAM on start. First request is fast, but data may be evicted if there is not enough memory and some other component's data is used more frequently.\n\n* `Pinned` - Data is loaded in RAM and never evicted. First request is fast, but the component must fit in RAM at all times. Recommended for frequently queried small components like quantized vectors or primary indexes.",
)

export type Memory = typeof MemorySchema.infer

export const IndexingAlgorithmSchema = type("'auto' | 'hnsw'").describe(
  'Algorithm that builds the HNSW graph. Searches work the same way on graphs built by any of them.\n\n* `auto` - Pick per segment: PiPNN for the main graph of large segments with vectors it supports, HNSW otherwise. Default.\n\n* `hnsw` - Insert the points one by one into the graph. `ef_construct` controls the quality.',
)

export type IndexingAlgorithm = typeof IndexingAlgorithmSchema.infer

export const IndexingEffortSchema = type("'low' | 'medium' | 'high' | 'xhigh'").describe(
  'How much work the graph build may spend on quality. Higher efforts take longer to build and give more accurate searches.\n\nSets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. An `ef_construct` set explicitly takes precedence.',
)

export type IndexingEffort = typeof IndexingEffortSchema.infer

export const HnswConfigDiffSchema = type({
  'm?': type('number.integer >= 0 | null').describe(
    'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
  ),
  'ef_construct?': type('number.integer >= 4 | null').describe(
    'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build the index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
  ),
  'full_scan_threshold?': type('number.integer >= 10 | null').describe(
    'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
  ),
  'max_indexing_threads?': type('number.integer >= 0 | null').describe(
    'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of building broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
  ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, the index will be stored in RAM. Default: false',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
    ),
  'payload_m?': type('number.integer >= 0 | null').describe(
    'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
  ),
  'inline_storage?': type('boolean | null').describe(
    'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
  ),
  'indexing_algorithm?': type(IndexingAlgorithmSchema)
    .or('unknown | null')
    .describe('Algorithm that builds the graph. Default: `auto`.'),
  'indexing_effort?': type(IndexingEffortSchema)
    .or('unknown | null')
    .describe(
      'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
    ),
})

export type HnswConfigDiff = typeof HnswConfigDiffSchema.infer

export const ScalarTypeSchema = type("'int8'")

export type ScalarType = typeof ScalarTypeSchema.infer

export const ScalarQuantizationConfigSchema = type({
  type: ScalarTypeSchema,
  'quantile?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(1),
  )
    .or('null')
    .describe(
      'Quantile for quantization. Expected value range in [0.5, 1.0]. If not set - use the whole range of values',
    ),
  'always_ram?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true - quantized vectors always will be stored in RAM, ignoring the config of main storage',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    ),
})

export type ScalarQuantizationConfig = typeof ScalarQuantizationConfigSchema.infer

export const ScalarQuantizationSchema = type({ scalar: ScalarQuantizationConfigSchema })

export type ScalarQuantization = typeof ScalarQuantizationSchema.infer

export const CompressionRatioSchema = type("'x4' | 'x8' | 'x16' | 'x32' | 'x64'")

export type CompressionRatio = typeof CompressionRatioSchema.infer

export const ProductQuantizationConfigSchema = type({
  compression: CompressionRatioSchema,
  'always_ram?': type('boolean | null').describe('Deprecated: use `memory` instead.'),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    ),
})

export type ProductQuantizationConfig = typeof ProductQuantizationConfigSchema.infer

export const ProductQuantizationSchema = type({ product: ProductQuantizationConfigSchema })

export type ProductQuantization = typeof ProductQuantizationSchema.infer

export const BinaryQuantizationEncodingSchema = type("'one_bit' | 'two_bits' | 'one_and_half_bits'")

export type BinaryQuantizationEncoding = typeof BinaryQuantizationEncodingSchema.infer

export const BinaryQuantizationQueryEncodingSchema = type(
  "'default' | 'binary' | 'scalar4bits' | 'scalar8bits'",
)

export type BinaryQuantizationQueryEncoding = typeof BinaryQuantizationQueryEncodingSchema.infer

export const BinaryQuantizationConfigSchema = type({
  'always_ram?': type('boolean | null').describe('Deprecated: use `memory` instead.'),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    ),
  'encoding?': type(BinaryQuantizationEncodingSchema).or('unknown | null'),
  'query_encoding?': type(BinaryQuantizationQueryEncodingSchema)
    .or('unknown | null')
    .describe(
      'Asymmetric quantization configuration allows a query to have different quantization than stored vectors. It can increase the accuracy of search at the cost of performance.',
    ),
})

export type BinaryQuantizationConfig = typeof BinaryQuantizationConfigSchema.infer

export const BinaryQuantizationSchema = type({ binary: BinaryQuantizationConfigSchema })

export type BinaryQuantization = typeof BinaryQuantizationSchema.infer

export const TurboQuantBitSizeSchema = type("'bits1' | 'bits1_5' | 'bits2' | 'bits4' | 'bits8'")

export type TurboQuantBitSize = typeof TurboQuantBitSizeSchema.infer

export const TurboQuantQuantizationConfigSchema = type({
  'always_ram?': type('boolean | null').describe('Deprecated: use `memory` instead.'),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    ),
  'bits?': type(TurboQuantBitSizeSchema).or('unknown | null'),
})

export type TurboQuantQuantizationConfig = typeof TurboQuantQuantizationConfigSchema.infer

export const TurboQuantizationSchema = type({ turbo: TurboQuantQuantizationConfigSchema })

export type TurboQuantization = typeof TurboQuantizationSchema.infer

export const QuantizationConfigSchema = type(
  type(type(ScalarQuantizationSchema).or(ProductQuantizationSchema)).or(BinaryQuantizationSchema),
).or(TurboQuantizationSchema)

export type QuantizationConfig = typeof QuantizationConfigSchema.infer

export const DatatypeSchema = type(
  "'float32' | 'uint8' | 'float16' | 'turbo4' | 'turbo8' | 'turbo16'",
)

export type Datatype = typeof DatatypeSchema.infer

export const MultiVectorComparatorSchema = type("'max_sim'")

export type MultiVectorComparator = typeof MultiVectorComparatorSchema.infer

export const MultiVectorConfigSchema = type({ comparator: MultiVectorComparatorSchema })

export type MultiVectorConfig = typeof MultiVectorConfigSchema.infer

export const VectorParamsSchema = type({
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 65536n || ctx.mustBe('at most 65536'))
    .describe('Size of a vectors used'),
  distance: DistanceSchema,
  'hnsw_config?': type(HnswConfigDiffSchema)
    .or('unknown | null')
    .describe(
      'Custom params for HNSW index. If none - values from collection configuration are used.',
    ),
  'quantization_config?': type(QuantizationConfigSchema)
    .or('unknown | null')
    .describe(
      'Custom params for quantization. If none - values from collection configuration are used.',
    ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency Default: false',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage. Default: `cached` (`cold` if `on_disk` is set to true).',
    ),
  'datatype?': type(DatatypeSchema)
    .or('unknown | null')
    .describe(
      'Defines which datatype should be used to represent vectors in the storage. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are stored as unsigned 8-bit integers, 1 byte. It expects vector elements to be in range `[0, 255]`. - For `turbo4` datatype - vectors are quantized to 4 bits per element using the TurboQuant algorithm. - For `turbo8` datatype - vectors are quantized to 8 bits per element using the TurboQuant algorithm. - For `turbo16` datatype - vectors are quantized to 16 bits per element using the TurboQuant algorithm.',
    ),
  'multivector_config?': type(MultiVectorConfigSchema).or('unknown | null'),
}).describe('Params of single vector data storage')

export type VectorParams = typeof VectorParamsSchema.infer

export const VectorsConfigSchema = type(VectorParamsSchema)
  .or(type({ '[string]': VectorParamsSchema }))
  .describe(
    'Vector params separator for single and multiple vector modes Single mode:\n\n{ "size": 128, "distance": "Cosine" }\n\nor multiple mode:\n\n{ "default": { "size": 128, "distance": "Cosine" } }',
  )

export type VectorsConfig = typeof VectorsConfigSchema.infer

export const ShardingMethodSchema = type("'auto' | 'custom'")

export type ShardingMethod = typeof ShardingMethodSchema.infer

export const PayloadStorageParamsSchema = type({
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the payload storage. Overrides the deprecated `on_disk_payload` flag if both are set. `pinned` is not supported for payload storage. Default: `cold` (`cached` if `on_disk_payload` is set to false).',
    ),
}).describe('Params of the payload storage')

export type PayloadStorageParams = typeof PayloadStorageParamsSchema.infer

export const IdTrackerParamsSchema = type({
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the point id mapping in indexed segments: `cold` keeps it on disk and reads it on demand, `cached` keeps it on disk but primes the page cache with it on load, `pinned` keeps it in RAM. Default: `pinned`.',
    ),
}).describe('Params of the point id tracker')

export type IdTrackerParams = typeof IdTrackerParamsSchema.infer

export const SparseIndexParamsSchema = type({
  'full_scan_threshold?': type('number.integer >= 0 | null').describe(
    'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
  ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. Store index on disk. If set to false, the index will be stored in RAM. Default: false',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'datatype?': type(DatatypeSchema)
    .or('unknown | null')
    .describe(
      'Defines which datatype should be used for the index. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are quantized to unsigned 8-bit integers, 1 byte. Quantization to fit byte range `[0, 255]` happens during indexing automatically, so the actual vector data does not need to conform to this range.',
    ),
}).describe('Configuration for sparse inverted index.')

export type SparseIndexParams = typeof SparseIndexParamsSchema.infer

export const ModifierSchema = type("'none' | 'idf'").describe(
  'If used, include weight modification, which will be applied to sparse vectors at query time: None - no modification (default) Idf - inverse document frequency, based on statistics of the collection',
)

export type Modifier = typeof ModifierSchema.infer

export const SparseVectorParamsSchema = type({
  'index?': type(SparseIndexParamsSchema)
    .or('unknown | null')
    .describe('Custom params for index. If none - values from collection configuration are used.'),
  'modifier?': type(ModifierSchema)
    .or('unknown | null')
    .describe('Configures addition value modifications for sparse vectors. Default: none'),
}).describe('Params of single sparse vector data storage')

export type SparseVectorParams = typeof SparseVectorParamsSchema.infer

export const CollectionParamsSchema = type({
  'vectors?': VectorsConfigSchema,
  'shard_number?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1',
  ).describe('Number of shards the collection has'),
  'sharding_method?': type(ShardingMethodSchema)
    .or('unknown | null')
    .describe(
      'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
    ),
  'replication_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1',
  ).describe('Number of replicas for each shard'),
  'write_consistency_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1',
  ).describe(
    'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
  ),
  'read_fan_out_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
  ).describe(
    'Defines how many additional replicas should be processing read request at the same time. Default value is Auto, which means that fan-out will be determined automatically based on the busyness of the local replica. Having more than 0 might be useful to smooth latency spikes of individual nodes.',
  ),
  'read_fan_out_delay_ms?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe(
      'Define number of milliseconds to wait before attempting to read from another replica. This setting can help to reduce latency spikes in case of occasional slow replicas. Default is 0, which means delayed fan out request is disabled.',
    ),
  'on_disk_payload?': type('boolean | null').describe(
    "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
  ),
  'payload?': type(PayloadStorageParamsSchema)
    .or('unknown | null')
    .describe('Configuration of the payload storage'),
  'id_tracker?': type(IdTrackerParamsSchema)
    .or('unknown | null')
    .describe('Configuration of the point id tracker'),
  'sparse_vectors?': type(type({ '[string]': SparseVectorParamsSchema }))
    .or('null')
    .describe('Configuration of the sparse vector storage'),
})

export type CollectionParams = typeof CollectionParamsSchema.infer

export const HnswConfigSchema = type({
  m: type('number.integer >= 0').describe(
    'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
  ),
  'ef_construct?': type('number.integer >= 4 | null').describe(
    'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
  ),
  full_scan_threshold: type('number.integer >= 0').describe(
    'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
  ),
  'max_indexing_threads?': type('number.integer >= 0').describe(
    'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of slow building or broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
  ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, index will be stored in RAM. Default: false',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
    ),
  'payload_m?': type('number.integer >= 0 | null').describe(
    'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
  ),
  'inline_storage?': type('boolean | null').describe(
    'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
  ),
  'indexing_algorithm?': type(IndexingAlgorithmSchema)
    .or('unknown | null')
    .describe('Algorithm that builds the graph. Default: `auto`.'),
  'indexing_effort?': type(IndexingEffortSchema)
    .or('unknown | null')
    .describe(
      'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
    ),
}).describe('Config of HNSW index')

export type HnswConfig = typeof HnswConfigSchema.infer

export const OptimizersConfigSchema = type({
  'deleted_threshold?': type('number >= 0 & number <= 1').describe(
    'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
  ),
  'vacuum_min_vector_number?': type('number.integer >= 100').describe(
    'The minimal number of vectors in a segment, required to perform segment optimization',
  ),
  default_segment_number: type('number.integer >= 0').describe(
    'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads. If `default_segment_number = 0`, will be automatically selected by the number of available CPUs.',
  ),
  'max_segment_size?': type('number.integer >= 1 | null').describe(
    'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexing speed is more important - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256 If not set, will be automatically selected considering the number of available CPUs.',
  ),
  'memmap_threshold?': type('number.integer >= 0 | null').describe(
    'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`. Internally it will use the largest threshold possible.\n\nNote: 1Kb = 1 vector of size 256',
  ),
  'indexing_threshold?': type('number.integer >= 0 | null').describe(
    'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 10,000, based on experiments and observations.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
  ),
  flush_interval_sec: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Minimum interval between forced flushes.'),
  'max_optimization_threads?': type('number.integer >= 0 | null').describe(
    'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If null - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
  ),
  'prevent_unoptimized?': type('boolean | null').describe(
    'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
  ),
})

export type OptimizersConfig = typeof OptimizersConfigSchema.infer

export const WalConfigSchema = type({
  wal_capacity_mb: type('number.integer >= 1').describe('Size of a single WAL segment in MB'),
  wal_segments_ahead: type('number.integer >= 0').describe(
    'Number of WAL segments to create ahead of actually used ones',
  ),
  'wal_retain_closed?': type('number.integer >= 1').describe(
    'Number of closed WAL segments to keep',
  ),
})

export type WalConfig = typeof WalConfigSchema.infer

export const StrictModeMultivectorOutputSchema = type({
  'max_vectors?': type('number.integer >= 0 | null').describe(
    'Max number of vectors in a multivector',
  ),
})

export type StrictModeMultivectorOutput = typeof StrictModeMultivectorOutputSchema.infer

export const StrictModeMultivectorConfigOutputSchema = type({
  '[string]': StrictModeMultivectorOutputSchema,
})

export type StrictModeMultivectorConfigOutput = typeof StrictModeMultivectorConfigOutputSchema.infer

export const StrictModeSparseOutputSchema = type({
  'max_length?': type('number.integer >= 0 | null').describe('Max length of sparse vector'),
})

export type StrictModeSparseOutput = typeof StrictModeSparseOutputSchema.infer

export const StrictModeSparseConfigOutputSchema = type({ '[string]': StrictModeSparseOutputSchema })

export type StrictModeSparseConfigOutput = typeof StrictModeSparseConfigOutputSchema.infer

export const StrictModeConfigOutputSchema = type({
  'enabled?': type('boolean | null').describe(
    'Whether strict mode is enabled for a collection or not.',
  ),
  'max_query_limit?': type('number.integer >= 0 | null').describe(
    "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
  ),
  'max_timeout?': type('number.integer >= 0 | null').describe('Max allowed `timeout` parameter.'),
  'unindexed_filtering_retrieve?': type('boolean | null').describe(
    'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
  ),
  'unindexed_filtering_update?': type('boolean | null').describe(
    'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
  ),
  'require_tenant_filter?': type('boolean | null').describe(
    'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
  ),
  'search_max_hnsw_ef?': type('number.integer >= 0 | null').describe(
    'Max HNSW value allowed in search parameters.',
  ),
  'search_allow_exact?': type('boolean | null').describe('Whether exact search is allowed or not.'),
  'search_max_oversampling?': type('number | null').describe(
    'Max oversampling value allowed in search.',
  ),
  'upsert_max_batchsize?': type('number.integer >= 0 | null').describe(
    'Max batchsize when upserting',
  ),
  'search_max_batchsize?': type('number.integer >= 0 | null').describe(
    'Max batchsize when searching',
  ),
  'max_collection_vector_size_bytes?': type('number.integer >= 0 | null').describe(
    'Max size of a collections vector storage in bytes, ignoring replicas.',
  ),
  'read_rate_limit?': type('number.integer >= 0 | null').describe(
    'Max number of read operations per minute per replica',
  ),
  'write_rate_limit?': type('number.integer >= 0 | null').describe(
    'Max number of write operations per minute per replica',
  ),
  'max_collection_payload_size_bytes?': type('number.integer >= 0 | null').describe(
    'Max size of a collections payload storage in bytes',
  ),
  'max_points_count?': type('number.integer >= 0 | null').describe(
    'Max number of points estimated in a collection',
  ),
  'filter_max_conditions?': type('number.integer >= 0 | null').describe(
    'Max conditions a filter can have.',
  ),
  'condition_max_size?': type('number.integer >= 0 | null').describe(
    'Max size of a condition, eg. items in `MatchAny`.',
  ),
  'multivector_config?': type(StrictModeMultivectorConfigOutputSchema)
    .or('unknown | null')
    .describe('Multivector configuration'),
  'sparse_config?': type(StrictModeSparseConfigOutputSchema)
    .or('unknown | null')
    .describe('Sparse vector configuration'),
  'max_payload_index_count?': type('number.integer >= 0 | null').describe(
    'Max number of payload indexes in a collection',
  ),
  'max_resident_memory_percent?': type('number.integer >= 0 | null').describe(
    'Deprecated: use the node-wide quota config instead. Reject memory-consuming update operations when resident memory exceeds this percentage of total RAM (1-100)',
  ),
})

export type StrictModeConfigOutput = typeof StrictModeConfigOutputSchema.infer

export const PayloadSchema = type('unknown')

export type Payload = typeof PayloadSchema.infer

export const CollectionConfigSchema = type({
  params: CollectionParamsSchema,
  hnsw_config: HnswConfigSchema,
  optimizer_config: OptimizersConfigSchema,
  'wal_config?': type(WalConfigSchema).or('unknown | null'),
  'quantization_config?': type(QuantizationConfigSchema).or('unknown | null'),
  'strict_mode_config?': type(StrictModeConfigOutputSchema).or('unknown | null'),
  'metadata?': type(PayloadSchema)
    .or('unknown | null')
    .describe(
      'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
    ),
}).describe('Information about the collection configuration')

export type CollectionConfig = typeof CollectionConfigSchema.infer

export const PayloadSchemaTypeSchema = type(
  "'keyword' | 'integer' | 'float' | 'geo' | 'text' | 'bool' | 'datetime' | 'uuid'",
).describe('All possible names of payload types')

export type PayloadSchemaType = typeof PayloadSchemaTypeSchema.infer

export const KeywordIndexTypeSchema = type("'keyword'")

export type KeywordIndexType = typeof KeywordIndexTypeSchema.infer

export const KeywordIndexParamsSchema = type({
  type: KeywordIndexTypeSchema,
  'is_tenant?': type('boolean | null').describe(
    'If true - used for tenant optimization. Default: false.',
  ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'enable_hnsw?': type('boolean | null').describe(
    'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
  ),
  'prefix?': type('boolean | null').describe(
    'If true, enable prefix matching (`match: { "prefix": ... }`) on this field. Default: false.',
  ),
  'nested?': type('string | null').describe(
    "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
  ),
})

export type KeywordIndexParams = typeof KeywordIndexParamsSchema.infer

export const IntegerIndexTypeSchema = type("'integer'")

export type IntegerIndexType = typeof IntegerIndexTypeSchema.infer

export const IntegerIndexParamsSchema = type({
  type: IntegerIndexTypeSchema,
  'lookup?': type('boolean | null').describe('If true - support direct lookups. Default is true.'),
  'range?': type('boolean | null').describe('If true - support ranges filters. Default is true.'),
  'is_principal?': type('boolean | null').describe(
    'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests. Default is false.',
  ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'enable_hnsw?': type('boolean | null').describe(
    'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
  ),
  'nested?': type('string | null').describe(
    "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
  ),
})

export type IntegerIndexParams = typeof IntegerIndexParamsSchema.infer

export const FloatIndexTypeSchema = type("'float'")

export type FloatIndexType = typeof FloatIndexTypeSchema.infer

export const FloatIndexParamsSchema = type({
  type: FloatIndexTypeSchema,
  'is_principal?': type('boolean | null').describe(
    'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
  ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'enable_hnsw?': type('boolean | null').describe(
    'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
  ),
  'nested?': type('string | null').describe(
    "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
  ),
})

export type FloatIndexParams = typeof FloatIndexParamsSchema.infer

export const GeoIndexTypeSchema = type("'geo'")

export type GeoIndexType = typeof GeoIndexTypeSchema.infer

export const GeoIndexParamsSchema = type({
  type: GeoIndexTypeSchema,
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'enable_hnsw?': type('boolean | null').describe(
    'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
  ),
  'nested?': type('string | null').describe(
    "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
  ),
})

export type GeoIndexParams = typeof GeoIndexParamsSchema.infer

export const TextIndexTypeSchema = type("'text'")

export type TextIndexType = typeof TextIndexTypeSchema.infer

export const TokenizerTypeSchema = type(
  "'prefix' | 'whitespace' | 'word' | 'multilingual' | 'code'",
)

export type TokenizerType = typeof TokenizerTypeSchema.infer

export const LanguageSchema = type.enumerated(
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
)

export type Language = typeof LanguageSchema.infer

export const StopwordsSetSchema = type({
  'languages?': type(
    type(LanguageSchema)
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe(
      'Set of languages to use for stopwords. Multiple pre-defined lists of stopwords can be combined.',
    ),
  'custom?': type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe('Custom stopwords set. Will be merged with the languages set.'),
})

export type StopwordsSet = typeof StopwordsSetSchema.infer

export const StopwordsInterfaceSchema = type(LanguageSchema).or(StopwordsSetSchema)

export type StopwordsInterface = typeof StopwordsInterfaceSchema.infer

export const SnowballSchema = type("'snowball'")

export type Snowball = typeof SnowballSchema.infer

export const SnowballLanguageSchema = type
  .enumerated(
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
  )
  .describe('Languages supported by snowball stemmer.')

export type SnowballLanguage = typeof SnowballLanguageSchema.infer

export const SnowballParamsSchema = type({ type: SnowballSchema, language: SnowballLanguageSchema })

export type SnowballParams = typeof SnowballParamsSchema.infer

export const NoStemmerSchema = type("'none'").describe(
  'Tag selecting the explicit "no stemming" algorithm.',
)

export type NoStemmer = typeof NoStemmerSchema.infer

export const DisabledStemmerParamsSchema = type({ type: NoStemmerSchema })

export type DisabledStemmerParams = typeof DisabledStemmerParamsSchema.infer

export const StemmingAlgorithmSchema = type(SnowballParamsSchema)
  .or(DisabledStemmerParamsSchema)
  .describe('Different stemming algorithms with their configs.')

export type StemmingAlgorithm = typeof StemmingAlgorithmSchema.infer

export const TextScoringTypeSchema = type("'bm25'").describe('How a text index ranks documents.')

export type TextScoringType = typeof TextScoringTypeSchema.infer

export const TextScoringParamsSchema = type({ type: TextScoringTypeSchema }).describe(
  'Parameters of ranking over a text index. The index records the length of each document, which BM25 normalizes by. `k1` and `b` are set per query.',
)

export type TextScoringParams = typeof TextScoringParamsSchema.infer

export const TextScoringInterfaceSchema = type('boolean')
  .or(TextScoringParamsSchema)
  .describe(
    'BM25 scoring for a text index: `true` for the default parameters, `false` to disable it, or the parameters themselves.',
  )

export type TextScoringInterface = typeof TextScoringInterfaceSchema.infer

export const TextIndexParamsSchema = type({
  type: TextIndexTypeSchema,
  'tokenizer?': TokenizerTypeSchema,
  'min_token_len?': type('number.integer >= 0 | null').describe(
    'Minimum characters to be tokenized.',
  ),
  'max_token_len?': type('number.integer >= 0 | null').describe(
    'Maximum characters to be tokenized.',
  ),
  'lowercase?': type('boolean | null').describe('If true, lowercase all tokens. Default: true.'),
  'ascii_folding?': type('boolean | null').describe(
    'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default: false.',
  ),
  'phrase_matching?': type('boolean | null').describe(
    'If true, support phrase matching. Default: false.',
  ),
  'stopwords?': type(StopwordsInterfaceSchema)
    .or('unknown | null')
    .describe(
      'Ignore this set of tokens. Can select from predefined languages and/or provide a custom set.',
    ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'stemmer?': type(StemmingAlgorithmSchema)
    .or('unknown | null')
    .describe('Algorithm for stemming. Default: disabled.'),
  'enable_hnsw?': type('boolean | null').describe(
    'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
  ),
  'scoring?': type(TextScoringInterfaceSchema)
    .or('unknown | null')
    .describe(
      'Enable ranking points by BM25 over this field; `true` for the defaults. Changing it rebuilds the index. Default: disabled.',
    ),
  'nested?': type('string | null').describe(
    "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].title`. The field must be inside the array's elements. Every query on the field, not only nested filters, treats each element as its own document: a condition matches a point when a single element matches it, and BM25 scores elements separately. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
  ),
})

export type TextIndexParams = typeof TextIndexParamsSchema.infer

export const BoolIndexTypeSchema = type("'bool'")

export type BoolIndexType = typeof BoolIndexTypeSchema.infer

export const BoolIndexParamsSchema = type({
  type: BoolIndexTypeSchema,
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'enable_hnsw?': type('boolean | null').describe(
    'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
  ),
  'nested?': type('string | null').describe(
    "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
  ),
})

export type BoolIndexParams = typeof BoolIndexParamsSchema.infer

export const DatetimeIndexTypeSchema = type("'datetime'")

export type DatetimeIndexType = typeof DatetimeIndexTypeSchema.infer

export const DatetimeIndexParamsSchema = type({
  type: DatetimeIndexTypeSchema,
  'is_principal?': type('boolean | null').describe(
    'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
  ),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'enable_hnsw?': type('boolean | null').describe(
    'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
  ),
  'nested?': type('string | null').describe(
    "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
  ),
})

export type DatetimeIndexParams = typeof DatetimeIndexParamsSchema.infer

export const UuidIndexTypeSchema = type("'uuid'")

export type UuidIndexType = typeof UuidIndexTypeSchema.infer

export const UuidIndexParamsSchema = type({
  type: UuidIndexTypeSchema,
  'is_tenant?': type('boolean | null').describe('If true - used for tenant optimization.'),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    ),
  'enable_hnsw?': type('boolean | null').describe(
    'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
  ),
  'nested?': type('string | null').describe(
    "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
  ),
})

export type UuidIndexParams = typeof UuidIndexParamsSchema.infer

export const PayloadSchemaParamsSchema = type(
  type(
    type(
      type(
        type(
          type(type(KeywordIndexParamsSchema).or(IntegerIndexParamsSchema)).or(
            FloatIndexParamsSchema,
          ),
        ).or(GeoIndexParamsSchema),
      ).or(TextIndexParamsSchema),
    ).or(BoolIndexParamsSchema),
  ).or(DatetimeIndexParamsSchema),
)
  .or(UuidIndexParamsSchema)
  .describe('Payload type with parameters')

export type PayloadSchemaParams = typeof PayloadSchemaParamsSchema.infer

export const PayloadIndexInfoSchema = type({
  data_type: PayloadSchemaTypeSchema,
  'params?': type(PayloadSchemaParamsSchema).or('unknown | null'),
  points: type('number.integer >= 0').describe('Number of points indexed with this index'),
}).describe('Display payload field type & index information')

export type PayloadIndexInfo = typeof PayloadIndexInfoSchema.infer

export const UpdateQueueInfoSchema = type({
  length: type('number.integer >= 0').describe('Number of elements in the queue'),
  'deferred_points?': type('number.integer >= 0 | null').describe(
    "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
  ),
})

export type UpdateQueueInfo = typeof UpdateQueueInfoSchema.infer

export const CollectionInfoSchema = type({
  status: CollectionStatusSchema,
  optimizer_status: OptimizersStatusSchema,
  'warnings?': type(CollectionWarningSchema).array().describe('Warnings related to the collection'),
  'indexed_vectors_count?': type('number.integer >= 0 | null').describe(
    'Approximate number of indexed vectors in the collection. Indexed vectors in large segments are faster to query, as it is stored in a specialized vector index.',
  ),
  'points_count?': type('number.integer >= 0 | null').describe(
    'Approximate number of points (vectors + payloads) in collection. Each point could be accessed by unique id.',
  ),
  segments_count: type('number.integer >= 0').describe(
    'Number of segments in collection. Each segment has independent vector as payload indexes',
  ),
  config: CollectionConfigSchema,
  payload_schema: type({ '[string]': PayloadIndexInfoSchema }).describe('Types of stored payload'),
  'update_queue?': type(UpdateQueueInfoSchema).or('unknown | null').describe('Update queue info'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Time of the collection creation. Absent for collections created before Qdrant started recording it.',
    ),
}).describe('Current statistics and configuration of the collection')

export type CollectionInfo = typeof CollectionInfoSchema.infer

export const ShardKeySchema = type('string').or(
  type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
)

export type ShardKey = typeof ShardKeySchema.infer

export const ShardKeyWithFallbackSchema = type({ target: ShardKeySchema, fallback: ShardKeySchema })

export type ShardKeyWithFallback = typeof ShardKeyWithFallbackSchema.infer

export const ShardKeySelectorSchema = type(
  type(ShardKeySchema).or(type(ShardKeySchema).array()),
).or(ShardKeyWithFallbackSchema)

export type ShardKeySelector = typeof ShardKeySelectorSchema.infer

export const ExtendedPointIdSchema = type(
  type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
)
  .or('string.uuid')
  .describe('Type, used for specifying point ID in user interface')

export type ExtendedPointId = typeof ExtendedPointIdSchema.infer

export const PayloadSelectorIncludeSchema = type({
  include: type('string[]').describe('Only include this payload keys'),
  '+': 'reject',
})

export type PayloadSelectorInclude = typeof PayloadSelectorIncludeSchema.infer

export const PayloadSelectorExcludeSchema = type({
  exclude: type('string[]').describe('Exclude this fields from returning payload'),
  '+': 'reject',
})

export type PayloadSelectorExclude = typeof PayloadSelectorExcludeSchema.infer

export const PayloadSelectorSchema = type(PayloadSelectorIncludeSchema)
  .or(PayloadSelectorExcludeSchema)
  .describe('Specifies how to treat payload selector')

export type PayloadSelector = typeof PayloadSelectorSchema.infer

export const WithPayloadInterfaceSchema = type(
  type(
    type('boolean').describe('If `true` - return all payload, If `false` - do not return payload'),
  ).or(type('string[]').describe('Specify which fields to return')),
)
  .or(PayloadSelectorSchema)
  .describe('Options for specifying which payload to include or not')

export type WithPayloadInterface = typeof WithPayloadInterfaceSchema.infer

export const WithVectorSchema = type(
  type('boolean').describe('If `true` - return all vector, If `false` - do not return vector'),
)
  .or(type('string[]').describe('Specify which vector to return'))
  .describe('Options for specifying which vector to include')

export type WithVector = typeof WithVectorSchema.infer

export const PointRequestSchema = type({
  'shard_key?': type(ShardKeySelectorSchema)
    .or('unknown | null')
    .describe(
      'Specify in which shards to look for the points, if not specified - look in all shards',
    ),
  ids: type(ExtendedPointIdSchema).array().describe('Look for points with ids'),
  'with_payload?': type(WithPayloadInterfaceSchema)
    .or('unknown | null')
    .describe('Select which payload to return with the response. Default is true.'),
  'with_vector?': WithVectorSchema,
})

export type PointRequest = typeof PointRequestSchema.infer

export const SparseVectorSchema = type({
  indices: type('number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0')
    .array()
    .describe('Indices must be unique'),
  values: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe('Values and indices must be the same length'),
}).describe('Sparse vector structure')

export type SparseVector = typeof SparseVectorSchema.infer

export const VectorOutputSchema = type(
  type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  ).or(SparseVectorSchema),
)
  .or(
    type(
      type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
    ).array(),
  )
  .describe('Vector Data stored in Point')

export type VectorOutput = typeof VectorOutputSchema.infer

export const VectorStructOutputSchema = type(
  type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  ).or(
    type(
      type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
    ).array(),
  ),
)
  .or(type({ '[string]': VectorOutputSchema }))
  .describe('Vector data stored in Point')

export type VectorStructOutput = typeof VectorStructOutputSchema.infer

export const OrderValueSchema = type(
  type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
).or('number')

export type OrderValue = typeof OrderValueSchema.infer

export const RecordSchema = type({
  id: ExtendedPointIdSchema,
  'payload?': type(PayloadSchema)
    .or('unknown | null')
    .describe('Payload - values assigned to the point'),
  'vector?': type(VectorStructOutputSchema).or('unknown | null').describe('Vector of the point'),
  'shard_key?': type(ShardKeySchema).or('unknown | null').describe('Shard Key'),
  'order_value?': type(OrderValueSchema).or('unknown | null'),
}).describe('Point data')

export type Record = typeof RecordSchema.infer

export const ScoredPointSchema = type({
  id: ExtendedPointIdSchema,
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Point version'),
  score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Points vector distance to the query vector'),
  'payload?': type(PayloadSchema)
    .or('unknown | null')
    .describe('Payload - values assigned to the point'),
  'vector?': type(VectorStructOutputSchema).or('unknown | null').describe('Vector of the point'),
  'shard_key?': type(ShardKeySchema).or('unknown | null').describe('Shard Key'),
  'order_value?': type(OrderValueSchema).or('unknown | null').describe('Order-by value'),
}).describe('Search result')

export type ScoredPoint = typeof ScoredPointSchema.infer

export const UpdateStatusSchema = type("'acknowledged' | 'completed' | 'wait_timeout'").describe(
  '`Acknowledged` - Request is saved to WAL and will be process in a queue. `Completed` - Request is completed, changes are actual. `WaitTimeout` - Request is waiting for timeout.',
)

export type UpdateStatus = typeof UpdateStatusSchema.infer

export const UpdateResultSchema = type({
  'operation_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('Sequential number of the operation'),
  status: UpdateStatusSchema,
})

export type UpdateResult = typeof UpdateResultSchema.infer

export const ValueVariantsSchema = type(
  type('string').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
).or('boolean')

export type ValueVariants = typeof ValueVariantsSchema.infer

export const MatchValueSchema = type({ value: ValueVariantsSchema }).describe(
  'Exact match of the given value',
)

export type MatchValue = typeof MatchValueSchema.infer

export const MatchTextSchema = type({ text: 'string' }).describe('Full-text match of the strings.')

export type MatchText = typeof MatchTextSchema.infer

export const MatchTextAnySchema = type({ text_any: 'string' }).describe(
  'Full-text match of at least one token of the string.',
)

export type MatchTextAny = typeof MatchTextAnySchema.infer

export const MatchPhraseSchema = type({ phrase: 'string' }).describe(
  'Full-text phrase match of the string.',
)

export type MatchPhrase = typeof MatchPhraseSchema.infer

export const MatchPrefixSchema = type({ prefix: 'string' }).describe(
  'Match keyword values that start with the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword matching. Served efficiently by a keyword index created with the `prefix` option.',
)

export type MatchPrefix = typeof MatchPrefixSchema.infer

export const MatchSubstringSchema = type({ substring: 'string' }).describe(
  'Match keyword values that contain the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword and prefix matching. Served by a keyword index with the `prefix` option, through a scan of its key dictionary; without one, falls back to reading the payload.',
)

export type MatchSubstring = typeof MatchSubstringSchema.infer

export const AnyVariantsSchema = type(
  type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
).or(
  type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
)

export type AnyVariants = typeof AnyVariantsSchema.infer

export const MatchAnySchema = type({ any: AnyVariantsSchema }).describe(
  'Exact match on any of the given values',
)

export type MatchAny = typeof MatchAnySchema.infer

export const MatchExceptSchema = type({ except: AnyVariantsSchema }).describe(
  'Should have at least one value not matching the any given values',
)

export type MatchExcept = typeof MatchExceptSchema.infer

export const MatchSchema = type(
  type(
    type(
      type(
        type(type(type(MatchValueSchema).or(MatchTextSchema)).or(MatchTextAnySchema)).or(
          MatchPhraseSchema,
        ),
      ).or(MatchPrefixSchema),
    ).or(MatchSubstringSchema),
  ).or(MatchAnySchema),
)
  .or(MatchExceptSchema)
  .describe('Match filter request')

export type Match = typeof MatchSchema.infer

export const RangeSchema = type({
  'lt?': type('number | null').describe('point.key < range.lt'),
  'gt?': type('number | null').describe('point.key > range.gt'),
  'gte?': type('number | null').describe('point.key >= range.gte'),
  'lte?': type('number | null').describe('point.key <= range.lte'),
}).describe('Range filter request')

export type Range = typeof RangeSchema.infer

export const DatetimeRangeSchema = type({
  'lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('point.key < range.lt'),
  'gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('point.key > range.gt'),
  'gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('point.key >= range.gte'),
  'lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('point.key <= range.lte'),
}).describe('Range filter request')

export type DatetimeRange = typeof DatetimeRangeSchema.infer

export const RangeInterfaceSchema = type(RangeSchema).or(DatetimeRangeSchema)

export type RangeInterface = typeof RangeInterfaceSchema.infer

export const GeoPointSchema = type({ lon: 'number', lat: 'number' }).describe(
  'Geo point payload schema',
)

export type GeoPoint = typeof GeoPointSchema.infer

export const GeoBoundingBoxSchema = type({
  top_left: GeoPointSchema,
  bottom_right: GeoPointSchema,
}).describe(
  'Geo filter request\n\nMatches coordinates inside the rectangle, described by coordinates of lop-left and bottom-right edges',
)

export type GeoBoundingBox = typeof GeoBoundingBoxSchema.infer

export const GeoRadiusSchema = type({
  center: GeoPointSchema,
  radius: type('number').describe('Radius of the area in meters'),
}).describe(
  'Geo filter request\n\nMatches coordinates inside the circle of `radius` and center with coordinates `center`',
)

export type GeoRadius = typeof GeoRadiusSchema.infer

export const GeoLineStringSchema = type({ points: type(GeoPointSchema).array() }).describe(
  'Ordered sequence of GeoPoints representing the line',
)

export type GeoLineString = typeof GeoLineStringSchema.infer

export const GeoPolygonSchema = type({
  exterior: GeoLineStringSchema,
  'interiors?': type(type(GeoLineStringSchema).array())
    .or('null')
    .describe(
      'Interior lines (if present) bound holes within the surface each GeoLineString must consist of a minimum of 4 points, and the first and last points must be the same.',
    ),
}).describe(
  'Geo filter request\n\nMatches coordinates inside the polygon, defined by `exterior` and `interiors`',
)

export type GeoPolygon = typeof GeoPolygonSchema.infer

export const ValuesCountSchema = type({
  'lt?': type('number.integer >= 0 | null').describe('point.key.length() < values_count.lt'),
  'gt?': type('number.integer >= 0 | null').describe('point.key.length() > values_count.gt'),
  'gte?': type('number.integer >= 0 | null').describe('point.key.length() >= values_count.gte'),
  'lte?': type('number.integer >= 0 | null').describe('point.key.length() <= values_count.lte'),
}).describe('Values count filter request')

export type ValuesCount = typeof ValuesCountSchema.infer

export const FieldConditionSchema = type({
  key: type('string').describe('Payload key'),
  'match?': type(MatchSchema)
    .or('unknown | null')
    .describe('Check if point has field with a given value'),
  'range?': type(RangeInterfaceSchema)
    .or('unknown | null')
    .describe('Check if points value lies in a given range'),
  'geo_bounding_box?': type(GeoBoundingBoxSchema)
    .or('unknown | null')
    .describe('Check if points geolocation lies in a given area'),
  'geo_radius?': type(GeoRadiusSchema)
    .or('unknown | null')
    .describe('Check if geo point is within a given radius'),
  'geo_polygon?': type(GeoPolygonSchema)
    .or('unknown | null')
    .describe('Check if geo point is within a given polygon'),
  'values_count?': type(ValuesCountSchema)
    .or('unknown | null')
    .describe('Check number of values of the field'),
  'is_empty?': type('boolean | null').describe(
    'Check that the field is empty, alternative syntax for `is_empty: "field_name"`',
  ),
  'is_null?': type('boolean | null').describe(
    'Check that the field is null, alternative syntax for `is_null: "field_name"`',
  ),
}).describe('All possible payload filtering conditions')

export type FieldCondition = typeof FieldConditionSchema.infer

export const PayloadFieldSchema = type({
  key: type('string').describe('Payload field name'),
}).describe('Payload field')

export type PayloadField = typeof PayloadFieldSchema.infer

export const IsEmptyConditionSchema = type({ is_empty: PayloadFieldSchema }).describe(
  'Select points with empty payload for a specified field',
)

export type IsEmptyCondition = typeof IsEmptyConditionSchema.infer

export const IsNullConditionSchema = type({ is_null: PayloadFieldSchema }).describe(
  'Select points with null payload for a specified field',
)

export type IsNullCondition = typeof IsNullConditionSchema.infer

export const HasIdConditionSchema = type({
  has_id: type(ExtendedPointIdSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
}).describe('ID-based filtering condition')

export type HasIdCondition = typeof HasIdConditionSchema.infer

export const HasVectorConditionSchema = type({ has_vector: 'string' }).describe(
  'Filter points which have specific vector assigned',
)

export type HasVectorCondition = typeof HasVectorConditionSchema.infer

export const SliceSchema = type({
  total: type('number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1').describe(
    'Total number of disjoint slices the id space is split into',
  ),
  index: type('number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0').describe(
    'Which slice to select, must be in `0..total`',
  ),
}).describe(
  'One of `total` disjoint deterministic slices of the id space.\n\nA point belongs to the slice iff `hash(id) % total == index`, where `hash` is SipHash-2-4 with a zero key over the canonical id bytes: 8 little-endian bytes for numeric ids, the 16 RFC 4122 bytes for UUIDs. For a fixed `total`, slices `0..total` are disjoint and together cover all points; membership is uniform regardless of the id scheme and stable across queries, segments, platforms and Qdrant versions.\n\nSlices with different `total` values are correlated (same hash, no salt): e.g. slice `0` of `total: 4` is a strict subset of slice `0` of `total: 2`. This keeps a smaller sample contained in a larger one.',
)

export type Slice = typeof SliceSchema.infer

export const SliceConditionSchema = type({ slice: SliceSchema }).describe(
  'Select points that fall into one of `total` disjoint deterministic slices of the id space, for parallel scans and reproducible sampling.',
)

export type SliceCondition = typeof SliceConditionSchema.infer

export const FilterSchema = scope({
  FieldConditionSchema: FieldConditionSchema,
  IsEmptyConditionSchema: IsEmptyConditionSchema,
  IsNullConditionSchema: IsNullConditionSchema,
  HasIdConditionSchema: HasIdConditionSchema,
  HasVectorConditionSchema: HasVectorConditionSchema,
  SliceConditionSchema: SliceConditionSchema,
  MinShouldSchema: { conditions: 'ConditionSchema[]', min_count: 'number.integer >= 1' },
  FilterSchema: {
    'should?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'At least one of those conditions should match',
    ],
    'min_should?': [
      'MinShouldSchema | unknown | null',
      '@',
      'At least minimum amount of given conditions should match',
    ],
    'must?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must match',
    ],
    'must_not?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must NOT match',
    ],
    '+': 'reject',
  },
  NestedSchema: [
    { key: 'string', filter: 'FilterSchema' },
    '@',
    'Select points with payload for a specified nested field',
  ],
  NestedConditionSchema: { nested: 'NestedSchema' },
  ConditionSchema:
    'FieldConditionSchema | IsEmptyConditionSchema | IsNullConditionSchema | HasIdConditionSchema | HasVectorConditionSchema | SliceConditionSchema | NestedConditionSchema | FilterSchema',
}).export().FilterSchema

export type Filter = typeof FilterSchema.infer

export const ConditionSchema = scope({
  FieldConditionSchema: FieldConditionSchema,
  IsEmptyConditionSchema: IsEmptyConditionSchema,
  IsNullConditionSchema: IsNullConditionSchema,
  HasIdConditionSchema: HasIdConditionSchema,
  HasVectorConditionSchema: HasVectorConditionSchema,
  SliceConditionSchema: SliceConditionSchema,
  MinShouldSchema: { conditions: 'ConditionSchema[]', min_count: 'number.integer >= 1' },
  FilterSchema: {
    'should?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'At least one of those conditions should match',
    ],
    'min_should?': [
      'MinShouldSchema | unknown | null',
      '@',
      'At least minimum amount of given conditions should match',
    ],
    'must?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must match',
    ],
    'must_not?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must NOT match',
    ],
    '+': 'reject',
  },
  NestedSchema: [
    { key: 'string', filter: 'FilterSchema' },
    '@',
    'Select points with payload for a specified nested field',
  ],
  NestedConditionSchema: { nested: 'NestedSchema' },
  ConditionSchema:
    'FieldConditionSchema | IsEmptyConditionSchema | IsNullConditionSchema | HasIdConditionSchema | HasVectorConditionSchema | SliceConditionSchema | NestedConditionSchema | FilterSchema',
}).export().ConditionSchema

export type Condition = typeof ConditionSchema.infer

export const NestedConditionSchema = scope({
  FieldConditionSchema: FieldConditionSchema,
  IsEmptyConditionSchema: IsEmptyConditionSchema,
  IsNullConditionSchema: IsNullConditionSchema,
  HasIdConditionSchema: HasIdConditionSchema,
  HasVectorConditionSchema: HasVectorConditionSchema,
  SliceConditionSchema: SliceConditionSchema,
  MinShouldSchema: { conditions: 'ConditionSchema[]', min_count: 'number.integer >= 1' },
  FilterSchema: {
    'should?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'At least one of those conditions should match',
    ],
    'min_should?': [
      'MinShouldSchema | unknown | null',
      '@',
      'At least minimum amount of given conditions should match',
    ],
    'must?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must match',
    ],
    'must_not?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must NOT match',
    ],
    '+': 'reject',
  },
  NestedSchema: [
    { key: 'string', filter: 'FilterSchema' },
    '@',
    'Select points with payload for a specified nested field',
  ],
  NestedConditionSchema: { nested: 'NestedSchema' },
  ConditionSchema:
    'FieldConditionSchema | IsEmptyConditionSchema | IsNullConditionSchema | HasIdConditionSchema | HasVectorConditionSchema | SliceConditionSchema | NestedConditionSchema | FilterSchema',
}).export().NestedConditionSchema

export type NestedCondition = typeof NestedConditionSchema.infer

export const NestedSchema = scope({
  FieldConditionSchema: FieldConditionSchema,
  IsEmptyConditionSchema: IsEmptyConditionSchema,
  IsNullConditionSchema: IsNullConditionSchema,
  HasIdConditionSchema: HasIdConditionSchema,
  HasVectorConditionSchema: HasVectorConditionSchema,
  SliceConditionSchema: SliceConditionSchema,
  MinShouldSchema: { conditions: 'ConditionSchema[]', min_count: 'number.integer >= 1' },
  FilterSchema: {
    'should?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'At least one of those conditions should match',
    ],
    'min_should?': [
      'MinShouldSchema | unknown | null',
      '@',
      'At least minimum amount of given conditions should match',
    ],
    'must?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must match',
    ],
    'must_not?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must NOT match',
    ],
    '+': 'reject',
  },
  NestedSchema: [
    { key: 'string', filter: 'FilterSchema' },
    '@',
    'Select points with payload for a specified nested field',
  ],
  NestedConditionSchema: { nested: 'NestedSchema' },
  ConditionSchema:
    'FieldConditionSchema | IsEmptyConditionSchema | IsNullConditionSchema | HasIdConditionSchema | HasVectorConditionSchema | SliceConditionSchema | NestedConditionSchema | FilterSchema',
}).export().NestedSchema

export type Nested = typeof NestedSchema.infer

export const MinShouldSchema = scope({
  FieldConditionSchema: FieldConditionSchema,
  IsEmptyConditionSchema: IsEmptyConditionSchema,
  IsNullConditionSchema: IsNullConditionSchema,
  HasIdConditionSchema: HasIdConditionSchema,
  HasVectorConditionSchema: HasVectorConditionSchema,
  SliceConditionSchema: SliceConditionSchema,
  MinShouldSchema: { conditions: 'ConditionSchema[]', min_count: 'number.integer >= 1' },
  FilterSchema: {
    'should?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'At least one of those conditions should match',
    ],
    'min_should?': [
      'MinShouldSchema | unknown | null',
      '@',
      'At least minimum amount of given conditions should match',
    ],
    'must?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must match',
    ],
    'must_not?': [
      'ConditionSchema | ConditionSchema[] | unknown | null',
      '@',
      'All conditions must NOT match',
    ],
    '+': 'reject',
  },
  NestedSchema: [
    { key: 'string', filter: 'FilterSchema' },
    '@',
    'Select points with payload for a specified nested field',
  ],
  NestedConditionSchema: { nested: 'NestedSchema' },
  ConditionSchema:
    'FieldConditionSchema | IsEmptyConditionSchema | IsNullConditionSchema | HasIdConditionSchema | HasVectorConditionSchema | SliceConditionSchema | NestedConditionSchema | FilterSchema',
}).export().MinShouldSchema

export type MinShould = typeof MinShouldSchema.infer

export const DirectionSchema = type("'asc' | 'desc'")

export type Direction = typeof DirectionSchema.infer

export const StartFromSchema = type(
  type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('number'),
).or(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartFrom = typeof StartFromSchema.infer

export const OrderBySchema = type({
  key: type('string').describe('Payload key to order by'),
  'direction?': type(DirectionSchema)
    .or('unknown | null')
    .describe('Direction of ordering: `asc` or `desc`. Default is ascending.'),
  'start_from?': type(StartFromSchema)
    .or('unknown | null')
    .describe(
      'Which payload value to start scrolling from. Default is the lowest value for `asc` and the highest for `desc`',
    ),
})

export type OrderBy = typeof OrderBySchema.infer

export const OrderByInterfaceSchema = type('string').or(OrderBySchema)

export type OrderByInterface = typeof OrderByInterfaceSchema.infer

export const ScrollRequestSchema = type({
  'shard_key?': type(ShardKeySelectorSchema)
    .or('unknown | null')
    .describe(
      'Specify in which shards to look for the points, if not specified - look in all shards',
    ),
  'offset?': type(ExtendedPointIdSchema)
    .or('unknown | null')
    .describe('Start ID to read points from.'),
  'limit?': type('number.integer >= 1 | null').describe('Page size. Default: 10'),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe(
      'Look only for points which satisfies this conditions. If not provided - all points.',
    ),
  'with_payload?': type(WithPayloadInterfaceSchema)
    .or('unknown | null')
    .describe('Select which payload to return with the response. Default is true.'),
  'with_vector?': WithVectorSchema,
  'order_by?': type(OrderByInterfaceSchema)
    .or('unknown | null')
    .describe('Order the records by a payload field.'),
}).describe('Scroll request - paginate over all points which matches given condition')

export type ScrollRequest = typeof ScrollRequestSchema.infer

export const ScrollResultSchema = type({
  points: type(RecordSchema).array().describe('List of retrieved points'),
  'next_page_offset?': type(ExtendedPointIdSchema)
    .or('unknown | null')
    .describe('Offset which should be used to retrieve a next page result'),
}).describe('Result of the points read request')

export type ScrollResult = typeof ScrollResultSchema.infer

export const WalConfigDiffSchema = type({
  'wal_capacity_mb?': type('number.integer >= 1 | null').describe(
    'Size of a single WAL segment in MB',
  ),
  'wal_segments_ahead?': type('number.integer >= 0 | null').describe(
    'Number of WAL segments to create ahead of actually used ones',
  ),
  'wal_retain_closed?': type('number.integer >= 0 | null').describe(
    'Number of closed WAL segments to retain',
  ),
})

export type WalConfigDiff = typeof WalConfigDiffSchema.infer

export const MaxOptimizationThreadsSettingSchema = type("'auto'")

export type MaxOptimizationThreadsSetting = typeof MaxOptimizationThreadsSettingSchema.infer

export const MaxOptimizationThreadsSchema = type(MaxOptimizationThreadsSettingSchema).or(
  'number.integer >= 0',
)

export type MaxOptimizationThreads = typeof MaxOptimizationThreadsSchema.infer

export const OptimizersConfigDiffSchema = type({
  'deleted_threshold?': type('number >= 0 & number <= 1 | null').describe(
    'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
  ),
  'vacuum_min_vector_number?': type('number.integer >= 100 | null').describe(
    'The minimal number of vectors in a segment, required to perform segment optimization',
  ),
  'default_segment_number?': type('number.integer >= 0 | null').describe(
    'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads If `default_segment_number = 0`, will be automatically selected by the number of available CPUs',
  ),
  'max_segment_size?': type('number.integer >= 1 | null').describe(
    'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexation speed have more priority for your - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256',
  ),
  'memmap_threshold?': type('number.integer >= 0 | null').describe(
    'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`.\n\nNote: 1Kb = 1 vector of size 256\n\nDeprecated since Qdrant 1.15.0',
  ),
  'indexing_threshold?': type('number.integer >= 0 | null').describe(
    'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 20,000, based on <https://github.com/google-research/google-research/blob/master/scann/docs/algorithms.md>.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
  ),
  'flush_interval_sec?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('Minimum interval between forced flushes.'),
  'max_optimization_threads?': type(MaxOptimizationThreadsSchema)
    .or('unknown | null')
    .describe(
      'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If "auto" - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
    ),
  'prevent_unoptimized?': type('boolean | null').describe(
    'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
  ),
})

export type OptimizersConfigDiff = typeof OptimizersConfigDiffSchema.infer

export const StrictModeMultivectorSchema = type({
  'max_vectors?': type('number.integer >= 1 | null').describe(
    'Max number of vectors in a multivector',
  ),
})

export type StrictModeMultivector = typeof StrictModeMultivectorSchema.infer

export const StrictModeMultivectorConfigSchema = type({ '[string]': StrictModeMultivectorSchema })

export type StrictModeMultivectorConfig = typeof StrictModeMultivectorConfigSchema.infer

export const StrictModeSparseSchema = type({
  'max_length?': type('number.integer >= 1 | null').describe('Max length of sparse vector'),
})

export type StrictModeSparse = typeof StrictModeSparseSchema.infer

export const StrictModeSparseConfigSchema = type({ '[string]': StrictModeSparseSchema })

export type StrictModeSparseConfig = typeof StrictModeSparseConfigSchema.infer

export const StrictModeConfigSchema = type({
  'enabled?': type('boolean | null').describe(
    'Whether strict mode is enabled for a collection or not.',
  ),
  'max_query_limit?': type('number.integer >= 1 | null').describe(
    "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
  ),
  'max_timeout?': type('number.integer >= 1 | null').describe('Max allowed `timeout` parameter.'),
  'unindexed_filtering_retrieve?': type('boolean | null').describe(
    'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
  ),
  'unindexed_filtering_update?': type('boolean | null').describe(
    'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
  ),
  'require_tenant_filter?': type('boolean | null').describe(
    'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
  ),
  'search_max_hnsw_ef?': type('number.integer >= 0 | null').describe(
    'Max HNSW ef value allowed in search parameters.',
  ),
  'search_allow_exact?': type('boolean | null').describe('Whether exact search is allowed.'),
  'search_max_oversampling?': type('number | null').describe(
    'Max oversampling value allowed in search.',
  ),
  'upsert_max_batchsize?': type('number.integer >= 0 | null').describe(
    'Max batchsize when upserting',
  ),
  'search_max_batchsize?': type('number.integer >= 0 | null').describe(
    'Max batchsize when searching',
  ),
  'max_collection_vector_size_bytes?': type('number.integer >= 0 | null').describe(
    'Max size of a collections vector storage in bytes, ignoring replicas.',
  ),
  'read_rate_limit?': type('number.integer >= 1 | null').describe(
    'Max number of read operations per minute per replica',
  ),
  'write_rate_limit?': type('number.integer >= 1 | null').describe(
    'Max number of write operations per minute per replica',
  ),
  'max_collection_payload_size_bytes?': type('number.integer >= 0 | null').describe(
    'Max size of a collections payload storage in bytes',
  ),
  'max_points_count?': type('number.integer >= 1 | null').describe(
    'Max number of points estimated in a collection',
  ),
  'filter_max_conditions?': type('number.integer >= 0 | null').describe(
    'Max conditions a filter can have.',
  ),
  'condition_max_size?': type('number.integer >= 0 | null').describe(
    'Max size of a condition, eg. items in `MatchAny`.',
  ),
  'multivector_config?': type(StrictModeMultivectorConfigSchema)
    .or('unknown | null')
    .describe('Multivector strict mode configuration'),
  'sparse_config?': type(StrictModeSparseConfigSchema)
    .or('unknown | null')
    .describe('Sparse vector strict mode configuration'),
  'max_payload_index_count?': type('number.integer >= 0 | null').describe(
    'Max number of payload indexes in a collection',
  ),
  'max_resident_memory_percent?': type(
    'number.integer >= 1 & number.integer <= 100 | null',
  ).describe(
    'Deprecated: use the node-wide quota config (`PUT /quotas`) instead, which caps the same resource for every collection. Scheduled for removal in 1.21.\n\nReject memory-consuming update operations (e.g. upsert, set payload) when the process resident memory exceeds this percentage of total system memory (or cgroup limit). Value in [1, 100]. Memory is a node-wide resource, so this only tightens the quota for one collection; it cannot lift it. Delete operations are not affected, so callers can still free memory.',
  ),
})

export type StrictModeConfig = typeof StrictModeConfigSchema.infer

export const CreateCollectionSchema = type({
  'vectors?': VectorsConfigSchema,
  'shard_number?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
  ).describe(
    'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
  ),
  'sharding_method?': type(ShardingMethodSchema)
    .or('unknown | null')
    .describe(
      'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
    ),
  'replication_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
  ).describe('Number of shards replicas. Default is 1 Minimum is 1'),
  'write_consistency_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
  ).describe(
    'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
  ),
  'on_disk_payload?': type('boolean | null').describe(
    "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
  ),
  'payload?': type(PayloadStorageParamsSchema)
    .or('unknown | null')
    .describe('Configuration of the payload storage'),
  'id_tracker?': type(IdTrackerParamsSchema)
    .or('unknown | null')
    .describe('Configuration of the point id tracker'),
  'hnsw_config?': type(HnswConfigDiffSchema)
    .or('unknown | null')
    .describe(
      'Custom params for HNSW index. If none - values from service configuration file are used.',
    ),
  'wal_config?': type(WalConfigDiffSchema)
    .or('unknown | null')
    .describe('Custom params for WAL. If none - values from service configuration file are used.'),
  'optimizers_config?': type(OptimizersConfigDiffSchema)
    .or('unknown | null')
    .describe(
      'Custom params for Optimizers.  If none - values from service configuration file are used.',
    ),
  'quantization_config?': type(QuantizationConfigSchema)
    .or('unknown | null')
    .describe('Quantization parameters. If none - quantization is disabled.'),
  'sparse_vectors?': type(type({ '[string]': SparseVectorParamsSchema }))
    .or('null')
    .describe('Sparse vector data config.'),
  'strict_mode_config?': type(StrictModeConfigSchema)
    .or('unknown | null')
    .describe('Strict-mode config.'),
  'metadata?': type(PayloadSchema)
    .or('unknown | null')
    .describe(
      'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
    ),
}).describe('Operation for creating new collection and (optionally) specify index params')

export type CreateCollection = typeof CreateCollectionSchema.infer

export const DisabledSchema = type("'Disabled'")

export type Disabled = typeof DisabledSchema.infer

export const QuantizationConfigDiffSchema = type(
  type(
    type(type(ScalarQuantizationSchema).or(ProductQuantizationSchema)).or(BinaryQuantizationSchema),
  ).or(TurboQuantizationSchema),
).or(DisabledSchema)

export type QuantizationConfigDiff = typeof QuantizationConfigDiffSchema.infer

export const VectorParamsDiffSchema = type({
  'hnsw_config?': type(HnswConfigDiffSchema)
    .or('unknown | null')
    .describe('Update params for HNSW index. If empty object - it will be unset.'),
  'quantization_config?': type(QuantizationConfigDiffSchema)
    .or('unknown | null')
    .describe('Update params for quantization. If none - it is left unchanged.'),
  'on_disk?': type('boolean | null').describe(
    'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency',
  ),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage.',
    ),
})

export type VectorParamsDiff = typeof VectorParamsDiffSchema.infer

export const VectorsConfigDiffSchema = type({ '[string]': VectorParamsDiffSchema }).describe(
  'Vector update params for multiple vectors\n\n{ "vector_name": { "hnsw_config": { "m": 8 } } }',
)

export type VectorsConfigDiff = typeof VectorsConfigDiffSchema.infer

export const CollectionParamsDiffSchema = type({
  'replication_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
  ).describe('Number of replicas for each shard'),
  'write_consistency_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
  ).describe('Minimal number successful responses from replicas to consider operation successful'),
  'read_fan_out_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
  ).describe(
    'Fan-out every read request to these many additional remote nodes (and return first available response)',
  ),
  'read_fan_out_delay_ms?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('Delay in milliseconds before sending read requests to remote nodes'),
  'on_disk_payload?': type('boolean | null').describe(
    "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.",
  ),
  'payload?': type(PayloadStorageParamsSchema)
    .or('unknown | null')
    .describe('Update params of the payload storage. If none - it is left unchanged.'),
  'id_tracker?': type(IdTrackerParamsSchema)
    .or('unknown | null')
    .describe('Update params of the point id tracker. If none - it is left unchanged.'),
})

export type CollectionParamsDiff = typeof CollectionParamsDiffSchema.infer

export const SparseVectorsConfigSchema = type({ '[string]': SparseVectorParamsSchema })

export type SparseVectorsConfig = typeof SparseVectorsConfigSchema.infer

export const UpdateCollectionSchema = type({
  'vectors?': type(VectorsConfigDiffSchema)
    .or('unknown | null')
    .describe(
      'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
    ),
  'optimizers_config?': type(OptimizersConfigDiffSchema)
    .or('unknown | null')
    .describe(
      'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
    ),
  'params?': type(CollectionParamsDiffSchema)
    .or('unknown | null')
    .describe('Collection base params. If none - it is left unchanged.'),
  'hnsw_config?': type(HnswConfigDiffSchema)
    .or('unknown | null')
    .describe(
      'HNSW parameters to update for the collection index. If none - it is left unchanged.',
    ),
  'quantization_config?': type(QuantizationConfigDiffSchema)
    .or('unknown | null')
    .describe('Quantization parameters to update. If none - it is left unchanged.'),
  'sparse_vectors?': type(SparseVectorsConfigSchema)
    .or('unknown | null')
    .describe('Map of sparse vector data parameters to update for each sparse vector.'),
  'strict_mode_config?': type(StrictModeConfigSchema).or('unknown | null'),
  'metadata?': type(PayloadSchema)
    .or('unknown | null')
    .describe(
      'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
    ),
}).describe('Operation for updating parameters of the existing collection')

export type UpdateCollection = typeof UpdateCollectionSchema.infer

export const CreateAliasSchema = type({ collection_name: 'string', alias_name: 'string' }).describe(
  'Create alternative name for a collection. Collection will be available under both names for search, retrieve,',
)

export type CreateAlias = typeof CreateAliasSchema.infer

export const CreateAliasOperationSchema = type({ create_alias: CreateAliasSchema })

export type CreateAliasOperation = typeof CreateAliasOperationSchema.infer

export const DeleteAliasSchema = type({ alias_name: 'string' }).describe('Delete alias if exists')

export type DeleteAlias = typeof DeleteAliasSchema.infer

export const DeleteAliasOperationSchema = type({ delete_alias: DeleteAliasSchema }).describe(
  'Delete alias if exists',
)

export type DeleteAliasOperation = typeof DeleteAliasOperationSchema.infer

export const RenameAliasSchema = type({
  old_alias_name: 'string',
  new_alias_name: 'string',
}).describe('Change alias to a new one')

export type RenameAlias = typeof RenameAliasSchema.infer

export const RenameAliasOperationSchema = type({ rename_alias: RenameAliasSchema }).describe(
  'Change alias to a new one',
)

export type RenameAliasOperation = typeof RenameAliasOperationSchema.infer

export const AliasOperationsSchema = type(
  type(CreateAliasOperationSchema).or(DeleteAliasOperationSchema),
)
  .or(RenameAliasOperationSchema)
  .describe('Group of all the possible operations related to collection aliases')

export type AliasOperations = typeof AliasOperationsSchema.infer

export const ChangeAliasesOperationSchema = type({
  actions: type(AliasOperationsSchema).array(),
}).describe(
  'Operation for performing changes of collection aliases. Alias changes are atomic, meaning that no collection modifications can happen between alias operations.',
)

export type ChangeAliasesOperation = typeof ChangeAliasesOperationSchema.infer

export const PayloadFieldSchemaSchema = type(PayloadSchemaTypeSchema).or(PayloadSchemaParamsSchema)

export type PayloadFieldSchema = typeof PayloadFieldSchemaSchema.infer

export const CreateFieldIndexSchema = type({
  field_name: 'string',
  'field_schema?': type(PayloadFieldSchemaSchema).or('unknown | null'),
})

export type CreateFieldIndex = typeof CreateFieldIndexSchema.infer

export const PointIdsListSchema = type({
  points: type(ExtendedPointIdSchema).array(),
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
})

export type PointIdsList = typeof PointIdsListSchema.infer

export const FilterSelectorSchema = type({
  filter: FilterSchema,
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
})

export type FilterSelector = typeof FilterSelectorSchema.infer

export const PointsSelectorSchema = type(PointIdsListSchema).or(FilterSelectorSchema)

export type PointsSelector = typeof PointsSelectorSchema.infer

export const Bm25ConfigSchema = type({
  'k?': type('number').describe(
    'Controls term frequency saturation. Higher values mean term frequency has more impact. Default is 1.2',
  ),
  'b?': type('number').describe(
    'Controls document length normalization. Ranges from 0 (no normalization) to 1 (full normalization). Higher values mean longer documents have less impact. Default is 0.75.',
  ),
  'avg_len?': type('number').describe(
    'Expected average document length in the collection. Default is 256.',
  ),
  'tokenizer?': TokenizerTypeSchema,
  'language?': type('string | null').describe(
    'Defines which language to use for text preprocessing. This parameter is used to construct default stopwords filter and stemmer. To disable language-specific processing, set `stemmer` to `{"type": "none"}` and configure an empty stopword set. The legacy `"language": "none"` hack is deprecated and may be rejected in a future release. If not specified, English is assumed.',
  ),
  'lowercase?': type('boolean | null').describe(
    'Lowercase the text before tokenization. Default is `true`.',
  ),
  'ascii_folding?': type('boolean | null').describe(
    'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default is `false`.',
  ),
  'stopwords?': type(StopwordsInterfaceSchema)
    .or('unknown | null')
    .describe(
      'Configuration of the stopwords filter. Supports list of pre-defined languages and custom stopwords. Default: initialized for specified `language` or English if not specified.',
    ),
  'stemmer?': type(StemmingAlgorithmSchema)
    .or('unknown | null')
    .describe(
      'Configuration of the stemmer. Processes tokens to their root form. Default: initialized Snowball stemmer for specified `language` or English if not specified.',
    ),
  'min_token_len?': type('number.integer >= 0 | null').describe(
    'Minimum token length to keep. If token is shorter than this, it will be discarded. Default is `None`, which means no minimum length.',
  ),
  'max_token_len?': type('number.integer >= 0 | null').describe(
    'Maximum token length to keep. If token is longer than this, it will be discarded. Default is `None`, which means no maximum length.',
  ),
}).describe('Configuration of the local bm25 models.')

export type Bm25Config = typeof Bm25ConfigSchema.infer

export const DocumentOptionsSchema = type('unknown')
  .or(Bm25ConfigSchema)
  .describe(
    'Option variants for text documents. Ether general-purpose options or BM25-specific options. BM25-specific will only take effect if the `qdrant/bm25` is specified as a model.',
  )

export type DocumentOptions = typeof DocumentOptionsSchema.infer

export const DocumentSchema = type({
  text: type('string').describe(
    'Text of the document. This field will be used as input for the embedding model.',
  ),
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Name of the model used to generate the vector. List of available models depends on a provider.',
    ),
  'options?': type(DocumentOptionsSchema)
    .or('unknown | null')
    .describe(
      'Additional options for the model, will be passed to the inference service as-is. See model cards for available options.',
    ),
}).describe(
  'WARN: Work-in-progress, unimplemented\n\nText document for embedding. Requires inference infrastructure, unimplemented.',
)

export type Document = typeof DocumentSchema.infer

export const ImageSchema = type({
  image: type('unknown').describe('Image data: base64 encoded image or an URL'),
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Name of the model used to generate the vector. List of available models depends on a provider.',
    ),
  'options?': type('unknown | null').describe(
    'Parameters for the model Values of the parameters are model-specific',
  ),
}).describe(
  'WARN: Work-in-progress, unimplemented\n\nImage object for embedding. Requires inference infrastructure, unimplemented.',
)

export type Image = typeof ImageSchema.infer

export const InferenceObjectSchema = type({
  object: type('unknown').describe(
    'Arbitrary data, used as input for the embedding model. Used if the model requires more than one input or a custom input.',
  ),
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Name of the model used to generate the vector. List of available models depends on a provider.',
    ),
  'options?': type('unknown | null').describe(
    'Parameters for the model Values of the parameters are model-specific',
  ),
}).describe(
  'WARN: Work-in-progress, unimplemented\n\nCustom object for embedding. Requires inference infrastructure, unimplemented.',
)

export type InferenceObject = typeof InferenceObjectSchema.infer

export const VectorSchema = type(
  type(
    type(
      type(
        type(
          type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).array(),
        ).or(SparseVectorSchema),
      ).or(
        type(
          type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).array(),
        ).array(),
      ),
    ).or(DocumentSchema),
  ).or(ImageSchema),
)
  .or(InferenceObjectSchema)
  .describe(
    'Vector Data Vectors can be described directly with values Or specified with source "objects" for inference',
  )

export type Vector = typeof VectorSchema.infer

export const BatchVectorStructSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            ).array(),
          ).array(),
        ).or(
          type(
            type(
              type(
                type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              ).array(),
            ).array(),
          ).array(),
        ),
      ).or(type({ '[string]': type(VectorSchema).array() })),
    ).or(type(DocumentSchema).array()),
  ).or(type(ImageSchema).array()),
).or(type(InferenceObjectSchema).array())

export type BatchVectorStruct = typeof BatchVectorStructSchema.infer

export const BatchSchema = type({
  ids: type(ExtendedPointIdSchema).array(),
  vectors: BatchVectorStructSchema,
  'payloads?': type(type(type(PayloadSchema).or('unknown | null')).array()).or('null'),
})

export type Batch = typeof BatchSchema.infer

export const UpdateModeSchema = type("'upsert' | 'insert_only' | 'update_only'").describe(
  'Defines the mode of the upsert operation\n\n* `upsert` - default mode, insert new points, update existing points * `insert_only` - only insert new points, do not update existing points * `update_only` - only update existing points, do not insert new points',
)

export type UpdateMode = typeof UpdateModeSchema.infer

export const PointsBatchSchema = type({
  batch: BatchSchema,
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
  'update_filter?': type(FilterSchema)
    .or('unknown | null')
    .describe(
      "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
    ),
  'update_mode?': type(UpdateModeSchema)
    .or('unknown | null')
    .describe('Mode of the upsert operation: insert_only, upsert (default), update_only'),
})

export type PointsBatch = typeof PointsBatchSchema.infer

export const VectorStructSchema = type(
  type(
    type(
      type(
        type(
          type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).array(),
        ).or(
          type(
            type(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            ).array(),
          ).array(),
        ),
      ).or(type({ '[string]': VectorSchema })),
    ).or(DocumentSchema),
  ).or(ImageSchema),
)
  .or(InferenceObjectSchema)
  .describe('Full vector data per point separator with single and multiple vector modes')

export type VectorStruct = typeof VectorStructSchema.infer

export const PointStructSchema = type({
  id: ExtendedPointIdSchema,
  vector: VectorStructSchema,
  'payload?': type(PayloadSchema).or('unknown | null').describe('Payload values (optional)'),
})

export type PointStruct = typeof PointStructSchema.infer

export const PointsListSchema = type({
  points: type(PointStructSchema).array(),
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
  'update_filter?': type(FilterSchema)
    .or('unknown | null')
    .describe(
      "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
    ),
  'update_mode?': type(UpdateModeSchema)
    .or('unknown | null')
    .describe('Mode of the upsert operation: insert_only, upsert (default), update_only'),
})

export type PointsList = typeof PointsListSchema.infer

export const PointInsertOperationsSchema = type(PointsBatchSchema).or(PointsListSchema)

export type PointInsertOperations = typeof PointInsertOperationsSchema.infer

export const SetPayloadSchema = type({
  payload: PayloadSchema,
  'points?': type(type(ExtendedPointIdSchema).array())
    .or('null')
    .describe('Assigns payload to each point in this list'),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe('Assigns payload to each point that satisfy this filter condition'),
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
  'key?': type('string | null').describe(
    'Assigns payload to each point that satisfy this path of property',
  ),
}).describe('This data structure is used in API interface and applied across multiple shards')

export type SetPayload = typeof SetPayloadSchema.infer

export const DeletePayloadSchema = type({
  keys: type('string[]').describe('List of payload keys to remove from payload'),
  'points?': type(type(ExtendedPointIdSchema).array())
    .or('null')
    .describe('Deletes values from each point in this list'),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe('Deletes values from points that satisfy this filter condition'),
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
}).describe('This data structure is used in API interface and applied across multiple shards')

export type DeletePayload = typeof DeletePayloadSchema.infer

export const PeerInfoSchema = type({ uri: 'string' }).describe(
  'Information of a peer in the cluster',
)

export type PeerInfo = typeof PeerInfoSchema.infer

export const StateRoleSchema = type(
  "'Follower' | 'Candidate' | 'Leader' | 'PreCandidate'",
).describe('Role of the peer in the consensus')

export type StateRole = typeof StateRoleSchema.infer

export const RaftInfoSchema = type({
  term: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Raft divides time into terms of arbitrary length, each beginning with an election. If a candidate wins the election, it remains the leader for the rest of the term. The term number increases monotonically. Each server stores the current term number which is also exchanged in every communication.',
    ),
  commit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'The index of the latest committed (finalized) operation that this peer is aware of.',
    ),
  pending_operations: type('number.integer >= 0').describe(
    'Number of consensus operations pending to be applied on this peer',
  ),
  'leader?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('Leader of the current term'),
  'role?': type(StateRoleSchema)
    .or('unknown | null')
    .describe('Role of this peer in the current term'),
  is_voter: type('boolean').describe('Is this peer a voter or a learner'),
}).describe('Summary information about the current raft state')

export type RaftInfo = typeof RaftInfoSchema.infer

export const ConsensusThreadStatusSchema = type(
  type(
    type({
      consensus_thread_status: "'working'",
      last_update: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  ).or(type({ consensus_thread_status: "'stopped'" })),
)
  .or(type({ consensus_thread_status: "'stopped_with_err'", err: 'string' }))
  .describe('Information about current consensus thread status')

export type ConsensusThreadStatus = typeof ConsensusThreadStatusSchema.infer

export const MessageSendErrorsSchema = type({
  count: 'number.integer >= 0',
  'latest_error?': 'string | null',
  'latest_error_timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp of the latest error'),
}).describe('Message send failures for a particular peer')

export type MessageSendErrors = typeof MessageSendErrorsSchema.infer

export const ClusterStatusSchema = type(type({ status: "'disabled'" }))
  .or(
    type({
      status: "'enabled'",
      peer_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('ID of this peer'),
      peers: type({ '[string]': PeerInfoSchema }).describe(
        'Peers composition of the cluster with main information',
      ),
      raft_info: RaftInfoSchema,
      consensus_thread_status: ConsensusThreadStatusSchema,
      message_send_failures: type({ '[string]': MessageSendErrorsSchema }).describe(
        'Consequent failures of message send operations in consensus by peer address. On the first success to send to that peer - entry is removed from this hashmap.',
      ),
    }).describe('Description of enabled cluster'),
  )
  .describe('Information about current cluster status and structure')

export type ClusterStatus = typeof ClusterStatusSchema.infer

export const SnapshotDescriptionSchema = type({
  name: 'string',
  'creation_time?': 'string | null',
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'checksum?': 'string | null',
})

export type SnapshotDescription = typeof SnapshotDescriptionSchema.infer

export const CountRequestSchema = type({
  'shard_key?': type(ShardKeySelectorSchema)
    .or('unknown | null')
    .describe(
      'Specify in which shards to look for the points, if not specified - look in all shards',
    ),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe('Look only for points which satisfies this conditions'),
  'exact?': type('boolean').describe(
    'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
  ),
}).describe(
  'Count Request Counts the number of points which satisfy the given filter. If filter is not provided, the count of all points in the collection will be returned.',
)

export type CountRequest = typeof CountRequestSchema.infer

export const CountResultSchema = type({
  count: type('number.integer >= 0').describe('Number of points which satisfy the conditions'),
})

export type CountResult = typeof CountResultSchema.infer

export const ReplicaStateSchema = type(
  "'Active' | 'Dead' | 'Partial' | 'Initializing' | 'Listener' | 'PartialSnapshot' | 'Recovery' | 'Resharding' | 'ReshardingScaleDown' | 'ActiveRead' | 'ManualRecovery'",
).describe('State of the single shard within a replica set.')

export type ReplicaState = typeof ReplicaStateSchema.infer

export const LocalShardInfoSchema = type({
  shard_id: type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  ).describe('Local shard id'),
  'shard_key?': type(ShardKeySchema).or('unknown | null').describe('User-defined sharding key'),
  points_count: type('number.integer >= 0').describe('Number of points in the shard'),
  state: ReplicaStateSchema,
})

export type LocalShardInfo = typeof LocalShardInfoSchema.infer

export const RemoteShardInfoSchema = type({
  shard_id: type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  ).describe('Remote shard id'),
  'shard_key?': type(ShardKeySchema).or('unknown | null').describe('User-defined sharding key'),
  peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Remote peer id'),
  state: ReplicaStateSchema,
})

export type RemoteShardInfo = typeof RemoteShardInfoSchema.infer

export const ShardTransferMethodSchema = type(
  "'stream_records' | 'snapshot' | 'wal_delta' | 'resharding_stream_records'",
).describe(
  'Methods for transferring a shard from one node to another.\n\n- `stream_records` - Stream all shard records in batches until the whole shard is transferred.\n\n- `snapshot` - Snapshot the shard, transfer and restore it on the receiver.\n\n- `wal_delta` - Attempt to transfer shard difference by WAL delta.\n\n- `resharding_stream_records` - Shard transfer for resharding: stream all records in batches until all points are transferred.',
)

export type ShardTransferMethod = typeof ShardTransferMethodSchema.infer

export const ShardTransferInfoSchema = type({
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  'to_shard_id?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
  ).describe(
    'Target shard ID if different than source shard ID\n\nUsed exclusively with `ReshardingStreamRecords` transfer method.',
  ),
  from: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Source peer id'),
  to: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Destination peer id'),
  sync: type('boolean').describe(
    'If `true` transfer is a synchronization of a replicas If `false` transfer is a moving of a shard from one peer to another',
  ),
  'method?': type(ShardTransferMethodSchema).or('unknown | null'),
  'comment?': type('string | null').describe(
    'A human-readable report of the transfer progress. Available only on the source peer, and on the target peer during snapshot recovery.',
  ),
})

export type ShardTransferInfo = typeof ShardTransferInfoSchema.infer

export const ReshardingDirectionSchema = type("'up' | 'down'").describe(
  'Resharding direction, scale up or down in number of shards\n\n- `up` - Scale up, add a new shard\n\n- `down` - Scale down, remove a shard',
)

export type ReshardingDirection = typeof ReshardingDirectionSchema.infer

export const ReshardingInfoSchema = type({
  direction: ReshardingDirectionSchema,
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'shard_key?': type(ShardKeySchema).or('unknown | null'),
})

export type ReshardingInfo = typeof ReshardingInfoSchema.infer

export const CollectionClusterInfoSchema = type({
  peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('ID of this peer'),
  shard_count: type('number.integer >= 0').describe('Total number of shards'),
  local_shards: type(LocalShardInfoSchema).array().describe('Local shards'),
  remote_shards: type(RemoteShardInfoSchema).array().describe('Remote shards'),
  shard_transfers: type(ShardTransferInfoSchema).array().describe('Shard transfers'),
  'resharding_operations?': type(type(ReshardingInfoSchema).array())
    .or('null')
    .describe('Resharding operations'),
}).describe('Current clustering distribution for the collection')

export type CollectionClusterInfo = typeof CollectionClusterInfoSchema.infer

export const AppFeaturesTelemetrySchema = type({
  debug: 'boolean',
  service_debug_feature: 'boolean',
  recovery_mode: 'boolean',
  gpu: 'boolean',
  rocksdb: 'boolean',
  staging: 'boolean',
})

export type AppFeaturesTelemetry = typeof AppFeaturesTelemetrySchema.infer

export const FeatureFlagsSchema = type({
  'all?': type('boolean').describe(
    'Magic feature flag that enables all features.\n\nNote that this will only be applied to all flags when passed into [`init_feature_flags`].',
  ),
  'incremental_hnsw_building?': type('boolean').describe(
    'Use incremental HNSW building.\n\nEnabled by default in Qdrant 1.14.1.',
  ),
  'appendable_quantization?': type('boolean').describe(
    'Use appendable quantization in appendable plain segments.\n\nEnabled by default in Qdrant 1.16.0.',
  ),
  'single_file_mmap_vector_storage?': type('boolean').describe(
    'Use single-file mmap in-ram vector storage (InRamMmap)\n\nEnabled by default in Qdrant 1.18.3+',
  ),
  'async_payload_storage?': type('boolean').describe(
    'Allow the io_uring-based payload storage implementation. When disabled, io_uring payload storage is *never* used. When enabled, payload storage backend is decided based on `storage.performance.io_uring` option and payload storage type.',
  ),
  'async_hnsw_graph?': type('boolean').describe(
    'Allow the batched io_uring-based HNSW graph search. When disabled, the HNSW graph is *never* opened on io_uring. When enabled, the graph backend is decided based on `storage.performance.io_uring` option and links placement.',
  ),
  'write_segment_manifest?': type('boolean').describe(
    "Write a segment manifest (`segments_manifest.json`, next to the `segments/` directory) listing the shard's segments and their state, so out-of-process readers can discover segments without scanning the filesystem.",
  ),
  'append_only_mutations?': type('boolean').describe(
    'Build new segments in append-only mode: in-place point mutations become clone-and-tombstone appends instead. Intended for testing the append-only storage path.',
  ),
  'compact_bitmask?': type('boolean').describe(
    'Persist write-once bitmasks in the compact `StoredBitmask` format instead of raw dense bitslices. Only gates writing: both formats are always readable.',
  ),
  'append_only_storages?': type('boolean').describe(
    'Create Blobstore-backed storages (payload storage, appendable field indexes, sparse vectors) in the append-only Logstore mode. Gates creation only: an existing storage keeps its persisted mode, and both modes are always readable.\n\nImplies [`Self::append_only_mutations`], enforced by [`init_feature_flags`].',
  ),
  'compact_logstore_tracker?': type('boolean').describe(
    'In non-appendable segments built by the optimizer, store the tracker of an append-only payload storage in the compacted format: read into RAM whole on open instead of one lookup per value. Only has an effect together with [`Self::append_only_storages`]. Gates creation only: both formats are always readable.',
  ),
  'transfer_raw_points?': type('boolean').describe(
    'Transfer points as storage-native bytes (raw points), for every collection rather than only those whose vector storage would lose precision in a decode-encode round-trip (TurboQuant).\n\nRead on the sending side only, where the transfer batch is prepared: nodes accept raw points regardless.',
  ),
  'transfer_raw_payloads?': type('boolean').describe(
    'Send the payload of a raw point as the byte blob it is stored as, so the sending node does not parse it and neither node builds a protobuf value tree for it. The receiving node still parses the blob, once, when the operation is applied. Only has an effect on points transferred raw, see [`Self::transfer_raw_points`].\n\nRead on the sending side only: nodes accept raw payloads regardless.',
  ),
  'combined_vector_storage?': type('boolean').describe(
    'When `hnsw_config.inline_storage` enabled, use the `GraphInline` vector storage (aka inline-storage without standalone vector storage) for new segments.\n\nExisting `GraphInline` segments are always readable, regardless of this flag.',
  ),
  'versioned_deletes?': type('boolean').describe(
    'Record the version of every delete, in formats older readers cannot parse: versioned delete entries in appendable mappings logs, and a delete log next to the deleted mask of immutable segments, which takes their deletes in place of the mask. Followers use the versions to never apply the delete of a moved point before they see its new copy. Gates writing only: both formats are always read, and the deletes of an immutable segment are the union of its mask and its log.',
  ),
  'pipnn_graph_building?': type('boolean').describe(
    'Build the main HNSW graph of large segments with PiPNN instead of inserting point by point. When disabled, PiPNN is *never* used and graphs are built with HNSW, whatever the `indexing_algorithm` of the HNSW config. When enabled, the `auto` algorithm uses PiPNN where it applies: segments that are large enough, have no older graph to build from, and whose vectors support it. Only changes how graphs are built: the resulting graph has the same format either way.\n\nDisabled by default.',
  ),
  'serverless_compatible?': type('boolean').describe(
    'Serverless-compatible deployment mode. Implies [`Self::write_segment_manifest`], [`Self::append_only_mutations`], [`Self::compact_bitmask`], [`Self::append_only_storages`], [`Self::compact_logstore_tracker`] and [`Self::versioned_deletes`].\n\nNote that this will only be applied when passed into [`init_feature_flags`].',
  ),
})

export type FeatureFlags = typeof FeatureFlagsSchema.infer

export const LowMemoryModeSchema = type(
  type(type("'disabled'").describe('No special handling. Every component loads as persisted.')).or(
    type("'no_resident'").describe(
      'Load RAM-friendly components as their on-disk variants where possible:\n\n* Quantization is loaded as if `always_ram = false`. * Payload field indexes are loaded as if `on_disk = true`. * Payload storage is loaded as the mmap variant (lazy populate).',
    ),
  ),
)
  .or(
    type("'no_populate'").describe(
      'Same as [`LowMemoryMode::NoResident`], plus mmap page population is skipped on load (for original vectors, HNSW graph and payload storage).',
    ),
  )
  .describe(
    'Controls how segments are loaded on startup to reduce memory pressure.\n\nConfigured via `storage.low_memory_mode` in the configuration file.\n\nThis setting only affects *loading* — it never modifies the persisted configuration of any segment. The same data directory will behave differently depending on how this mode is set at startup, which makes it safe to toggle for recovery from out-of-memory crash loops.',
  )

export type LowMemoryMode = typeof LowMemoryModeSchema.infer

export const HnswGlobalConfigSchema = type({
  'healing_threshold?': type('number >= 0 & number <= 1').describe(
    'Enable HNSW healing if the ratio of missing points is no more than this value. To disable healing completely, set this value to `0.0`.',
  ),
})

export type HnswGlobalConfig = typeof HnswGlobalConfigSchema.infer

export const ContainerRuntimeSchema = type("'none' | 'docker' | 'kubernetes' | 'other'").describe(
  'Container runtime Qdrant is running under (`none` if bare metal).',
)

export type ContainerRuntime = typeof ContainerRuntimeSchema.infer

export const CpuEndianSchema = type("'little' | 'big' | 'other'")

export type CpuEndian = typeof CpuEndianSchema.infer

export const GpuDeviceTelemetrySchema = type({ name: 'string' })

export type GpuDeviceTelemetry = typeof GpuDeviceTelemetrySchema.infer

export const RunningEnvironmentTelemetrySchema = type({
  'distribution?': 'string | null',
  'distribution_version?': 'string | null',
  is_docker: 'boolean',
  container_runtime: ContainerRuntimeSchema,
  'cores?': 'number.integer >= 0 | null',
  'cpu_cores_used?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      'Average number of CPU cores used by this process over roughly the last two seconds. `None` on unsupported platforms, before two samples are collected, or on transient failures reading process CPU time.',
    ),
  'ram_size?': type('number.integer >= 0 | null').describe(
    'Effective total memory for this process in KiB (cgroup limit or host RAM).',
  ),
  'disk_size?': type('number.integer >= 0 | null').describe(
    "Size in KiB of the filesystem hosting Qdrant's /storage path (if not available, fallback to host disk size)",
  ),
  cpu_flags: 'string',
  'cpu_endian?': type(CpuEndianSchema).or('unknown | null'),
  'gpu_devices?': type(type(GpuDeviceTelemetrySchema).array()).or('null'),
})

export type RunningEnvironmentTelemetry = typeof RunningEnvironmentTelemetrySchema.infer

export const AuditTelemetrySchema = type({
  dir: 'string',
  rotation: 'string',
  max_log_files: 'number.integer >= 0',
  trust_forwarded_headers: 'boolean',
  log_api: 'boolean',
  output: 'string',
  'dir_size_bytes?': 'number.integer >= 0 | null',
})

export type AuditTelemetry = typeof AuditTelemetrySchema.infer

export const AppBuildTelemetrySchema = type({
  name: 'string',
  version: 'string',
  'features?': type(AppFeaturesTelemetrySchema).or('unknown | null'),
  'runtime_features?': type(FeatureFlagsSchema).or('unknown | null'),
  'low_memory_mode?': type(LowMemoryModeSchema).or('unknown | null'),
  'hnsw_global_config?': type(HnswGlobalConfigSchema).or('unknown | null'),
  'system?': type(RunningEnvironmentTelemetrySchema).or('unknown | null'),
  'jwt_rbac?': 'boolean | null',
  'hide_jwt_dashboard?': 'boolean | null',
  'audit?': type(AuditTelemetrySchema).or('unknown | null'),
  startup: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AppBuildTelemetry = typeof AppBuildTelemetrySchema.infer

export const CollectionConfigTelemetrySchema = type({
  params: CollectionParamsSchema,
  hnsw_config: HnswConfigSchema,
  optimizer_config: OptimizersConfigSchema,
  wal_config: WalConfigSchema,
  'quantization_config?': type(QuantizationConfigSchema).or('unknown | null'),
  'strict_mode_config?': type(StrictModeConfigOutputSchema).or('unknown | null'),
  'uuid?': 'string.uuid | null',
  'metadata?': type(PayloadSchema)
    .or('unknown | null')
    .describe('Arbitrary JSON metadata for the collection'),
})

export type CollectionConfigTelemetry = typeof CollectionConfigTelemetrySchema.infer

export const ShardStatusSchema = type("'green' | 'yellow' | 'grey' | 'red'").describe(
  "Current state of the shard (supports same states as the collection)\n\n`Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
)

export type ShardStatus = typeof ShardStatusSchema.infer

export const SegmentTypeSchema = type("'plain' | 'indexed' | 'special'").describe('Type of segment')

export type SegmentType = typeof SegmentTypeSchema.infer

export const IoBackendSchema = type("'mmap' | 'io_uring'").describe(
  'Universal I/O backend that is used to read files.\n\nDecided when the component is opened based on `storage.performance.io_uring` option, component memory placement and kernel io_uring support.\n\nOptions:\n\n* `Mmap` - Reads are served by the page cache through a memory mapping.\n\n* `IoUring` - Reads are submitted to the kernel with io_uring.',
)

export type IoBackend = typeof IoBackendSchema.infer

export const VectorDataInfoSchema = type({
  num_vectors: 'number.integer >= 0',
  num_indexed_vectors: 'number.integer >= 0',
  num_deleted_vectors: 'number.integer >= 0',
  'io_backend?': type(IoBackendSchema)
    .or('unknown | null')
    .describe(
      'Universal I/O backend that this vector storage reads files with. Absent if vector storage does not support configurable backends or only supports a single backend type.',
    ),
})

export type VectorDataInfo = typeof VectorDataInfoSchema.infer

export const SegmentInfoSchema = type({
  uuid: 'string.uuid',
  segment_type: SegmentTypeSchema,
  num_vectors: 'number.integer >= 0',
  num_points: 'number.integer >= 0',
  'num_deferred_points?': 'number.integer >= 0 | null',
  'num_deleted_deferred_points?': 'number.integer >= 0 | null',
  num_indexed_vectors: 'number.integer >= 0',
  num_deleted_vectors: 'number.integer >= 0',
  vectors_size_bytes: type('number.integer >= 0').describe(
    'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
  ),
  payloads_size_bytes: type('number.integer >= 0').describe(
    'An estimation of the effective amount of bytes used for payloads',
  ),
  ram_usage_bytes: 'number.integer >= 0',
  disk_usage_bytes: 'number.integer >= 0',
  is_appendable: 'boolean',
  index_schema: type({ '[string]': PayloadIndexInfoSchema }),
  vector_data: type({ '[string]': VectorDataInfoSchema }),
  'payload_storage_io_backend?': type(IoBackendSchema)
    .or('unknown | null')
    .describe(
      'Universal I/O backend that payload storage reads files with. Absent if payload storage does not support configurable backends or only supports a single backend type.',
    ),
  'deferred_internal_id?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
  ).describe(
    'Internal ID from which points are deferred (hidden from reads). Only set for appendable segments.',
  ),
}).describe('Aggregated information about segment')

export type SegmentInfo = typeof SegmentInfoSchema.infer

export const VectorStorageTypeSchema = type(
  type(
    type(
      type(
        type(
          type("'Memory'").describe(
            'Storage in memory (RAM)\n\nWill be very fast at the cost of consuming a lot of memory.',
          ),
        ).or(
          type("'Mmap'").describe(
            'Storage in mmap file, not appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
          ),
        ),
      ).or(
        type("'ChunkedMmap'").describe(
          'Storage in chunked mmap files, appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
        ),
      ),
    ).or(
      type("'InRamChunkedMmap'").describe(
        'Same as `ChunkedMmap`, but vectors are forced to be locked in RAM In this way we avoid cold requests to disk, but risk to run out of memory',
      ),
    ),
  ).or(
    type("'InRamMmap'").describe(
      'Storage in a single mmap file, not appendable Pre-fetched into RAM on load',
    ),
  ),
)
  .or(
    type("'GraphInline'").describe(
      'Vectors are inlined in the HNSW links file, not in a dedicated storage. Not appendable.',
    ),
  )
  .describe('Storage types for vectors')

export type VectorStorageType = typeof VectorStorageTypeSchema.infer

export const IndexesSchema = type(
  type({ type: "'plain'", options: type({}) }).describe(
    'Do not use any index, scan whole vector collection during search. Guarantee 100% precision, but may be time consuming on large collections.',
  ),
)
  .or(
    type({ type: "'hnsw'", options: HnswConfigSchema }).describe(
      'Use filterable HNSW index for approximate search. Is very fast even on a very huge collections, but require additional space to store index and additional time to build it.',
    ),
  )
  .describe('Vector index configuration')

export type Indexes = typeof IndexesSchema.infer

export const VectorStorageDatatypeSchema = type(
  "'float32' | 'float16' | 'uint8' | 'turbo4' | 'turbo8' | 'turbo16'",
).describe('Storage types for vectors')

export type VectorStorageDatatype = typeof VectorStorageDatatypeSchema.infer

export const VectorDataConfigSchema = type({
  size: type('number.integer >= 0').describe('Size/dimensionality of the vectors used'),
  distance: DistanceSchema,
  storage_type: VectorStorageTypeSchema,
  index: IndexesSchema,
  'quantization_config?': type(QuantizationConfigSchema)
    .or('unknown | null')
    .describe('Vector specific quantization config that overrides collection config'),
  'multivector_config?': type(MultiVectorConfigSchema)
    .or('unknown | null')
    .describe('Vector specific configuration to enable multiple vectors per point'),
  'datatype?': type(VectorStorageDatatypeSchema)
    .or('unknown | null')
    .describe('Vector specific configuration to set specific storage element type'),
}).describe('Config of single vector data storage')

export type VectorDataConfig = typeof VectorDataConfigSchema.infer

export const SparseIndexTypeSchema = type(
  type(type("'MutableRam'").describe('Mutable RAM sparse index')).or(
    type("'ImmutableRam'").describe('Immutable RAM sparse index'),
  ),
)
  .or(type("'Mmap'").describe('Mmap sparse index'))
  .describe('Sparse index types')

export type SparseIndexType = typeof SparseIndexTypeSchema.infer

export const SparseIndexConfigSchema = type({
  'full_scan_threshold?': type('number.integer >= 0 | null').describe(
    'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
  ),
  index_type: SparseIndexTypeSchema,
  'datatype?': type(VectorStorageDatatypeSchema)
    .or('unknown | null')
    .describe('Datatype used to store weights in the index.'),
  'memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Requested memory placement of the index.\n\nThe structural decision is carried by `index_type`; this field additionally distinguishes `cold` from `cached` for the mmap index variant.',
    ),
}).describe('Configuration for sparse inverted index.')

export type SparseIndexConfig = typeof SparseIndexConfigSchema.infer

export const SparseVectorStorageTypeSchema = type("'mmap'").describe(
  'Storage in memory maps (gridstore storage)',
)

export type SparseVectorStorageType = typeof SparseVectorStorageTypeSchema.infer

export const SparseVectorDataConfigSchema = type({
  index: SparseIndexConfigSchema,
  'storage_type?': SparseVectorStorageTypeSchema,
  'modifier?': type(ModifierSchema)
    .or('unknown | null')
    .describe('Configures addition value modifications for sparse vectors. Default: none'),
}).describe('Config of single sparse vector data storage')

export type SparseVectorDataConfig = typeof SparseVectorDataConfigSchema.infer

export const PayloadStorageTypeSchema = type(type({ type: "'mmap'" }))
  .or(type({ type: "'in_ram_mmap'" }))
  .describe('Type of payload storage')

export type PayloadStorageType = typeof PayloadStorageTypeSchema.infer

export const SegmentConfigSchema = type({
  'vector_data?': type({ '[string]': VectorDataConfigSchema }),
  'sparse_vector_data?': type({ '[string]': SparseVectorDataConfigSchema }),
  payload_storage_type: PayloadStorageTypeSchema,
  'id_tracker_memory?': type(MemorySchema)
    .or('unknown | null')
    .describe(
      'Memory placement of the id tracker in non-appendable segments. Unset means the deployment default: `cold` in serverless-compatible mode, `pinned` otherwise.',
    ),
})

export type SegmentConfig = typeof SegmentConfigSchema.infer

export const OperationDurationStatisticsSchema = type({
  count: 'number.integer >= 0',
  'fail_count?': 'number.integer >= 0 | null',
  'avg_duration_micros?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('The average time taken by 128 latest operations, calculated as a weighted mean.'),
  'min_duration_micros?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('The minimum duration of the operations across all the measurements.'),
  'max_duration_micros?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('The maximum duration of the operations across all the measurements.'),
  'total_duration_micros?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('The total duration of all operations in microseconds.'),
  'last_responded?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type OperationDurationStatistics = typeof OperationDurationStatisticsSchema.infer

export const VectorIndexSearchesTelemetrySchema = type({
  'index_name?': 'string | null',
  unfiltered_plain: OperationDurationStatisticsSchema,
  unfiltered_hnsw: OperationDurationStatisticsSchema,
  unfiltered_sparse: OperationDurationStatisticsSchema,
  filtered_plain: OperationDurationStatisticsSchema,
  filtered_small_cardinality: OperationDurationStatisticsSchema,
  filtered_large_cardinality: OperationDurationStatisticsSchema,
  'filtered_acorn?': OperationDurationStatisticsSchema,
  filtered_exact: OperationDurationStatisticsSchema,
  filtered_sparse: OperationDurationStatisticsSchema,
  unfiltered_exact: OperationDurationStatisticsSchema,
})

export type VectorIndexSearchesTelemetry = typeof VectorIndexSearchesTelemetrySchema.infer

export const PayloadIndexTelemetrySchema = type({
  'field_name?': 'string | null',
  index_type: 'string',
  points_values_count: type('number.integer >= 0').describe(
    'The amount of values indexed for all points.',
  ),
  points_count: type('number.integer >= 0').describe(
    'The amount of points that have at least one value indexed.',
  ),
  'histogram_bucket_size?': 'number.integer >= 0 | null',
})

export type PayloadIndexTelemetry = typeof PayloadIndexTelemetrySchema.infer

export const SegmentTelemetrySchema = type({
  info: SegmentInfoSchema,
  config: SegmentConfigSchema,
  vector_index_searches: type(VectorIndexSearchesTelemetrySchema).array(),
  payload_field_indices: type(PayloadIndexTelemetrySchema).array(),
})

export type SegmentTelemetry = typeof SegmentTelemetrySchema.infer

export const TrackerStatusSchema = type(
  type("'optimizing' | 'done'").or(type({ cancelled: 'string', '+': 'reject' })),
)
  .or(type({ error: 'string', '+': 'reject' }))
  .describe('Represents the current state of the optimizer being tracked')

export type TrackerStatus = typeof TrackerStatusSchema.infer

export const TrackerTelemetrySchema = type({
  name: type('string').describe('Name of the optimizer'),
  uuid: type('string.uuid').describe('UUID of the upcoming segment being created by the optimizer'),
  segment_ids: type('number.integer >= 0[]').describe(
    'Internal segment IDs being optimized. These are local and in-memory, meaning that they can refer to different segments after a service restart.',
  ),
  segment_uuids: type('string.uuid[]').describe(
    'Segment UUIDs being optimized. Refers to same segments as in `segment_ids`, but trackable across restarts, and reflect their directory name.',
  ),
  status: TrackerStatusSchema,
  start_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start time of the optimizer'),
  'end_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('End time of the optimizer'),
}).describe('Tracker object used in telemetry')

export type TrackerTelemetry = typeof TrackerTelemetrySchema.infer

export const OptimizerTelemetrySchema = type({
  status: OptimizersStatusSchema,
  optimizations: OperationDurationStatisticsSchema,
  'log?': type(type(TrackerTelemetrySchema).array()).or('null'),
})

export type OptimizerTelemetry = typeof OptimizerTelemetrySchema.infer

export const ShardUpdateQueueInfoSchema = type({
  length: type('number.integer >= 0').describe('Number of elements in the queue'),
  'op_num?': type('number.integer >= 0 | null').describe('last operation number processed'),
  'deferred_points?': type('number.integer >= 0 | null').describe(
    "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
  ),
})

export type ShardUpdateQueueInfo = typeof ShardUpdateQueueInfoSchema.infer

export const LocalShardTelemetrySchema = type({
  'variant_name?': 'string | null',
  'status?': type(ShardStatusSchema).or('unknown | null'),
  total_optimized_points: type('number.integer >= 0').describe(
    'Total number of optimized points since the last start.',
  ),
  'vectors_size_bytes?': type('number.integer >= 0 | null').describe(
    'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
  ),
  'payloads_size_bytes?': type('number.integer >= 0 | null').describe(
    'An estimation of the effective amount of bytes used for payloads Do NOT rely on this number unless you know what you are doing',
  ),
  'num_points?': type('number.integer >= 0 | null').describe(
    'Sum of segment points This is an approximate number Do NOT rely on this number unless you know what you are doing',
  ),
  'num_vectors?': type('number.integer >= 0 | null').describe(
    'Sum of number of vectors in all segments This is an approximate number Do NOT rely on this number unless you know what you are doing',
  ),
  'num_vectors_by_name?': type(type({ '[string]': 'number.integer >= 0' }))
    .or('null')
    .describe(
      'Sum of number of vectors across all segments, grouped by their name. This is an approximate number. Do NOT rely on this number unless you know what you are doing',
    ),
  'segments?': type(type(SegmentTelemetrySchema).array()).or('null'),
  'optimizations?': type(OptimizerTelemetrySchema).or('unknown | null'),
  'async_scorer?': 'boolean | null',
  'indexed_only_excluded_vectors?': type(type({ '[string]': 'number.integer >= 0' })).or('null'),
  'update_queue?': type(ShardUpdateQueueInfoSchema)
    .or('unknown | null')
    .describe('Update queue status'),
})

export type LocalShardTelemetry = typeof LocalShardTelemetrySchema.infer

export const RemoteShardTelemetrySchema = type({
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'searches?': type(OperationDurationStatisticsSchema).or('unknown | null'),
  'updates?': type(OperationDurationStatisticsSchema).or('unknown | null'),
})

export type RemoteShardTelemetry = typeof RemoteShardTelemetrySchema.infer

export const PartialSnapshotTelemetrySchema = type({
  ongoing_create_snapshot_requests: 'number.integer >= 0',
  is_recovering: 'boolean',
  recovery_timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
})

export type PartialSnapshotTelemetry = typeof PartialSnapshotTelemetrySchema.infer

export const ReplicaSetTelemetrySchema = type({
  id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  'key?': type(ShardKeySchema).or('unknown | null'),
  'local?': type(LocalShardTelemetrySchema).or('unknown | null'),
  remote: type(RemoteShardTelemetrySchema).array(),
  replicate_states: type({ '[string]': ReplicaStateSchema }),
  'partial_snapshot?': type(PartialSnapshotTelemetrySchema).or('unknown | null'),
})

export type ReplicaSetTelemetry = typeof ReplicaSetTelemetrySchema.infer

export const ReshardingStageSchema = type(
  "'migrating_points' | 'read_hash_ring_committed' | 'write_hash_ring_committed'",
).describe('Resharding stages')

export type ReshardingStage = typeof ReshardingStageSchema.infer

export const ReshardingTelemetrySchema = type({
  stage: ReshardingStageSchema,
  direction: ReshardingDirectionSchema,
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'shard_key?': type(ShardKeySchema).or('unknown | null'),
  uuid: 'string.uuid',
})

export type ReshardingTelemetry = typeof ReshardingTelemetrySchema.infer

export const ShardCleanStatusProgressTelemetrySchema = type({
  deleted_points: 'number.integer >= 0',
})

export type ShardCleanStatusProgressTelemetry = typeof ShardCleanStatusProgressTelemetrySchema.infer

export const ShardCleanStatusFailedTelemetrySchema = type({ reason: 'string' })

export type ShardCleanStatusFailedTelemetry = typeof ShardCleanStatusFailedTelemetrySchema.infer

export const ShardCleanStatusTelemetrySchema = type(
  type("'started' | 'done' | 'cancelled'").or(
    type({ progress: ShardCleanStatusProgressTelemetrySchema, '+': 'reject' }),
  ),
).or(type({ failed: ShardCleanStatusFailedTelemetrySchema, '+': 'reject' }))

export type ShardCleanStatusTelemetry = typeof ShardCleanStatusTelemetrySchema.infer

export const CollectionTelemetrySchema = type({
  id: 'string',
  'init_time_ms?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
  'config?': type(CollectionConfigTelemetrySchema).or('unknown | null'),
  'shards?': type(type(ReplicaSetTelemetrySchema).array()).or('null'),
  'transfers?': type(type(ShardTransferInfoSchema).array()).or('null'),
  'resharding?': type(type(ReshardingTelemetrySchema).array()).or('null'),
  'shard_clean_tasks?': type(type({ '[string]': ShardCleanStatusTelemetrySchema })).or('null'),
})

export type CollectionTelemetry = typeof CollectionTelemetrySchema.infer

export const CollectionsAggregatedTelemetrySchema = type({
  vectors: 'number.integer >= 0',
  optimizers_status: OptimizersStatusSchema,
  params: CollectionParamsSchema,
})

export type CollectionsAggregatedTelemetry = typeof CollectionsAggregatedTelemetrySchema.infer

export const CollectionTelemetryEnumSchema = type(CollectionTelemetrySchema).or(
  CollectionsAggregatedTelemetrySchema,
)

export type CollectionTelemetryEnum = typeof CollectionTelemetryEnumSchema.infer

export const CollectionSnapshotTelemetrySchema = type({
  id: 'string',
  'running_snapshots?': 'number.integer >= 0 | null',
  'running_snapshot_recovery?': 'number.integer >= 0 | null',
  'total_snapshot_creations?': 'number.integer >= 0 | null',
})

export type CollectionSnapshotTelemetry = typeof CollectionSnapshotTelemetrySchema.infer

export const CollectionsTelemetrySchema = type({
  number_of_collections: 'number.integer >= 0',
  'max_collections?': 'number.integer >= 0 | null',
  'collections?': type(type(CollectionTelemetryEnumSchema).array()).or('null'),
  'snapshots?': type(type(CollectionSnapshotTelemetrySchema).array()).or('null'),
})

export type CollectionsTelemetry = typeof CollectionsTelemetrySchema.infer

export const ClusterStatusTelemetrySchema = type({
  number_of_peers: 'number.integer >= 0',
  term: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  commit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  pending_operations: 'number.integer >= 0',
  'role?': type(StateRoleSchema).or('unknown | null'),
  is_voter: 'boolean',
  'peer_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
  consensus_thread_status: ConsensusThreadStatusSchema,
})

export type ClusterStatusTelemetry = typeof ClusterStatusTelemetrySchema.infer

export const P2pConfigTelemetrySchema = type({ connection_pool_size: 'number.integer >= 0' })

export type P2pConfigTelemetry = typeof P2pConfigTelemetrySchema.infer

export const ConsensusConfigTelemetrySchema = type({
  max_message_queue_size: 'number.integer >= 0',
  tick_period_ms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  bootstrap_timeout_sec: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
})

export type ConsensusConfigTelemetry = typeof ConsensusConfigTelemetrySchema.infer

export const ClusterConfigTelemetrySchema = type({
  grpc_timeout_ms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  p2p: P2pConfigTelemetrySchema,
  consensus: ConsensusConfigTelemetrySchema,
})

export type ClusterConfigTelemetry = typeof ClusterConfigTelemetrySchema.infer

export const PeerMetadataSchema = type({
  version: type('string').describe('Peer Qdrant version'),
}).describe('Metadata describing extra properties for each peer')

export type PeerMetadata = typeof PeerMetadataSchema.infer

export const ClusterTelemetrySchema = type({
  enabled: 'boolean',
  'status?': type(ClusterStatusTelemetrySchema).or('unknown | null'),
  'config?': type(ClusterConfigTelemetrySchema).or('unknown | null'),
  'peers?': type(type({ '[string]': PeerInfoSchema })).or('null'),
  'peer_metadata?': type(type({ '[string]': PeerMetadataSchema })).or('null'),
  'metadata?': 'unknown | null',
  'resharding_enabled?': 'boolean | null',
})

export type ClusterTelemetry = typeof ClusterTelemetrySchema.infer

export const WebApiTelemetrySchema = type({
  responses: type({ '[string]': type({ '[string]': OperationDurationStatisticsSchema }) }),
  'per_collection_responses?': type({
    '[string]': type({ '[string]': type({ '[string]': OperationDurationStatisticsSchema }) }),
  }),
})

export type WebApiTelemetry = typeof WebApiTelemetrySchema.infer

export const GrpcTelemetrySchema = type({
  responses: type({ '[string]': type({ '[string]': OperationDurationStatisticsSchema }) }),
  'per_collection_responses?': type({
    '[string]': type({ '[string]': type({ '[string]': OperationDurationStatisticsSchema }) }),
  }),
})

export type GrpcTelemetry = typeof GrpcTelemetrySchema.infer

export const RequestsTelemetrySchema = type({
  rest: WebApiTelemetrySchema,
  grpc: GrpcTelemetrySchema,
})

export type RequestsTelemetry = typeof RequestsTelemetrySchema.infer

export const MemoryTelemetrySchema = type({
  active_bytes: type('number.integer >= 0').describe(
    'Total number of bytes in active pages allocated by the application',
  ),
  allocated_bytes: type('number.integer >= 0').describe(
    'Total number of bytes allocated by the application',
  ),
  metadata_bytes: type('number.integer >= 0').describe(
    'Total number of bytes dedicated to metadata',
  ),
  resident_bytes: type('number.integer >= 0').describe(
    'Maximum number of bytes in physically resident data pages mapped',
  ),
  retained_bytes: type('number.integer >= 0').describe(
    'Total number of bytes in virtual memory mappings',
  ),
})

export type MemoryTelemetry = typeof MemoryTelemetrySchema.infer

export const HardwareUsageSchema = type({
  'cpu?': 'number.integer >= 0 | null',
  'payload_io_read?': 'number.integer >= 0 | null',
  'payload_io_write?': 'number.integer >= 0 | null',
  'payload_index_io_read?': 'number.integer >= 0 | null',
  'payload_index_io_write?': 'number.integer >= 0 | null',
  'vector_io_read?': 'number.integer >= 0 | null',
  'vector_io_write?': 'number.integer >= 0 | null',
  'remote_io_cached_read?': 'number.integer >= 0 | null',
  'remote_io_non_cached_read?': 'number.integer >= 0 | null',
  'updated_bytes?': 'number.integer >= 0 | null',
  'updated_indexed_bytes?': 'number.integer >= 0 | null',
}).describe('Usage of the hardware resources, spent to process the request')

export type HardwareUsage = typeof HardwareUsageSchema.infer

export const HardwareTelemetrySchema = type({
  collection_data: type({ '[string]': HardwareUsageSchema }),
})

export type HardwareTelemetry = typeof HardwareTelemetrySchema.infer

export const SearchThreadPoolTelemetrySchema = type({
  mode: type('string').describe('Currently active mode (`high_cpu` or `high_io`).'),
  high_cpu_threads: type('number.integer >= 0').describe(
    'Blocking-thread count of the high-CPU runtime.',
  ),
  high_io_threads: type('number.integer >= 0').describe(
    'Blocking-thread count of the high-IO runtime.',
  ),
}).describe(
  'Live snapshot of the adaptive search routing.\n\n`mode` is the runtime currently selected by [`SearchMode`]; `high_cpu_threads` and `high_io_threads` are the blocking-thread budgets of the two underlying runtimes that the adaptive handle routes between.',
)

export type SearchThreadPoolTelemetry = typeof SearchThreadPoolTelemetrySchema.infer

export const QuotaConfigSchema = type({
  'enabled?': type('boolean').describe('Whether the limits below are enforced.'),
  'max_resident_memory_percent?': type(
    'number.integer >= 1 & number.integer <= 100 | null',
  ).describe(
    'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
  ),
  'max_disk_usage_percent?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
    'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
  ),
  'release_margin_percent?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
  ),
}).describe(
  'Cluster-wide limits on node resources.\n\nAn unset limit means the corresponding resource is not capped. Limits are only enforced while `enabled` is true.',
)

export type QuotaConfig = typeof QuotaConfigSchema.infer

export const QuotaExceededSchema = type({
  'resident_memory?': 'boolean | null',
  'disk_usage?': 'boolean | null',
}).describe(
  'Which of the enforced limits a node is currently refusing work over.\n\nReported per resource because they are freed by different actions: disk by deleting or optimizing, memory by unloading. A single flag would not say which one to go and fix.\n\n`true` outlasts the reading that caused it: a resource that reaches its limit stays flagged until it has fallen a margin below, so that one resting near the limit does not flip the node in and out of service. Expect to see it set while the reported utilization is already back under the configured limit.\n\nA field is `null` when the node is not enforcing that resource — the quota is disabled, no limit is set for it, or it cannot be measured here. That is deliberately distinct from `false`: a resource that can never trip must not be reported as one that is within its limits, or it invites an alert that can never fire.',
)

export type QuotaExceeded = typeof QuotaExceededSchema.infer

export const QuotaTelemetrySchema = type({
  config: QuotaConfigSchema,
  exceeded: QuotaExceededSchema,
}).describe(
  'What a node reports about the quota it is enforcing.\n\nCarries the verdict rather than the raw utilization, because the point of reporting it is to know whether this node is currently refusing writes — which depends on the limits as well as the readings.',
)

export type QuotaTelemetry = typeof QuotaTelemetrySchema.infer

export const TelemetryDataSchema = type({
  id: 'string',
  'app?': type(AppBuildTelemetrySchema).or('unknown | null'),
  collections: CollectionsTelemetrySchema,
  'cluster?': type(ClusterTelemetrySchema).or('unknown | null'),
  'requests?': type(RequestsTelemetrySchema).or('unknown | null'),
  'memory?': type(MemoryTelemetrySchema).or('unknown | null'),
  'hardware?': type(HardwareTelemetrySchema).or('unknown | null'),
  'search_pool?': type(SearchThreadPoolTelemetrySchema).or('unknown | null'),
  'quota?': type(QuotaTelemetrySchema)
    .or('unknown | null')
    .describe(
      'Resource quota this node is enforcing, and whether it is currently over it. The config is whatever this node last persisted, so a peer that missed a consensus update reports what it is actually applying rather than what the cluster agreed on. Absent for a token without global access, which `GET /quotas` requires as well.',
    ),
})

export type TelemetryData = typeof TelemetryDataSchema.infer

export const MoveShardSchema = type({
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  to_peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  from_peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'method?': type(ShardTransferMethodSchema)
    .or('unknown | null')
    .describe('Method for transferring the shard from one node to another'),
})

export type MoveShard = typeof MoveShardSchema.infer

export const MoveShardOperationSchema = type({ move_shard: MoveShardSchema })

export type MoveShardOperation = typeof MoveShardOperationSchema.infer

export const ReplicateShardSchema = type({
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  to_peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  from_peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'method?': type(ShardTransferMethodSchema)
    .or('unknown | null')
    .describe('Method for transferring the shard from one node to another'),
})

export type ReplicateShard = typeof ReplicateShardSchema.infer

export const ReplicateShardOperationSchema = type({ replicate_shard: ReplicateShardSchema })

export type ReplicateShardOperation = typeof ReplicateShardOperationSchema.infer

export const AbortShardTransferSchema = type({
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  to_peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  from_peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
})

export type AbortShardTransfer = typeof AbortShardTransferSchema.infer

export const AbortTransferOperationSchema = type({ abort_transfer: AbortShardTransferSchema })

export type AbortTransferOperation = typeof AbortTransferOperationSchema.infer

export const ReplicaSchema = type({
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
})

export type Replica = typeof ReplicaSchema.infer

export const DropReplicaOperationSchema = type({ drop_replica: ReplicaSchema })

export type DropReplicaOperation = typeof DropReplicaOperationSchema.infer

export const CreateShardingKeySchema = type({
  shard_key: ShardKeySchema,
  'shards_number?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
  ).describe(
    'How many shards to create for this key If not specified, will use the default value from config',
  ),
  'replication_factor?': type(
    'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
  ).describe(
    'How many replicas to create for each shard If not specified, will use the default value from config',
  ),
  'placement?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    ).array(),
  )
    .or('null')
    .describe(
      'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
    ),
  'initial_state?': type(ReplicaStateSchema)
    .or('unknown | null')
    .describe(
      'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
    ),
})

export type CreateShardingKey = typeof CreateShardingKeySchema.infer

export const CreateShardingKeyOperationSchema = type({
  create_sharding_key: CreateShardingKeySchema,
})

export type CreateShardingKeyOperation = typeof CreateShardingKeyOperationSchema.infer

export const DropShardingKeySchema = type({ shard_key: ShardKeySchema })

export type DropShardingKey = typeof DropShardingKeySchema.infer

export const DropShardingKeyOperationSchema = type({ drop_sharding_key: DropShardingKeySchema })

export type DropShardingKeyOperation = typeof DropShardingKeyOperationSchema.infer

export const RestartTransferSchema = type({
  shard_id: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
  from_peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  to_peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  method: ShardTransferMethodSchema,
})

export type RestartTransfer = typeof RestartTransferSchema.infer

export const RestartTransferOperationSchema = type({ restart_transfer: RestartTransferSchema })

export type RestartTransferOperation = typeof RestartTransferOperationSchema.infer

export const StartReshardingSchema = type({
  direction: ReshardingDirectionSchema,
  'peer_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe(
      'Peer to create the new shard on, or to migrate points away from when scaling down. If not specified, the least loaded peer is picked when scaling up, a peer holding the removed shard when scaling down.',
    ),
  'shard_key?': type(ShardKeySchema)
    .or('unknown | null')
    .describe(
      'Custom shard key to reshard, must already exist. If not specified, shards without a shard key are resharded.',
    ),
})

export type StartResharding = typeof StartReshardingSchema.infer

export const StartReshardingOperationSchema = type({ start_resharding: StartReshardingSchema })

export type StartReshardingOperation = typeof StartReshardingOperationSchema.infer

export const AbortReshardingSchema = type({})

export type AbortResharding = typeof AbortReshardingSchema.infer

export const AbortReshardingOperationSchema = type({ abort_resharding: AbortReshardingSchema })

export type AbortReshardingOperation = typeof AbortReshardingOperationSchema.infer

export const ReplicatePointsSchema = type({
  'filter?': type(FilterSchema).or('unknown | null'),
  from_shard_key: ShardKeySchema,
  to_shard_key: ShardKeySchema,
})

export type ReplicatePoints = typeof ReplicatePointsSchema.infer

export const ReplicatePointsOperationSchema = type({ replicate_points: ReplicatePointsSchema })

export type ReplicatePointsOperation = typeof ReplicatePointsOperationSchema.infer

export const ClusterOperationsSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(MoveShardOperationSchema).or(ReplicateShardOperationSchema)).or(
                AbortTransferOperationSchema,
              ),
            ).or(DropReplicaOperationSchema),
          ).or(CreateShardingKeyOperationSchema),
        ).or(DropShardingKeyOperationSchema),
      ).or(RestartTransferOperationSchema),
    ).or(StartReshardingOperationSchema),
  ).or(AbortReshardingOperationSchema),
).or(ReplicatePointsOperationSchema)

export type ClusterOperations = typeof ClusterOperationsSchema.infer

export const SnapshotPrioritySchema = type("'no_sync' | 'snapshot' | 'replica'").describe(
  'Defines source of truth for snapshot recovery:\n\n`NoSync` means - restore snapshot without *any* additional synchronization. `Snapshot` means - prefer snapshot data over the current state. `Replica` means - prefer existing data over the snapshot.',
)

export type SnapshotPriority = typeof SnapshotPrioritySchema.infer

export const SnapshotRecoverSchema = type({
  location: type('string.url').describe(
    'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
  ),
  'priority?': type(SnapshotPrioritySchema)
    .or('unknown | null')
    .describe(
      'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
    ),
  'checksum?': type('string | null').describe(
    'Optional SHA256 checksum to verify snapshot integrity before recovery.',
  ),
  'api_key?': type('string | null').describe(
    'Optional API key used when fetching the snapshot from a remote URL.',
  ),
})

export type SnapshotRecover = typeof SnapshotRecoverSchema.infer

export const AliasDescriptionSchema = type({ alias_name: 'string', collection_name: 'string' })

export type AliasDescription = typeof AliasDescriptionSchema.infer

export const CollectionsAliasesResponseSchema = type({
  aliases: type(AliasDescriptionSchema).array(),
})

export type CollectionsAliasesResponse = typeof CollectionsAliasesResponseSchema.infer

export const WriteOrderingSchema = type("'weak' | 'medium' | 'strong'").describe(
  'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
)

export type WriteOrdering = typeof WriteOrderingSchema.infer

export const ReadConsistencyTypeSchema = type("'majority' | 'quorum' | 'all'").describe(
  '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
)

export type ReadConsistencyType = typeof ReadConsistencyTypeSchema.infer

export const ReadConsistencySchema = type('number.integer >= 1')
  .or(ReadConsistencyTypeSchema)
  .describe(
    'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
  )

export type ReadConsistency = typeof ReadConsistencySchema.infer

export const PointVectorsSchema = type({ id: ExtendedPointIdSchema, vector: VectorStructSchema })

export type PointVectors = typeof PointVectorsSchema.infer

export const UpdateVectorsSchema = type({
  points: type(type(PointVectorsSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Points with named vectors'),
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
  'update_filter?': type(FilterSchema).or('unknown | null'),
})

export type UpdateVectors = typeof UpdateVectorsSchema.infer

export const DeleteVectorsSchema = type({
  'points?': type(type(ExtendedPointIdSchema).array())
    .or('null')
    .describe('Deletes values from each point in this list'),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe('Deletes values from points that satisfy this filter condition'),
  vector: type('string[]')
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Vector names'),
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
})

export type DeleteVectors = typeof DeleteVectorsSchema.infer

export const GroupIdSchema = type(
  type('string').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ),
)
  .or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
  .describe('Value of the group_by key, shared across all the hits in the group')

export type GroupId = typeof GroupIdSchema.infer

export const PointGroupSchema = type({
  hits: type(ScoredPointSchema)
    .array()
    .describe('Scored points that have the same value of the group_by key'),
  id: GroupIdSchema,
  'lookup?': type(RecordSchema)
    .or('unknown | null')
    .describe('Record that has been looked up using the group id'),
})

export type PointGroup = typeof PointGroupSchema.infer

export const GroupsResultSchema = type({ groups: type(PointGroupSchema).array() })

export type GroupsResult = typeof GroupsResultSchema.infer

export const UpsertOperationSchema = type({ upsert: PointInsertOperationsSchema })

export type UpsertOperation = typeof UpsertOperationSchema.infer

export const DeleteOperationSchema = type({ delete: PointsSelectorSchema })

export type DeleteOperation = typeof DeleteOperationSchema.infer

export const SetPayloadOperationSchema = type({ set_payload: SetPayloadSchema })

export type SetPayloadOperation = typeof SetPayloadOperationSchema.infer

export const OverwritePayloadOperationSchema = type({ overwrite_payload: SetPayloadSchema })

export type OverwritePayloadOperation = typeof OverwritePayloadOperationSchema.infer

export const DeletePayloadOperationSchema = type({ delete_payload: DeletePayloadSchema })

export type DeletePayloadOperation = typeof DeletePayloadOperationSchema.infer

export const ClearPayloadOperationSchema = type({ clear_payload: PointsSelectorSchema })

export type ClearPayloadOperation = typeof ClearPayloadOperationSchema.infer

export const UpdateVectorsOperationSchema = type({ update_vectors: UpdateVectorsSchema })

export type UpdateVectorsOperation = typeof UpdateVectorsOperationSchema.infer

export const DeleteVectorsOperationSchema = type({ delete_vectors: DeleteVectorsSchema })

export type DeleteVectorsOperation = typeof DeleteVectorsOperationSchema.infer

export const UpdateOperationSchema = type(
  type(
    type(
      type(
        type(
          type(type(UpsertOperationSchema).or(DeleteOperationSchema)).or(SetPayloadOperationSchema),
        ).or(OverwritePayloadOperationSchema),
      ).or(DeletePayloadOperationSchema),
    ).or(ClearPayloadOperationSchema),
  ).or(UpdateVectorsOperationSchema),
).or(DeleteVectorsOperationSchema)

export type UpdateOperation = typeof UpdateOperationSchema.infer

export const UpdateOperationsSchema = type({ operations: type(UpdateOperationSchema).array() })

export type UpdateOperations = typeof UpdateOperationsSchema.infer

export const ShardSnapshotLocationSchema = type('string.url | string')

export type ShardSnapshotLocation = typeof ShardSnapshotLocationSchema.infer

export const ShardSnapshotRecoverSchema = type({
  location: ShardSnapshotLocationSchema,
  'priority?': type(SnapshotPrioritySchema).or('unknown | null'),
  'checksum?': type('string | null').describe(
    'Optional SHA256 checksum to verify snapshot integrity before recovery.',
  ),
  'api_key?': type('string | null').describe(
    'Optional API key used when fetching the snapshot from a remote URL.',
  ),
})

export type ShardSnapshotRecover = typeof ShardSnapshotRecoverSchema.infer

export const VersionInfoSchema = type({
  title: 'string',
  version: 'string',
  'commit?': 'string | null',
})

export type VersionInfo = typeof VersionInfoSchema.infer

export const CollectionExistenceSchema = type({ exists: 'boolean' }).describe(
  'State of existence of a collection, true = exists, false = does not exist',
)

export type CollectionExistence = typeof CollectionExistenceSchema.infer

export const VectorInputSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            ).array(),
          ).or(SparseVectorSchema),
        ).or(
          type(
            type(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            ).array(),
          ).array(),
        ),
      ).or(ExtendedPointIdSchema),
    ).or(DocumentSchema),
  ).or(ImageSchema),
).or(InferenceObjectSchema)

export type VectorInput = typeof VectorInputSchema.infer

export const MmrSchema = type({
  'diversity?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(1),
  )
    .or('null')
    .describe(
      'Tunable parameter for the MMR algorithm. Determines the balance between diversity and relevance.\n\nA higher value favors diversity (dissimilarity to selected results), while a lower value favors relevance (similarity to the query vector).\n\nMust be in the range [0, 1]. Default value is 0.5.',
    ),
  'candidates_limit?': type('number.integer >= 0 & number.integer <= 16384 | null').describe(
    'The maximum number of candidates to consider for re-ranking.\n\nIf not specified, the `limit` value is used.',
  ),
}).describe('Maximal Marginal Relevance (MMR) algorithm for re-ranking the points.')

export type Mmr = typeof MmrSchema.infer

export const NearestQuerySchema = type({
  nearest: VectorInputSchema,
  'mmr?': type(MmrSchema)
    .or('unknown | null')
    .describe(
      'Perform MMR (Maximal Marginal Relevance) reranking after search, using the same vector in this query to calculate relevance.',
    ),
})

export type NearestQuery = typeof NearestQuerySchema.infer

export const RecommendStrategySchema = type(
  "'average_vector' | 'best_score' | 'sum_scores'",
).describe(
  'How to use positive and negative examples to find the results, default is `average_vector`:\n\n* `average_vector` - Average positive and negative vectors and create a single query with the formula `query = avg_pos + avg_pos - avg_neg`. Then performs normal search.\n\n* `best_score` - Uses custom search objective. Each candidate is compared against all examples, its score is then chosen from the `max(max_pos_score, max_neg_score)`. If the `max_neg_score` is chosen then it is squared and negated, otherwise it is just the `max_pos_score`.\n\n* `sum_scores` - Uses custom search objective. Compares against all inputs, sums all the scores. Scores against positive vectors are added, against negatives are subtracted.',
)

export type RecommendStrategy = typeof RecommendStrategySchema.infer

export const RecommendInputSchema = type({
  'positive?': type(type(VectorInputSchema).array())
    .or('null')
    .describe('Look for vectors closest to the vectors from these points'),
  'negative?': type(type(VectorInputSchema).array())
    .or('null')
    .describe('Try to avoid vectors like the vector from these points'),
  'strategy?': type(RecommendStrategySchema)
    .or('unknown | null')
    .describe('How to use the provided vectors to find the results'),
})

export type RecommendInput = typeof RecommendInputSchema.infer

export const RecommendQuerySchema = type({ recommend: RecommendInputSchema })

export type RecommendQuery = typeof RecommendQuerySchema.infer

export const ContextPairSchema = type({ positive: VectorInputSchema, negative: VectorInputSchema })

export type ContextPair = typeof ContextPairSchema.infer

export const DiscoverInputSchema = type({
  target: VectorInputSchema,
  context: type(type(ContextPairSchema).or(type(ContextPairSchema).array()))
    .or('unknown | null')
    .describe('Search space will be constrained by these pairs of vectors'),
})

export type DiscoverInput = typeof DiscoverInputSchema.infer

export const DiscoverQuerySchema = type({ discover: DiscoverInputSchema })

export type DiscoverQuery = typeof DiscoverQuerySchema.infer

export const ContextInputSchema = type(
  type(ContextPairSchema).or(type(ContextPairSchema).array()),
).or('unknown | null')

export type ContextInput = typeof ContextInputSchema.infer

export const ContextQuerySchema = type({ context: ContextInputSchema })

export type ContextQuery = typeof ContextQuerySchema.infer

export const OrderByQuerySchema = type({ order_by: OrderByInterfaceSchema })

export type OrderByQuery = typeof OrderByQuerySchema.infer

export const FusionSchema = type("'rrf' | 'dbsf'").describe(
  'Fusion algorithm allows to combine results of multiple prefetches.\n\nAvailable fusion algorithms:\n\n* `rrf` - Reciprocal Rank Fusion (with default parameters) * `dbsf` - Distribution-Based Score Fusion',
)

export type Fusion = typeof FusionSchema.infer

export const FusionQuerySchema = type({ fusion: FusionSchema })

export type FusionQuery = typeof FusionQuerySchema.infer

export const RrfSchema = type({
  'k?': type('number.integer >= 1 | null').describe('K parameter for reciprocal rank fusion'),
  'weights?': type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  )
    .or('null')
    .describe(
      'Weights for each prefetch source. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches.',
    ),
}).describe('Parameters for Reciprocal Rank Fusion')

export type Rrf = typeof RrfSchema.infer

export const RrfQuerySchema = type({ rrf: RrfSchema })

export type RrfQuery = typeof RrfQuerySchema.infer

export const DbsfSchema = type({
  'weights?': type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  )
    .or('null')
    .describe(
      'Weights for each prefetch source. Normalized scores of each prefetch are multiplied by its weight before being summed. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches. Weights must be non-negative.',
    ),
}).describe('Parameters for Distribution-Based Score Fusion')

export type Dbsf = typeof DbsfSchema.infer

export const DbsfQuerySchema = type({ dbsf: DbsfSchema })

export type DbsfQuery = typeof DbsfQuerySchema.infer

export const GeoDistanceParamsSchema = type({
  origin: GeoPointSchema,
  to: type('string').describe(
    'Payload field with the destination geo point. If the field holds several geo points, the distance to the nearest one is used',
  ),
})

export type GeoDistanceParams = typeof GeoDistanceParamsSchema.infer

export const GeoDistanceSchema = type({ geo_distance: GeoDistanceParamsSchema })

export type GeoDistance = typeof GeoDistanceSchema.infer

export const DatetimeExpressionSchema = type({ datetime: 'string' })

export type DatetimeExpression = typeof DatetimeExpressionSchema.infer

export const DatetimeKeyExpressionSchema = type({ datetime_key: 'string' })

export type DatetimeKeyExpression = typeof DatetimeKeyExpressionSchema.infer

export const ExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().ExpressionSchema

export type Expression = typeof ExpressionSchema.infer

export const MultExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().MultExpressionSchema

export type MultExpression = typeof MultExpressionSchema.infer

export const SumExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().SumExpressionSchema

export type SumExpression = typeof SumExpressionSchema.infer

export const MaxExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().MaxExpressionSchema

export type MaxExpression = typeof MaxExpressionSchema.infer

export const MinExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().MinExpressionSchema

export type MinExpression = typeof MinExpressionSchema.infer

export const NegExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().NegExpressionSchema

export type NegExpression = typeof NegExpressionSchema.infer

export const AbsExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().AbsExpressionSchema

export type AbsExpression = typeof AbsExpressionSchema.infer

export const DivExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().DivExpressionSchema

export type DivExpression = typeof DivExpressionSchema.infer

export const DivParamsSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().DivParamsSchema

export type DivParams = typeof DivParamsSchema.infer

export const SqrtExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().SqrtExpressionSchema

export type SqrtExpression = typeof SqrtExpressionSchema.infer

export const PowExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().PowExpressionSchema

export type PowExpression = typeof PowExpressionSchema.infer

export const PowParamsSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().PowParamsSchema

export type PowParams = typeof PowParamsSchema.infer

export const ExpExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().ExpExpressionSchema

export type ExpExpression = typeof ExpExpressionSchema.infer

export const Log10ExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().Log10ExpressionSchema

export type Log10Expression = typeof Log10ExpressionSchema.infer

export const LnExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().LnExpressionSchema

export type LnExpression = typeof LnExpressionSchema.infer

export const AcoshExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().AcoshExpressionSchema

export type AcoshExpression = typeof AcoshExpressionSchema.infer

export const LinDecayExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().LinDecayExpressionSchema

export type LinDecayExpression = typeof LinDecayExpressionSchema.infer

export const DecayParamsExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().DecayParamsExpressionSchema

export type DecayParamsExpression = typeof DecayParamsExpressionSchema.infer

export const ExpDecayExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().ExpDecayExpressionSchema

export type ExpDecayExpression = typeof ExpDecayExpressionSchema.infer

export const GaussDecayExpressionSchema = scope({
  ConditionSchema: ConditionSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  DatetimeExpressionSchema: DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema: DatetimeKeyExpressionSchema,
  AcoshExpressionSchema: { acosh: 'ExpressionSchema' },
  DivParamsSchema: {
    left: 'ExpressionSchema',
    right: 'ExpressionSchema',
    'by_zero_default?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
  },
  DivExpressionSchema: { div: 'DivParamsSchema' },
  DecayParamsExpressionSchema: {
    x: 'ExpressionSchema',
    'target?': [
      'ExpressionSchema | unknown | null',
      '@',
      'The target value to start decaying from. Defaults to 0.',
    ],
    'scale?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
      ),
    'midpoint?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
      .or('null')
      .describe(
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
      ),
  },
  ExpDecayExpressionSchema: { exp_decay: 'DecayParamsExpressionSchema' },
  ExpExpressionSchema: { exp: 'ExpressionSchema' },
  GaussDecayExpressionSchema: { gauss_decay: 'DecayParamsExpressionSchema' },
  LinDecayExpressionSchema: { lin_decay: 'DecayParamsExpressionSchema' },
  LnExpressionSchema: { ln: 'ExpressionSchema' },
  Log10ExpressionSchema: { log10: 'ExpressionSchema' },
  MaxExpressionSchema: [
    { max: 'ExpressionSchema[]' },
    '@',
    'Largest of the given expressions. Requires at least one operand.',
  ],
  MinExpressionSchema: [
    { min: 'ExpressionSchema[]' },
    '@',
    'Smallest of the given expressions. Requires at least one operand.',
  ],
  MultExpressionSchema: { mult: 'ExpressionSchema[]' },
  NegExpressionSchema: { neg: 'ExpressionSchema' },
  PowParamsSchema: { base: 'ExpressionSchema', exponent: 'ExpressionSchema' },
  PowExpressionSchema: { pow: 'PowParamsSchema' },
  SqrtExpressionSchema: { sqrt: 'ExpressionSchema' },
  SumExpressionSchema: { sum: 'ExpressionSchema[]' },
  ExpressionSchema: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type('number')
                                              .atLeast(-3.4028234663852886e38)
                                              .atMost(3.4028234663852886e38),
                                          ).or('string'),
                                        ).or('ConditionSchema'),
                                      ).or('GeoDistanceSchema'),
                                    ).or('DatetimeExpressionSchema'),
                                  ).or('DatetimeKeyExpressionSchema'),
                                ).or('MultExpressionSchema'),
                              ).or('SumExpressionSchema'),
                            ).or('MaxExpressionSchema'),
                          ).or('MinExpressionSchema'),
                        ).or('NegExpressionSchema'),
                      ).or('AbsExpressionSchema'),
                    ).or('DivExpressionSchema'),
                  ).or('SqrtExpressionSchema'),
                ).or('PowExpressionSchema'),
              ).or('ExpExpressionSchema'),
            ).or('Log10ExpressionSchema'),
          ).or('LnExpressionSchema'),
        ).or('AcoshExpressionSchema'),
      ).or('LinDecayExpressionSchema'),
    ).or('ExpDecayExpressionSchema'),
  ).or('GaussDecayExpressionSchema'),
  AbsExpressionSchema: { abs: 'ExpressionSchema' },
}).export().GaussDecayExpressionSchema

export type GaussDecayExpression = typeof GaussDecayExpressionSchema.infer

export const FormulaQuerySchema = type({ formula: ExpressionSchema, 'defaults?': 'unknown' })

export type FormulaQuery = typeof FormulaQuerySchema.infer

export const SampleSchema = type("'random'")

export type Sample = typeof SampleSchema.infer

export const SampleQuerySchema = type({ sample: SampleSchema })

export type SampleQuery = typeof SampleQuerySchema.infer

export const FeedbackItemSchema = type({
  example: VectorInputSchema,
  score: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type FeedbackItem = typeof FeedbackItemSchema.infer

export const NaiveFeedbackStrategyParamsSchema = type({
  a: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  b: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0),
  c: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type NaiveFeedbackStrategyParams = typeof NaiveFeedbackStrategyParamsSchema.infer

export const NaiveFeedbackStrategySchema = type({ naive: NaiveFeedbackStrategyParamsSchema })

export type NaiveFeedbackStrategy = typeof NaiveFeedbackStrategySchema.infer

export const FeedbackStrategySchema = NaiveFeedbackStrategySchema

export type FeedbackStrategy = typeof FeedbackStrategySchema.infer

export const RelevanceFeedbackInputSchema = type({
  target: VectorInputSchema,
  feedback: type(FeedbackItemSchema).array(),
  strategy: FeedbackStrategySchema,
})

export type RelevanceFeedbackInput = typeof RelevanceFeedbackInputSchema.infer

export const RelevanceFeedbackQuerySchema = type({
  relevance_feedback: RelevanceFeedbackInputSchema,
})

export type RelevanceFeedbackQuery = typeof RelevanceFeedbackQuerySchema.infer

export const Bm25ParamsSchema = type({
  'k?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0),
  )
    .or('null')
    .describe('Term frequency saturation. Default is 1.2.'),
  'b?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(1),
  )
    .or('null')
    .describe('Document length normalization, from 0 (none) to 1 (full). Default is 0.75.'),
})

export type Bm25Params = typeof Bm25ParamsSchema.infer

export const Bm25ScoringSchema = type({ bm25: Bm25ParamsSchema })

export type Bm25Scoring = typeof Bm25ScoringSchema.infer

export const TextQueryScoringSchema = Bm25ScoringSchema.describe(
  'Parameters of one scorer, keyed by its name.',
)

export type TextQueryScoring = typeof TextQueryScoringSchema.infer

export const TextQueryInputSchema = type({
  query: type('string').describe("Text to search for, tokenized by the field's text index."),
  'scoring?': type(TextQueryScoringSchema)
    .or('unknown | null')
    .describe(
      "Parameters of the scorer, keyed by its name. They must match the `scoring` type of the field's text index. If absent, the scorer runs with its defaults.",
    ),
})

export type TextQueryInput = typeof TextQueryInputSchema.infer

export const TextInterfaceSchema = type('string')
  .or(TextQueryInputSchema)
  .describe('The text to search for, or the text with scorer parameters.')

export type TextInterface = typeof TextInterfaceSchema.infer

export const TextQuerySchema = type({ text: TextInterfaceSchema }).describe(
  "Rank by BM25 over the text index of the payload field named by `using`, which must have `scoring` set. A point scores when it holds any of the query's terms: required or excluded terms belong in the request's `filter`.",
)

export type TextQuery = typeof TextQuerySchema.infer

export const QuerySchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(NearestQuerySchema).or(RecommendQuerySchema)).or(DiscoverQuerySchema),
                ).or(ContextQuerySchema),
              ).or(OrderByQuerySchema),
            ).or(FusionQuerySchema),
          ).or(RrfQuerySchema),
        ).or(DbsfQuerySchema),
      ).or(FormulaQuerySchema),
    ).or(SampleQuerySchema),
  ).or(RelevanceFeedbackQuerySchema),
).or(TextQuerySchema)

export type Query = typeof QuerySchema.infer

export const QueryInterfaceSchema = type(VectorInputSchema).or(QuerySchema)

export type QueryInterface = typeof QueryInterfaceSchema.infer

export const QuantizationSearchParamsSchema = type({
  'ignore?': type('boolean').describe('If true, quantized vectors are ignored. Default is false.'),
  'rescore?': type('boolean | null').describe(
    'If true, use original vectors to re-score top-k results. Might require more time in case if original vectors are stored on disk. If not set, qdrant decides automatically apply rescoring or not.',
  ),
  'oversampling?': type('number >= 1 | null').describe(
    'Oversampling factor for quantization. Default is 1.0.\n\nDefines how many extra vectors should be preselected using quantized index, and then re-scored using original vectors.\n\nFor example, if `oversampling` is 2.4 and `limit` is 100, then 240 vectors will be preselected using quantized index, and then top-100 will be returned after re-scoring.',
  ),
}).describe('Additional parameters of the search')

export type QuantizationSearchParams = typeof QuantizationSearchParamsSchema.infer

export const AcornSearchParamsSchema = type({
  'enable?': type('boolean').describe(
    'If true, then ACORN may be used for the HNSW search based on filters selectivity. Improves search recall for searches with multiple low-selectivity payload filters, at cost of performance.',
  ),
  'max_selectivity?': type('number >= 0 & number <= 1 | null').describe(
    'Maximum selectivity of filters to enable ACORN.\n\nIf estimated filters selectivity is higher than this value, ACORN will not be used. Selectivity is estimated as: `estimated number of points satisfying the filters / total number of points`.\n\n0.0 for never, 1.0 for always. Default is 0.4.',
  ),
}).describe('ACORN-related search parameters')

export type AcornSearchParams = typeof AcornSearchParamsSchema.infer

export const IdfScopeSchema = type("'global'").describe('Named IDF scope without a corpus filter.')

export type IdfScope = typeof IdfScopeSchema.infer

export const IdfCorpusParamsSchema = type({ corpus: FilterSchema }).describe(
  'IDF statistics computed over the points matching a corpus filter.',
)

export type IdfCorpusParams = typeof IdfCorpusParamsSchema.infer

export const IdfParamsSchema = type(IdfScopeSchema)
  .or(IdfCorpusParamsSchema)
  .describe(
    'Population over which IDF statistics are computed for scoring — the *IDF corpus*.\n\n- `"global"` — collection-wide statistics, same as omitting the parameter. - `{ "corpus": <filter> }` — document count and per-term document frequencies (and, for BM25 over a text index, the average document length) are computed over the points matching the corpus filter only. The corpus is independent of the retrieval filter and is usually broader than it.',
  )

export type IdfParams = typeof IdfParamsSchema.infer

export const SearchParamsSchema = type({
  'hnsw_ef?': type('number.integer >= 1 | null').describe(
    'Params relevant to HNSW index Size of the beam in a beam-search. Larger the value - more accurate the result, more time required for search.',
  ),
  'exact?': type('boolean').describe(
    'Search without approximation. If set to true, search may run long but with exact results. Cannot be used together with `max_sparse_dims`.',
  ),
  'quantization?': type(QuantizationSearchParamsSchema)
    .or('unknown | null')
    .describe('Quantization params'),
  'indexed_only?': type('boolean').describe(
    'If enabled, the engine will only perform search among indexed or small segments. Using this option prevents slow searches in case of delayed index, but does not guarantee that all uploaded vectors will be included in search results',
  ),
  'acorn?': type(AcornSearchParamsSchema).or('unknown | null').describe('ACORN search params'),
  'idf?': type(IdfParamsSchema)
    .or('unknown | null')
    .describe(
      'Which population IDF statistics are computed over. By default (or with explicit `"global"`) statistics are collection-wide. Only applicable to sparse vectors with the IDF modifier enabled, and to BM25 over a text index.',
    ),
  'max_sparse_dims?': type('number.integer >= 1 | null').describe(
    "Only applicable to sparse vectors. Keep only the provided number of dimensions from the query. Dimensions are selected by largest absolute weight. This parameter enables approximate sparse search (Qdrant's default is exact): use with caution. Cannot be used together with `exact`.",
  ),
}).describe('Additional parameters of the search')

export type SearchParams = typeof SearchParamsSchema.infer

export const LookupLocationSchema = type({
  collection: type('string').describe('Name of the collection used for lookup'),
  'vector?': type('string | null').describe(
    'Optional name of the vector field within the collection. If not provided, the default vector field will be used.',
  ),
  'shard_key?': type(ShardKeySelectorSchema)
    .or('unknown | null')
    .describe(
      'Specify in which shards to look for the points, if not specified - look in all shards',
    ),
}).describe(
  'Defines a location to use for looking up the vector. Specifies collection and vector field name.',
)

export type LookupLocation = typeof LookupLocationSchema.infer

export const PrefetchSchema = scope({
  QueryInterfaceSchema: QueryInterfaceSchema,
  FilterSchema: FilterSchema,
  SearchParamsSchema: SearchParamsSchema,
  LookupLocationSchema: LookupLocationSchema,
  PrefetchSchema: {
    'prefetch?': [
      'PrefetchSchema | PrefetchSchema[] | unknown | null',
      '@',
      'Sub-requests to perform first. If present, the query will be performed on the results of the prefetches.',
    ],
    'query?': [
      'QueryInterfaceSchema | unknown | null',
      '@',
      'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    ],
    'using?': [
      'string | null',
      '@',
      'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
    ],
    'filter?': [
      'FilterSchema | unknown | null',
      '@',
      'Filter conditions - return only those points that satisfy the specified conditions.',
    ],
    'params?': [
      'SearchParamsSchema | unknown | null',
      '@',
      'Search params for when there is no prefetch',
    ],
    'score_threshold?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    )
      .or('null')
      .describe('Return points with scores better than this threshold.'),
    'limit?': ['number.integer >= 1 | null', '@', 'Max number of points to return. Default is 10.'],
    'lookup_from?': [
      'LookupLocationSchema | unknown | null',
      '@',
      "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    ],
  },
}).export().PrefetchSchema

export type Prefetch = typeof PrefetchSchema.infer

export const QueryRequestSchema = type({
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
  'prefetch?': type(type(PrefetchSchema).or(type(PrefetchSchema).array()))
    .or('unknown | null')
    .describe(
      'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
    ),
  'query?': type(QueryInterfaceSchema)
    .or('unknown | null')
    .describe(
      'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    ),
  'using?': type('string | null').describe(
    'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
  ),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe(
      'Filter conditions - return only those points that satisfy the specified conditions.',
    ),
  'params?': type(SearchParamsSchema)
    .or('unknown | null')
    .describe('Search params for when there is no prefetch'),
  'score_threshold?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Return points with scores better than this threshold.'),
  'limit?': type('number.integer >= 1 | null').describe(
    'Max number of points to return. Default is 10.',
  ),
  'offset?': type('number.integer >= 0 | null').describe(
    'Offset of the result. Skip this many points. Default is 0',
  ),
  'with_vector?': type(WithVectorSchema)
    .or('unknown | null')
    .describe(
      'Options for specifying which vectors to include into the response. Default is false.',
    ),
  'with_payload?': type(WithPayloadInterfaceSchema)
    .or('unknown | null')
    .describe('Options for specifying which payload to include or not. Default is false.'),
  'lookup_from?': type(LookupLocationSchema)
    .or('unknown | null')
    .describe(
      "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    ),
})

export type QueryRequest = typeof QueryRequestSchema.infer

export const BatchErrorModeSchema = type("'fail_batch' | 'fail_query'").describe(
  'Defines how an error in one of the queries of a batch affects the whole batch\n\n* `fail_batch` - default, an error in any query fails the whole batch request * `fail_query` - an error caused by a query itself (e.g. a referenced point is not found) fails only that query. Its result is returned with empty `points` and the `error` field set, other queries are executed normally. Errors not related to a specific query (e.g. timeout, unavailable shards, strict mode) still fail the whole batch.',
)

export type BatchErrorMode = typeof BatchErrorModeSchema.infer

export const QueryRequestBatchSchema = type({
  searches: type(QueryRequestSchema).array(),
  'on_error?': type(BatchErrorModeSchema)
    .or('unknown | null')
    .describe('What to do if one of the queries in the batch fails. Default: `fail_batch`'),
})

export type QueryRequestBatch = typeof QueryRequestBatchSchema.infer

export const QueryBatchErrorCodeSchema = type(
  "'point_not_found' | 'not_found' | 'bad_request' | 'other'",
).describe(
  'Category of an error of a single query in a batch\n\n* `point_not_found` - a point referenced by the query (e.g. as a recommend example) does not exist * `not_found` - some other object referenced by the query does not exist * `bad_request` - the query is invalid * `other` - any other error',
)

export type QueryBatchErrorCode = typeof QueryBatchErrorCodeSchema.infer

export const QueryBatchErrorSchema = type({
  code: QueryBatchErrorCodeSchema,
  message: type('string').describe('Human-readable description of the error'),
  'point_id?': type(ExtendedPointIdSchema)
    .or('unknown | null')
    .describe('ID of the point which was not found, if `code` is `point_not_found`'),
}).describe('Error of a single query in a batch')

export type QueryBatchError = typeof QueryBatchErrorSchema.infer

export const QueryResponseSchema = type({
  points: type(ScoredPointSchema).array(),
  'error?': type(QueryBatchErrorSchema)
    .or('unknown | null')
    .describe(
      'Error of this query, if it failed. Only set in batch responses requested with `on_error: fail_query`.',
    ),
})

export type QueryResponse = typeof QueryResponseSchema.infer

export const WithLookupSchema = type({
  collection: type('string').describe('Name of the collection to use for points lookup'),
  'with_payload?': type(WithPayloadInterfaceSchema)
    .or('unknown | null')
    .describe('Options for specifying which payload to include (or not)'),
  'with_vectors?': type(WithVectorSchema)
    .or('unknown | null')
    .describe('Options for specifying which vectors to include (or not)'),
})

export type WithLookup = typeof WithLookupSchema.infer

export const WithLookupInterfaceSchema = type('string').or(WithLookupSchema)

export type WithLookupInterface = typeof WithLookupInterfaceSchema.infer

export const QueryGroupsRequestSchema = type({
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
  'prefetch?': type(type(PrefetchSchema).or(type(PrefetchSchema).array()))
    .or('unknown | null')
    .describe(
      'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
    ),
  'query?': type(QueryInterfaceSchema)
    .or('unknown | null')
    .describe(
      'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    ),
  'using?': type('string | null').describe(
    'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
  ),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe(
      'Filter conditions - return only those points that satisfy the specified conditions.',
    ),
  'params?': type(SearchParamsSchema)
    .or('unknown | null')
    .describe('Search params for when there is no prefetch'),
  'score_threshold?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Return points with scores better than this threshold.'),
  'with_vector?': type(WithVectorSchema)
    .or('unknown | null')
    .describe(
      'Options for specifying which vectors to include into the response. Default is false.',
    ),
  'with_payload?': type(WithPayloadInterfaceSchema)
    .or('unknown | null')
    .describe('Options for specifying which payload to include or not. Default is false.'),
  'lookup_from?': type(LookupLocationSchema)
    .or('unknown | null')
    .describe(
      "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    ),
  group_by: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
    ),
  'group_size?': type('number.integer >= 1 | null').describe(
    'Maximum amount of points to return per group. Default is 3.',
  ),
  'limit?': type('number.integer >= 1 | null').describe(
    'Maximum amount of groups to return. Default is 10.',
  ),
  'with_lookup?': type(WithLookupInterfaceSchema)
    .or('unknown | null')
    .describe('Look for points in another collection using the group ids'),
})

export type QueryGroupsRequest = typeof QueryGroupsRequestSchema.infer

export const SearchMatrixRequestSchema = type({
  'shard_key?': type(ShardKeySelectorSchema)
    .or('unknown | null')
    .describe(
      'Specify in which shards to look for the points, if not specified - look in all shards',
    ),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe('Look only for points which satisfies this conditions'),
  'sample?': type('number.integer >= 2 | null').describe(
    'How many points to select and search within. Default is 10.',
  ),
  'limit?': type('number.integer >= 1 | null').describe(
    'How many neighbours per sample to find. Default is 3.',
  ),
  'using?': type('string | null').describe(
    'Define which vector name to use for querying. If missing, the default vector is used.',
  ),
})

export type SearchMatrixRequest = typeof SearchMatrixRequestSchema.infer

export const SearchMatrixOffsetsResponseSchema = type({
  offsets_row: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .array()
    .describe('Row indices of the matrix'),
  offsets_col: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .array()
    .describe('Column indices of the matrix'),
  scores: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe('Scores associated with matrix coordinates'),
  ids: type(ExtendedPointIdSchema).array().describe('Ids of the points in order'),
})

export type SearchMatrixOffsetsResponse = typeof SearchMatrixOffsetsResponseSchema.infer

export const SearchMatrixPairSchema = type({
  a: ExtendedPointIdSchema,
  b: ExtendedPointIdSchema,
  score: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
}).describe('Pair of points (a, b) with score')

export type SearchMatrixPair = typeof SearchMatrixPairSchema.infer

export const SearchMatrixPairsResponseSchema = type({
  pairs: type(SearchMatrixPairSchema).array().describe('List of pairs of points with scores'),
})

export type SearchMatrixPairsResponse = typeof SearchMatrixPairsResponseSchema.infer

export const FacetRequestSchema = type({
  'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
  key: type('string').describe('Payload key to use for faceting.'),
  'limit?': type('number.integer >= 1 | null').describe(
    'Max number of hits to return. Default is 10.',
  ),
  'filter?': type(FilterSchema)
    .or('unknown | null')
    .describe('Filter conditions - only consider points that satisfy these conditions.'),
  'exact?': type('boolean | null').describe(
    'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
  ),
})

export type FacetRequest = typeof FacetRequestSchema.infer

export const FacetValueSchema = type(
  type('string').or(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ),
).or('boolean')

export type FacetValue = typeof FacetValueSchema.infer

export const FacetValueHitSchema = type({ value: FacetValueSchema, count: 'number.integer >= 0' })

export type FacetValueHit = typeof FacetValueHitSchema.infer

export const FacetResponseSchema = type({ hits: type(FacetValueHitSchema).array() })

export type FacetResponse = typeof FacetResponseSchema.infer

export const ModelUsageSchema = type({
  tokens: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
})

export type ModelUsage = typeof ModelUsageSchema.infer

export const InferenceUsageSchema = type({ models: type({ '[string]': ModelUsageSchema }) })

export type InferenceUsage = typeof InferenceUsageSchema.infer

export const UsageSchema = type({
  'hardware?': type(HardwareUsageSchema).or('unknown | null'),
  'inference?': type(InferenceUsageSchema).or('unknown | null'),
}).describe('Usage of the hardware resources, spent to process the request')

export type Usage = typeof UsageSchema.infer

export const ShardKeyDescriptionSchema = type({ key: ShardKeySchema })

export type ShardKeyDescription = typeof ShardKeyDescriptionSchema.infer

export const ShardKeysResponseSchema = type({
  'shard_keys?': type(type(ShardKeyDescriptionSchema).array())
    .or('null')
    .describe('The existing shard keys. Only available when sharding method is `custom`'),
})

export type ShardKeysResponse = typeof ShardKeysResponseSchema.infer

export const OptimizationsSummarySchema = type({
  queued_optimizations: type('number.integer >= 0').describe(
    'Number of pending optimizations in the queue. Each optimization will take one or more unoptimized segments and produce one optimized segment.',
  ),
  queued_segments: type('number.integer >= 0').describe(
    'Number of unoptimized segments in the queue.',
  ),
  queued_points: type('number.integer >= 0').describe(
    'Number of points in unoptimized segments in the queue.',
  ),
  idle_segments: type('number.integer >= 0').describe(
    "Number of segments that don't require optimization.",
  ),
})

export type OptimizationsSummary = typeof OptimizationsSummarySchema.infer

export const OptimizationSegmentInfoSchema = type({
  uuid: type('string.uuid').describe('Unique identifier of the segment.'),
  points_count: type('number.integer >= 0').describe(
    'Number of non-deleted points in the segment.',
  ),
})

export type OptimizationSegmentInfo = typeof OptimizationSegmentInfoSchema.infer

export const ProgressTreeSchema = scope({
  ProgressTreeSchema: {
    name: ['string', '@', 'Name of the operation.'],
    'started_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('When the operation started.'),
    'finished_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('When the operation finished.'),
    'duration_sec?': [
      'number | null',
      '@',
      'For finished operations, how long they took, in seconds.',
    ],
    'done?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    )
      .or('null')
      .describe('Number of completed units of work, if applicable.'),
    'total?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    )
      .or('null')
      .describe('Total number of units of work, if applicable and known.'),
    'children?': ['ProgressTreeSchema[]', '@', 'Child operations.'],
  },
}).export().ProgressTreeSchema

export type ProgressTree = typeof ProgressTreeSchema.infer

export const OptimizationSchema = type({
  uuid: type('string.uuid').describe(
    'Unique identifier of the optimization process.\n\nAfter the optimization is complete, a new segment will be created with this UUID.',
  ),
  optimizer: type('string').describe('Name of the optimizer that performed this optimization.'),
  status: TrackerStatusSchema,
  segments: type(OptimizationSegmentInfoSchema)
    .array()
    .describe(
      'Segments being optimized.\n\nAfter the optimization is complete, these segments will be replaced by the new optimized segment.',
    ),
  progress: ProgressTreeSchema,
})

export type Optimization = typeof OptimizationSchema.infer

export const PendingOptimizationSchema = type({
  optimizer: type('string').describe('Name of the optimizer that scheduled this optimization.'),
  segments: type(OptimizationSegmentInfoSchema)
    .array()
    .describe('Segments that will be optimized.'),
})

export type PendingOptimization = typeof PendingOptimizationSchema.infer

export const OptimizationsResponseSchema = type({
  summary: OptimizationsSummarySchema,
  running: type(OptimizationSchema).array().describe('Currently running optimizations.'),
  'queued?': type(type(PendingOptimizationSchema).array())
    .or('null')
    .describe('An estimated queue of pending optimizations. Requires `?with=queued`.'),
  'completed?': type(type(OptimizationSchema).array())
    .or('null')
    .describe(
      'Completed optimizations. Requires `?with=completed`. Limited by `?completed_limit=N`.',
    ),
  'idle_segments?': type(type(OptimizationSegmentInfoSchema).array())
    .or('null')
    .describe("Segments that don't require optimization. Requires `?with=idle_segments`."),
}).describe('Optimizations progress for the collection')

export type OptimizationsResponse = typeof OptimizationsResponseSchema.infer

export const DistributedReplicaTelemetrySchema = type({
  peer_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Peer ID hosting this replica'),
  state: ReplicaStateSchema,
  'status?': type(ShardStatusSchema).or('unknown | null').describe('Shard status'),
  'total_optimized_points?': type('number.integer >= 0 | null').describe('Total optimized points'),
  'vectors_size_bytes?': type('number.integer >= 0 | null').describe(
    'Estimated vectors size in bytes',
  ),
  'payloads_size_bytes?': type('number.integer >= 0 | null').describe(
    'Estimated payloads size in bytes',
  ),
  'num_points?': type('number.integer >= 0 | null').describe('Approximate number of points'),
  'num_vectors?': type('number.integer >= 0 | null').describe('Approximate number of vectors'),
  'num_vectors_by_name?': type(type({ '[string]': 'number.integer >= 0' }))
    .or('null')
    .describe('Approximate number of vectors by name'),
  'shard_cleaning_status?': type(ShardCleanStatusTelemetrySchema)
    .or('unknown | null')
    .describe(
      'Shard cleaning task status. After a resharding, a cleanup task is performed to remove outdated points from this shard.',
    ),
  'partial_snapshot?': type(PartialSnapshotTelemetrySchema)
    .or('unknown | null')
    .describe('Partial snapshot telemetry'),
})

export type DistributedReplicaTelemetry = typeof DistributedReplicaTelemetrySchema.infer

export const DistributedShardTelemetrySchema = type({
  id: type('number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0').describe(
    'Shard ID',
  ),
  'key?': type(ShardKeySchema).or('unknown | null').describe('Optional shard key'),
  replicas: type(DistributedReplicaTelemetrySchema).array().describe('Replica information'),
})

export type DistributedShardTelemetry = typeof DistributedShardTelemetrySchema.infer

export const DistributedCollectionTelemetrySchema = type({
  id: type('string').describe('Collection name'),
  'shards?': type(type(DistributedShardTelemetrySchema).array())
    .or('null')
    .describe('Shards topology'),
  'reshardings?': type(type(ReshardingInfoSchema).array())
    .or('null')
    .describe('Ongoing resharding operations'),
  'shard_transfers?': type(type(ShardTransferInfoSchema).array())
    .or('null')
    .describe('Ongoing shard transfers'),
})

export type DistributedCollectionTelemetry = typeof DistributedCollectionTelemetrySchema.infer

export const DistributedPeerDetailsSchema = type({
  version: type('string').describe('Qdrant version'),
  'role?': type(StateRoleSchema).or('unknown | null').describe('Consensus role for the peer'),
  is_voter: type('boolean').describe('Whether it can participate in leader elections'),
  term: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Election term'),
  commit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Latest accepted commit'),
  num_pending_operations: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of operations pending for being applied'),
  consensus_thread_status: ConsensusThreadStatusSchema,
})

export type DistributedPeerDetails = typeof DistributedPeerDetailsSchema.infer

export const DistributedPeerInfoSchema = type({
  uri: type('string').describe('URI of the peer'),
  responsive: type('boolean').describe('Whether this peer responded for this request'),
  'details?': type(DistributedPeerDetailsSchema)
    .or('unknown | null')
    .describe('If responsive, these details should be available'),
})

export type DistributedPeerInfo = typeof DistributedPeerInfoSchema.infer

export const DistributedClusterTelemetrySchema = type({
  enabled: 'boolean',
  'number_of_peers?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
  peers: type({ '[string]': DistributedPeerInfoSchema }),
})

export type DistributedClusterTelemetry = typeof DistributedClusterTelemetrySchema.infer

export const DistributedTelemetryDataSchema = type({
  collections: type({ '[string]': DistributedCollectionTelemetrySchema }),
  'cluster?': type(DistributedClusterTelemetrySchema).or('unknown | null'),
})

export type DistributedTelemetryData = typeof DistributedTelemetryDataSchema.infer

export const DenseVectorConfigSchema = type({
  size: type('number.integer >= 1 & number.integer <= 65536').describe(
    'Dimensionality of the vectors',
  ),
  distance: DistanceSchema,
  'multivector_config?': type(MultiVectorConfigSchema)
    .or('unknown | null')
    .describe('Configuration for multi-vector points (e.g., ColBERT)'),
  'datatype?': type(VectorStorageDatatypeSchema)
    .or('unknown | null')
    .describe('Element storage type (Float32, Float16, Uint8, Turbo4, Turbo8, Turbo16)'),
}).describe(
  'Configuration for creating a new dense named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation. Storage type, index type, and quantization are inferred.',
)

export type DenseVectorConfig = typeof DenseVectorConfigSchema.infer

export const DenseVectorNameConfigSchema = type({ dense: DenseVectorConfigSchema }).describe(
  'Wrapper for dense vector creation config.',
)

export type DenseVectorNameConfig = typeof DenseVectorNameConfigSchema.infer

export const SparseVectorConfigSchema = type({
  'modifier?': type(ModifierSchema)
    .or('unknown | null')
    .describe('Value modifier for sparse vectors (e.g., IDF)'),
  'datatype?': type(VectorStorageDatatypeSchema)
    .or('unknown | null')
    .describe('Datatype used to store weights in the index'),
}).describe(
  'Configuration for creating a new sparse named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation.',
)

export type SparseVectorConfig = typeof SparseVectorConfigSchema.infer

export const SparseVectorNameConfigSchema = type({ sparse: SparseVectorConfigSchema }).describe(
  'Wrapper for sparse vector creation config.',
)

export type SparseVectorNameConfig = typeof SparseVectorNameConfigSchema.infer

export const VectorNameConfigSchema = type(DenseVectorNameConfigSchema)
  .or(SparseVectorNameConfigSchema)
  .describe(
    'Configuration for creating a new named vector.\n\nContains only the immutable properties that define a vector space. Storage type, index, and quantization are determined automatically based on the segment type and can be configured separately later.\n\nExample JSON for a dense vector: ```json { "dense": { "size": 768, "distance": "Cosine" } } ```\n\nExample JSON for a sparse vector: ```json { "sparse": { "modifier": "Idf" } } ```',
  )

export type VectorNameConfig = typeof VectorNameConfigSchema.infer

export const QuotaUsageSchema = type({
  'resident_memory_percent?': type('number.integer >= 0 | null').describe(
    "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
  ),
  'disk_usage_percent?': type('number.integer >= 0 | null').describe(
    "Used space of this node's storage filesystem, as a percentage of its capacity.",
  ),
}).describe(
  'Utilization of the quota-managed resources **on this node alone** — memory and disk are node-local, so a peer under its limit says nothing about the rest of the cluster.\n\nA field is `null` when the platform does not expose the underlying stat.',
)

export type QuotaUsage = typeof QuotaUsageSchema.infer

export const PeerQuotaUsageSchema = type({
  exceeded: type('boolean').describe(
    'Whether this peer is at or over one of the enforced limits, and so is currently refusing updates. Always false while the quota is disabled.',
  ),
  'resident_memory_percent?': type('number.integer >= 0 | null').describe(
    "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
  ),
  'disk_usage_percent?': type('number.integer >= 0 | null').describe(
    "Used space of this node's storage filesystem, as a percentage of its capacity.",
  ),
}).describe('What one peer reports about the quota it is enforcing.')

export type PeerQuotaUsage = typeof PeerQuotaUsageSchema.infer

export const QuotaStatusSchema = type({
  config: QuotaConfigSchema,
  usage: QuotaUsageSchema,
  'peers?': type(type({ '[string]': PeerQuotaUsageSchema }))
    .or('null')
    .describe(
      'Utilization reported by each peer, keyed by peer ID, including the one that served the request.\n\nOnly peers that answered are listed: a peer missing from the map could not be reached, which is itself worth seeing. Absent entirely outside distributed mode, where there are no peers to ask.',
    ),
}).describe(
  'Quota configuration in effect, and how close each peer is to it.\n\nThe configuration is cluster-wide; the utilization is not. `usage` is the node that served the request, and `peers` is what every peer that answered reports about itself — memory and disk are node-local, so one peer being under its limit says nothing about the others.',
)

export type QuotaStatus = typeof QuotaStatusSchema.infer

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api-key',
  description: 'Authorization key, either read-write or read-only',
}
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getCollectionsCollectionNameShardsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': ShardKeysResponseSchema,
    })['~standard'],
  },
})

export const putCollectionsCollectionNameShardsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': CreateShardingKeySchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const postCollectionsCollectionNameShardsDeleteHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': DropShardingKeySchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const getCollectionsHandler = defineHandler({
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': CollectionsResponseSchema,
    })['~standard'],
  },
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': CollectionInfoSchema,
    })['~standard'],
  },
})

export const putCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': CreateCollectionSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const patchCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': UpdateCollectionSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const postCollectionsAliasesHandler = defineHandler({
  query: {
    '~standard': type({
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': ChangeAliasesOperationSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const putCollectionsCollectionNameIndexHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': CreateFieldIndexSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const getCollectionsCollectionNameExistsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': CollectionExistenceSchema,
    })['~standard'],
  },
})

export const deleteCollectionsCollectionNameIndexFieldNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string', field_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const putCollectionsCollectionNameVectorsVectorNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string', vector_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': VectorNameConfigSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const deleteCollectionsCollectionNameVectorsVectorNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string', vector_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const getCollectionsCollectionNameClusterHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': CollectionClusterInfoSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNameClusterHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': ClusterOperationsSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const getCollectionsCollectionNameOptimizationsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'with?': 'string',
      'completed_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': OptimizationsResponseSchema,
    })['~standard'],
  },
})

export const getCollectionsCollectionNameAliasesHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': CollectionsAliasesResponseSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNameSnapshotsUploadHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'priority?': SnapshotPrioritySchema,
      'checksum?': 'string',
    })['~standard'],
  },
  form: { '~standard': type({ 'snapshot?': 'File' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})

export const putCollectionsCollectionNameSnapshotsRecoverHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': SnapshotRecoverSchema['~standard'] },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})

export const getCollectionsCollectionNameSnapshotsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': type(SnapshotDescriptionSchema).array(),
    })['~standard'],
  },
})

export const postCollectionsCollectionNameSnapshotsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})

export const getCollectionsCollectionNameSnapshotsSnapshotNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string', snapshot_name: 'string' })['~standard'] },
})

export const deleteCollectionsCollectionNameSnapshotsSnapshotNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string', snapshot_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})

export const getCollectionsCollectionNameShardsShardIdSnapshotHandler = defineHandler({
  param: {
    '~standard': type({
      collection_name: 'string',
      shard_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postCollectionsCollectionNameShardsShardIdSnapshotsUploadHandler = defineHandler({
  param: {
    '~standard': type({
      collection_name: 'string',
      shard_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'priority?': SnapshotPrioritySchema,
      'checksum?': 'string',
    })['~standard'],
  },
  form: { '~standard': type({ 'snapshot?': 'File' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})

export const putCollectionsCollectionNameShardsShardIdSnapshotsRecoverHandler = defineHandler({
  param: {
    '~standard': type({
      collection_name: 'string',
      shard_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ShardSnapshotRecoverSchema['~standard'] },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})

export const getCollectionsCollectionNameShardsShardIdSnapshotsHandler = defineHandler({
  param: {
    '~standard': type({
      collection_name: 'string',
      shard_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': type(SnapshotDescriptionSchema).array(),
    })['~standard'],
  },
})

export const postCollectionsCollectionNameShardsShardIdSnapshotsHandler = defineHandler({
  param: {
    '~standard': type({
      collection_name: 'string',
      shard_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})

export const getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler = defineHandler({
  param: {
    '~standard': type({
      collection_name: 'string',
      shard_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      snapshot_name: 'string',
    })['~standard'],
  },
})

export const deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        collection_name: 'string',
        shard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        snapshot_name: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type(
        type({
          'time?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Time spent to process this request'),
          'status?': 'string',
          'result?': 'boolean',
        }),
      ).or(
        type({
          'time?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Time spent to process this request'),
          'status?': 'string',
        }),
      )['~standard'],
    },
  })

export const getCollectionsCollectionNamePointsIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_name: 'string',
      id: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            type('string.uuid'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Type, used for specifying point ID in user interface'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': RecordSchema,
    })['~standard'],
  },
})

export const putCollectionsCollectionNamePointsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': PointInsertOperationsSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': PointRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': type(RecordSchema).array(),
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsDeleteHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': PointsSelectorSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const putCollectionsCollectionNamePointsVectorsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': UpdateVectorsSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsVectorsDeleteHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': DeleteVectorsSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const putCollectionsCollectionNamePointsPayloadHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': SetPayloadSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsPayloadHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': SetPayloadSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsPayloadDeleteHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': DeletePayloadSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsPayloadClearHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': PointsSelectorSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': UpdateResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsBatchHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ordering?': WriteOrderingSchema,
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': UpdateOperationsSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': type(UpdateResultSchema).array(),
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsScrollHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': ScrollRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': ScrollResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsCountHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': CountRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': CountResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNameFacetHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': FacetRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': FacetResponseSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsQueryHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': QueryRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': QueryResponseSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsQueryBatchHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': QueryRequestBatchSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': type(QueryResponseSchema).array(),
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsQueryGroupsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': QueryGroupsRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': GroupsResultSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsSearchMatrixPairsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': SearchMatrixRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': SearchMatrixPairsResponseSchema,
    })['~standard'],
  },
})

export const postCollectionsCollectionNamePointsSearchMatrixOffsetsHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'consistency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            ReadConsistencyTypeSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
        ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  json: { '~standard': SearchMatrixRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': SearchMatrixOffsetsResponseSchema,
    })['~standard'],
  },
})

export const getHandler = defineHandler({
  response: { '~standard': VersionInfoSchema['~standard'] },
})

export const getTelemetryHandler = defineHandler({
  query: {
    '~standard': type({
      'anonymize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'details_level?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'per_collection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': TelemetryDataSchema,
    })['~standard'],
  },
})

export const getMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      'anonymize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_collection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
})

export const getHealthzHandler = defineHandler({})

export const getLivezHandler = defineHandler({})

export const getReadyzHandler = defineHandler({})

export const getIssuesHandler = defineHandler({ response: { '~standard': type({})['~standard'] } })

export const deleteIssuesHandler = defineHandler({
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const getClusterHandler = defineHandler({
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': ClusterStatusSchema,
    })['~standard'],
  },
})

export const getClusterTelemetryHandler = defineHandler({
  query: {
    '~standard': type({
      'details_level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': DistributedTelemetryDataSchema,
    })['~standard'],
  },
})

export const postClusterRecoverHandler = defineHandler({
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const deleteClusterPeerPeerIdHandler = defineHandler({
  param: {
    '~standard': type({
      peer_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const getQuotasHandler = defineHandler({
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': QuotaStatusSchema,
    })['~standard'],
  },
})

export const putQuotasHandler = defineHandler({
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': QuotaConfigSchema['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    })['~standard'],
  },
})

export const getAliasesHandler = defineHandler({
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': CollectionsAliasesResponseSchema,
    })['~standard'],
  },
})

export const getSnapshotsHandler = defineHandler({
  response: {
    '~standard': type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': type(SnapshotDescriptionSchema).array(),
    })['~standard'],
  },
})

export const postSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})

export const getSnapshotsSnapshotNameHandler = defineHandler({
  param: { '~standard': type({ snapshot_name: 'string' })['~standard'] },
})

export const deleteSnapshotsSnapshotNameHandler = defineHandler({
  param: { '~standard': type({ snapshot_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    ).or(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
      }),
    )['~standard'],
  },
})
