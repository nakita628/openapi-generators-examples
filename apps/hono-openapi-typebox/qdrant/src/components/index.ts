import { Type, type Static } from 'typebox'

export const ErrorResponseSchema = Type.Object(
  {
    time: Type.Optional(Type.Number({ description: 'Time spent to process this request' })),
    status: Type.Optional(
      Type.Object({
        error: Type.Optional(Type.String({ description: 'Description of the occurred error.' })),
      }),
    ),
    result: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const CollectionDescriptionSchema = Type.Object(
  { name: Type.String() },
  { ref: 'CollectionDescription' },
)

export type CollectionDescription = Static<typeof CollectionDescriptionSchema>

export const CollectionsResponseSchema = Type.Object(
  { collections: Type.Array(CollectionDescriptionSchema) },
  {
    ref: 'CollectionsResponse',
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
  },
)

export type CollectionsResponse = Static<typeof CollectionsResponseSchema>

export const CollectionStatusSchema = Type.Union(
  [Type.Literal('green'), Type.Literal('yellow'), Type.Literal('grey'), Type.Literal('red')],
  {
    ref: 'CollectionStatus',
    description:
      "Current state of the collection. `Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
  },
)

export type CollectionStatus = Static<typeof CollectionStatusSchema>

export const OptimizersStatusSchema = Type.Union(
  [
    Type.Literal('ok', { description: 'Optimizers are reporting as expected' }),
    Type.Object(
      { error: Type.String() },
      { additionalProperties: false, description: 'Something wrong happened with optimizers' },
    ),
  ],
  { ref: 'OptimizersStatus', description: 'Current state of the collection' },
)

export type OptimizersStatus = Static<typeof OptimizersStatusSchema>

export const CollectionWarningSchema = Type.Object(
  { message: Type.String({ description: 'Warning message' }) },
  { ref: 'CollectionWarning' },
)

export type CollectionWarning = Static<typeof CollectionWarningSchema>

export const DistanceSchema = Type.Union(
  [Type.Literal('Cosine'), Type.Literal('Euclid'), Type.Literal('Dot'), Type.Literal('Manhattan')],
  {
    ref: 'Distance',
    description:
      'Type of internal tags, build from payload Distance function types used to compare vectors',
  },
)

export type Distance = Static<typeof DistanceSchema>

export const MemorySchema = Type.Union(
  [Type.Literal('cold'), Type.Literal('cached'), Type.Literal('pinned')],
  {
    ref: 'Memory',
    description:
      "Memory placement of a component's data.\n\nData is always persisted on disk regardless of this setting; it only controls how the data is held in RAM.\n\nOptions:\n\n* `Cold` - Data is not pre-loaded from disk to RAM. Preferred for rarely queried components or components larger than RAM size. First request might be slow, but data is cached with usage.\n\n* `Cached` - Data is pre-loaded into disk-cache RAM on start. First request is fast, but data may be evicted if there is not enough memory and some other component's data is used more frequently.\n\n* `Pinned` - Data is loaded in RAM and never evicted. First request is fast, but the component must fit in RAM at all times. Recommended for frequently queried small components like quantized vectors or primary indexes.",
  },
)

export type Memory = Static<typeof MemorySchema>

export const IndexingAlgorithmSchema = Type.Union([Type.Literal('auto'), Type.Literal('hnsw')], {
  ref: 'IndexingAlgorithm',
  description:
    'Algorithm that builds the HNSW graph. Searches work the same way on graphs built by any of them.\n\n* `auto` - Pick per segment: PiPNN for the main graph of large segments with vectors it supports, HNSW otherwise. Default.\n\n* `hnsw` - Insert the points one by one into the graph. `ef_construct` controls the quality.',
})

export type IndexingAlgorithm = Static<typeof IndexingAlgorithmSchema>

export const IndexingEffortSchema = Type.Union(
  [Type.Literal('low'), Type.Literal('medium'), Type.Literal('high'), Type.Literal('xhigh')],
  {
    ref: 'IndexingEffort',
    description:
      'How much work the graph build may spend on quality. Higher efforts take longer to build and give more accurate searches.\n\nSets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. An `ef_construct` set explicitly takes precedence.',
  },
)

export type IndexingEffort = Static<typeof IndexingEffortSchema>

export const HnswConfigDiffSchema = Type.Object(
  {
    m: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
        }),
        Type.Null(),
      ]),
    ),
    ef_construct: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 4,
          description:
            'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build the index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
        }),
        Type.Null(),
      ]),
    ),
    full_scan_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 10,
          description:
            'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
        }),
        Type.Null(),
      ]),
    ),
    max_indexing_threads: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of building broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
        }),
        Type.Null(),
      ]),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, the index will be stored in RAM. Default: false',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
      }),
    ),
    payload_m: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
        }),
        Type.Null(),
      ]),
    ),
    inline_storage: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
        }),
        Type.Null(),
      ]),
    ),
    indexing_algorithm: Type.Optional(
      Type.Union([IndexingAlgorithmSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Algorithm that builds the graph. Default: `auto`.',
      }),
    ),
    indexing_effort: Type.Optional(
      Type.Union([IndexingEffortSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
      }),
    ),
  },
  { ref: 'HnswConfigDiff' },
)

export type HnswConfigDiff = Static<typeof HnswConfigDiffSchema>

export const ScalarTypeSchema = Type.Literal('int8', { ref: 'ScalarType' })

export type ScalarType = Static<typeof ScalarTypeSchema>

export const ScalarQuantizationConfigSchema = Type.Object(
  {
    type: ScalarTypeSchema,
    quantile: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0.5,
          maximum: 1,
          description:
            'Quantile for quantization. Expected value range in [0.5, 1.0]. If not set - use the whole range of values',
        }),
        Type.Null(),
      ]),
    ),
    always_ram: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true - quantized vectors always will be stored in RAM, ignoring the config of main storage',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
      }),
    ),
  },
  { ref: 'ScalarQuantizationConfig' },
)

export type ScalarQuantizationConfig = Static<typeof ScalarQuantizationConfigSchema>

export const ScalarQuantizationSchema = Type.Object(
  { scalar: ScalarQuantizationConfigSchema },
  { ref: 'ScalarQuantization' },
)

export type ScalarQuantization = Static<typeof ScalarQuantizationSchema>

export const CompressionRatioSchema = Type.Union(
  [
    Type.Literal('x4'),
    Type.Literal('x8'),
    Type.Literal('x16'),
    Type.Literal('x32'),
    Type.Literal('x64'),
  ],
  { ref: 'CompressionRatio' },
)

export type CompressionRatio = Static<typeof CompressionRatioSchema>

export const ProductQuantizationConfigSchema = Type.Object(
  {
    compression: CompressionRatioSchema,
    always_ram: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Deprecated: use `memory` instead.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
      }),
    ),
  },
  { ref: 'ProductQuantizationConfig' },
)

export type ProductQuantizationConfig = Static<typeof ProductQuantizationConfigSchema>

export const ProductQuantizationSchema = Type.Object(
  { product: ProductQuantizationConfigSchema },
  { ref: 'ProductQuantization' },
)

export type ProductQuantization = Static<typeof ProductQuantizationSchema>

export const BinaryQuantizationEncodingSchema = Type.Union(
  [Type.Literal('one_bit'), Type.Literal('two_bits'), Type.Literal('one_and_half_bits')],
  { ref: 'BinaryQuantizationEncoding' },
)

export type BinaryQuantizationEncoding = Static<typeof BinaryQuantizationEncodingSchema>

export const BinaryQuantizationQueryEncodingSchema = Type.Union(
  [
    Type.Literal('default'),
    Type.Literal('binary'),
    Type.Literal('scalar4bits'),
    Type.Literal('scalar8bits'),
  ],
  { ref: 'BinaryQuantizationQueryEncoding' },
)

export type BinaryQuantizationQueryEncoding = Static<typeof BinaryQuantizationQueryEncodingSchema>

export const BinaryQuantizationConfigSchema = Type.Object(
  {
    always_ram: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Deprecated: use `memory` instead.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
      }),
    ),
    encoding: Type.Optional(
      Type.Union([BinaryQuantizationEncodingSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    query_encoding: Type.Optional(
      Type.Union([BinaryQuantizationQueryEncodingSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Asymmetric quantization configuration allows a query to have different quantization than stored vectors. It can increase the accuracy of search at the cost of performance.',
      }),
    ),
  },
  { ref: 'BinaryQuantizationConfig' },
)

export type BinaryQuantizationConfig = Static<typeof BinaryQuantizationConfigSchema>

export const BinaryQuantizationSchema = Type.Object(
  { binary: BinaryQuantizationConfigSchema },
  { ref: 'BinaryQuantization' },
)

export type BinaryQuantization = Static<typeof BinaryQuantizationSchema>

export const TurboQuantBitSizeSchema = Type.Union(
  [
    Type.Literal('bits1'),
    Type.Literal('bits1_5'),
    Type.Literal('bits2'),
    Type.Literal('bits4'),
    Type.Literal('bits8'),
  ],
  { ref: 'TurboQuantBitSize' },
)

export type TurboQuantBitSize = Static<typeof TurboQuantBitSizeSchema>

export const TurboQuantQuantizationConfigSchema = Type.Object(
  {
    always_ram: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Deprecated: use `memory` instead.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
      }),
    ),
    bits: Type.Optional(
      Type.Union([TurboQuantBitSizeSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'TurboQuantQuantizationConfig' },
)

export type TurboQuantQuantizationConfig = Static<typeof TurboQuantQuantizationConfigSchema>

export const TurboQuantizationSchema = Type.Object(
  { turbo: TurboQuantQuantizationConfigSchema },
  { ref: 'TurboQuantization' },
)

export type TurboQuantization = Static<typeof TurboQuantizationSchema>

export const QuantizationConfigSchema = Type.Union(
  [
    ScalarQuantizationSchema,
    ProductQuantizationSchema,
    BinaryQuantizationSchema,
    TurboQuantizationSchema,
  ],
  { ref: 'QuantizationConfig' },
)

export type QuantizationConfig = Static<typeof QuantizationConfigSchema>

export const DatatypeSchema = Type.Union(
  [
    Type.Literal('float32'),
    Type.Literal('uint8'),
    Type.Literal('float16'),
    Type.Literal('turbo4'),
    Type.Literal('turbo8'),
    Type.Literal('turbo16'),
  ],
  { ref: 'Datatype' },
)

export type Datatype = Static<typeof DatatypeSchema>

export const MultiVectorComparatorSchema = Type.Literal('max_sim', { ref: 'MultiVectorComparator' })

export type MultiVectorComparator = Static<typeof MultiVectorComparatorSchema>

export const MultiVectorConfigSchema = Type.Object(
  { comparator: MultiVectorComparatorSchema },
  { ref: 'MultiVectorConfig' },
)

export type MultiVectorConfig = Static<typeof MultiVectorConfigSchema>

export const VectorParamsSchema = Type.Object(
  {
    size: Type.Integer({ minimum: 1, maximum: 65536, description: 'Size of a vectors used' }),
    distance: DistanceSchema,
    hnsw_config: Type.Optional(
      Type.Union([HnswConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Custom params for HNSW index. If none - values from collection configuration are used.',
      }),
    ),
    quantization_config: Type.Optional(
      Type.Union([QuantizationConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Custom params for quantization. If none - values from collection configuration are used.',
      }),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency Default: false',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage. Default: `cached` (`cold` if `on_disk` is set to true).',
      }),
    ),
    datatype: Type.Optional(
      Type.Union([DatatypeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Defines which datatype should be used to represent vectors in the storage. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are stored as unsigned 8-bit integers, 1 byte. It expects vector elements to be in range `[0, 255]`. - For `turbo4` datatype - vectors are quantized to 4 bits per element using the TurboQuant algorithm. - For `turbo8` datatype - vectors are quantized to 8 bits per element using the TurboQuant algorithm. - For `turbo16` datatype - vectors are quantized to 16 bits per element using the TurboQuant algorithm.',
      }),
    ),
    multivector_config: Type.Optional(
      Type.Union([MultiVectorConfigSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'VectorParams', description: 'Params of single vector data storage' },
)

export type VectorParams = Static<typeof VectorParamsSchema>

export const VectorsConfigSchema = Type.Union(
  [VectorParamsSchema, Type.Record(Type.String(), VectorParamsSchema)],
  {
    ref: 'VectorsConfig',
    description:
      'Vector params separator for single and multiple vector modes Single mode:\n\n{ "size": 128, "distance": "Cosine" }\n\nor multiple mode:\n\n{ "default": { "size": 128, "distance": "Cosine" } }',
  },
)

export type VectorsConfig = Static<typeof VectorsConfigSchema>

export const ShardingMethodSchema = Type.Union([Type.Literal('auto'), Type.Literal('custom')], {
  ref: 'ShardingMethod',
})

export type ShardingMethod = Static<typeof ShardingMethodSchema>

export const PayloadStorageParamsSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the payload storage. Overrides the deprecated `on_disk_payload` flag if both are set. `pinned` is not supported for payload storage. Default: `cold` (`cached` if `on_disk_payload` is set to false).',
      }),
    ),
  },
  { ref: 'PayloadStorageParams', description: 'Params of the payload storage' },
)

export type PayloadStorageParams = Static<typeof PayloadStorageParamsSchema>

export const IdTrackerParamsSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the point id mapping in indexed segments: `cold` keeps it on disk and reads it on demand, `cached` keeps it on disk but primes the page cache with it on load, `pinned` keeps it in RAM. Default: `pinned`.',
      }),
    ),
  },
  { ref: 'IdTrackerParams', description: 'Params of the point id tracker' },
)

export type IdTrackerParams = Static<typeof IdTrackerParamsSchema>

export const SparseIndexParamsSchema = Type.Object(
  {
    full_scan_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
        }),
        Type.Null(),
      ]),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. Store index on disk. If set to false, the index will be stored in RAM. Default: false',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    datatype: Type.Optional(
      Type.Union([DatatypeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Defines which datatype should be used for the index. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are quantized to unsigned 8-bit integers, 1 byte. Quantization to fit byte range `[0, 255]` happens during indexing automatically, so the actual vector data does not need to conform to this range.',
      }),
    ),
  },
  { ref: 'SparseIndexParams', description: 'Configuration for sparse inverted index.' },
)

export type SparseIndexParams = Static<typeof SparseIndexParamsSchema>

export const ModifierSchema = Type.Union([Type.Literal('none'), Type.Literal('idf')], {
  ref: 'Modifier',
  description:
    'If used, include weight modification, which will be applied to sparse vectors at query time: None - no modification (default) Idf - inverse document frequency, based on statistics of the collection',
})

export type Modifier = Static<typeof ModifierSchema>

export const SparseVectorParamsSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Union([SparseIndexParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Custom params for index. If none - values from collection configuration are used.',
      }),
    ),
    modifier: Type.Optional(
      Type.Union([ModifierSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Configures addition value modifications for sparse vectors. Default: none',
      }),
    ),
  },
  { ref: 'SparseVectorParams', description: 'Params of single sparse vector data storage' },
)

export type SparseVectorParams = Static<typeof SparseVectorParamsSchema>

export const CollectionParamsSchema = Type.Object(
  {
    vectors: Type.Optional(VectorsConfigSchema),
    shard_number: Type.Optional(
      Type.Integer({ minimum: 1, description: 'Number of shards the collection has', default: 1 }),
    ),
    sharding_method: Type.Optional(
      Type.Union([ShardingMethodSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
      }),
    ),
    replication_factor: Type.Optional(
      Type.Integer({ minimum: 1, description: 'Number of replicas for each shard', default: 1 }),
    ),
    write_consistency_factor: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
        default: 1,
      }),
    ),
    read_fan_out_factor: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Defines how many additional replicas should be processing read request at the same time. Default value is Auto, which means that fan-out will be determined automatically based on the busyness of the local replica. Having more than 0 might be useful to smooth latency spikes of individual nodes.',
        }),
        Type.Null(),
      ]),
    ),
    read_fan_out_delay_ms: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Define number of milliseconds to wait before attempting to read from another replica. This setting can help to reduce latency spikes in case of occasional slow replicas. Default is 0, which means delayed fan out request is disabled.',
        }),
        Type.Null(),
      ]),
    ),
    on_disk_payload: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
          deprecated: true,
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    payload: Type.Optional(
      Type.Union([PayloadStorageParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Configuration of the payload storage',
      }),
    ),
    id_tracker: Type.Optional(
      Type.Union([IdTrackerParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Configuration of the point id tracker',
      }),
    ),
    sparse_vectors: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), SparseVectorParamsSchema, {
          description: 'Configuration of the sparse vector storage',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CollectionParams' },
)

export type CollectionParams = Static<typeof CollectionParamsSchema>

export const HnswConfigSchema = Type.Object(
  {
    m: Type.Integer({
      minimum: 0,
      description:
        'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
    }),
    ef_construct: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 4,
          description:
            'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
        }),
        Type.Null(),
      ]),
    ),
    full_scan_threshold: Type.Integer({
      minimum: 0,
      description:
        'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
    }),
    max_indexing_threads: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of slow building or broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
        default: 0,
      }),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, index will be stored in RAM. Default: false',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
      }),
    ),
    payload_m: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
        }),
        Type.Null(),
      ]),
    ),
    inline_storage: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
        }),
        Type.Null(),
      ]),
    ),
    indexing_algorithm: Type.Optional(
      Type.Union([IndexingAlgorithmSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Algorithm that builds the graph. Default: `auto`.',
      }),
    ),
    indexing_effort: Type.Optional(
      Type.Union([IndexingEffortSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
      }),
    ),
  },
  { ref: 'HnswConfig', description: 'Config of HNSW index' },
)

export type HnswConfig = Static<typeof HnswConfigSchema>

export const OptimizersConfigSchema = Type.Object(
  {
    deleted_threshold: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
        default: 0.2,
      }),
    ),
    vacuum_min_vector_number: Type.Optional(
      Type.Integer({
        minimum: 100,
        description:
          'The minimal number of vectors in a segment, required to perform segment optimization',
        default: 1000,
      }),
    ),
    default_segment_number: Type.Integer({
      minimum: 0,
      description:
        'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads. If `default_segment_number = 0`, will be automatically selected by the number of available CPUs.',
    }),
    max_segment_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexing speed is more important - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256 If not set, will be automatically selected considering the number of available CPUs.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    memmap_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`. Internally it will use the largest threshold possible.\n\nNote: 1Kb = 1 vector of size 256',
          deprecated: true,
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    indexing_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 10,000, based on experiments and observations.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    flush_interval_sec: Type.Integer({
      minimum: 0,
      description: 'Minimum interval between forced flushes.',
    }),
    max_optimization_threads: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If null - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    prevent_unoptimized: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OptimizersConfig' },
)

export type OptimizersConfig = Static<typeof OptimizersConfigSchema>

export const WalConfigSchema = Type.Object(
  {
    wal_capacity_mb: Type.Integer({
      minimum: 1,
      description: 'Size of a single WAL segment in MB',
    }),
    wal_segments_ahead: Type.Integer({
      minimum: 0,
      description: 'Number of WAL segments to create ahead of actually used ones',
    }),
    wal_retain_closed: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Number of closed WAL segments to keep',
        default: 1,
      }),
    ),
  },
  { ref: 'WalConfig' },
)

export type WalConfig = Static<typeof WalConfigSchema>

export const StrictModeMultivectorOutputSchema = Type.Object(
  {
    max_vectors: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max number of vectors in a multivector' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'StrictModeMultivectorOutput' },
)

export type StrictModeMultivectorOutput = Static<typeof StrictModeMultivectorOutputSchema>

export const StrictModeMultivectorConfigOutputSchema = Type.Record(
  Type.String(),
  StrictModeMultivectorOutputSchema,
  { ref: 'StrictModeMultivectorConfigOutput' },
)

export type StrictModeMultivectorConfigOutput = Static<
  typeof StrictModeMultivectorConfigOutputSchema
>

export const StrictModeSparseOutputSchema = Type.Object(
  {
    max_length: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max length of sparse vector' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'StrictModeSparseOutput' },
)

export type StrictModeSparseOutput = Static<typeof StrictModeSparseOutputSchema>

export const StrictModeSparseConfigOutputSchema = Type.Record(
  Type.String(),
  StrictModeSparseOutputSchema,
  { ref: 'StrictModeSparseConfigOutput' },
)

export type StrictModeSparseConfigOutput = Static<typeof StrictModeSparseConfigOutputSchema>

export const StrictModeConfigOutputSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether strict mode is enabled for a collection or not.' }),
        Type.Null(),
      ]),
    ),
    max_query_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
        }),
        Type.Null(),
      ]),
    ),
    max_timeout: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max allowed `timeout` parameter.' }),
        Type.Null(),
      ]),
    ),
    unindexed_filtering_retrieve: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
        }),
        Type.Null(),
      ]),
    ),
    unindexed_filtering_update: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
        }),
        Type.Null(),
      ]),
    ),
    require_tenant_filter: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
        }),
        Type.Null(),
      ]),
    ),
    search_max_hnsw_ef: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max HNSW value allowed in search parameters.' }),
        Type.Null(),
      ]),
    ),
    search_allow_exact: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether exact search is allowed or not.' }),
        Type.Null(),
      ]),
    ),
    search_max_oversampling: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Max oversampling value allowed in search.' }),
        Type.Null(),
      ]),
    ),
    upsert_max_batchsize: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max batchsize when upserting' }),
        Type.Null(),
      ]),
    ),
    search_max_batchsize: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max batchsize when searching' }),
        Type.Null(),
      ]),
    ),
    max_collection_vector_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max size of a collections vector storage in bytes, ignoring replicas.',
        }),
        Type.Null(),
      ]),
    ),
    read_rate_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max number of read operations per minute per replica',
        }),
        Type.Null(),
      ]),
    ),
    write_rate_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max number of write operations per minute per replica',
        }),
        Type.Null(),
      ]),
    ),
    max_collection_payload_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max size of a collections payload storage in bytes',
        }),
        Type.Null(),
      ]),
    ),
    max_points_count: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max number of points estimated in a collection' }),
        Type.Null(),
      ]),
    ),
    filter_max_conditions: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max conditions a filter can have.' }),
        Type.Null(),
      ]),
    ),
    condition_max_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max size of a condition, eg. items in `MatchAny`.',
        }),
        Type.Null(),
      ]),
    ),
    multivector_config: Type.Optional(
      Type.Union([StrictModeMultivectorConfigOutputSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Multivector configuration',
      }),
    ),
    sparse_config: Type.Optional(
      Type.Union([StrictModeSparseConfigOutputSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Sparse vector configuration',
      }),
    ),
    max_payload_index_count: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max number of payload indexes in a collection' }),
        Type.Null(),
      ]),
    ),
    max_resident_memory_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Deprecated: use the node-wide quota config instead. Reject memory-consuming update operations when resident memory exceeds this percentage of total RAM (1-100)',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'StrictModeConfigOutput' },
)

export type StrictModeConfigOutput = Static<typeof StrictModeConfigOutputSchema>

export const PayloadSchema = Type.Any({
  ref: 'Payload',
  examples: [{ city: 'London', color: 'green' }],
})

export type Payload = Static<typeof PayloadSchema>

export const CollectionConfigSchema = Type.Object(
  {
    params: CollectionParamsSchema,
    hnsw_config: HnswConfigSchema,
    optimizer_config: OptimizersConfigSchema,
    wal_config: Type.Optional(Type.Union([WalConfigSchema, Type.Union([Type.Any(), Type.Null()])])),
    quantization_config: Type.Optional(
      Type.Union([QuantizationConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        default: null,
      }),
    ),
    strict_mode_config: Type.Optional(
      Type.Union([StrictModeConfigOutputSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    metadata: Type.Optional(
      Type.Union([PayloadSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
      }),
    ),
  },
  { ref: 'CollectionConfig', description: 'Information about the collection configuration' },
)

export type CollectionConfig = Static<typeof CollectionConfigSchema>

export const PayloadSchemaTypeSchema = Type.Union(
  [
    Type.Literal('keyword'),
    Type.Literal('integer'),
    Type.Literal('float'),
    Type.Literal('geo'),
    Type.Literal('text'),
    Type.Literal('bool'),
    Type.Literal('datetime'),
    Type.Literal('uuid'),
  ],
  { ref: 'PayloadSchemaType', description: 'All possible names of payload types' },
)

export type PayloadSchemaType = Static<typeof PayloadSchemaTypeSchema>

export const KeywordIndexTypeSchema = Type.Literal('keyword', { ref: 'KeywordIndexType' })

export type KeywordIndexType = Static<typeof KeywordIndexTypeSchema>

export const KeywordIndexParamsSchema = Type.Object(
  {
    type: KeywordIndexTypeSchema,
    is_tenant: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'If true - used for tenant optimization. Default: false.' }),
        Type.Null(),
      ]),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    enable_hnsw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        }),
        Type.Null(),
      ]),
    ),
    prefix: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, enable prefix matching (`match: { "prefix": ... }`) on this field. Default: false.',
        }),
        Type.Null(),
      ]),
    ),
    nested: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'KeywordIndexParams' },
)

export type KeywordIndexParams = Static<typeof KeywordIndexParamsSchema>

export const IntegerIndexTypeSchema = Type.Literal('integer', { ref: 'IntegerIndexType' })

export type IntegerIndexType = Static<typeof IntegerIndexTypeSchema>

export const IntegerIndexParamsSchema = Type.Object(
  {
    type: IntegerIndexTypeSchema,
    lookup: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'If true - support direct lookups. Default is true.' }),
        Type.Null(),
      ]),
    ),
    range: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'If true - support ranges filters. Default is true.' }),
        Type.Null(),
      ]),
    ),
    is_principal: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests. Default is false.',
        }),
        Type.Null(),
      ]),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    enable_hnsw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        }),
        Type.Null(),
      ]),
    ),
    nested: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'IntegerIndexParams' },
)

export type IntegerIndexParams = Static<typeof IntegerIndexParamsSchema>

export const FloatIndexTypeSchema = Type.Literal('float', { ref: 'FloatIndexType' })

export type FloatIndexType = Static<typeof FloatIndexTypeSchema>

export const FloatIndexParamsSchema = Type.Object(
  {
    type: FloatIndexTypeSchema,
    is_principal: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
        }),
        Type.Null(),
      ]),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    enable_hnsw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        }),
        Type.Null(),
      ]),
    ),
    nested: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FloatIndexParams' },
)

export type FloatIndexParams = Static<typeof FloatIndexParamsSchema>

export const GeoIndexTypeSchema = Type.Literal('geo', { ref: 'GeoIndexType' })

export type GeoIndexType = Static<typeof GeoIndexTypeSchema>

export const GeoIndexParamsSchema = Type.Object(
  {
    type: GeoIndexTypeSchema,
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    enable_hnsw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        }),
        Type.Null(),
      ]),
    ),
    nested: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'GeoIndexParams' },
)

export type GeoIndexParams = Static<typeof GeoIndexParamsSchema>

export const TextIndexTypeSchema = Type.Literal('text', { ref: 'TextIndexType' })

export type TextIndexType = Static<typeof TextIndexTypeSchema>

export const TokenizerTypeSchema = Type.Union(
  [
    Type.Literal('prefix'),
    Type.Literal('whitespace'),
    Type.Literal('word'),
    Type.Literal('multilingual'),
    Type.Literal('code'),
  ],
  { ref: 'TokenizerType' },
)

export type TokenizerType = Static<typeof TokenizerTypeSchema>

export const LanguageSchema = Type.Union(
  [
    Type.Literal('arabic'),
    Type.Literal('azerbaijani'),
    Type.Literal('basque'),
    Type.Literal('bengali'),
    Type.Literal('catalan'),
    Type.Literal('chinese'),
    Type.Literal('danish'),
    Type.Literal('dutch'),
    Type.Literal('english'),
    Type.Literal('finnish'),
    Type.Literal('french'),
    Type.Literal('german'),
    Type.Literal('greek'),
    Type.Literal('hebrew'),
    Type.Literal('hinglish'),
    Type.Literal('hungarian'),
    Type.Literal('indonesian'),
    Type.Literal('italian'),
    Type.Literal('japanese'),
    Type.Literal('kazakh'),
    Type.Literal('nepali'),
    Type.Literal('norwegian'),
    Type.Literal('portuguese'),
    Type.Literal('romanian'),
    Type.Literal('russian'),
    Type.Literal('slovene'),
    Type.Literal('spanish'),
    Type.Literal('swedish'),
    Type.Literal('tajik'),
    Type.Literal('turkish'),
  ],
  { ref: 'Language' },
)

export type Language = Static<typeof LanguageSchema>

export const StopwordsSetSchema = Type.Object(
  {
    languages: Type.Optional(
      Type.Union([
        Type.Array(LanguageSchema, {
          uniqueItems: true,
          description:
            'Set of languages to use for stopwords. Multiple pre-defined lists of stopwords can be combined.',
        }),
        Type.Null(),
      ]),
    ),
    custom: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          uniqueItems: true,
          description: 'Custom stopwords set. Will be merged with the languages set.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'StopwordsSet' },
)

export type StopwordsSet = Static<typeof StopwordsSetSchema>

export const StopwordsInterfaceSchema = Type.Union([LanguageSchema, StopwordsSetSchema], {
  ref: 'StopwordsInterface',
})

export type StopwordsInterface = Static<typeof StopwordsInterfaceSchema>

export const SnowballSchema = Type.Literal('snowball', { ref: 'Snowball' })

export type Snowball = Static<typeof SnowballSchema>

export const SnowballLanguageSchema = Type.Union(
  [
    Type.Literal('arabic'),
    Type.Literal('armenian'),
    Type.Literal('danish'),
    Type.Literal('dutch'),
    Type.Literal('english'),
    Type.Literal('finnish'),
    Type.Literal('french'),
    Type.Literal('german'),
    Type.Literal('greek'),
    Type.Literal('hungarian'),
    Type.Literal('italian'),
    Type.Literal('norwegian'),
    Type.Literal('portuguese'),
    Type.Literal('romanian'),
    Type.Literal('russian'),
    Type.Literal('spanish'),
    Type.Literal('swedish'),
    Type.Literal('tamil'),
    Type.Literal('turkish'),
  ],
  { ref: 'SnowballLanguage', description: 'Languages supported by snowball stemmer.' },
)

export type SnowballLanguage = Static<typeof SnowballLanguageSchema>

export const SnowballParamsSchema = Type.Object(
  { type: SnowballSchema, language: SnowballLanguageSchema },
  { ref: 'SnowballParams' },
)

export type SnowballParams = Static<typeof SnowballParamsSchema>

export const NoStemmerSchema = Type.Literal('none', {
  ref: 'NoStemmer',
  description: 'Tag selecting the explicit "no stemming" algorithm.',
})

export type NoStemmer = Static<typeof NoStemmerSchema>

export const DisabledStemmerParamsSchema = Type.Object(
  { type: NoStemmerSchema },
  { ref: 'DisabledStemmerParams' },
)

export type DisabledStemmerParams = Static<typeof DisabledStemmerParamsSchema>

export const StemmingAlgorithmSchema = Type.Union(
  [SnowballParamsSchema, DisabledStemmerParamsSchema],
  { ref: 'StemmingAlgorithm', description: 'Different stemming algorithms with their configs.' },
)

export type StemmingAlgorithm = Static<typeof StemmingAlgorithmSchema>

export const TextScoringTypeSchema = Type.Literal('bm25', {
  ref: 'TextScoringType',
  description: 'How a text index ranks documents.',
})

export type TextScoringType = Static<typeof TextScoringTypeSchema>

export const TextScoringParamsSchema = Type.Object(
  { type: TextScoringTypeSchema },
  {
    ref: 'TextScoringParams',
    description:
      'Parameters of ranking over a text index. The index records the length of each document, which BM25 normalizes by. `k1` and `b` are set per query.',
  },
)

export type TextScoringParams = Static<typeof TextScoringParamsSchema>

export const TextScoringInterfaceSchema = Type.Union([Type.Boolean(), TextScoringParamsSchema], {
  ref: 'TextScoringInterface',
  description:
    'BM25 scoring for a text index: `true` for the default parameters, `false` to disable it, or the parameters themselves.',
})

export type TextScoringInterface = Static<typeof TextScoringInterfaceSchema>

export const TextIndexParamsSchema = Type.Object(
  {
    type: TextIndexTypeSchema,
    tokenizer: Type.Optional(TokenizerTypeSchema),
    min_token_len: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Minimum characters to be tokenized.' }),
        Type.Null(),
      ]),
    ),
    max_token_len: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Maximum characters to be tokenized.' }),
        Type.Null(),
      ]),
    ),
    lowercase: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'If true, lowercase all tokens. Default: true.' }),
        Type.Null(),
      ]),
    ),
    ascii_folding: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default: false.',
        }),
        Type.Null(),
      ]),
    ),
    phrase_matching: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'If true, support phrase matching. Default: false.' }),
        Type.Null(),
      ]),
    ),
    stopwords: Type.Optional(
      Type.Union([StopwordsInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Ignore this set of tokens. Can select from predefined languages and/or provide a custom set.',
      }),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    stemmer: Type.Optional(
      Type.Union([StemmingAlgorithmSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Algorithm for stemming. Default: disabled.',
      }),
    ),
    enable_hnsw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        }),
        Type.Null(),
      ]),
    ),
    scoring: Type.Optional(
      Type.Union([TextScoringInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Enable ranking points by BM25 over this field; `true` for the defaults. Changing it rebuilds the index. Default: disabled.',
      }),
    ),
    nested: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].title`. The field must be inside the array's elements. Every query on the field, not only nested filters, treats each element as its own document: a condition matches a point when a single element matches it, and BM25 scores elements separately. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TextIndexParams' },
)

export type TextIndexParams = Static<typeof TextIndexParamsSchema>

export const BoolIndexTypeSchema = Type.Literal('bool', { ref: 'BoolIndexType' })

export type BoolIndexType = Static<typeof BoolIndexTypeSchema>

export const BoolIndexParamsSchema = Type.Object(
  {
    type: BoolIndexTypeSchema,
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    enable_hnsw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        }),
        Type.Null(),
      ]),
    ),
    nested: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BoolIndexParams' },
)

export type BoolIndexParams = Static<typeof BoolIndexParamsSchema>

export const DatetimeIndexTypeSchema = Type.Literal('datetime', { ref: 'DatetimeIndexType' })

export type DatetimeIndexType = Static<typeof DatetimeIndexTypeSchema>

export const DatetimeIndexParamsSchema = Type.Object(
  {
    type: DatetimeIndexTypeSchema,
    is_principal: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
        }),
        Type.Null(),
      ]),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    enable_hnsw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        }),
        Type.Null(),
      ]),
    ),
    nested: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DatetimeIndexParams' },
)

export type DatetimeIndexParams = Static<typeof DatetimeIndexParamsSchema>

export const UuidIndexTypeSchema = Type.Literal('uuid', { ref: 'UuidIndexType' })

export type UuidIndexType = Static<typeof UuidIndexTypeSchema>

export const UuidIndexParamsSchema = Type.Object(
  {
    type: UuidIndexTypeSchema,
    is_tenant: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'If true - used for tenant optimization.' }),
        Type.Null(),
      ]),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    enable_hnsw: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
        }),
        Type.Null(),
      ]),
    ),
    nested: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UuidIndexParams' },
)

export type UuidIndexParams = Static<typeof UuidIndexParamsSchema>

export const PayloadSchemaParamsSchema = Type.Union(
  [
    KeywordIndexParamsSchema,
    IntegerIndexParamsSchema,
    FloatIndexParamsSchema,
    GeoIndexParamsSchema,
    TextIndexParamsSchema,
    BoolIndexParamsSchema,
    DatetimeIndexParamsSchema,
    UuidIndexParamsSchema,
  ],
  { ref: 'PayloadSchemaParams', description: 'Payload type with parameters' },
)

export type PayloadSchemaParams = Static<typeof PayloadSchemaParamsSchema>

export const PayloadIndexInfoSchema = Type.Object(
  {
    data_type: PayloadSchemaTypeSchema,
    params: Type.Optional(
      Type.Union([PayloadSchemaParamsSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    points: Type.Integer({ minimum: 0, description: 'Number of points indexed with this index' }),
  },
  { ref: 'PayloadIndexInfo', description: 'Display payload field type & index information' },
)

export type PayloadIndexInfo = Static<typeof PayloadIndexInfoSchema>

export const UpdateQueueInfoSchema = Type.Object(
  {
    length: Type.Integer({ minimum: 0, description: 'Number of elements in the queue' }),
    deferred_points: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdateQueueInfo' },
)

export type UpdateQueueInfo = Static<typeof UpdateQueueInfoSchema>

export const CollectionInfoSchema = Type.Object(
  {
    status: CollectionStatusSchema,
    optimizer_status: OptimizersStatusSchema,
    warnings: Type.Optional(
      Type.Array(CollectionWarningSchema, { description: 'Warnings related to the collection' }),
    ),
    indexed_vectors_count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Approximate number of indexed vectors in the collection. Indexed vectors in large segments are faster to query, as it is stored in a specialized vector index.',
        }),
        Type.Null(),
      ]),
    ),
    points_count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Approximate number of points (vectors + payloads) in collection. Each point could be accessed by unique id.',
        }),
        Type.Null(),
      ]),
    ),
    segments_count: Type.Integer({
      minimum: 0,
      description:
        'Number of segments in collection. Each segment has independent vector as payload indexes',
    }),
    config: CollectionConfigSchema,
    payload_schema: Type.Record(Type.String(), PayloadIndexInfoSchema, {
      description: 'Types of stored payload',
    }),
    update_queue: Type.Optional(
      Type.Union([UpdateQueueInfoSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Update queue info',
      }),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Time of the collection creation. Absent for collections created before Qdrant started recording it.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CollectionInfo', description: 'Current statistics and configuration of the collection' },
)

export type CollectionInfo = Static<typeof CollectionInfoSchema>

export const ShardKeySchema = Type.Union(
  [Type.String({ examples: ['region_1'] }), Type.Integer({ minimum: 0, examples: [12] })],
  { ref: 'ShardKey' },
)

export type ShardKey = Static<typeof ShardKeySchema>

export const ShardKeyWithFallbackSchema = Type.Object(
  { target: ShardKeySchema, fallback: ShardKeySchema },
  { ref: 'ShardKeyWithFallback' },
)

export type ShardKeyWithFallback = Static<typeof ShardKeyWithFallbackSchema>

export const ShardKeySelectorSchema = Type.Union(
  [ShardKeySchema, Type.Array(ShardKeySchema), ShardKeyWithFallbackSchema],
  { ref: 'ShardKeySelector' },
)

export type ShardKeySelector = Static<typeof ShardKeySelectorSchema>

export const ExtendedPointIdSchema = Type.Union(
  [
    Type.Integer({ minimum: 0, examples: [42] }),
    Type.String({ format: 'uuid', examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
  ],
  { ref: 'ExtendedPointId', description: 'Type, used for specifying point ID in user interface' },
)

export type ExtendedPointId = Static<typeof ExtendedPointIdSchema>

export const PayloadSelectorIncludeSchema = Type.Object(
  { include: Type.Array(Type.String(), { description: 'Only include this payload keys' }) },
  { ref: 'PayloadSelectorInclude', additionalProperties: false },
)

export type PayloadSelectorInclude = Static<typeof PayloadSelectorIncludeSchema>

export const PayloadSelectorExcludeSchema = Type.Object(
  {
    exclude: Type.Array(Type.String(), {
      description: 'Exclude this fields from returning payload',
    }),
  },
  { ref: 'PayloadSelectorExclude', additionalProperties: false },
)

export type PayloadSelectorExclude = Static<typeof PayloadSelectorExcludeSchema>

export const PayloadSelectorSchema = Type.Union(
  [PayloadSelectorIncludeSchema, PayloadSelectorExcludeSchema],
  { ref: 'PayloadSelector', description: 'Specifies how to treat payload selector' },
)

export type PayloadSelector = Static<typeof PayloadSelectorSchema>

export const WithPayloadInterfaceSchema = Type.Union(
  [
    Type.Boolean({
      description: 'If `true` - return all payload, If `false` - do not return payload',
    }),
    Type.Array(Type.String(), { description: 'Specify which fields to return' }),
    PayloadSelectorSchema,
  ],
  {
    ref: 'WithPayloadInterface',
    description: 'Options for specifying which payload to include or not',
  },
)

export type WithPayloadInterface = Static<typeof WithPayloadInterfaceSchema>

export const WithVectorSchema = Type.Union(
  [
    Type.Boolean({
      description: 'If `true` - return all vector, If `false` - do not return vector',
    }),
    Type.Array(Type.String(), { description: 'Specify which vector to return' }),
  ],
  { ref: 'WithVector', description: 'Options for specifying which vector to include' },
)

export type WithVector = Static<typeof WithVectorSchema>

export const PointRequestSchema = Type.Object(
  {
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      }),
    ),
    ids: Type.Array(ExtendedPointIdSchema, { description: 'Look for points with ids' }),
    with_payload: Type.Optional(
      Type.Union([WithPayloadInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Select which payload to return with the response. Default is true.',
      }),
    ),
    with_vector: Type.Optional(WithVectorSchema),
  },
  { ref: 'PointRequest' },
)

export type PointRequest = Static<typeof PointRequestSchema>

export const SparseVectorSchema = Type.Object(
  {
    indices: Type.Array(Type.Integer({ minimum: 0 }), { description: 'Indices must be unique' }),
    values: Type.Array(Type.Number(), {
      description: 'Values and indices must be the same length',
    }),
  },
  { ref: 'SparseVector', description: 'Sparse vector structure' },
)

export type SparseVector = Static<typeof SparseVectorSchema>

export const VectorOutputSchema = Type.Union(
  [Type.Array(Type.Number()), SparseVectorSchema, Type.Array(Type.Array(Type.Number()))],
  { ref: 'VectorOutput', description: 'Vector Data stored in Point' },
)

export type VectorOutput = Static<typeof VectorOutputSchema>

export const VectorStructOutputSchema = Type.Union(
  [
    Type.Array(Type.Number(), { examples: [[0.875, 0.140625, 0.897599995136261]] }),
    Type.Array(Type.Array(Type.Number()), {
      examples: [
        [
          [0.875, 0.140625, 0.11020000278949738],
          [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
          [0.6209999918937683, 0.42187801003456116, 0.9375],
        ],
      ],
    }),
    Type.Record(Type.String(), VectorOutputSchema, {
      examples: [{ 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] }],
    }),
  ],
  { ref: 'VectorStructOutput', description: 'Vector data stored in Point' },
)

export type VectorStructOutput = Static<typeof VectorStructOutputSchema>

export const OrderValueSchema = Type.Union(
  [Type.Integer({ examples: [42] }), Type.Number({ examples: [42.5] })],
  { ref: 'OrderValue' },
)

export type OrderValue = Static<typeof OrderValueSchema>

export const RecordSchema = Type.Object(
  {
    id: ExtendedPointIdSchema,
    payload: Type.Optional(
      Type.Union([PayloadSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Payload - values assigned to the point',
      }),
    ),
    vector: Type.Optional(
      Type.Union([VectorStructOutputSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Vector of the point',
      }),
    ),
    shard_key: Type.Optional(
      Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Shard Key',
      }),
    ),
    order_value: Type.Optional(
      Type.Union([OrderValueSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'Record', description: 'Point data' },
)

export type Record = Static<typeof RecordSchema>

export const ScoredPointSchema = Type.Object(
  {
    id: ExtendedPointIdSchema,
    version: Type.Integer({ minimum: 0, description: 'Point version', examples: [3] }),
    score: Type.Number({
      description: 'Points vector distance to the query vector',
      examples: [0.75],
    }),
    payload: Type.Optional(
      Type.Union([PayloadSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Payload - values assigned to the point',
      }),
    ),
    vector: Type.Optional(
      Type.Union([VectorStructOutputSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Vector of the point',
      }),
    ),
    shard_key: Type.Optional(
      Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Shard Key',
      }),
    ),
    order_value: Type.Optional(
      Type.Union([OrderValueSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Order-by value',
      }),
    ),
  },
  { ref: 'ScoredPoint', description: 'Search result' },
)

export type ScoredPoint = Static<typeof ScoredPointSchema>

export const UpdateStatusSchema = Type.Union(
  [Type.Literal('acknowledged'), Type.Literal('completed'), Type.Literal('wait_timeout')],
  {
    ref: 'UpdateStatus',
    description:
      '`Acknowledged` - Request is saved to WAL and will be process in a queue. `Completed` - Request is completed, changes are actual. `WaitTimeout` - Request is waiting for timeout.',
  },
)

export type UpdateStatus = Static<typeof UpdateStatusSchema>

export const UpdateResultSchema = Type.Object(
  {
    operation_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Sequential number of the operation' }),
        Type.Null(),
      ]),
    ),
    status: UpdateStatusSchema,
  },
  { ref: 'UpdateResult' },
)

export type UpdateResult = Static<typeof UpdateResultSchema>

export const ValueVariantsSchema = Type.Union([Type.String(), Type.Integer(), Type.Boolean()], {
  ref: 'ValueVariants',
})

export type ValueVariants = Static<typeof ValueVariantsSchema>

export const MatchValueSchema = Type.Object(
  { value: ValueVariantsSchema },
  { ref: 'MatchValue', description: 'Exact match of the given value' },
)

export type MatchValue = Static<typeof MatchValueSchema>

export const MatchTextSchema = Type.Object(
  { text: Type.String() },
  { ref: 'MatchText', description: 'Full-text match of the strings.' },
)

export type MatchText = Static<typeof MatchTextSchema>

export const MatchTextAnySchema = Type.Object(
  { text_any: Type.String() },
  { ref: 'MatchTextAny', description: 'Full-text match of at least one token of the string.' },
)

export type MatchTextAny = Static<typeof MatchTextAnySchema>

export const MatchPhraseSchema = Type.Object(
  { phrase: Type.String() },
  { ref: 'MatchPhrase', description: 'Full-text phrase match of the string.' },
)

export type MatchPhrase = Static<typeof MatchPhraseSchema>

export const MatchPrefixSchema = Type.Object(
  { prefix: Type.String() },
  {
    ref: 'MatchPrefix',
    description:
      'Match keyword values that start with the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword matching. Served efficiently by a keyword index created with the `prefix` option.',
  },
)

export type MatchPrefix = Static<typeof MatchPrefixSchema>

export const MatchSubstringSchema = Type.Object(
  { substring: Type.String() },
  {
    ref: 'MatchSubstring',
    description:
      'Match keyword values that contain the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword and prefix matching. Served by a keyword index with the `prefix` option, through a scan of its key dictionary; without one, falls back to reading the payload.',
  },
)

export type MatchSubstring = Static<typeof MatchSubstringSchema>

export const AnyVariantsSchema = Type.Union(
  [
    Type.Array(Type.String(), { uniqueItems: true }),
    Type.Array(Type.Integer(), { uniqueItems: true }),
  ],
  { ref: 'AnyVariants' },
)

export type AnyVariants = Static<typeof AnyVariantsSchema>

export const MatchAnySchema = Type.Object(
  { any: AnyVariantsSchema },
  { ref: 'MatchAny', description: 'Exact match on any of the given values' },
)

export type MatchAny = Static<typeof MatchAnySchema>

export const MatchExceptSchema = Type.Object(
  { except: AnyVariantsSchema },
  {
    ref: 'MatchExcept',
    description: 'Should have at least one value not matching the any given values',
  },
)

export type MatchExcept = Static<typeof MatchExceptSchema>

export const MatchSchema = Type.Union(
  [
    MatchValueSchema,
    MatchTextSchema,
    MatchTextAnySchema,
    MatchPhraseSchema,
    MatchPrefixSchema,
    MatchSubstringSchema,
    MatchAnySchema,
    MatchExceptSchema,
  ],
  { ref: 'Match', description: 'Match filter request' },
)

export type Match = Static<typeof MatchSchema>

export const RangeSchema = Type.Object(
  {
    lt: Type.Optional(
      Type.Union([Type.Number({ description: 'point.key < range.lt' }), Type.Null()]),
    ),
    gt: Type.Optional(
      Type.Union([Type.Number({ description: 'point.key > range.gt' }), Type.Null()]),
    ),
    gte: Type.Optional(
      Type.Union([Type.Number({ description: 'point.key >= range.gte' }), Type.Null()]),
    ),
    lte: Type.Optional(
      Type.Union([Type.Number({ description: 'point.key <= range.lte' }), Type.Null()]),
    ),
  },
  { ref: 'Range', description: 'Range filter request' },
)

export type Range = Static<typeof RangeSchema>

export const DatetimeRangeSchema = Type.Object(
  {
    lt: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'point.key < range.lt' }),
        Type.Null(),
      ]),
    ),
    gt: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'point.key > range.gt' }),
        Type.Null(),
      ]),
    ),
    gte: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'point.key >= range.gte' }),
        Type.Null(),
      ]),
    ),
    lte: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'point.key <= range.lte' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DatetimeRange', description: 'Range filter request' },
)

export type DatetimeRange = Static<typeof DatetimeRangeSchema>

export const RangeInterfaceSchema = Type.Union([RangeSchema, DatetimeRangeSchema], {
  ref: 'RangeInterface',
})

export type RangeInterface = Static<typeof RangeInterfaceSchema>

export const GeoPointSchema = Type.Object(
  { lon: Type.Number(), lat: Type.Number() },
  { ref: 'GeoPoint', description: 'Geo point payload schema' },
)

export type GeoPoint = Static<typeof GeoPointSchema>

export const GeoBoundingBoxSchema = Type.Object(
  { top_left: GeoPointSchema, bottom_right: GeoPointSchema },
  {
    ref: 'GeoBoundingBox',
    description:
      'Geo filter request\n\nMatches coordinates inside the rectangle, described by coordinates of lop-left and bottom-right edges',
  },
)

export type GeoBoundingBox = Static<typeof GeoBoundingBoxSchema>

export const GeoRadiusSchema = Type.Object(
  { center: GeoPointSchema, radius: Type.Number({ description: 'Radius of the area in meters' }) },
  {
    ref: 'GeoRadius',
    description:
      'Geo filter request\n\nMatches coordinates inside the circle of `radius` and center with coordinates `center`',
  },
)

export type GeoRadius = Static<typeof GeoRadiusSchema>

export const GeoLineStringSchema = Type.Object(
  { points: Type.Array(GeoPointSchema) },
  { ref: 'GeoLineString', description: 'Ordered sequence of GeoPoints representing the line' },
)

export type GeoLineString = Static<typeof GeoLineStringSchema>

export const GeoPolygonSchema = Type.Object(
  {
    exterior: GeoLineStringSchema,
    interiors: Type.Optional(
      Type.Union([
        Type.Array(GeoLineStringSchema, {
          description:
            'Interior lines (if present) bound holes within the surface each GeoLineString must consist of a minimum of 4 points, and the first and last points must be the same.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'GeoPolygon',
    description:
      'Geo filter request\n\nMatches coordinates inside the polygon, defined by `exterior` and `interiors`',
  },
)

export type GeoPolygon = Static<typeof GeoPolygonSchema>

export const ValuesCountSchema = Type.Object(
  {
    lt: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'point.key.length() < values_count.lt' }),
        Type.Null(),
      ]),
    ),
    gt: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'point.key.length() > values_count.gt' }),
        Type.Null(),
      ]),
    ),
    gte: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'point.key.length() >= values_count.gte' }),
        Type.Null(),
      ]),
    ),
    lte: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'point.key.length() <= values_count.lte' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ValuesCount', description: 'Values count filter request' },
)

export type ValuesCount = Static<typeof ValuesCountSchema>

export const FieldConditionSchema = Type.Object(
  {
    key: Type.String({ description: 'Payload key' }),
    match: Type.Optional(
      Type.Union([MatchSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Check if point has field with a given value',
      }),
    ),
    range: Type.Optional(
      Type.Union([RangeInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Check if points value lies in a given range',
      }),
    ),
    geo_bounding_box: Type.Optional(
      Type.Union([GeoBoundingBoxSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Check if points geolocation lies in a given area',
      }),
    ),
    geo_radius: Type.Optional(
      Type.Union([GeoRadiusSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Check if geo point is within a given radius',
      }),
    ),
    geo_polygon: Type.Optional(
      Type.Union([GeoPolygonSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Check if geo point is within a given polygon',
      }),
    ),
    values_count: Type.Optional(
      Type.Union([ValuesCountSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Check number of values of the field',
      }),
    ),
    is_empty: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Check that the field is empty, alternative syntax for `is_empty: "field_name"`',
        }),
        Type.Null(),
      ]),
    ),
    is_null: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Check that the field is null, alternative syntax for `is_null: "field_name"`',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FieldCondition', description: 'All possible payload filtering conditions' },
)

export type FieldCondition = Static<typeof FieldConditionSchema>

export const PayloadFieldSchema = Type.Object(
  { key: Type.String({ description: 'Payload field name' }) },
  { ref: 'PayloadField', description: 'Payload field' },
)

export type PayloadField = Static<typeof PayloadFieldSchema>

export const IsEmptyConditionSchema = Type.Object(
  { is_empty: PayloadFieldSchema },
  {
    ref: 'IsEmptyCondition',
    description: 'Select points with empty payload for a specified field',
  },
)

export type IsEmptyCondition = Static<typeof IsEmptyConditionSchema>

export const IsNullConditionSchema = Type.Object(
  { is_null: PayloadFieldSchema },
  { ref: 'IsNullCondition', description: 'Select points with null payload for a specified field' },
)

export type IsNullCondition = Static<typeof IsNullConditionSchema>

export const HasIdConditionSchema = Type.Object(
  { has_id: Type.Array(ExtendedPointIdSchema, { uniqueItems: true }) },
  { ref: 'HasIdCondition', description: 'ID-based filtering condition' },
)

export type HasIdCondition = Static<typeof HasIdConditionSchema>

export const HasVectorConditionSchema = Type.Object(
  { has_vector: Type.String() },
  { ref: 'HasVectorCondition', description: 'Filter points which have specific vector assigned' },
)

export type HasVectorCondition = Static<typeof HasVectorConditionSchema>

export const SliceSchema = Type.Object(
  {
    total: Type.Integer({
      minimum: 1,
      description: 'Total number of disjoint slices the id space is split into',
    }),
    index: Type.Integer({
      minimum: 0,
      description: 'Which slice to select, must be in `0..total`',
    }),
  },
  {
    ref: 'Slice',
    description:
      'One of `total` disjoint deterministic slices of the id space.\n\nA point belongs to the slice iff `hash(id) % total == index`, where `hash` is SipHash-2-4 with a zero key over the canonical id bytes: 8 little-endian bytes for numeric ids, the 16 RFC 4122 bytes for UUIDs. For a fixed `total`, slices `0..total` are disjoint and together cover all points; membership is uniform regardless of the id scheme and stable across queries, segments, platforms and Qdrant versions.\n\nSlices with different `total` values are correlated (same hash, no salt): e.g. slice `0` of `total: 4` is a strict subset of slice `0` of `total: 2`. This keeps a smaller sample contained in a larger one.',
  },
)

export type Slice = Static<typeof SliceSchema>

export const SliceConditionSchema = Type.Object(
  { slice: SliceSchema },
  {
    ref: 'SliceCondition',
    description:
      'Select points that fall into one of `total` disjoint deterministic slices of the id space, for parallel scans and reproducible sampling.',
  },
)

export type SliceCondition = Static<typeof SliceConditionSchema>

export const FilterSchema = Type.Cyclic(
  {
    MinShouldSchema: Type.Object({
      conditions: Type.Array(Type.Ref('ConditionSchema')),
      min_count: Type.Integer({ minimum: 1 }),
    }),
    NestedSchema: Type.Object(
      { key: Type.String(), filter: Type.Ref('FilterSchema') },
      { description: 'Select points with payload for a specified nested field' },
    ),
    NestedConditionSchema: Type.Object({ nested: Type.Ref('NestedSchema') }),
    ConditionSchema: Type.Union([
      FieldConditionSchema,
      IsEmptyConditionSchema,
      IsNullConditionSchema,
      HasIdConditionSchema,
      HasVectorConditionSchema,
      SliceConditionSchema,
      Type.Ref('NestedConditionSchema'),
      Type.Ref('FilterSchema'),
    ]),
    FilterSchema: Type.Object(
      {
        should: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'At least one of those conditions should match' },
          ),
        ),
        min_should: Type.Optional(
          Type.Union([Type.Ref('MinShouldSchema'), Type.Union([Type.Any(), Type.Null()])], {
            description: 'At least minimum amount of given conditions should match',
          }),
        ),
        must: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must match' },
          ),
        ),
        must_not: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must NOT match' },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'FilterSchema',
  { ref: 'Filter' },
)

export type Filter = Static<typeof FilterSchema>

export const ConditionSchema = Type.Cyclic(
  {
    MinShouldSchema: Type.Object({
      conditions: Type.Array(Type.Ref('ConditionSchema')),
      min_count: Type.Integer({ minimum: 1 }),
    }),
    FilterSchema: Type.Object(
      {
        should: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'At least one of those conditions should match' },
          ),
        ),
        min_should: Type.Optional(
          Type.Union([Type.Ref('MinShouldSchema'), Type.Union([Type.Any(), Type.Null()])], {
            description: 'At least minimum amount of given conditions should match',
          }),
        ),
        must: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must match' },
          ),
        ),
        must_not: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must NOT match' },
          ),
        ),
      },
      { additionalProperties: false },
    ),
    NestedSchema: Type.Object(
      { key: Type.String(), filter: Type.Ref('FilterSchema') },
      { description: 'Select points with payload for a specified nested field' },
    ),
    NestedConditionSchema: Type.Object({ nested: Type.Ref('NestedSchema') }),
    ConditionSchema: Type.Union([
      FieldConditionSchema,
      IsEmptyConditionSchema,
      IsNullConditionSchema,
      HasIdConditionSchema,
      HasVectorConditionSchema,
      SliceConditionSchema,
      Type.Ref('NestedConditionSchema'),
      Type.Ref('FilterSchema'),
    ]),
  },
  'ConditionSchema',
  { ref: 'Condition' },
)

export type Condition = Static<typeof ConditionSchema>

export const NestedConditionSchema = Type.Cyclic(
  {
    MinShouldSchema: Type.Object({
      conditions: Type.Array(Type.Ref('ConditionSchema')),
      min_count: Type.Integer({ minimum: 1 }),
    }),
    FilterSchema: Type.Object(
      {
        should: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'At least one of those conditions should match' },
          ),
        ),
        min_should: Type.Optional(
          Type.Union([Type.Ref('MinShouldSchema'), Type.Union([Type.Any(), Type.Null()])], {
            description: 'At least minimum amount of given conditions should match',
          }),
        ),
        must: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must match' },
          ),
        ),
        must_not: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must NOT match' },
          ),
        ),
      },
      { additionalProperties: false },
    ),
    NestedSchema: Type.Object(
      { key: Type.String(), filter: Type.Ref('FilterSchema') },
      { description: 'Select points with payload for a specified nested field' },
    ),
    ConditionSchema: Type.Union([
      FieldConditionSchema,
      IsEmptyConditionSchema,
      IsNullConditionSchema,
      HasIdConditionSchema,
      HasVectorConditionSchema,
      SliceConditionSchema,
      Type.Ref('NestedConditionSchema'),
      Type.Ref('FilterSchema'),
    ]),
    NestedConditionSchema: Type.Object({ nested: Type.Ref('NestedSchema') }),
  },
  'NestedConditionSchema',
  { ref: 'NestedCondition' },
)

export type NestedCondition = Static<typeof NestedConditionSchema>

export const NestedSchema = Type.Cyclic(
  {
    MinShouldSchema: Type.Object({
      conditions: Type.Array(Type.Ref('ConditionSchema')),
      min_count: Type.Integer({ minimum: 1 }),
    }),
    FilterSchema: Type.Object(
      {
        should: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'At least one of those conditions should match' },
          ),
        ),
        min_should: Type.Optional(
          Type.Union([Type.Ref('MinShouldSchema'), Type.Union([Type.Any(), Type.Null()])], {
            description: 'At least minimum amount of given conditions should match',
          }),
        ),
        must: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must match' },
          ),
        ),
        must_not: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must NOT match' },
          ),
        ),
      },
      { additionalProperties: false },
    ),
    NestedConditionSchema: Type.Object({ nested: Type.Ref('NestedSchema') }),
    ConditionSchema: Type.Union([
      FieldConditionSchema,
      IsEmptyConditionSchema,
      IsNullConditionSchema,
      HasIdConditionSchema,
      HasVectorConditionSchema,
      SliceConditionSchema,
      Type.Ref('NestedConditionSchema'),
      Type.Ref('FilterSchema'),
    ]),
    NestedSchema: Type.Object(
      { key: Type.String(), filter: Type.Ref('FilterSchema') },
      { description: 'Select points with payload for a specified nested field' },
    ),
  },
  'NestedSchema',
  { ref: 'Nested' },
)

export type Nested = Static<typeof NestedSchema>

export const MinShouldSchema = Type.Cyclic(
  {
    FilterSchema: Type.Object(
      {
        should: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'At least one of those conditions should match' },
          ),
        ),
        min_should: Type.Optional(
          Type.Union([Type.Ref('MinShouldSchema'), Type.Union([Type.Any(), Type.Null()])], {
            description: 'At least minimum amount of given conditions should match',
          }),
        ),
        must: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must match' },
          ),
        ),
        must_not: Type.Optional(
          Type.Union(
            [
              Type.Ref('ConditionSchema'),
              Type.Array(Type.Ref('ConditionSchema')),
              Type.Union([Type.Any(), Type.Null()]),
            ],
            { description: 'All conditions must NOT match' },
          ),
        ),
      },
      { additionalProperties: false },
    ),
    NestedSchema: Type.Object(
      { key: Type.String(), filter: Type.Ref('FilterSchema') },
      { description: 'Select points with payload for a specified nested field' },
    ),
    NestedConditionSchema: Type.Object({ nested: Type.Ref('NestedSchema') }),
    ConditionSchema: Type.Union([
      FieldConditionSchema,
      IsEmptyConditionSchema,
      IsNullConditionSchema,
      HasIdConditionSchema,
      HasVectorConditionSchema,
      SliceConditionSchema,
      Type.Ref('NestedConditionSchema'),
      Type.Ref('FilterSchema'),
    ]),
    MinShouldSchema: Type.Object({
      conditions: Type.Array(Type.Ref('ConditionSchema')),
      min_count: Type.Integer({ minimum: 1 }),
    }),
  },
  'MinShouldSchema',
  { ref: 'MinShould' },
)

export type MinShould = Static<typeof MinShouldSchema>

export const DirectionSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'Direction',
})

export type Direction = Static<typeof DirectionSchema>

export const StartFromSchema = Type.Union(
  [Type.Integer(), Type.Number(), Type.String({ format: 'date-time' })],
  { ref: 'StartFrom' },
)

export type StartFrom = Static<typeof StartFromSchema>

export const OrderBySchema = Type.Object(
  {
    key: Type.String({ description: 'Payload key to order by' }),
    direction: Type.Optional(
      Type.Union([DirectionSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Direction of ordering: `asc` or `desc`. Default is ascending.',
      }),
    ),
    start_from: Type.Optional(
      Type.Union([StartFromSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Which payload value to start scrolling from. Default is the lowest value for `asc` and the highest for `desc`',
      }),
    ),
  },
  { ref: 'OrderBy' },
)

export type OrderBy = Static<typeof OrderBySchema>

export const OrderByInterfaceSchema = Type.Union([Type.String(), OrderBySchema], {
  ref: 'OrderByInterface',
})

export type OrderByInterface = Static<typeof OrderByInterfaceSchema>

export const ScrollRequestSchema = Type.Object(
  {
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      }),
    ),
    offset: Type.Optional(
      Type.Union([ExtendedPointIdSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Start ID to read points from.',
      }),
    ),
    limit: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Page size. Default: 10' }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Look only for points which satisfies this conditions. If not provided - all points.',
      }),
    ),
    with_payload: Type.Optional(
      Type.Union([WithPayloadInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Select which payload to return with the response. Default is true.',
      }),
    ),
    with_vector: Type.Optional(WithVectorSchema),
    order_by: Type.Optional(
      Type.Union([OrderByInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Order the records by a payload field.',
      }),
    ),
  },
  {
    ref: 'ScrollRequest',
    description: 'Scroll request - paginate over all points which matches given condition',
  },
)

export type ScrollRequest = Static<typeof ScrollRequestSchema>

export const ScrollResultSchema = Type.Object(
  {
    points: Type.Array(RecordSchema, {
      description: 'List of retrieved points',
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
    next_page_offset: Type.Optional(
      Type.Union([ExtendedPointIdSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Offset which should be used to retrieve a next page result',
      }),
    ),
  },
  { ref: 'ScrollResult', description: 'Result of the points read request' },
)

export type ScrollResult = Static<typeof ScrollResultSchema>

export const WalConfigDiffSchema = Type.Object(
  {
    wal_capacity_mb: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Size of a single WAL segment in MB' }),
        Type.Null(),
      ]),
    ),
    wal_segments_ahead: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Number of WAL segments to create ahead of actually used ones',
        }),
        Type.Null(),
      ]),
    ),
    wal_retain_closed: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Number of closed WAL segments to retain' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'WalConfigDiff' },
)

export type WalConfigDiff = Static<typeof WalConfigDiffSchema>

export const MaxOptimizationThreadsSettingSchema = Type.Literal('auto', {
  ref: 'MaxOptimizationThreadsSetting',
})

export type MaxOptimizationThreadsSetting = Static<typeof MaxOptimizationThreadsSettingSchema>

export const MaxOptimizationThreadsSchema = Type.Union(
  [MaxOptimizationThreadsSettingSchema, Type.Integer({ minimum: 0 })],
  { ref: 'MaxOptimizationThreads' },
)

export type MaxOptimizationThreads = Static<typeof MaxOptimizationThreadsSchema>

export const OptimizersConfigDiffSchema = Type.Object(
  {
    deleted_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
        }),
        Type.Null(),
      ]),
    ),
    vacuum_min_vector_number: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 100,
          description:
            'The minimal number of vectors in a segment, required to perform segment optimization',
        }),
        Type.Null(),
      ]),
    ),
    default_segment_number: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads If `default_segment_number = 0`, will be automatically selected by the number of available CPUs',
        }),
        Type.Null(),
      ]),
    ),
    max_segment_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexation speed have more priority for your - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256',
        }),
        Type.Null(),
      ]),
    ),
    memmap_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`.\n\nNote: 1Kb = 1 vector of size 256\n\nDeprecated since Qdrant 1.15.0',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    indexing_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 20,000, based on <https://github.com/google-research/google-research/blob/master/scann/docs/algorithms.md>.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
        }),
        Type.Null(),
      ]),
    ),
    flush_interval_sec: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Minimum interval between forced flushes.' }),
        Type.Null(),
      ]),
    ),
    max_optimization_threads: Type.Optional(
      Type.Union([MaxOptimizationThreadsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If "auto" - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
      }),
    ),
    prevent_unoptimized: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OptimizersConfigDiff' },
)

export type OptimizersConfigDiff = Static<typeof OptimizersConfigDiffSchema>

export const StrictModeMultivectorSchema = Type.Object(
  {
    max_vectors: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Max number of vectors in a multivector' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'StrictModeMultivector' },
)

export type StrictModeMultivector = Static<typeof StrictModeMultivectorSchema>

export const StrictModeMultivectorConfigSchema = Type.Record(
  Type.String(),
  StrictModeMultivectorSchema,
  { ref: 'StrictModeMultivectorConfig' },
)

export type StrictModeMultivectorConfig = Static<typeof StrictModeMultivectorConfigSchema>

export const StrictModeSparseSchema = Type.Object(
  {
    max_length: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Max length of sparse vector' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'StrictModeSparse' },
)

export type StrictModeSparse = Static<typeof StrictModeSparseSchema>

export const StrictModeSparseConfigSchema = Type.Record(Type.String(), StrictModeSparseSchema, {
  ref: 'StrictModeSparseConfig',
})

export type StrictModeSparseConfig = Static<typeof StrictModeSparseConfigSchema>

export const StrictModeConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether strict mode is enabled for a collection or not.' }),
        Type.Null(),
      ]),
    ),
    max_query_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
        }),
        Type.Null(),
      ]),
    ),
    max_timeout: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Max allowed `timeout` parameter.' }),
        Type.Null(),
      ]),
    ),
    unindexed_filtering_retrieve: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
        }),
        Type.Null(),
      ]),
    ),
    unindexed_filtering_update: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
        }),
        Type.Null(),
      ]),
    ),
    require_tenant_filter: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
        }),
        Type.Null(),
      ]),
    ),
    search_max_hnsw_ef: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max HNSW ef value allowed in search parameters.',
        }),
        Type.Null(),
      ]),
    ),
    search_allow_exact: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Whether exact search is allowed.' }), Type.Null()]),
    ),
    search_max_oversampling: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Max oversampling value allowed in search.' }),
        Type.Null(),
      ]),
    ),
    upsert_max_batchsize: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max batchsize when upserting' }),
        Type.Null(),
      ]),
    ),
    search_max_batchsize: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max batchsize when searching' }),
        Type.Null(),
      ]),
    ),
    max_collection_vector_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max size of a collections vector storage in bytes, ignoring replicas.',
        }),
        Type.Null(),
      ]),
    ),
    read_rate_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Max number of read operations per minute per replica',
        }),
        Type.Null(),
      ]),
    ),
    write_rate_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Max number of write operations per minute per replica',
        }),
        Type.Null(),
      ]),
    ),
    max_collection_payload_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max size of a collections payload storage in bytes',
        }),
        Type.Null(),
      ]),
    ),
    max_points_count: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Max number of points estimated in a collection' }),
        Type.Null(),
      ]),
    ),
    filter_max_conditions: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max conditions a filter can have.' }),
        Type.Null(),
      ]),
    ),
    condition_max_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Max size of a condition, eg. items in `MatchAny`.',
        }),
        Type.Null(),
      ]),
    ),
    multivector_config: Type.Optional(
      Type.Union([StrictModeMultivectorConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Multivector strict mode configuration',
      }),
    ),
    sparse_config: Type.Optional(
      Type.Union([StrictModeSparseConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Sparse vector strict mode configuration',
      }),
    ),
    max_payload_index_count: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Max number of payload indexes in a collection' }),
        Type.Null(),
      ]),
    ),
    max_resident_memory_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'Deprecated: use the node-wide quota config (`PUT /quotas`) instead, which caps the same resource for every collection. Scheduled for removal in 1.21.\n\nReject memory-consuming update operations (e.g. upsert, set payload) when the process resident memory exceeds this percentage of total system memory (or cgroup limit). Value in [1, 100]. Memory is a node-wide resource, so this only tightens the quota for one collection; it cannot lift it. Delete operations are not affected, so callers can still free memory.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'StrictModeConfig' },
)

export type StrictModeConfig = Static<typeof StrictModeConfigSchema>

export const CreateCollectionSchema = Type.Object(
  {
    vectors: Type.Optional(VectorsConfigSchema),
    shard_number: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    sharding_method: Type.Optional(
      Type.Union([ShardingMethodSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
        default: null,
      }),
    ),
    replication_factor: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Number of shards replicas. Default is 1 Minimum is 1',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    write_consistency_factor: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    on_disk_payload: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
          deprecated: true,
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    payload: Type.Optional(
      Type.Union([PayloadStorageParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Configuration of the payload storage',
        default: null,
      }),
    ),
    id_tracker: Type.Optional(
      Type.Union([IdTrackerParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Configuration of the point id tracker',
        default: null,
      }),
    ),
    hnsw_config: Type.Optional(
      Type.Union([HnswConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Custom params for HNSW index. If none - values from service configuration file are used.',
      }),
    ),
    wal_config: Type.Optional(
      Type.Union([WalConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Custom params for WAL. If none - values from service configuration file are used.',
      }),
    ),
    optimizers_config: Type.Optional(
      Type.Union([OptimizersConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Custom params for Optimizers.  If none - values from service configuration file are used.',
      }),
    ),
    quantization_config: Type.Optional(
      Type.Union([QuantizationConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Quantization parameters. If none - quantization is disabled.',
        default: null,
      }),
    ),
    sparse_vectors: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), SparseVectorParamsSchema, {
          description: 'Sparse vector data config.',
        }),
        Type.Null(),
      ]),
    ),
    strict_mode_config: Type.Optional(
      Type.Union([StrictModeConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Strict-mode config.',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([PayloadSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
      }),
    ),
  },
  {
    ref: 'CreateCollection',
    description: 'Operation for creating new collection and (optionally) specify index params',
  },
)

export type CreateCollection = Static<typeof CreateCollectionSchema>

export const DisabledSchema = Type.Literal('Disabled', { ref: 'Disabled' })

export type Disabled = Static<typeof DisabledSchema>

export const QuantizationConfigDiffSchema = Type.Union(
  [
    ScalarQuantizationSchema,
    ProductQuantizationSchema,
    BinaryQuantizationSchema,
    TurboQuantizationSchema,
    DisabledSchema,
  ],
  { ref: 'QuantizationConfigDiff' },
)

export type QuantizationConfigDiff = Static<typeof QuantizationConfigDiffSchema>

export const VectorParamsDiffSchema = Type.Object(
  {
    hnsw_config: Type.Optional(
      Type.Union([HnswConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Update params for HNSW index. If empty object - it will be unset.',
      }),
    ),
    quantization_config: Type.Optional(
      Type.Union([QuantizationConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Update params for quantization. If none - it is left unchanged.',
      }),
    ),
    on_disk: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage.',
      }),
    ),
  },
  { ref: 'VectorParamsDiff' },
)

export type VectorParamsDiff = Static<typeof VectorParamsDiffSchema>

export const VectorsConfigDiffSchema = Type.Record(Type.String(), VectorParamsDiffSchema, {
  ref: 'VectorsConfigDiff',
  description:
    'Vector update params for multiple vectors\n\n{ "vector_name": { "hnsw_config": { "m": 8 } } }',
})

export type VectorsConfigDiff = Static<typeof VectorsConfigDiffSchema>

export const CollectionParamsDiffSchema = Type.Object(
  {
    replication_factor: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Number of replicas for each shard' }),
        Type.Null(),
      ]),
    ),
    write_consistency_factor: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Minimal number successful responses from replicas to consider operation successful',
        }),
        Type.Null(),
      ]),
    ),
    read_fan_out_factor: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Fan-out every read request to these many additional remote nodes (and return first available response)',
        }),
        Type.Null(),
      ]),
    ),
    read_fan_out_delay_ms: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Delay in milliseconds before sending read requests to remote nodes',
        }),
        Type.Null(),
      ]),
    ),
    on_disk_payload: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.",
          deprecated: true,
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    payload: Type.Optional(
      Type.Union([PayloadStorageParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Update params of the payload storage. If none - it is left unchanged.',
      }),
    ),
    id_tracker: Type.Optional(
      Type.Union([IdTrackerParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Update params of the point id tracker. If none - it is left unchanged.',
      }),
    ),
  },
  { ref: 'CollectionParamsDiff' },
)

export type CollectionParamsDiff = Static<typeof CollectionParamsDiffSchema>

export const SparseVectorsConfigSchema = Type.Record(Type.String(), SparseVectorParamsSchema, {
  ref: 'SparseVectorsConfig',
})

export type SparseVectorsConfig = Static<typeof SparseVectorsConfigSchema>

export const UpdateCollectionSchema = Type.Object(
  {
    vectors: Type.Optional(
      Type.Union([VectorsConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
      }),
    ),
    optimizers_config: Type.Optional(
      Type.Union([OptimizersConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
      }),
    ),
    params: Type.Optional(
      Type.Union([CollectionParamsDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Collection base params. If none - it is left unchanged.',
      }),
    ),
    hnsw_config: Type.Optional(
      Type.Union([HnswConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'HNSW parameters to update for the collection index. If none - it is left unchanged.',
      }),
    ),
    quantization_config: Type.Optional(
      Type.Union([QuantizationConfigDiffSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Quantization parameters to update. If none - it is left unchanged.',
        default: null,
      }),
    ),
    sparse_vectors: Type.Optional(
      Type.Union([SparseVectorsConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Map of sparse vector data parameters to update for each sparse vector.',
      }),
    ),
    strict_mode_config: Type.Optional(
      Type.Union([StrictModeConfigSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    metadata: Type.Optional(
      Type.Union([PayloadSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
      }),
    ),
  },
  {
    ref: 'UpdateCollection',
    description: 'Operation for updating parameters of the existing collection',
  },
)

export type UpdateCollection = Static<typeof UpdateCollectionSchema>

export const CreateAliasSchema = Type.Object(
  { collection_name: Type.String(), alias_name: Type.String() },
  {
    ref: 'CreateAlias',
    description:
      'Create alternative name for a collection. Collection will be available under both names for search, retrieve,',
  },
)

export type CreateAlias = Static<typeof CreateAliasSchema>

export const CreateAliasOperationSchema = Type.Object(
  { create_alias: CreateAliasSchema },
  { ref: 'CreateAliasOperation' },
)

export type CreateAliasOperation = Static<typeof CreateAliasOperationSchema>

export const DeleteAliasSchema = Type.Object(
  { alias_name: Type.String() },
  { ref: 'DeleteAlias', description: 'Delete alias if exists' },
)

export type DeleteAlias = Static<typeof DeleteAliasSchema>

export const DeleteAliasOperationSchema = Type.Object(
  { delete_alias: DeleteAliasSchema },
  { ref: 'DeleteAliasOperation', description: 'Delete alias if exists' },
)

export type DeleteAliasOperation = Static<typeof DeleteAliasOperationSchema>

export const RenameAliasSchema = Type.Object(
  { old_alias_name: Type.String(), new_alias_name: Type.String() },
  { ref: 'RenameAlias', description: 'Change alias to a new one' },
)

export type RenameAlias = Static<typeof RenameAliasSchema>

export const RenameAliasOperationSchema = Type.Object(
  { rename_alias: RenameAliasSchema },
  { ref: 'RenameAliasOperation', description: 'Change alias to a new one' },
)

export type RenameAliasOperation = Static<typeof RenameAliasOperationSchema>

export const AliasOperationsSchema = Type.Union(
  [CreateAliasOperationSchema, DeleteAliasOperationSchema, RenameAliasOperationSchema],
  {
    ref: 'AliasOperations',
    description: 'Group of all the possible operations related to collection aliases',
  },
)

export type AliasOperations = Static<typeof AliasOperationsSchema>

export const ChangeAliasesOperationSchema = Type.Object(
  { actions: Type.Array(AliasOperationsSchema) },
  {
    ref: 'ChangeAliasesOperation',
    description:
      'Operation for performing changes of collection aliases. Alias changes are atomic, meaning that no collection modifications can happen between alias operations.',
  },
)

export type ChangeAliasesOperation = Static<typeof ChangeAliasesOperationSchema>

export const PayloadFieldSchemaSchema = Type.Union(
  [PayloadSchemaTypeSchema, PayloadSchemaParamsSchema],
  { ref: 'PayloadFieldSchema' },
)

export type PayloadFieldSchema = Static<typeof PayloadFieldSchemaSchema>

export const CreateFieldIndexSchema = Type.Object(
  {
    field_name: Type.String(),
    field_schema: Type.Optional(
      Type.Union([PayloadFieldSchemaSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'CreateFieldIndex' },
)

export type CreateFieldIndex = Static<typeof CreateFieldIndexSchema>

export const PointIdsListSchema = Type.Object(
  {
    points: Type.Array(ExtendedPointIdSchema),
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'PointIdsList' },
)

export type PointIdsList = Static<typeof PointIdsListSchema>

export const FilterSelectorSchema = Type.Object(
  {
    filter: FilterSchema,
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'FilterSelector' },
)

export type FilterSelector = Static<typeof FilterSelectorSchema>

export const PointsSelectorSchema = Type.Union([PointIdsListSchema, FilterSelectorSchema], {
  ref: 'PointsSelector',
})

export type PointsSelector = Static<typeof PointsSelectorSchema>

export const Bm25ConfigSchema = Type.Object(
  {
    k: Type.Optional(
      Type.Number({
        description:
          'Controls term frequency saturation. Higher values mean term frequency has more impact. Default is 1.2',
        default: 1.2,
      }),
    ),
    b: Type.Optional(
      Type.Number({
        description:
          'Controls document length normalization. Ranges from 0 (no normalization) to 1 (full normalization). Higher values mean longer documents have less impact. Default is 0.75.',
        default: 0.75,
      }),
    ),
    avg_len: Type.Optional(
      Type.Number({
        description: 'Expected average document length in the collection. Default is 256.',
        default: 256,
      }),
    ),
    tokenizer: Type.Optional(TokenizerTypeSchema),
    language: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Defines which language to use for text preprocessing. This parameter is used to construct default stopwords filter and stemmer. To disable language-specific processing, set `stemmer` to `{"type": "none"}` and configure an empty stopword set. The legacy `"language": "none"` hack is deprecated and may be rejected in a future release. If not specified, English is assumed.',
        }),
        Type.Null(),
      ]),
    ),
    lowercase: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Lowercase the text before tokenization. Default is `true`.' }),
        Type.Null(),
      ]),
    ),
    ascii_folding: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default is `false`.',
        }),
        Type.Null(),
      ]),
    ),
    stopwords: Type.Optional(
      Type.Union([StopwordsInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Configuration of the stopwords filter. Supports list of pre-defined languages and custom stopwords. Default: initialized for specified `language` or English if not specified.',
      }),
    ),
    stemmer: Type.Optional(
      Type.Union([StemmingAlgorithmSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Configuration of the stemmer. Processes tokens to their root form. Default: initialized Snowball stemmer for specified `language` or English if not specified.',
      }),
    ),
    min_token_len: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Minimum token length to keep. If token is shorter than this, it will be discarded. Default is `None`, which means no minimum length.',
        }),
        Type.Null(),
      ]),
    ),
    max_token_len: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum token length to keep. If token is longer than this, it will be discarded. Default is `None`, which means no maximum length.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Bm25Config', description: 'Configuration of the local bm25 models.' },
)

export type Bm25Config = Static<typeof Bm25ConfigSchema>

export const DocumentOptionsSchema = Type.Union([Type.Any(), Bm25ConfigSchema], {
  ref: 'DocumentOptions',
  description:
    'Option variants for text documents. Ether general-purpose options or BM25-specific options. BM25-specific will only take effect if the `qdrant/bm25` is specified as a model.',
})

export type DocumentOptions = Static<typeof DocumentOptionsSchema>

export const DocumentSchema = Type.Object(
  {
    text: Type.String({
      description:
        'Text of the document. This field will be used as input for the embedding model.',
      examples: ['This is a document text'],
    }),
    model: Type.String({
      minLength: 1,
      description:
        'Name of the model used to generate the vector. List of available models depends on a provider.',
      examples: ['jinaai/jina-embeddings-v2-base-en'],
    }),
    options: Type.Optional(
      Type.Union([DocumentOptionsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Additional options for the model, will be passed to the inference service as-is. See model cards for available options.',
      }),
    ),
  },
  {
    ref: 'Document',
    description:
      'WARN: Work-in-progress, unimplemented\n\nText document for embedding. Requires inference infrastructure, unimplemented.',
  },
)

export type Document = Static<typeof DocumentSchema>

export const ImageSchema = Type.Object(
  {
    image: Type.Any({
      description: 'Image data: base64 encoded image or an URL',
      examples: ['https://example.com/image.jpg'],
    }),
    model: Type.String({
      minLength: 1,
      description:
        'Name of the model used to generate the vector. List of available models depends on a provider.',
      examples: ['Qdrant/clip-ViT-B-32-vision'],
    }),
    options: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Parameters for the model Values of the parameters are model-specific',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Image',
    description:
      'WARN: Work-in-progress, unimplemented\n\nImage object for embedding. Requires inference infrastructure, unimplemented.',
  },
)

export type Image = Static<typeof ImageSchema>

export const InferenceObjectSchema = Type.Object(
  {
    object: Type.Any({
      description:
        'Arbitrary data, used as input for the embedding model. Used if the model requires more than one input or a custom input.',
    }),
    model: Type.String({
      minLength: 1,
      description:
        'Name of the model used to generate the vector. List of available models depends on a provider.',
      examples: ['jinaai/jina-embeddings-v2-base-en'],
    }),
    options: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Parameters for the model Values of the parameters are model-specific',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'InferenceObject',
    description:
      'WARN: Work-in-progress, unimplemented\n\nCustom object for embedding. Requires inference infrastructure, unimplemented.',
  },
)

export type InferenceObject = Static<typeof InferenceObjectSchema>

export const VectorSchema = Type.Union(
  [
    Type.Array(Type.Number()),
    SparseVectorSchema,
    Type.Array(Type.Array(Type.Number())),
    DocumentSchema,
    ImageSchema,
    InferenceObjectSchema,
  ],
  {
    ref: 'Vector',
    description:
      'Vector Data Vectors can be described directly with values Or specified with source "objects" for inference',
  },
)

export type Vector = Static<typeof VectorSchema>

export const BatchVectorStructSchema = Type.Union(
  [
    Type.Array(Type.Array(Type.Number())),
    Type.Array(Type.Array(Type.Array(Type.Number()))),
    Type.Record(Type.String(), Type.Array(VectorSchema)),
    Type.Array(DocumentSchema),
    Type.Array(ImageSchema),
    Type.Array(InferenceObjectSchema),
  ],
  { ref: 'BatchVectorStruct' },
)

export type BatchVectorStruct = Static<typeof BatchVectorStructSchema>

export const BatchSchema = Type.Object(
  {
    ids: Type.Array(ExtendedPointIdSchema),
    vectors: BatchVectorStructSchema,
    payloads: Type.Optional(
      Type.Union([
        Type.Array(Type.Union([PayloadSchema, Type.Union([Type.Any(), Type.Null()])])),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Batch' },
)

export type Batch = Static<typeof BatchSchema>

export const UpdateModeSchema = Type.Union(
  [Type.Literal('upsert'), Type.Literal('insert_only'), Type.Literal('update_only')],
  {
    ref: 'UpdateMode',
    description:
      'Defines the mode of the upsert operation\n\n* `upsert` - default mode, insert new points, update existing points * `insert_only` - only insert new points, do not update existing points * `update_only` - only update existing points, do not insert new points',
  },
)

export type UpdateMode = Static<typeof UpdateModeSchema>

export const PointsBatchSchema = Type.Object(
  {
    batch: BatchSchema,
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    update_filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
      }),
    ),
    update_mode: Type.Optional(
      Type.Union([UpdateModeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Mode of the upsert operation: insert_only, upsert (default), update_only',
      }),
    ),
  },
  { ref: 'PointsBatch' },
)

export type PointsBatch = Static<typeof PointsBatchSchema>

export const VectorStructSchema = Type.Union(
  [
    Type.Array(Type.Number(), { examples: [[0.875, 0.140625, 0.897599995136261]] }),
    Type.Array(Type.Array(Type.Number()), {
      examples: [
        [
          [0.875, 0.140625, 0.11020000278949738],
          [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
          [0.6209999918937683, 0.42187801003456116, 0.9375],
        ],
      ],
    }),
    Type.Record(Type.String(), VectorSchema, {
      examples: [{ 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] }],
    }),
    DocumentSchema,
    ImageSchema,
    InferenceObjectSchema,
  ],
  {
    ref: 'VectorStruct',
    description: 'Full vector data per point separator with single and multiple vector modes',
  },
)

export type VectorStruct = Static<typeof VectorStructSchema>

export const PointStructSchema = Type.Object(
  {
    id: ExtendedPointIdSchema,
    vector: VectorStructSchema,
    payload: Type.Optional(
      Type.Union([PayloadSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Payload values (optional)',
      }),
    ),
  },
  { ref: 'PointStruct' },
)

export type PointStruct = Static<typeof PointStructSchema>

export const PointsListSchema = Type.Object(
  {
    points: Type.Array(PointStructSchema),
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    update_filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
      }),
    ),
    update_mode: Type.Optional(
      Type.Union([UpdateModeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Mode of the upsert operation: insert_only, upsert (default), update_only',
      }),
    ),
  },
  { ref: 'PointsList' },
)

export type PointsList = Static<typeof PointsListSchema>

export const PointInsertOperationsSchema = Type.Union([PointsBatchSchema, PointsListSchema], {
  ref: 'PointInsertOperations',
})

export type PointInsertOperations = Static<typeof PointInsertOperationsSchema>

export const SetPayloadSchema = Type.Object(
  {
    payload: PayloadSchema,
    points: Type.Optional(
      Type.Union([
        Type.Array(ExtendedPointIdSchema, {
          description: 'Assigns payload to each point in this list',
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Assigns payload to each point that satisfy this filter condition',
      }),
    ),
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    key: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Assigns payload to each point that satisfy this path of property',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SetPayload',
    description: 'This data structure is used in API interface and applied across multiple shards',
  },
)

export type SetPayload = Static<typeof SetPayloadSchema>

export const DeletePayloadSchema = Type.Object(
  {
    keys: Type.Array(Type.String(), { description: 'List of payload keys to remove from payload' }),
    points: Type.Optional(
      Type.Union([
        Type.Array(ExtendedPointIdSchema, {
          description: 'Deletes values from each point in this list',
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Deletes values from points that satisfy this filter condition',
      }),
    ),
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  {
    ref: 'DeletePayload',
    description: 'This data structure is used in API interface and applied across multiple shards',
  },
)

export type DeletePayload = Static<typeof DeletePayloadSchema>

export const PeerInfoSchema = Type.Object(
  { uri: Type.String() },
  { ref: 'PeerInfo', description: 'Information of a peer in the cluster' },
)

export type PeerInfo = Static<typeof PeerInfoSchema>

export const StateRoleSchema = Type.Union(
  [
    Type.Literal('Follower'),
    Type.Literal('Candidate'),
    Type.Literal('Leader'),
    Type.Literal('PreCandidate'),
  ],
  { ref: 'StateRole', description: 'Role of the peer in the consensus' },
)

export type StateRole = Static<typeof StateRoleSchema>

export const RaftInfoSchema = Type.Object(
  {
    term: Type.Integer({
      minimum: 0,
      description:
        'Raft divides time into terms of arbitrary length, each beginning with an election. If a candidate wins the election, it remains the leader for the rest of the term. The term number increases monotonically. Each server stores the current term number which is also exchanged in every communication.',
    }),
    commit: Type.Integer({
      minimum: 0,
      description:
        'The index of the latest committed (finalized) operation that this peer is aware of.',
    }),
    pending_operations: Type.Integer({
      minimum: 0,
      description: 'Number of consensus operations pending to be applied on this peer',
    }),
    leader: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Leader of the current term' }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(
      Type.Union([StateRoleSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Role of this peer in the current term',
      }),
    ),
    is_voter: Type.Boolean({ description: 'Is this peer a voter or a learner' }),
  },
  { ref: 'RaftInfo', description: 'Summary information about the current raft state' },
)

export type RaftInfo = Static<typeof RaftInfoSchema>

export const ConsensusThreadStatusSchema = Type.Union(
  [
    Type.Object({
      consensus_thread_status: Type.Literal('working'),
      last_update: Type.String({ format: 'date-time' }),
    }),
    Type.Object({ consensus_thread_status: Type.Literal('stopped') }),
    Type.Object({ consensus_thread_status: Type.Literal('stopped_with_err'), err: Type.String() }),
  ],
  {
    ref: 'ConsensusThreadStatus',
    description: 'Information about current consensus thread status',
  },
)

export type ConsensusThreadStatus = Static<typeof ConsensusThreadStatusSchema>

export const MessageSendErrorsSchema = Type.Object(
  {
    count: Type.Integer({ minimum: 0 }),
    latest_error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    latest_error_timestamp: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Timestamp of the latest error' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MessageSendErrors', description: 'Message send failures for a particular peer' },
)

export type MessageSendErrors = Static<typeof MessageSendErrorsSchema>

export const ClusterStatusSchema = Type.Union(
  [
    Type.Object({ status: Type.Literal('disabled') }),
    Type.Object(
      {
        status: Type.Literal('enabled'),
        peer_id: Type.Integer({ minimum: 0, description: 'ID of this peer' }),
        peers: Type.Record(Type.String(), PeerInfoSchema, {
          description: 'Peers composition of the cluster with main information',
        }),
        raft_info: RaftInfoSchema,
        consensus_thread_status: ConsensusThreadStatusSchema,
        message_send_failures: Type.Record(Type.String(), MessageSendErrorsSchema, {
          description:
            'Consequent failures of message send operations in consensus by peer address. On the first success to send to that peer - entry is removed from this hashmap.',
        }),
      },
      { description: 'Description of enabled cluster' },
    ),
  ],
  { ref: 'ClusterStatus', description: 'Information about current cluster status and structure' },
)

export type ClusterStatus = Static<typeof ClusterStatusSchema>

export const SnapshotDescriptionSchema = Type.Object(
  {
    name: Type.String(),
    creation_time: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Integer({ minimum: 0 }),
    checksum: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'SnapshotDescription',
    examples: [
      {
        name: 'my-collection-3766212330831337-2024-07-22-08-31-55.snapshot',
        creation_time: '2022-08-04T10:49:10',
        size: 1000000,
        checksum: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
      },
    ],
  },
)

export type SnapshotDescription = Static<typeof SnapshotDescriptionSchema>

export const CountRequestSchema = Type.Object(
  {
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      }),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Look only for points which satisfies this conditions',
      }),
    ),
    exact: Type.Optional(
      Type.Boolean({
        description:
          'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
        default: true,
      }),
    ),
  },
  {
    ref: 'CountRequest',
    description:
      'Count Request Counts the number of points which satisfy the given filter. If filter is not provided, the count of all points in the collection will be returned.',
  },
)

export type CountRequest = Static<typeof CountRequestSchema>

export const CountResultSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      description: 'Number of points which satisfy the conditions',
    }),
  },
  { ref: 'CountResult' },
)

export type CountResult = Static<typeof CountResultSchema>

export const ReplicaStateSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('Dead'),
    Type.Literal('Partial'),
    Type.Literal('Initializing'),
    Type.Literal('Listener'),
    Type.Literal('PartialSnapshot'),
    Type.Literal('Recovery'),
    Type.Literal('Resharding'),
    Type.Literal('ReshardingScaleDown'),
    Type.Literal('ActiveRead'),
    Type.Literal('ManualRecovery'),
  ],
  { ref: 'ReplicaState', description: 'State of the single shard within a replica set.' },
)

export type ReplicaState = Static<typeof ReplicaStateSchema>

export const LocalShardInfoSchema = Type.Object(
  {
    shard_id: Type.Integer({ minimum: 0, description: 'Local shard id' }),
    shard_key: Type.Optional(
      Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'User-defined sharding key',
      }),
    ),
    points_count: Type.Integer({ minimum: 0, description: 'Number of points in the shard' }),
    state: ReplicaStateSchema,
  },
  { ref: 'LocalShardInfo' },
)

export type LocalShardInfo = Static<typeof LocalShardInfoSchema>

export const RemoteShardInfoSchema = Type.Object(
  {
    shard_id: Type.Integer({ minimum: 0, description: 'Remote shard id' }),
    shard_key: Type.Optional(
      Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'User-defined sharding key',
      }),
    ),
    peer_id: Type.Integer({ minimum: 0, description: 'Remote peer id' }),
    state: ReplicaStateSchema,
  },
  { ref: 'RemoteShardInfo' },
)

export type RemoteShardInfo = Static<typeof RemoteShardInfoSchema>

export const ShardTransferMethodSchema = Type.Union(
  [
    Type.Literal('stream_records'),
    Type.Literal('snapshot'),
    Type.Literal('wal_delta'),
    Type.Literal('resharding_stream_records'),
  ],
  {
    ref: 'ShardTransferMethod',
    description:
      'Methods for transferring a shard from one node to another.\n\n- `stream_records` - Stream all shard records in batches until the whole shard is transferred.\n\n- `snapshot` - Snapshot the shard, transfer and restore it on the receiver.\n\n- `wal_delta` - Attempt to transfer shard difference by WAL delta.\n\n- `resharding_stream_records` - Shard transfer for resharding: stream all records in batches until all points are transferred.',
  },
)

export type ShardTransferMethod = Static<typeof ShardTransferMethodSchema>

export const ShardTransferInfoSchema = Type.Object(
  {
    shard_id: Type.Integer({ minimum: 0 }),
    to_shard_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Target shard ID if different than source shard ID\n\nUsed exclusively with `ReshardingStreamRecords` transfer method.',
        }),
        Type.Null(),
      ]),
    ),
    from: Type.Integer({ minimum: 0, description: 'Source peer id' }),
    to: Type.Integer({ minimum: 0, description: 'Destination peer id' }),
    sync: Type.Boolean({
      description:
        'If `true` transfer is a synchronization of a replicas If `false` transfer is a moving of a shard from one peer to another',
    }),
    method: Type.Optional(
      Type.Union([ShardTransferMethodSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    comment: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A human-readable report of the transfer progress. Available only on the source peer, and on the target peer during snapshot recovery.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ShardTransferInfo' },
)

export type ShardTransferInfo = Static<typeof ShardTransferInfoSchema>

export const ReshardingDirectionSchema = Type.Union([Type.Literal('up'), Type.Literal('down')], {
  ref: 'ReshardingDirection',
  description:
    'Resharding direction, scale up or down in number of shards\n\n- `up` - Scale up, add a new shard\n\n- `down` - Scale down, remove a shard',
})

export type ReshardingDirection = Static<typeof ReshardingDirectionSchema>

export const ReshardingInfoSchema = Type.Object(
  {
    direction: ReshardingDirectionSchema,
    shard_id: Type.Integer({ minimum: 0 }),
    peer_id: Type.Integer({ minimum: 0 }),
    shard_key: Type.Optional(Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])])),
  },
  { ref: 'ReshardingInfo' },
)

export type ReshardingInfo = Static<typeof ReshardingInfoSchema>

export const CollectionClusterInfoSchema = Type.Object(
  {
    peer_id: Type.Integer({ minimum: 0, description: 'ID of this peer' }),
    shard_count: Type.Integer({ minimum: 0, description: 'Total number of shards' }),
    local_shards: Type.Array(LocalShardInfoSchema, { description: 'Local shards' }),
    remote_shards: Type.Array(RemoteShardInfoSchema, { description: 'Remote shards' }),
    shard_transfers: Type.Array(ShardTransferInfoSchema, { description: 'Shard transfers' }),
    resharding_operations: Type.Optional(
      Type.Union([
        Type.Array(ReshardingInfoSchema, { description: 'Resharding operations' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CollectionClusterInfo',
    description: 'Current clustering distribution for the collection',
  },
)

export type CollectionClusterInfo = Static<typeof CollectionClusterInfoSchema>

export const AppFeaturesTelemetrySchema = Type.Object(
  {
    debug: Type.Boolean(),
    service_debug_feature: Type.Boolean(),
    recovery_mode: Type.Boolean(),
    gpu: Type.Boolean(),
    rocksdb: Type.Boolean(),
    staging: Type.Boolean(),
  },
  { ref: 'AppFeaturesTelemetry' },
)

export type AppFeaturesTelemetry = Static<typeof AppFeaturesTelemetrySchema>

export const FeatureFlagsSchema = Type.Object(
  {
    all: Type.Optional(
      Type.Boolean({
        description:
          'Magic feature flag that enables all features.\n\nNote that this will only be applied to all flags when passed into [`init_feature_flags`].',
        default: false,
      }),
    ),
    incremental_hnsw_building: Type.Optional(
      Type.Boolean({
        description: 'Use incremental HNSW building.\n\nEnabled by default in Qdrant 1.14.1.',
        default: true,
      }),
    ),
    appendable_quantization: Type.Optional(
      Type.Boolean({
        description:
          'Use appendable quantization in appendable plain segments.\n\nEnabled by default in Qdrant 1.16.0.',
        default: true,
      }),
    ),
    single_file_mmap_vector_storage: Type.Optional(
      Type.Boolean({
        description:
          'Use single-file mmap in-ram vector storage (InRamMmap)\n\nEnabled by default in Qdrant 1.18.3+',
        default: true,
      }),
    ),
    async_payload_storage: Type.Optional(
      Type.Boolean({
        description:
          'Allow the io_uring-based payload storage implementation. When disabled, io_uring payload storage is *never* used. When enabled, payload storage backend is decided based on `storage.performance.io_uring` option and payload storage type.',
        default: true,
      }),
    ),
    async_hnsw_graph: Type.Optional(
      Type.Boolean({
        description:
          'Allow the batched io_uring-based HNSW graph search. When disabled, the HNSW graph is *never* opened on io_uring. When enabled, the graph backend is decided based on `storage.performance.io_uring` option and links placement.',
        default: false,
      }),
    ),
    write_segment_manifest: Type.Optional(
      Type.Boolean({
        description:
          "Write a segment manifest (`segments_manifest.json`, next to the `segments/` directory) listing the shard's segments and their state, so out-of-process readers can discover segments without scanning the filesystem.",
        default: false,
      }),
    ),
    append_only_mutations: Type.Optional(
      Type.Boolean({
        description:
          'Build new segments in append-only mode: in-place point mutations become clone-and-tombstone appends instead. Intended for testing the append-only storage path.',
        default: false,
      }),
    ),
    compact_bitmask: Type.Optional(
      Type.Boolean({
        description:
          'Persist write-once bitmasks in the compact `StoredBitmask` format instead of raw dense bitslices. Only gates writing: both formats are always readable.',
        default: false,
      }),
    ),
    append_only_storages: Type.Optional(
      Type.Boolean({
        description:
          'Create Blobstore-backed storages (payload storage, appendable field indexes, sparse vectors) in the append-only Logstore mode. Gates creation only: an existing storage keeps its persisted mode, and both modes are always readable.\n\nImplies [`Self::append_only_mutations`], enforced by [`init_feature_flags`].',
        default: false,
      }),
    ),
    compact_logstore_tracker: Type.Optional(
      Type.Boolean({
        description:
          'In non-appendable segments built by the optimizer, store the tracker of an append-only payload storage in the compacted format: read into RAM whole on open instead of one lookup per value. Only has an effect together with [`Self::append_only_storages`]. Gates creation only: both formats are always readable.',
        default: false,
      }),
    ),
    transfer_raw_points: Type.Optional(
      Type.Boolean({
        description:
          'Transfer points as storage-native bytes (raw points), for every collection rather than only those whose vector storage would lose precision in a decode-encode round-trip (TurboQuant).\n\nRead on the sending side only, where the transfer batch is prepared: nodes accept raw points regardless.',
        default: true,
      }),
    ),
    transfer_raw_payloads: Type.Optional(
      Type.Boolean({
        description:
          'Send the payload of a raw point as the byte blob it is stored as, so the sending node does not parse it and neither node builds a protobuf value tree for it. The receiving node still parses the blob, once, when the operation is applied. Only has an effect on points transferred raw, see [`Self::transfer_raw_points`].\n\nRead on the sending side only: nodes accept raw payloads regardless.',
        default: true,
      }),
    ),
    combined_vector_storage: Type.Optional(
      Type.Boolean({
        description:
          'When `hnsw_config.inline_storage` enabled, use the `GraphInline` vector storage (aka inline-storage without standalone vector storage) for new segments.\n\nExisting `GraphInline` segments are always readable, regardless of this flag.',
        default: true,
      }),
    ),
    versioned_deletes: Type.Optional(
      Type.Boolean({
        description:
          'Record the version of every delete, in formats older readers cannot parse: versioned delete entries in appendable mappings logs, and a delete log next to the deleted mask of immutable segments, which takes their deletes in place of the mask. Followers use the versions to never apply the delete of a moved point before they see its new copy. Gates writing only: both formats are always read, and the deletes of an immutable segment are the union of its mask and its log.',
        default: false,
      }),
    ),
    pipnn_graph_building: Type.Optional(
      Type.Boolean({
        description:
          'Build the main HNSW graph of large segments with PiPNN instead of inserting point by point. When disabled, PiPNN is *never* used and graphs are built with HNSW, whatever the `indexing_algorithm` of the HNSW config. When enabled, the `auto` algorithm uses PiPNN where it applies: segments that are large enough, have no older graph to build from, and whose vectors support it. Only changes how graphs are built: the resulting graph has the same format either way.\n\nDisabled by default.',
        default: false,
      }),
    ),
    serverless_compatible: Type.Optional(
      Type.Boolean({
        description:
          'Serverless-compatible deployment mode. Implies [`Self::write_segment_manifest`], [`Self::append_only_mutations`], [`Self::compact_bitmask`], [`Self::append_only_storages`], [`Self::compact_logstore_tracker`] and [`Self::versioned_deletes`].\n\nNote that this will only be applied when passed into [`init_feature_flags`].',
        default: false,
      }),
    ),
  },
  { ref: 'FeatureFlags' },
)

export type FeatureFlags = Static<typeof FeatureFlagsSchema>

export const LowMemoryModeSchema = Type.Union(
  [
    Type.Literal('disabled', {
      description: 'No special handling. Every component loads as persisted.',
    }),
    Type.Literal('no_resident', {
      description:
        'Load RAM-friendly components as their on-disk variants where possible:\n\n* Quantization is loaded as if `always_ram = false`. * Payload field indexes are loaded as if `on_disk = true`. * Payload storage is loaded as the mmap variant (lazy populate).',
    }),
    Type.Literal('no_populate', {
      description:
        'Same as [`LowMemoryMode::NoResident`], plus mmap page population is skipped on load (for original vectors, HNSW graph and payload storage).',
    }),
  ],
  {
    ref: 'LowMemoryMode',
    description:
      'Controls how segments are loaded on startup to reduce memory pressure.\n\nConfigured via `storage.low_memory_mode` in the configuration file.\n\nThis setting only affects *loading* — it never modifies the persisted configuration of any segment. The same data directory will behave differently depending on how this mode is set at startup, which makes it safe to toggle for recovery from out-of-memory crash loops.',
  },
)

export type LowMemoryMode = Static<typeof LowMemoryModeSchema>

export const HnswGlobalConfigSchema = Type.Object(
  {
    healing_threshold: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Enable HNSW healing if the ratio of missing points is no more than this value. To disable healing completely, set this value to `0.0`.',
        default: 0.3,
      }),
    ),
  },
  { ref: 'HnswGlobalConfig' },
)

export type HnswGlobalConfig = Static<typeof HnswGlobalConfigSchema>

export const ContainerRuntimeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('docker'), Type.Literal('kubernetes'), Type.Literal('other')],
  {
    ref: 'ContainerRuntime',
    description: 'Container runtime Qdrant is running under (`none` if bare metal).',
  },
)

export type ContainerRuntime = Static<typeof ContainerRuntimeSchema>

export const CpuEndianSchema = Type.Union(
  [Type.Literal('little'), Type.Literal('big'), Type.Literal('other')],
  { ref: 'CpuEndian' },
)

export type CpuEndian = Static<typeof CpuEndianSchema>

export const GpuDeviceTelemetrySchema = Type.Object(
  { name: Type.String() },
  { ref: 'GpuDeviceTelemetry' },
)

export type GpuDeviceTelemetry = Static<typeof GpuDeviceTelemetrySchema>

export const RunningEnvironmentTelemetrySchema = Type.Object(
  {
    distribution: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    distribution_version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_docker: Type.Boolean(),
    container_runtime: ContainerRuntimeSchema,
    cores: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    cpu_cores_used: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Average number of CPU cores used by this process over roughly the last two seconds. `None` on unsupported platforms, before two samples are collected, or on transient failures reading process CPU time.',
        }),
        Type.Null(),
      ]),
    ),
    ram_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Effective total memory for this process in KiB (cgroup limit or host RAM).',
        }),
        Type.Null(),
      ]),
    ),
    disk_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Size in KiB of the filesystem hosting Qdrant's /storage path (if not available, fallback to host disk size)",
        }),
        Type.Null(),
      ]),
    ),
    cpu_flags: Type.String(),
    cpu_endian: Type.Optional(Type.Union([CpuEndianSchema, Type.Union([Type.Any(), Type.Null()])])),
    gpu_devices: Type.Optional(Type.Union([Type.Array(GpuDeviceTelemetrySchema), Type.Null()])),
  },
  { ref: 'RunningEnvironmentTelemetry' },
)

export type RunningEnvironmentTelemetry = Static<typeof RunningEnvironmentTelemetrySchema>

export const AuditTelemetrySchema = Type.Object(
  {
    dir: Type.String(),
    rotation: Type.String(),
    max_log_files: Type.Integer({ minimum: 0 }),
    trust_forwarded_headers: Type.Boolean(),
    log_api: Type.Boolean(),
    output: Type.String(),
    dir_size_bytes: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'AuditTelemetry' },
)

export type AuditTelemetry = Static<typeof AuditTelemetrySchema>

export const AppBuildTelemetrySchema = Type.Object(
  {
    name: Type.String(),
    version: Type.String(),
    features: Type.Optional(
      Type.Union([AppFeaturesTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    runtime_features: Type.Optional(
      Type.Union([FeatureFlagsSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    low_memory_mode: Type.Optional(
      Type.Union([LowMemoryModeSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    hnsw_global_config: Type.Optional(
      Type.Union([HnswGlobalConfigSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    system: Type.Optional(
      Type.Union([RunningEnvironmentTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    jwt_rbac: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hide_jwt_dashboard: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    audit: Type.Optional(Type.Union([AuditTelemetrySchema, Type.Union([Type.Any(), Type.Null()])])),
    startup: Type.String({ format: 'date-time' }),
  },
  { ref: 'AppBuildTelemetry' },
)

export type AppBuildTelemetry = Static<typeof AppBuildTelemetrySchema>

export const CollectionConfigTelemetrySchema = Type.Object(
  {
    params: CollectionParamsSchema,
    hnsw_config: HnswConfigSchema,
    optimizer_config: OptimizersConfigSchema,
    wal_config: WalConfigSchema,
    quantization_config: Type.Optional(
      Type.Union([QuantizationConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        default: null,
      }),
    ),
    strict_mode_config: Type.Optional(
      Type.Union([StrictModeConfigOutputSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid', default: null }), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([PayloadSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Arbitrary JSON metadata for the collection',
      }),
    ),
  },
  { ref: 'CollectionConfigTelemetry' },
)

export type CollectionConfigTelemetry = Static<typeof CollectionConfigTelemetrySchema>

export const ShardStatusSchema = Type.Union(
  [Type.Literal('green'), Type.Literal('yellow'), Type.Literal('grey'), Type.Literal('red')],
  {
    ref: 'ShardStatus',
    description:
      "Current state of the shard (supports same states as the collection)\n\n`Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
  },
)

export type ShardStatus = Static<typeof ShardStatusSchema>

export const SegmentTypeSchema = Type.Union(
  [Type.Literal('plain'), Type.Literal('indexed'), Type.Literal('special')],
  { ref: 'SegmentType', description: 'Type of segment' },
)

export type SegmentType = Static<typeof SegmentTypeSchema>

export const IoBackendSchema = Type.Union([Type.Literal('mmap'), Type.Literal('io_uring')], {
  ref: 'IoBackend',
  description:
    'Universal I/O backend that is used to read files.\n\nDecided when the component is opened based on `storage.performance.io_uring` option, component memory placement and kernel io_uring support.\n\nOptions:\n\n* `Mmap` - Reads are served by the page cache through a memory mapping.\n\n* `IoUring` - Reads are submitted to the kernel with io_uring.',
})

export type IoBackend = Static<typeof IoBackendSchema>

export const VectorDataInfoSchema = Type.Object(
  {
    num_vectors: Type.Integer({ minimum: 0 }),
    num_indexed_vectors: Type.Integer({ minimum: 0 }),
    num_deleted_vectors: Type.Integer({ minimum: 0 }),
    io_backend: Type.Optional(
      Type.Union([IoBackendSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Universal I/O backend that this vector storage reads files with. Absent if vector storage does not support configurable backends or only supports a single backend type.',
      }),
    ),
  },
  { ref: 'VectorDataInfo' },
)

export type VectorDataInfo = Static<typeof VectorDataInfoSchema>

export const SegmentInfoSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid' }),
    segment_type: SegmentTypeSchema,
    num_vectors: Type.Integer({ minimum: 0 }),
    num_points: Type.Integer({ minimum: 0 }),
    num_deferred_points: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    num_deleted_deferred_points: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()]),
    ),
    num_indexed_vectors: Type.Integer({ minimum: 0 }),
    num_deleted_vectors: Type.Integer({ minimum: 0 }),
    vectors_size_bytes: Type.Integer({
      minimum: 0,
      description:
        'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
    }),
    payloads_size_bytes: Type.Integer({
      minimum: 0,
      description: 'An estimation of the effective amount of bytes used for payloads',
    }),
    ram_usage_bytes: Type.Integer({ minimum: 0 }),
    disk_usage_bytes: Type.Integer({ minimum: 0 }),
    is_appendable: Type.Boolean(),
    index_schema: Type.Record(Type.String(), PayloadIndexInfoSchema),
    vector_data: Type.Record(Type.String(), VectorDataInfoSchema),
    payload_storage_io_backend: Type.Optional(
      Type.Union([IoBackendSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Universal I/O backend that payload storage reads files with. Absent if payload storage does not support configurable backends or only supports a single backend type.',
      }),
    ),
    deferred_internal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Internal ID from which points are deferred (hidden from reads). Only set for appendable segments.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SegmentInfo', description: 'Aggregated information about segment' },
)

export type SegmentInfo = Static<typeof SegmentInfoSchema>

export const VectorStorageTypeSchema = Type.Union(
  [
    Type.Literal('Memory', {
      description:
        'Storage in memory (RAM)\n\nWill be very fast at the cost of consuming a lot of memory.',
    }),
    Type.Literal('Mmap', {
      description:
        'Storage in mmap file, not appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
    }),
    Type.Literal('ChunkedMmap', {
      description:
        'Storage in chunked mmap files, appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
    }),
    Type.Literal('InRamChunkedMmap', {
      description:
        'Same as `ChunkedMmap`, but vectors are forced to be locked in RAM In this way we avoid cold requests to disk, but risk to run out of memory',
    }),
    Type.Literal('InRamMmap', {
      description: 'Storage in a single mmap file, not appendable Pre-fetched into RAM on load',
    }),
    Type.Literal('GraphInline', {
      description:
        'Vectors are inlined in the HNSW links file, not in a dedicated storage. Not appendable.',
    }),
  ],
  { ref: 'VectorStorageType', description: 'Storage types for vectors' },
)

export type VectorStorageType = Static<typeof VectorStorageTypeSchema>

export const IndexesSchema = Type.Union(
  [
    Type.Object(
      { type: Type.Literal('plain'), options: Type.Object({}) },
      {
        description:
          'Do not use any index, scan whole vector collection during search. Guarantee 100% precision, but may be time consuming on large collections.',
      },
    ),
    Type.Object(
      { type: Type.Literal('hnsw'), options: HnswConfigSchema },
      {
        description:
          'Use filterable HNSW index for approximate search. Is very fast even on a very huge collections, but require additional space to store index and additional time to build it.',
      },
    ),
  ],
  { ref: 'Indexes', description: 'Vector index configuration' },
)

export type Indexes = Static<typeof IndexesSchema>

export const VectorStorageDatatypeSchema = Type.Union(
  [
    Type.Literal('float32'),
    Type.Literal('float16'),
    Type.Literal('uint8'),
    Type.Literal('turbo4'),
    Type.Literal('turbo8'),
    Type.Literal('turbo16'),
  ],
  { ref: 'VectorStorageDatatype', description: 'Storage types for vectors' },
)

export type VectorStorageDatatype = Static<typeof VectorStorageDatatypeSchema>

export const VectorDataConfigSchema = Type.Object(
  {
    size: Type.Integer({ minimum: 0, description: 'Size/dimensionality of the vectors used' }),
    distance: DistanceSchema,
    storage_type: VectorStorageTypeSchema,
    index: IndexesSchema,
    quantization_config: Type.Optional(
      Type.Union([QuantizationConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Vector specific quantization config that overrides collection config',
      }),
    ),
    multivector_config: Type.Optional(
      Type.Union([MultiVectorConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Vector specific configuration to enable multiple vectors per point',
      }),
    ),
    datatype: Type.Optional(
      Type.Union([VectorStorageDatatypeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Vector specific configuration to set specific storage element type',
      }),
    ),
  },
  { ref: 'VectorDataConfig', description: 'Config of single vector data storage' },
)

export type VectorDataConfig = Static<typeof VectorDataConfigSchema>

export const SparseIndexTypeSchema = Type.Union(
  [
    Type.Literal('MutableRam', { description: 'Mutable RAM sparse index' }),
    Type.Literal('ImmutableRam', { description: 'Immutable RAM sparse index' }),
    Type.Literal('Mmap', { description: 'Mmap sparse index' }),
  ],
  { ref: 'SparseIndexType', description: 'Sparse index types' },
)

export type SparseIndexType = Static<typeof SparseIndexTypeSchema>

export const SparseIndexConfigSchema = Type.Object(
  {
    full_scan_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
        }),
        Type.Null(),
      ]),
    ),
    index_type: SparseIndexTypeSchema,
    datatype: Type.Optional(
      Type.Union([VectorStorageDatatypeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Datatype used to store weights in the index.',
      }),
    ),
    memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Requested memory placement of the index.\n\nThe structural decision is carried by `index_type`; this field additionally distinguishes `cold` from `cached` for the mmap index variant.',
      }),
    ),
  },
  { ref: 'SparseIndexConfig', description: 'Configuration for sparse inverted index.' },
)

export type SparseIndexConfig = Static<typeof SparseIndexConfigSchema>

export const SparseVectorStorageTypeSchema = Type.Union(
  [Type.Literal('mmap', { description: 'Storage in memory maps (gridstore storage)' })],
  { ref: 'SparseVectorStorageType' },
)

export type SparseVectorStorageType = Static<typeof SparseVectorStorageTypeSchema>

export const SparseVectorDataConfigSchema = Type.Object(
  {
    index: SparseIndexConfigSchema,
    storage_type: Type.Optional(SparseVectorStorageTypeSchema),
    modifier: Type.Optional(
      Type.Union([ModifierSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Configures addition value modifications for sparse vectors. Default: none',
      }),
    ),
  },
  { ref: 'SparseVectorDataConfig', description: 'Config of single sparse vector data storage' },
)

export type SparseVectorDataConfig = Static<typeof SparseVectorDataConfigSchema>

export const PayloadStorageTypeSchema = Type.Union(
  [Type.Object({ type: Type.Literal('mmap') }), Type.Object({ type: Type.Literal('in_ram_mmap') })],
  { ref: 'PayloadStorageType', description: 'Type of payload storage' },
)

export type PayloadStorageType = Static<typeof PayloadStorageTypeSchema>

export const SegmentConfigSchema = Type.Object(
  {
    vector_data: Type.Optional(Type.Record(Type.String(), VectorDataConfigSchema, { default: {} })),
    sparse_vector_data: Type.Optional(Type.Record(Type.String(), SparseVectorDataConfigSchema)),
    payload_storage_type: PayloadStorageTypeSchema,
    id_tracker_memory: Type.Optional(
      Type.Union([MemorySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Memory placement of the id tracker in non-appendable segments. Unset means the deployment default: `cold` in serverless-compatible mode, `pinned` otherwise.',
      }),
    ),
  },
  { ref: 'SegmentConfig' },
)

export type SegmentConfig = Static<typeof SegmentConfigSchema>

export const OperationDurationStatisticsSchema = Type.Object(
  {
    count: Type.Integer({ minimum: 0 }),
    fail_count: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    avg_duration_micros: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The average time taken by 128 latest operations, calculated as a weighted mean.',
        }),
        Type.Null(),
      ]),
    ),
    min_duration_micros: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The minimum duration of the operations across all the measurements.',
        }),
        Type.Null(),
      ]),
    ),
    max_duration_micros: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The maximum duration of the operations across all the measurements.',
        }),
        Type.Null(),
      ]),
    ),
    total_duration_micros: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The total duration of all operations in microseconds.',
        }),
        Type.Null(),
      ]),
    ),
    last_responded: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'OperationDurationStatistics' },
)

export type OperationDurationStatistics = Static<typeof OperationDurationStatisticsSchema>

export const VectorIndexSearchesTelemetrySchema = Type.Object(
  {
    index_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unfiltered_plain: OperationDurationStatisticsSchema,
    unfiltered_hnsw: OperationDurationStatisticsSchema,
    unfiltered_sparse: OperationDurationStatisticsSchema,
    filtered_plain: OperationDurationStatisticsSchema,
    filtered_small_cardinality: OperationDurationStatisticsSchema,
    filtered_large_cardinality: OperationDurationStatisticsSchema,
    filtered_acorn: Type.Optional(OperationDurationStatisticsSchema),
    filtered_exact: OperationDurationStatisticsSchema,
    filtered_sparse: OperationDurationStatisticsSchema,
    unfiltered_exact: OperationDurationStatisticsSchema,
  },
  { ref: 'VectorIndexSearchesTelemetry' },
)

export type VectorIndexSearchesTelemetry = Static<typeof VectorIndexSearchesTelemetrySchema>

export const PayloadIndexTelemetrySchema = Type.Object(
  {
    field_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    index_type: Type.String(),
    points_values_count: Type.Integer({
      minimum: 0,
      description: 'The amount of values indexed for all points.',
    }),
    points_count: Type.Integer({
      minimum: 0,
      description: 'The amount of points that have at least one value indexed.',
    }),
    histogram_bucket_size: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'PayloadIndexTelemetry' },
)

export type PayloadIndexTelemetry = Static<typeof PayloadIndexTelemetrySchema>

export const SegmentTelemetrySchema = Type.Object(
  {
    info: SegmentInfoSchema,
    config: SegmentConfigSchema,
    vector_index_searches: Type.Array(VectorIndexSearchesTelemetrySchema),
    payload_field_indices: Type.Array(PayloadIndexTelemetrySchema),
  },
  { ref: 'SegmentTelemetry' },
)

export type SegmentTelemetry = Static<typeof SegmentTelemetrySchema>

export const TrackerStatusSchema = Type.Union(
  [
    Type.Union([Type.Literal('optimizing'), Type.Literal('done')]),
    Type.Object({ cancelled: Type.String() }, { additionalProperties: false }),
    Type.Object({ error: Type.String() }, { additionalProperties: false }),
  ],
  {
    ref: 'TrackerStatus',
    description: 'Represents the current state of the optimizer being tracked',
  },
)

export type TrackerStatus = Static<typeof TrackerStatusSchema>

export const TrackerTelemetrySchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the optimizer' }),
    uuid: Type.String({
      format: 'uuid',
      description: 'UUID of the upcoming segment being created by the optimizer',
    }),
    segment_ids: Type.Array(Type.Integer({ minimum: 0 }), {
      description:
        'Internal segment IDs being optimized. These are local and in-memory, meaning that they can refer to different segments after a service restart.',
    }),
    segment_uuids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'Segment UUIDs being optimized. Refers to same segments as in `segment_ids`, but trackable across restarts, and reflect their directory name.',
    }),
    status: TrackerStatusSchema,
    start_at: Type.String({ format: 'date-time', description: 'Start time of the optimizer' }),
    end_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'End time of the optimizer' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TrackerTelemetry', description: 'Tracker object used in telemetry' },
)

export type TrackerTelemetry = Static<typeof TrackerTelemetrySchema>

export const OptimizerTelemetrySchema = Type.Object(
  {
    status: OptimizersStatusSchema,
    optimizations: OperationDurationStatisticsSchema,
    log: Type.Optional(Type.Union([Type.Array(TrackerTelemetrySchema), Type.Null()])),
  },
  { ref: 'OptimizerTelemetry' },
)

export type OptimizerTelemetry = Static<typeof OptimizerTelemetrySchema>

export const ShardUpdateQueueInfoSchema = Type.Object(
  {
    length: Type.Integer({ minimum: 0, description: 'Number of elements in the queue' }),
    op_num: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'last operation number processed' }),
        Type.Null(),
      ]),
    ),
    deferred_points: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ShardUpdateQueueInfo' },
)

export type ShardUpdateQueueInfo = Static<typeof ShardUpdateQueueInfoSchema>

export const LocalShardTelemetrySchema = Type.Object(
  {
    variant_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([ShardStatusSchema, Type.Union([Type.Any(), Type.Null()])])),
    total_optimized_points: Type.Integer({
      minimum: 0,
      description: 'Total number of optimized points since the last start.',
    }),
    vectors_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
        }),
        Type.Null(),
      ]),
    ),
    payloads_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'An estimation of the effective amount of bytes used for payloads Do NOT rely on this number unless you know what you are doing',
        }),
        Type.Null(),
      ]),
    ),
    num_points: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Sum of segment points This is an approximate number Do NOT rely on this number unless you know what you are doing',
        }),
        Type.Null(),
      ]),
    ),
    num_vectors: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Sum of number of vectors in all segments This is an approximate number Do NOT rely on this number unless you know what you are doing',
        }),
        Type.Null(),
      ]),
    ),
    num_vectors_by_name: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
          description:
            'Sum of number of vectors across all segments, grouped by their name. This is an approximate number. Do NOT rely on this number unless you know what you are doing',
        }),
        Type.Null(),
      ]),
    ),
    segments: Type.Optional(Type.Union([Type.Array(SegmentTelemetrySchema), Type.Null()])),
    optimizations: Type.Optional(
      Type.Union([OptimizerTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    async_scorer: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    indexed_only_excluded_vectors: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Integer({ minimum: 0 })), Type.Null()]),
    ),
    update_queue: Type.Optional(
      Type.Union([ShardUpdateQueueInfoSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Update queue status',
      }),
    ),
  },
  { ref: 'LocalShardTelemetry' },
)

export type LocalShardTelemetry = Static<typeof LocalShardTelemetrySchema>

export const RemoteShardTelemetrySchema = Type.Object(
  {
    shard_id: Type.Integer({ minimum: 0 }),
    peer_id: Type.Integer({ minimum: 0 }),
    searches: Type.Optional(
      Type.Union([OperationDurationStatisticsSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    updates: Type.Optional(
      Type.Union([OperationDurationStatisticsSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'RemoteShardTelemetry' },
)

export type RemoteShardTelemetry = Static<typeof RemoteShardTelemetrySchema>

export const PartialSnapshotTelemetrySchema = Type.Object(
  {
    ongoing_create_snapshot_requests: Type.Integer({ minimum: 0 }),
    is_recovering: Type.Boolean(),
    recovery_timestamp: Type.Integer({ minimum: 0 }),
  },
  { ref: 'PartialSnapshotTelemetry' },
)

export type PartialSnapshotTelemetry = Static<typeof PartialSnapshotTelemetrySchema>

export const ReplicaSetTelemetrySchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0 }),
    key: Type.Optional(Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])])),
    local: Type.Optional(
      Type.Union([LocalShardTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    remote: Type.Array(RemoteShardTelemetrySchema),
    replicate_states: Type.Record(Type.String(), ReplicaStateSchema),
    partial_snapshot: Type.Optional(
      Type.Union([PartialSnapshotTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'ReplicaSetTelemetry' },
)

export type ReplicaSetTelemetry = Static<typeof ReplicaSetTelemetrySchema>

export const ReshardingStageSchema = Type.Union(
  [
    Type.Literal('migrating_points'),
    Type.Literal('read_hash_ring_committed'),
    Type.Literal('write_hash_ring_committed'),
  ],
  { ref: 'ReshardingStage', description: 'Resharding stages' },
)

export type ReshardingStage = Static<typeof ReshardingStageSchema>

export const ReshardingTelemetrySchema = Type.Object(
  {
    stage: ReshardingStageSchema,
    direction: ReshardingDirectionSchema,
    shard_id: Type.Integer({ minimum: 0 }),
    peer_id: Type.Integer({ minimum: 0 }),
    shard_key: Type.Optional(Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])])),
    uuid: Type.String({ format: 'uuid' }),
  },
  { ref: 'ReshardingTelemetry' },
)

export type ReshardingTelemetry = Static<typeof ReshardingTelemetrySchema>

export const ShardCleanStatusProgressTelemetrySchema = Type.Object(
  { deleted_points: Type.Integer({ minimum: 0 }) },
  { ref: 'ShardCleanStatusProgressTelemetry' },
)

export type ShardCleanStatusProgressTelemetry = Static<
  typeof ShardCleanStatusProgressTelemetrySchema
>

export const ShardCleanStatusFailedTelemetrySchema = Type.Object(
  { reason: Type.String() },
  { ref: 'ShardCleanStatusFailedTelemetry' },
)

export type ShardCleanStatusFailedTelemetry = Static<typeof ShardCleanStatusFailedTelemetrySchema>

export const ShardCleanStatusTelemetrySchema = Type.Union(
  [
    Type.Union([Type.Literal('started'), Type.Literal('done'), Type.Literal('cancelled')]),
    Type.Object(
      { progress: ShardCleanStatusProgressTelemetrySchema },
      { additionalProperties: false },
    ),
    Type.Object({ failed: ShardCleanStatusFailedTelemetrySchema }, { additionalProperties: false }),
  ],
  { ref: 'ShardCleanStatusTelemetry' },
)

export type ShardCleanStatusTelemetry = Static<typeof ShardCleanStatusTelemetrySchema>

export const CollectionTelemetrySchema = Type.Object(
  {
    id: Type.String(),
    init_time_ms: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    config: Type.Optional(
      Type.Union([CollectionConfigTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    shards: Type.Optional(Type.Union([Type.Array(ReplicaSetTelemetrySchema), Type.Null()])),
    transfers: Type.Optional(Type.Union([Type.Array(ShardTransferInfoSchema), Type.Null()])),
    resharding: Type.Optional(Type.Union([Type.Array(ReshardingTelemetrySchema), Type.Null()])),
    shard_clean_tasks: Type.Optional(
      Type.Union([Type.Record(Type.String(), ShardCleanStatusTelemetrySchema), Type.Null()]),
    ),
  },
  { ref: 'CollectionTelemetry' },
)

export type CollectionTelemetry = Static<typeof CollectionTelemetrySchema>

export const CollectionsAggregatedTelemetrySchema = Type.Object(
  {
    vectors: Type.Integer({ minimum: 0 }),
    optimizers_status: OptimizersStatusSchema,
    params: CollectionParamsSchema,
  },
  { ref: 'CollectionsAggregatedTelemetry' },
)

export type CollectionsAggregatedTelemetry = Static<typeof CollectionsAggregatedTelemetrySchema>

export const CollectionTelemetryEnumSchema = Type.Union(
  [CollectionTelemetrySchema, CollectionsAggregatedTelemetrySchema],
  { ref: 'CollectionTelemetryEnum' },
)

export type CollectionTelemetryEnum = Static<typeof CollectionTelemetryEnumSchema>

export const CollectionSnapshotTelemetrySchema = Type.Object(
  {
    id: Type.String(),
    running_snapshots: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    running_snapshot_recovery: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()]),
    ),
    total_snapshot_creations: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()]),
    ),
  },
  { ref: 'CollectionSnapshotTelemetry' },
)

export type CollectionSnapshotTelemetry = Static<typeof CollectionSnapshotTelemetrySchema>

export const CollectionsTelemetrySchema = Type.Object(
  {
    number_of_collections: Type.Integer({ minimum: 0 }),
    max_collections: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    collections: Type.Optional(
      Type.Union([Type.Array(CollectionTelemetryEnumSchema), Type.Null()]),
    ),
    snapshots: Type.Optional(
      Type.Union([Type.Array(CollectionSnapshotTelemetrySchema), Type.Null()]),
    ),
  },
  { ref: 'CollectionsTelemetry' },
)

export type CollectionsTelemetry = Static<typeof CollectionsTelemetrySchema>

export const ClusterStatusTelemetrySchema = Type.Object(
  {
    number_of_peers: Type.Integer({ minimum: 0 }),
    term: Type.Integer({ minimum: 0 }),
    commit: Type.Integer({ minimum: 0 }),
    pending_operations: Type.Integer({ minimum: 0 }),
    role: Type.Optional(Type.Union([StateRoleSchema, Type.Union([Type.Any(), Type.Null()])])),
    is_voter: Type.Boolean(),
    peer_id: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    consensus_thread_status: ConsensusThreadStatusSchema,
  },
  { ref: 'ClusterStatusTelemetry' },
)

export type ClusterStatusTelemetry = Static<typeof ClusterStatusTelemetrySchema>

export const P2pConfigTelemetrySchema = Type.Object(
  { connection_pool_size: Type.Integer({ minimum: 0 }) },
  { ref: 'P2pConfigTelemetry' },
)

export type P2pConfigTelemetry = Static<typeof P2pConfigTelemetrySchema>

export const ConsensusConfigTelemetrySchema = Type.Object(
  {
    max_message_queue_size: Type.Integer({ minimum: 0 }),
    tick_period_ms: Type.Integer({ minimum: 0 }),
    bootstrap_timeout_sec: Type.Integer({ minimum: 0 }),
  },
  { ref: 'ConsensusConfigTelemetry' },
)

export type ConsensusConfigTelemetry = Static<typeof ConsensusConfigTelemetrySchema>

export const ClusterConfigTelemetrySchema = Type.Object(
  {
    grpc_timeout_ms: Type.Integer({ minimum: 0 }),
    p2p: P2pConfigTelemetrySchema,
    consensus: ConsensusConfigTelemetrySchema,
  },
  { ref: 'ClusterConfigTelemetry' },
)

export type ClusterConfigTelemetry = Static<typeof ClusterConfigTelemetrySchema>

export const PeerMetadataSchema = Type.Object(
  { version: Type.String({ description: 'Peer Qdrant version' }) },
  { ref: 'PeerMetadata', description: 'Metadata describing extra properties for each peer' },
)

export type PeerMetadata = Static<typeof PeerMetadataSchema>

export const ClusterTelemetrySchema = Type.Object(
  {
    enabled: Type.Boolean(),
    status: Type.Optional(
      Type.Union([ClusterStatusTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    config: Type.Optional(
      Type.Union([ClusterConfigTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    peers: Type.Optional(Type.Union([Type.Record(Type.String(), PeerInfoSchema), Type.Null()])),
    peer_metadata: Type.Optional(
      Type.Union([Type.Record(Type.String(), PeerMetadataSchema), Type.Null()]),
    ),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    resharding_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'ClusterTelemetry' },
)

export type ClusterTelemetry = Static<typeof ClusterTelemetrySchema>

export const WebApiTelemetrySchema = Type.Object(
  {
    responses: Type.Record(
      Type.String(),
      Type.Record(Type.String(), OperationDurationStatisticsSchema),
    ),
    per_collection_responses: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.Record(Type.String(), OperationDurationStatisticsSchema)),
      ),
    ),
  },
  { ref: 'WebApiTelemetry' },
)

export type WebApiTelemetry = Static<typeof WebApiTelemetrySchema>

export const GrpcTelemetrySchema = Type.Object(
  {
    responses: Type.Record(
      Type.String(),
      Type.Record(Type.String(), OperationDurationStatisticsSchema),
    ),
    per_collection_responses: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.Record(Type.String(), OperationDurationStatisticsSchema)),
      ),
    ),
  },
  { ref: 'GrpcTelemetry' },
)

export type GrpcTelemetry = Static<typeof GrpcTelemetrySchema>

export const RequestsTelemetrySchema = Type.Object(
  { rest: WebApiTelemetrySchema, grpc: GrpcTelemetrySchema },
  { ref: 'RequestsTelemetry' },
)

export type RequestsTelemetry = Static<typeof RequestsTelemetrySchema>

export const MemoryTelemetrySchema = Type.Object(
  {
    active_bytes: Type.Integer({
      minimum: 0,
      description: 'Total number of bytes in active pages allocated by the application',
    }),
    allocated_bytes: Type.Integer({
      minimum: 0,
      description: 'Total number of bytes allocated by the application',
    }),
    metadata_bytes: Type.Integer({
      minimum: 0,
      description: 'Total number of bytes dedicated to metadata',
    }),
    resident_bytes: Type.Integer({
      minimum: 0,
      description: 'Maximum number of bytes in physically resident data pages mapped',
    }),
    retained_bytes: Type.Integer({
      minimum: 0,
      description: 'Total number of bytes in virtual memory mappings',
    }),
  },
  { ref: 'MemoryTelemetry' },
)

export type MemoryTelemetry = Static<typeof MemoryTelemetrySchema>

export const HardwareUsageSchema = Type.Object(
  {
    cpu: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    payload_io_read: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    payload_io_write: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    payload_index_io_read: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    payload_index_io_write: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    vector_io_read: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    vector_io_write: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    remote_io_cached_read: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    remote_io_non_cached_read: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0 }), Type.Null()]),
    ),
    updated_bytes: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    updated_indexed_bytes: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  {
    ref: 'HardwareUsage',
    description: 'Usage of the hardware resources, spent to process the request',
  },
)

export type HardwareUsage = Static<typeof HardwareUsageSchema>

export const HardwareTelemetrySchema = Type.Object(
  { collection_data: Type.Record(Type.String(), HardwareUsageSchema) },
  { ref: 'HardwareTelemetry' },
)

export type HardwareTelemetry = Static<typeof HardwareTelemetrySchema>

export const SearchThreadPoolTelemetrySchema = Type.Object(
  {
    mode: Type.String({ description: 'Currently active mode (`high_cpu` or `high_io`).' }),
    high_cpu_threads: Type.Integer({
      minimum: 0,
      description: 'Blocking-thread count of the high-CPU runtime.',
    }),
    high_io_threads: Type.Integer({
      minimum: 0,
      description: 'Blocking-thread count of the high-IO runtime.',
    }),
  },
  {
    ref: 'SearchThreadPoolTelemetry',
    description:
      'Live snapshot of the adaptive search routing.\n\n`mode` is the runtime currently selected by [`SearchMode`]; `high_cpu_threads` and `high_io_threads` are the blocking-thread budgets of the two underlying runtimes that the adaptive handle routes between.',
  },
)

export type SearchThreadPoolTelemetry = Static<typeof SearchThreadPoolTelemetrySchema>

export const QuotaConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the limits below are enforced.', default: false }),
    ),
    max_resident_memory_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
        }),
        Type.Null(),
      ]),
    ),
    max_disk_usage_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
        }),
        Type.Null(),
      ]),
    ),
    release_margin_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'QuotaConfig',
    description:
      'Cluster-wide limits on node resources.\n\nAn unset limit means the corresponding resource is not capped. Limits are only enforced while `enabled` is true.',
  },
)

export type QuotaConfig = Static<typeof QuotaConfigSchema>

export const QuotaExceededSchema = Type.Object(
  {
    resident_memory: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    disk_usage: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  {
    ref: 'QuotaExceeded',
    description:
      'Which of the enforced limits a node is currently refusing work over.\n\nReported per resource because they are freed by different actions: disk by deleting or optimizing, memory by unloading. A single flag would not say which one to go and fix.\n\n`true` outlasts the reading that caused it: a resource that reaches its limit stays flagged until it has fallen a margin below, so that one resting near the limit does not flip the node in and out of service. Expect to see it set while the reported utilization is already back under the configured limit.\n\nA field is `null` when the node is not enforcing that resource — the quota is disabled, no limit is set for it, or it cannot be measured here. That is deliberately distinct from `false`: a resource that can never trip must not be reported as one that is within its limits, or it invites an alert that can never fire.',
  },
)

export type QuotaExceeded = Static<typeof QuotaExceededSchema>

export const QuotaTelemetrySchema = Type.Object(
  { config: QuotaConfigSchema, exceeded: QuotaExceededSchema },
  {
    ref: 'QuotaTelemetry',
    description:
      'What a node reports about the quota it is enforcing.\n\nCarries the verdict rather than the raw utilization, because the point of reporting it is to know whether this node is currently refusing writes — which depends on the limits as well as the readings.',
  },
)

export type QuotaTelemetry = Static<typeof QuotaTelemetrySchema>

export const TelemetryDataSchema = Type.Object(
  {
    id: Type.String(),
    app: Type.Optional(
      Type.Union([AppBuildTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    collections: CollectionsTelemetrySchema,
    cluster: Type.Optional(
      Type.Union([ClusterTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    requests: Type.Optional(
      Type.Union([RequestsTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    memory: Type.Optional(
      Type.Union([MemoryTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    hardware: Type.Optional(
      Type.Union([HardwareTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    search_pool: Type.Optional(
      Type.Union([SearchThreadPoolTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    quota: Type.Optional(
      Type.Union([QuotaTelemetrySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Resource quota this node is enforcing, and whether it is currently over it. The config is whatever this node last persisted, so a peer that missed a consensus update reports what it is actually applying rather than what the cluster agreed on. Absent for a token without global access, which `GET /quotas` requires as well.',
      }),
    ),
  },
  { ref: 'TelemetryData' },
)

export type TelemetryData = Static<typeof TelemetryDataSchema>

export const MoveShardSchema = Type.Object(
  {
    shard_id: Type.Integer({ minimum: 0 }),
    to_peer_id: Type.Integer({ minimum: 0 }),
    from_peer_id: Type.Integer({ minimum: 0 }),
    method: Type.Optional(
      Type.Union([ShardTransferMethodSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Method for transferring the shard from one node to another',
      }),
    ),
  },
  { ref: 'MoveShard' },
)

export type MoveShard = Static<typeof MoveShardSchema>

export const MoveShardOperationSchema = Type.Object(
  { move_shard: MoveShardSchema },
  { ref: 'MoveShardOperation' },
)

export type MoveShardOperation = Static<typeof MoveShardOperationSchema>

export const ReplicateShardSchema = Type.Object(
  {
    shard_id: Type.Integer({ minimum: 0 }),
    to_peer_id: Type.Integer({ minimum: 0 }),
    from_peer_id: Type.Integer({ minimum: 0 }),
    method: Type.Optional(
      Type.Union([ShardTransferMethodSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Method for transferring the shard from one node to another',
      }),
    ),
  },
  { ref: 'ReplicateShard' },
)

export type ReplicateShard = Static<typeof ReplicateShardSchema>

export const ReplicateShardOperationSchema = Type.Object(
  { replicate_shard: ReplicateShardSchema },
  { ref: 'ReplicateShardOperation' },
)

export type ReplicateShardOperation = Static<typeof ReplicateShardOperationSchema>

export const AbortShardTransferSchema = Type.Object(
  {
    shard_id: Type.Integer({ minimum: 0 }),
    to_peer_id: Type.Integer({ minimum: 0 }),
    from_peer_id: Type.Integer({ minimum: 0 }),
  },
  { ref: 'AbortShardTransfer' },
)

export type AbortShardTransfer = Static<typeof AbortShardTransferSchema>

export const AbortTransferOperationSchema = Type.Object(
  { abort_transfer: AbortShardTransferSchema },
  { ref: 'AbortTransferOperation' },
)

export type AbortTransferOperation = Static<typeof AbortTransferOperationSchema>

export const ReplicaSchema = Type.Object(
  { shard_id: Type.Integer({ minimum: 0 }), peer_id: Type.Integer({ minimum: 0 }) },
  { ref: 'Replica' },
)

export type Replica = Static<typeof ReplicaSchema>

export const DropReplicaOperationSchema = Type.Object(
  { drop_replica: ReplicaSchema },
  { ref: 'DropReplicaOperation' },
)

export type DropReplicaOperation = Static<typeof DropReplicaOperationSchema>

export const CreateShardingKeySchema = Type.Object(
  {
    shard_key: ShardKeySchema,
    shards_number: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'How many shards to create for this key If not specified, will use the default value from config',
        }),
        Type.Null(),
      ]),
    ),
    replication_factor: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'How many replicas to create for each shard If not specified, will use the default value from config',
        }),
        Type.Null(),
      ]),
    ),
    placement: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 0 }), {
          description:
            'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
        }),
        Type.Null(),
      ]),
    ),
    initial_state: Type.Optional(
      Type.Union([ReplicaStateSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
      }),
    ),
  },
  { ref: 'CreateShardingKey' },
)

export type CreateShardingKey = Static<typeof CreateShardingKeySchema>

export const CreateShardingKeyOperationSchema = Type.Object(
  { create_sharding_key: CreateShardingKeySchema },
  { ref: 'CreateShardingKeyOperation' },
)

export type CreateShardingKeyOperation = Static<typeof CreateShardingKeyOperationSchema>

export const DropShardingKeySchema = Type.Object(
  { shard_key: ShardKeySchema },
  { ref: 'DropShardingKey' },
)

export type DropShardingKey = Static<typeof DropShardingKeySchema>

export const DropShardingKeyOperationSchema = Type.Object(
  { drop_sharding_key: DropShardingKeySchema },
  { ref: 'DropShardingKeyOperation' },
)

export type DropShardingKeyOperation = Static<typeof DropShardingKeyOperationSchema>

export const RestartTransferSchema = Type.Object(
  {
    shard_id: Type.Integer({ minimum: 0 }),
    from_peer_id: Type.Integer({ minimum: 0 }),
    to_peer_id: Type.Integer({ minimum: 0 }),
    method: ShardTransferMethodSchema,
  },
  { ref: 'RestartTransfer' },
)

export type RestartTransfer = Static<typeof RestartTransferSchema>

export const RestartTransferOperationSchema = Type.Object(
  { restart_transfer: RestartTransferSchema },
  { ref: 'RestartTransferOperation' },
)

export type RestartTransferOperation = Static<typeof RestartTransferOperationSchema>

export const StartReshardingSchema = Type.Object(
  {
    direction: ReshardingDirectionSchema,
    peer_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Peer to create the new shard on, or to migrate points away from when scaling down. If not specified, the least loaded peer is picked when scaling up, a peer holding the removed shard when scaling down.',
        }),
        Type.Null(),
      ]),
    ),
    shard_key: Type.Optional(
      Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Custom shard key to reshard, must already exist. If not specified, shards without a shard key are resharded.',
      }),
    ),
  },
  { ref: 'StartResharding' },
)

export type StartResharding = Static<typeof StartReshardingSchema>

export const StartReshardingOperationSchema = Type.Object(
  { start_resharding: StartReshardingSchema },
  { ref: 'StartReshardingOperation' },
)

export type StartReshardingOperation = Static<typeof StartReshardingOperationSchema>

export const AbortReshardingSchema = Type.Object({}, { ref: 'AbortResharding' })

export type AbortResharding = Static<typeof AbortReshardingSchema>

export const AbortReshardingOperationSchema = Type.Object(
  { abort_resharding: AbortReshardingSchema },
  { ref: 'AbortReshardingOperation' },
)

export type AbortReshardingOperation = Static<typeof AbortReshardingOperationSchema>

export const ReplicatePointsSchema = Type.Object(
  {
    filter: Type.Optional(Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])])),
    from_shard_key: ShardKeySchema,
    to_shard_key: ShardKeySchema,
  },
  { ref: 'ReplicatePoints' },
)

export type ReplicatePoints = Static<typeof ReplicatePointsSchema>

export const ReplicatePointsOperationSchema = Type.Object(
  { replicate_points: ReplicatePointsSchema },
  { ref: 'ReplicatePointsOperation' },
)

export type ReplicatePointsOperation = Static<typeof ReplicatePointsOperationSchema>

export const ClusterOperationsSchema = Type.Union(
  [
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
  ],
  { ref: 'ClusterOperations' },
)

export type ClusterOperations = Static<typeof ClusterOperationsSchema>

export const SnapshotPrioritySchema = Type.Union(
  [Type.Literal('no_sync'), Type.Literal('snapshot'), Type.Literal('replica')],
  {
    ref: 'SnapshotPriority',
    description:
      'Defines source of truth for snapshot recovery:\n\n`NoSync` means - restore snapshot without *any* additional synchronization. `Snapshot` means - prefer snapshot data over the current state. `Replica` means - prefer existing data over the snapshot.',
  },
)

export type SnapshotPriority = Static<typeof SnapshotPrioritySchema>

export const SnapshotRecoverSchema = Type.Object(
  {
    location: Type.String({
      format: 'uri',
      description:
        'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
    }),
    priority: Type.Optional(
      Type.Union([SnapshotPrioritySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
        default: null,
      }),
    ),
    checksum: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    api_key: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional API key used when fetching the snapshot from a remote URL.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SnapshotRecover' },
)

export type SnapshotRecover = Static<typeof SnapshotRecoverSchema>

export const AliasDescriptionSchema = Type.Object(
  { alias_name: Type.String(), collection_name: Type.String() },
  {
    ref: 'AliasDescription',
    examples: [{ alias_name: 'blogs-title', collection_name: 'arivx-title' }],
  },
)

export type AliasDescription = Static<typeof AliasDescriptionSchema>

export const CollectionsAliasesResponseSchema = Type.Object(
  { aliases: Type.Array(AliasDescriptionSchema) },
  { ref: 'CollectionsAliasesResponse' },
)

export type CollectionsAliasesResponse = Static<typeof CollectionsAliasesResponseSchema>

export const WriteOrderingSchema = Type.Union(
  [Type.Literal('weak'), Type.Literal('medium'), Type.Literal('strong')],
  {
    ref: 'WriteOrdering',
    description:
      'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
  },
)

export type WriteOrdering = Static<typeof WriteOrderingSchema>

export const ReadConsistencyTypeSchema = Type.Union(
  [Type.Literal('majority'), Type.Literal('quorum'), Type.Literal('all')],
  {
    ref: 'ReadConsistencyType',
    description:
      '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
  },
)

export type ReadConsistencyType = Static<typeof ReadConsistencyTypeSchema>

export const ReadConsistencySchema = Type.Union(
  [Type.Integer({ minimum: 1 }), ReadConsistencyTypeSchema],
  {
    ref: 'ReadConsistency',
    description:
      'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
  },
)

export type ReadConsistency = Static<typeof ReadConsistencySchema>

export const PointVectorsSchema = Type.Object(
  { id: ExtendedPointIdSchema, vector: VectorStructSchema },
  { ref: 'PointVectors' },
)

export type PointVectors = Static<typeof PointVectorsSchema>

export const UpdateVectorsSchema = Type.Object(
  {
    points: Type.Array(PointVectorsSchema, {
      minItems: 1,
      description: 'Points with named vectors',
    }),
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    update_filter: Type.Optional(Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])])),
  },
  { ref: 'UpdateVectors' },
)

export type UpdateVectors = Static<typeof UpdateVectorsSchema>

export const DeleteVectorsSchema = Type.Object(
  {
    points: Type.Optional(
      Type.Union([
        Type.Array(ExtendedPointIdSchema, {
          description: 'Deletes values from each point in this list',
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Deletes values from points that satisfy this filter condition',
      }),
    ),
    vector: Type.Array(Type.String(), {
      minItems: 1,
      uniqueItems: true,
      description: 'Vector names',
    }),
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'DeleteVectors' },
)

export type DeleteVectors = Static<typeof DeleteVectorsSchema>

export const GroupIdSchema = Type.Union(
  [Type.String(), Type.Integer({ minimum: 0 }), Type.Integer()],
  {
    ref: 'GroupId',
    description: 'Value of the group_by key, shared across all the hits in the group',
  },
)

export type GroupId = Static<typeof GroupIdSchema>

export const PointGroupSchema = Type.Object(
  {
    hits: Type.Array(ScoredPointSchema, {
      description: 'Scored points that have the same value of the group_by key',
    }),
    id: GroupIdSchema,
    lookup: Type.Optional(
      Type.Union([RecordSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Record that has been looked up using the group id',
      }),
    ),
  },
  { ref: 'PointGroup' },
)

export type PointGroup = Static<typeof PointGroupSchema>

export const GroupsResultSchema = Type.Object(
  { groups: Type.Array(PointGroupSchema) },
  { ref: 'GroupsResult' },
)

export type GroupsResult = Static<typeof GroupsResultSchema>

export const UpsertOperationSchema = Type.Object(
  { upsert: PointInsertOperationsSchema },
  { ref: 'UpsertOperation' },
)

export type UpsertOperation = Static<typeof UpsertOperationSchema>

export const DeleteOperationSchema = Type.Object(
  { delete: PointsSelectorSchema },
  { ref: 'DeleteOperation' },
)

export type DeleteOperation = Static<typeof DeleteOperationSchema>

export const SetPayloadOperationSchema = Type.Object(
  { set_payload: SetPayloadSchema },
  { ref: 'SetPayloadOperation' },
)

export type SetPayloadOperation = Static<typeof SetPayloadOperationSchema>

export const OverwritePayloadOperationSchema = Type.Object(
  { overwrite_payload: SetPayloadSchema },
  { ref: 'OverwritePayloadOperation' },
)

export type OverwritePayloadOperation = Static<typeof OverwritePayloadOperationSchema>

export const DeletePayloadOperationSchema = Type.Object(
  { delete_payload: DeletePayloadSchema },
  { ref: 'DeletePayloadOperation' },
)

export type DeletePayloadOperation = Static<typeof DeletePayloadOperationSchema>

export const ClearPayloadOperationSchema = Type.Object(
  { clear_payload: PointsSelectorSchema },
  { ref: 'ClearPayloadOperation' },
)

export type ClearPayloadOperation = Static<typeof ClearPayloadOperationSchema>

export const UpdateVectorsOperationSchema = Type.Object(
  { update_vectors: UpdateVectorsSchema },
  { ref: 'UpdateVectorsOperation' },
)

export type UpdateVectorsOperation = Static<typeof UpdateVectorsOperationSchema>

export const DeleteVectorsOperationSchema = Type.Object(
  { delete_vectors: DeleteVectorsSchema },
  { ref: 'DeleteVectorsOperation' },
)

export type DeleteVectorsOperation = Static<typeof DeleteVectorsOperationSchema>

export const UpdateOperationSchema = Type.Union(
  [
    UpsertOperationSchema,
    DeleteOperationSchema,
    SetPayloadOperationSchema,
    OverwritePayloadOperationSchema,
    DeletePayloadOperationSchema,
    ClearPayloadOperationSchema,
    UpdateVectorsOperationSchema,
    DeleteVectorsOperationSchema,
  ],
  { ref: 'UpdateOperation' },
)

export type UpdateOperation = Static<typeof UpdateOperationSchema>

export const UpdateOperationsSchema = Type.Object(
  { operations: Type.Array(UpdateOperationSchema) },
  { ref: 'UpdateOperations' },
)

export type UpdateOperations = Static<typeof UpdateOperationsSchema>

export const ShardSnapshotLocationSchema = Type.Union(
  [Type.String({ format: 'uri' }), Type.String()],
  { ref: 'ShardSnapshotLocation' },
)

export type ShardSnapshotLocation = Static<typeof ShardSnapshotLocationSchema>

export const ShardSnapshotRecoverSchema = Type.Object(
  {
    location: ShardSnapshotLocationSchema,
    priority: Type.Optional(
      Type.Union([SnapshotPrioritySchema, Type.Union([Type.Any(), Type.Null()])], {
        default: null,
      }),
    ),
    checksum: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    api_key: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional API key used when fetching the snapshot from a remote URL.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ShardSnapshotRecover' },
)

export type ShardSnapshotRecover = Static<typeof ShardSnapshotRecoverSchema>

export const VersionInfoSchema = Type.Object(
  {
    title: Type.String(),
    version: Type.String(),
    commit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'VersionInfo' },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const CollectionExistenceSchema = Type.Object(
  { exists: Type.Boolean() },
  {
    ref: 'CollectionExistence',
    description: 'State of existence of a collection, true = exists, false = does not exist',
  },
)

export type CollectionExistence = Static<typeof CollectionExistenceSchema>

export const VectorInputSchema = Type.Union(
  [
    Type.Array(Type.Number()),
    SparseVectorSchema,
    Type.Array(Type.Array(Type.Number())),
    ExtendedPointIdSchema,
    DocumentSchema,
    ImageSchema,
    InferenceObjectSchema,
  ],
  { ref: 'VectorInput' },
)

export type VectorInput = Static<typeof VectorInputSchema>

export const MmrSchema = Type.Object(
  {
    diversity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'Tunable parameter for the MMR algorithm. Determines the balance between diversity and relevance.\n\nA higher value favors diversity (dissimilarity to selected results), while a lower value favors relevance (similarity to the query vector).\n\nMust be in the range [0, 1]. Default value is 0.5.',
        }),
        Type.Null(),
      ]),
    ),
    candidates_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 16384,
          description:
            'The maximum number of candidates to consider for re-ranking.\n\nIf not specified, the `limit` value is used.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Mmr',
    description: 'Maximal Marginal Relevance (MMR) algorithm for re-ranking the points.',
  },
)

export type Mmr = Static<typeof MmrSchema>

export const NearestQuerySchema = Type.Object(
  {
    nearest: VectorInputSchema,
    mmr: Type.Optional(
      Type.Union([MmrSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Perform MMR (Maximal Marginal Relevance) reranking after search, using the same vector in this query to calculate relevance.',
      }),
    ),
  },
  { ref: 'NearestQuery' },
)

export type NearestQuery = Static<typeof NearestQuerySchema>

export const RecommendStrategySchema = Type.Union(
  [Type.Literal('average_vector'), Type.Literal('best_score'), Type.Literal('sum_scores')],
  {
    ref: 'RecommendStrategy',
    description:
      'How to use positive and negative examples to find the results, default is `average_vector`:\n\n* `average_vector` - Average positive and negative vectors and create a single query with the formula `query = avg_pos + avg_pos - avg_neg`. Then performs normal search.\n\n* `best_score` - Uses custom search objective. Each candidate is compared against all examples, its score is then chosen from the `max(max_pos_score, max_neg_score)`. If the `max_neg_score` is chosen then it is squared and negated, otherwise it is just the `max_pos_score`.\n\n* `sum_scores` - Uses custom search objective. Compares against all inputs, sums all the scores. Scores against positive vectors are added, against negatives are subtracted.',
  },
)

export type RecommendStrategy = Static<typeof RecommendStrategySchema>

export const RecommendInputSchema = Type.Object(
  {
    positive: Type.Optional(
      Type.Union([
        Type.Array(VectorInputSchema, {
          description: 'Look for vectors closest to the vectors from these points',
        }),
        Type.Null(),
      ]),
    ),
    negative: Type.Optional(
      Type.Union([
        Type.Array(VectorInputSchema, {
          description: 'Try to avoid vectors like the vector from these points',
        }),
        Type.Null(),
      ]),
    ),
    strategy: Type.Optional(
      Type.Union([RecommendStrategySchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'How to use the provided vectors to find the results',
      }),
    ),
  },
  { ref: 'RecommendInput' },
)

export type RecommendInput = Static<typeof RecommendInputSchema>

export const RecommendQuerySchema = Type.Object(
  { recommend: RecommendInputSchema },
  { ref: 'RecommendQuery' },
)

export type RecommendQuery = Static<typeof RecommendQuerySchema>

export const ContextPairSchema = Type.Object(
  { positive: VectorInputSchema, negative: VectorInputSchema },
  { ref: 'ContextPair' },
)

export type ContextPair = Static<typeof ContextPairSchema>

export const DiscoverInputSchema = Type.Object(
  {
    target: VectorInputSchema,
    context: Type.Union(
      [ContextPairSchema, Type.Array(ContextPairSchema), Type.Union([Type.Any(), Type.Null()])],
      { description: 'Search space will be constrained by these pairs of vectors' },
    ),
  },
  { ref: 'DiscoverInput' },
)

export type DiscoverInput = Static<typeof DiscoverInputSchema>

export const DiscoverQuerySchema = Type.Object(
  { discover: DiscoverInputSchema },
  { ref: 'DiscoverQuery' },
)

export type DiscoverQuery = Static<typeof DiscoverQuerySchema>

export const ContextInputSchema = Type.Union(
  [ContextPairSchema, Type.Array(ContextPairSchema), Type.Union([Type.Any(), Type.Null()])],
  { ref: 'ContextInput' },
)

export type ContextInput = Static<typeof ContextInputSchema>

export const ContextQuerySchema = Type.Object(
  { context: ContextInputSchema },
  { ref: 'ContextQuery' },
)

export type ContextQuery = Static<typeof ContextQuerySchema>

export const OrderByQuerySchema = Type.Object(
  { order_by: OrderByInterfaceSchema },
  { ref: 'OrderByQuery' },
)

export type OrderByQuery = Static<typeof OrderByQuerySchema>

export const FusionSchema = Type.Union([Type.Literal('rrf'), Type.Literal('dbsf')], {
  ref: 'Fusion',
  description:
    'Fusion algorithm allows to combine results of multiple prefetches.\n\nAvailable fusion algorithms:\n\n* `rrf` - Reciprocal Rank Fusion (with default parameters) * `dbsf` - Distribution-Based Score Fusion',
})

export type Fusion = Static<typeof FusionSchema>

export const FusionQuerySchema = Type.Object({ fusion: FusionSchema }, { ref: 'FusionQuery' })

export type FusionQuery = Static<typeof FusionQuerySchema>

export const RrfSchema = Type.Object(
  {
    k: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'K parameter for reciprocal rank fusion',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    weights: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            'Weights for each prefetch source. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Rrf', description: 'Parameters for Reciprocal Rank Fusion' },
)

export type Rrf = Static<typeof RrfSchema>

export const RrfQuerySchema = Type.Object({ rrf: RrfSchema }, { ref: 'RrfQuery' })

export type RrfQuery = Static<typeof RrfQuerySchema>

export const DbsfSchema = Type.Object(
  {
    weights: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            'Weights for each prefetch source. Normalized scores of each prefetch are multiplied by its weight before being summed. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches. Weights must be non-negative.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Dbsf', description: 'Parameters for Distribution-Based Score Fusion' },
)

export type Dbsf = Static<typeof DbsfSchema>

export const DbsfQuerySchema = Type.Object({ dbsf: DbsfSchema }, { ref: 'DbsfQuery' })

export type DbsfQuery = Static<typeof DbsfQuerySchema>

export const GeoDistanceParamsSchema = Type.Object(
  {
    origin: GeoPointSchema,
    to: Type.String({
      description:
        'Payload field with the destination geo point. If the field holds several geo points, the distance to the nearest one is used',
    }),
  },
  { ref: 'GeoDistanceParams' },
)

export type GeoDistanceParams = Static<typeof GeoDistanceParamsSchema>

export const GeoDistanceSchema = Type.Object(
  { geo_distance: GeoDistanceParamsSchema },
  { ref: 'GeoDistance' },
)

export type GeoDistance = Static<typeof GeoDistanceSchema>

export const DatetimeExpressionSchema = Type.Object(
  { datetime: Type.String() },
  { ref: 'DatetimeExpression' },
)

export type DatetimeExpression = Static<typeof DatetimeExpressionSchema>

export const DatetimeKeyExpressionSchema = Type.Object(
  { datetime_key: Type.String() },
  { ref: 'DatetimeKeyExpression' },
)

export type DatetimeKeyExpression = Static<typeof DatetimeKeyExpressionSchema>

export const ExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
  },
  'ExpressionSchema',
  { ref: 'Expression' },
)

export type Expression = Static<typeof ExpressionSchema>

export const MultExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
  },
  'MultExpressionSchema',
  { ref: 'MultExpression' },
)

export type MultExpression = Static<typeof MultExpressionSchema>

export const SumExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
  },
  'SumExpressionSchema',
  { ref: 'SumExpression' },
)

export type SumExpression = Static<typeof SumExpressionSchema>

export const MaxExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
  },
  'MaxExpressionSchema',
  { ref: 'MaxExpression' },
)

export type MaxExpression = Static<typeof MaxExpressionSchema>

export const MinExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
  },
  'MinExpressionSchema',
  { ref: 'MinExpression' },
)

export type MinExpression = Static<typeof MinExpressionSchema>

export const NegExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
  },
  'NegExpressionSchema',
  { ref: 'NegExpression' },
)

export type NegExpression = Static<typeof NegExpressionSchema>

export const AbsExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
  },
  'AbsExpressionSchema',
  { ref: 'AbsExpression' },
)

export type AbsExpression = Static<typeof AbsExpressionSchema>

export const DivExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
  },
  'DivExpressionSchema',
  { ref: 'DivExpression' },
)

export type DivExpression = Static<typeof DivExpressionSchema>

export const DivParamsSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
  },
  'DivParamsSchema',
  { ref: 'DivParams' },
)

export type DivParams = Static<typeof DivParamsSchema>

export const SqrtExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
  },
  'SqrtExpressionSchema',
  { ref: 'SqrtExpression' },
)

export type SqrtExpression = Static<typeof SqrtExpressionSchema>

export const PowExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
  },
  'PowExpressionSchema',
  { ref: 'PowExpression' },
)

export type PowExpression = Static<typeof PowExpressionSchema>

export const PowParamsSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
  },
  'PowParamsSchema',
  { ref: 'PowParams' },
)

export type PowParams = Static<typeof PowParamsSchema>

export const ExpExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
  },
  'ExpExpressionSchema',
  { ref: 'ExpExpression' },
)

export type ExpExpression = Static<typeof ExpExpressionSchema>

export const Log10ExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
  },
  'Log10ExpressionSchema',
  { ref: 'Log10Expression' },
)

export type Log10Expression = Static<typeof Log10ExpressionSchema>

export const LnExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
  },
  'LnExpressionSchema',
  { ref: 'LnExpression' },
)

export type LnExpression = Static<typeof LnExpressionSchema>

export const AcoshExpressionSchema = Type.Cyclic(
  {
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
  },
  'AcoshExpressionSchema',
  { ref: 'AcoshExpression' },
)

export type AcoshExpression = Static<typeof AcoshExpressionSchema>

export const LinDecayExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
  },
  'LinDecayExpressionSchema',
  { ref: 'LinDecayExpression' },
)

export type LinDecayExpression = Static<typeof LinDecayExpressionSchema>

export const DecayParamsExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  'DecayParamsExpressionSchema',
  { ref: 'DecayParamsExpression' },
)

export type DecayParamsExpression = Static<typeof DecayParamsExpressionSchema>

export const ExpDecayExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
  },
  'ExpDecayExpressionSchema',
  { ref: 'ExpDecayExpression' },
)

export type ExpDecayExpression = Static<typeof ExpDecayExpressionSchema>

export const GaussDecayExpressionSchema = Type.Cyclic(
  {
    AcoshExpressionSchema: Type.Object({ acosh: Type.Ref('ExpressionSchema') }),
    DivParamsSchema: Type.Object({
      left: Type.Ref('ExpressionSchema'),
      right: Type.Ref('ExpressionSchema'),
      by_zero_default: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    }),
    DivExpressionSchema: Type.Object({ div: Type.Ref('DivParamsSchema') }),
    DecayParamsExpressionSchema: Type.Object({
      x: Type.Ref('ExpressionSchema'),
      target: Type.Optional(
        Type.Union([Type.Ref('ExpressionSchema'), Type.Union([Type.Any(), Type.Null()])], {
          description: 'The target value to start decaying from. Defaults to 0.',
        }),
      ),
      scale: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
          }),
          Type.Null(),
        ]),
      ),
      midpoint: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
    ExpDecayExpressionSchema: Type.Object({ exp_decay: Type.Ref('DecayParamsExpressionSchema') }),
    ExpExpressionSchema: Type.Object({ exp: Type.Ref('ExpressionSchema') }),
    LinDecayExpressionSchema: Type.Object({ lin_decay: Type.Ref('DecayParamsExpressionSchema') }),
    LnExpressionSchema: Type.Object({ ln: Type.Ref('ExpressionSchema') }),
    Log10ExpressionSchema: Type.Object({ log10: Type.Ref('ExpressionSchema') }),
    MaxExpressionSchema: Type.Object(
      { max: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Largest of the given expressions. Requires at least one operand.' },
    ),
    MinExpressionSchema: Type.Object(
      { min: Type.Array(Type.Ref('ExpressionSchema')) },
      { description: 'Smallest of the given expressions. Requires at least one operand.' },
    ),
    MultExpressionSchema: Type.Object({ mult: Type.Array(Type.Ref('ExpressionSchema')) }),
    NegExpressionSchema: Type.Object({ neg: Type.Ref('ExpressionSchema') }),
    PowParamsSchema: Type.Object({
      base: Type.Ref('ExpressionSchema'),
      exponent: Type.Ref('ExpressionSchema'),
    }),
    PowExpressionSchema: Type.Object({ pow: Type.Ref('PowParamsSchema') }),
    SqrtExpressionSchema: Type.Object({ sqrt: Type.Ref('ExpressionSchema') }),
    SumExpressionSchema: Type.Object({ sum: Type.Array(Type.Ref('ExpressionSchema')) }),
    ExpressionSchema: Type.Union([
      Type.Number(),
      Type.String(),
      ConditionSchema,
      GeoDistanceSchema,
      DatetimeExpressionSchema,
      DatetimeKeyExpressionSchema,
      Type.Ref('MultExpressionSchema'),
      Type.Ref('SumExpressionSchema'),
      Type.Ref('MaxExpressionSchema'),
      Type.Ref('MinExpressionSchema'),
      Type.Ref('NegExpressionSchema'),
      Type.Ref('AbsExpressionSchema'),
      Type.Ref('DivExpressionSchema'),
      Type.Ref('SqrtExpressionSchema'),
      Type.Ref('PowExpressionSchema'),
      Type.Ref('ExpExpressionSchema'),
      Type.Ref('Log10ExpressionSchema'),
      Type.Ref('LnExpressionSchema'),
      Type.Ref('AcoshExpressionSchema'),
      Type.Ref('LinDecayExpressionSchema'),
      Type.Ref('ExpDecayExpressionSchema'),
      Type.Ref('GaussDecayExpressionSchema'),
    ]),
    AbsExpressionSchema: Type.Object({ abs: Type.Ref('ExpressionSchema') }),
    GaussDecayExpressionSchema: Type.Object({
      gauss_decay: Type.Ref('DecayParamsExpressionSchema'),
    }),
  },
  'GaussDecayExpressionSchema',
  { ref: 'GaussDecayExpression' },
)

export type GaussDecayExpression = Static<typeof GaussDecayExpressionSchema>

export const FormulaQuerySchema = Type.Object(
  { formula: ExpressionSchema, defaults: Type.Optional(Type.Any({ default: {} })) },
  { ref: 'FormulaQuery' },
)

export type FormulaQuery = Static<typeof FormulaQuerySchema>

export const SampleSchema = Type.Literal('random', { ref: 'Sample' })

export type Sample = Static<typeof SampleSchema>

export const SampleQuerySchema = Type.Object({ sample: SampleSchema }, { ref: 'SampleQuery' })

export type SampleQuery = Static<typeof SampleQuerySchema>

export const FeedbackItemSchema = Type.Object(
  { example: VectorInputSchema, score: Type.Number() },
  { ref: 'FeedbackItem' },
)

export type FeedbackItem = Static<typeof FeedbackItemSchema>

export const NaiveFeedbackStrategyParamsSchema = Type.Object(
  { a: Type.Number(), b: Type.Number({ minimum: 0 }), c: Type.Number() },
  { ref: 'NaiveFeedbackStrategyParams' },
)

export type NaiveFeedbackStrategyParams = Static<typeof NaiveFeedbackStrategyParamsSchema>

export const NaiveFeedbackStrategySchema = Type.Object(
  { naive: NaiveFeedbackStrategyParamsSchema },
  { ref: 'NaiveFeedbackStrategy' },
)

export type NaiveFeedbackStrategy = Static<typeof NaiveFeedbackStrategySchema>

export const FeedbackStrategySchema = Type.Union([NaiveFeedbackStrategySchema], {
  ref: 'FeedbackStrategy',
})

export type FeedbackStrategy = Static<typeof FeedbackStrategySchema>

export const RelevanceFeedbackInputSchema = Type.Object(
  {
    target: VectorInputSchema,
    feedback: Type.Array(FeedbackItemSchema),
    strategy: FeedbackStrategySchema,
  },
  { ref: 'RelevanceFeedbackInput' },
)

export type RelevanceFeedbackInput = Static<typeof RelevanceFeedbackInputSchema>

export const RelevanceFeedbackQuerySchema = Type.Object(
  { relevance_feedback: RelevanceFeedbackInputSchema },
  { ref: 'RelevanceFeedbackQuery' },
)

export type RelevanceFeedbackQuery = Static<typeof RelevanceFeedbackQuerySchema>

export const Bm25ParamsSchema = Type.Object(
  {
    k: Type.Optional(
      Type.Union([
        Type.Number({ minimum: 0, description: 'Term frequency saturation. Default is 1.2.' }),
        Type.Null(),
      ]),
    ),
    b: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description: 'Document length normalization, from 0 (none) to 1 (full). Default is 0.75.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Bm25Params' },
)

export type Bm25Params = Static<typeof Bm25ParamsSchema>

export const Bm25ScoringSchema = Type.Object({ bm25: Bm25ParamsSchema }, { ref: 'Bm25Scoring' })

export type Bm25Scoring = Static<typeof Bm25ScoringSchema>

export const TextQueryScoringSchema = Type.Union([Bm25ScoringSchema], {
  ref: 'TextQueryScoring',
  description: 'Parameters of one scorer, keyed by its name.',
})

export type TextQueryScoring = Static<typeof TextQueryScoringSchema>

export const TextQueryInputSchema = Type.Object(
  {
    query: Type.String({ description: "Text to search for, tokenized by the field's text index." }),
    scoring: Type.Optional(
      Type.Union([TextQueryScoringSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          "Parameters of the scorer, keyed by its name. They must match the `scoring` type of the field's text index. If absent, the scorer runs with its defaults.",
      }),
    ),
  },
  { ref: 'TextQueryInput' },
)

export type TextQueryInput = Static<typeof TextQueryInputSchema>

export const TextInterfaceSchema = Type.Union([Type.String(), TextQueryInputSchema], {
  ref: 'TextInterface',
  description: 'The text to search for, or the text with scorer parameters.',
})

export type TextInterface = Static<typeof TextInterfaceSchema>

export const TextQuerySchema = Type.Object(
  { text: TextInterfaceSchema },
  {
    ref: 'TextQuery',
    description:
      "Rank by BM25 over the text index of the payload field named by `using`, which must have `scoring` set. A point scores when it holds any of the query's terms: required or excluded terms belong in the request's `filter`.",
  },
)

export type TextQuery = Static<typeof TextQuerySchema>

export const QuerySchema = Type.Union(
  [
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
  ],
  { ref: 'Query' },
)

export type Query = Static<typeof QuerySchema>

export const QueryInterfaceSchema = Type.Union([VectorInputSchema, QuerySchema], {
  ref: 'QueryInterface',
})

export type QueryInterface = Static<typeof QueryInterfaceSchema>

export const QuantizationSearchParamsSchema = Type.Object(
  {
    ignore: Type.Optional(
      Type.Boolean({
        description: 'If true, quantized vectors are ignored. Default is false.',
        default: false,
      }),
    ),
    rescore: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, use original vectors to re-score top-k results. Might require more time in case if original vectors are stored on disk. If not set, qdrant decides automatically apply rescoring or not.',
        }),
        Type.Null(),
      ]),
    ),
    oversampling: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 1,
          description:
            'Oversampling factor for quantization. Default is 1.0.\n\nDefines how many extra vectors should be preselected using quantized index, and then re-scored using original vectors.\n\nFor example, if `oversampling` is 2.4 and `limit` is 100, then 240 vectors will be preselected using quantized index, and then top-100 will be returned after re-scoring.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'QuantizationSearchParams', description: 'Additional parameters of the search' },
)

export type QuantizationSearchParams = Static<typeof QuantizationSearchParamsSchema>

export const AcornSearchParamsSchema = Type.Object(
  {
    enable: Type.Optional(
      Type.Boolean({
        description:
          'If true, then ACORN may be used for the HNSW search based on filters selectivity. Improves search recall for searches with multiple low-selectivity payload filters, at cost of performance.',
        default: false,
      }),
    ),
    max_selectivity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'Maximum selectivity of filters to enable ACORN.\n\nIf estimated filters selectivity is higher than this value, ACORN will not be used. Selectivity is estimated as: `estimated number of points satisfying the filters / total number of points`.\n\n0.0 for never, 1.0 for always. Default is 0.4.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AcornSearchParams', description: 'ACORN-related search parameters' },
)

export type AcornSearchParams = Static<typeof AcornSearchParamsSchema>

export const IdfScopeSchema = Type.Literal('global', {
  ref: 'IdfScope',
  description: 'Named IDF scope without a corpus filter.',
})

export type IdfScope = Static<typeof IdfScopeSchema>

export const IdfCorpusParamsSchema = Type.Object(
  { corpus: FilterSchema },
  {
    ref: 'IdfCorpusParams',
    description: 'IDF statistics computed over the points matching a corpus filter.',
  },
)

export type IdfCorpusParams = Static<typeof IdfCorpusParamsSchema>

export const IdfParamsSchema = Type.Union([IdfScopeSchema, IdfCorpusParamsSchema], {
  ref: 'IdfParams',
  description:
    'Population over which IDF statistics are computed for scoring — the *IDF corpus*.\n\n- `"global"` — collection-wide statistics, same as omitting the parameter. - `{ "corpus": <filter> }` — document count and per-term document frequencies (and, for BM25 over a text index, the average document length) are computed over the points matching the corpus filter only. The corpus is independent of the retrieval filter and is usually broader than it.',
})

export type IdfParams = Static<typeof IdfParamsSchema>

export const SearchParamsSchema = Type.Object(
  {
    hnsw_ef: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Params relevant to HNSW index Size of the beam in a beam-search. Larger the value - more accurate the result, more time required for search.',
        }),
        Type.Null(),
      ]),
    ),
    exact: Type.Optional(
      Type.Boolean({
        description:
          'Search without approximation. If set to true, search may run long but with exact results. Cannot be used together with `max_sparse_dims`.',
        default: false,
      }),
    ),
    quantization: Type.Optional(
      Type.Union([QuantizationSearchParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Quantization params',
      }),
    ),
    indexed_only: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, the engine will only perform search among indexed or small segments. Using this option prevents slow searches in case of delayed index, but does not guarantee that all uploaded vectors will be included in search results',
        default: false,
      }),
    ),
    acorn: Type.Optional(
      Type.Union([AcornSearchParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'ACORN search params',
      }),
    ),
    idf: Type.Optional(
      Type.Union([IdfParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Which population IDF statistics are computed over. By default (or with explicit `"global"`) statistics are collection-wide. Only applicable to sparse vectors with the IDF modifier enabled, and to BM25 over a text index.',
      }),
    ),
    max_sparse_dims: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            "Only applicable to sparse vectors. Keep only the provided number of dimensions from the query. Dimensions are selected by largest absolute weight. This parameter enables approximate sparse search (Qdrant's default is exact): use with caution. Cannot be used together with `exact`.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SearchParams', description: 'Additional parameters of the search' },
)

export type SearchParams = Static<typeof SearchParamsSchema>

export const LookupLocationSchema = Type.Object(
  {
    collection: Type.String({ description: 'Name of the collection used for lookup' }),
    vector: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optional name of the vector field within the collection. If not provided, the default vector field will be used.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      }),
    ),
  },
  {
    ref: 'LookupLocation',
    description:
      'Defines a location to use for looking up the vector. Specifies collection and vector field name.',
  },
)

export type LookupLocation = Static<typeof LookupLocationSchema>

export const PrefetchSchema = Type.Cyclic(
  {
    PrefetchSchema: Type.Object({
      prefetch: Type.Optional(
        Type.Union(
          [
            Type.Ref('PrefetchSchema'),
            Type.Array(Type.Ref('PrefetchSchema')),
            Type.Union([Type.Any(), Type.Null()]),
          ],
          {
            description:
              'Sub-requests to perform first. If present, the query will be performed on the results of the prefetches.',
            default: null,
          },
        ),
      ),
      query: Type.Optional(
        Type.Union([QueryInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
          description:
            'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
        }),
      ),
      using: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
          }),
          Type.Null(),
        ]),
      ),
      filter: Type.Optional(
        Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
          description:
            'Filter conditions - return only those points that satisfy the specified conditions.',
        }),
      ),
      params: Type.Optional(
        Type.Union([SearchParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
          description: 'Search params for when there is no prefetch',
        }),
      ),
      score_threshold: Type.Optional(
        Type.Union([
          Type.Number({ description: 'Return points with scores better than this threshold.' }),
          Type.Null(),
        ]),
      ),
      limit: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            description: 'Max number of points to return. Default is 10.',
          }),
          Type.Null(),
        ]),
      ),
      lookup_from: Type.Optional(
        Type.Union([LookupLocationSchema, Type.Union([Type.Any(), Type.Null()])], {
          description:
            "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          default: null,
        }),
      ),
    }),
  },
  'PrefetchSchema',
  { ref: 'Prefetch' },
)

export type Prefetch = Static<typeof PrefetchSchema>

export const QueryRequestSchema = Type.Object(
  {
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    prefetch: Type.Optional(
      Type.Union(
        [PrefetchSchema, Type.Array(PrefetchSchema), Type.Union([Type.Any(), Type.Null()])],
        {
          description:
            'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          default: null,
        },
      ),
    ),
    query: Type.Optional(
      Type.Union([QueryInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
      }),
    ),
    using: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Filter conditions - return only those points that satisfy the specified conditions.',
      }),
    ),
    params: Type.Optional(
      Type.Union([SearchParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Search params for when there is no prefetch',
      }),
    ),
    score_threshold: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Return points with scores better than this threshold.' }),
        Type.Null(),
      ]),
    ),
    limit: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Max number of points to return. Default is 10.' }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Offset of the result. Skip this many points. Default is 0',
        }),
        Type.Null(),
      ]),
    ),
    with_vector: Type.Optional(
      Type.Union([WithVectorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Options for specifying which vectors to include into the response. Default is false.',
      }),
    ),
    with_payload: Type.Optional(
      Type.Union([WithPayloadInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Options for specifying which payload to include or not. Default is false.',
      }),
    ),
    lookup_from: Type.Optional(
      Type.Union([LookupLocationSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
        default: null,
      }),
    ),
  },
  { ref: 'QueryRequest' },
)

export type QueryRequest = Static<typeof QueryRequestSchema>

export const BatchErrorModeSchema = Type.Union(
  [Type.Literal('fail_batch'), Type.Literal('fail_query')],
  {
    ref: 'BatchErrorMode',
    description:
      'Defines how an error in one of the queries of a batch affects the whole batch\n\n* `fail_batch` - default, an error in any query fails the whole batch request * `fail_query` - an error caused by a query itself (e.g. a referenced point is not found) fails only that query. Its result is returned with empty `points` and the `error` field set, other queries are executed normally. Errors not related to a specific query (e.g. timeout, unavailable shards, strict mode) still fail the whole batch.',
  },
)

export type BatchErrorMode = Static<typeof BatchErrorModeSchema>

export const QueryRequestBatchSchema = Type.Object(
  {
    searches: Type.Array(QueryRequestSchema),
    on_error: Type.Optional(
      Type.Union([BatchErrorModeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'What to do if one of the queries in the batch fails. Default: `fail_batch`',
      }),
    ),
  },
  { ref: 'QueryRequestBatch' },
)

export type QueryRequestBatch = Static<typeof QueryRequestBatchSchema>

export const QueryBatchErrorCodeSchema = Type.Union(
  [
    Type.Literal('point_not_found'),
    Type.Literal('not_found'),
    Type.Literal('bad_request'),
    Type.Literal('other'),
  ],
  {
    ref: 'QueryBatchErrorCode',
    description:
      'Category of an error of a single query in a batch\n\n* `point_not_found` - a point referenced by the query (e.g. as a recommend example) does not exist * `not_found` - some other object referenced by the query does not exist * `bad_request` - the query is invalid * `other` - any other error',
  },
)

export type QueryBatchErrorCode = Static<typeof QueryBatchErrorCodeSchema>

export const QueryBatchErrorSchema = Type.Object(
  {
    code: QueryBatchErrorCodeSchema,
    message: Type.String({ description: 'Human-readable description of the error' }),
    point_id: Type.Optional(
      Type.Union([ExtendedPointIdSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'ID of the point which was not found, if `code` is `point_not_found`',
      }),
    ),
  },
  { ref: 'QueryBatchError', description: 'Error of a single query in a batch' },
)

export type QueryBatchError = Static<typeof QueryBatchErrorSchema>

export const QueryResponseSchema = Type.Object(
  {
    points: Type.Array(ScoredPointSchema),
    error: Type.Optional(
      Type.Union([QueryBatchErrorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Error of this query, if it failed. Only set in batch responses requested with `on_error: fail_query`.',
      }),
    ),
  },
  { ref: 'QueryResponse' },
)

export type QueryResponse = Static<typeof QueryResponseSchema>

export const WithLookupSchema = Type.Object(
  {
    collection: Type.String({ description: 'Name of the collection to use for points lookup' }),
    with_payload: Type.Optional(
      Type.Union([WithPayloadInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Options for specifying which payload to include (or not)',
        default: true,
      }),
    ),
    with_vectors: Type.Optional(
      Type.Union([WithVectorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Options for specifying which vectors to include (or not)',
        default: null,
      }),
    ),
  },
  { ref: 'WithLookup' },
)

export type WithLookup = Static<typeof WithLookupSchema>

export const WithLookupInterfaceSchema = Type.Union([Type.String(), WithLookupSchema], {
  ref: 'WithLookupInterface',
})

export type WithLookupInterface = Static<typeof WithLookupInterfaceSchema>

export const QueryGroupsRequestSchema = Type.Object(
  {
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    prefetch: Type.Optional(
      Type.Union(
        [PrefetchSchema, Type.Array(PrefetchSchema), Type.Union([Type.Any(), Type.Null()])],
        {
          description:
            'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          default: null,
        },
      ),
    ),
    query: Type.Optional(
      Type.Union([QueryInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
      }),
    ),
    using: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Filter conditions - return only those points that satisfy the specified conditions.',
      }),
    ),
    params: Type.Optional(
      Type.Union([SearchParamsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Search params for when there is no prefetch',
      }),
    ),
    score_threshold: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Return points with scores better than this threshold.' }),
        Type.Null(),
      ]),
    ),
    with_vector: Type.Optional(
      Type.Union([WithVectorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Options for specifying which vectors to include into the response. Default is false.',
      }),
    ),
    with_payload: Type.Optional(
      Type.Union([WithPayloadInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Options for specifying which payload to include or not. Default is false.',
      }),
    ),
    lookup_from: Type.Optional(
      Type.Union([LookupLocationSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
        default: null,
      }),
    ),
    group_by: Type.String({
      minLength: 1,
      description:
        'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
    }),
    group_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Maximum amount of points to return per group. Default is 3.',
        }),
        Type.Null(),
      ]),
    ),
    limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Maximum amount of groups to return. Default is 10.',
        }),
        Type.Null(),
      ]),
    ),
    with_lookup: Type.Optional(
      Type.Union([WithLookupInterfaceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Look for points in another collection using the group ids',
      }),
    ),
  },
  { ref: 'QueryGroupsRequest' },
)

export type QueryGroupsRequest = Static<typeof QueryGroupsRequestSchema>

export const SearchMatrixRequestSchema = Type.Object(
  {
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      }),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Look only for points which satisfies this conditions',
      }),
    ),
    sample: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 2,
          description: 'How many points to select and search within. Default is 10.',
        }),
        Type.Null(),
      ]),
    ),
    limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'How many neighbours per sample to find. Default is 3.',
        }),
        Type.Null(),
      ]),
    ),
    using: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Define which vector name to use for querying. If missing, the default vector is used.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SearchMatrixRequest' },
)

export type SearchMatrixRequest = Static<typeof SearchMatrixRequestSchema>

export const SearchMatrixOffsetsResponseSchema = Type.Object(
  {
    offsets_row: Type.Array(Type.Integer({ minimum: 0 }), {
      description: 'Row indices of the matrix',
    }),
    offsets_col: Type.Array(Type.Integer({ minimum: 0 }), {
      description: 'Column indices of the matrix',
    }),
    scores: Type.Array(Type.Number(), { description: 'Scores associated with matrix coordinates' }),
    ids: Type.Array(ExtendedPointIdSchema, { description: 'Ids of the points in order' }),
  },
  { ref: 'SearchMatrixOffsetsResponse' },
)

export type SearchMatrixOffsetsResponse = Static<typeof SearchMatrixOffsetsResponseSchema>

export const SearchMatrixPairSchema = Type.Object(
  { a: ExtendedPointIdSchema, b: ExtendedPointIdSchema, score: Type.Number() },
  { ref: 'SearchMatrixPair', description: 'Pair of points (a, b) with score' },
)

export type SearchMatrixPair = Static<typeof SearchMatrixPairSchema>

export const SearchMatrixPairsResponseSchema = Type.Object(
  {
    pairs: Type.Array(SearchMatrixPairSchema, {
      description: 'List of pairs of points with scores',
    }),
  },
  { ref: 'SearchMatrixPairsResponse' },
)

export type SearchMatrixPairsResponse = Static<typeof SearchMatrixPairsResponseSchema>

export const FacetRequestSchema = Type.Object(
  {
    shard_key: Type.Optional(
      Type.Union([ShardKeySelectorSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    key: Type.String({ description: 'Payload key to use for faceting.' }),
    limit: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: 'Max number of hits to return. Default is 10.' }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([FilterSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Filter conditions - only consider points that satisfy these conditions.',
      }),
    ),
    exact: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FacetRequest' },
)

export type FacetRequest = Static<typeof FacetRequestSchema>

export const FacetValueSchema = Type.Union([Type.String(), Type.Integer(), Type.Boolean()], {
  ref: 'FacetValue',
})

export type FacetValue = Static<typeof FacetValueSchema>

export const FacetValueHitSchema = Type.Object(
  { value: FacetValueSchema, count: Type.Integer({ minimum: 0 }) },
  { ref: 'FacetValueHit' },
)

export type FacetValueHit = Static<typeof FacetValueHitSchema>

export const FacetResponseSchema = Type.Object(
  { hits: Type.Array(FacetValueHitSchema) },
  { ref: 'FacetResponse' },
)

export type FacetResponse = Static<typeof FacetResponseSchema>

export const ModelUsageSchema = Type.Object(
  { tokens: Type.Integer({ minimum: 0 }) },
  { ref: 'ModelUsage' },
)

export type ModelUsage = Static<typeof ModelUsageSchema>

export const InferenceUsageSchema = Type.Object(
  { models: Type.Record(Type.String(), ModelUsageSchema) },
  { ref: 'InferenceUsage' },
)

export type InferenceUsage = Static<typeof InferenceUsageSchema>

export const UsageSchema = Type.Object(
  {
    hardware: Type.Optional(
      Type.Union([HardwareUsageSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
    inference: Type.Optional(
      Type.Union([InferenceUsageSchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'Usage', description: 'Usage of the hardware resources, spent to process the request' },
)

export type Usage = Static<typeof UsageSchema>

export const ShardKeyDescriptionSchema = Type.Object(
  { key: ShardKeySchema },
  { ref: 'ShardKeyDescription' },
)

export type ShardKeyDescription = Static<typeof ShardKeyDescriptionSchema>

export const ShardKeysResponseSchema = Type.Object(
  {
    shard_keys: Type.Optional(
      Type.Union([
        Type.Array(ShardKeyDescriptionSchema, {
          description: 'The existing shard keys. Only available when sharding method is `custom`',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ShardKeysResponse' },
)

export type ShardKeysResponse = Static<typeof ShardKeysResponseSchema>

export const OptimizationsSummarySchema = Type.Object(
  {
    queued_optimizations: Type.Integer({
      minimum: 0,
      description:
        'Number of pending optimizations in the queue. Each optimization will take one or more unoptimized segments and produce one optimized segment.',
    }),
    queued_segments: Type.Integer({
      minimum: 0,
      description: 'Number of unoptimized segments in the queue.',
    }),
    queued_points: Type.Integer({
      minimum: 0,
      description: 'Number of points in unoptimized segments in the queue.',
    }),
    idle_segments: Type.Integer({
      minimum: 0,
      description: "Number of segments that don't require optimization.",
    }),
  },
  { ref: 'OptimizationsSummary' },
)

export type OptimizationsSummary = Static<typeof OptimizationsSummarySchema>

export const OptimizationSegmentInfoSchema = Type.Object(
  {
    uuid: Type.String({ format: 'uuid', description: 'Unique identifier of the segment.' }),
    points_count: Type.Integer({
      minimum: 0,
      description: 'Number of non-deleted points in the segment.',
    }),
  },
  { ref: 'OptimizationSegmentInfo' },
)

export type OptimizationSegmentInfo = Static<typeof OptimizationSegmentInfoSchema>

export const ProgressTreeSchema = Type.Cyclic(
  {
    ProgressTreeSchema: Type.Object({
      name: Type.String({ description: 'Name of the operation.' }),
      started_at: Type.Optional(
        Type.Union([
          Type.String({ format: 'date-time', description: 'When the operation started.' }),
          Type.Null(),
        ]),
      ),
      finished_at: Type.Optional(
        Type.Union([
          Type.String({ format: 'date-time', description: 'When the operation finished.' }),
          Type.Null(),
        ]),
      ),
      duration_sec: Type.Optional(
        Type.Union([
          Type.Number({ description: 'For finished operations, how long they took, in seconds.' }),
          Type.Null(),
        ]),
      ),
      done: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description: 'Number of completed units of work, if applicable.',
          }),
          Type.Null(),
        ]),
      ),
      total: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            description: 'Total number of units of work, if applicable and known.',
          }),
          Type.Null(),
        ]),
      ),
      children: Type.Optional(
        Type.Array(Type.Ref('ProgressTreeSchema'), { description: 'Child operations.' }),
      ),
    }),
  },
  'ProgressTreeSchema',
  { ref: 'ProgressTree' },
)

export type ProgressTree = Static<typeof ProgressTreeSchema>

export const OptimizationSchema = Type.Object(
  {
    uuid: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the optimization process.\n\nAfter the optimization is complete, a new segment will be created with this UUID.',
    }),
    optimizer: Type.String({
      description: 'Name of the optimizer that performed this optimization.',
    }),
    status: TrackerStatusSchema,
    segments: Type.Array(OptimizationSegmentInfoSchema, {
      description:
        'Segments being optimized.\n\nAfter the optimization is complete, these segments will be replaced by the new optimized segment.',
    }),
    progress: ProgressTreeSchema,
  },
  { ref: 'Optimization' },
)

export type Optimization = Static<typeof OptimizationSchema>

export const PendingOptimizationSchema = Type.Object(
  {
    optimizer: Type.String({
      description: 'Name of the optimizer that scheduled this optimization.',
    }),
    segments: Type.Array(OptimizationSegmentInfoSchema, {
      description: 'Segments that will be optimized.',
    }),
  },
  { ref: 'PendingOptimization' },
)

export type PendingOptimization = Static<typeof PendingOptimizationSchema>

export const OptimizationsResponseSchema = Type.Object(
  {
    summary: OptimizationsSummarySchema,
    running: Type.Array(OptimizationSchema, { description: 'Currently running optimizations.' }),
    queued: Type.Optional(
      Type.Union([
        Type.Array(PendingOptimizationSchema, {
          description: 'An estimated queue of pending optimizations. Requires `?with=queued`.',
        }),
        Type.Null(),
      ]),
    ),
    completed: Type.Optional(
      Type.Union([
        Type.Array(OptimizationSchema, {
          description:
            'Completed optimizations. Requires `?with=completed`. Limited by `?completed_limit=N`.',
        }),
        Type.Null(),
      ]),
    ),
    idle_segments: Type.Optional(
      Type.Union([
        Type.Array(OptimizationSegmentInfoSchema, {
          description: "Segments that don't require optimization. Requires `?with=idle_segments`.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OptimizationsResponse', description: 'Optimizations progress for the collection' },
)

export type OptimizationsResponse = Static<typeof OptimizationsResponseSchema>

export const DistributedReplicaTelemetrySchema = Type.Object(
  {
    peer_id: Type.Integer({ minimum: 0, description: 'Peer ID hosting this replica' }),
    state: ReplicaStateSchema,
    status: Type.Optional(
      Type.Union([ShardStatusSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Shard status',
      }),
    ),
    total_optimized_points: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Total optimized points' }),
        Type.Null(),
      ]),
    ),
    vectors_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Estimated vectors size in bytes' }),
        Type.Null(),
      ]),
    ),
    payloads_size_bytes: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Estimated payloads size in bytes' }),
        Type.Null(),
      ]),
    ),
    num_points: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Approximate number of points' }),
        Type.Null(),
      ]),
    ),
    num_vectors: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Approximate number of vectors' }),
        Type.Null(),
      ]),
    ),
    num_vectors_by_name: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
          description: 'Approximate number of vectors by name',
        }),
        Type.Null(),
      ]),
    ),
    shard_cleaning_status: Type.Optional(
      Type.Union([ShardCleanStatusTelemetrySchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'Shard cleaning task status. After a resharding, a cleanup task is performed to remove outdated points from this shard.',
      }),
    ),
    partial_snapshot: Type.Optional(
      Type.Union([PartialSnapshotTelemetrySchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Partial snapshot telemetry',
      }),
    ),
  },
  { ref: 'DistributedReplicaTelemetry' },
)

export type DistributedReplicaTelemetry = Static<typeof DistributedReplicaTelemetrySchema>

export const DistributedShardTelemetrySchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0, description: 'Shard ID' }),
    key: Type.Optional(
      Type.Union([ShardKeySchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Optional shard key',
      }),
    ),
    replicas: Type.Array(DistributedReplicaTelemetrySchema, { description: 'Replica information' }),
  },
  { ref: 'DistributedShardTelemetry' },
)

export type DistributedShardTelemetry = Static<typeof DistributedShardTelemetrySchema>

export const DistributedCollectionTelemetrySchema = Type.Object(
  {
    id: Type.String({ description: 'Collection name' }),
    shards: Type.Optional(
      Type.Union([
        Type.Array(DistributedShardTelemetrySchema, { description: 'Shards topology' }),
        Type.Null(),
      ]),
    ),
    reshardings: Type.Optional(
      Type.Union([
        Type.Array(ReshardingInfoSchema, { description: 'Ongoing resharding operations' }),
        Type.Null(),
      ]),
    ),
    shard_transfers: Type.Optional(
      Type.Union([
        Type.Array(ShardTransferInfoSchema, { description: 'Ongoing shard transfers' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DistributedCollectionTelemetry' },
)

export type DistributedCollectionTelemetry = Static<typeof DistributedCollectionTelemetrySchema>

export const DistributedPeerDetailsSchema = Type.Object(
  {
    version: Type.String({ description: 'Qdrant version' }),
    role: Type.Optional(
      Type.Union([StateRoleSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Consensus role for the peer',
      }),
    ),
    is_voter: Type.Boolean({ description: 'Whether it can participate in leader elections' }),
    term: Type.Integer({ minimum: 0, description: 'Election term' }),
    commit: Type.Integer({ minimum: 0, description: 'Latest accepted commit' }),
    num_pending_operations: Type.Integer({
      minimum: 0,
      description: 'Number of operations pending for being applied',
    }),
    consensus_thread_status: ConsensusThreadStatusSchema,
  },
  { ref: 'DistributedPeerDetails' },
)

export type DistributedPeerDetails = Static<typeof DistributedPeerDetailsSchema>

export const DistributedPeerInfoSchema = Type.Object(
  {
    uri: Type.String({ description: 'URI of the peer' }),
    responsive: Type.Boolean({ description: 'Whether this peer responded for this request' }),
    details: Type.Optional(
      Type.Union([DistributedPeerDetailsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'If responsive, these details should be available',
      }),
    ),
  },
  { ref: 'DistributedPeerInfo' },
)

export type DistributedPeerInfo = Static<typeof DistributedPeerInfoSchema>

export const DistributedClusterTelemetrySchema = Type.Object(
  {
    enabled: Type.Boolean(),
    number_of_peers: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    peers: Type.Record(Type.String(), DistributedPeerInfoSchema),
  },
  { ref: 'DistributedClusterTelemetry' },
)

export type DistributedClusterTelemetry = Static<typeof DistributedClusterTelemetrySchema>

export const DistributedTelemetryDataSchema = Type.Object(
  {
    collections: Type.Record(Type.String(), DistributedCollectionTelemetrySchema),
    cluster: Type.Optional(
      Type.Union([DistributedClusterTelemetrySchema, Type.Union([Type.Any(), Type.Null()])]),
    ),
  },
  { ref: 'DistributedTelemetryData' },
)

export type DistributedTelemetryData = Static<typeof DistributedTelemetryDataSchema>

export const DenseVectorConfigSchema = Type.Object(
  {
    size: Type.Integer({
      minimum: 1,
      maximum: 65536,
      description: 'Dimensionality of the vectors',
    }),
    distance: DistanceSchema,
    multivector_config: Type.Optional(
      Type.Union([MultiVectorConfigSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Configuration for multi-vector points (e.g., ColBERT)',
      }),
    ),
    datatype: Type.Optional(
      Type.Union([VectorStorageDatatypeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Element storage type (Float32, Float16, Uint8, Turbo4, Turbo8, Turbo16)',
      }),
    ),
  },
  {
    ref: 'DenseVectorConfig',
    description:
      'Configuration for creating a new dense named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation. Storage type, index type, and quantization are inferred.',
  },
)

export type DenseVectorConfig = Static<typeof DenseVectorConfigSchema>

export const DenseVectorNameConfigSchema = Type.Object(
  { dense: DenseVectorConfigSchema },
  { ref: 'DenseVectorNameConfig', description: 'Wrapper for dense vector creation config.' },
)

export type DenseVectorNameConfig = Static<typeof DenseVectorNameConfigSchema>

export const SparseVectorConfigSchema = Type.Object(
  {
    modifier: Type.Optional(
      Type.Union([ModifierSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Value modifier for sparse vectors (e.g., IDF)',
      }),
    ),
    datatype: Type.Optional(
      Type.Union([VectorStorageDatatypeSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'Datatype used to store weights in the index',
      }),
    ),
  },
  {
    ref: 'SparseVectorConfig',
    description:
      'Configuration for creating a new sparse named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation.',
  },
)

export type SparseVectorConfig = Static<typeof SparseVectorConfigSchema>

export const SparseVectorNameConfigSchema = Type.Object(
  { sparse: SparseVectorConfigSchema },
  { ref: 'SparseVectorNameConfig', description: 'Wrapper for sparse vector creation config.' },
)

export type SparseVectorNameConfig = Static<typeof SparseVectorNameConfigSchema>

export const VectorNameConfigSchema = Type.Union(
  [DenseVectorNameConfigSchema, SparseVectorNameConfigSchema],
  {
    ref: 'VectorNameConfig',
    description:
      'Configuration for creating a new named vector.\n\nContains only the immutable properties that define a vector space. Storage type, index, and quantization are determined automatically based on the segment type and can be configured separately later.\n\nExample JSON for a dense vector: ```json { "dense": { "size": 768, "distance": "Cosine" } } ```\n\nExample JSON for a sparse vector: ```json { "sparse": { "modifier": "Idf" } } ```',
  },
)

export type VectorNameConfig = Static<typeof VectorNameConfigSchema>

export const QuotaUsageSchema = Type.Object(
  {
    resident_memory_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
        }),
        Type.Null(),
      ]),
    ),
    disk_usage_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Used space of this node's storage filesystem, as a percentage of its capacity.",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'QuotaUsage',
    description:
      'Utilization of the quota-managed resources **on this node alone** — memory and disk are node-local, so a peer under its limit says nothing about the rest of the cluster.\n\nA field is `null` when the platform does not expose the underlying stat.',
  },
)

export type QuotaUsage = Static<typeof QuotaUsageSchema>

export const PeerQuotaUsageSchema = Type.Object(
  {
    exceeded: Type.Boolean({
      description:
        'Whether this peer is at or over one of the enforced limits, and so is currently refusing updates. Always false while the quota is disabled.',
    }),
    resident_memory_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
        }),
        Type.Null(),
      ]),
    ),
    disk_usage_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            "Used space of this node's storage filesystem, as a percentage of its capacity.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PeerQuotaUsage', description: 'What one peer reports about the quota it is enforcing.' },
)

export type PeerQuotaUsage = Static<typeof PeerQuotaUsageSchema>

export const QuotaStatusSchema = Type.Object(
  {
    config: QuotaConfigSchema,
    usage: QuotaUsageSchema,
    peers: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), PeerQuotaUsageSchema, {
          description:
            'Utilization reported by each peer, keyed by peer ID, including the one that served the request.\n\nOnly peers that answered are listed: a peer missing from the map could not be reached, which is itself worth seeing. Absent entirely outside distributed mode, where there are no peers to ask.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'QuotaStatus',
    description:
      'Quota configuration in effect, and how close each peer is to it.\n\nThe configuration is cluster-wide; the utilization is not. `usage` is the node that served the request, and `peers` is what every peer that answered reports about itself — memory and disk are node-local, so one peer being under its limit says nothing about the others.',
  },
)

export type QuotaStatus = Static<typeof QuotaStatusSchema>

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api-key',
  description: 'Authorization key, either read-write or read-only',
}
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
