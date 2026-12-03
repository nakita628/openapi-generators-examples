import * as v from 'valibot'

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      time: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Time spent to process this request'),
      ),
      status: v.partial(
        v.object({
          error: v.pipe(v.string(), v.description('Description of the occurred error.')),
        }),
      ),
      result: v.nullable(v.object({})),
    }),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const CollectionDescriptionSchema = v.pipe(
  v.object({ name: v.string() }),
  v.metadata({ ref: 'CollectionDescription' }),
)

export type CollectionDescription = v.InferOutput<typeof CollectionDescriptionSchema>

export const CollectionsResponseSchema = v.pipe(
  v.pipe(
    v.object({ collections: v.array(CollectionDescriptionSchema) }),
    v.metadata({
      examples: [
        {
          collections: [
            { name: 'arxiv-title' },
            { name: 'arxiv-abstract' },
            { name: 'medium-title' },
            { name: 'medium-text' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CollectionsResponse' }),
)

export type CollectionsResponse = v.InferOutput<typeof CollectionsResponseSchema>

export const CollectionStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['green', 'yellow', 'grey', 'red']),
    v.description(
      "Current state of the collection. `Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
    ),
  ),
  v.metadata({ ref: 'CollectionStatus' }),
)

export type CollectionStatus = v.InferOutput<typeof CollectionStatusSchema>

export const OptimizersStatusSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('ok'), v.description('Optimizers are reporting as expected')),
      v.pipe(
        v.strictObject({ error: v.string() }),
        v.description('Something wrong happened with optimizers'),
      ),
    ]),
    v.description('Current state of the collection'),
  ),
  v.metadata({ ref: 'OptimizersStatus' }),
)

export type OptimizersStatus = v.InferOutput<typeof OptimizersStatusSchema>

export const CollectionWarningSchema = v.pipe(
  v.object({ message: v.pipe(v.string(), v.description('Warning message')) }),
  v.metadata({ ref: 'CollectionWarning' }),
)

export type CollectionWarning = v.InferOutput<typeof CollectionWarningSchema>

export const DistanceSchema = v.pipe(
  v.pipe(
    v.picklist(['Cosine', 'Euclid', 'Dot', 'Manhattan']),
    v.description(
      'Type of internal tags, build from payload Distance function types used to compare vectors',
    ),
  ),
  v.metadata({ ref: 'Distance' }),
)

export type Distance = v.InferOutput<typeof DistanceSchema>

export const MemorySchema = v.pipe(
  v.pipe(
    v.picklist(['cold', 'cached', 'pinned']),
    v.description(
      "Memory placement of a component's data.\n\nData is always persisted on disk regardless of this setting; it only controls how the data is held in RAM.\n\nOptions:\n\n* `Cold` - Data is not pre-loaded from disk to RAM. Preferred for rarely queried components or components larger than RAM size. First request might be slow, but data is cached with usage.\n\n* `Cached` - Data is pre-loaded into disk-cache RAM on start. First request is fast, but data may be evicted if there is not enough memory and some other component's data is used more frequently.\n\n* `Pinned` - Data is loaded in RAM and never evicted. First request is fast, but the component must fit in RAM at all times. Recommended for frequently queried small components like quantized vectors or primary indexes.",
    ),
  ),
  v.metadata({ ref: 'Memory' }),
)

export type Memory = v.InferOutput<typeof MemorySchema>

export const IndexingAlgorithmSchema = v.pipe(
  v.pipe(
    v.picklist(['auto', 'hnsw']),
    v.description(
      'Algorithm that builds the HNSW graph. Searches work the same way on graphs built by any of them.\n\n* `auto` - Pick per segment: PiPNN for the main graph of large segments with vectors it supports, HNSW otherwise. Default.\n\n* `hnsw` - Insert the points one by one into the graph. `ef_construct` controls the quality.',
    ),
  ),
  v.metadata({ ref: 'IndexingAlgorithm' }),
)

export type IndexingAlgorithm = v.InferOutput<typeof IndexingAlgorithmSchema>

export const IndexingEffortSchema = v.pipe(
  v.pipe(
    v.picklist(['low', 'medium', 'high', 'xhigh']),
    v.description(
      'How much work the graph build may spend on quality. Higher efforts take longer to build and give more accurate searches.\n\nSets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. An `ef_construct` set explicitly takes precedence.',
    ),
  ),
  v.metadata({ ref: 'IndexingEffort' }),
)

export type IndexingEffort = v.InferOutput<typeof IndexingEffortSchema>

export const HnswConfigDiffSchema = v.pipe(
  v.partial(
    v.object({
      m: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
        ),
      ),
      ef_construct: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(4))),
        v.description(
          'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build the index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
        ),
      ),
      full_scan_threshold: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(10))),
        v.description(
          'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
        ),
      ),
      max_indexing_threads: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of building broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
        ),
      ),
      on_disk: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, the index will be stored in RAM. Default: false',
        ),
        v.metadata({ deprecated: true }),
      ),
      memory: v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
        ),
      ),
      payload_m: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
        ),
      ),
      inline_storage: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
        ),
      ),
      indexing_algorithm: v.pipe(
        v.union([IndexingAlgorithmSchema, v.nullable(v.any())]),
        v.description('Algorithm that builds the graph. Default: `auto`.'),
      ),
      indexing_effort: v.pipe(
        v.union([IndexingEffortSchema, v.nullable(v.any())]),
        v.description(
          'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'HnswConfigDiff' }),
)

export type HnswConfigDiff = v.InferOutput<typeof HnswConfigDiffSchema>

export const ScalarTypeSchema = v.pipe(v.literal('int8'), v.metadata({ ref: 'ScalarType' }))

export type ScalarType = v.InferOutput<typeof ScalarTypeSchema>

export const ScalarQuantizationConfigSchema = v.pipe(
  v.object({
    type: ScalarTypeSchema,
    quantile: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0.5),
            v.maxValue(1),
          ),
        ),
        v.description(
          'Quantile for quantization. Expected value range in [0.5, 1.0]. If not set - use the whole range of values',
        ),
      ),
    ),
    always_ram: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true - quantized vectors always will be stored in RAM, ignoring the config of main storage',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ScalarQuantizationConfig' }),
)

export type ScalarQuantizationConfig = v.InferOutput<typeof ScalarQuantizationConfigSchema>

export const ScalarQuantizationSchema = v.pipe(
  v.object({ scalar: ScalarQuantizationConfigSchema }),
  v.metadata({ ref: 'ScalarQuantization' }),
)

export type ScalarQuantization = v.InferOutput<typeof ScalarQuantizationSchema>

export const CompressionRatioSchema = v.pipe(
  v.picklist(['x4', 'x8', 'x16', 'x32', 'x64']),
  v.metadata({ ref: 'CompressionRatio' }),
)

export type CompressionRatio = v.InferOutput<typeof CompressionRatioSchema>

export const ProductQuantizationConfigSchema = v.pipe(
  v.object({
    compression: CompressionRatioSchema,
    always_ram: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Deprecated: use `memory` instead.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ProductQuantizationConfig' }),
)

export type ProductQuantizationConfig = v.InferOutput<typeof ProductQuantizationConfigSchema>

export const ProductQuantizationSchema = v.pipe(
  v.object({ product: ProductQuantizationConfigSchema }),
  v.metadata({ ref: 'ProductQuantization' }),
)

export type ProductQuantization = v.InferOutput<typeof ProductQuantizationSchema>

export const BinaryQuantizationEncodingSchema = v.pipe(
  v.picklist(['one_bit', 'two_bits', 'one_and_half_bits']),
  v.metadata({ ref: 'BinaryQuantizationEncoding' }),
)

export type BinaryQuantizationEncoding = v.InferOutput<typeof BinaryQuantizationEncodingSchema>

export const BinaryQuantizationQueryEncodingSchema = v.pipe(
  v.picklist(['default', 'binary', 'scalar4bits', 'scalar8bits']),
  v.metadata({ ref: 'BinaryQuantizationQueryEncoding' }),
)

export type BinaryQuantizationQueryEncoding = v.InferOutput<
  typeof BinaryQuantizationQueryEncodingSchema
>

export const BinaryQuantizationConfigSchema = v.pipe(
  v.partial(
    v.object({
      always_ram: v.pipe(
        v.nullable(v.boolean()),
        v.description('Deprecated: use `memory` instead.'),
        v.metadata({ deprecated: true }),
      ),
      memory: v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
        ),
      ),
      encoding: v.union([BinaryQuantizationEncodingSchema, v.nullable(v.any())]),
      query_encoding: v.pipe(
        v.union([BinaryQuantizationQueryEncodingSchema, v.nullable(v.any())]),
        v.description(
          'Asymmetric quantization configuration allows a query to have different quantization than stored vectors. It can increase the accuracy of search at the cost of performance.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BinaryQuantizationConfig' }),
)

export type BinaryQuantizationConfig = v.InferOutput<typeof BinaryQuantizationConfigSchema>

export const BinaryQuantizationSchema = v.pipe(
  v.object({ binary: BinaryQuantizationConfigSchema }),
  v.metadata({ ref: 'BinaryQuantization' }),
)

export type BinaryQuantization = v.InferOutput<typeof BinaryQuantizationSchema>

export const TurboQuantBitSizeSchema = v.pipe(
  v.picklist(['bits1', 'bits1_5', 'bits2', 'bits4', 'bits8']),
  v.metadata({ ref: 'TurboQuantBitSize' }),
)

export type TurboQuantBitSize = v.InferOutput<typeof TurboQuantBitSizeSchema>

export const TurboQuantQuantizationConfigSchema = v.pipe(
  v.partial(
    v.object({
      always_ram: v.pipe(
        v.nullable(v.boolean()),
        v.description('Deprecated: use `memory` instead.'),
        v.metadata({ deprecated: true }),
      ),
      memory: v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
        ),
      ),
      bits: v.union([TurboQuantBitSizeSchema, v.nullable(v.any())]),
    }),
  ),
  v.metadata({ ref: 'TurboQuantQuantizationConfig' }),
)

export type TurboQuantQuantizationConfig = v.InferOutput<typeof TurboQuantQuantizationConfigSchema>

export const TurboQuantizationSchema = v.pipe(
  v.object({ turbo: TurboQuantQuantizationConfigSchema }),
  v.metadata({ ref: 'TurboQuantization' }),
)

export type TurboQuantization = v.InferOutput<typeof TurboQuantizationSchema>

export const QuantizationConfigSchema = v.pipe(
  v.union([
    ScalarQuantizationSchema,
    ProductQuantizationSchema,
    BinaryQuantizationSchema,
    TurboQuantizationSchema,
  ]),
  v.metadata({ ref: 'QuantizationConfig' }),
)

export type QuantizationConfig = v.InferOutput<typeof QuantizationConfigSchema>

export const DatatypeSchema = v.pipe(
  v.picklist(['float32', 'uint8', 'float16', 'turbo4', 'turbo8', 'turbo16']),
  v.metadata({ ref: 'Datatype' }),
)

export type Datatype = v.InferOutput<typeof DatatypeSchema>

export const MultiVectorComparatorSchema = v.pipe(
  v.literal('max_sim'),
  v.metadata({ ref: 'MultiVectorComparator' }),
)

export type MultiVectorComparator = v.InferOutput<typeof MultiVectorComparatorSchema>

export const MultiVectorConfigSchema = v.pipe(
  v.object({ comparator: MultiVectorComparatorSchema }),
  v.metadata({ ref: 'MultiVectorConfig' }),
)

export type MultiVectorConfig = v.InferOutput<typeof MultiVectorConfigSchema>

export const VectorParamsSchema = v.pipe(
  v.pipe(
    v.object({
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(1n),
          v.maxValue(65536n),
        ),
        v.description('Size of a vectors used'),
      ),
      distance: DistanceSchema,
      hnsw_config: v.optional(
        v.pipe(
          v.union([HnswConfigDiffSchema, v.nullable(v.any())]),
          v.description(
            'Custom params for HNSW index. If none - values from collection configuration are used.',
          ),
        ),
      ),
      quantization_config: v.optional(
        v.pipe(
          v.union([QuantizationConfigSchema, v.nullable(v.any())]),
          v.description(
            'Custom params for quantization. If none - values from collection configuration are used.',
          ),
        ),
      ),
      on_disk: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency Default: false',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      memory: v.optional(
        v.pipe(
          v.union([MemorySchema, v.nullable(v.any())]),
          v.description(
            'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage. Default: `cached` (`cold` if `on_disk` is set to true).',
          ),
        ),
      ),
      datatype: v.optional(
        v.pipe(
          v.union([DatatypeSchema, v.nullable(v.any())]),
          v.description(
            'Defines which datatype should be used to represent vectors in the storage. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are stored as unsigned 8-bit integers, 1 byte. It expects vector elements to be in range `[0, 255]`. - For `turbo4` datatype - vectors are quantized to 4 bits per element using the TurboQuant algorithm. - For `turbo8` datatype - vectors are quantized to 8 bits per element using the TurboQuant algorithm. - For `turbo16` datatype - vectors are quantized to 16 bits per element using the TurboQuant algorithm.',
          ),
        ),
      ),
      multivector_config: v.optional(v.union([MultiVectorConfigSchema, v.nullable(v.any())])),
    }),
    v.description('Params of single vector data storage'),
  ),
  v.metadata({ ref: 'VectorParams' }),
)

export type VectorParams = v.InferOutput<typeof VectorParamsSchema>

export const VectorsConfigSchema = v.pipe(
  v.pipe(
    v.union([VectorParamsSchema, v.record(v.string(), VectorParamsSchema)]),
    v.description(
      'Vector params separator for single and multiple vector modes Single mode:\n\n{ "size": 128, "distance": "Cosine" }\n\nor multiple mode:\n\n{ "default": { "size": 128, "distance": "Cosine" } }',
    ),
  ),
  v.metadata({ ref: 'VectorsConfig' }),
)

export type VectorsConfig = v.InferOutput<typeof VectorsConfigSchema>

export const ShardingMethodSchema = v.pipe(
  v.picklist(['auto', 'custom']),
  v.metadata({ ref: 'ShardingMethod' }),
)

export type ShardingMethod = v.InferOutput<typeof ShardingMethodSchema>

export const PayloadStorageParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        memory: v.pipe(
          v.union([MemorySchema, v.nullable(v.any())]),
          v.description(
            'Memory placement of the payload storage. Overrides the deprecated `on_disk_payload` flag if both are set. `pinned` is not supported for payload storage. Default: `cold` (`cached` if `on_disk_payload` is set to false).',
          ),
        ),
      }),
    ),
    v.description('Params of the payload storage'),
  ),
  v.metadata({ ref: 'PayloadStorageParams' }),
)

export type PayloadStorageParams = v.InferOutput<typeof PayloadStorageParamsSchema>

export const IdTrackerParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        memory: v.pipe(
          v.union([MemorySchema, v.nullable(v.any())]),
          v.description(
            'Memory placement of the point id mapping in indexed segments: `cold` keeps it on disk and reads it on demand, `cached` keeps it on disk but primes the page cache with it on load, `pinned` keeps it in RAM. Default: `pinned`.',
          ),
        ),
      }),
    ),
    v.description('Params of the point id tracker'),
  ),
  v.metadata({ ref: 'IdTrackerParams' }),
)

export type IdTrackerParams = v.InferOutput<typeof IdTrackerParamsSchema>

export const SparseIndexParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        full_scan_threshold: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
          ),
        ),
        on_disk: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Deprecated: use `memory` instead. Store index on disk. If set to false, the index will be stored in RAM. Default: false',
          ),
          v.metadata({ deprecated: true }),
        ),
        memory: v.pipe(
          v.union([MemorySchema, v.nullable(v.any())]),
          v.description(
            'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
          ),
        ),
        datatype: v.pipe(
          v.union([DatatypeSchema, v.nullable(v.any())]),
          v.description(
            'Defines which datatype should be used for the index. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are quantized to unsigned 8-bit integers, 1 byte. Quantization to fit byte range `[0, 255]` happens during indexing automatically, so the actual vector data does not need to conform to this range.',
          ),
        ),
      }),
    ),
    v.description('Configuration for sparse inverted index.'),
  ),
  v.metadata({ ref: 'SparseIndexParams' }),
)

export type SparseIndexParams = v.InferOutput<typeof SparseIndexParamsSchema>

export const ModifierSchema = v.pipe(
  v.pipe(
    v.picklist(['none', 'idf']),
    v.description(
      'If used, include weight modification, which will be applied to sparse vectors at query time: None - no modification (default) Idf - inverse document frequency, based on statistics of the collection',
    ),
  ),
  v.metadata({ ref: 'Modifier' }),
)

export type Modifier = v.InferOutput<typeof ModifierSchema>

export const SparseVectorParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.union([SparseIndexParamsSchema, v.nullable(v.any())]),
          v.description(
            'Custom params for index. If none - values from collection configuration are used.',
          ),
        ),
        modifier: v.pipe(
          v.union([ModifierSchema, v.nullable(v.any())]),
          v.description(
            'Configures addition value modifications for sparse vectors. Default: none',
          ),
        ),
      }),
    ),
    v.description('Params of single sparse vector data storage'),
  ),
  v.metadata({ ref: 'SparseVectorParams' }),
)

export type SparseVectorParams = v.InferOutput<typeof SparseVectorParamsSchema>

export const CollectionParamsSchema = v.pipe(
  v.object({
    vectors: v.optional(VectorsConfigSchema),
    shard_number: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
        1,
      ),
      v.description('Number of shards the collection has'),
    ),
    sharding_method: v.optional(
      v.pipe(
        v.union([ShardingMethodSchema, v.nullable(v.any())]),
        v.description(
          'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
        ),
      ),
    ),
    replication_factor: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
        1,
      ),
      v.description('Number of replicas for each shard'),
    ),
    write_consistency_factor: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
        1,
      ),
      v.description(
        'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
      ),
    ),
    read_fan_out_factor: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
        ),
        v.description(
          'Defines how many additional replicas should be processing read request at the same time. Default value is Auto, which means that fan-out will be determined automatically based on the busyness of the local replica. Having more than 0 might be useful to smooth latency spikes of individual nodes.',
        ),
      ),
    ),
    read_fan_out_delay_ms: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
        v.description(
          'Define number of milliseconds to wait before attempting to read from another replica. This setting can help to reduce latency spikes in case of occasional slow replicas. Default is 0, which means delayed fan out request is disabled.',
        ),
      ),
    ),
    on_disk_payload: v.pipe(
      v.optional(v.nullable(v.boolean()), true),
      v.description(
        "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
      ),
      v.metadata({ deprecated: true }),
    ),
    payload: v.optional(
      v.pipe(
        v.union([PayloadStorageParamsSchema, v.nullable(v.any())]),
        v.description('Configuration of the payload storage'),
      ),
    ),
    id_tracker: v.optional(
      v.pipe(
        v.union([IdTrackerParamsSchema, v.nullable(v.any())]),
        v.description('Configuration of the point id tracker'),
      ),
    ),
    sparse_vectors: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), SparseVectorParamsSchema)),
        v.description('Configuration of the sparse vector storage'),
      ),
    ),
  }),
  v.metadata({ ref: 'CollectionParams' }),
)

export type CollectionParams = v.InferOutput<typeof CollectionParamsSchema>

export const HnswConfigSchema = v.pipe(
  v.pipe(
    v.object({
      m: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
        ),
      ),
      ef_construct: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(4))),
          v.description(
            'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
          ),
        ),
      ),
      full_scan_threshold: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
        ),
      ),
      max_indexing_threads: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        v.description(
          'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of slow building or broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
        ),
      ),
      on_disk: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, index will be stored in RAM. Default: false',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      memory: v.optional(
        v.pipe(
          v.union([MemorySchema, v.nullable(v.any())]),
          v.description(
            'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
          ),
        ),
      ),
      payload_m: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
          ),
        ),
      ),
      inline_storage: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
          ),
        ),
      ),
      indexing_algorithm: v.optional(
        v.pipe(
          v.union([IndexingAlgorithmSchema, v.nullable(v.any())]),
          v.description('Algorithm that builds the graph. Default: `auto`.'),
        ),
      ),
      indexing_effort: v.optional(
        v.pipe(
          v.union([IndexingEffortSchema, v.nullable(v.any())]),
          v.description(
            'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
          ),
        ),
      ),
    }),
    v.description('Config of HNSW index'),
  ),
  v.metadata({ ref: 'HnswConfig' }),
)

export type HnswConfig = v.InferOutput<typeof HnswConfigSchema>

export const OptimizersConfigSchema = v.pipe(
  v.object({
    deleted_threshold: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.2),
      v.description(
        'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
      ),
    ),
    vacuum_min_vector_number: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(100)), 1000),
      v.description(
        'The minimal number of vectors in a segment, required to perform segment optimization',
      ),
    ),
    default_segment_number: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads. If `default_segment_number = 0`, will be automatically selected by the number of available CPUs.',
      ),
    ),
    max_segment_size: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))), null),
      v.description(
        'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexing speed is more important - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256 If not set, will be automatically selected considering the number of available CPUs.',
      ),
    ),
    memmap_threshold: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), null),
      v.description(
        'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`. Internally it will use the largest threshold possible.\n\nNote: 1Kb = 1 vector of size 256',
      ),
      v.metadata({ deprecated: true }),
    ),
    indexing_threshold: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), null),
      v.description(
        'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 10,000, based on experiments and observations.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
      ),
    ),
    flush_interval_sec: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.description('Minimum interval between forced flushes.'),
    ),
    max_optimization_threads: v.pipe(
      v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))), null),
      v.description(
        'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If null - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
      ),
    ),
    prevent_unoptimized: v.pipe(
      v.optional(v.nullable(v.boolean()), null),
      v.description(
        'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
      ),
    ),
  }),
  v.metadata({ ref: 'OptimizersConfig' }),
)

export type OptimizersConfig = v.InferOutput<typeof OptimizersConfigSchema>

export const WalConfigSchema = v.pipe(
  v.object({
    wal_capacity_mb: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Size of a single WAL segment in MB'),
    ),
    wal_segments_ahead: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of WAL segments to create ahead of actually used ones'),
    ),
    wal_retain_closed: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      v.description('Number of closed WAL segments to keep'),
    ),
  }),
  v.metadata({ ref: 'WalConfig' }),
)

export type WalConfig = v.InferOutput<typeof WalConfigSchema>

export const StrictModeMultivectorOutputSchema = v.pipe(
  v.partial(
    v.object({
      max_vectors: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max number of vectors in a multivector'),
      ),
    }),
  ),
  v.metadata({ ref: 'StrictModeMultivectorOutput' }),
)

export type StrictModeMultivectorOutput = v.InferOutput<typeof StrictModeMultivectorOutputSchema>

export const StrictModeMultivectorConfigOutputSchema = v.pipe(
  v.record(v.string(), StrictModeMultivectorOutputSchema),
  v.metadata({ ref: 'StrictModeMultivectorConfigOutput' }),
)

export type StrictModeMultivectorConfigOutput = v.InferOutput<
  typeof StrictModeMultivectorConfigOutputSchema
>

export const StrictModeSparseOutputSchema = v.pipe(
  v.partial(
    v.object({
      max_length: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max length of sparse vector'),
      ),
    }),
  ),
  v.metadata({ ref: 'StrictModeSparseOutput' }),
)

export type StrictModeSparseOutput = v.InferOutput<typeof StrictModeSparseOutputSchema>

export const StrictModeSparseConfigOutputSchema = v.pipe(
  v.record(v.string(), StrictModeSparseOutputSchema),
  v.metadata({ ref: 'StrictModeSparseConfigOutput' }),
)

export type StrictModeSparseConfigOutput = v.InferOutput<typeof StrictModeSparseConfigOutputSchema>

export const StrictModeConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether strict mode is enabled for a collection or not.'),
      ),
      max_query_limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
        ),
      ),
      max_timeout: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max allowed `timeout` parameter.'),
      ),
      unindexed_filtering_retrieve: v.pipe(
        v.nullable(v.boolean()),
        v.description('Allow usage of unindexed fields in retrieval based (e.g. search) filters.'),
      ),
      unindexed_filtering_update: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
        ),
      ),
      require_tenant_filter: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
        ),
      ),
      search_max_hnsw_ef: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max HNSW value allowed in search parameters.'),
      ),
      search_allow_exact: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether exact search is allowed or not.'),
      ),
      search_max_oversampling: v.pipe(
        v.nullable(v.number()),
        v.description('Max oversampling value allowed in search.'),
      ),
      upsert_max_batchsize: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max batchsize when upserting'),
      ),
      search_max_batchsize: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max batchsize when searching'),
      ),
      max_collection_vector_size_bytes: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max size of a collections vector storage in bytes, ignoring replicas.'),
      ),
      read_rate_limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max number of read operations per minute per replica'),
      ),
      write_rate_limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max number of write operations per minute per replica'),
      ),
      max_collection_payload_size_bytes: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max size of a collections payload storage in bytes'),
      ),
      max_points_count: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max number of points estimated in a collection'),
      ),
      filter_max_conditions: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max conditions a filter can have.'),
      ),
      condition_max_size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max size of a condition, eg. items in `MatchAny`.'),
      ),
      multivector_config: v.pipe(
        v.union([StrictModeMultivectorConfigOutputSchema, v.nullable(v.any())]),
        v.description('Multivector configuration'),
      ),
      sparse_config: v.pipe(
        v.union([StrictModeSparseConfigOutputSchema, v.nullable(v.any())]),
        v.description('Sparse vector configuration'),
      ),
      max_payload_index_count: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max number of payload indexes in a collection'),
      ),
      max_resident_memory_percent: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Deprecated: use the node-wide quota config instead. Reject memory-consuming update operations when resident memory exceeds this percentage of total RAM (1-100)',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'StrictModeConfigOutput' }),
)

export type StrictModeConfigOutput = v.InferOutput<typeof StrictModeConfigOutputSchema>

export const PayloadSchema = v.pipe(
  v.pipe(v.any(), v.metadata({ examples: [{ city: 'London', color: 'green' }] })),
  v.metadata({ ref: 'Payload' }),
)

export type Payload = v.InferOutput<typeof PayloadSchema>

export const CollectionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      params: CollectionParamsSchema,
      hnsw_config: HnswConfigSchema,
      optimizer_config: OptimizersConfigSchema,
      wal_config: v.optional(v.union([WalConfigSchema, v.nullable(v.any())])),
      quantization_config: v.optional(
        v.union([QuantizationConfigSchema, v.nullable(v.any())]),
        null,
      ),
      strict_mode_config: v.optional(v.union([StrictModeConfigOutputSchema, v.nullable(v.any())])),
      metadata: v.optional(
        v.pipe(
          v.union([PayloadSchema, v.nullable(v.any())]),
          v.description(
            'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
          ),
        ),
      ),
    }),
    v.description('Information about the collection configuration'),
  ),
  v.metadata({ ref: 'CollectionConfig' }),
)

export type CollectionConfig = v.InferOutput<typeof CollectionConfigSchema>

export const PayloadSchemaTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['keyword', 'integer', 'float', 'geo', 'text', 'bool', 'datetime', 'uuid']),
    v.description('All possible names of payload types'),
  ),
  v.metadata({ ref: 'PayloadSchemaType' }),
)

export type PayloadSchemaType = v.InferOutput<typeof PayloadSchemaTypeSchema>

export const KeywordIndexTypeSchema = v.pipe(
  v.literal('keyword'),
  v.metadata({ ref: 'KeywordIndexType' }),
)

export type KeywordIndexType = v.InferOutput<typeof KeywordIndexTypeSchema>

export const KeywordIndexParamsSchema = v.pipe(
  v.object({
    type: KeywordIndexTypeSchema,
    is_tenant: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('If true - used for tenant optimization. Default: false.'),
      ),
    ),
    on_disk: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
        ),
      ),
    ),
    enable_hnsw: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        ),
      ),
    ),
    prefix: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true, enable prefix matching (`match: { "prefix": ... }`) on this field. Default: false.',
        ),
      ),
    ),
    nested: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'KeywordIndexParams' }),
)

export type KeywordIndexParams = v.InferOutput<typeof KeywordIndexParamsSchema>

export const IntegerIndexTypeSchema = v.pipe(
  v.literal('integer'),
  v.metadata({ ref: 'IntegerIndexType' }),
)

export type IntegerIndexType = v.InferOutput<typeof IntegerIndexTypeSchema>

export const IntegerIndexParamsSchema = v.pipe(
  v.object({
    type: IntegerIndexTypeSchema,
    lookup: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('If true - support direct lookups. Default is true.'),
      ),
    ),
    range: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('If true - support ranges filters. Default is true.'),
      ),
    ),
    is_principal: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests. Default is false.',
        ),
      ),
    ),
    on_disk: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
        ),
      ),
    ),
    enable_hnsw: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        ),
      ),
    ),
    nested: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'IntegerIndexParams' }),
)

export type IntegerIndexParams = v.InferOutput<typeof IntegerIndexParamsSchema>

export const FloatIndexTypeSchema = v.pipe(
  v.literal('float'),
  v.metadata({ ref: 'FloatIndexType' }),
)

export type FloatIndexType = v.InferOutput<typeof FloatIndexTypeSchema>

export const FloatIndexParamsSchema = v.pipe(
  v.object({
    type: FloatIndexTypeSchema,
    is_principal: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
        ),
      ),
    ),
    on_disk: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
        ),
      ),
    ),
    enable_hnsw: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        ),
      ),
    ),
    nested: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FloatIndexParams' }),
)

export type FloatIndexParams = v.InferOutput<typeof FloatIndexParamsSchema>

export const GeoIndexTypeSchema = v.pipe(v.literal('geo'), v.metadata({ ref: 'GeoIndexType' }))

export type GeoIndexType = v.InferOutput<typeof GeoIndexTypeSchema>

export const GeoIndexParamsSchema = v.pipe(
  v.object({
    type: GeoIndexTypeSchema,
    on_disk: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
        ),
      ),
    ),
    enable_hnsw: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        ),
      ),
    ),
    nested: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'GeoIndexParams' }),
)

export type GeoIndexParams = v.InferOutput<typeof GeoIndexParamsSchema>

export const TextIndexTypeSchema = v.pipe(v.literal('text'), v.metadata({ ref: 'TextIndexType' }))

export type TextIndexType = v.InferOutput<typeof TextIndexTypeSchema>

export const TokenizerTypeSchema = v.pipe(
  v.picklist(['prefix', 'whitespace', 'word', 'multilingual', 'code']),
  v.metadata({ ref: 'TokenizerType' }),
)

export type TokenizerType = v.InferOutput<typeof TokenizerTypeSchema>

export const LanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const StopwordsSetSchema = v.pipe(
  v.partial(
    v.object({
      languages: v.pipe(
        v.nullable(
          v.pipe(
            v.array(LanguageSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description(
          'Set of languages to use for stopwords. Multiple pre-defined lists of stopwords can be combined.',
        ),
      ),
      custom: v.pipe(
        v.nullable(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description('Custom stopwords set. Will be merged with the languages set.'),
      ),
    }),
  ),
  v.metadata({ ref: 'StopwordsSet' }),
)

export type StopwordsSet = v.InferOutput<typeof StopwordsSetSchema>

export const StopwordsInterfaceSchema = v.pipe(
  v.union([LanguageSchema, StopwordsSetSchema]),
  v.metadata({ ref: 'StopwordsInterface' }),
)

export type StopwordsInterface = v.InferOutput<typeof StopwordsInterfaceSchema>

export const SnowballSchema = v.pipe(v.literal('snowball'), v.metadata({ ref: 'Snowball' }))

export type Snowball = v.InferOutput<typeof SnowballSchema>

export const SnowballLanguageSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Languages supported by snowball stemmer.'),
  ),
  v.metadata({ ref: 'SnowballLanguage' }),
)

export type SnowballLanguage = v.InferOutput<typeof SnowballLanguageSchema>

export const SnowballParamsSchema = v.pipe(
  v.object({ type: SnowballSchema, language: SnowballLanguageSchema }),
  v.metadata({ ref: 'SnowballParams' }),
)

export type SnowballParams = v.InferOutput<typeof SnowballParamsSchema>

export const NoStemmerSchema = v.pipe(
  v.pipe(v.literal('none'), v.description('Tag selecting the explicit "no stemming" algorithm.')),
  v.metadata({ ref: 'NoStemmer' }),
)

export type NoStemmer = v.InferOutput<typeof NoStemmerSchema>

export const DisabledStemmerParamsSchema = v.pipe(
  v.object({ type: NoStemmerSchema }),
  v.metadata({ ref: 'DisabledStemmerParams' }),
)

export type DisabledStemmerParams = v.InferOutput<typeof DisabledStemmerParamsSchema>

export const StemmingAlgorithmSchema = v.pipe(
  v.pipe(
    v.union([SnowballParamsSchema, DisabledStemmerParamsSchema]),
    v.description('Different stemming algorithms with their configs.'),
  ),
  v.metadata({ ref: 'StemmingAlgorithm' }),
)

export type StemmingAlgorithm = v.InferOutput<typeof StemmingAlgorithmSchema>

export const TextScoringTypeSchema = v.pipe(
  v.pipe(v.literal('bm25'), v.description('How a text index ranks documents.')),
  v.metadata({ ref: 'TextScoringType' }),
)

export type TextScoringType = v.InferOutput<typeof TextScoringTypeSchema>

export const TextScoringParamsSchema = v.pipe(
  v.pipe(
    v.object({ type: TextScoringTypeSchema }),
    v.description(
      'Parameters of ranking over a text index. The index records the length of each document, which BM25 normalizes by. `k1` and `b` are set per query.',
    ),
  ),
  v.metadata({ ref: 'TextScoringParams' }),
)

export type TextScoringParams = v.InferOutput<typeof TextScoringParamsSchema>

export const TextScoringInterfaceSchema = v.pipe(
  v.pipe(
    v.union([v.boolean(), TextScoringParamsSchema]),
    v.description(
      'BM25 scoring for a text index: `true` for the default parameters, `false` to disable it, or the parameters themselves.',
    ),
  ),
  v.metadata({ ref: 'TextScoringInterface' }),
)

export type TextScoringInterface = v.InferOutput<typeof TextScoringInterfaceSchema>

export const TextIndexParamsSchema = v.pipe(
  v.object({
    type: TextIndexTypeSchema,
    tokenizer: v.optional(TokenizerTypeSchema),
    min_token_len: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Minimum characters to be tokenized.'),
      ),
    ),
    max_token_len: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Maximum characters to be tokenized.'),
      ),
    ),
    lowercase: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('If true, lowercase all tokens. Default: true.'),
      ),
    ),
    ascii_folding: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default: false.',
        ),
      ),
    ),
    phrase_matching: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('If true, support phrase matching. Default: false.'),
      ),
    ),
    stopwords: v.optional(
      v.pipe(
        v.union([StopwordsInterfaceSchema, v.nullable(v.any())]),
        v.description(
          'Ignore this set of tokens. Can select from predefined languages and/or provide a custom set.',
        ),
      ),
    ),
    on_disk: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
        ),
      ),
    ),
    stemmer: v.optional(
      v.pipe(
        v.union([StemmingAlgorithmSchema, v.nullable(v.any())]),
        v.description('Algorithm for stemming. Default: disabled.'),
      ),
    ),
    enable_hnsw: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        ),
      ),
    ),
    scoring: v.optional(
      v.pipe(
        v.union([TextScoringInterfaceSchema, v.nullable(v.any())]),
        v.description(
          'Enable ranking points by BM25 over this field; `true` for the defaults. Changing it rebuilds the index. Default: disabled.',
        ),
      ),
    ),
    nested: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].title`. The field must be inside the array's elements. Every query on the field, not only nested filters, treats each element as its own document: a condition matches a point when a single element matches it, and BM25 scores elements separately. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'TextIndexParams' }),
)

export type TextIndexParams = v.InferOutput<typeof TextIndexParamsSchema>

export const BoolIndexTypeSchema = v.pipe(v.literal('bool'), v.metadata({ ref: 'BoolIndexType' }))

export type BoolIndexType = v.InferOutput<typeof BoolIndexTypeSchema>

export const BoolIndexParamsSchema = v.pipe(
  v.object({
    type: BoolIndexTypeSchema,
    on_disk: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
        ),
      ),
    ),
    enable_hnsw: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        ),
      ),
    ),
    nested: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'BoolIndexParams' }),
)

export type BoolIndexParams = v.InferOutput<typeof BoolIndexParamsSchema>

export const DatetimeIndexTypeSchema = v.pipe(
  v.literal('datetime'),
  v.metadata({ ref: 'DatetimeIndexType' }),
)

export type DatetimeIndexType = v.InferOutput<typeof DatetimeIndexTypeSchema>

export const DatetimeIndexParamsSchema = v.pipe(
  v.object({
    type: DatetimeIndexTypeSchema,
    is_principal: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
        ),
      ),
    ),
    on_disk: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
        ),
      ),
    ),
    enable_hnsw: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        ),
      ),
    ),
    nested: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DatetimeIndexParams' }),
)

export type DatetimeIndexParams = v.InferOutput<typeof DatetimeIndexParamsSchema>

export const UuidIndexTypeSchema = v.pipe(v.literal('uuid'), v.metadata({ ref: 'UuidIndexType' }))

export type UuidIndexType = v.InferOutput<typeof UuidIndexTypeSchema>

export const UuidIndexParamsSchema = v.pipe(
  v.object({
    type: UuidIndexTypeSchema,
    is_tenant: v.optional(
      v.pipe(v.nullable(v.boolean()), v.description('If true - used for tenant optimization.')),
    ),
    on_disk: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
        ),
      ),
    ),
    enable_hnsw: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        ),
      ),
    ),
    nested: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UuidIndexParams' }),
)

export type UuidIndexParams = v.InferOutput<typeof UuidIndexParamsSchema>

export const PayloadSchemaParamsSchema = v.pipe(
  v.pipe(
    v.union([
      KeywordIndexParamsSchema,
      IntegerIndexParamsSchema,
      FloatIndexParamsSchema,
      GeoIndexParamsSchema,
      TextIndexParamsSchema,
      BoolIndexParamsSchema,
      DatetimeIndexParamsSchema,
      UuidIndexParamsSchema,
    ]),
    v.description('Payload type with parameters'),
  ),
  v.metadata({ ref: 'PayloadSchemaParams' }),
)

export type PayloadSchemaParams = v.InferOutput<typeof PayloadSchemaParamsSchema>

export const PayloadIndexInfoSchema = v.pipe(
  v.pipe(
    v.object({
      data_type: PayloadSchemaTypeSchema,
      params: v.optional(v.union([PayloadSchemaParamsSchema, v.nullable(v.any())])),
      points: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of points indexed with this index'),
      ),
    }),
    v.description('Display payload field type & index information'),
  ),
  v.metadata({ ref: 'PayloadIndexInfo' }),
)

export type PayloadIndexInfo = v.InferOutput<typeof PayloadIndexInfoSchema>

export const UpdateQueueInfoSchema = v.pipe(
  v.object({
    length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of elements in the queue'),
    ),
    deferred_points: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateQueueInfo' }),
)

export type UpdateQueueInfo = v.InferOutput<typeof UpdateQueueInfoSchema>

export const CollectionInfoSchema = v.pipe(
  v.pipe(
    v.object({
      status: CollectionStatusSchema,
      optimizer_status: OptimizersStatusSchema,
      warnings: v.optional(
        v.pipe(
          v.array(CollectionWarningSchema),
          v.description('Warnings related to the collection'),
        ),
      ),
      indexed_vectors_count: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Approximate number of indexed vectors in the collection. Indexed vectors in large segments are faster to query, as it is stored in a specialized vector index.',
          ),
        ),
      ),
      points_count: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Approximate number of points (vectors + payloads) in collection. Each point could be accessed by unique id.',
          ),
        ),
      ),
      segments_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Number of segments in collection. Each segment has independent vector as payload indexes',
        ),
      ),
      config: CollectionConfigSchema,
      payload_schema: v.pipe(
        v.record(v.string(), PayloadIndexInfoSchema),
        v.description('Types of stored payload'),
      ),
      update_queue: v.optional(
        v.pipe(
          v.union([UpdateQueueInfoSchema, v.nullable(v.any())]),
          v.description('Update queue info'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Time of the collection creation. Absent for collections created before Qdrant started recording it.',
          ),
        ),
      ),
    }),
    v.description('Current statistics and configuration of the collection'),
  ),
  v.metadata({ ref: 'CollectionInfo' }),
)

export type CollectionInfo = v.InferOutput<typeof CollectionInfoSchema>

export const ShardKeySchema = v.pipe(
  v.union([
    v.pipe(v.string(), v.metadata({ examples: ['region_1'] })),
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.metadata({ examples: [12] }),
    ),
  ]),
  v.metadata({ ref: 'ShardKey' }),
)

export type ShardKey = v.InferOutput<typeof ShardKeySchema>

export const ShardKeyWithFallbackSchema = v.pipe(
  v.object({ target: ShardKeySchema, fallback: ShardKeySchema }),
  v.metadata({ ref: 'ShardKeyWithFallback' }),
)

export type ShardKeyWithFallback = v.InferOutput<typeof ShardKeyWithFallbackSchema>

export const ShardKeySelectorSchema = v.pipe(
  v.union([ShardKeySchema, v.array(ShardKeySchema), ShardKeyWithFallbackSchema]),
  v.metadata({ ref: 'ShardKeySelector' }),
)

export type ShardKeySelector = v.InferOutput<typeof ShardKeySelectorSchema>

export const ExtendedPointIdSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.metadata({ examples: [42] }),
      ),
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
    ]),
    v.description('Type, used for specifying point ID in user interface'),
  ),
  v.metadata({ ref: 'ExtendedPointId' }),
)

export type ExtendedPointId = v.InferOutput<typeof ExtendedPointIdSchema>

export const PayloadSelectorIncludeSchema = v.pipe(
  v.strictObject({
    include: v.pipe(v.array(v.string()), v.description('Only include this payload keys')),
  }),
  v.metadata({ ref: 'PayloadSelectorInclude' }),
)

export type PayloadSelectorInclude = v.InferOutput<typeof PayloadSelectorIncludeSchema>

export const PayloadSelectorExcludeSchema = v.pipe(
  v.strictObject({
    exclude: v.pipe(
      v.array(v.string()),
      v.description('Exclude this fields from returning payload'),
    ),
  }),
  v.metadata({ ref: 'PayloadSelectorExclude' }),
)

export type PayloadSelectorExclude = v.InferOutput<typeof PayloadSelectorExcludeSchema>

export const PayloadSelectorSchema = v.pipe(
  v.pipe(
    v.union([PayloadSelectorIncludeSchema, PayloadSelectorExcludeSchema]),
    v.description('Specifies how to treat payload selector'),
  ),
  v.metadata({ ref: 'PayloadSelector' }),
)

export type PayloadSelector = v.InferOutput<typeof PayloadSelectorSchema>

export const WithPayloadInterfaceSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.boolean(),
        v.description('If `true` - return all payload, If `false` - do not return payload'),
      ),
      v.pipe(v.array(v.string()), v.description('Specify which fields to return')),
      PayloadSelectorSchema,
    ]),
    v.description('Options for specifying which payload to include or not'),
  ),
  v.metadata({ ref: 'WithPayloadInterface' }),
)

export type WithPayloadInterface = v.InferOutput<typeof WithPayloadInterfaceSchema>

export const WithVectorSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.boolean(),
        v.description('If `true` - return all vector, If `false` - do not return vector'),
      ),
      v.pipe(v.array(v.string()), v.description('Specify which vector to return')),
    ]),
    v.description('Options for specifying which vector to include'),
  ),
  v.metadata({ ref: 'WithVector' }),
)

export type WithVector = v.InferOutput<typeof WithVectorSchema>

export const PointRequestSchema = v.pipe(
  v.object({
    shard_key: v.optional(
      v.pipe(
        v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
        v.description(
          'Specify in which shards to look for the points, if not specified - look in all shards',
        ),
      ),
    ),
    ids: v.pipe(v.array(ExtendedPointIdSchema), v.description('Look for points with ids')),
    with_payload: v.optional(
      v.pipe(
        v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]),
        v.description('Select which payload to return with the response. Default is true.'),
      ),
    ),
    with_vector: v.optional(WithVectorSchema),
  }),
  v.metadata({ ref: 'PointRequest' }),
)

export type PointRequest = v.InferOutput<typeof PointRequestSchema>

export const SparseVectorSchema = v.pipe(
  v.pipe(
    v.object({
      indices: v.pipe(
        v.array(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
        ),
        v.description('Indices must be unique'),
      ),
      values: v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Values and indices must be the same length'),
      ),
    }),
    v.description('Sparse vector structure'),
  ),
  v.metadata({ ref: 'SparseVector' }),
)

export type SparseVector = v.InferOutput<typeof SparseVectorSchema>

export const VectorOutputSchema = v.pipe(
  v.pipe(
    v.union([
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      SparseVectorSchema,
      v.array(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
      ),
    ]),
    v.description('Vector Data stored in Point'),
  ),
  v.metadata({ ref: 'VectorOutput' }),
)

export type VectorOutput = v.InferOutput<typeof VectorOutputSchema>

export const VectorStructOutputSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.metadata({ examples: [[0.875, 0.140625, 0.897599995136261]] }),
      ),
      v.pipe(
        v.array(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
        ),
        v.metadata({
          examples: [
            [
              [0.875, 0.140625, 0.11020000278949738],
              [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
              [0.6209999918937683, 0.42187801003456116, 0.9375],
            ],
          ],
        }),
      ),
      v.pipe(
        v.record(v.string(), VectorOutputSchema),
        v.metadata({
          examples: [{ 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] }],
        }),
      ),
    ]),
    v.description('Vector data stored in Point'),
  ),
  v.metadata({ ref: 'VectorStructOutput' }),
)

export type VectorStructOutput = v.InferOutput<typeof VectorStructOutputSchema>

export const OrderValueSchema = v.pipe(
  v.union([
    v.pipe(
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
      v.metadata({ examples: [42] }),
    ),
    v.pipe(v.number(), v.metadata({ examples: [42.5] })),
  ]),
  v.metadata({ ref: 'OrderValue' }),
)

export type OrderValue = v.InferOutput<typeof OrderValueSchema>

export const RecordSchema = v.pipe(
  v.pipe(
    v.object({
      id: ExtendedPointIdSchema,
      payload: v.optional(
        v.pipe(
          v.union([PayloadSchema, v.nullable(v.any())]),
          v.description('Payload - values assigned to the point'),
        ),
      ),
      vector: v.optional(
        v.pipe(
          v.union([VectorStructOutputSchema, v.nullable(v.any())]),
          v.description('Vector of the point'),
        ),
      ),
      shard_key: v.optional(
        v.pipe(v.union([ShardKeySchema, v.nullable(v.any())]), v.description('Shard Key')),
      ),
      order_value: v.optional(v.union([OrderValueSchema, v.nullable(v.any())])),
    }),
    v.description('Point data'),
  ),
  v.metadata({ ref: 'Record' }),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const ScoredPointSchema = v.pipe(
  v.pipe(
    v.object({
      id: ExtendedPointIdSchema,
      version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('Point version'),
        v.metadata({ examples: [3] }),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Points vector distance to the query vector'),
        v.metadata({ examples: [0.75] }),
      ),
      payload: v.optional(
        v.pipe(
          v.union([PayloadSchema, v.nullable(v.any())]),
          v.description('Payload - values assigned to the point'),
        ),
      ),
      vector: v.optional(
        v.pipe(
          v.union([VectorStructOutputSchema, v.nullable(v.any())]),
          v.description('Vector of the point'),
        ),
      ),
      shard_key: v.optional(
        v.pipe(v.union([ShardKeySchema, v.nullable(v.any())]), v.description('Shard Key')),
      ),
      order_value: v.optional(
        v.pipe(v.union([OrderValueSchema, v.nullable(v.any())]), v.description('Order-by value')),
      ),
    }),
    v.description('Search result'),
  ),
  v.metadata({ ref: 'ScoredPoint' }),
)

export type ScoredPoint = v.InferOutput<typeof ScoredPointSchema>

export const UpdateStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['acknowledged', 'completed', 'wait_timeout']),
    v.description(
      '`Acknowledged` - Request is saved to WAL and will be process in a queue. `Completed` - Request is completed, changes are actual. `WaitTimeout` - Request is waiting for timeout.',
    ),
  ),
  v.metadata({ ref: 'UpdateStatus' }),
)

export type UpdateStatus = v.InferOutput<typeof UpdateStatusSchema>

export const UpdateResultSchema = v.pipe(
  v.object({
    operation_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
        v.description('Sequential number of the operation'),
      ),
    ),
    status: UpdateStatusSchema,
  }),
  v.metadata({ ref: 'UpdateResult' }),
)

export type UpdateResult = v.InferOutput<typeof UpdateResultSchema>

export const ValueVariantsSchema = v.pipe(
  v.union([
    v.string(),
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
    v.boolean(),
  ]),
  v.metadata({ ref: 'ValueVariants' }),
)

export type ValueVariants = v.InferOutput<typeof ValueVariantsSchema>

export const MatchValueSchema = v.pipe(
  v.pipe(v.object({ value: ValueVariantsSchema }), v.description('Exact match of the given value')),
  v.metadata({ ref: 'MatchValue' }),
)

export type MatchValue = v.InferOutput<typeof MatchValueSchema>

export const MatchTextSchema = v.pipe(
  v.pipe(v.object({ text: v.string() }), v.description('Full-text match of the strings.')),
  v.metadata({ ref: 'MatchText' }),
)

export type MatchText = v.InferOutput<typeof MatchTextSchema>

export const MatchTextAnySchema = v.pipe(
  v.pipe(
    v.object({ text_any: v.string() }),
    v.description('Full-text match of at least one token of the string.'),
  ),
  v.metadata({ ref: 'MatchTextAny' }),
)

export type MatchTextAny = v.InferOutput<typeof MatchTextAnySchema>

export const MatchPhraseSchema = v.pipe(
  v.pipe(v.object({ phrase: v.string() }), v.description('Full-text phrase match of the string.')),
  v.metadata({ ref: 'MatchPhrase' }),
)

export type MatchPhrase = v.InferOutput<typeof MatchPhraseSchema>

export const MatchPrefixSchema = v.pipe(
  v.pipe(
    v.object({ prefix: v.string() }),
    v.description(
      'Match keyword values that start with the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword matching. Served efficiently by a keyword index created with the `prefix` option.',
    ),
  ),
  v.metadata({ ref: 'MatchPrefix' }),
)

export type MatchPrefix = v.InferOutput<typeof MatchPrefixSchema>

export const MatchSubstringSchema = v.pipe(
  v.pipe(
    v.object({ substring: v.string() }),
    v.description(
      'Match keyword values that contain the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword and prefix matching. Served by a keyword index with the `prefix` option, through a scan of its key dictionary; without one, falls back to reading the payload.',
    ),
  ),
  v.metadata({ ref: 'MatchSubstring' }),
)

export type MatchSubstring = v.InferOutput<typeof MatchSubstringSchema>

export const AnyVariantsSchema = v.pipe(
  v.union([
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.pipe(
      v.array(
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
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  ]),
  v.metadata({ ref: 'AnyVariants' }),
)

export type AnyVariants = v.InferOutput<typeof AnyVariantsSchema>

export const MatchAnySchema = v.pipe(
  v.pipe(
    v.object({ any: AnyVariantsSchema }),
    v.description('Exact match on any of the given values'),
  ),
  v.metadata({ ref: 'MatchAny' }),
)

export type MatchAny = v.InferOutput<typeof MatchAnySchema>

export const MatchExceptSchema = v.pipe(
  v.pipe(
    v.object({ except: AnyVariantsSchema }),
    v.description('Should have at least one value not matching the any given values'),
  ),
  v.metadata({ ref: 'MatchExcept' }),
)

export type MatchExcept = v.InferOutput<typeof MatchExceptSchema>

export const MatchSchema = v.pipe(
  v.pipe(
    v.union([
      MatchValueSchema,
      MatchTextSchema,
      MatchTextAnySchema,
      MatchPhraseSchema,
      MatchPrefixSchema,
      MatchSubstringSchema,
      MatchAnySchema,
      MatchExceptSchema,
    ]),
    v.description('Match filter request'),
  ),
  v.metadata({ ref: 'Match' }),
)

export type Match = v.InferOutput<typeof MatchSchema>

export const RangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lt: v.pipe(v.nullable(v.number()), v.description('point.key < range.lt')),
        gt: v.pipe(v.nullable(v.number()), v.description('point.key > range.gt')),
        gte: v.pipe(v.nullable(v.number()), v.description('point.key >= range.gte')),
        lte: v.pipe(v.nullable(v.number()), v.description('point.key <= range.lte')),
      }),
    ),
    v.description('Range filter request'),
  ),
  v.metadata({ ref: 'Range' }),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const DatetimeRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('point.key < range.lt'),
        ),
        gt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('point.key > range.gt'),
        ),
        gte: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('point.key >= range.gte'),
        ),
        lte: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('point.key <= range.lte'),
        ),
      }),
    ),
    v.description('Range filter request'),
  ),
  v.metadata({ ref: 'DatetimeRange' }),
)

export type DatetimeRange = v.InferOutput<typeof DatetimeRangeSchema>

export const RangeInterfaceSchema = v.pipe(
  v.union([RangeSchema, DatetimeRangeSchema]),
  v.metadata({ ref: 'RangeInterface' }),
)

export type RangeInterface = v.InferOutput<typeof RangeInterfaceSchema>

export const GeoPointSchema = v.pipe(
  v.pipe(v.object({ lon: v.number(), lat: v.number() }), v.description('Geo point payload schema')),
  v.metadata({ ref: 'GeoPoint' }),
)

export type GeoPoint = v.InferOutput<typeof GeoPointSchema>

export const GeoBoundingBoxSchema = v.pipe(
  v.pipe(
    v.object({ top_left: GeoPointSchema, bottom_right: GeoPointSchema }),
    v.description(
      'Geo filter request\n\nMatches coordinates inside the rectangle, described by coordinates of lop-left and bottom-right edges',
    ),
  ),
  v.metadata({ ref: 'GeoBoundingBox' }),
)

export type GeoBoundingBox = v.InferOutput<typeof GeoBoundingBoxSchema>

export const GeoRadiusSchema = v.pipe(
  v.pipe(
    v.object({
      center: GeoPointSchema,
      radius: v.pipe(v.number(), v.description('Radius of the area in meters')),
    }),
    v.description(
      'Geo filter request\n\nMatches coordinates inside the circle of `radius` and center with coordinates `center`',
    ),
  ),
  v.metadata({ ref: 'GeoRadius' }),
)

export type GeoRadius = v.InferOutput<typeof GeoRadiusSchema>

export const GeoLineStringSchema = v.pipe(
  v.pipe(
    v.object({ points: v.array(GeoPointSchema) }),
    v.description('Ordered sequence of GeoPoints representing the line'),
  ),
  v.metadata({ ref: 'GeoLineString' }),
)

export type GeoLineString = v.InferOutput<typeof GeoLineStringSchema>

export const GeoPolygonSchema = v.pipe(
  v.pipe(
    v.object({
      exterior: GeoLineStringSchema,
      interiors: v.optional(
        v.pipe(
          v.nullable(v.array(GeoLineStringSchema)),
          v.description(
            'Interior lines (if present) bound holes within the surface each GeoLineString must consist of a minimum of 4 points, and the first and last points must be the same.',
          ),
        ),
      ),
    }),
    v.description(
      'Geo filter request\n\nMatches coordinates inside the polygon, defined by `exterior` and `interiors`',
    ),
  ),
  v.metadata({ ref: 'GeoPolygon' }),
)

export type GeoPolygon = v.InferOutput<typeof GeoPolygonSchema>

export const ValuesCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lt: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('point.key.length() < values_count.lt'),
        ),
        gt: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('point.key.length() > values_count.gt'),
        ),
        gte: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('point.key.length() >= values_count.gte'),
        ),
        lte: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('point.key.length() <= values_count.lte'),
        ),
      }),
    ),
    v.description('Values count filter request'),
  ),
  v.metadata({ ref: 'ValuesCount' }),
)

export type ValuesCount = v.InferOutput<typeof ValuesCountSchema>

export const FieldConditionSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(v.string(), v.description('Payload key')),
      match: v.optional(
        v.pipe(
          v.union([MatchSchema, v.nullable(v.any())]),
          v.description('Check if point has field with a given value'),
        ),
      ),
      range: v.optional(
        v.pipe(
          v.union([RangeInterfaceSchema, v.nullable(v.any())]),
          v.description('Check if points value lies in a given range'),
        ),
      ),
      geo_bounding_box: v.optional(
        v.pipe(
          v.union([GeoBoundingBoxSchema, v.nullable(v.any())]),
          v.description('Check if points geolocation lies in a given area'),
        ),
      ),
      geo_radius: v.optional(
        v.pipe(
          v.union([GeoRadiusSchema, v.nullable(v.any())]),
          v.description('Check if geo point is within a given radius'),
        ),
      ),
      geo_polygon: v.optional(
        v.pipe(
          v.union([GeoPolygonSchema, v.nullable(v.any())]),
          v.description('Check if geo point is within a given polygon'),
        ),
      ),
      values_count: v.optional(
        v.pipe(
          v.union([ValuesCountSchema, v.nullable(v.any())]),
          v.description('Check number of values of the field'),
        ),
      ),
      is_empty: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Check that the field is empty, alternative syntax for `is_empty: "field_name"`',
          ),
        ),
      ),
      is_null: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Check that the field is null, alternative syntax for `is_null: "field_name"`',
          ),
        ),
      ),
    }),
    v.description('All possible payload filtering conditions'),
  ),
  v.metadata({ ref: 'FieldCondition' }),
)

export type FieldCondition = v.InferOutput<typeof FieldConditionSchema>

export const PayloadFieldSchema = v.pipe(
  v.pipe(
    v.object({ key: v.pipe(v.string(), v.description('Payload field name')) }),
    v.description('Payload field'),
  ),
  v.metadata({ ref: 'PayloadField' }),
)

export type PayloadField = v.InferOutput<typeof PayloadFieldSchema>

export const IsEmptyConditionSchema = v.pipe(
  v.pipe(
    v.object({ is_empty: PayloadFieldSchema }),
    v.description('Select points with empty payload for a specified field'),
  ),
  v.metadata({ ref: 'IsEmptyCondition' }),
)

export type IsEmptyCondition = v.InferOutput<typeof IsEmptyConditionSchema>

export const IsNullConditionSchema = v.pipe(
  v.pipe(
    v.object({ is_null: PayloadFieldSchema }),
    v.description('Select points with null payload for a specified field'),
  ),
  v.metadata({ ref: 'IsNullCondition' }),
)

export type IsNullCondition = v.InferOutput<typeof IsNullConditionSchema>

export const HasIdConditionSchema = v.pipe(
  v.pipe(
    v.object({
      has_id: v.pipe(
        v.array(ExtendedPointIdSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
    v.description('ID-based filtering condition'),
  ),
  v.metadata({ ref: 'HasIdCondition' }),
)

export type HasIdCondition = v.InferOutput<typeof HasIdConditionSchema>

export const HasVectorConditionSchema = v.pipe(
  v.pipe(
    v.object({ has_vector: v.string() }),
    v.description('Filter points which have specific vector assigned'),
  ),
  v.metadata({ ref: 'HasVectorCondition' }),
)

export type HasVectorCondition = v.InferOutput<typeof HasVectorConditionSchema>

export const SliceSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
        v.description('Total number of disjoint slices the id space is split into'),
      ),
      index: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
        v.description('Which slice to select, must be in `0..total`'),
      ),
    }),
    v.description(
      'One of `total` disjoint deterministic slices of the id space.\n\nA point belongs to the slice iff `hash(id) % total == index`, where `hash` is SipHash-2-4 with a zero key over the canonical id bytes: 8 little-endian bytes for numeric ids, the 16 RFC 4122 bytes for UUIDs. For a fixed `total`, slices `0..total` are disjoint and together cover all points; membership is uniform regardless of the id scheme and stable across queries, segments, platforms and Qdrant versions.\n\nSlices with different `total` values are correlated (same hash, no salt): e.g. slice `0` of `total: 4` is a strict subset of slice `0` of `total: 2`. This keeps a smaller sample contained in a larger one.',
    ),
  ),
  v.metadata({ ref: 'Slice' }),
)

export type Slice = v.InferOutput<typeof SliceSchema>

export const SliceConditionSchema = v.pipe(
  v.pipe(
    v.object({ slice: SliceSchema }),
    v.description(
      'Select points that fall into one of `total` disjoint deterministic slices of the id space, for parallel scans and reproducible sampling.',
    ),
  ),
  v.metadata({ ref: 'SliceCondition' }),
)

export type SliceCondition = v.InferOutput<typeof SliceConditionSchema>

type FilterType = {
  should?:
    | (
        | v.InferOutput<typeof ConditionSchema>
        | v.InferOutput<typeof ConditionSchema>[]
        | ({ [key: string]: unknown } | null)
      )
    | undefined
  min_should?:
    | (v.InferOutput<typeof MinShouldSchema> | ({ [key: string]: unknown } | null))
    | undefined
  must?:
    | (
        | v.InferOutput<typeof ConditionSchema>
        | v.InferOutput<typeof ConditionSchema>[]
        | ({ [key: string]: unknown } | null)
      )
    | undefined
  must_not?:
    | (
        | v.InferOutput<typeof ConditionSchema>
        | v.InferOutput<typeof ConditionSchema>[]
        | ({ [key: string]: unknown } | null)
      )
    | undefined
}

export const FilterSchema: v.GenericSchema<FilterType> = v.pipe(
  v.partial(
    v.strictObject({
      should: v.pipe(
        v.union([
          v.lazy(() => ConditionSchema),
          v.array(v.lazy(() => ConditionSchema)),
          v.nullable(v.any()),
        ]),
        v.description('At least one of those conditions should match'),
      ),
      min_should: v.pipe(
        v.union([v.lazy(() => MinShouldSchema), v.nullable(v.any())]),
        v.description('At least minimum amount of given conditions should match'),
      ),
      must: v.pipe(
        v.union([
          v.lazy(() => ConditionSchema),
          v.array(v.lazy(() => ConditionSchema)),
          v.nullable(v.any()),
        ]),
        v.description('All conditions must match'),
      ),
      must_not: v.pipe(
        v.union([
          v.lazy(() => ConditionSchema),
          v.array(v.lazy(() => ConditionSchema)),
          v.nullable(v.any()),
        ]),
        v.description('All conditions must NOT match'),
      ),
    }),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

type ConditionType =
  | v.InferOutput<typeof FieldConditionSchema>
  | v.InferOutput<typeof IsEmptyConditionSchema>
  | v.InferOutput<typeof IsNullConditionSchema>
  | v.InferOutput<typeof HasIdConditionSchema>
  | v.InferOutput<typeof HasVectorConditionSchema>
  | v.InferOutput<typeof SliceConditionSchema>
  | v.InferOutput<typeof NestedConditionSchema>
  | v.InferOutput<typeof FilterSchema>

export const ConditionSchema: v.GenericSchema<ConditionType> = v.pipe(
  v.union([
    FieldConditionSchema,
    IsEmptyConditionSchema,
    IsNullConditionSchema,
    HasIdConditionSchema,
    HasVectorConditionSchema,
    SliceConditionSchema,
    v.lazy(() => NestedConditionSchema),
    v.lazy(() => FilterSchema),
  ]),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

type NestedConditionType = { nested: v.InferOutput<typeof NestedSchema> }

export const NestedConditionSchema: v.GenericSchema<NestedConditionType> = v.pipe(
  v.object({ nested: v.lazy(() => NestedSchema) }),
  v.metadata({ ref: 'NestedCondition' }),
)

export type NestedCondition = v.InferOutput<typeof NestedConditionSchema>

type NestedType = { key: string; filter: v.InferOutput<typeof FilterSchema> }

export const NestedSchema: v.GenericSchema<NestedType> = v.pipe(
  v.pipe(
    v.object({ key: v.string(), filter: v.lazy(() => FilterSchema) }),
    v.description('Select points with payload for a specified nested field'),
  ),
  v.metadata({ ref: 'Nested' }),
)

export type Nested = v.InferOutput<typeof NestedSchema>

type MinShouldType = { conditions: v.InferOutput<typeof ConditionSchema>[]; min_count: number }

export const MinShouldSchema: v.GenericSchema<MinShouldType> = v.pipe(
  v.object({
    conditions: v.array(v.lazy(() => ConditionSchema)),
    min_count: v.pipe(v.number(), v.integer(), v.minValue(1)),
  }),
  v.metadata({ ref: 'MinShould' }),
)

export type MinShould = v.InferOutput<typeof MinShouldSchema>

export const DirectionSchema = v.pipe(v.picklist(['asc', 'desc']), v.metadata({ ref: 'Direction' }))

export type Direction = v.InferOutput<typeof DirectionSchema>

export const StartFromSchema = v.pipe(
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
    v.number(),
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ]),
  v.metadata({ ref: 'StartFrom' }),
)

export type StartFrom = v.InferOutput<typeof StartFromSchema>

export const OrderBySchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Payload key to order by')),
    direction: v.optional(
      v.pipe(
        v.union([DirectionSchema, v.nullable(v.any())]),
        v.description('Direction of ordering: `asc` or `desc`. Default is ascending.'),
      ),
    ),
    start_from: v.optional(
      v.pipe(
        v.union([StartFromSchema, v.nullable(v.any())]),
        v.description(
          'Which payload value to start scrolling from. Default is the lowest value for `asc` and the highest for `desc`',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OrderBy' }),
)

export type OrderBy = v.InferOutput<typeof OrderBySchema>

export const OrderByInterfaceSchema = v.pipe(
  v.union([v.string(), OrderBySchema]),
  v.metadata({ ref: 'OrderByInterface' }),
)

export type OrderByInterface = v.InferOutput<typeof OrderByInterfaceSchema>

export const ScrollRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shard_key: v.pipe(
          v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
          v.description(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        ),
        offset: v.pipe(
          v.union([ExtendedPointIdSchema, v.nullable(v.any())]),
          v.description('Start ID to read points from.'),
        ),
        limit: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description('Page size. Default: 10'),
        ),
        filter: v.pipe(
          v.union([FilterSchema, v.nullable(v.any())]),
          v.description(
            'Look only for points which satisfies this conditions. If not provided - all points.',
          ),
        ),
        with_payload: v.pipe(
          v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]),
          v.description('Select which payload to return with the response. Default is true.'),
        ),
        with_vector: WithVectorSchema,
        order_by: v.pipe(
          v.union([OrderByInterfaceSchema, v.nullable(v.any())]),
          v.description('Order the records by a payload field.'),
        ),
      }),
    ),
    v.description('Scroll request - paginate over all points which matches given condition'),
  ),
  v.metadata({ ref: 'ScrollRequest' }),
)

export type ScrollRequest = v.InferOutput<typeof ScrollRequestSchema>

export const ScrollResultSchema = v.pipe(
  v.pipe(
    v.object({
      points: v.pipe(
        v.array(RecordSchema),
        v.description('List of retrieved points'),
        v.metadata({
          examples: [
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
      ),
      next_page_offset: v.optional(
        v.pipe(
          v.union([ExtendedPointIdSchema, v.nullable(v.any())]),
          v.description('Offset which should be used to retrieve a next page result'),
        ),
      ),
    }),
    v.description('Result of the points read request'),
  ),
  v.metadata({ ref: 'ScrollResult' }),
)

export type ScrollResult = v.InferOutput<typeof ScrollResultSchema>

export const WalConfigDiffSchema = v.pipe(
  v.partial(
    v.object({
      wal_capacity_mb: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Size of a single WAL segment in MB'),
      ),
      wal_segments_ahead: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of WAL segments to create ahead of actually used ones'),
      ),
      wal_retain_closed: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of closed WAL segments to retain'),
      ),
    }),
  ),
  v.metadata({ ref: 'WalConfigDiff' }),
)

export type WalConfigDiff = v.InferOutput<typeof WalConfigDiffSchema>

export const MaxOptimizationThreadsSettingSchema = v.pipe(
  v.literal('auto'),
  v.metadata({ ref: 'MaxOptimizationThreadsSetting' }),
)

export type MaxOptimizationThreadsSetting = v.InferOutput<
  typeof MaxOptimizationThreadsSettingSchema
>

export const MaxOptimizationThreadsSchema = v.pipe(
  v.union([MaxOptimizationThreadsSettingSchema, v.pipe(v.number(), v.integer(), v.minValue(0))]),
  v.metadata({ ref: 'MaxOptimizationThreads' }),
)

export type MaxOptimizationThreads = v.InferOutput<typeof MaxOptimizationThreadsSchema>

export const OptimizersConfigDiffSchema = v.pipe(
  v.object({
    deleted_threshold: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
        v.description(
          'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
        ),
      ),
    ),
    vacuum_min_vector_number: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(100))),
        v.description(
          'The minimal number of vectors in a segment, required to perform segment optimization',
        ),
      ),
    ),
    default_segment_number: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads If `default_segment_number = 0`, will be automatically selected by the number of available CPUs',
        ),
      ),
    ),
    max_segment_size: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description(
          'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexation speed have more priority for your - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256',
        ),
      ),
    ),
    memmap_threshold: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`.\n\nNote: 1Kb = 1 vector of size 256\n\nDeprecated since Qdrant 1.15.0',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    indexing_threshold: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 20,000, based on <https://github.com/google-research/google-research/blob/master/scann/docs/algorithms.md>.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
        ),
      ),
    ),
    flush_interval_sec: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
        v.description('Minimum interval between forced flushes.'),
      ),
    ),
    max_optimization_threads: v.optional(
      v.pipe(
        v.union([MaxOptimizationThreadsSchema, v.nullable(v.any())]),
        v.description(
          'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If "auto" - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
        ),
      ),
    ),
    prevent_unoptimized: v.pipe(
      v.optional(v.nullable(v.boolean()), null),
      v.description(
        'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
      ),
    ),
  }),
  v.metadata({ ref: 'OptimizersConfigDiff' }),
)

export type OptimizersConfigDiff = v.InferOutput<typeof OptimizersConfigDiffSchema>

export const StrictModeMultivectorSchema = v.pipe(
  v.partial(
    v.object({
      max_vectors: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max number of vectors in a multivector'),
      ),
    }),
  ),
  v.metadata({ ref: 'StrictModeMultivector' }),
)

export type StrictModeMultivector = v.InferOutput<typeof StrictModeMultivectorSchema>

export const StrictModeMultivectorConfigSchema = v.pipe(
  v.record(v.string(), StrictModeMultivectorSchema),
  v.metadata({ ref: 'StrictModeMultivectorConfig' }),
)

export type StrictModeMultivectorConfig = v.InferOutput<typeof StrictModeMultivectorConfigSchema>

export const StrictModeSparseSchema = v.pipe(
  v.partial(
    v.object({
      max_length: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max length of sparse vector'),
      ),
    }),
  ),
  v.metadata({ ref: 'StrictModeSparse' }),
)

export type StrictModeSparse = v.InferOutput<typeof StrictModeSparseSchema>

export const StrictModeSparseConfigSchema = v.pipe(
  v.record(v.string(), StrictModeSparseSchema),
  v.metadata({ ref: 'StrictModeSparseConfig' }),
)

export type StrictModeSparseConfig = v.InferOutput<typeof StrictModeSparseConfigSchema>

export const StrictModeConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether strict mode is enabled for a collection or not.'),
      ),
      max_query_limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description(
          "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
        ),
      ),
      max_timeout: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max allowed `timeout` parameter.'),
      ),
      unindexed_filtering_retrieve: v.pipe(
        v.nullable(v.boolean()),
        v.description('Allow usage of unindexed fields in retrieval based (e.g. search) filters.'),
      ),
      unindexed_filtering_update: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
        ),
      ),
      require_tenant_filter: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
        ),
      ),
      search_max_hnsw_ef: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max HNSW ef value allowed in search parameters.'),
      ),
      search_allow_exact: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether exact search is allowed.'),
      ),
      search_max_oversampling: v.pipe(
        v.nullable(v.number()),
        v.description('Max oversampling value allowed in search.'),
      ),
      upsert_max_batchsize: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max batchsize when upserting'),
      ),
      search_max_batchsize: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max batchsize when searching'),
      ),
      max_collection_vector_size_bytes: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max size of a collections vector storage in bytes, ignoring replicas.'),
      ),
      read_rate_limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max number of read operations per minute per replica'),
      ),
      write_rate_limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max number of write operations per minute per replica'),
      ),
      max_collection_payload_size_bytes: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max size of a collections payload storage in bytes'),
      ),
      max_points_count: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max number of points estimated in a collection'),
      ),
      filter_max_conditions: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max conditions a filter can have.'),
      ),
      condition_max_size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max size of a condition, eg. items in `MatchAny`.'),
      ),
      multivector_config: v.pipe(
        v.union([StrictModeMultivectorConfigSchema, v.nullable(v.any())]),
        v.description('Multivector strict mode configuration'),
      ),
      sparse_config: v.pipe(
        v.union([StrictModeSparseConfigSchema, v.nullable(v.any())]),
        v.description('Sparse vector strict mode configuration'),
      ),
      max_payload_index_count: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Max number of payload indexes in a collection'),
      ),
      max_resident_memory_percent: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        v.description(
          'Deprecated: use the node-wide quota config (`PUT /quotas`) instead, which caps the same resource for every collection. Scheduled for removal in 1.21.\n\nReject memory-consuming update operations (e.g. upsert, set payload) when the process resident memory exceeds this percentage of total system memory (or cgroup limit). Value in [1, 100]. Memory is a node-wide resource, so this only tightens the quota for one collection; it cannot lift it. Delete operations are not affected, so callers can still free memory.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'StrictModeConfig' }),
)

export type StrictModeConfig = v.InferOutput<typeof StrictModeConfigSchema>

export const CreateCollectionSchema = v.pipe(
  v.pipe(
    v.object({
      vectors: v.optional(VectorsConfigSchema),
      shard_number: v.pipe(
        v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
          ),
          null,
        ),
        v.description(
          'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
        ),
      ),
      sharding_method: v.pipe(
        v.optional(v.union([ShardingMethodSchema, v.nullable(v.any())]), null),
        v.description(
          'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
        ),
      ),
      replication_factor: v.pipe(
        v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
          ),
          null,
        ),
        v.description('Number of shards replicas. Default is 1 Minimum is 1'),
      ),
      write_consistency_factor: v.pipe(
        v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
          ),
          null,
        ),
        v.description(
          'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
        ),
      ),
      on_disk_payload: v.pipe(
        v.optional(v.nullable(v.boolean()), null),
        v.description(
          "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
        ),
        v.metadata({ deprecated: true }),
      ),
      payload: v.pipe(
        v.optional(v.union([PayloadStorageParamsSchema, v.nullable(v.any())]), null),
        v.description('Configuration of the payload storage'),
      ),
      id_tracker: v.pipe(
        v.optional(v.union([IdTrackerParamsSchema, v.nullable(v.any())]), null),
        v.description('Configuration of the point id tracker'),
      ),
      hnsw_config: v.optional(
        v.pipe(
          v.union([HnswConfigDiffSchema, v.nullable(v.any())]),
          v.description(
            'Custom params for HNSW index. If none - values from service configuration file are used.',
          ),
        ),
      ),
      wal_config: v.optional(
        v.pipe(
          v.union([WalConfigDiffSchema, v.nullable(v.any())]),
          v.description(
            'Custom params for WAL. If none - values from service configuration file are used.',
          ),
        ),
      ),
      optimizers_config: v.optional(
        v.pipe(
          v.union([OptimizersConfigDiffSchema, v.nullable(v.any())]),
          v.description(
            'Custom params for Optimizers.  If none - values from service configuration file are used.',
          ),
        ),
      ),
      quantization_config: v.pipe(
        v.optional(v.union([QuantizationConfigSchema, v.nullable(v.any())]), null),
        v.description('Quantization parameters. If none - quantization is disabled.'),
      ),
      sparse_vectors: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), SparseVectorParamsSchema)),
          v.description('Sparse vector data config.'),
        ),
      ),
      strict_mode_config: v.optional(
        v.pipe(
          v.union([StrictModeConfigSchema, v.nullable(v.any())]),
          v.description('Strict-mode config.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.union([PayloadSchema, v.nullable(v.any())]),
          v.description(
            'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
          ),
        ),
      ),
    }),
    v.description('Operation for creating new collection and (optionally) specify index params'),
  ),
  v.metadata({ ref: 'CreateCollection' }),
)

export type CreateCollection = v.InferOutput<typeof CreateCollectionSchema>

export const DisabledSchema = v.pipe(v.literal('Disabled'), v.metadata({ ref: 'Disabled' }))

export type Disabled = v.InferOutput<typeof DisabledSchema>

export const QuantizationConfigDiffSchema = v.pipe(
  v.union([
    ScalarQuantizationSchema,
    ProductQuantizationSchema,
    BinaryQuantizationSchema,
    TurboQuantizationSchema,
    DisabledSchema,
  ]),
  v.metadata({ ref: 'QuantizationConfigDiff' }),
)

export type QuantizationConfigDiff = v.InferOutput<typeof QuantizationConfigDiffSchema>

export const VectorParamsDiffSchema = v.pipe(
  v.partial(
    v.object({
      hnsw_config: v.pipe(
        v.union([HnswConfigDiffSchema, v.nullable(v.any())]),
        v.description('Update params for HNSW index. If empty object - it will be unset.'),
      ),
      quantization_config: v.pipe(
        v.union([QuantizationConfigDiffSchema, v.nullable(v.any())]),
        v.description('Update params for quantization. If none - it is left unchanged.'),
      ),
      on_disk: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency',
        ),
        v.metadata({ deprecated: true }),
      ),
      memory: v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VectorParamsDiff' }),
)

export type VectorParamsDiff = v.InferOutput<typeof VectorParamsDiffSchema>

export const VectorsConfigDiffSchema = v.pipe(
  v.pipe(
    v.record(v.string(), VectorParamsDiffSchema),
    v.description(
      'Vector update params for multiple vectors\n\n{ "vector_name": { "hnsw_config": { "m": 8 } } }',
    ),
  ),
  v.metadata({ ref: 'VectorsConfigDiff' }),
)

export type VectorsConfigDiff = v.InferOutput<typeof VectorsConfigDiffSchema>

export const CollectionParamsDiffSchema = v.pipe(
  v.object({
    replication_factor: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
        ),
        v.description('Number of replicas for each shard'),
      ),
    ),
    write_consistency_factor: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
        ),
        v.description(
          'Minimal number successful responses from replicas to consider operation successful',
        ),
      ),
    ),
    read_fan_out_factor: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
        ),
        v.description(
          'Fan-out every read request to these many additional remote nodes (and return first available response)',
        ),
      ),
    ),
    read_fan_out_delay_ms: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
        v.description('Delay in milliseconds before sending read requests to remote nodes'),
      ),
    ),
    on_disk_payload: v.pipe(
      v.optional(v.nullable(v.boolean()), null),
      v.description(
        "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.",
      ),
      v.metadata({ deprecated: true }),
    ),
    payload: v.optional(
      v.pipe(
        v.union([PayloadStorageParamsSchema, v.nullable(v.any())]),
        v.description('Update params of the payload storage. If none - it is left unchanged.'),
      ),
    ),
    id_tracker: v.optional(
      v.pipe(
        v.union([IdTrackerParamsSchema, v.nullable(v.any())]),
        v.description('Update params of the point id tracker. If none - it is left unchanged.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CollectionParamsDiff' }),
)

export type CollectionParamsDiff = v.InferOutput<typeof CollectionParamsDiffSchema>

export const SparseVectorsConfigSchema = v.pipe(
  v.record(v.string(), SparseVectorParamsSchema),
  v.metadata({ ref: 'SparseVectorsConfig' }),
)

export type SparseVectorsConfig = v.InferOutput<typeof SparseVectorsConfigSchema>

export const UpdateCollectionSchema = v.pipe(
  v.pipe(
    v.object({
      vectors: v.optional(
        v.pipe(
          v.union([VectorsConfigDiffSchema, v.nullable(v.any())]),
          v.description(
            'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
          ),
        ),
      ),
      optimizers_config: v.optional(
        v.pipe(
          v.union([OptimizersConfigDiffSchema, v.nullable(v.any())]),
          v.description(
            'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
          ),
        ),
      ),
      params: v.optional(
        v.pipe(
          v.union([CollectionParamsDiffSchema, v.nullable(v.any())]),
          v.description('Collection base params. If none - it is left unchanged.'),
        ),
      ),
      hnsw_config: v.optional(
        v.pipe(
          v.union([HnswConfigDiffSchema, v.nullable(v.any())]),
          v.description(
            'HNSW parameters to update for the collection index. If none - it is left unchanged.',
          ),
        ),
      ),
      quantization_config: v.pipe(
        v.optional(v.union([QuantizationConfigDiffSchema, v.nullable(v.any())]), null),
        v.description('Quantization parameters to update. If none - it is left unchanged.'),
      ),
      sparse_vectors: v.optional(
        v.pipe(
          v.union([SparseVectorsConfigSchema, v.nullable(v.any())]),
          v.description('Map of sparse vector data parameters to update for each sparse vector.'),
        ),
      ),
      strict_mode_config: v.optional(v.union([StrictModeConfigSchema, v.nullable(v.any())])),
      metadata: v.optional(
        v.pipe(
          v.union([PayloadSchema, v.nullable(v.any())]),
          v.description(
            'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
          ),
        ),
      ),
    }),
    v.description('Operation for updating parameters of the existing collection'),
  ),
  v.metadata({ ref: 'UpdateCollection' }),
)

export type UpdateCollection = v.InferOutput<typeof UpdateCollectionSchema>

export const CreateAliasSchema = v.pipe(
  v.pipe(
    v.object({ collection_name: v.string(), alias_name: v.string() }),
    v.description(
      'Create alternative name for a collection. Collection will be available under both names for search, retrieve,',
    ),
  ),
  v.metadata({ ref: 'CreateAlias' }),
)

export type CreateAlias = v.InferOutput<typeof CreateAliasSchema>

export const CreateAliasOperationSchema = v.pipe(
  v.object({ create_alias: CreateAliasSchema }),
  v.metadata({ ref: 'CreateAliasOperation' }),
)

export type CreateAliasOperation = v.InferOutput<typeof CreateAliasOperationSchema>

export const DeleteAliasSchema = v.pipe(
  v.pipe(v.object({ alias_name: v.string() }), v.description('Delete alias if exists')),
  v.metadata({ ref: 'DeleteAlias' }),
)

export type DeleteAlias = v.InferOutput<typeof DeleteAliasSchema>

export const DeleteAliasOperationSchema = v.pipe(
  v.pipe(v.object({ delete_alias: DeleteAliasSchema }), v.description('Delete alias if exists')),
  v.metadata({ ref: 'DeleteAliasOperation' }),
)

export type DeleteAliasOperation = v.InferOutput<typeof DeleteAliasOperationSchema>

export const RenameAliasSchema = v.pipe(
  v.pipe(
    v.object({ old_alias_name: v.string(), new_alias_name: v.string() }),
    v.description('Change alias to a new one'),
  ),
  v.metadata({ ref: 'RenameAlias' }),
)

export type RenameAlias = v.InferOutput<typeof RenameAliasSchema>

export const RenameAliasOperationSchema = v.pipe(
  v.pipe(v.object({ rename_alias: RenameAliasSchema }), v.description('Change alias to a new one')),
  v.metadata({ ref: 'RenameAliasOperation' }),
)

export type RenameAliasOperation = v.InferOutput<typeof RenameAliasOperationSchema>

export const AliasOperationsSchema = v.pipe(
  v.pipe(
    v.union([CreateAliasOperationSchema, DeleteAliasOperationSchema, RenameAliasOperationSchema]),
    v.description('Group of all the possible operations related to collection aliases'),
  ),
  v.metadata({ ref: 'AliasOperations' }),
)

export type AliasOperations = v.InferOutput<typeof AliasOperationsSchema>

export const ChangeAliasesOperationSchema = v.pipe(
  v.pipe(
    v.object({ actions: v.array(AliasOperationsSchema) }),
    v.description(
      'Operation for performing changes of collection aliases. Alias changes are atomic, meaning that no collection modifications can happen between alias operations.',
    ),
  ),
  v.metadata({ ref: 'ChangeAliasesOperation' }),
)

export type ChangeAliasesOperation = v.InferOutput<typeof ChangeAliasesOperationSchema>

export const PayloadFieldSchemaSchema = v.pipe(
  v.union([PayloadSchemaTypeSchema, PayloadSchemaParamsSchema]),
  v.metadata({ ref: 'PayloadFieldSchema' }),
)

export type PayloadFieldSchema = v.InferOutput<typeof PayloadFieldSchemaSchema>

export const CreateFieldIndexSchema = v.pipe(
  v.object({
    field_name: v.string(),
    field_schema: v.optional(v.union([PayloadFieldSchemaSchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'CreateFieldIndex' }),
)

export type CreateFieldIndex = v.InferOutput<typeof CreateFieldIndexSchema>

export const PointIdsListSchema = v.pipe(
  v.object({
    points: v.array(ExtendedPointIdSchema),
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'PointIdsList' }),
)

export type PointIdsList = v.InferOutput<typeof PointIdsListSchema>

export const FilterSelectorSchema = v.pipe(
  v.object({
    filter: FilterSchema,
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'FilterSelector' }),
)

export type FilterSelector = v.InferOutput<typeof FilterSelectorSchema>

export const PointsSelectorSchema = v.pipe(
  v.union([PointIdsListSchema, FilterSelectorSchema]),
  v.metadata({ ref: 'PointsSelector' }),
)

export type PointsSelector = v.InferOutput<typeof PointsSelectorSchema>

export const Bm25ConfigSchema = v.pipe(
  v.pipe(
    v.object({
      k: v.pipe(
        v.optional(v.number(), 1.2),
        v.description(
          'Controls term frequency saturation. Higher values mean term frequency has more impact. Default is 1.2',
        ),
      ),
      b: v.pipe(
        v.optional(v.number(), 0.75),
        v.description(
          'Controls document length normalization. Ranges from 0 (no normalization) to 1 (full normalization). Higher values mean longer documents have less impact. Default is 0.75.',
        ),
      ),
      avg_len: v.pipe(
        v.optional(v.number(), 256),
        v.description('Expected average document length in the collection. Default is 256.'),
      ),
      tokenizer: v.optional(TokenizerTypeSchema),
      language: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Defines which language to use for text preprocessing. This parameter is used to construct default stopwords filter and stemmer. To disable language-specific processing, set `stemmer` to `{"type": "none"}` and configure an empty stopword set. The legacy `"language": "none"` hack is deprecated and may be rejected in a future release. If not specified, English is assumed.',
          ),
        ),
      ),
      lowercase: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Lowercase the text before tokenization. Default is `true`.'),
        ),
      ),
      ascii_folding: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default is `false`.',
          ),
        ),
      ),
      stopwords: v.optional(
        v.pipe(
          v.union([StopwordsInterfaceSchema, v.nullable(v.any())]),
          v.description(
            'Configuration of the stopwords filter. Supports list of pre-defined languages and custom stopwords. Default: initialized for specified `language` or English if not specified.',
          ),
        ),
      ),
      stemmer: v.optional(
        v.pipe(
          v.union([StemmingAlgorithmSchema, v.nullable(v.any())]),
          v.description(
            'Configuration of the stemmer. Processes tokens to their root form. Default: initialized Snowball stemmer for specified `language` or English if not specified.',
          ),
        ),
      ),
      min_token_len: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Minimum token length to keep. If token is shorter than this, it will be discarded. Default is `None`, which means no minimum length.',
          ),
        ),
      ),
      max_token_len: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Maximum token length to keep. If token is longer than this, it will be discarded. Default is `None`, which means no maximum length.',
          ),
        ),
      ),
    }),
    v.description('Configuration of the local bm25 models.'),
  ),
  v.metadata({ ref: 'Bm25Config' }),
)

export type Bm25Config = v.InferOutput<typeof Bm25ConfigSchema>

export const DocumentOptionsSchema = v.pipe(
  v.pipe(
    v.union([v.any(), Bm25ConfigSchema]),
    v.description(
      'Option variants for text documents. Ether general-purpose options or BM25-specific options. BM25-specific will only take effect if the `qdrant/bm25` is specified as a model.',
    ),
  ),
  v.metadata({ ref: 'DocumentOptions' }),
)

export type DocumentOptions = v.InferOutput<typeof DocumentOptionsSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.object({
      text: v.pipe(
        v.string(),
        v.description(
          'Text of the document. This field will be used as input for the embedding model.',
        ),
        v.metadata({ examples: ['This is a document text'] }),
      ),
      model: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Name of the model used to generate the vector. List of available models depends on a provider.',
        ),
        v.metadata({ examples: ['jinaai/jina-embeddings-v2-base-en'] }),
      ),
      options: v.optional(
        v.pipe(
          v.union([DocumentOptionsSchema, v.nullable(v.any())]),
          v.description(
            'Additional options for the model, will be passed to the inference service as-is. See model cards for available options.',
          ),
        ),
      ),
    }),
    v.description(
      'WARN: Work-in-progress, unimplemented\n\nText document for embedding. Requires inference infrastructure, unimplemented.',
    ),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.object({
      image: v.pipe(
        v.any(),
        v.description('Image data: base64 encoded image or an URL'),
        v.metadata({ examples: ['https://example.com/image.jpg'] }),
      ),
      model: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Name of the model used to generate the vector. List of available models depends on a provider.',
        ),
        v.metadata({ examples: ['Qdrant/clip-ViT-B-32-vision'] }),
      ),
      options: v.optional(
        v.pipe(
          v.nullable(v.any()),
          v.description('Parameters for the model Values of the parameters are model-specific'),
        ),
      ),
    }),
    v.description(
      'WARN: Work-in-progress, unimplemented\n\nImage object for embedding. Requires inference infrastructure, unimplemented.',
    ),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const InferenceObjectSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(
        v.any(),
        v.description(
          'Arbitrary data, used as input for the embedding model. Used if the model requires more than one input or a custom input.',
        ),
      ),
      model: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Name of the model used to generate the vector. List of available models depends on a provider.',
        ),
        v.metadata({ examples: ['jinaai/jina-embeddings-v2-base-en'] }),
      ),
      options: v.optional(
        v.pipe(
          v.nullable(v.any()),
          v.description('Parameters for the model Values of the parameters are model-specific'),
        ),
      ),
    }),
    v.description(
      'WARN: Work-in-progress, unimplemented\n\nCustom object for embedding. Requires inference infrastructure, unimplemented.',
    ),
  ),
  v.metadata({ ref: 'InferenceObject' }),
)

export type InferenceObject = v.InferOutput<typeof InferenceObjectSchema>

export const VectorSchema = v.pipe(
  v.pipe(
    v.union([
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      SparseVectorSchema,
      v.array(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
      ),
      DocumentSchema,
      ImageSchema,
      InferenceObjectSchema,
    ]),
    v.description(
      'Vector Data Vectors can be described directly with values Or specified with source "objects" for inference',
    ),
  ),
  v.metadata({ ref: 'Vector' }),
)

export type Vector = v.InferOutput<typeof VectorSchema>

export const BatchVectorStructSchema = v.pipe(
  v.union([
    v.array(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
    ),
    v.array(
      v.array(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
      ),
    ),
    v.record(v.string(), v.array(VectorSchema)),
    v.array(DocumentSchema),
    v.array(ImageSchema),
    v.array(InferenceObjectSchema),
  ]),
  v.metadata({ ref: 'BatchVectorStruct' }),
)

export type BatchVectorStruct = v.InferOutput<typeof BatchVectorStructSchema>

export const BatchSchema = v.pipe(
  v.object({
    ids: v.array(ExtendedPointIdSchema),
    vectors: BatchVectorStructSchema,
    payloads: v.optional(v.nullable(v.array(v.union([PayloadSchema, v.nullable(v.any())])))),
  }),
  v.metadata({ ref: 'Batch' }),
)

export type Batch = v.InferOutput<typeof BatchSchema>

export const UpdateModeSchema = v.pipe(
  v.pipe(
    v.picklist(['upsert', 'insert_only', 'update_only']),
    v.description(
      'Defines the mode of the upsert operation\n\n* `upsert` - default mode, insert new points, update existing points * `insert_only` - only insert new points, do not update existing points * `update_only` - only update existing points, do not insert new points',
    ),
  ),
  v.metadata({ ref: 'UpdateMode' }),
)

export type UpdateMode = v.InferOutput<typeof UpdateModeSchema>

export const PointsBatchSchema = v.pipe(
  v.object({
    batch: BatchSchema,
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
    update_filter: v.optional(
      v.pipe(
        v.union([FilterSchema, v.nullable(v.any())]),
        v.description(
          "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
        ),
      ),
    ),
    update_mode: v.optional(
      v.pipe(
        v.union([UpdateModeSchema, v.nullable(v.any())]),
        v.description('Mode of the upsert operation: insert_only, upsert (default), update_only'),
      ),
    ),
  }),
  v.metadata({ ref: 'PointsBatch' }),
)

export type PointsBatch = v.InferOutput<typeof PointsBatchSchema>

export const VectorStructSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.metadata({ examples: [[0.875, 0.140625, 0.897599995136261]] }),
      ),
      v.pipe(
        v.array(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
        ),
        v.metadata({
          examples: [
            [
              [0.875, 0.140625, 0.11020000278949738],
              [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
              [0.6209999918937683, 0.42187801003456116, 0.9375],
            ],
          ],
        }),
      ),
      v.pipe(
        v.record(v.string(), VectorSchema),
        v.metadata({
          examples: [{ 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] }],
        }),
      ),
      DocumentSchema,
      ImageSchema,
      InferenceObjectSchema,
    ]),
    v.description('Full vector data per point separator with single and multiple vector modes'),
  ),
  v.metadata({ ref: 'VectorStruct' }),
)

export type VectorStruct = v.InferOutput<typeof VectorStructSchema>

export const PointStructSchema = v.pipe(
  v.object({
    id: ExtendedPointIdSchema,
    vector: VectorStructSchema,
    payload: v.optional(
      v.pipe(
        v.union([PayloadSchema, v.nullable(v.any())]),
        v.description('Payload values (optional)'),
      ),
    ),
  }),
  v.metadata({ ref: 'PointStruct' }),
)

export type PointStruct = v.InferOutput<typeof PointStructSchema>

export const PointsListSchema = v.pipe(
  v.object({
    points: v.array(PointStructSchema),
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
    update_filter: v.optional(
      v.pipe(
        v.union([FilterSchema, v.nullable(v.any())]),
        v.description(
          "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
        ),
      ),
    ),
    update_mode: v.optional(
      v.pipe(
        v.union([UpdateModeSchema, v.nullable(v.any())]),
        v.description('Mode of the upsert operation: insert_only, upsert (default), update_only'),
      ),
    ),
  }),
  v.metadata({ ref: 'PointsList' }),
)

export type PointsList = v.InferOutput<typeof PointsListSchema>

export const PointInsertOperationsSchema = v.pipe(
  v.union([PointsBatchSchema, PointsListSchema]),
  v.metadata({ ref: 'PointInsertOperations' }),
)

export type PointInsertOperations = v.InferOutput<typeof PointInsertOperationsSchema>

export const SetPayloadSchema = v.pipe(
  v.pipe(
    v.object({
      payload: PayloadSchema,
      points: v.optional(
        v.pipe(
          v.nullable(v.array(ExtendedPointIdSchema)),
          v.description('Assigns payload to each point in this list'),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.union([FilterSchema, v.nullable(v.any())]),
          v.description('Assigns payload to each point that satisfy this filter condition'),
        ),
      ),
      shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
      key: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Assigns payload to each point that satisfy this path of property'),
        ),
      ),
    }),
    v.description(
      'This data structure is used in API interface and applied across multiple shards',
    ),
  ),
  v.metadata({ ref: 'SetPayload' }),
)

export type SetPayload = v.InferOutput<typeof SetPayloadSchema>

export const DeletePayloadSchema = v.pipe(
  v.pipe(
    v.object({
      keys: v.pipe(
        v.array(v.string()),
        v.description('List of payload keys to remove from payload'),
      ),
      points: v.optional(
        v.pipe(
          v.nullable(v.array(ExtendedPointIdSchema)),
          v.description('Deletes values from each point in this list'),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.union([FilterSchema, v.nullable(v.any())]),
          v.description('Deletes values from points that satisfy this filter condition'),
        ),
      ),
      shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
    }),
    v.description(
      'This data structure is used in API interface and applied across multiple shards',
    ),
  ),
  v.metadata({ ref: 'DeletePayload' }),
)

export type DeletePayload = v.InferOutput<typeof DeletePayloadSchema>

export const PeerInfoSchema = v.pipe(
  v.pipe(v.object({ uri: v.string() }), v.description('Information of a peer in the cluster')),
  v.metadata({ ref: 'PeerInfo' }),
)

export type PeerInfo = v.InferOutput<typeof PeerInfoSchema>

export const StateRoleSchema = v.pipe(
  v.pipe(
    v.picklist(['Follower', 'Candidate', 'Leader', 'PreCandidate']),
    v.description('Role of the peer in the consensus'),
  ),
  v.metadata({ ref: 'StateRole' }),
)

export type StateRole = v.InferOutput<typeof StateRoleSchema>

export const RaftInfoSchema = v.pipe(
  v.pipe(
    v.object({
      term: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description(
          'Raft divides time into terms of arbitrary length, each beginning with an election. If a candidate wins the election, it remains the leader for the rest of the term. The term number increases monotonically. Each server stores the current term number which is also exchanged in every communication.',
        ),
      ),
      commit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description(
          'The index of the latest committed (finalized) operation that this peer is aware of.',
        ),
      ),
      pending_operations: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of consensus operations pending to be applied on this peer'),
      ),
      leader: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
          ),
          v.description('Leader of the current term'),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.union([StateRoleSchema, v.nullable(v.any())]),
          v.description('Role of this peer in the current term'),
        ),
      ),
      is_voter: v.pipe(v.boolean(), v.description('Is this peer a voter or a learner')),
    }),
    v.description('Summary information about the current raft state'),
  ),
  v.metadata({ ref: 'RaftInfo' }),
)

export type RaftInfo = v.InferOutput<typeof RaftInfoSchema>

export const ConsensusThreadStatusSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        consensus_thread_status: v.literal('working'),
        last_update: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
      v.object({ consensus_thread_status: v.literal('stopped') }),
      v.object({ consensus_thread_status: v.literal('stopped_with_err'), err: v.string() }),
    ]),
    v.description('Information about current consensus thread status'),
  ),
  v.metadata({ ref: 'ConsensusThreadStatus' }),
)

export type ConsensusThreadStatus = v.InferOutput<typeof ConsensusThreadStatusSchema>

export const MessageSendErrorsSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.pipe(v.number(), v.integer(), v.minValue(0)),
      latest_error: v.optional(v.nullable(v.string())),
      latest_error_timestamp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Timestamp of the latest error'),
        ),
      ),
    }),
    v.description('Message send failures for a particular peer'),
  ),
  v.metadata({ ref: 'MessageSendErrors' }),
)

export type MessageSendErrors = v.InferOutput<typeof MessageSendErrorsSchema>

export const ClusterStatusSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({ status: v.literal('disabled') }),
      v.pipe(
        v.object({
          status: v.literal('enabled'),
          peer_id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('ID of this peer'),
          ),
          peers: v.pipe(
            v.record(v.string(), PeerInfoSchema),
            v.description('Peers composition of the cluster with main information'),
          ),
          raft_info: RaftInfoSchema,
          consensus_thread_status: ConsensusThreadStatusSchema,
          message_send_failures: v.pipe(
            v.record(v.string(), MessageSendErrorsSchema),
            v.description(
              'Consequent failures of message send operations in consensus by peer address. On the first success to send to that peer - entry is removed from this hashmap.',
            ),
          ),
        }),
        v.description('Description of enabled cluster'),
      ),
    ]),
    v.description('Information about current cluster status and structure'),
  ),
  v.metadata({ ref: 'ClusterStatus' }),
)

export type ClusterStatus = v.InferOutput<typeof ClusterStatusSchema>

export const SnapshotDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      creation_time: v.optional(v.nullable(v.string())),
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      checksum: v.optional(v.nullable(v.string())),
    }),
    v.metadata({
      examples: [
        {
          name: 'my-collection-3766212330831337-2024-07-22-08-31-55.snapshot',
          creation_time: '2022-08-04T10:49:10',
          size: 1000000,
          checksum: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SnapshotDescription' }),
)

export type SnapshotDescription = v.InferOutput<typeof SnapshotDescriptionSchema>

export const CountRequestSchema = v.pipe(
  v.pipe(
    v.object({
      shard_key: v.optional(
        v.pipe(
          v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
          v.description(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.union([FilterSchema, v.nullable(v.any())]),
          v.description('Look only for points which satisfies this conditions'),
        ),
      ),
      exact: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
        ),
      ),
    }),
    v.description(
      'Count Request Counts the number of points which satisfy the given filter. If filter is not provided, the count of all points in the collection will be returned.',
    ),
  ),
  v.metadata({ ref: 'CountRequest' }),
)

export type CountRequest = v.InferOutput<typeof CountRequestSchema>

export const CountResultSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of points which satisfy the conditions'),
    ),
  }),
  v.metadata({ ref: 'CountResult' }),
)

export type CountResult = v.InferOutput<typeof CountResultSchema>

export const ReplicaStateSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('State of the single shard within a replica set.'),
  ),
  v.metadata({ ref: 'ReplicaState' }),
)

export type ReplicaState = v.InferOutput<typeof ReplicaStateSchema>

export const LocalShardInfoSchema = v.pipe(
  v.object({
    shard_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
      v.description('Local shard id'),
    ),
    shard_key: v.optional(
      v.pipe(
        v.union([ShardKeySchema, v.nullable(v.any())]),
        v.description('User-defined sharding key'),
      ),
    ),
    points_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of points in the shard'),
    ),
    state: ReplicaStateSchema,
  }),
  v.metadata({ ref: 'LocalShardInfo' }),
)

export type LocalShardInfo = v.InferOutput<typeof LocalShardInfoSchema>

export const RemoteShardInfoSchema = v.pipe(
  v.object({
    shard_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
      v.description('Remote shard id'),
    ),
    shard_key: v.optional(
      v.pipe(
        v.union([ShardKeySchema, v.nullable(v.any())]),
        v.description('User-defined sharding key'),
      ),
    ),
    peer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.description('Remote peer id'),
    ),
    state: ReplicaStateSchema,
  }),
  v.metadata({ ref: 'RemoteShardInfo' }),
)

export type RemoteShardInfo = v.InferOutput<typeof RemoteShardInfoSchema>

export const ShardTransferMethodSchema = v.pipe(
  v.pipe(
    v.picklist(['stream_records', 'snapshot', 'wal_delta', 'resharding_stream_records']),
    v.description(
      'Methods for transferring a shard from one node to another.\n\n- `stream_records` - Stream all shard records in batches until the whole shard is transferred.\n\n- `snapshot` - Snapshot the shard, transfer and restore it on the receiver.\n\n- `wal_delta` - Attempt to transfer shard difference by WAL delta.\n\n- `resharding_stream_records` - Shard transfer for resharding: stream all records in batches until all points are transferred.',
    ),
  ),
  v.metadata({ ref: 'ShardTransferMethod' }),
)

export type ShardTransferMethod = v.InferOutput<typeof ShardTransferMethodSchema>

export const ShardTransferInfoSchema = v.pipe(
  v.object({
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    to_shard_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
        ),
        v.description(
          'Target shard ID if different than source shard ID\n\nUsed exclusively with `ReshardingStreamRecords` transfer method.',
        ),
      ),
    ),
    from: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.description('Source peer id'),
    ),
    to: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.description('Destination peer id'),
    ),
    sync: v.pipe(
      v.boolean(),
      v.description(
        'If `true` transfer is a synchronization of a replicas If `false` transfer is a moving of a shard from one peer to another',
      ),
    ),
    method: v.optional(v.union([ShardTransferMethodSchema, v.nullable(v.any())])),
    comment: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A human-readable report of the transfer progress. Available only on the source peer, and on the target peer during snapshot recovery.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ShardTransferInfo' }),
)

export type ShardTransferInfo = v.InferOutput<typeof ShardTransferInfoSchema>

export const ReshardingDirectionSchema = v.pipe(
  v.pipe(
    v.picklist(['up', 'down']),
    v.description(
      'Resharding direction, scale up or down in number of shards\n\n- `up` - Scale up, add a new shard\n\n- `down` - Scale down, remove a shard',
    ),
  ),
  v.metadata({ ref: 'ReshardingDirection' }),
)

export type ReshardingDirection = v.InferOutput<typeof ReshardingDirectionSchema>

export const ReshardingInfoSchema = v.pipe(
  v.object({
    direction: ReshardingDirectionSchema,
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    shard_key: v.optional(v.union([ShardKeySchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'ReshardingInfo' }),
)

export type ReshardingInfo = v.InferOutput<typeof ReshardingInfoSchema>

export const CollectionClusterInfoSchema = v.pipe(
  v.pipe(
    v.object({
      peer_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
        v.description('ID of this peer'),
      ),
      shard_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Total number of shards'),
      ),
      local_shards: v.pipe(v.array(LocalShardInfoSchema), v.description('Local shards')),
      remote_shards: v.pipe(v.array(RemoteShardInfoSchema), v.description('Remote shards')),
      shard_transfers: v.pipe(v.array(ShardTransferInfoSchema), v.description('Shard transfers')),
      resharding_operations: v.optional(
        v.pipe(v.nullable(v.array(ReshardingInfoSchema)), v.description('Resharding operations')),
      ),
    }),
    v.description('Current clustering distribution for the collection'),
  ),
  v.metadata({ ref: 'CollectionClusterInfo' }),
)

export type CollectionClusterInfo = v.InferOutput<typeof CollectionClusterInfoSchema>

export const AppFeaturesTelemetrySchema = v.pipe(
  v.object({
    debug: v.boolean(),
    service_debug_feature: v.boolean(),
    recovery_mode: v.boolean(),
    gpu: v.boolean(),
    rocksdb: v.boolean(),
    staging: v.boolean(),
  }),
  v.metadata({ ref: 'AppFeaturesTelemetry' }),
)

export type AppFeaturesTelemetry = v.InferOutput<typeof AppFeaturesTelemetrySchema>

export const FeatureFlagsSchema = v.pipe(
  v.object({
    all: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Magic feature flag that enables all features.\n\nNote that this will only be applied to all flags when passed into [`init_feature_flags`].',
      ),
    ),
    incremental_hnsw_building: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Use incremental HNSW building.\n\nEnabled by default in Qdrant 1.14.1.'),
    ),
    appendable_quantization: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Use appendable quantization in appendable plain segments.\n\nEnabled by default in Qdrant 1.16.0.',
      ),
    ),
    single_file_mmap_vector_storage: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Use single-file mmap in-ram vector storage (InRamMmap)\n\nEnabled by default in Qdrant 1.18.3+',
      ),
    ),
    async_payload_storage: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Allow the io_uring-based payload storage implementation. When disabled, io_uring payload storage is *never* used. When enabled, payload storage backend is decided based on `storage.performance.io_uring` option and payload storage type.',
      ),
    ),
    async_hnsw_graph: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Allow the batched io_uring-based HNSW graph search. When disabled, the HNSW graph is *never* opened on io_uring. When enabled, the graph backend is decided based on `storage.performance.io_uring` option and links placement.',
      ),
    ),
    write_segment_manifest: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Write a segment manifest (`segments_manifest.json`, next to the `segments/` directory) listing the shard's segments and their state, so out-of-process readers can discover segments without scanning the filesystem.",
      ),
    ),
    append_only_mutations: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Build new segments in append-only mode: in-place point mutations become clone-and-tombstone appends instead. Intended for testing the append-only storage path.',
      ),
    ),
    compact_bitmask: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Persist write-once bitmasks in the compact `StoredBitmask` format instead of raw dense bitslices. Only gates writing: both formats are always readable.',
      ),
    ),
    append_only_storages: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Create Blobstore-backed storages (payload storage, appendable field indexes, sparse vectors) in the append-only Logstore mode. Gates creation only: an existing storage keeps its persisted mode, and both modes are always readable.\n\nImplies [`Self::append_only_mutations`], enforced by [`init_feature_flags`].',
      ),
    ),
    compact_logstore_tracker: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'In non-appendable segments built by the optimizer, store the tracker of an append-only payload storage in the compacted format: read into RAM whole on open instead of one lookup per value. Only has an effect together with [`Self::append_only_storages`]. Gates creation only: both formats are always readable.',
      ),
    ),
    transfer_raw_points: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Transfer points as storage-native bytes (raw points), for every collection rather than only those whose vector storage would lose precision in a decode-encode round-trip (TurboQuant).\n\nRead on the sending side only, where the transfer batch is prepared: nodes accept raw points regardless.',
      ),
    ),
    transfer_raw_payloads: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Send the payload of a raw point as the byte blob it is stored as, so the sending node does not parse it and neither node builds a protobuf value tree for it. The receiving node still parses the blob, once, when the operation is applied. Only has an effect on points transferred raw, see [`Self::transfer_raw_points`].\n\nRead on the sending side only: nodes accept raw payloads regardless.',
      ),
    ),
    combined_vector_storage: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When `hnsw_config.inline_storage` enabled, use the `GraphInline` vector storage (aka inline-storage without standalone vector storage) for new segments.\n\nExisting `GraphInline` segments are always readable, regardless of this flag.',
      ),
    ),
    versioned_deletes: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Record the version of every delete, in formats older readers cannot parse: versioned delete entries in appendable mappings logs, and a delete log next to the deleted mask of immutable segments, which takes their deletes in place of the mask. Followers use the versions to never apply the delete of a moved point before they see its new copy. Gates writing only: both formats are always read, and the deletes of an immutable segment are the union of its mask and its log.',
      ),
    ),
    pipnn_graph_building: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Build the main HNSW graph of large segments with PiPNN instead of inserting point by point. When disabled, PiPNN is *never* used and graphs are built with HNSW, whatever the `indexing_algorithm` of the HNSW config. When enabled, the `auto` algorithm uses PiPNN where it applies: segments that are large enough, have no older graph to build from, and whose vectors support it. Only changes how graphs are built: the resulting graph has the same format either way.\n\nDisabled by default.',
      ),
    ),
    serverless_compatible: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Serverless-compatible deployment mode. Implies [`Self::write_segment_manifest`], [`Self::append_only_mutations`], [`Self::compact_bitmask`], [`Self::append_only_storages`], [`Self::compact_logstore_tracker`] and [`Self::versioned_deletes`].\n\nNote that this will only be applied when passed into [`init_feature_flags`].',
      ),
    ),
  }),
  v.metadata({ ref: 'FeatureFlags' }),
)

export type FeatureFlags = v.InferOutput<typeof FeatureFlagsSchema>

export const LowMemoryModeSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.literal('disabled'),
        v.description('No special handling. Every component loads as persisted.'),
      ),
      v.pipe(
        v.literal('no_resident'),
        v.description(
          'Load RAM-friendly components as their on-disk variants where possible:\n\n* Quantization is loaded as if `always_ram = false`. * Payload field indexes are loaded as if `on_disk = true`. * Payload storage is loaded as the mmap variant (lazy populate).',
        ),
      ),
      v.pipe(
        v.literal('no_populate'),
        v.description(
          'Same as [`LowMemoryMode::NoResident`], plus mmap page population is skipped on load (for original vectors, HNSW graph and payload storage).',
        ),
      ),
    ]),
    v.description(
      'Controls how segments are loaded on startup to reduce memory pressure.\n\nConfigured via `storage.low_memory_mode` in the configuration file.\n\nThis setting only affects *loading* — it never modifies the persisted configuration of any segment. The same data directory will behave differently depending on how this mode is set at startup, which makes it safe to toggle for recovery from out-of-memory crash loops.',
    ),
  ),
  v.metadata({ ref: 'LowMemoryMode' }),
)

export type LowMemoryMode = v.InferOutput<typeof LowMemoryModeSchema>

export const HnswGlobalConfigSchema = v.pipe(
  v.object({
    healing_threshold: v.pipe(
      v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.3),
      v.description(
        'Enable HNSW healing if the ratio of missing points is no more than this value. To disable healing completely, set this value to `0.0`.',
      ),
    ),
  }),
  v.metadata({ ref: 'HnswGlobalConfig' }),
)

export type HnswGlobalConfig = v.InferOutput<typeof HnswGlobalConfigSchema>

export const ContainerRuntimeSchema = v.pipe(
  v.pipe(
    v.picklist(['none', 'docker', 'kubernetes', 'other']),
    v.description('Container runtime Qdrant is running under (`none` if bare metal).'),
  ),
  v.metadata({ ref: 'ContainerRuntime' }),
)

export type ContainerRuntime = v.InferOutput<typeof ContainerRuntimeSchema>

export const CpuEndianSchema = v.pipe(
  v.picklist(['little', 'big', 'other']),
  v.metadata({ ref: 'CpuEndian' }),
)

export type CpuEndian = v.InferOutput<typeof CpuEndianSchema>

export const GpuDeviceTelemetrySchema = v.pipe(
  v.object({ name: v.string() }),
  v.metadata({ ref: 'GpuDeviceTelemetry' }),
)

export type GpuDeviceTelemetry = v.InferOutput<typeof GpuDeviceTelemetrySchema>

export const RunningEnvironmentTelemetrySchema = v.pipe(
  v.object({
    distribution: v.optional(v.nullable(v.string())),
    distribution_version: v.optional(v.nullable(v.string())),
    is_docker: v.boolean(),
    container_runtime: ContainerRuntimeSchema,
    cores: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    cpu_cores_used: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'Average number of CPU cores used by this process over roughly the last two seconds. `None` on unsupported platforms, before two samples are collected, or on transient failures reading process CPU time.',
        ),
      ),
    ),
    ram_size: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Effective total memory for this process in KiB (cgroup limit or host RAM).'),
      ),
    ),
    disk_size: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          "Size in KiB of the filesystem hosting Qdrant's /storage path (if not available, fallback to host disk size)",
        ),
      ),
    ),
    cpu_flags: v.string(),
    cpu_endian: v.optional(v.union([CpuEndianSchema, v.nullable(v.any())])),
    gpu_devices: v.optional(v.nullable(v.array(GpuDeviceTelemetrySchema))),
  }),
  v.metadata({ ref: 'RunningEnvironmentTelemetry' }),
)

export type RunningEnvironmentTelemetry = v.InferOutput<typeof RunningEnvironmentTelemetrySchema>

export const AuditTelemetrySchema = v.pipe(
  v.object({
    dir: v.string(),
    rotation: v.string(),
    max_log_files: v.pipe(v.number(), v.integer(), v.minValue(0)),
    trust_forwarded_headers: v.boolean(),
    log_api: v.boolean(),
    output: v.string(),
    dir_size_bytes: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
  }),
  v.metadata({ ref: 'AuditTelemetry' }),
)

export type AuditTelemetry = v.InferOutput<typeof AuditTelemetrySchema>

export const AppBuildTelemetrySchema = v.pipe(
  v.object({
    name: v.string(),
    version: v.string(),
    features: v.optional(v.union([AppFeaturesTelemetrySchema, v.nullable(v.any())])),
    runtime_features: v.optional(v.union([FeatureFlagsSchema, v.nullable(v.any())])),
    low_memory_mode: v.optional(v.union([LowMemoryModeSchema, v.nullable(v.any())])),
    hnsw_global_config: v.optional(v.union([HnswGlobalConfigSchema, v.nullable(v.any())])),
    system: v.optional(v.union([RunningEnvironmentTelemetrySchema, v.nullable(v.any())])),
    jwt_rbac: v.optional(v.nullable(v.boolean())),
    hide_jwt_dashboard: v.optional(v.nullable(v.boolean())),
    audit: v.optional(v.union([AuditTelemetrySchema, v.nullable(v.any())])),
    startup: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'AppBuildTelemetry' }),
)

export type AppBuildTelemetry = v.InferOutput<typeof AppBuildTelemetrySchema>

export const CollectionConfigTelemetrySchema = v.pipe(
  v.object({
    params: CollectionParamsSchema,
    hnsw_config: HnswConfigSchema,
    optimizer_config: OptimizersConfigSchema,
    wal_config: WalConfigSchema,
    quantization_config: v.optional(v.union([QuantizationConfigSchema, v.nullable(v.any())]), null),
    strict_mode_config: v.optional(v.union([StrictModeConfigOutputSchema, v.nullable(v.any())])),
    uuid: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      null,
    ),
    metadata: v.optional(
      v.pipe(
        v.union([PayloadSchema, v.nullable(v.any())]),
        v.description('Arbitrary JSON metadata for the collection'),
      ),
    ),
  }),
  v.metadata({ ref: 'CollectionConfigTelemetry' }),
)

export type CollectionConfigTelemetry = v.InferOutput<typeof CollectionConfigTelemetrySchema>

export const ShardStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['green', 'yellow', 'grey', 'red']),
    v.description(
      "Current state of the shard (supports same states as the collection)\n\n`Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
    ),
  ),
  v.metadata({ ref: 'ShardStatus' }),
)

export type ShardStatus = v.InferOutput<typeof ShardStatusSchema>

export const SegmentTypeSchema = v.pipe(
  v.pipe(v.picklist(['plain', 'indexed', 'special']), v.description('Type of segment')),
  v.metadata({ ref: 'SegmentType' }),
)

export type SegmentType = v.InferOutput<typeof SegmentTypeSchema>

export const IoBackendSchema = v.pipe(
  v.pipe(
    v.picklist(['mmap', 'io_uring']),
    v.description(
      'Universal I/O backend that is used to read files.\n\nDecided when the component is opened based on `storage.performance.io_uring` option, component memory placement and kernel io_uring support.\n\nOptions:\n\n* `Mmap` - Reads are served by the page cache through a memory mapping.\n\n* `IoUring` - Reads are submitted to the kernel with io_uring.',
    ),
  ),
  v.metadata({ ref: 'IoBackend' }),
)

export type IoBackend = v.InferOutput<typeof IoBackendSchema>

export const VectorDataInfoSchema = v.pipe(
  v.object({
    num_vectors: v.pipe(v.number(), v.integer(), v.minValue(0)),
    num_indexed_vectors: v.pipe(v.number(), v.integer(), v.minValue(0)),
    num_deleted_vectors: v.pipe(v.number(), v.integer(), v.minValue(0)),
    io_backend: v.optional(
      v.pipe(
        v.union([IoBackendSchema, v.nullable(v.any())]),
        v.description(
          'Universal I/O backend that this vector storage reads files with. Absent if vector storage does not support configurable backends or only supports a single backend type.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'VectorDataInfo' }),
)

export type VectorDataInfo = v.InferOutput<typeof VectorDataInfoSchema>

export const SegmentInfoSchema = v.pipe(
  v.pipe(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      segment_type: SegmentTypeSchema,
      num_vectors: v.pipe(v.number(), v.integer(), v.minValue(0)),
      num_points: v.pipe(v.number(), v.integer(), v.minValue(0)),
      num_deferred_points: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      num_deleted_deferred_points: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      ),
      num_indexed_vectors: v.pipe(v.number(), v.integer(), v.minValue(0)),
      num_deleted_vectors: v.pipe(v.number(), v.integer(), v.minValue(0)),
      vectors_size_bytes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
        ),
      ),
      payloads_size_bytes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('An estimation of the effective amount of bytes used for payloads'),
      ),
      ram_usage_bytes: v.pipe(v.number(), v.integer(), v.minValue(0)),
      disk_usage_bytes: v.pipe(v.number(), v.integer(), v.minValue(0)),
      is_appendable: v.boolean(),
      index_schema: v.record(v.string(), PayloadIndexInfoSchema),
      vector_data: v.record(v.string(), VectorDataInfoSchema),
      payload_storage_io_backend: v.optional(
        v.pipe(
          v.union([IoBackendSchema, v.nullable(v.any())]),
          v.description(
            'Universal I/O backend that payload storage reads files with. Absent if payload storage does not support configurable backends or only supports a single backend type.',
          ),
        ),
      ),
      deferred_internal_id: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          ),
          v.description(
            'Internal ID from which points are deferred (hidden from reads). Only set for appendable segments.',
          ),
        ),
      ),
    }),
    v.description('Aggregated information about segment'),
  ),
  v.metadata({ ref: 'SegmentInfo' }),
)

export type SegmentInfo = v.InferOutput<typeof SegmentInfoSchema>

export const VectorStorageTypeSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.literal('Memory'),
        v.description(
          'Storage in memory (RAM)\n\nWill be very fast at the cost of consuming a lot of memory.',
        ),
      ),
      v.pipe(
        v.literal('Mmap'),
        v.description(
          'Storage in mmap file, not appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
        ),
      ),
      v.pipe(
        v.literal('ChunkedMmap'),
        v.description(
          'Storage in chunked mmap files, appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
        ),
      ),
      v.pipe(
        v.literal('InRamChunkedMmap'),
        v.description(
          'Same as `ChunkedMmap`, but vectors are forced to be locked in RAM In this way we avoid cold requests to disk, but risk to run out of memory',
        ),
      ),
      v.pipe(
        v.literal('InRamMmap'),
        v.description('Storage in a single mmap file, not appendable Pre-fetched into RAM on load'),
      ),
      v.pipe(
        v.literal('GraphInline'),
        v.description(
          'Vectors are inlined in the HNSW links file, not in a dedicated storage. Not appendable.',
        ),
      ),
    ]),
    v.description('Storage types for vectors'),
  ),
  v.metadata({ ref: 'VectorStorageType' }),
)

export type VectorStorageType = v.InferOutput<typeof VectorStorageTypeSchema>

export const IndexesSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({ type: v.literal('plain'), options: v.object({}) }),
        v.description(
          'Do not use any index, scan whole vector collection during search. Guarantee 100% precision, but may be time consuming on large collections.',
        ),
      ),
      v.pipe(
        v.object({ type: v.literal('hnsw'), options: HnswConfigSchema }),
        v.description(
          'Use filterable HNSW index for approximate search. Is very fast even on a very huge collections, but require additional space to store index and additional time to build it.',
        ),
      ),
    ]),
    v.description('Vector index configuration'),
  ),
  v.metadata({ ref: 'Indexes' }),
)

export type Indexes = v.InferOutput<typeof IndexesSchema>

export const VectorStorageDatatypeSchema = v.pipe(
  v.pipe(
    v.picklist(['float32', 'float16', 'uint8', 'turbo4', 'turbo8', 'turbo16']),
    v.description('Storage types for vectors'),
  ),
  v.metadata({ ref: 'VectorStorageDatatype' }),
)

export type VectorStorageDatatype = v.InferOutput<typeof VectorStorageDatatypeSchema>

export const VectorDataConfigSchema = v.pipe(
  v.pipe(
    v.object({
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Size/dimensionality of the vectors used'),
      ),
      distance: DistanceSchema,
      storage_type: VectorStorageTypeSchema,
      index: IndexesSchema,
      quantization_config: v.optional(
        v.pipe(
          v.union([QuantizationConfigSchema, v.nullable(v.any())]),
          v.description('Vector specific quantization config that overrides collection config'),
        ),
      ),
      multivector_config: v.optional(
        v.pipe(
          v.union([MultiVectorConfigSchema, v.nullable(v.any())]),
          v.description('Vector specific configuration to enable multiple vectors per point'),
        ),
      ),
      datatype: v.optional(
        v.pipe(
          v.union([VectorStorageDatatypeSchema, v.nullable(v.any())]),
          v.description('Vector specific configuration to set specific storage element type'),
        ),
      ),
    }),
    v.description('Config of single vector data storage'),
  ),
  v.metadata({ ref: 'VectorDataConfig' }),
)

export type VectorDataConfig = v.InferOutput<typeof VectorDataConfigSchema>

export const SparseIndexTypeSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.literal('MutableRam'), v.description('Mutable RAM sparse index')),
      v.pipe(v.literal('ImmutableRam'), v.description('Immutable RAM sparse index')),
      v.pipe(v.literal('Mmap'), v.description('Mmap sparse index')),
    ]),
    v.description('Sparse index types'),
  ),
  v.metadata({ ref: 'SparseIndexType' }),
)

export type SparseIndexType = v.InferOutput<typeof SparseIndexTypeSchema>

export const SparseIndexConfigSchema = v.pipe(
  v.pipe(
    v.object({
      full_scan_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
          ),
        ),
      ),
      index_type: SparseIndexTypeSchema,
      datatype: v.optional(
        v.pipe(
          v.union([VectorStorageDatatypeSchema, v.nullable(v.any())]),
          v.description('Datatype used to store weights in the index.'),
        ),
      ),
      memory: v.optional(
        v.pipe(
          v.union([MemorySchema, v.nullable(v.any())]),
          v.description(
            'Requested memory placement of the index.\n\nThe structural decision is carried by `index_type`; this field additionally distinguishes `cold` from `cached` for the mmap index variant.',
          ),
        ),
      ),
    }),
    v.description('Configuration for sparse inverted index.'),
  ),
  v.metadata({ ref: 'SparseIndexConfig' }),
)

export type SparseIndexConfig = v.InferOutput<typeof SparseIndexConfigSchema>

export const SparseVectorStorageTypeSchema = v.pipe(
  v.union([v.pipe(v.literal('mmap'), v.description('Storage in memory maps (gridstore storage)'))]),
  v.metadata({ ref: 'SparseVectorStorageType' }),
)

export type SparseVectorStorageType = v.InferOutput<typeof SparseVectorStorageTypeSchema>

export const SparseVectorDataConfigSchema = v.pipe(
  v.pipe(
    v.object({
      index: SparseIndexConfigSchema,
      storage_type: v.optional(SparseVectorStorageTypeSchema),
      modifier: v.optional(
        v.pipe(
          v.union([ModifierSchema, v.nullable(v.any())]),
          v.description(
            'Configures addition value modifications for sparse vectors. Default: none',
          ),
        ),
      ),
    }),
    v.description('Config of single sparse vector data storage'),
  ),
  v.metadata({ ref: 'SparseVectorDataConfig' }),
)

export type SparseVectorDataConfig = v.InferOutput<typeof SparseVectorDataConfigSchema>

export const PayloadStorageTypeSchema = v.pipe(
  v.pipe(
    v.union([v.object({ type: v.literal('mmap') }), v.object({ type: v.literal('in_ram_mmap') })]),
    v.description('Type of payload storage'),
  ),
  v.metadata({ ref: 'PayloadStorageType' }),
)

export type PayloadStorageType = v.InferOutput<typeof PayloadStorageTypeSchema>

export const SegmentConfigSchema = v.pipe(
  v.object({
    vector_data: v.optional(v.record(v.string(), VectorDataConfigSchema), {}),
    sparse_vector_data: v.optional(v.record(v.string(), SparseVectorDataConfigSchema)),
    payload_storage_type: PayloadStorageTypeSchema,
    id_tracker_memory: v.optional(
      v.pipe(
        v.union([MemorySchema, v.nullable(v.any())]),
        v.description(
          'Memory placement of the id tracker in non-appendable segments. Unset means the deployment default: `cold` in serverless-compatible mode, `pinned` otherwise.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SegmentConfig' }),
)

export type SegmentConfig = v.InferOutput<typeof SegmentConfigSchema>

export const OperationDurationStatisticsSchema = v.pipe(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    fail_count: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    avg_duration_micros: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'The average time taken by 128 latest operations, calculated as a weighted mean.',
        ),
      ),
    ),
    min_duration_micros: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('The minimum duration of the operations across all the measurements.'),
      ),
    ),
    max_duration_micros: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('The maximum duration of the operations across all the measurements.'),
      ),
    ),
    total_duration_micros: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
        v.description('The total duration of all operations in microseconds.'),
      ),
    ),
    last_responded: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OperationDurationStatistics' }),
)

export type OperationDurationStatistics = v.InferOutput<typeof OperationDurationStatisticsSchema>

export const VectorIndexSearchesTelemetrySchema = v.pipe(
  v.object({
    index_name: v.optional(v.nullable(v.string())),
    unfiltered_plain: OperationDurationStatisticsSchema,
    unfiltered_hnsw: OperationDurationStatisticsSchema,
    unfiltered_sparse: OperationDurationStatisticsSchema,
    filtered_plain: OperationDurationStatisticsSchema,
    filtered_small_cardinality: OperationDurationStatisticsSchema,
    filtered_large_cardinality: OperationDurationStatisticsSchema,
    filtered_acorn: v.optional(OperationDurationStatisticsSchema),
    filtered_exact: OperationDurationStatisticsSchema,
    filtered_sparse: OperationDurationStatisticsSchema,
    unfiltered_exact: OperationDurationStatisticsSchema,
  }),
  v.metadata({ ref: 'VectorIndexSearchesTelemetry' }),
)

export type VectorIndexSearchesTelemetry = v.InferOutput<typeof VectorIndexSearchesTelemetrySchema>

export const PayloadIndexTelemetrySchema = v.pipe(
  v.object({
    field_name: v.optional(v.nullable(v.string())),
    index_type: v.string(),
    points_values_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The amount of values indexed for all points.'),
    ),
    points_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The amount of points that have at least one value indexed.'),
    ),
    histogram_bucket_size: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
  }),
  v.metadata({ ref: 'PayloadIndexTelemetry' }),
)

export type PayloadIndexTelemetry = v.InferOutput<typeof PayloadIndexTelemetrySchema>

export const SegmentTelemetrySchema = v.pipe(
  v.object({
    info: SegmentInfoSchema,
    config: SegmentConfigSchema,
    vector_index_searches: v.array(VectorIndexSearchesTelemetrySchema),
    payload_field_indices: v.array(PayloadIndexTelemetrySchema),
  }),
  v.metadata({ ref: 'SegmentTelemetry' }),
)

export type SegmentTelemetry = v.InferOutput<typeof SegmentTelemetrySchema>

export const TrackerStatusSchema = v.pipe(
  v.pipe(
    v.union([
      v.picklist(['optimizing', 'done']),
      v.strictObject({ cancelled: v.string() }),
      v.strictObject({ error: v.string() }),
    ]),
    v.description('Represents the current state of the optimizer being tracked'),
  ),
  v.metadata({ ref: 'TrackerStatus' }),
)

export type TrackerStatus = v.InferOutput<typeof TrackerStatusSchema>

export const TrackerTelemetrySchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the optimizer')),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('UUID of the upcoming segment being created by the optimizer'),
      ),
      segment_ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Internal segment IDs being optimized. These are local and in-memory, meaning that they can refer to different segments after a service restart.',
        ),
      ),
      segment_uuids: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Segment UUIDs being optimized. Refers to same segments as in `segment_ids`, but trackable across restarts, and reflect their directory name.',
        ),
      ),
      status: TrackerStatusSchema,
      start_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start time of the optimizer'),
      ),
      end_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('End time of the optimizer'),
        ),
      ),
    }),
    v.description('Tracker object used in telemetry'),
  ),
  v.metadata({ ref: 'TrackerTelemetry' }),
)

export type TrackerTelemetry = v.InferOutput<typeof TrackerTelemetrySchema>

export const OptimizerTelemetrySchema = v.pipe(
  v.object({
    status: OptimizersStatusSchema,
    optimizations: OperationDurationStatisticsSchema,
    log: v.optional(v.nullable(v.array(TrackerTelemetrySchema))),
  }),
  v.metadata({ ref: 'OptimizerTelemetry' }),
)

export type OptimizerTelemetry = v.InferOutput<typeof OptimizerTelemetrySchema>

export const ShardUpdateQueueInfoSchema = v.pipe(
  v.object({
    length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of elements in the queue'),
    ),
    op_num: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('last operation number processed'),
      ),
    ),
    deferred_points: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ShardUpdateQueueInfo' }),
)

export type ShardUpdateQueueInfo = v.InferOutput<typeof ShardUpdateQueueInfoSchema>

export const LocalShardTelemetrySchema = v.pipe(
  v.object({
    variant_name: v.optional(v.nullable(v.string())),
    status: v.optional(v.union([ShardStatusSchema, v.nullable(v.any())])),
    total_optimized_points: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total number of optimized points since the last start.'),
    ),
    vectors_size_bytes: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
        ),
      ),
    ),
    payloads_size_bytes: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'An estimation of the effective amount of bytes used for payloads Do NOT rely on this number unless you know what you are doing',
        ),
      ),
    ),
    num_points: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Sum of segment points This is an approximate number Do NOT rely on this number unless you know what you are doing',
        ),
      ),
    ),
    num_vectors: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Sum of number of vectors in all segments This is an approximate number Do NOT rely on this number unless you know what you are doing',
        ),
      ),
    ),
    num_vectors_by_name: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0)))),
        v.description(
          'Sum of number of vectors across all segments, grouped by their name. This is an approximate number. Do NOT rely on this number unless you know what you are doing',
        ),
      ),
    ),
    segments: v.optional(v.nullable(v.array(SegmentTelemetrySchema))),
    optimizations: v.optional(v.union([OptimizerTelemetrySchema, v.nullable(v.any())])),
    async_scorer: v.optional(v.nullable(v.boolean())),
    indexed_only_excluded_vectors: v.optional(
      v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0)))),
    ),
    update_queue: v.optional(
      v.pipe(
        v.union([ShardUpdateQueueInfoSchema, v.nullable(v.any())]),
        v.description('Update queue status'),
      ),
    ),
  }),
  v.metadata({ ref: 'LocalShardTelemetry' }),
)

export type LocalShardTelemetry = v.InferOutput<typeof LocalShardTelemetrySchema>

export const RemoteShardTelemetrySchema = v.pipe(
  v.object({
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    searches: v.optional(v.union([OperationDurationStatisticsSchema, v.nullable(v.any())])),
    updates: v.optional(v.union([OperationDurationStatisticsSchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'RemoteShardTelemetry' }),
)

export type RemoteShardTelemetry = v.InferOutput<typeof RemoteShardTelemetrySchema>

export const PartialSnapshotTelemetrySchema = v.pipe(
  v.object({
    ongoing_create_snapshot_requests: v.pipe(v.number(), v.integer(), v.minValue(0)),
    is_recovering: v.boolean(),
    recovery_timestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
  }),
  v.metadata({ ref: 'PartialSnapshotTelemetry' }),
)

export type PartialSnapshotTelemetry = v.InferOutput<typeof PartialSnapshotTelemetrySchema>

export const ReplicaSetTelemetrySchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    key: v.optional(v.union([ShardKeySchema, v.nullable(v.any())])),
    local: v.optional(v.union([LocalShardTelemetrySchema, v.nullable(v.any())])),
    remote: v.array(RemoteShardTelemetrySchema),
    replicate_states: v.record(v.string(), ReplicaStateSchema),
    partial_snapshot: v.optional(v.union([PartialSnapshotTelemetrySchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'ReplicaSetTelemetry' }),
)

export type ReplicaSetTelemetry = v.InferOutput<typeof ReplicaSetTelemetrySchema>

export const ReshardingStageSchema = v.pipe(
  v.pipe(
    v.picklist(['migrating_points', 'read_hash_ring_committed', 'write_hash_ring_committed']),
    v.description('Resharding stages'),
  ),
  v.metadata({ ref: 'ReshardingStage' }),
)

export type ReshardingStage = v.InferOutput<typeof ReshardingStageSchema>

export const ReshardingTelemetrySchema = v.pipe(
  v.object({
    stage: ReshardingStageSchema,
    direction: ReshardingDirectionSchema,
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    shard_key: v.optional(v.union([ShardKeySchema, v.nullable(v.any())])),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'ReshardingTelemetry' }),
)

export type ReshardingTelemetry = v.InferOutput<typeof ReshardingTelemetrySchema>

export const ShardCleanStatusProgressTelemetrySchema = v.pipe(
  v.object({ deleted_points: v.pipe(v.number(), v.integer(), v.minValue(0)) }),
  v.metadata({ ref: 'ShardCleanStatusProgressTelemetry' }),
)

export type ShardCleanStatusProgressTelemetry = v.InferOutput<
  typeof ShardCleanStatusProgressTelemetrySchema
>

export const ShardCleanStatusFailedTelemetrySchema = v.pipe(
  v.object({ reason: v.string() }),
  v.metadata({ ref: 'ShardCleanStatusFailedTelemetry' }),
)

export type ShardCleanStatusFailedTelemetry = v.InferOutput<
  typeof ShardCleanStatusFailedTelemetrySchema
>

export const ShardCleanStatusTelemetrySchema = v.pipe(
  v.union([
    v.picklist(['started', 'done', 'cancelled']),
    v.strictObject({ progress: ShardCleanStatusProgressTelemetrySchema }),
    v.strictObject({ failed: ShardCleanStatusFailedTelemetrySchema }),
  ]),
  v.metadata({ ref: 'ShardCleanStatusTelemetry' }),
)

export type ShardCleanStatusTelemetry = v.InferOutput<typeof ShardCleanStatusTelemetrySchema>

export const CollectionTelemetrySchema = v.pipe(
  v.object({
    id: v.string(),
    init_time_ms: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
      ),
    ),
    config: v.optional(v.union([CollectionConfigTelemetrySchema, v.nullable(v.any())])),
    shards: v.optional(v.nullable(v.array(ReplicaSetTelemetrySchema))),
    transfers: v.optional(v.nullable(v.array(ShardTransferInfoSchema))),
    resharding: v.optional(v.nullable(v.array(ReshardingTelemetrySchema))),
    shard_clean_tasks: v.optional(
      v.nullable(v.record(v.string(), ShardCleanStatusTelemetrySchema)),
    ),
  }),
  v.metadata({ ref: 'CollectionTelemetry' }),
)

export type CollectionTelemetry = v.InferOutput<typeof CollectionTelemetrySchema>

export const CollectionsAggregatedTelemetrySchema = v.pipe(
  v.object({
    vectors: v.pipe(v.number(), v.integer(), v.minValue(0)),
    optimizers_status: OptimizersStatusSchema,
    params: CollectionParamsSchema,
  }),
  v.metadata({ ref: 'CollectionsAggregatedTelemetry' }),
)

export type CollectionsAggregatedTelemetry = v.InferOutput<
  typeof CollectionsAggregatedTelemetrySchema
>

export const CollectionTelemetryEnumSchema = v.pipe(
  v.union([CollectionTelemetrySchema, CollectionsAggregatedTelemetrySchema]),
  v.metadata({ ref: 'CollectionTelemetryEnum' }),
)

export type CollectionTelemetryEnum = v.InferOutput<typeof CollectionTelemetryEnumSchema>

export const CollectionSnapshotTelemetrySchema = v.pipe(
  v.object({
    id: v.string(),
    running_snapshots: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    running_snapshot_recovery: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    ),
    total_snapshot_creations: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    ),
  }),
  v.metadata({ ref: 'CollectionSnapshotTelemetry' }),
)

export type CollectionSnapshotTelemetry = v.InferOutput<typeof CollectionSnapshotTelemetrySchema>

export const CollectionsTelemetrySchema = v.pipe(
  v.object({
    number_of_collections: v.pipe(v.number(), v.integer(), v.minValue(0)),
    max_collections: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    collections: v.optional(v.nullable(v.array(CollectionTelemetryEnumSchema))),
    snapshots: v.optional(v.nullable(v.array(CollectionSnapshotTelemetrySchema))),
  }),
  v.metadata({ ref: 'CollectionsTelemetry' }),
)

export type CollectionsTelemetry = v.InferOutput<typeof CollectionsTelemetrySchema>

export const ClusterStatusTelemetrySchema = v.pipe(
  v.object({
    number_of_peers: v.pipe(v.number(), v.integer(), v.minValue(0)),
    term: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    commit: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    pending_operations: v.pipe(v.number(), v.integer(), v.minValue(0)),
    role: v.optional(v.union([StateRoleSchema, v.nullable(v.any())])),
    is_voter: v.boolean(),
    peer_id: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
      ),
    ),
    consensus_thread_status: ConsensusThreadStatusSchema,
  }),
  v.metadata({ ref: 'ClusterStatusTelemetry' }),
)

export type ClusterStatusTelemetry = v.InferOutput<typeof ClusterStatusTelemetrySchema>

export const P2pConfigTelemetrySchema = v.pipe(
  v.object({ connection_pool_size: v.pipe(v.number(), v.integer(), v.minValue(0)) }),
  v.metadata({ ref: 'P2pConfigTelemetry' }),
)

export type P2pConfigTelemetry = v.InferOutput<typeof P2pConfigTelemetrySchema>

export const ConsensusConfigTelemetrySchema = v.pipe(
  v.object({
    max_message_queue_size: v.pipe(v.number(), v.integer(), v.minValue(0)),
    tick_period_ms: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    bootstrap_timeout_sec: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
  }),
  v.metadata({ ref: 'ConsensusConfigTelemetry' }),
)

export type ConsensusConfigTelemetry = v.InferOutput<typeof ConsensusConfigTelemetrySchema>

export const ClusterConfigTelemetrySchema = v.pipe(
  v.object({
    grpc_timeout_ms: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    p2p: P2pConfigTelemetrySchema,
    consensus: ConsensusConfigTelemetrySchema,
  }),
  v.metadata({ ref: 'ClusterConfigTelemetry' }),
)

export type ClusterConfigTelemetry = v.InferOutput<typeof ClusterConfigTelemetrySchema>

export const PeerMetadataSchema = v.pipe(
  v.pipe(
    v.object({ version: v.pipe(v.string(), v.description('Peer Qdrant version')) }),
    v.description('Metadata describing extra properties for each peer'),
  ),
  v.metadata({ ref: 'PeerMetadata' }),
)

export type PeerMetadata = v.InferOutput<typeof PeerMetadataSchema>

export const ClusterTelemetrySchema = v.pipe(
  v.object({
    enabled: v.boolean(),
    status: v.optional(v.union([ClusterStatusTelemetrySchema, v.nullable(v.any())])),
    config: v.optional(v.union([ClusterConfigTelemetrySchema, v.nullable(v.any())])),
    peers: v.optional(v.nullable(v.record(v.string(), PeerInfoSchema))),
    peer_metadata: v.optional(v.nullable(v.record(v.string(), PeerMetadataSchema))),
    metadata: v.optional(v.nullable(v.any())),
    resharding_enabled: v.optional(v.nullable(v.boolean())),
  }),
  v.metadata({ ref: 'ClusterTelemetry' }),
)

export type ClusterTelemetry = v.InferOutput<typeof ClusterTelemetrySchema>

export const WebApiTelemetrySchema = v.pipe(
  v.object({
    responses: v.record(v.string(), v.record(v.string(), OperationDurationStatisticsSchema)),
    per_collection_responses: v.optional(
      v.record(
        v.string(),
        v.record(v.string(), v.record(v.string(), OperationDurationStatisticsSchema)),
      ),
    ),
  }),
  v.metadata({ ref: 'WebApiTelemetry' }),
)

export type WebApiTelemetry = v.InferOutput<typeof WebApiTelemetrySchema>

export const GrpcTelemetrySchema = v.pipe(
  v.object({
    responses: v.record(v.string(), v.record(v.string(), OperationDurationStatisticsSchema)),
    per_collection_responses: v.optional(
      v.record(
        v.string(),
        v.record(v.string(), v.record(v.string(), OperationDurationStatisticsSchema)),
      ),
    ),
  }),
  v.metadata({ ref: 'GrpcTelemetry' }),
)

export type GrpcTelemetry = v.InferOutput<typeof GrpcTelemetrySchema>

export const RequestsTelemetrySchema = v.pipe(
  v.object({ rest: WebApiTelemetrySchema, grpc: GrpcTelemetrySchema }),
  v.metadata({ ref: 'RequestsTelemetry' }),
)

export type RequestsTelemetry = v.InferOutput<typeof RequestsTelemetrySchema>

export const MemoryTelemetrySchema = v.pipe(
  v.object({
    active_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total number of bytes in active pages allocated by the application'),
    ),
    allocated_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total number of bytes allocated by the application'),
    ),
    metadata_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total number of bytes dedicated to metadata'),
    ),
    resident_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Maximum number of bytes in physically resident data pages mapped'),
    ),
    retained_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total number of bytes in virtual memory mappings'),
    ),
  }),
  v.metadata({ ref: 'MemoryTelemetry' }),
)

export type MemoryTelemetry = v.InferOutput<typeof MemoryTelemetrySchema>

export const HardwareUsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpu: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        payload_io_read: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        payload_io_write: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        payload_index_io_read: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        payload_index_io_write: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        vector_io_read: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        vector_io_write: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        remote_io_cached_read: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        remote_io_non_cached_read: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        updated_bytes: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        updated_indexed_bytes: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    ),
    v.description('Usage of the hardware resources, spent to process the request'),
  ),
  v.metadata({ ref: 'HardwareUsage' }),
)

export type HardwareUsage = v.InferOutput<typeof HardwareUsageSchema>

export const HardwareTelemetrySchema = v.pipe(
  v.object({ collection_data: v.record(v.string(), HardwareUsageSchema) }),
  v.metadata({ ref: 'HardwareTelemetry' }),
)

export type HardwareTelemetry = v.InferOutput<typeof HardwareTelemetrySchema>

export const SearchThreadPoolTelemetrySchema = v.pipe(
  v.pipe(
    v.object({
      mode: v.pipe(v.string(), v.description('Currently active mode (`high_cpu` or `high_io`).')),
      high_cpu_threads: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Blocking-thread count of the high-CPU runtime.'),
      ),
      high_io_threads: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Blocking-thread count of the high-IO runtime.'),
      ),
    }),
    v.description(
      'Live snapshot of the adaptive search routing.\n\n`mode` is the runtime currently selected by [`SearchMode`]; `high_cpu_threads` and `high_io_threads` are the blocking-thread budgets of the two underlying runtimes that the adaptive handle routes between.',
    ),
  ),
  v.metadata({ ref: 'SearchThreadPoolTelemetry' }),
)

export type SearchThreadPoolTelemetry = v.InferOutput<typeof SearchThreadPoolTelemetrySchema>

export const QuotaConfigSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether the limits below are enforced.'),
      ),
      max_resident_memory_percent: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
          v.description(
            'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
          ),
        ),
      ),
      max_disk_usage_percent: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
          v.description(
            'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
          ),
        ),
      ),
      release_margin_percent: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
          v.description(
            'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
          ),
        ),
      ),
    }),
    v.description(
      'Cluster-wide limits on node resources.\n\nAn unset limit means the corresponding resource is not capped. Limits are only enforced while `enabled` is true.',
    ),
  ),
  v.metadata({ ref: 'QuotaConfig' }),
)

export type QuotaConfig = v.InferOutput<typeof QuotaConfigSchema>

export const QuotaExceededSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ resident_memory: v.nullable(v.boolean()), disk_usage: v.nullable(v.boolean()) }),
    ),
    v.description(
      'Which of the enforced limits a node is currently refusing work over.\n\nReported per resource because they are freed by different actions: disk by deleting or optimizing, memory by unloading. A single flag would not say which one to go and fix.\n\n`true` outlasts the reading that caused it: a resource that reaches its limit stays flagged until it has fallen a margin below, so that one resting near the limit does not flip the node in and out of service. Expect to see it set while the reported utilization is already back under the configured limit.\n\nA field is `null` when the node is not enforcing that resource — the quota is disabled, no limit is set for it, or it cannot be measured here. That is deliberately distinct from `false`: a resource that can never trip must not be reported as one that is within its limits, or it invites an alert that can never fire.',
    ),
  ),
  v.metadata({ ref: 'QuotaExceeded' }),
)

export type QuotaExceeded = v.InferOutput<typeof QuotaExceededSchema>

export const QuotaTelemetrySchema = v.pipe(
  v.pipe(
    v.object({ config: QuotaConfigSchema, exceeded: QuotaExceededSchema }),
    v.description(
      'What a node reports about the quota it is enforcing.\n\nCarries the verdict rather than the raw utilization, because the point of reporting it is to know whether this node is currently refusing writes — which depends on the limits as well as the readings.',
    ),
  ),
  v.metadata({ ref: 'QuotaTelemetry' }),
)

export type QuotaTelemetry = v.InferOutput<typeof QuotaTelemetrySchema>

export const TelemetryDataSchema = v.pipe(
  v.object({
    id: v.string(),
    app: v.optional(v.union([AppBuildTelemetrySchema, v.nullable(v.any())])),
    collections: CollectionsTelemetrySchema,
    cluster: v.optional(v.union([ClusterTelemetrySchema, v.nullable(v.any())])),
    requests: v.optional(v.union([RequestsTelemetrySchema, v.nullable(v.any())])),
    memory: v.optional(v.union([MemoryTelemetrySchema, v.nullable(v.any())])),
    hardware: v.optional(v.union([HardwareTelemetrySchema, v.nullable(v.any())])),
    search_pool: v.optional(v.union([SearchThreadPoolTelemetrySchema, v.nullable(v.any())])),
    quota: v.optional(
      v.pipe(
        v.union([QuotaTelemetrySchema, v.nullable(v.any())]),
        v.description(
          'Resource quota this node is enforcing, and whether it is currently over it. The config is whatever this node last persisted, so a peer that missed a consensus update reports what it is actually applying rather than what the cluster agreed on. Absent for a token without global access, which `GET /quotas` requires as well.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'TelemetryData' }),
)

export type TelemetryData = v.InferOutput<typeof TelemetryDataSchema>

export const MoveShardSchema = v.pipe(
  v.object({
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    to_peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    from_peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    method: v.optional(
      v.pipe(
        v.union([ShardTransferMethodSchema, v.nullable(v.any())]),
        v.description('Method for transferring the shard from one node to another'),
      ),
    ),
  }),
  v.metadata({ ref: 'MoveShard' }),
)

export type MoveShard = v.InferOutput<typeof MoveShardSchema>

export const MoveShardOperationSchema = v.pipe(
  v.object({ move_shard: MoveShardSchema }),
  v.metadata({ ref: 'MoveShardOperation' }),
)

export type MoveShardOperation = v.InferOutput<typeof MoveShardOperationSchema>

export const ReplicateShardSchema = v.pipe(
  v.object({
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    to_peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    from_peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    method: v.optional(
      v.pipe(
        v.union([ShardTransferMethodSchema, v.nullable(v.any())]),
        v.description('Method for transferring the shard from one node to another'),
      ),
    ),
  }),
  v.metadata({ ref: 'ReplicateShard' }),
)

export type ReplicateShard = v.InferOutput<typeof ReplicateShardSchema>

export const ReplicateShardOperationSchema = v.pipe(
  v.object({ replicate_shard: ReplicateShardSchema }),
  v.metadata({ ref: 'ReplicateShardOperation' }),
)

export type ReplicateShardOperation = v.InferOutput<typeof ReplicateShardOperationSchema>

export const AbortShardTransferSchema = v.pipe(
  v.object({
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    to_peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    from_peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
  }),
  v.metadata({ ref: 'AbortShardTransfer' }),
)

export type AbortShardTransfer = v.InferOutput<typeof AbortShardTransferSchema>

export const AbortTransferOperationSchema = v.pipe(
  v.object({ abort_transfer: AbortShardTransferSchema }),
  v.metadata({ ref: 'AbortTransferOperation' }),
)

export type AbortTransferOperation = v.InferOutput<typeof AbortTransferOperationSchema>

export const ReplicaSchema = v.pipe(
  v.object({
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
  }),
  v.metadata({ ref: 'Replica' }),
)

export type Replica = v.InferOutput<typeof ReplicaSchema>

export const DropReplicaOperationSchema = v.pipe(
  v.object({ drop_replica: ReplicaSchema }),
  v.metadata({ ref: 'DropReplicaOperation' }),
)

export type DropReplicaOperation = v.InferOutput<typeof DropReplicaOperationSchema>

export const CreateShardingKeySchema = v.pipe(
  v.object({
    shard_key: ShardKeySchema,
    shards_number: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
        ),
        v.description(
          'How many shards to create for this key If not specified, will use the default value from config',
        ),
      ),
    ),
    replication_factor: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
        ),
        v.description(
          'How many replicas to create for each shard If not specified, will use the default value from config',
        ),
      ),
    ),
    placement: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
          ),
        ),
        v.description(
          'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
        ),
      ),
    ),
    initial_state: v.optional(
      v.pipe(
        v.union([ReplicaStateSchema, v.nullable(v.any())]),
        v.description(
          'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateShardingKey' }),
)

export type CreateShardingKey = v.InferOutput<typeof CreateShardingKeySchema>

export const CreateShardingKeyOperationSchema = v.pipe(
  v.object({ create_sharding_key: CreateShardingKeySchema }),
  v.metadata({ ref: 'CreateShardingKeyOperation' }),
)

export type CreateShardingKeyOperation = v.InferOutput<typeof CreateShardingKeyOperationSchema>

export const DropShardingKeySchema = v.pipe(
  v.object({ shard_key: ShardKeySchema }),
  v.metadata({ ref: 'DropShardingKey' }),
)

export type DropShardingKey = v.InferOutput<typeof DropShardingKeySchema>

export const DropShardingKeyOperationSchema = v.pipe(
  v.object({ drop_sharding_key: DropShardingKeySchema }),
  v.metadata({ ref: 'DropShardingKeyOperation' }),
)

export type DropShardingKeyOperation = v.InferOutput<typeof DropShardingKeyOperationSchema>

export const RestartTransferSchema = v.pipe(
  v.object({
    shard_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
    from_peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    to_peer_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
    method: ShardTransferMethodSchema,
  }),
  v.metadata({ ref: 'RestartTransfer' }),
)

export type RestartTransfer = v.InferOutput<typeof RestartTransferSchema>

export const RestartTransferOperationSchema = v.pipe(
  v.object({ restart_transfer: RestartTransferSchema }),
  v.metadata({ ref: 'RestartTransferOperation' }),
)

export type RestartTransferOperation = v.InferOutput<typeof RestartTransferOperationSchema>

export const StartReshardingSchema = v.pipe(
  v.object({
    direction: ReshardingDirectionSchema,
    peer_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
        v.description(
          'Peer to create the new shard on, or to migrate points away from when scaling down. If not specified, the least loaded peer is picked when scaling up, a peer holding the removed shard when scaling down.',
        ),
      ),
    ),
    shard_key: v.optional(
      v.pipe(
        v.union([ShardKeySchema, v.nullable(v.any())]),
        v.description(
          'Custom shard key to reshard, must already exist. If not specified, shards without a shard key are resharded.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'StartResharding' }),
)

export type StartResharding = v.InferOutput<typeof StartReshardingSchema>

export const StartReshardingOperationSchema = v.pipe(
  v.object({ start_resharding: StartReshardingSchema }),
  v.metadata({ ref: 'StartReshardingOperation' }),
)

export type StartReshardingOperation = v.InferOutput<typeof StartReshardingOperationSchema>

export const AbortReshardingSchema = v.pipe(v.object({}), v.metadata({ ref: 'AbortResharding' }))

export type AbortResharding = v.InferOutput<typeof AbortReshardingSchema>

export const AbortReshardingOperationSchema = v.pipe(
  v.object({ abort_resharding: AbortReshardingSchema }),
  v.metadata({ ref: 'AbortReshardingOperation' }),
)

export type AbortReshardingOperation = v.InferOutput<typeof AbortReshardingOperationSchema>

export const ReplicatePointsSchema = v.pipe(
  v.object({
    filter: v.optional(v.union([FilterSchema, v.nullable(v.any())])),
    from_shard_key: ShardKeySchema,
    to_shard_key: ShardKeySchema,
  }),
  v.metadata({ ref: 'ReplicatePoints' }),
)

export type ReplicatePoints = v.InferOutput<typeof ReplicatePointsSchema>

export const ReplicatePointsOperationSchema = v.pipe(
  v.object({ replicate_points: ReplicatePointsSchema }),
  v.metadata({ ref: 'ReplicatePointsOperation' }),
)

export type ReplicatePointsOperation = v.InferOutput<typeof ReplicatePointsOperationSchema>

export const ClusterOperationsSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'ClusterOperations' }),
)

export type ClusterOperations = v.InferOutput<typeof ClusterOperationsSchema>

export const SnapshotPrioritySchema = v.pipe(
  v.pipe(
    v.picklist(['no_sync', 'snapshot', 'replica']),
    v.description(
      'Defines source of truth for snapshot recovery:\n\n`NoSync` means - restore snapshot without *any* additional synchronization. `Snapshot` means - prefer snapshot data over the current state. `Replica` means - prefer existing data over the snapshot.',
    ),
  ),
  v.metadata({ ref: 'SnapshotPriority' }),
)

export type SnapshotPriority = v.InferOutput<typeof SnapshotPrioritySchema>

export const SnapshotRecoverSchema = v.pipe(
  v.object({
    location: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
      ),
    ),
    priority: v.pipe(
      v.optional(v.union([SnapshotPrioritySchema, v.nullable(v.any())]), null),
      v.description(
        'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
      ),
    ),
    checksum: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Optional SHA256 checksum to verify snapshot integrity before recovery.'),
    ),
    api_key: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Optional API key used when fetching the snapshot from a remote URL.'),
    ),
  }),
  v.metadata({ ref: 'SnapshotRecover' }),
)

export type SnapshotRecover = v.InferOutput<typeof SnapshotRecoverSchema>

export const AliasDescriptionSchema = v.pipe(
  v.pipe(
    v.object({ alias_name: v.string(), collection_name: v.string() }),
    v.metadata({ examples: [{ alias_name: 'blogs-title', collection_name: 'arivx-title' }] }),
  ),
  v.metadata({ ref: 'AliasDescription' }),
)

export type AliasDescription = v.InferOutput<typeof AliasDescriptionSchema>

export const CollectionsAliasesResponseSchema = v.pipe(
  v.object({ aliases: v.array(AliasDescriptionSchema) }),
  v.metadata({ ref: 'CollectionsAliasesResponse' }),
)

export type CollectionsAliasesResponse = v.InferOutput<typeof CollectionsAliasesResponseSchema>

export const WriteOrderingSchema = v.pipe(
  v.pipe(
    v.picklist(['weak', 'medium', 'strong']),
    v.description(
      'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
    ),
  ),
  v.metadata({ ref: 'WriteOrdering' }),
)

export type WriteOrdering = v.InferOutput<typeof WriteOrderingSchema>

export const ReadConsistencyTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['majority', 'quorum', 'all']),
    v.description(
      '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
    ),
  ),
  v.metadata({ ref: 'ReadConsistencyType' }),
)

export type ReadConsistencyType = v.InferOutput<typeof ReadConsistencyTypeSchema>

export const ReadConsistencySchema = v.pipe(
  v.pipe(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), ReadConsistencyTypeSchema]),
    v.description(
      'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
    ),
  ),
  v.metadata({ ref: 'ReadConsistency' }),
)

export type ReadConsistency = v.InferOutput<typeof ReadConsistencySchema>

export const PointVectorsSchema = v.pipe(
  v.object({ id: ExtendedPointIdSchema, vector: VectorStructSchema }),
  v.metadata({ ref: 'PointVectors' }),
)

export type PointVectors = v.InferOutput<typeof PointVectorsSchema>

export const UpdateVectorsSchema = v.pipe(
  v.object({
    points: v.pipe(
      v.pipe(v.array(PointVectorsSchema), v.minLength(1)),
      v.description('Points with named vectors'),
    ),
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
    update_filter: v.optional(v.union([FilterSchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'UpdateVectors' }),
)

export type UpdateVectors = v.InferOutput<typeof UpdateVectorsSchema>

export const DeleteVectorsSchema = v.pipe(
  v.object({
    points: v.optional(
      v.pipe(
        v.nullable(v.array(ExtendedPointIdSchema)),
        v.description('Deletes values from each point in this list'),
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.union([FilterSchema, v.nullable(v.any())]),
        v.description('Deletes values from points that satisfy this filter condition'),
      ),
    ),
    vector: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Vector names'),
    ),
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'DeleteVectors' }),
)

export type DeleteVectors = v.InferOutput<typeof DeleteVectorsSchema>

export const GroupIdSchema = v.pipe(
  v.pipe(
    v.union([
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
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
    ]),
    v.description('Value of the group_by key, shared across all the hits in the group'),
  ),
  v.metadata({ ref: 'GroupId' }),
)

export type GroupId = v.InferOutput<typeof GroupIdSchema>

export const PointGroupSchema = v.pipe(
  v.object({
    hits: v.pipe(
      v.array(ScoredPointSchema),
      v.description('Scored points that have the same value of the group_by key'),
    ),
    id: GroupIdSchema,
    lookup: v.optional(
      v.pipe(
        v.union([RecordSchema, v.nullable(v.any())]),
        v.description('Record that has been looked up using the group id'),
      ),
    ),
  }),
  v.metadata({ ref: 'PointGroup' }),
)

export type PointGroup = v.InferOutput<typeof PointGroupSchema>

export const GroupsResultSchema = v.pipe(
  v.object({ groups: v.array(PointGroupSchema) }),
  v.metadata({ ref: 'GroupsResult' }),
)

export type GroupsResult = v.InferOutput<typeof GroupsResultSchema>

export const UpsertOperationSchema = v.pipe(
  v.object({ upsert: PointInsertOperationsSchema }),
  v.metadata({ ref: 'UpsertOperation' }),
)

export type UpsertOperation = v.InferOutput<typeof UpsertOperationSchema>

export const DeleteOperationSchema = v.pipe(
  v.object({ delete: PointsSelectorSchema }),
  v.metadata({ ref: 'DeleteOperation' }),
)

export type DeleteOperation = v.InferOutput<typeof DeleteOperationSchema>

export const SetPayloadOperationSchema = v.pipe(
  v.object({ set_payload: SetPayloadSchema }),
  v.metadata({ ref: 'SetPayloadOperation' }),
)

export type SetPayloadOperation = v.InferOutput<typeof SetPayloadOperationSchema>

export const OverwritePayloadOperationSchema = v.pipe(
  v.object({ overwrite_payload: SetPayloadSchema }),
  v.metadata({ ref: 'OverwritePayloadOperation' }),
)

export type OverwritePayloadOperation = v.InferOutput<typeof OverwritePayloadOperationSchema>

export const DeletePayloadOperationSchema = v.pipe(
  v.object({ delete_payload: DeletePayloadSchema }),
  v.metadata({ ref: 'DeletePayloadOperation' }),
)

export type DeletePayloadOperation = v.InferOutput<typeof DeletePayloadOperationSchema>

export const ClearPayloadOperationSchema = v.pipe(
  v.object({ clear_payload: PointsSelectorSchema }),
  v.metadata({ ref: 'ClearPayloadOperation' }),
)

export type ClearPayloadOperation = v.InferOutput<typeof ClearPayloadOperationSchema>

export const UpdateVectorsOperationSchema = v.pipe(
  v.object({ update_vectors: UpdateVectorsSchema }),
  v.metadata({ ref: 'UpdateVectorsOperation' }),
)

export type UpdateVectorsOperation = v.InferOutput<typeof UpdateVectorsOperationSchema>

export const DeleteVectorsOperationSchema = v.pipe(
  v.object({ delete_vectors: DeleteVectorsSchema }),
  v.metadata({ ref: 'DeleteVectorsOperation' }),
)

export type DeleteVectorsOperation = v.InferOutput<typeof DeleteVectorsOperationSchema>

export const UpdateOperationSchema = v.pipe(
  v.union([
    UpsertOperationSchema,
    DeleteOperationSchema,
    SetPayloadOperationSchema,
    OverwritePayloadOperationSchema,
    DeletePayloadOperationSchema,
    ClearPayloadOperationSchema,
    UpdateVectorsOperationSchema,
    DeleteVectorsOperationSchema,
  ]),
  v.metadata({ ref: 'UpdateOperation' }),
)

export type UpdateOperation = v.InferOutput<typeof UpdateOperationSchema>

export const UpdateOperationsSchema = v.pipe(
  v.object({ operations: v.array(UpdateOperationSchema) }),
  v.metadata({ ref: 'UpdateOperations' }),
)

export type UpdateOperations = v.InferOutput<typeof UpdateOperationsSchema>

export const ShardSnapshotLocationSchema = v.pipe(
  v.union([v.pipe(v.string(), v.url()), v.string()]),
  v.metadata({ ref: 'ShardSnapshotLocation' }),
)

export type ShardSnapshotLocation = v.InferOutput<typeof ShardSnapshotLocationSchema>

export const ShardSnapshotRecoverSchema = v.pipe(
  v.object({
    location: ShardSnapshotLocationSchema,
    priority: v.optional(v.union([SnapshotPrioritySchema, v.nullable(v.any())]), null),
    checksum: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Optional SHA256 checksum to verify snapshot integrity before recovery.'),
    ),
    api_key: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Optional API key used when fetching the snapshot from a remote URL.'),
    ),
  }),
  v.metadata({ ref: 'ShardSnapshotRecover' }),
)

export type ShardSnapshotRecover = v.InferOutput<typeof ShardSnapshotRecoverSchema>

export const VersionInfoSchema = v.pipe(
  v.object({ title: v.string(), version: v.string(), commit: v.optional(v.nullable(v.string())) }),
  v.metadata({ ref: 'VersionInfo' }),
)

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const CollectionExistenceSchema = v.pipe(
  v.pipe(
    v.object({ exists: v.boolean() }),
    v.description('State of existence of a collection, true = exists, false = does not exist'),
  ),
  v.metadata({ ref: 'CollectionExistence' }),
)

export type CollectionExistence = v.InferOutput<typeof CollectionExistenceSchema>

export const VectorInputSchema = v.pipe(
  v.union([
    v.array(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    SparseVectorSchema,
    v.array(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
    ),
    ExtendedPointIdSchema,
    DocumentSchema,
    ImageSchema,
    InferenceObjectSchema,
  ]),
  v.metadata({ ref: 'VectorInput' }),
)

export type VectorInput = v.InferOutput<typeof VectorInputSchema>

export const MmrSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        diversity: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(1),
            ),
          ),
          v.description(
            'Tunable parameter for the MMR algorithm. Determines the balance between diversity and relevance.\n\nA higher value favors diversity (dissimilarity to selected results), while a lower value favors relevance (similarity to the query vector).\n\nMust be in the range [0, 1]. Default value is 0.5.',
          ),
        ),
        candidates_limit: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16384))),
          v.description(
            'The maximum number of candidates to consider for re-ranking.\n\nIf not specified, the `limit` value is used.',
          ),
        ),
      }),
    ),
    v.description('Maximal Marginal Relevance (MMR) algorithm for re-ranking the points.'),
  ),
  v.metadata({ ref: 'Mmr' }),
)

export type Mmr = v.InferOutput<typeof MmrSchema>

export const NearestQuerySchema = v.pipe(
  v.object({
    nearest: VectorInputSchema,
    mmr: v.optional(
      v.pipe(
        v.union([MmrSchema, v.nullable(v.any())]),
        v.description(
          'Perform MMR (Maximal Marginal Relevance) reranking after search, using the same vector in this query to calculate relevance.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'NearestQuery' }),
)

export type NearestQuery = v.InferOutput<typeof NearestQuerySchema>

export const RecommendStrategySchema = v.pipe(
  v.pipe(
    v.picklist(['average_vector', 'best_score', 'sum_scores']),
    v.description(
      'How to use positive and negative examples to find the results, default is `average_vector`:\n\n* `average_vector` - Average positive and negative vectors and create a single query with the formula `query = avg_pos + avg_pos - avg_neg`. Then performs normal search.\n\n* `best_score` - Uses custom search objective. Each candidate is compared against all examples, its score is then chosen from the `max(max_pos_score, max_neg_score)`. If the `max_neg_score` is chosen then it is squared and negated, otherwise it is just the `max_pos_score`.\n\n* `sum_scores` - Uses custom search objective. Compares against all inputs, sums all the scores. Scores against positive vectors are added, against negatives are subtracted.',
    ),
  ),
  v.metadata({ ref: 'RecommendStrategy' }),
)

export type RecommendStrategy = v.InferOutput<typeof RecommendStrategySchema>

export const RecommendInputSchema = v.pipe(
  v.partial(
    v.object({
      positive: v.pipe(
        v.nullable(v.array(VectorInputSchema)),
        v.description('Look for vectors closest to the vectors from these points'),
      ),
      negative: v.pipe(
        v.nullable(v.array(VectorInputSchema)),
        v.description('Try to avoid vectors like the vector from these points'),
      ),
      strategy: v.pipe(
        v.union([RecommendStrategySchema, v.nullable(v.any())]),
        v.description('How to use the provided vectors to find the results'),
      ),
    }),
  ),
  v.metadata({ ref: 'RecommendInput' }),
)

export type RecommendInput = v.InferOutput<typeof RecommendInputSchema>

export const RecommendQuerySchema = v.pipe(
  v.object({ recommend: RecommendInputSchema }),
  v.metadata({ ref: 'RecommendQuery' }),
)

export type RecommendQuery = v.InferOutput<typeof RecommendQuerySchema>

export const ContextPairSchema = v.pipe(
  v.object({ positive: VectorInputSchema, negative: VectorInputSchema }),
  v.metadata({ ref: 'ContextPair' }),
)

export type ContextPair = v.InferOutput<typeof ContextPairSchema>

export const DiscoverInputSchema = v.pipe(
  v.object({
    target: VectorInputSchema,
    context: v.pipe(
      v.union([ContextPairSchema, v.array(ContextPairSchema), v.nullable(v.any())]),
      v.description('Search space will be constrained by these pairs of vectors'),
    ),
  }),
  v.metadata({ ref: 'DiscoverInput' }),
)

export type DiscoverInput = v.InferOutput<typeof DiscoverInputSchema>

export const DiscoverQuerySchema = v.pipe(
  v.object({ discover: DiscoverInputSchema }),
  v.metadata({ ref: 'DiscoverQuery' }),
)

export type DiscoverQuery = v.InferOutput<typeof DiscoverQuerySchema>

export const ContextInputSchema = v.pipe(
  v.union([ContextPairSchema, v.array(ContextPairSchema), v.nullable(v.any())]),
  v.metadata({ ref: 'ContextInput' }),
)

export type ContextInput = v.InferOutput<typeof ContextInputSchema>

export const ContextQuerySchema = v.pipe(
  v.object({ context: ContextInputSchema }),
  v.metadata({ ref: 'ContextQuery' }),
)

export type ContextQuery = v.InferOutput<typeof ContextQuerySchema>

export const OrderByQuerySchema = v.pipe(
  v.object({ order_by: OrderByInterfaceSchema }),
  v.metadata({ ref: 'OrderByQuery' }),
)

export type OrderByQuery = v.InferOutput<typeof OrderByQuerySchema>

export const FusionSchema = v.pipe(
  v.pipe(
    v.picklist(['rrf', 'dbsf']),
    v.description(
      'Fusion algorithm allows to combine results of multiple prefetches.\n\nAvailable fusion algorithms:\n\n* `rrf` - Reciprocal Rank Fusion (with default parameters) * `dbsf` - Distribution-Based Score Fusion',
    ),
  ),
  v.metadata({ ref: 'Fusion' }),
)

export type Fusion = v.InferOutput<typeof FusionSchema>

export const FusionQuerySchema = v.pipe(
  v.object({ fusion: FusionSchema }),
  v.metadata({ ref: 'FusionQuery' }),
)

export type FusionQuery = v.InferOutput<typeof FusionQuerySchema>

export const RrfSchema = v.pipe(
  v.pipe(
    v.object({
      k: v.pipe(
        v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))), null),
        v.description('K parameter for reciprocal rank fusion'),
      ),
      weights: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
          ),
          v.description(
            'Weights for each prefetch source. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches.',
          ),
        ),
      ),
    }),
    v.description('Parameters for Reciprocal Rank Fusion'),
  ),
  v.metadata({ ref: 'Rrf' }),
)

export type Rrf = v.InferOutput<typeof RrfSchema>

export const RrfQuerySchema = v.pipe(v.object({ rrf: RrfSchema }), v.metadata({ ref: 'RrfQuery' }))

export type RrfQuery = v.InferOutput<typeof RrfQuerySchema>

export const DbsfSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        weights: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
          ),
          v.description(
            'Weights for each prefetch source. Normalized scores of each prefetch are multiplied by its weight before being summed. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches. Weights must be non-negative.',
          ),
        ),
      }),
    ),
    v.description('Parameters for Distribution-Based Score Fusion'),
  ),
  v.metadata({ ref: 'Dbsf' }),
)

export type Dbsf = v.InferOutput<typeof DbsfSchema>

export const DbsfQuerySchema = v.pipe(
  v.object({ dbsf: DbsfSchema }),
  v.metadata({ ref: 'DbsfQuery' }),
)

export type DbsfQuery = v.InferOutput<typeof DbsfQuerySchema>

export const GeoDistanceParamsSchema = v.pipe(
  v.object({
    origin: GeoPointSchema,
    to: v.pipe(
      v.string(),
      v.description(
        'Payload field with the destination geo point. If the field holds several geo points, the distance to the nearest one is used',
      ),
    ),
  }),
  v.metadata({ ref: 'GeoDistanceParams' }),
)

export type GeoDistanceParams = v.InferOutput<typeof GeoDistanceParamsSchema>

export const GeoDistanceSchema = v.pipe(
  v.object({ geo_distance: GeoDistanceParamsSchema }),
  v.metadata({ ref: 'GeoDistance' }),
)

export type GeoDistance = v.InferOutput<typeof GeoDistanceSchema>

export const DatetimeExpressionSchema = v.pipe(
  v.object({ datetime: v.string() }),
  v.metadata({ ref: 'DatetimeExpression' }),
)

export type DatetimeExpression = v.InferOutput<typeof DatetimeExpressionSchema>

export const DatetimeKeyExpressionSchema = v.pipe(
  v.object({ datetime_key: v.string() }),
  v.metadata({ ref: 'DatetimeKeyExpression' }),
)

export type DatetimeKeyExpression = v.InferOutput<typeof DatetimeKeyExpressionSchema>

type ExpressionType =
  | number
  | string
  | v.InferOutput<typeof ConditionSchema>
  | v.InferOutput<typeof GeoDistanceSchema>
  | v.InferOutput<typeof DatetimeExpressionSchema>
  | v.InferOutput<typeof DatetimeKeyExpressionSchema>
  | v.InferOutput<typeof MultExpressionSchema>
  | v.InferOutput<typeof SumExpressionSchema>
  | v.InferOutput<typeof MaxExpressionSchema>
  | v.InferOutput<typeof MinExpressionSchema>
  | v.InferOutput<typeof NegExpressionSchema>
  | v.InferOutput<typeof AbsExpressionSchema>
  | v.InferOutput<typeof DivExpressionSchema>
  | v.InferOutput<typeof SqrtExpressionSchema>
  | v.InferOutput<typeof PowExpressionSchema>
  | v.InferOutput<typeof ExpExpressionSchema>
  | v.InferOutput<typeof Log10ExpressionSchema>
  | v.InferOutput<typeof LnExpressionSchema>
  | v.InferOutput<typeof AcoshExpressionSchema>
  | v.InferOutput<typeof LinDecayExpressionSchema>
  | v.InferOutput<typeof ExpDecayExpressionSchema>
  | v.InferOutput<typeof GaussDecayExpressionSchema>

export const ExpressionSchema: v.GenericSchema<ExpressionType> = v.pipe(
  v.union([
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.string(),
    ConditionSchema,
    GeoDistanceSchema,
    DatetimeExpressionSchema,
    DatetimeKeyExpressionSchema,
    v.lazy(() => MultExpressionSchema),
    v.lazy(() => SumExpressionSchema),
    v.lazy(() => MaxExpressionSchema),
    v.lazy(() => MinExpressionSchema),
    v.lazy(() => NegExpressionSchema),
    v.lazy(() => AbsExpressionSchema),
    v.lazy(() => DivExpressionSchema),
    v.lazy(() => SqrtExpressionSchema),
    v.lazy(() => PowExpressionSchema),
    v.lazy(() => ExpExpressionSchema),
    v.lazy(() => Log10ExpressionSchema),
    v.lazy(() => LnExpressionSchema),
    v.lazy(() => AcoshExpressionSchema),
    v.lazy(() => LinDecayExpressionSchema),
    v.lazy(() => ExpDecayExpressionSchema),
    v.lazy(() => GaussDecayExpressionSchema),
  ]),
  v.metadata({ ref: 'Expression' }),
)

export type Expression = v.InferOutput<typeof ExpressionSchema>

type MultExpressionType = { mult: v.InferOutput<typeof ExpressionSchema>[] }

export const MultExpressionSchema: v.GenericSchema<MultExpressionType> = v.pipe(
  v.object({ mult: v.array(v.lazy(() => ExpressionSchema)) }),
  v.metadata({ ref: 'MultExpression' }),
)

export type MultExpression = v.InferOutput<typeof MultExpressionSchema>

type SumExpressionType = { sum: v.InferOutput<typeof ExpressionSchema>[] }

export const SumExpressionSchema: v.GenericSchema<SumExpressionType> = v.pipe(
  v.object({ sum: v.array(v.lazy(() => ExpressionSchema)) }),
  v.metadata({ ref: 'SumExpression' }),
)

export type SumExpression = v.InferOutput<typeof SumExpressionSchema>

type MaxExpressionType = { max: v.InferOutput<typeof ExpressionSchema>[] }

export const MaxExpressionSchema: v.GenericSchema<MaxExpressionType> = v.pipe(
  v.pipe(
    v.object({ max: v.array(v.lazy(() => ExpressionSchema)) }),
    v.description('Largest of the given expressions. Requires at least one operand.'),
  ),
  v.metadata({ ref: 'MaxExpression' }),
)

export type MaxExpression = v.InferOutput<typeof MaxExpressionSchema>

type MinExpressionType = { min: v.InferOutput<typeof ExpressionSchema>[] }

export const MinExpressionSchema: v.GenericSchema<MinExpressionType> = v.pipe(
  v.pipe(
    v.object({ min: v.array(v.lazy(() => ExpressionSchema)) }),
    v.description('Smallest of the given expressions. Requires at least one operand.'),
  ),
  v.metadata({ ref: 'MinExpression' }),
)

export type MinExpression = v.InferOutput<typeof MinExpressionSchema>

type NegExpressionType = { neg: v.InferOutput<typeof ExpressionSchema> }

export const NegExpressionSchema: v.GenericSchema<NegExpressionType> = v.pipe(
  v.object({ neg: v.lazy(() => ExpressionSchema) }),
  v.metadata({ ref: 'NegExpression' }),
)

export type NegExpression = v.InferOutput<typeof NegExpressionSchema>

type AbsExpressionType = { abs: v.InferOutput<typeof ExpressionSchema> }

export const AbsExpressionSchema: v.GenericSchema<AbsExpressionType> = v.pipe(
  v.object({ abs: v.lazy(() => ExpressionSchema) }),
  v.metadata({ ref: 'AbsExpression' }),
)

export type AbsExpression = v.InferOutput<typeof AbsExpressionSchema>

type DivExpressionType = { div: v.InferOutput<typeof DivParamsSchema> }

export const DivExpressionSchema: v.GenericSchema<DivExpressionType> = v.pipe(
  v.object({ div: v.lazy(() => DivParamsSchema) }),
  v.metadata({ ref: 'DivExpression' }),
)

export type DivExpression = v.InferOutput<typeof DivExpressionSchema>

type DivParamsType = {
  left: v.InferOutput<typeof ExpressionSchema>
  right: v.InferOutput<typeof ExpressionSchema>
  by_zero_default?: (number | null) | undefined
}

export const DivParamsSchema: v.GenericSchema<DivParamsType> = v.pipe(
  v.object({
    left: v.lazy(() => ExpressionSchema),
    right: v.lazy(() => ExpressionSchema),
    by_zero_default: v.optional(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
    ),
  }),
  v.metadata({ ref: 'DivParams' }),
)

export type DivParams = v.InferOutput<typeof DivParamsSchema>

type SqrtExpressionType = { sqrt: v.InferOutput<typeof ExpressionSchema> }

export const SqrtExpressionSchema: v.GenericSchema<SqrtExpressionType> = v.pipe(
  v.object({ sqrt: v.lazy(() => ExpressionSchema) }),
  v.metadata({ ref: 'SqrtExpression' }),
)

export type SqrtExpression = v.InferOutput<typeof SqrtExpressionSchema>

type PowExpressionType = { pow: v.InferOutput<typeof PowParamsSchema> }

export const PowExpressionSchema: v.GenericSchema<PowExpressionType> = v.pipe(
  v.object({ pow: v.lazy(() => PowParamsSchema) }),
  v.metadata({ ref: 'PowExpression' }),
)

export type PowExpression = v.InferOutput<typeof PowExpressionSchema>

type PowParamsType = {
  base: v.InferOutput<typeof ExpressionSchema>
  exponent: v.InferOutput<typeof ExpressionSchema>
}

export const PowParamsSchema: v.GenericSchema<PowParamsType> = v.pipe(
  v.object({ base: v.lazy(() => ExpressionSchema), exponent: v.lazy(() => ExpressionSchema) }),
  v.metadata({ ref: 'PowParams' }),
)

export type PowParams = v.InferOutput<typeof PowParamsSchema>

type ExpExpressionType = { exp: v.InferOutput<typeof ExpressionSchema> }

export const ExpExpressionSchema: v.GenericSchema<ExpExpressionType> = v.pipe(
  v.object({ exp: v.lazy(() => ExpressionSchema) }),
  v.metadata({ ref: 'ExpExpression' }),
)

export type ExpExpression = v.InferOutput<typeof ExpExpressionSchema>

type Log10ExpressionType = { log10: v.InferOutput<typeof ExpressionSchema> }

export const Log10ExpressionSchema: v.GenericSchema<Log10ExpressionType> = v.pipe(
  v.object({ log10: v.lazy(() => ExpressionSchema) }),
  v.metadata({ ref: 'Log10Expression' }),
)

export type Log10Expression = v.InferOutput<typeof Log10ExpressionSchema>

type LnExpressionType = { ln: v.InferOutput<typeof ExpressionSchema> }

export const LnExpressionSchema: v.GenericSchema<LnExpressionType> = v.pipe(
  v.object({ ln: v.lazy(() => ExpressionSchema) }),
  v.metadata({ ref: 'LnExpression' }),
)

export type LnExpression = v.InferOutput<typeof LnExpressionSchema>

type AcoshExpressionType = { acosh: v.InferOutput<typeof ExpressionSchema> }

export const AcoshExpressionSchema: v.GenericSchema<AcoshExpressionType> = v.pipe(
  v.object({ acosh: v.lazy(() => ExpressionSchema) }),
  v.metadata({ ref: 'AcoshExpression' }),
)

export type AcoshExpression = v.InferOutput<typeof AcoshExpressionSchema>

type LinDecayExpressionType = { lin_decay: v.InferOutput<typeof DecayParamsExpressionSchema> }

export const LinDecayExpressionSchema: v.GenericSchema<LinDecayExpressionType> = v.pipe(
  v.object({ lin_decay: v.lazy(() => DecayParamsExpressionSchema) }),
  v.metadata({ ref: 'LinDecayExpression' }),
)

export type LinDecayExpression = v.InferOutput<typeof LinDecayExpressionSchema>

type DecayParamsExpressionType = {
  x: v.InferOutput<typeof ExpressionSchema>
  target?:
    | (v.InferOutput<typeof ExpressionSchema> | ({ [key: string]: unknown } | null))
    | undefined
  scale?: (number | null) | undefined
  midpoint?: (number | null) | undefined
}

export const DecayParamsExpressionSchema: v.GenericSchema<DecayParamsExpressionType> = v.pipe(
  v.object({
    x: v.lazy(() => ExpressionSchema),
    target: v.optional(
      v.pipe(
        v.union([v.lazy(() => ExpressionSchema), v.nullable(v.any())]),
        v.description('The target value to start decaying from. Defaults to 0.'),
      ),
    ),
    scale: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
        ),
      ),
    ),
    midpoint: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DecayParamsExpression' }),
)

export type DecayParamsExpression = v.InferOutput<typeof DecayParamsExpressionSchema>

type ExpDecayExpressionType = { exp_decay: v.InferOutput<typeof DecayParamsExpressionSchema> }

export const ExpDecayExpressionSchema: v.GenericSchema<ExpDecayExpressionType> = v.pipe(
  v.object({ exp_decay: v.lazy(() => DecayParamsExpressionSchema) }),
  v.metadata({ ref: 'ExpDecayExpression' }),
)

export type ExpDecayExpression = v.InferOutput<typeof ExpDecayExpressionSchema>

type GaussDecayExpressionType = { gauss_decay: v.InferOutput<typeof DecayParamsExpressionSchema> }

export const GaussDecayExpressionSchema: v.GenericSchema<GaussDecayExpressionType> = v.pipe(
  v.object({ gauss_decay: v.lazy(() => DecayParamsExpressionSchema) }),
  v.metadata({ ref: 'GaussDecayExpression' }),
)

export type GaussDecayExpression = v.InferOutput<typeof GaussDecayExpressionSchema>

export const FormulaQuerySchema = v.pipe(
  v.object({ formula: ExpressionSchema, defaults: v.optional(v.any(), {}) }),
  v.metadata({ ref: 'FormulaQuery' }),
)

export type FormulaQuery = v.InferOutput<typeof FormulaQuerySchema>

export const SampleSchema = v.pipe(v.literal('random'), v.metadata({ ref: 'Sample' }))

export type Sample = v.InferOutput<typeof SampleSchema>

export const SampleQuerySchema = v.pipe(
  v.object({ sample: SampleSchema }),
  v.metadata({ ref: 'SampleQuery' }),
)

export type SampleQuery = v.InferOutput<typeof SampleQuerySchema>

export const FeedbackItemSchema = v.pipe(
  v.object({
    example: VectorInputSchema,
    score: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  v.metadata({ ref: 'FeedbackItem' }),
)

export type FeedbackItem = v.InferOutput<typeof FeedbackItemSchema>

export const NaiveFeedbackStrategyParamsSchema = v.pipe(
  v.object({
    a: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    b: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(0),
    ),
    c: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  }),
  v.metadata({ ref: 'NaiveFeedbackStrategyParams' }),
)

export type NaiveFeedbackStrategyParams = v.InferOutput<typeof NaiveFeedbackStrategyParamsSchema>

export const NaiveFeedbackStrategySchema = v.pipe(
  v.object({ naive: NaiveFeedbackStrategyParamsSchema }),
  v.metadata({ ref: 'NaiveFeedbackStrategy' }),
)

export type NaiveFeedbackStrategy = v.InferOutput<typeof NaiveFeedbackStrategySchema>

export const FeedbackStrategySchema = v.pipe(
  v.union([NaiveFeedbackStrategySchema]),
  v.metadata({ ref: 'FeedbackStrategy' }),
)

export type FeedbackStrategy = v.InferOutput<typeof FeedbackStrategySchema>

export const RelevanceFeedbackInputSchema = v.pipe(
  v.object({
    target: VectorInputSchema,
    feedback: v.array(FeedbackItemSchema),
    strategy: FeedbackStrategySchema,
  }),
  v.metadata({ ref: 'RelevanceFeedbackInput' }),
)

export type RelevanceFeedbackInput = v.InferOutput<typeof RelevanceFeedbackInputSchema>

export const RelevanceFeedbackQuerySchema = v.pipe(
  v.object({ relevance_feedback: RelevanceFeedbackInputSchema }),
  v.metadata({ ref: 'RelevanceFeedbackQuery' }),
)

export type RelevanceFeedbackQuery = v.InferOutput<typeof RelevanceFeedbackQuerySchema>

export const Bm25ParamsSchema = v.pipe(
  v.partial(
    v.object({
      k: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
        ),
        v.description('Term frequency saturation. Default is 1.2.'),
      ),
      b: v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(1),
          ),
        ),
        v.description('Document length normalization, from 0 (none) to 1 (full). Default is 0.75.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Bm25Params' }),
)

export type Bm25Params = v.InferOutput<typeof Bm25ParamsSchema>

export const Bm25ScoringSchema = v.pipe(
  v.object({ bm25: Bm25ParamsSchema }),
  v.metadata({ ref: 'Bm25Scoring' }),
)

export type Bm25Scoring = v.InferOutput<typeof Bm25ScoringSchema>

export const TextQueryScoringSchema = v.pipe(
  v.pipe(
    v.union([Bm25ScoringSchema]),
    v.description('Parameters of one scorer, keyed by its name.'),
  ),
  v.metadata({ ref: 'TextQueryScoring' }),
)

export type TextQueryScoring = v.InferOutput<typeof TextQueryScoringSchema>

export const TextQueryInputSchema = v.pipe(
  v.object({
    query: v.pipe(
      v.string(),
      v.description("Text to search for, tokenized by the field's text index."),
    ),
    scoring: v.optional(
      v.pipe(
        v.union([TextQueryScoringSchema, v.nullable(v.any())]),
        v.description(
          "Parameters of the scorer, keyed by its name. They must match the `scoring` type of the field's text index. If absent, the scorer runs with its defaults.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'TextQueryInput' }),
)

export type TextQueryInput = v.InferOutput<typeof TextQueryInputSchema>

export const TextInterfaceSchema = v.pipe(
  v.pipe(
    v.union([v.string(), TextQueryInputSchema]),
    v.description('The text to search for, or the text with scorer parameters.'),
  ),
  v.metadata({ ref: 'TextInterface' }),
)

export type TextInterface = v.InferOutput<typeof TextInterfaceSchema>

export const TextQuerySchema = v.pipe(
  v.pipe(
    v.object({ text: TextInterfaceSchema }),
    v.description(
      "Rank by BM25 over the text index of the payload field named by `using`, which must have `scoring` set. A point scores when it holds any of the query's terms: required or excluded terms belong in the request's `filter`.",
    ),
  ),
  v.metadata({ ref: 'TextQuery' }),
)

export type TextQuery = v.InferOutput<typeof TextQuerySchema>

export const QuerySchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'Query' }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const QueryInterfaceSchema = v.pipe(
  v.union([VectorInputSchema, QuerySchema]),
  v.metadata({ ref: 'QueryInterface' }),
)

export type QueryInterface = v.InferOutput<typeof QueryInterfaceSchema>

export const QuantizationSearchParamsSchema = v.pipe(
  v.pipe(
    v.object({
      ignore: v.pipe(
        v.optional(v.boolean(), false),
        v.description('If true, quantized vectors are ignored. Default is false.'),
      ),
      rescore: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'If true, use original vectors to re-score top-k results. Might require more time in case if original vectors are stored on disk. If not set, qdrant decides automatically apply rescoring or not.',
          ),
        ),
      ),
      oversampling: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(1))),
          v.description(
            'Oversampling factor for quantization. Default is 1.0.\n\nDefines how many extra vectors should be preselected using quantized index, and then re-scored using original vectors.\n\nFor example, if `oversampling` is 2.4 and `limit` is 100, then 240 vectors will be preselected using quantized index, and then top-100 will be returned after re-scoring.',
          ),
        ),
      ),
    }),
    v.description('Additional parameters of the search'),
  ),
  v.metadata({ ref: 'QuantizationSearchParams' }),
)

export type QuantizationSearchParams = v.InferOutput<typeof QuantizationSearchParamsSchema>

export const AcornSearchParamsSchema = v.pipe(
  v.pipe(
    v.object({
      enable: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If true, then ACORN may be used for the HNSW search based on filters selectivity. Improves search recall for searches with multiple low-selectivity payload filters, at cost of performance.',
        ),
      ),
      max_selectivity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            'Maximum selectivity of filters to enable ACORN.\n\nIf estimated filters selectivity is higher than this value, ACORN will not be used. Selectivity is estimated as: `estimated number of points satisfying the filters / total number of points`.\n\n0.0 for never, 1.0 for always. Default is 0.4.',
          ),
        ),
      ),
    }),
    v.description('ACORN-related search parameters'),
  ),
  v.metadata({ ref: 'AcornSearchParams' }),
)

export type AcornSearchParams = v.InferOutput<typeof AcornSearchParamsSchema>

export const IdfScopeSchema = v.pipe(
  v.pipe(v.literal('global'), v.description('Named IDF scope without a corpus filter.')),
  v.metadata({ ref: 'IdfScope' }),
)

export type IdfScope = v.InferOutput<typeof IdfScopeSchema>

export const IdfCorpusParamsSchema = v.pipe(
  v.pipe(
    v.object({ corpus: FilterSchema }),
    v.description('IDF statistics computed over the points matching a corpus filter.'),
  ),
  v.metadata({ ref: 'IdfCorpusParams' }),
)

export type IdfCorpusParams = v.InferOutput<typeof IdfCorpusParamsSchema>

export const IdfParamsSchema = v.pipe(
  v.pipe(
    v.union([IdfScopeSchema, IdfCorpusParamsSchema]),
    v.description(
      'Population over which IDF statistics are computed for scoring — the *IDF corpus*.\n\n- `"global"` — collection-wide statistics, same as omitting the parameter. - `{ "corpus": <filter> }` — document count and per-term document frequencies (and, for BM25 over a text index, the average document length) are computed over the points matching the corpus filter only. The corpus is independent of the retrieval filter and is usually broader than it.',
    ),
  ),
  v.metadata({ ref: 'IdfParams' }),
)

export type IdfParams = v.InferOutput<typeof IdfParamsSchema>

export const SearchParamsSchema = v.pipe(
  v.pipe(
    v.object({
      hnsw_ef: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'Params relevant to HNSW index Size of the beam in a beam-search. Larger the value - more accurate the result, more time required for search.',
          ),
        ),
      ),
      exact: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Search without approximation. If set to true, search may run long but with exact results. Cannot be used together with `max_sparse_dims`.',
        ),
      ),
      quantization: v.optional(
        v.pipe(
          v.union([QuantizationSearchParamsSchema, v.nullable(v.any())]),
          v.description('Quantization params'),
        ),
      ),
      indexed_only: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If enabled, the engine will only perform search among indexed or small segments. Using this option prevents slow searches in case of delayed index, but does not guarantee that all uploaded vectors will be included in search results',
        ),
      ),
      acorn: v.optional(
        v.pipe(
          v.union([AcornSearchParamsSchema, v.nullable(v.any())]),
          v.description('ACORN search params'),
        ),
      ),
      idf: v.optional(
        v.pipe(
          v.union([IdfParamsSchema, v.nullable(v.any())]),
          v.description(
            'Which population IDF statistics are computed over. By default (or with explicit `"global"`) statistics are collection-wide. Only applicable to sparse vectors with the IDF modifier enabled, and to BM25 over a text index.',
          ),
        ),
      ),
      max_sparse_dims: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            "Only applicable to sparse vectors. Keep only the provided number of dimensions from the query. Dimensions are selected by largest absolute weight. This parameter enables approximate sparse search (Qdrant's default is exact): use with caution. Cannot be used together with `exact`.",
          ),
        ),
      ),
    }),
    v.description('Additional parameters of the search'),
  ),
  v.metadata({ ref: 'SearchParams' }),
)

export type SearchParams = v.InferOutput<typeof SearchParamsSchema>

export const LookupLocationSchema = v.pipe(
  v.pipe(
    v.object({
      collection: v.pipe(v.string(), v.description('Name of the collection used for lookup')),
      vector: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description(
          'Optional name of the vector field within the collection. If not provided, the default vector field will be used.',
        ),
      ),
      shard_key: v.optional(
        v.pipe(
          v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
          v.description(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        ),
      ),
    }),
    v.description(
      'Defines a location to use for looking up the vector. Specifies collection and vector field name.',
    ),
  ),
  v.metadata({ ref: 'LookupLocation' }),
)

export type LookupLocation = v.InferOutput<typeof LookupLocationSchema>

type PrefetchType = {
  prefetch?: (PrefetchType | PrefetchType[] | ({ [key: string]: unknown } | null)) | undefined
  query?:
    | (v.InferOutput<typeof QueryInterfaceSchema> | ({ [key: string]: unknown } | null))
    | undefined
  using?: (string | null) | undefined
  filter?: (v.InferOutput<typeof FilterSchema> | ({ [key: string]: unknown } | null)) | undefined
  params?:
    | (v.InferOutput<typeof SearchParamsSchema> | ({ [key: string]: unknown } | null))
    | undefined
  score_threshold?: (number | null) | undefined
  limit?: (number | null) | undefined
  lookup_from?:
    | (v.InferOutput<typeof LookupLocationSchema> | ({ [key: string]: unknown } | null))
    | undefined
}

export const PrefetchSchema: v.GenericSchema<PrefetchType> = v.pipe(
  v.object({
    prefetch: v.pipe(
      v.optional(
        v.union([
          v.lazy(() => PrefetchSchema),
          v.array(v.lazy(() => PrefetchSchema)),
          v.nullable(v.any()),
        ]),
        null,
      ),
      v.description(
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetches.',
      ),
    ),
    query: v.optional(
      v.pipe(
        v.union([QueryInterfaceSchema, v.nullable(v.any())]),
        v.description(
          'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
        ),
      ),
    ),
    using: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        ),
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.union([FilterSchema, v.nullable(v.any())]),
        v.description(
          'Filter conditions - return only those points that satisfy the specified conditions.',
        ),
      ),
    ),
    params: v.optional(
      v.pipe(
        v.union([SearchParamsSchema, v.nullable(v.any())]),
        v.description('Search params for when there is no prefetch'),
      ),
    ),
    score_threshold: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Return points with scores better than this threshold.'),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max number of points to return. Default is 10.'),
      ),
    ),
    lookup_from: v.pipe(
      v.optional(v.union([LookupLocationSchema, v.nullable(v.any())]), null),
      v.description(
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
      ),
    ),
  }),
  v.metadata({ ref: 'Prefetch' }),
)

export type Prefetch = v.InferOutput<typeof PrefetchSchema>

export const QueryRequestSchema = v.pipe(
  v.object({
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
    prefetch: v.pipe(
      v.optional(v.union([PrefetchSchema, v.array(PrefetchSchema), v.nullable(v.any())]), null),
      v.description(
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
      ),
    ),
    query: v.optional(
      v.pipe(
        v.union([QueryInterfaceSchema, v.nullable(v.any())]),
        v.description(
          'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
        ),
      ),
    ),
    using: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        ),
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.union([FilterSchema, v.nullable(v.any())]),
        v.description(
          'Filter conditions - return only those points that satisfy the specified conditions.',
        ),
      ),
    ),
    params: v.optional(
      v.pipe(
        v.union([SearchParamsSchema, v.nullable(v.any())]),
        v.description('Search params for when there is no prefetch'),
      ),
    ),
    score_threshold: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Return points with scores better than this threshold.'),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max number of points to return. Default is 10.'),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Offset of the result. Skip this many points. Default is 0'),
      ),
    ),
    with_vector: v.optional(
      v.pipe(
        v.union([WithVectorSchema, v.nullable(v.any())]),
        v.description(
          'Options for specifying which vectors to include into the response. Default is false.',
        ),
      ),
    ),
    with_payload: v.optional(
      v.pipe(
        v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]),
        v.description('Options for specifying which payload to include or not. Default is false.'),
      ),
    ),
    lookup_from: v.pipe(
      v.optional(v.union([LookupLocationSchema, v.nullable(v.any())]), null),
      v.description(
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
      ),
    ),
  }),
  v.metadata({ ref: 'QueryRequest' }),
)

export type QueryRequest = v.InferOutput<typeof QueryRequestSchema>

export const BatchErrorModeSchema = v.pipe(
  v.pipe(
    v.picklist(['fail_batch', 'fail_query']),
    v.description(
      'Defines how an error in one of the queries of a batch affects the whole batch\n\n* `fail_batch` - default, an error in any query fails the whole batch request * `fail_query` - an error caused by a query itself (e.g. a referenced point is not found) fails only that query. Its result is returned with empty `points` and the `error` field set, other queries are executed normally. Errors not related to a specific query (e.g. timeout, unavailable shards, strict mode) still fail the whole batch.',
    ),
  ),
  v.metadata({ ref: 'BatchErrorMode' }),
)

export type BatchErrorMode = v.InferOutput<typeof BatchErrorModeSchema>

export const QueryRequestBatchSchema = v.pipe(
  v.object({
    searches: v.array(QueryRequestSchema),
    on_error: v.optional(
      v.pipe(
        v.union([BatchErrorModeSchema, v.nullable(v.any())]),
        v.description('What to do if one of the queries in the batch fails. Default: `fail_batch`'),
      ),
    ),
  }),
  v.metadata({ ref: 'QueryRequestBatch' }),
)

export type QueryRequestBatch = v.InferOutput<typeof QueryRequestBatchSchema>

export const QueryBatchErrorCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['point_not_found', 'not_found', 'bad_request', 'other']),
    v.description(
      'Category of an error of a single query in a batch\n\n* `point_not_found` - a point referenced by the query (e.g. as a recommend example) does not exist * `not_found` - some other object referenced by the query does not exist * `bad_request` - the query is invalid * `other` - any other error',
    ),
  ),
  v.metadata({ ref: 'QueryBatchErrorCode' }),
)

export type QueryBatchErrorCode = v.InferOutput<typeof QueryBatchErrorCodeSchema>

export const QueryBatchErrorSchema = v.pipe(
  v.pipe(
    v.object({
      code: QueryBatchErrorCodeSchema,
      message: v.pipe(v.string(), v.description('Human-readable description of the error')),
      point_id: v.optional(
        v.pipe(
          v.union([ExtendedPointIdSchema, v.nullable(v.any())]),
          v.description('ID of the point which was not found, if `code` is `point_not_found`'),
        ),
      ),
    }),
    v.description('Error of a single query in a batch'),
  ),
  v.metadata({ ref: 'QueryBatchError' }),
)

export type QueryBatchError = v.InferOutput<typeof QueryBatchErrorSchema>

export const QueryResponseSchema = v.pipe(
  v.object({
    points: v.array(ScoredPointSchema),
    error: v.optional(
      v.pipe(
        v.union([QueryBatchErrorSchema, v.nullable(v.any())]),
        v.description(
          'Error of this query, if it failed. Only set in batch responses requested with `on_error: fail_query`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'QueryResponse' }),
)

export type QueryResponse = v.InferOutput<typeof QueryResponseSchema>

export const WithLookupSchema = v.pipe(
  v.object({
    collection: v.pipe(
      v.string(),
      v.description('Name of the collection to use for points lookup'),
    ),
    with_payload: v.pipe(
      v.optional(v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]), true),
      v.description('Options for specifying which payload to include (or not)'),
    ),
    with_vectors: v.pipe(
      v.optional(v.union([WithVectorSchema, v.nullable(v.any())]), null),
      v.description('Options for specifying which vectors to include (or not)'),
    ),
  }),
  v.metadata({ ref: 'WithLookup' }),
)

export type WithLookup = v.InferOutput<typeof WithLookupSchema>

export const WithLookupInterfaceSchema = v.pipe(
  v.union([v.string(), WithLookupSchema]),
  v.metadata({ ref: 'WithLookupInterface' }),
)

export type WithLookupInterface = v.InferOutput<typeof WithLookupInterfaceSchema>

export const QueryGroupsRequestSchema = v.pipe(
  v.object({
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
    prefetch: v.pipe(
      v.optional(v.union([PrefetchSchema, v.array(PrefetchSchema), v.nullable(v.any())]), null),
      v.description(
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
      ),
    ),
    query: v.optional(
      v.pipe(
        v.union([QueryInterfaceSchema, v.nullable(v.any())]),
        v.description(
          'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
        ),
      ),
    ),
    using: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        ),
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.union([FilterSchema, v.nullable(v.any())]),
        v.description(
          'Filter conditions - return only those points that satisfy the specified conditions.',
        ),
      ),
    ),
    params: v.optional(
      v.pipe(
        v.union([SearchParamsSchema, v.nullable(v.any())]),
        v.description('Search params for when there is no prefetch'),
      ),
    ),
    score_threshold: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Return points with scores better than this threshold.'),
      ),
    ),
    with_vector: v.optional(
      v.pipe(
        v.union([WithVectorSchema, v.nullable(v.any())]),
        v.description(
          'Options for specifying which vectors to include into the response. Default is false.',
        ),
      ),
    ),
    with_payload: v.optional(
      v.pipe(
        v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]),
        v.description('Options for specifying which payload to include or not. Default is false.'),
      ),
    ),
    lookup_from: v.pipe(
      v.optional(v.union([LookupLocationSchema, v.nullable(v.any())]), null),
      v.description(
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
      ),
    ),
    group_by: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
      ),
    ),
    group_size: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Maximum amount of points to return per group. Default is 3.'),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Maximum amount of groups to return. Default is 10.'),
      ),
    ),
    with_lookup: v.optional(
      v.pipe(
        v.union([WithLookupInterfaceSchema, v.nullable(v.any())]),
        v.description('Look for points in another collection using the group ids'),
      ),
    ),
  }),
  v.metadata({ ref: 'QueryGroupsRequest' }),
)

export type QueryGroupsRequest = v.InferOutput<typeof QueryGroupsRequestSchema>

export const SearchMatrixRequestSchema = v.pipe(
  v.partial(
    v.object({
      shard_key: v.pipe(
        v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
        v.description(
          'Specify in which shards to look for the points, if not specified - look in all shards',
        ),
      ),
      filter: v.pipe(
        v.union([FilterSchema, v.nullable(v.any())]),
        v.description('Look only for points which satisfies this conditions'),
      ),
      sample: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(2))),
        v.description('How many points to select and search within. Default is 10.'),
      ),
      limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('How many neighbours per sample to find. Default is 3.'),
      ),
      using: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Define which vector name to use for querying. If missing, the default vector is used.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchMatrixRequest' }),
)

export type SearchMatrixRequest = v.InferOutput<typeof SearchMatrixRequestSchema>

export const SearchMatrixOffsetsResponseSchema = v.pipe(
  v.object({
    offsets_row: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
      ),
      v.description('Row indices of the matrix'),
    ),
    offsets_col: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
      ),
      v.description('Column indices of the matrix'),
    ),
    scores: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description('Scores associated with matrix coordinates'),
    ),
    ids: v.pipe(v.array(ExtendedPointIdSchema), v.description('Ids of the points in order')),
  }),
  v.metadata({ ref: 'SearchMatrixOffsetsResponse' }),
)

export type SearchMatrixOffsetsResponse = v.InferOutput<typeof SearchMatrixOffsetsResponseSchema>

export const SearchMatrixPairSchema = v.pipe(
  v.pipe(
    v.object({
      a: ExtendedPointIdSchema,
      b: ExtendedPointIdSchema,
      score: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
    v.description('Pair of points (a, b) with score'),
  ),
  v.metadata({ ref: 'SearchMatrixPair' }),
)

export type SearchMatrixPair = v.InferOutput<typeof SearchMatrixPairSchema>

export const SearchMatrixPairsResponseSchema = v.pipe(
  v.object({
    pairs: v.pipe(
      v.array(SearchMatrixPairSchema),
      v.description('List of pairs of points with scores'),
    ),
  }),
  v.metadata({ ref: 'SearchMatrixPairsResponse' }),
)

export type SearchMatrixPairsResponse = v.InferOutput<typeof SearchMatrixPairsResponseSchema>

export const FacetRequestSchema = v.pipe(
  v.object({
    shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
    key: v.pipe(v.string(), v.description('Payload key to use for faceting.')),
    limit: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Max number of hits to return. Default is 10.'),
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.union([FilterSchema, v.nullable(v.any())]),
        v.description('Filter conditions - only consider points that satisfy these conditions.'),
      ),
    ),
    exact: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FacetRequest' }),
)

export type FacetRequest = v.InferOutput<typeof FacetRequestSchema>

export const FacetValueSchema = v.pipe(
  v.union([
    v.string(),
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
    v.boolean(),
  ]),
  v.metadata({ ref: 'FacetValue' }),
)

export type FacetValue = v.InferOutput<typeof FacetValueSchema>

export const FacetValueHitSchema = v.pipe(
  v.object({ value: FacetValueSchema, count: v.pipe(v.number(), v.integer(), v.minValue(0)) }),
  v.metadata({ ref: 'FacetValueHit' }),
)

export type FacetValueHit = v.InferOutput<typeof FacetValueHitSchema>

export const FacetResponseSchema = v.pipe(
  v.object({ hits: v.array(FacetValueHitSchema) }),
  v.metadata({ ref: 'FacetResponse' }),
)

export type FacetResponse = v.InferOutput<typeof FacetResponseSchema>

export const ModelUsageSchema = v.pipe(
  v.object({
    tokens: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
      v.minValue(0n),
    ),
  }),
  v.metadata({ ref: 'ModelUsage' }),
)

export type ModelUsage = v.InferOutput<typeof ModelUsageSchema>

export const InferenceUsageSchema = v.pipe(
  v.object({ models: v.record(v.string(), ModelUsageSchema) }),
  v.metadata({ ref: 'InferenceUsage' }),
)

export type InferenceUsage = v.InferOutput<typeof InferenceUsageSchema>

export const UsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hardware: v.union([HardwareUsageSchema, v.nullable(v.any())]),
        inference: v.union([InferenceUsageSchema, v.nullable(v.any())]),
      }),
    ),
    v.description('Usage of the hardware resources, spent to process the request'),
  ),
  v.metadata({ ref: 'Usage' }),
)

export type Usage = v.InferOutput<typeof UsageSchema>

export const ShardKeyDescriptionSchema = v.pipe(
  v.object({ key: ShardKeySchema }),
  v.metadata({ ref: 'ShardKeyDescription' }),
)

export type ShardKeyDescription = v.InferOutput<typeof ShardKeyDescriptionSchema>

export const ShardKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      shard_keys: v.pipe(
        v.nullable(v.array(ShardKeyDescriptionSchema)),
        v.description('The existing shard keys. Only available when sharding method is `custom`'),
      ),
    }),
  ),
  v.metadata({ ref: 'ShardKeysResponse' }),
)

export type ShardKeysResponse = v.InferOutput<typeof ShardKeysResponseSchema>

export const OptimizationsSummarySchema = v.pipe(
  v.object({
    queued_optimizations: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Number of pending optimizations in the queue. Each optimization will take one or more unoptimized segments and produce one optimized segment.',
      ),
    ),
    queued_segments: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of unoptimized segments in the queue.'),
    ),
    queued_points: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of points in unoptimized segments in the queue.'),
    ),
    idle_segments: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description("Number of segments that don't require optimization."),
    ),
  }),
  v.metadata({ ref: 'OptimizationsSummary' }),
)

export type OptimizationsSummary = v.InferOutput<typeof OptimizationsSummarySchema>

export const OptimizationSegmentInfoSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the segment.'),
    ),
    points_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of non-deleted points in the segment.'),
    ),
  }),
  v.metadata({ ref: 'OptimizationSegmentInfo' }),
)

export type OptimizationSegmentInfo = v.InferOutput<typeof OptimizationSegmentInfoSchema>

type ProgressTreeType = {
  name: string
  started_at?: (string | null) | undefined
  finished_at?: (string | null) | undefined
  duration_sec?: (number | null) | undefined
  done?: (number | null) | undefined
  total?: (number | null) | undefined
  children?: ProgressTreeType[] | undefined
}

export const ProgressTreeSchema: v.GenericSchema<ProgressTreeType> = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the operation.')),
    started_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the operation started.'),
      ),
    ),
    finished_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the operation finished.'),
      ),
    ),
    duration_sec: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description('For finished operations, how long they took, in seconds.'),
      ),
    ),
    done: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
        v.description('Number of completed units of work, if applicable.'),
      ),
    ),
    total: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
            v.minValue(0n),
          ),
        ),
        v.description('Total number of units of work, if applicable and known.'),
      ),
    ),
    children: v.optional(
      v.pipe(v.array(v.lazy(() => ProgressTreeSchema)), v.description('Child operations.')),
    ),
  }),
  v.metadata({ ref: 'ProgressTree' }),
)

export type ProgressTree = v.InferOutput<typeof ProgressTreeSchema>

export const OptimizationSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique identifier of the optimization process.\n\nAfter the optimization is complete, a new segment will be created with this UUID.',
      ),
    ),
    optimizer: v.pipe(
      v.string(),
      v.description('Name of the optimizer that performed this optimization.'),
    ),
    status: TrackerStatusSchema,
    segments: v.pipe(
      v.array(OptimizationSegmentInfoSchema),
      v.description(
        'Segments being optimized.\n\nAfter the optimization is complete, these segments will be replaced by the new optimized segment.',
      ),
    ),
    progress: ProgressTreeSchema,
  }),
  v.metadata({ ref: 'Optimization' }),
)

export type Optimization = v.InferOutput<typeof OptimizationSchema>

export const PendingOptimizationSchema = v.pipe(
  v.object({
    optimizer: v.pipe(
      v.string(),
      v.description('Name of the optimizer that scheduled this optimization.'),
    ),
    segments: v.pipe(
      v.array(OptimizationSegmentInfoSchema),
      v.description('Segments that will be optimized.'),
    ),
  }),
  v.metadata({ ref: 'PendingOptimization' }),
)

export type PendingOptimization = v.InferOutput<typeof PendingOptimizationSchema>

export const OptimizationsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      summary: OptimizationsSummarySchema,
      running: v.pipe(
        v.array(OptimizationSchema),
        v.description('Currently running optimizations.'),
      ),
      queued: v.optional(
        v.pipe(
          v.nullable(v.array(PendingOptimizationSchema)),
          v.description('An estimated queue of pending optimizations. Requires `?with=queued`.'),
        ),
      ),
      completed: v.optional(
        v.pipe(
          v.nullable(v.array(OptimizationSchema)),
          v.description(
            'Completed optimizations. Requires `?with=completed`. Limited by `?completed_limit=N`.',
          ),
        ),
      ),
      idle_segments: v.optional(
        v.pipe(
          v.nullable(v.array(OptimizationSegmentInfoSchema)),
          v.description(
            "Segments that don't require optimization. Requires `?with=idle_segments`.",
          ),
        ),
      ),
    }),
    v.description('Optimizations progress for the collection'),
  ),
  v.metadata({ ref: 'OptimizationsResponse' }),
)

export type OptimizationsResponse = v.InferOutput<typeof OptimizationsResponseSchema>

export const DistributedReplicaTelemetrySchema = v.pipe(
  v.object({
    peer_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.description('Peer ID hosting this replica'),
    ),
    state: ReplicaStateSchema,
    status: v.optional(
      v.pipe(v.union([ShardStatusSchema, v.nullable(v.any())]), v.description('Shard status')),
    ),
    total_optimized_points: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Total optimized points'),
      ),
    ),
    vectors_size_bytes: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Estimated vectors size in bytes'),
      ),
    ),
    payloads_size_bytes: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Estimated payloads size in bytes'),
      ),
    ),
    num_points: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Approximate number of points'),
      ),
    ),
    num_vectors: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Approximate number of vectors'),
      ),
    ),
    num_vectors_by_name: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0)))),
        v.description('Approximate number of vectors by name'),
      ),
    ),
    shard_cleaning_status: v.optional(
      v.pipe(
        v.union([ShardCleanStatusTelemetrySchema, v.nullable(v.any())]),
        v.description(
          'Shard cleaning task status. After a resharding, a cleanup task is performed to remove outdated points from this shard.',
        ),
      ),
    ),
    partial_snapshot: v.optional(
      v.pipe(
        v.union([PartialSnapshotTelemetrySchema, v.nullable(v.any())]),
        v.description('Partial snapshot telemetry'),
      ),
    ),
  }),
  v.metadata({ ref: 'DistributedReplicaTelemetry' }),
)

export type DistributedReplicaTelemetry = v.InferOutput<typeof DistributedReplicaTelemetrySchema>

export const DistributedShardTelemetrySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
      v.description('Shard ID'),
    ),
    key: v.optional(
      v.pipe(v.union([ShardKeySchema, v.nullable(v.any())]), v.description('Optional shard key')),
    ),
    replicas: v.pipe(
      v.array(DistributedReplicaTelemetrySchema),
      v.description('Replica information'),
    ),
  }),
  v.metadata({ ref: 'DistributedShardTelemetry' }),
)

export type DistributedShardTelemetry = v.InferOutput<typeof DistributedShardTelemetrySchema>

export const DistributedCollectionTelemetrySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Collection name')),
    shards: v.optional(
      v.pipe(
        v.nullable(v.array(DistributedShardTelemetrySchema)),
        v.description('Shards topology'),
      ),
    ),
    reshardings: v.optional(
      v.pipe(
        v.nullable(v.array(ReshardingInfoSchema)),
        v.description('Ongoing resharding operations'),
      ),
    ),
    shard_transfers: v.optional(
      v.pipe(
        v.nullable(v.array(ShardTransferInfoSchema)),
        v.description('Ongoing shard transfers'),
      ),
    ),
  }),
  v.metadata({ ref: 'DistributedCollectionTelemetry' }),
)

export type DistributedCollectionTelemetry = v.InferOutput<
  typeof DistributedCollectionTelemetrySchema
>

export const DistributedPeerDetailsSchema = v.pipe(
  v.object({
    version: v.pipe(v.string(), v.description('Qdrant version')),
    role: v.optional(
      v.pipe(
        v.union([StateRoleSchema, v.nullable(v.any())]),
        v.description('Consensus role for the peer'),
      ),
    ),
    is_voter: v.pipe(v.boolean(), v.description('Whether it can participate in leader elections')),
    term: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.description('Election term'),
    ),
    commit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.description('Latest accepted commit'),
    ),
    num_pending_operations: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
      v.description('Number of operations pending for being applied'),
    ),
    consensus_thread_status: ConsensusThreadStatusSchema,
  }),
  v.metadata({ ref: 'DistributedPeerDetails' }),
)

export type DistributedPeerDetails = v.InferOutput<typeof DistributedPeerDetailsSchema>

export const DistributedPeerInfoSchema = v.pipe(
  v.object({
    uri: v.pipe(v.string(), v.description('URI of the peer')),
    responsive: v.pipe(v.boolean(), v.description('Whether this peer responded for this request')),
    details: v.optional(
      v.pipe(
        v.union([DistributedPeerDetailsSchema, v.nullable(v.any())]),
        v.description('If responsive, these details should be available'),
      ),
    ),
  }),
  v.metadata({ ref: 'DistributedPeerInfo' }),
)

export type DistributedPeerInfo = v.InferOutput<typeof DistributedPeerInfoSchema>

export const DistributedClusterTelemetrySchema = v.pipe(
  v.object({
    enabled: v.boolean(),
    number_of_peers: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
      ),
    ),
    peers: v.record(v.string(), DistributedPeerInfoSchema),
  }),
  v.metadata({ ref: 'DistributedClusterTelemetry' }),
)

export type DistributedClusterTelemetry = v.InferOutput<typeof DistributedClusterTelemetrySchema>

export const DistributedTelemetryDataSchema = v.pipe(
  v.object({
    collections: v.record(v.string(), DistributedCollectionTelemetrySchema),
    cluster: v.optional(v.union([DistributedClusterTelemetrySchema, v.nullable(v.any())])),
  }),
  v.metadata({ ref: 'DistributedTelemetryData' }),
)

export type DistributedTelemetryData = v.InferOutput<typeof DistributedTelemetryDataSchema>

export const DenseVectorConfigSchema = v.pipe(
  v.pipe(
    v.object({
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536)),
        v.description('Dimensionality of the vectors'),
      ),
      distance: DistanceSchema,
      multivector_config: v.optional(
        v.pipe(
          v.union([MultiVectorConfigSchema, v.nullable(v.any())]),
          v.description('Configuration for multi-vector points (e.g., ColBERT)'),
        ),
      ),
      datatype: v.optional(
        v.pipe(
          v.union([VectorStorageDatatypeSchema, v.nullable(v.any())]),
          v.description('Element storage type (Float32, Float16, Uint8, Turbo4, Turbo8, Turbo16)'),
        ),
      ),
    }),
    v.description(
      'Configuration for creating a new dense named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation. Storage type, index type, and quantization are inferred.',
    ),
  ),
  v.metadata({ ref: 'DenseVectorConfig' }),
)

export type DenseVectorConfig = v.InferOutput<typeof DenseVectorConfigSchema>

export const DenseVectorNameConfigSchema = v.pipe(
  v.pipe(
    v.object({ dense: DenseVectorConfigSchema }),
    v.description('Wrapper for dense vector creation config.'),
  ),
  v.metadata({ ref: 'DenseVectorNameConfig' }),
)

export type DenseVectorNameConfig = v.InferOutput<typeof DenseVectorNameConfigSchema>

export const SparseVectorConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modifier: v.pipe(
          v.union([ModifierSchema, v.nullable(v.any())]),
          v.description('Value modifier for sparse vectors (e.g., IDF)'),
        ),
        datatype: v.pipe(
          v.union([VectorStorageDatatypeSchema, v.nullable(v.any())]),
          v.description('Datatype used to store weights in the index'),
        ),
      }),
    ),
    v.description(
      'Configuration for creating a new sparse named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation.',
    ),
  ),
  v.metadata({ ref: 'SparseVectorConfig' }),
)

export type SparseVectorConfig = v.InferOutput<typeof SparseVectorConfigSchema>

export const SparseVectorNameConfigSchema = v.pipe(
  v.pipe(
    v.object({ sparse: SparseVectorConfigSchema }),
    v.description('Wrapper for sparse vector creation config.'),
  ),
  v.metadata({ ref: 'SparseVectorNameConfig' }),
)

export type SparseVectorNameConfig = v.InferOutput<typeof SparseVectorNameConfigSchema>

export const VectorNameConfigSchema = v.pipe(
  v.pipe(
    v.union([DenseVectorNameConfigSchema, SparseVectorNameConfigSchema]),
    v.description(
      'Configuration for creating a new named vector.\n\nContains only the immutable properties that define a vector space. Storage type, index, and quantization are determined automatically based on the segment type and can be configured separately later.\n\nExample JSON for a dense vector: ```json { "dense": { "size": 768, "distance": "Cosine" } } ```\n\nExample JSON for a sparse vector: ```json { "sparse": { "modifier": "Idf" } } ```',
    ),
  ),
  v.metadata({ ref: 'VectorNameConfig' }),
)

export type VectorNameConfig = v.InferOutput<typeof VectorNameConfigSchema>

export const QuotaUsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resident_memory_percent: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
          ),
        ),
        disk_usage_percent: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            "Used space of this node's storage filesystem, as a percentage of its capacity.",
          ),
        ),
      }),
    ),
    v.description(
      'Utilization of the quota-managed resources **on this node alone** — memory and disk are node-local, so a peer under its limit says nothing about the rest of the cluster.\n\nA field is `null` when the platform does not expose the underlying stat.',
    ),
  ),
  v.metadata({ ref: 'QuotaUsage' }),
)

export type QuotaUsage = v.InferOutput<typeof QuotaUsageSchema>

export const PeerQuotaUsageSchema = v.pipe(
  v.pipe(
    v.object({
      exceeded: v.pipe(
        v.boolean(),
        v.description(
          'Whether this peer is at or over one of the enforced limits, and so is currently refusing updates. Always false while the quota is disabled.',
        ),
      ),
      resident_memory_percent: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
          ),
        ),
      ),
      disk_usage_percent: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            "Used space of this node's storage filesystem, as a percentage of its capacity.",
          ),
        ),
      ),
    }),
    v.description('What one peer reports about the quota it is enforcing.'),
  ),
  v.metadata({ ref: 'PeerQuotaUsage' }),
)

export type PeerQuotaUsage = v.InferOutput<typeof PeerQuotaUsageSchema>

export const QuotaStatusSchema = v.pipe(
  v.pipe(
    v.object({
      config: QuotaConfigSchema,
      usage: QuotaUsageSchema,
      peers: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), PeerQuotaUsageSchema)),
          v.description(
            'Utilization reported by each peer, keyed by peer ID, including the one that served the request.\n\nOnly peers that answered are listed: a peer missing from the map could not be reached, which is itself worth seeing. Absent entirely outside distributed mode, where there are no peers to ask.',
          ),
        ),
      ),
    }),
    v.description(
      'Quota configuration in effect, and how close each peer is to it.\n\nThe configuration is cluster-wide; the utilization is not. `usage` is the node that served the request, and `peers` is what every peer that answered reports about itself — memory and disk are node-local, so one peer being under its limit says nothing about the others.',
    ),
  ),
  v.metadata({ ref: 'QuotaStatus' }),
)

export type QuotaStatus = v.InferOutput<typeof QuotaStatusSchema>

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api-key',
  description: 'Authorization key, either read-write or read-only',
}
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
