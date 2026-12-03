import { t } from 'elysia'

export const ErrorResponseSchema = t.Object({
  time: t.Optional(
    t.Number({ format: 'float', description: 'Time spent to process this request' }),
  ),
  status: t.Optional(
    t.Object({
      error: t.Optional(t.String({ description: 'Description of the occurred error.' })),
    }),
  ),
  result: t.Optional(t.Union([t.Object({}), t.Null()])),
})

export const CollectionDescriptionSchema = t.Object({ name: t.String() })

export const CollectionsResponseSchema = t.Object(
  { collections: t.Array(CollectionDescriptionSchema) },
  {
    example: {
      collections: [
        { name: 'arxiv-title' },
        { name: 'arxiv-abstract' },
        { name: 'medium-title' },
        { name: 'medium-text' },
      ],
    },
  },
)

export const CollectionStatusSchema = t.UnionEnum(['green', 'yellow', 'grey', 'red'], {
  description:
    "Current state of the collection. `Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
  default: undefined,
})

export const OptimizersStatusSchema = t.Union(
  [
    t.Literal('ok', { description: 'Optimizers are reporting as expected' }),
    t.Object(
      { error: t.String() },
      { additionalProperties: false, description: 'Something wrong happened with optimizers' },
    ),
  ],
  { description: 'Current state of the collection' },
)

export const CollectionWarningSchema = t.Object({
  message: t.String({ description: 'Warning message' }),
})

export const DistanceSchema = t.UnionEnum(['Cosine', 'Euclid', 'Dot', 'Manhattan'], {
  description:
    'Type of internal tags, build from payload Distance function types used to compare vectors',
  default: undefined,
})

export const MemorySchema = t.UnionEnum(['cold', 'cached', 'pinned'], {
  description:
    "Memory placement of a component's data.\n\nData is always persisted on disk regardless of this setting; it only controls how the data is held in RAM.\n\nOptions:\n\n* `Cold` - Data is not pre-loaded from disk to RAM. Preferred for rarely queried components or components larger than RAM size. First request might be slow, but data is cached with usage.\n\n* `Cached` - Data is pre-loaded into disk-cache RAM on start. First request is fast, but data may be evicted if there is not enough memory and some other component's data is used more frequently.\n\n* `Pinned` - Data is loaded in RAM and never evicted. First request is fast, but the component must fit in RAM at all times. Recommended for frequently queried small components like quantized vectors or primary indexes.",
  default: undefined,
})

export const IndexingAlgorithmSchema = t.UnionEnum(['auto', 'hnsw'], {
  description:
    'Algorithm that builds the HNSW graph. Searches work the same way on graphs built by any of them.\n\n* `auto` - Pick per segment: PiPNN for the main graph of large segments with vectors it supports, HNSW otherwise. Default.\n\n* `hnsw` - Insert the points one by one into the graph. `ef_construct` controls the quality.',
  default: undefined,
})

export const IndexingEffortSchema = t.UnionEnum(['low', 'medium', 'high', 'xhigh'], {
  description:
    'How much work the graph build may spend on quality. Higher efforts take longer to build and give more accurate searches.\n\nSets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. An `ef_construct` set explicitly takes precedence.',
  default: undefined,
})

export const HnswConfigDiffSchema = t.Object({
  m: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
      }),
      t.Null(),
    ]),
  ),
  ef_construct: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 4,
        maximum: 9007199254740991,
        description:
          'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build the index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
      }),
      t.Null(),
    ]),
  ),
  full_scan_threshold: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 10,
        maximum: 9007199254740991,
        description:
          'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
      }),
      t.Null(),
    ]),
  ),
  max_indexing_threads: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of building broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
      }),
      t.Null(),
    ]),
  ),
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, the index will be stored in RAM. Default: false',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
    }),
  ),
  payload_m: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
      }),
      t.Null(),
    ]),
  ),
  inline_storage: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
      }),
      t.Null(),
    ]),
  ),
  indexing_algorithm: t.Optional(
    t.Union([IndexingAlgorithmSchema, t.Unknown()], {
      description: 'Algorithm that builds the graph. Default: `auto`.',
    }),
  ),
  indexing_effort: t.Optional(
    t.Union([IndexingEffortSchema, t.Unknown()], {
      description:
        'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
    }),
  ),
})

export const ScalarTypeSchema = t.Literal('int8')

export const ScalarQuantizationConfigSchema = t.Object({
  type: ScalarTypeSchema,
  quantile: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: 0.5,
        maximum: 1,
        description:
          'Quantile for quantization. Expected value range in [0.5, 1.0]. If not set - use the whole range of values',
      }),
      t.Null(),
    ]),
  ),
  always_ram: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true - quantized vectors always will be stored in RAM, ignoring the config of main storage',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    }),
  ),
})

export const ScalarQuantizationSchema = t.Object({ scalar: ScalarQuantizationConfigSchema })

export const CompressionRatioSchema = t.UnionEnum(['x4', 'x8', 'x16', 'x32', 'x64'], {
  default: undefined,
})

export const ProductQuantizationConfigSchema = t.Object({
  compression: CompressionRatioSchema,
  always_ram: t.Optional(
    t.Union([
      t.Boolean({ description: 'Deprecated: use `memory` instead.', deprecated: true }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    }),
  ),
})

export const ProductQuantizationSchema = t.Object({ product: ProductQuantizationConfigSchema })

export const BinaryQuantizationEncodingSchema = t.UnionEnum(
  ['one_bit', 'two_bits', 'one_and_half_bits'],
  { default: undefined },
)

export const BinaryQuantizationQueryEncodingSchema = t.UnionEnum(
  ['default', 'binary', 'scalar4bits', 'scalar8bits'],
  { default: undefined },
)

export const BinaryQuantizationConfigSchema = t.Object({
  always_ram: t.Optional(
    t.Union([
      t.Boolean({ description: 'Deprecated: use `memory` instead.', deprecated: true }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    }),
  ),
  encoding: t.Optional(t.Union([BinaryQuantizationEncodingSchema, t.Unknown()])),
  query_encoding: t.Optional(
    t.Union([BinaryQuantizationQueryEncodingSchema, t.Unknown()], {
      description:
        'Asymmetric quantization configuration allows a query to have different quantization than stored vectors. It can increase the accuracy of search at the cost of performance.',
    }),
  ),
})

export const BinaryQuantizationSchema = t.Object({ binary: BinaryQuantizationConfigSchema })

export const TurboQuantBitSizeSchema = t.UnionEnum(
  ['bits1', 'bits1_5', 'bits2', 'bits4', 'bits8'],
  { default: undefined },
)

export const TurboQuantQuantizationConfigSchema = t.Object({
  always_ram: t.Optional(
    t.Union([
      t.Boolean({ description: 'Deprecated: use `memory` instead.', deprecated: true }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    }),
  ),
  bits: t.Optional(t.Union([TurboQuantBitSizeSchema, t.Unknown()])),
})

export const TurboQuantizationSchema = t.Object({ turbo: TurboQuantQuantizationConfigSchema })

export const QuantizationConfigSchema = t.Union([
  ScalarQuantizationSchema,
  ProductQuantizationSchema,
  BinaryQuantizationSchema,
  TurboQuantizationSchema,
])

export const DatatypeSchema = t.UnionEnum(
  ['float32', 'uint8', 'float16', 'turbo4', 'turbo8', 'turbo16'],
  { default: undefined },
)

export const MultiVectorComparatorSchema = t.Literal('max_sim')

export const MultiVectorConfigSchema = t.Object({ comparator: MultiVectorComparatorSchema })

export const VectorParamsSchema = t.Object(
  {
    size: t.Integer({
      format: 'uint64',
      minimum: 1,
      maximum: 65536,
      description: 'Size of a vectors used',
    }),
    distance: DistanceSchema,
    hnsw_config: t.Optional(
      t.Union([HnswConfigDiffSchema, t.Unknown()], {
        description:
          'Custom params for HNSW index. If none - values from collection configuration are used.',
      }),
    ),
    quantization_config: t.Optional(
      t.Union([QuantizationConfigSchema, t.Unknown()], {
        description:
          'Custom params for quantization. If none - values from collection configuration are used.',
      }),
    ),
    on_disk: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency Default: false',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    memory: t.Optional(
      t.Union([MemorySchema, t.Unknown()], {
        description:
          'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage. Default: `cached` (`cold` if `on_disk` is set to true).',
      }),
    ),
    datatype: t.Optional(
      t.Union([DatatypeSchema, t.Unknown()], {
        description:
          'Defines which datatype should be used to represent vectors in the storage. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are stored as unsigned 8-bit integers, 1 byte. It expects vector elements to be in range `[0, 255]`. - For `turbo4` datatype - vectors are quantized to 4 bits per element using the TurboQuant algorithm. - For `turbo8` datatype - vectors are quantized to 8 bits per element using the TurboQuant algorithm. - For `turbo16` datatype - vectors are quantized to 16 bits per element using the TurboQuant algorithm.',
      }),
    ),
    multivector_config: t.Optional(t.Union([MultiVectorConfigSchema, t.Unknown()])),
  },
  { description: 'Params of single vector data storage' },
)

export const VectorsConfigSchema = t.Union(
  [VectorParamsSchema, t.Record(t.String(), VectorParamsSchema)],
  {
    description:
      'Vector params separator for single and multiple vector modes Single mode:\n\n{ "size": 128, "distance": "Cosine" }\n\nor multiple mode:\n\n{ "default": { "size": 128, "distance": "Cosine" } }',
  },
)

export const ShardingMethodSchema = t.UnionEnum(['auto', 'custom'], { default: undefined })

export const PayloadStorageParamsSchema = t.Object(
  {
    memory: t.Optional(
      t.Union([MemorySchema, t.Unknown()], {
        description:
          'Memory placement of the payload storage. Overrides the deprecated `on_disk_payload` flag if both are set. `pinned` is not supported for payload storage. Default: `cold` (`cached` if `on_disk_payload` is set to false).',
      }),
    ),
  },
  { description: 'Params of the payload storage' },
)

export const IdTrackerParamsSchema = t.Object(
  {
    memory: t.Optional(
      t.Union([MemorySchema, t.Unknown()], {
        description:
          'Memory placement of the point id mapping in indexed segments: `cold` keeps it on disk and reads it on demand, `cached` keeps it on disk but primes the page cache with it on load, `pinned` keeps it in RAM. Default: `pinned`.',
      }),
    ),
  },
  { description: 'Params of the point id tracker' },
)

export const SparseIndexParamsSchema = t.Object(
  {
    full_scan_threshold: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
        }),
        t.Null(),
      ]),
    ),
    on_disk: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Deprecated: use `memory` instead. Store index on disk. If set to false, the index will be stored in RAM. Default: false',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    memory: t.Optional(
      t.Union([MemorySchema, t.Unknown()], {
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      }),
    ),
    datatype: t.Optional(
      t.Union([DatatypeSchema, t.Unknown()], {
        description:
          'Defines which datatype should be used for the index. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are quantized to unsigned 8-bit integers, 1 byte. Quantization to fit byte range `[0, 255]` happens during indexing automatically, so the actual vector data does not need to conform to this range.',
      }),
    ),
  },
  { description: 'Configuration for sparse inverted index.' },
)

export const ModifierSchema = t.UnionEnum(['none', 'idf'], {
  description:
    'If used, include weight modification, which will be applied to sparse vectors at query time: None - no modification (default) Idf - inverse document frequency, based on statistics of the collection',
  default: undefined,
})

export const SparseVectorParamsSchema = t.Object(
  {
    index: t.Optional(
      t.Union([SparseIndexParamsSchema, t.Unknown()], {
        description:
          'Custom params for index. If none - values from collection configuration are used.',
      }),
    ),
    modifier: t.Optional(
      t.Union([ModifierSchema, t.Unknown()], {
        description: 'Configures addition value modifications for sparse vectors. Default: none',
      }),
    ),
  },
  { description: 'Params of single sparse vector data storage' },
)

export const CollectionParamsSchema = t.Object({
  vectors: t.Optional(VectorsConfigSchema),
  shard_number: t.Optional(
    t.Integer({
      format: 'uint32',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Number of shards the collection has',
      default: 1,
    }),
  ),
  sharding_method: t.Optional(
    t.Union([ShardingMethodSchema, t.Unknown()], {
      description:
        'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
    }),
  ),
  replication_factor: t.Optional(
    t.Integer({
      format: 'uint32',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Number of replicas for each shard',
      default: 1,
    }),
  ),
  write_consistency_factor: t.Optional(
    t.Integer({
      format: 'uint32',
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
      default: 1,
    }),
  ),
  read_fan_out_factor: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Defines how many additional replicas should be processing read request at the same time. Default value is Auto, which means that fan-out will be determined automatically based on the busyness of the local replica. Having more than 0 might be useful to smooth latency spikes of individual nodes.',
      }),
      t.Null(),
    ]),
  ),
  read_fan_out_delay_ms: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Define number of milliseconds to wait before attempting to read from another replica. This setting can help to reduce latency spikes in case of occasional slow replicas. Default is 0, which means delayed fan out request is disabled.',
      }),
      t.Null(),
    ]),
  ),
  on_disk_payload: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
        default: true,
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  payload: t.Optional(
    t.Union([PayloadStorageParamsSchema, t.Unknown()], {
      description: 'Configuration of the payload storage',
    }),
  ),
  id_tracker: t.Optional(
    t.Union([IdTrackerParamsSchema, t.Unknown()], {
      description: 'Configuration of the point id tracker',
    }),
  ),
  sparse_vectors: t.Optional(
    t.Union([
      t.Record(t.String(), SparseVectorParamsSchema, {
        description: 'Configuration of the sparse vector storage',
      }),
      t.Null(),
    ]),
  ),
})

export const HnswConfigSchema = t.Object(
  {
    m: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
    }),
    ef_construct: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 4,
          maximum: 9007199254740991,
          description:
            'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
        }),
        t.Null(),
      ]),
    ),
    full_scan_threshold: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
    }),
    max_indexing_threads: t.Optional(
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of slow building or broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
        default: 0,
      }),
    ),
    on_disk: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, index will be stored in RAM. Default: false',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    memory: t.Optional(
      t.Union([MemorySchema, t.Unknown()], {
        description:
          'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
      }),
    ),
    payload_m: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
        }),
        t.Null(),
      ]),
    ),
    inline_storage: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
        }),
        t.Null(),
      ]),
    ),
    indexing_algorithm: t.Optional(
      t.Union([IndexingAlgorithmSchema, t.Unknown()], {
        description: 'Algorithm that builds the graph. Default: `auto`.',
      }),
    ),
    indexing_effort: t.Optional(
      t.Union([IndexingEffortSchema, t.Unknown()], {
        description:
          'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
      }),
    ),
  },
  { description: 'Config of HNSW index' },
)

export const OptimizersConfigSchema = t.Object({
  deleted_threshold: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description:
        'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
      default: 0.2,
    }),
  ),
  vacuum_min_vector_number: t.Optional(
    t.Integer({
      format: 'uint',
      minimum: 100,
      maximum: 9007199254740991,
      description:
        'The minimal number of vectors in a segment, required to perform segment optimization',
      default: 1000,
    }),
  ),
  default_segment_number: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description:
      'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads. If `default_segment_number = 0`, will be automatically selected by the number of available CPUs.',
  }),
  max_segment_size: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexing speed is more important - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256 If not set, will be automatically selected considering the number of available CPUs.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  memmap_threshold: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`. Internally it will use the largest threshold possible.\n\nNote: 1Kb = 1 vector of size 256',
        default: null,
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  indexing_threshold: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 10,000, based on experiments and observations.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  flush_interval_sec: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Minimum interval between forced flushes.',
  }),
  max_optimization_threads: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If null - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  prevent_unoptimized: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
})

export const WalConfigSchema = t.Object({
  wal_capacity_mb: t.Integer({
    format: 'uint',
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Size of a single WAL segment in MB',
  }),
  wal_segments_ahead: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of WAL segments to create ahead of actually used ones',
  }),
  wal_retain_closed: t.Optional(
    t.Integer({
      format: 'uint',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Number of closed WAL segments to keep',
      default: 1,
    }),
  ),
})

export const StrictModeMultivectorOutputSchema = t.Object({
  max_vectors: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max number of vectors in a multivector',
      }),
      t.Null(),
    ]),
  ),
})

export const StrictModeMultivectorConfigOutputSchema = t.Record(
  t.String(),
  StrictModeMultivectorOutputSchema,
)

export const StrictModeSparseOutputSchema = t.Object({
  max_length: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max length of sparse vector',
      }),
      t.Null(),
    ]),
  ),
})

export const StrictModeSparseConfigOutputSchema = t.Record(t.String(), StrictModeSparseOutputSchema)

export const StrictModeConfigOutputSchema = t.Object({
  enabled: t.Optional(
    t.Union([
      t.Boolean({ description: 'Whether strict mode is enabled for a collection or not.' }),
      t.Null(),
    ]),
  ),
  max_query_limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
      }),
      t.Null(),
    ]),
  ),
  max_timeout: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max allowed `timeout` parameter.',
      }),
      t.Null(),
    ]),
  ),
  unindexed_filtering_retrieve: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
      }),
      t.Null(),
    ]),
  ),
  unindexed_filtering_update: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
      }),
      t.Null(),
    ]),
  ),
  require_tenant_filter: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
      }),
      t.Null(),
    ]),
  ),
  search_max_hnsw_ef: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max HNSW value allowed in search parameters.',
      }),
      t.Null(),
    ]),
  ),
  search_allow_exact: t.Optional(
    t.Union([t.Boolean({ description: 'Whether exact search is allowed or not.' }), t.Null()]),
  ),
  search_max_oversampling: t.Optional(
    t.Union([
      t.Number({ format: 'double', description: 'Max oversampling value allowed in search.' }),
      t.Null(),
    ]),
  ),
  upsert_max_batchsize: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max batchsize when upserting',
      }),
      t.Null(),
    ]),
  ),
  search_max_batchsize: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max batchsize when searching',
      }),
      t.Null(),
    ]),
  ),
  max_collection_vector_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max size of a collections vector storage in bytes, ignoring replicas.',
      }),
      t.Null(),
    ]),
  ),
  read_rate_limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max number of read operations per minute per replica',
      }),
      t.Null(),
    ]),
  ),
  write_rate_limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max number of write operations per minute per replica',
      }),
      t.Null(),
    ]),
  ),
  max_collection_payload_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max size of a collections payload storage in bytes',
      }),
      t.Null(),
    ]),
  ),
  max_points_count: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max number of points estimated in a collection',
      }),
      t.Null(),
    ]),
  ),
  filter_max_conditions: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max conditions a filter can have.',
      }),
      t.Null(),
    ]),
  ),
  condition_max_size: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max size of a condition, eg. items in `MatchAny`.',
      }),
      t.Null(),
    ]),
  ),
  multivector_config: t.Optional(
    t.Union([StrictModeMultivectorConfigOutputSchema, t.Unknown()], {
      description: 'Multivector configuration',
    }),
  ),
  sparse_config: t.Optional(
    t.Union([StrictModeSparseConfigOutputSchema, t.Unknown()], {
      description: 'Sparse vector configuration',
    }),
  ),
  max_payload_index_count: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max number of payload indexes in a collection',
      }),
      t.Null(),
    ]),
  ),
  max_resident_memory_percent: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint8',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Deprecated: use the node-wide quota config instead. Reject memory-consuming update operations when resident memory exceeds this percentage of total RAM (1-100)',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
})

export const PayloadSchema = t.Object({}, { example: { city: 'London', color: 'green' } })

export const CollectionConfigSchema = t.Object(
  {
    params: CollectionParamsSchema,
    hnsw_config: HnswConfigSchema,
    optimizer_config: OptimizersConfigSchema,
    wal_config: t.Optional(t.Union([WalConfigSchema, t.Unknown()])),
    quantization_config: t.Optional(
      t.Union([QuantizationConfigSchema, t.Unknown()], { default: null }),
    ),
    strict_mode_config: t.Optional(t.Union([StrictModeConfigOutputSchema, t.Unknown()])),
    metadata: t.Optional(
      t.Union([PayloadSchema, t.Unknown()], {
        description:
          'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
      }),
    ),
  },
  { description: 'Information about the collection configuration' },
)

export const PayloadSchemaTypeSchema = t.UnionEnum(
  ['keyword', 'integer', 'float', 'geo', 'text', 'bool', 'datetime', 'uuid'],
  { description: 'All possible names of payload types', default: undefined },
)

export const KeywordIndexTypeSchema = t.Literal('keyword')

export const KeywordIndexParamsSchema = t.Object({
  type: KeywordIndexTypeSchema,
  is_tenant: t.Optional(
    t.Union([
      t.Boolean({ description: 'If true - used for tenant optimization. Default: false.' }),
      t.Null(),
    ]),
  ),
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
      }),
      t.Null(),
    ]),
  ),
  prefix: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true, enable prefix matching (`match: { "prefix": ... }`) on this field. Default: false.',
      }),
      t.Null(),
    ]),
  ),
  nested: t.Optional(
    t.Union([
      t.String({
        description:
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
      }),
      t.Null(),
    ]),
  ),
})

export const IntegerIndexTypeSchema = t.Literal('integer')

export const IntegerIndexParamsSchema = t.Object({
  type: IntegerIndexTypeSchema,
  lookup: t.Optional(
    t.Union([
      t.Boolean({ description: 'If true - support direct lookups. Default is true.' }),
      t.Null(),
    ]),
  ),
  range: t.Optional(
    t.Union([
      t.Boolean({ description: 'If true - support ranges filters. Default is true.' }),
      t.Null(),
    ]),
  ),
  is_principal: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests. Default is false.',
      }),
      t.Null(),
    ]),
  ),
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
      }),
      t.Null(),
    ]),
  ),
  nested: t.Optional(
    t.Union([
      t.String({
        description:
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
      }),
      t.Null(),
    ]),
  ),
})

export const FloatIndexTypeSchema = t.Literal('float')

export const FloatIndexParamsSchema = t.Object({
  type: FloatIndexTypeSchema,
  is_principal: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
      }),
      t.Null(),
    ]),
  ),
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
      }),
      t.Null(),
    ]),
  ),
  nested: t.Optional(
    t.Union([
      t.String({
        description:
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
      }),
      t.Null(),
    ]),
  ),
})

export const GeoIndexTypeSchema = t.Literal('geo')

export const GeoIndexParamsSchema = t.Object({
  type: GeoIndexTypeSchema,
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
      }),
      t.Null(),
    ]),
  ),
  nested: t.Optional(
    t.Union([
      t.String({
        description:
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
      }),
      t.Null(),
    ]),
  ),
})

export const TextIndexTypeSchema = t.Literal('text')

export const TokenizerTypeSchema = t.UnionEnum(
  ['prefix', 'whitespace', 'word', 'multilingual', 'code'],
  { default: undefined },
)

export const LanguageSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StopwordsSetSchema = t.Object({
  languages: t.Optional(
    t.Union([
      t.Array(LanguageSchema, {
        uniqueItems: true,
        description:
          'Set of languages to use for stopwords. Multiple pre-defined lists of stopwords can be combined.',
      }),
      t.Null(),
    ]),
  ),
  custom: t.Optional(
    t.Union([
      t.Array(t.String(), {
        uniqueItems: true,
        description: 'Custom stopwords set. Will be merged with the languages set.',
      }),
      t.Null(),
    ]),
  ),
})

export const StopwordsInterfaceSchema = t.Union([LanguageSchema, StopwordsSetSchema])

export const SnowballSchema = t.Literal('snowball')

export const SnowballLanguageSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Languages supported by snowball stemmer.', default: undefined },
)

export const SnowballParamsSchema = t.Object({
  type: SnowballSchema,
  language: SnowballLanguageSchema,
})

export const NoStemmerSchema = t.Literal('none', {
  description: 'Tag selecting the explicit "no stemming" algorithm.',
})

export const DisabledStemmerParamsSchema = t.Object({ type: NoStemmerSchema })

export const StemmingAlgorithmSchema = t.Union(
  [SnowballParamsSchema, DisabledStemmerParamsSchema],
  { description: 'Different stemming algorithms with their configs.' },
)

export const TextScoringTypeSchema = t.Literal('bm25', {
  description: 'How a text index ranks documents.',
})

export const TextScoringParamsSchema = t.Object(
  { type: TextScoringTypeSchema },
  {
    description:
      'Parameters of ranking over a text index. The index records the length of each document, which BM25 normalizes by. `k1` and `b` are set per query.',
  },
)

export const TextScoringInterfaceSchema = t.Union([t.Boolean(), TextScoringParamsSchema], {
  description:
    'BM25 scoring for a text index: `true` for the default parameters, `false` to disable it, or the parameters themselves.',
})

export const TextIndexParamsSchema = t.Object({
  type: TextIndexTypeSchema,
  tokenizer: t.Optional(TokenizerTypeSchema),
  min_token_len: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Minimum characters to be tokenized.',
      }),
      t.Null(),
    ]),
  ),
  max_token_len: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Maximum characters to be tokenized.',
      }),
      t.Null(),
    ]),
  ),
  lowercase: t.Optional(
    t.Union([
      t.Boolean({ description: 'If true, lowercase all tokens. Default: true.' }),
      t.Null(),
    ]),
  ),
  ascii_folding: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default: false.',
      }),
      t.Null(),
    ]),
  ),
  phrase_matching: t.Optional(
    t.Union([
      t.Boolean({ description: 'If true, support phrase matching. Default: false.' }),
      t.Null(),
    ]),
  ),
  stopwords: t.Optional(
    t.Union([StopwordsInterfaceSchema, t.Unknown()], {
      description:
        'Ignore this set of tokens. Can select from predefined languages and/or provide a custom set.',
    }),
  ),
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  stemmer: t.Optional(
    t.Union([StemmingAlgorithmSchema, t.Unknown()], {
      description: 'Algorithm for stemming. Default: disabled.',
    }),
  ),
  enable_hnsw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
      }),
      t.Null(),
    ]),
  ),
  scoring: t.Optional(
    t.Union([TextScoringInterfaceSchema, t.Unknown()], {
      description:
        'Enable ranking points by BM25 over this field; `true` for the defaults. Changing it rebuilds the index. Default: disabled.',
    }),
  ),
  nested: t.Optional(
    t.Union([
      t.String({
        description:
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].title`. The field must be inside the array's elements. Every query on the field, not only nested filters, treats each element as its own document: a condition matches a point when a single element matches it, and BM25 scores elements separately. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
      }),
      t.Null(),
    ]),
  ),
})

export const BoolIndexTypeSchema = t.Literal('bool')

export const BoolIndexParamsSchema = t.Object({
  type: BoolIndexTypeSchema,
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
      }),
      t.Null(),
    ]),
  ),
  nested: t.Optional(
    t.Union([
      t.String({
        description:
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
      }),
      t.Null(),
    ]),
  ),
})

export const DatetimeIndexTypeSchema = t.Literal('datetime')

export const DatetimeIndexParamsSchema = t.Object({
  type: DatetimeIndexTypeSchema,
  is_principal: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
      }),
      t.Null(),
    ]),
  ),
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
      }),
      t.Null(),
    ]),
  ),
  nested: t.Optional(
    t.Union([
      t.String({
        description:
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
      }),
      t.Null(),
    ]),
  ),
})

export const UuidIndexTypeSchema = t.Literal('uuid')

export const UuidIndexParamsSchema = t.Object({
  type: UuidIndexTypeSchema,
  is_tenant: t.Optional(
    t.Union([t.Boolean({ description: 'If true - used for tenant optimization.' }), t.Null()]),
  ),
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    }),
  ),
  enable_hnsw: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
      }),
      t.Null(),
    ]),
  ),
  nested: t.Optional(
    t.Union([
      t.String({
        description:
          "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
      }),
      t.Null(),
    ]),
  ),
})

export const PayloadSchemaParamsSchema = t.Union(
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
  { description: 'Payload type with parameters' },
)

export const PayloadIndexInfoSchema = t.Object(
  {
    data_type: PayloadSchemaTypeSchema,
    params: t.Optional(t.Union([PayloadSchemaParamsSchema, t.Unknown()])),
    points: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of points indexed with this index',
    }),
  },
  { description: 'Display payload field type & index information' },
)

export const UpdateQueueInfoSchema = t.Object({
  length: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of elements in the queue',
  }),
  deferred_points: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
      }),
      t.Null(),
    ]),
  ),
})

export const CollectionInfoSchema = t.Object(
  {
    status: CollectionStatusSchema,
    optimizer_status: OptimizersStatusSchema,
    warnings: t.Optional(
      t.Array(CollectionWarningSchema, { description: 'Warnings related to the collection' }),
    ),
    indexed_vectors_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Approximate number of indexed vectors in the collection. Indexed vectors in large segments are faster to query, as it is stored in a specialized vector index.',
        }),
        t.Null(),
      ]),
    ),
    points_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Approximate number of points (vectors + payloads) in collection. Each point could be accessed by unique id.',
        }),
        t.Null(),
      ]),
    ),
    segments_count: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Number of segments in collection. Each segment has independent vector as payload indexes',
    }),
    config: CollectionConfigSchema,
    payload_schema: t.Record(t.String(), PayloadIndexInfoSchema, {
      description: 'Types of stored payload',
    }),
    update_queue: t.Optional(
      t.Union([UpdateQueueInfoSchema, t.Unknown()], { description: 'Update queue info' }),
    ),
    created_at: t.Optional(
      t.Union([
        t.Date({
          description:
            'Time of the collection creation. Absent for collections created before Qdrant started recording it.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Current statistics and configuration of the collection' },
)

export const ShardKeySchema = t.Union([
  t.String({ example: 'region_1' }),
  t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991, example: 12 }),
])

export const ShardKeyWithFallbackSchema = t.Object({
  target: ShardKeySchema,
  fallback: ShardKeySchema,
})

export const ShardKeySelectorSchema = t.Union([
  ShardKeySchema,
  t.Array(ShardKeySchema),
  ShardKeyWithFallbackSchema,
])

export const ExtendedPointIdSchema = t.Union(
  [
    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991, example: 42 }),
    t.String({ format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' }),
  ],
  { description: 'Type, used for specifying point ID in user interface' },
)

export const PayloadSelectorIncludeSchema = t.Object(
  { include: t.Array(t.String(), { description: 'Only include this payload keys' }) },
  { additionalProperties: false },
)

export const PayloadSelectorExcludeSchema = t.Object(
  { exclude: t.Array(t.String(), { description: 'Exclude this fields from returning payload' }) },
  { additionalProperties: false },
)

export const PayloadSelectorSchema = t.Union(
  [PayloadSelectorIncludeSchema, PayloadSelectorExcludeSchema],
  { description: 'Specifies how to treat payload selector' },
)

export const WithPayloadInterfaceSchema = t.Union(
  [
    t.Boolean({
      description: 'If `true` - return all payload, If `false` - do not return payload',
    }),
    t.Array(t.String(), { description: 'Specify which fields to return' }),
    PayloadSelectorSchema,
  ],
  { description: 'Options for specifying which payload to include or not' },
)

export const WithVectorSchema = t.Union(
  [
    t.Boolean({ description: 'If `true` - return all vector, If `false` - do not return vector' }),
    t.Array(t.String(), { description: 'Specify which vector to return' }),
  ],
  { description: 'Options for specifying which vector to include' },
)

export const PointRequestSchema = t.Object({
  shard_key: t.Optional(
    t.Union([ShardKeySelectorSchema, t.Unknown()], {
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    }),
  ),
  ids: t.Array(ExtendedPointIdSchema, { description: 'Look for points with ids' }),
  with_payload: t.Optional(
    t.Union([WithPayloadInterfaceSchema, t.Unknown()], {
      description: 'Select which payload to return with the response. Default is true.',
    }),
  ),
  with_vector: t.Optional(WithVectorSchema),
})

export const SparseVectorSchema = t.Object(
  {
    indices: t.Array(t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }), {
      description: 'Indices must be unique',
    }),
    values: t.Array(t.Number({ format: 'float' }), {
      description: 'Values and indices must be the same length',
    }),
  },
  { description: 'Sparse vector structure' },
)

export const VectorOutputSchema = t.Union(
  [
    t.Array(t.Number({ format: 'float' })),
    SparseVectorSchema,
    t.Array(t.Array(t.Number({ format: 'float' }))),
  ],
  { description: 'Vector Data stored in Point' },
)

export const VectorStructOutputSchema = t.Union(
  [
    t.Array(t.Number({ format: 'float' }), { example: [0.875, 0.140625, 0.897599995136261] }),
    t.Array(t.Array(t.Number({ format: 'float' })), {
      example: [
        [0.875, 0.140625, 0.11020000278949738],
        [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
        [0.6209999918937683, 0.42187801003456116, 0.9375],
      ],
    }),
    t.Record(t.String(), VectorOutputSchema, {
      example: { 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] },
    }),
  ],
  { description: 'Vector data stored in Point' },
)

export const OrderValueSchema = t.Union([
  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 42 }),
  t.Number({ format: 'double', example: 42.5 }),
])

export const RecordSchema = t.Object(
  {
    id: ExtendedPointIdSchema,
    payload: t.Optional(
      t.Union([PayloadSchema, t.Unknown()], {
        description: 'Payload - values assigned to the point',
      }),
    ),
    vector: t.Optional(
      t.Union([VectorStructOutputSchema, t.Unknown()], { description: 'Vector of the point' }),
    ),
    shard_key: t.Optional(t.Union([ShardKeySchema, t.Unknown()], { description: 'Shard Key' })),
    order_value: t.Optional(t.Union([OrderValueSchema, t.Unknown()])),
  },
  { description: 'Point data' },
)

export const ScoredPointSchema = t.Object(
  {
    id: ExtendedPointIdSchema,
    version: t.Integer({
      format: 'uint64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 3,
      description: 'Point version',
    }),
    score: t.Number({
      format: 'float',
      example: 0.75,
      description: 'Points vector distance to the query vector',
    }),
    payload: t.Optional(
      t.Union([PayloadSchema, t.Unknown()], {
        description: 'Payload - values assigned to the point',
      }),
    ),
    vector: t.Optional(
      t.Union([VectorStructOutputSchema, t.Unknown()], { description: 'Vector of the point' }),
    ),
    shard_key: t.Optional(t.Union([ShardKeySchema, t.Unknown()], { description: 'Shard Key' })),
    order_value: t.Optional(
      t.Union([OrderValueSchema, t.Unknown()], { description: 'Order-by value' }),
    ),
  },
  { description: 'Search result' },
)

export const UpdateStatusSchema = t.UnionEnum(['acknowledged', 'completed', 'wait_timeout'], {
  description:
    '`Acknowledged` - Request is saved to WAL and will be process in a queue. `Completed` - Request is completed, changes are actual. `WaitTimeout` - Request is waiting for timeout.',
  default: undefined,
})

export const UpdateResultSchema = t.Object({
  operation_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Sequential number of the operation',
      }),
      t.Null(),
    ]),
  ),
  status: UpdateStatusSchema,
})

export const ValueVariantsSchema = t.Union([
  t.String(),
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  t.Boolean(),
])

export const MatchValueSchema = t.Object(
  { value: ValueVariantsSchema },
  { description: 'Exact match of the given value' },
)

export const MatchTextSchema = t.Object(
  { text: t.String() },
  { description: 'Full-text match of the strings.' },
)

export const MatchTextAnySchema = t.Object(
  { text_any: t.String() },
  { description: 'Full-text match of at least one token of the string.' },
)

export const MatchPhraseSchema = t.Object(
  { phrase: t.String() },
  { description: 'Full-text phrase match of the string.' },
)

export const MatchPrefixSchema = t.Object(
  { prefix: t.String() },
  {
    description:
      'Match keyword values that start with the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword matching. Served efficiently by a keyword index created with the `prefix` option.',
  },
)

export const MatchSubstringSchema = t.Object(
  { substring: t.String() },
  {
    description:
      'Match keyword values that contain the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword and prefix matching. Served by a keyword index with the `prefix` option, through a scan of its key dictionary; without one, falls back to reading the payload.',
  },
)

export const AnyVariantsSchema = t.Union([
  t.Array(t.String(), { uniqueItems: true }),
  t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
])

export const MatchAnySchema = t.Object(
  { any: AnyVariantsSchema },
  { description: 'Exact match on any of the given values' },
)

export const MatchExceptSchema = t.Object(
  { except: AnyVariantsSchema },
  { description: 'Should have at least one value not matching the any given values' },
)

export const MatchSchema = t.Union(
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
  { description: 'Match filter request' },
)

export const RangeSchema = t.Object(
  {
    lt: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'point.key < range.lt' }), t.Null()]),
    ),
    gt: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'point.key > range.gt' }), t.Null()]),
    ),
    gte: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'point.key >= range.gte' }), t.Null()]),
    ),
    lte: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'point.key <= range.lte' }), t.Null()]),
    ),
  },
  { description: 'Range filter request' },
)

export const DatetimeRangeSchema = t.Object(
  {
    lt: t.Optional(t.Union([t.Date({ description: 'point.key < range.lt' }), t.Null()])),
    gt: t.Optional(t.Union([t.Date({ description: 'point.key > range.gt' }), t.Null()])),
    gte: t.Optional(t.Union([t.Date({ description: 'point.key >= range.gte' }), t.Null()])),
    lte: t.Optional(t.Union([t.Date({ description: 'point.key <= range.lte' }), t.Null()])),
  },
  { description: 'Range filter request' },
)

export const RangeInterfaceSchema = t.Union([RangeSchema, DatetimeRangeSchema])

export const GeoPointSchema = t.Object(
  { lon: t.Number({ format: 'double' }), lat: t.Number({ format: 'double' }) },
  { description: 'Geo point payload schema' },
)

export const GeoBoundingBoxSchema = t.Object(
  { top_left: GeoPointSchema, bottom_right: GeoPointSchema },
  {
    description:
      'Geo filter request\n\nMatches coordinates inside the rectangle, described by coordinates of lop-left and bottom-right edges',
  },
)

export const GeoRadiusSchema = t.Object(
  {
    center: GeoPointSchema,
    radius: t.Number({ format: 'double', description: 'Radius of the area in meters' }),
  },
  {
    description:
      'Geo filter request\n\nMatches coordinates inside the circle of `radius` and center with coordinates `center`',
  },
)

export const GeoLineStringSchema = t.Object(
  { points: t.Array(GeoPointSchema) },
  { description: 'Ordered sequence of GeoPoints representing the line' },
)

export const GeoPolygonSchema = t.Object(
  {
    exterior: GeoLineStringSchema,
    interiors: t.Optional(
      t.Union([
        t.Array(GeoLineStringSchema, {
          description:
            'Interior lines (if present) bound holes within the surface each GeoLineString must consist of a minimum of 4 points, and the first and last points must be the same.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Geo filter request\n\nMatches coordinates inside the polygon, defined by `exterior` and `interiors`',
  },
)

export const ValuesCountSchema = t.Object(
  {
    lt: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'point.key.length() < values_count.lt',
        }),
        t.Null(),
      ]),
    ),
    gt: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'point.key.length() > values_count.gt',
        }),
        t.Null(),
      ]),
    ),
    gte: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'point.key.length() >= values_count.gte',
        }),
        t.Null(),
      ]),
    ),
    lte: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'point.key.length() <= values_count.lte',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Values count filter request' },
)

export const FieldConditionSchema = t.Object(
  {
    key: t.String({ description: 'Payload key' }),
    match: t.Optional(
      t.Union([MatchSchema, t.Unknown()], {
        description: 'Check if point has field with a given value',
      }),
    ),
    range: t.Optional(
      t.Union([RangeInterfaceSchema, t.Unknown()], {
        description: 'Check if points value lies in a given range',
      }),
    ),
    geo_bounding_box: t.Optional(
      t.Union([GeoBoundingBoxSchema, t.Unknown()], {
        description: 'Check if points geolocation lies in a given area',
      }),
    ),
    geo_radius: t.Optional(
      t.Union([GeoRadiusSchema, t.Unknown()], {
        description: 'Check if geo point is within a given radius',
      }),
    ),
    geo_polygon: t.Optional(
      t.Union([GeoPolygonSchema, t.Unknown()], {
        description: 'Check if geo point is within a given polygon',
      }),
    ),
    values_count: t.Optional(
      t.Union([ValuesCountSchema, t.Unknown()], {
        description: 'Check number of values of the field',
      }),
    ),
    is_empty: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Check that the field is empty, alternative syntax for `is_empty: "field_name"`',
        }),
        t.Null(),
      ]),
    ),
    is_null: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Check that the field is null, alternative syntax for `is_null: "field_name"`',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'All possible payload filtering conditions' },
)

export const PayloadFieldSchema = t.Object(
  { key: t.String({ description: 'Payload field name' }) },
  { description: 'Payload field' },
)

export const IsEmptyConditionSchema = t.Object(
  { is_empty: PayloadFieldSchema },
  { description: 'Select points with empty payload for a specified field' },
)

export const IsNullConditionSchema = t.Object(
  { is_null: PayloadFieldSchema },
  { description: 'Select points with null payload for a specified field' },
)

export const HasIdConditionSchema = t.Object(
  { has_id: t.Array(ExtendedPointIdSchema, { uniqueItems: true }) },
  { description: 'ID-based filtering condition' },
)

export const HasVectorConditionSchema = t.Object(
  { has_vector: t.String() },
  { description: 'Filter points which have specific vector assigned' },
)

export const SliceSchema = t.Object(
  {
    total: t.Integer({
      format: 'uint32',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Total number of disjoint slices the id space is split into',
    }),
    index: t.Integer({
      format: 'uint32',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Which slice to select, must be in `0..total`',
    }),
  },
  {
    description:
      'One of `total` disjoint deterministic slices of the id space.\n\nA point belongs to the slice iff `hash(id) % total == index`, where `hash` is SipHash-2-4 with a zero key over the canonical id bytes: 8 little-endian bytes for numeric ids, the 16 RFC 4122 bytes for UUIDs. For a fixed `total`, slices `0..total` are disjoint and together cover all points; membership is uniform regardless of the id scheme and stable across queries, segments, platforms and Qdrant versions.\n\nSlices with different `total` values are correlated (same hash, no salt): e.g. slice `0` of `total: 4` is a strict subset of slice `0` of `total: 2`. This keeps a smaller sample contained in a larger one.',
  },
)

export const SliceConditionSchema = t.Object(
  { slice: SliceSchema },
  {
    description:
      'Select points that fall into one of `total` disjoint deterministic slices of the id space, for parallel scans and reproducible sampling.',
  },
)

const MinShouldModule = t.Module({
  MinShould: t.Object({
    conditions: t.Array(t.Ref('Condition')),
    min_count: t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }),
  }),
  Nested: t.Object(
    { key: t.String(), filter: t.Ref('Filter') },
    { description: 'Select points with payload for a specified nested field' },
  ),
  NestedCondition: t.Object({ nested: t.Ref('Nested') }),
  Condition: t.Union([
    FieldConditionSchema,
    IsEmptyConditionSchema,
    IsNullConditionSchema,
    HasIdConditionSchema,
    HasVectorConditionSchema,
    SliceConditionSchema,
    t.Ref('NestedCondition'),
    t.Ref('Filter'),
  ]),
  Filter: t.Object(
    {
      should: t.Optional(
        t.Union([t.Ref('Condition'), t.Array(t.Ref('Condition')), t.Unknown()], {
          description: 'At least one of those conditions should match',
        }),
      ),
      min_should: t.Optional(
        t.Union([t.Ref('MinShould'), t.Unknown()], {
          description: 'At least minimum amount of given conditions should match',
        }),
      ),
      must: t.Optional(
        t.Union([t.Ref('Condition'), t.Array(t.Ref('Condition')), t.Unknown()], {
          description: 'All conditions must match',
        }),
      ),
      must_not: t.Optional(
        t.Union([t.Ref('Condition'), t.Array(t.Ref('Condition')), t.Unknown()], {
          description: 'All conditions must NOT match',
        }),
      ),
    },
    { additionalProperties: false },
  ),
})

export const MinShouldSchema = MinShouldModule.Import('MinShould')

export const NestedSchema = MinShouldModule.Import('Nested')

export const NestedConditionSchema = MinShouldModule.Import('NestedCondition')

export const ConditionSchema = MinShouldModule.Import('Condition')

export const FilterSchema = MinShouldModule.Import('Filter')

export const DirectionSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })

export const StartFromSchema = t.Union([
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  t.Number({ format: 'double' }),
  t.Date(),
])

export const OrderBySchema = t.Object({
  key: t.String({ description: 'Payload key to order by' }),
  direction: t.Optional(
    t.Union([DirectionSchema, t.Unknown()], {
      description: 'Direction of ordering: `asc` or `desc`. Default is ascending.',
    }),
  ),
  start_from: t.Optional(
    t.Union([StartFromSchema, t.Unknown()], {
      description:
        'Which payload value to start scrolling from. Default is the lowest value for `asc` and the highest for `desc`',
    }),
  ),
})

export const OrderByInterfaceSchema = t.Union([t.String(), OrderBySchema])

export const ScrollRequestSchema = t.Object(
  {
    shard_key: t.Optional(
      t.Union([ShardKeySelectorSchema, t.Unknown()], {
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      }),
    ),
    offset: t.Optional(
      t.Union([ExtendedPointIdSchema, t.Unknown()], {
        description: 'Start ID to read points from.',
      }),
    ),
    limit: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Page size. Default: 10',
        }),
        t.Null(),
      ]),
    ),
    filter: t.Optional(
      t.Union([FilterSchema, t.Unknown()], {
        description:
          'Look only for points which satisfies this conditions. If not provided - all points.',
      }),
    ),
    with_payload: t.Optional(
      t.Union([WithPayloadInterfaceSchema, t.Unknown()], {
        description: 'Select which payload to return with the response. Default is true.',
      }),
    ),
    with_vector: t.Optional(WithVectorSchema),
    order_by: t.Optional(
      t.Union([OrderByInterfaceSchema, t.Unknown()], {
        description: 'Order the records by a payload field.',
      }),
    ),
  },
  { description: 'Scroll request - paginate over all points which matches given condition' },
)

export const ScrollResultSchema = t.Object(
  {
    points: t.Array(RecordSchema, {
      example: [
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
      description: 'List of retrieved points',
    }),
    next_page_offset: t.Optional(
      t.Union([ExtendedPointIdSchema, t.Unknown()], {
        description: 'Offset which should be used to retrieve a next page result',
      }),
    ),
  },
  { description: 'Result of the points read request' },
)

export const WalConfigDiffSchema = t.Object({
  wal_capacity_mb: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Size of a single WAL segment in MB',
      }),
      t.Null(),
    ]),
  ),
  wal_segments_ahead: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of WAL segments to create ahead of actually used ones',
      }),
      t.Null(),
    ]),
  ),
  wal_retain_closed: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of closed WAL segments to retain',
      }),
      t.Null(),
    ]),
  ),
})

export const MaxOptimizationThreadsSettingSchema = t.Literal('auto')

export const MaxOptimizationThreadsSchema = t.Union([
  MaxOptimizationThreadsSettingSchema,
  t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
])

export const OptimizersConfigDiffSchema = t.Object({
  deleted_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
      }),
      t.Null(),
    ]),
  ),
  vacuum_min_vector_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 100,
        maximum: 9007199254740991,
        description:
          'The minimal number of vectors in a segment, required to perform segment optimization',
      }),
      t.Null(),
    ]),
  ),
  default_segment_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads If `default_segment_number = 0`, will be automatically selected by the number of available CPUs',
      }),
      t.Null(),
    ]),
  ),
  max_segment_size: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexation speed have more priority for your - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256',
      }),
      t.Null(),
    ]),
  ),
  memmap_threshold: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`.\n\nNote: 1Kb = 1 vector of size 256\n\nDeprecated since Qdrant 1.15.0',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  indexing_threshold: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 20,000, based on <https://github.com/google-research/google-research/blob/master/scann/docs/algorithms.md>.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
      }),
      t.Null(),
    ]),
  ),
  flush_interval_sec: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Minimum interval between forced flushes.',
      }),
      t.Null(),
    ]),
  ),
  max_optimization_threads: t.Optional(
    t.Union([MaxOptimizationThreadsSchema, t.Unknown()], {
      description:
        'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If "auto" - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
    }),
  ),
  prevent_unoptimized: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
})

export const StrictModeMultivectorSchema = t.Object({
  max_vectors: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max number of vectors in a multivector',
      }),
      t.Null(),
    ]),
  ),
})

export const StrictModeMultivectorConfigSchema = t.Record(t.String(), StrictModeMultivectorSchema)

export const StrictModeSparseSchema = t.Object({
  max_length: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max length of sparse vector',
      }),
      t.Null(),
    ]),
  ),
})

export const StrictModeSparseConfigSchema = t.Record(t.String(), StrictModeSparseSchema)

export const StrictModeConfigSchema = t.Object({
  enabled: t.Optional(
    t.Union([
      t.Boolean({ description: 'Whether strict mode is enabled for a collection or not.' }),
      t.Null(),
    ]),
  ),
  max_query_limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
      }),
      t.Null(),
    ]),
  ),
  max_timeout: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max allowed `timeout` parameter.',
      }),
      t.Null(),
    ]),
  ),
  unindexed_filtering_retrieve: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
      }),
      t.Null(),
    ]),
  ),
  unindexed_filtering_update: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
      }),
      t.Null(),
    ]),
  ),
  require_tenant_filter: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
      }),
      t.Null(),
    ]),
  ),
  search_max_hnsw_ef: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max HNSW ef value allowed in search parameters.',
      }),
      t.Null(),
    ]),
  ),
  search_allow_exact: t.Optional(
    t.Union([t.Boolean({ description: 'Whether exact search is allowed.' }), t.Null()]),
  ),
  search_max_oversampling: t.Optional(
    t.Union([
      t.Number({ format: 'double', description: 'Max oversampling value allowed in search.' }),
      t.Null(),
    ]),
  ),
  upsert_max_batchsize: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max batchsize when upserting',
      }),
      t.Null(),
    ]),
  ),
  search_max_batchsize: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max batchsize when searching',
      }),
      t.Null(),
    ]),
  ),
  max_collection_vector_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max size of a collections vector storage in bytes, ignoring replicas.',
      }),
      t.Null(),
    ]),
  ),
  read_rate_limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max number of read operations per minute per replica',
      }),
      t.Null(),
    ]),
  ),
  write_rate_limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max number of write operations per minute per replica',
      }),
      t.Null(),
    ]),
  ),
  max_collection_payload_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max size of a collections payload storage in bytes',
      }),
      t.Null(),
    ]),
  ),
  max_points_count: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max number of points estimated in a collection',
      }),
      t.Null(),
    ]),
  ),
  filter_max_conditions: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max conditions a filter can have.',
      }),
      t.Null(),
    ]),
  ),
  condition_max_size: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max size of a condition, eg. items in `MatchAny`.',
      }),
      t.Null(),
    ]),
  ),
  multivector_config: t.Optional(
    t.Union([StrictModeMultivectorConfigSchema, t.Unknown()], {
      description: 'Multivector strict mode configuration',
    }),
  ),
  sparse_config: t.Optional(
    t.Union([StrictModeSparseConfigSchema, t.Unknown()], {
      description: 'Sparse vector strict mode configuration',
    }),
  ),
  max_payload_index_count: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Max number of payload indexes in a collection',
      }),
      t.Null(),
    ]),
  ),
  max_resident_memory_percent: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint8',
        minimum: 1,
        maximum: 100,
        description:
          'Deprecated: use the node-wide quota config (`PUT /quotas`) instead, which caps the same resource for every collection. Scheduled for removal in 1.21.\n\nReject memory-consuming update operations (e.g. upsert, set payload) when the process resident memory exceeds this percentage of total system memory (or cgroup limit). Value in [1, 100]. Memory is a node-wide resource, so this only tightens the quota for one collection; it cannot lift it. Delete operations are not affected, so callers can still free memory.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
})

export const CreateCollectionSchema = t.Object(
  {
    vectors: t.Optional(VectorsConfigSchema),
    shard_number: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    sharding_method: t.Optional(
      t.Union([ShardingMethodSchema, t.Unknown()], {
        description:
          'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
        default: null,
      }),
    ),
    replication_factor: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Number of shards replicas. Default is 1 Minimum is 1',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    write_consistency_factor: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    on_disk_payload: t.Optional(
      t.Union([
        t.Boolean({
          description:
            "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
          default: null,
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    payload: t.Optional(
      t.Union([PayloadStorageParamsSchema, t.Unknown()], {
        description: 'Configuration of the payload storage',
        default: null,
      }),
    ),
    id_tracker: t.Optional(
      t.Union([IdTrackerParamsSchema, t.Unknown()], {
        description: 'Configuration of the point id tracker',
        default: null,
      }),
    ),
    hnsw_config: t.Optional(
      t.Union([HnswConfigDiffSchema, t.Unknown()], {
        description:
          'Custom params for HNSW index. If none - values from service configuration file are used.',
      }),
    ),
    wal_config: t.Optional(
      t.Union([WalConfigDiffSchema, t.Unknown()], {
        description:
          'Custom params for WAL. If none - values from service configuration file are used.',
      }),
    ),
    optimizers_config: t.Optional(
      t.Union([OptimizersConfigDiffSchema, t.Unknown()], {
        description:
          'Custom params for Optimizers.  If none - values from service configuration file are used.',
      }),
    ),
    quantization_config: t.Optional(
      t.Union([QuantizationConfigSchema, t.Unknown()], {
        description: 'Quantization parameters. If none - quantization is disabled.',
        default: null,
      }),
    ),
    sparse_vectors: t.Optional(
      t.Union([
        t.Record(t.String(), SparseVectorParamsSchema, {
          description: 'Sparse vector data config.',
        }),
        t.Null(),
      ]),
    ),
    strict_mode_config: t.Optional(
      t.Union([StrictModeConfigSchema, t.Unknown()], { description: 'Strict-mode config.' }),
    ),
    metadata: t.Optional(
      t.Union([PayloadSchema, t.Unknown()], {
        description:
          'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
      }),
    ),
  },
  { description: 'Operation for creating new collection and (optionally) specify index params' },
)

export const DisabledSchema = t.Literal('Disabled')

export const QuantizationConfigDiffSchema = t.Union([
  ScalarQuantizationSchema,
  ProductQuantizationSchema,
  BinaryQuantizationSchema,
  TurboQuantizationSchema,
  DisabledSchema,
])

export const VectorParamsDiffSchema = t.Object({
  hnsw_config: t.Optional(
    t.Union([HnswConfigDiffSchema, t.Unknown()], {
      description: 'Update params for HNSW index. If empty object - it will be unset.',
    }),
  ),
  quantization_config: t.Optional(
    t.Union([QuantizationConfigDiffSchema, t.Unknown()], {
      description: 'Update params for quantization. If none - it is left unchanged.',
    }),
  ),
  on_disk: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage.',
    }),
  ),
})

export const VectorsConfigDiffSchema = t.Record(t.String(), VectorParamsDiffSchema, {
  description:
    'Vector update params for multiple vectors\n\n{ "vector_name": { "hnsw_config": { "m": 8 } } }',
})

export const CollectionParamsDiffSchema = t.Object({
  replication_factor: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Number of replicas for each shard',
      }),
      t.Null(),
    ]),
  ),
  write_consistency_factor: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Minimal number successful responses from replicas to consider operation successful',
      }),
      t.Null(),
    ]),
  ),
  read_fan_out_factor: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Fan-out every read request to these many additional remote nodes (and return first available response)',
      }),
      t.Null(),
    ]),
  ),
  read_fan_out_delay_ms: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Delay in milliseconds before sending read requests to remote nodes',
      }),
      t.Null(),
    ]),
  ),
  on_disk_payload: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.",
        default: null,
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  payload: t.Optional(
    t.Union([PayloadStorageParamsSchema, t.Unknown()], {
      description: 'Update params of the payload storage. If none - it is left unchanged.',
    }),
  ),
  id_tracker: t.Optional(
    t.Union([IdTrackerParamsSchema, t.Unknown()], {
      description: 'Update params of the point id tracker. If none - it is left unchanged.',
    }),
  ),
})

export const SparseVectorsConfigSchema = t.Record(t.String(), SparseVectorParamsSchema)

export const UpdateCollectionSchema = t.Object(
  {
    vectors: t.Optional(
      t.Union([VectorsConfigDiffSchema, t.Unknown()], {
        description:
          'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
      }),
    ),
    optimizers_config: t.Optional(
      t.Union([OptimizersConfigDiffSchema, t.Unknown()], {
        description:
          'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
      }),
    ),
    params: t.Optional(
      t.Union([CollectionParamsDiffSchema, t.Unknown()], {
        description: 'Collection base params. If none - it is left unchanged.',
      }),
    ),
    hnsw_config: t.Optional(
      t.Union([HnswConfigDiffSchema, t.Unknown()], {
        description:
          'HNSW parameters to update for the collection index. If none - it is left unchanged.',
      }),
    ),
    quantization_config: t.Optional(
      t.Union([QuantizationConfigDiffSchema, t.Unknown()], {
        description: 'Quantization parameters to update. If none - it is left unchanged.',
        default: null,
      }),
    ),
    sparse_vectors: t.Optional(
      t.Union([SparseVectorsConfigSchema, t.Unknown()], {
        description: 'Map of sparse vector data parameters to update for each sparse vector.',
      }),
    ),
    strict_mode_config: t.Optional(t.Union([StrictModeConfigSchema, t.Unknown()])),
    metadata: t.Optional(
      t.Union([PayloadSchema, t.Unknown()], {
        description:
          'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
      }),
    ),
  },
  { description: 'Operation for updating parameters of the existing collection' },
)

export const CreateAliasSchema = t.Object(
  { collection_name: t.String(), alias_name: t.String() },
  {
    description:
      'Create alternative name for a collection. Collection will be available under both names for search, retrieve,',
  },
)

export const CreateAliasOperationSchema = t.Object({ create_alias: CreateAliasSchema })

export const DeleteAliasSchema = t.Object(
  { alias_name: t.String() },
  { description: 'Delete alias if exists' },
)

export const DeleteAliasOperationSchema = t.Object(
  { delete_alias: DeleteAliasSchema },
  { description: 'Delete alias if exists' },
)

export const RenameAliasSchema = t.Object(
  { old_alias_name: t.String(), new_alias_name: t.String() },
  { description: 'Change alias to a new one' },
)

export const RenameAliasOperationSchema = t.Object(
  { rename_alias: RenameAliasSchema },
  { description: 'Change alias to a new one' },
)

export const AliasOperationsSchema = t.Union(
  [CreateAliasOperationSchema, DeleteAliasOperationSchema, RenameAliasOperationSchema],
  { description: 'Group of all the possible operations related to collection aliases' },
)

export const ChangeAliasesOperationSchema = t.Object(
  { actions: t.Array(AliasOperationsSchema) },
  {
    description:
      'Operation for performing changes of collection aliases. Alias changes are atomic, meaning that no collection modifications can happen between alias operations.',
  },
)

export const PayloadFieldSchemaSchema = t.Union([
  PayloadSchemaTypeSchema,
  PayloadSchemaParamsSchema,
])

export const CreateFieldIndexSchema = t.Object({
  field_name: t.String(),
  field_schema: t.Optional(t.Union([PayloadFieldSchemaSchema, t.Unknown()])),
})

export const PointIdsListSchema = t.Object({
  points: t.Array(ExtendedPointIdSchema),
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
})

export const FilterSelectorSchema = t.Object({
  filter: FilterSchema,
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
})

export const PointsSelectorSchema = t.Union([PointIdsListSchema, FilterSelectorSchema])

export const Bm25ConfigSchema = t.Object(
  {
    k: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Controls term frequency saturation. Higher values mean term frequency has more impact. Default is 1.2',
        default: 1.2,
      }),
    ),
    b: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Controls document length normalization. Ranges from 0 (no normalization) to 1 (full normalization). Higher values mean longer documents have less impact. Default is 0.75.',
        default: 0.75,
      }),
    ),
    avg_len: t.Optional(
      t.Number({
        format: 'double',
        description: 'Expected average document length in the collection. Default is 256.',
        default: 256,
      }),
    ),
    tokenizer: t.Optional(TokenizerTypeSchema),
    language: t.Optional(
      t.Union([
        t.String({
          description:
            'Defines which language to use for text preprocessing. This parameter is used to construct default stopwords filter and stemmer. To disable language-specific processing, set `stemmer` to `{"type": "none"}` and configure an empty stopword set. The legacy `"language": "none"` hack is deprecated and may be rejected in a future release. If not specified, English is assumed.',
        }),
        t.Null(),
      ]),
    ),
    lowercase: t.Optional(
      t.Union([
        t.Boolean({ description: 'Lowercase the text before tokenization. Default is `true`.' }),
        t.Null(),
      ]),
    ),
    ascii_folding: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default is `false`.',
        }),
        t.Null(),
      ]),
    ),
    stopwords: t.Optional(
      t.Union([StopwordsInterfaceSchema, t.Unknown()], {
        description:
          'Configuration of the stopwords filter. Supports list of pre-defined languages and custom stopwords. Default: initialized for specified `language` or English if not specified.',
      }),
    ),
    stemmer: t.Optional(
      t.Union([StemmingAlgorithmSchema, t.Unknown()], {
        description:
          'Configuration of the stemmer. Processes tokens to their root form. Default: initialized Snowball stemmer for specified `language` or English if not specified.',
      }),
    ),
    min_token_len: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Minimum token length to keep. If token is shorter than this, it will be discarded. Default is `None`, which means no minimum length.',
        }),
        t.Null(),
      ]),
    ),
    max_token_len: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Maximum token length to keep. If token is longer than this, it will be discarded. Default is `None`, which means no maximum length.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Configuration of the local bm25 models.' },
)

export const DocumentOptionsSchema = t.Union([t.Object({}), Bm25ConfigSchema], {
  description:
    'Option variants for text documents. Ether general-purpose options or BM25-specific options. BM25-specific will only take effect if the `qdrant/bm25` is specified as a model.',
})

export const DocumentSchema = t.Object(
  {
    text: t.String({
      example: 'This is a document text',
      description:
        'Text of the document. This field will be used as input for the embedding model.',
    }),
    model: t.String({
      minLength: 1,
      example: 'jinaai/jina-embeddings-v2-base-en',
      description:
        'Name of the model used to generate the vector. List of available models depends on a provider.',
    }),
    options: t.Optional(
      t.Union([DocumentOptionsSchema, t.Unknown()], {
        description:
          'Additional options for the model, will be passed to the inference service as-is. See model cards for available options.',
      }),
    ),
  },
  {
    description:
      'WARN: Work-in-progress, unimplemented\n\nText document for embedding. Requires inference infrastructure, unimplemented.',
  },
)

export const ImageSchema = t.Object(
  {
    image: t.Unknown(),
    model: t.String({
      minLength: 1,
      example: 'Qdrant/clip-ViT-B-32-vision',
      description:
        'Name of the model used to generate the vector. List of available models depends on a provider.',
    }),
    options: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'Parameters for the model Values of the parameters are model-specific' },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'WARN: Work-in-progress, unimplemented\n\nImage object for embedding. Requires inference infrastructure, unimplemented.',
  },
)

export const InferenceObjectSchema = t.Object(
  {
    object: t.Unknown(),
    model: t.String({
      minLength: 1,
      example: 'jinaai/jina-embeddings-v2-base-en',
      description:
        'Name of the model used to generate the vector. List of available models depends on a provider.',
    }),
    options: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'Parameters for the model Values of the parameters are model-specific' },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'WARN: Work-in-progress, unimplemented\n\nCustom object for embedding. Requires inference infrastructure, unimplemented.',
  },
)

export const VectorSchema = t.Union(
  [
    t.Array(t.Number({ format: 'float' })),
    SparseVectorSchema,
    t.Array(t.Array(t.Number({ format: 'float' }))),
    DocumentSchema,
    ImageSchema,
    InferenceObjectSchema,
  ],
  {
    description:
      'Vector Data Vectors can be described directly with values Or specified with source "objects" for inference',
  },
)

export const BatchVectorStructSchema = t.Union([
  t.Array(t.Array(t.Number({ format: 'float' }))),
  t.Array(t.Array(t.Array(t.Number({ format: 'float' })))),
  t.Record(t.String(), t.Array(VectorSchema)),
  t.Array(DocumentSchema),
  t.Array(ImageSchema),
  t.Array(InferenceObjectSchema),
])

export const BatchSchema = t.Object({
  ids: t.Array(ExtendedPointIdSchema),
  vectors: BatchVectorStructSchema,
  payloads: t.Optional(t.Union([t.Array(t.Union([PayloadSchema, t.Unknown()])), t.Null()])),
})

export const UpdateModeSchema = t.UnionEnum(['upsert', 'insert_only', 'update_only'], {
  description:
    'Defines the mode of the upsert operation\n\n* `upsert` - default mode, insert new points, update existing points * `insert_only` - only insert new points, do not update existing points * `update_only` - only update existing points, do not insert new points',
  default: undefined,
})

export const PointsBatchSchema = t.Object({
  batch: BatchSchema,
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
  update_filter: t.Optional(
    t.Union([FilterSchema, t.Unknown()], {
      description:
        "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
    }),
  ),
  update_mode: t.Optional(
    t.Union([UpdateModeSchema, t.Unknown()], {
      description: 'Mode of the upsert operation: insert_only, upsert (default), update_only',
    }),
  ),
})

export const VectorStructSchema = t.Union(
  [
    t.Array(t.Number({ format: 'float' }), { example: [0.875, 0.140625, 0.897599995136261] }),
    t.Array(t.Array(t.Number({ format: 'float' })), {
      example: [
        [0.875, 0.140625, 0.11020000278949738],
        [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
        [0.6209999918937683, 0.42187801003456116, 0.9375],
      ],
    }),
    t.Record(t.String(), VectorSchema, {
      example: { 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] },
    }),
    DocumentSchema,
    ImageSchema,
    InferenceObjectSchema,
  ],
  { description: 'Full vector data per point separator with single and multiple vector modes' },
)

export const PointStructSchema = t.Object({
  id: ExtendedPointIdSchema,
  vector: VectorStructSchema,
  payload: t.Optional(
    t.Union([PayloadSchema, t.Unknown()], { description: 'Payload values (optional)' }),
  ),
})

export const PointsListSchema = t.Object({
  points: t.Array(PointStructSchema),
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
  update_filter: t.Optional(
    t.Union([FilterSchema, t.Unknown()], {
      description:
        "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
    }),
  ),
  update_mode: t.Optional(
    t.Union([UpdateModeSchema, t.Unknown()], {
      description: 'Mode of the upsert operation: insert_only, upsert (default), update_only',
    }),
  ),
})

export const PointInsertOperationsSchema = t.Union([PointsBatchSchema, PointsListSchema])

export const SetPayloadSchema = t.Object(
  {
    payload: PayloadSchema,
    points: t.Optional(
      t.Union([
        t.Array(ExtendedPointIdSchema, {
          description: 'Assigns payload to each point in this list',
        }),
        t.Null(),
      ]),
    ),
    filter: t.Optional(
      t.Union([FilterSchema, t.Unknown()], {
        description: 'Assigns payload to each point that satisfy this filter condition',
      }),
    ),
    shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
    key: t.Optional(
      t.Union([
        t.String({
          description: 'Assigns payload to each point that satisfy this path of property',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description: 'This data structure is used in API interface and applied across multiple shards',
  },
)

export const DeletePayloadSchema = t.Object(
  {
    keys: t.Array(t.String(), { description: 'List of payload keys to remove from payload' }),
    points: t.Optional(
      t.Union([
        t.Array(ExtendedPointIdSchema, {
          description: 'Deletes values from each point in this list',
        }),
        t.Null(),
      ]),
    ),
    filter: t.Optional(
      t.Union([FilterSchema, t.Unknown()], {
        description: 'Deletes values from points that satisfy this filter condition',
      }),
    ),
    shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
  },
  {
    description: 'This data structure is used in API interface and applied across multiple shards',
  },
)

export const PeerInfoSchema = t.Object(
  { uri: t.String() },
  { description: 'Information of a peer in the cluster' },
)

export const StateRoleSchema = t.UnionEnum(['Follower', 'Candidate', 'Leader', 'PreCandidate'], {
  description: 'Role of the peer in the consensus',
  default: undefined,
})

export const RaftInfoSchema = t.Object(
  {
    term: t.Integer({
      format: 'uint64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Raft divides time into terms of arbitrary length, each beginning with an election. If a candidate wins the election, it remains the leader for the rest of the term. The term number increases monotonically. Each server stores the current term number which is also exchanged in every communication.',
    }),
    commit: t.Integer({
      format: 'uint64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'The index of the latest committed (finalized) operation that this peer is aware of.',
    }),
    pending_operations: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of consensus operations pending to be applied on this peer',
    }),
    leader: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Leader of the current term',
        }),
        t.Null(),
      ]),
    ),
    role: t.Optional(
      t.Union([StateRoleSchema, t.Unknown()], {
        description: 'Role of this peer in the current term',
      }),
    ),
    is_voter: t.Boolean({ description: 'Is this peer a voter or a learner' }),
  },
  { description: 'Summary information about the current raft state' },
)

export const ConsensusThreadStatusSchema = t.Union(
  [
    t.Object({ consensus_thread_status: t.Literal('working'), last_update: t.Date() }),
    t.Object({ consensus_thread_status: t.Literal('stopped') }),
    t.Object({ consensus_thread_status: t.Literal('stopped_with_err'), err: t.String() }),
  ],
  { description: 'Information about current consensus thread status' },
)

export const MessageSendErrorsSchema = t.Object(
  {
    count: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    latest_error: t.Optional(t.Union([t.String(), t.Null()])),
    latest_error_timestamp: t.Optional(
      t.Union([t.Date({ description: 'Timestamp of the latest error' }), t.Null()]),
    ),
  },
  { description: 'Message send failures for a particular peer' },
)

export const ClusterStatusSchema = t.Union(
  [
    t.Object({ status: t.Literal('disabled') }),
    t.Object(
      {
        status: t.Literal('enabled'),
        peer_id: t.Integer({
          format: 'uint64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'ID of this peer',
        }),
        peers: t.Record(t.String(), PeerInfoSchema, {
          description: 'Peers composition of the cluster with main information',
        }),
        raft_info: RaftInfoSchema,
        consensus_thread_status: ConsensusThreadStatusSchema,
        message_send_failures: t.Record(t.String(), MessageSendErrorsSchema, {
          description:
            'Consequent failures of message send operations in consensus by peer address. On the first success to send to that peer - entry is removed from this hashmap.',
        }),
      },
      { description: 'Description of enabled cluster' },
    ),
  ],
  { description: 'Information about current cluster status and structure' },
)

export const SnapshotDescriptionSchema = t.Object(
  {
    name: t.String(),
    creation_time: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
    checksum: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    example: {
      name: 'my-collection-3766212330831337-2024-07-22-08-31-55.snapshot',
      creation_time: '2022-08-04T10:49:10',
      size: 1000000,
      checksum: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
    },
  },
)

export const CountRequestSchema = t.Object(
  {
    shard_key: t.Optional(
      t.Union([ShardKeySelectorSchema, t.Unknown()], {
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      }),
    ),
    filter: t.Optional(
      t.Union([FilterSchema, t.Unknown()], {
        description: 'Look only for points which satisfies this conditions',
      }),
    ),
    exact: t.Optional(
      t.Boolean({
        description:
          'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
        default: true,
      }),
    ),
  },
  {
    description:
      'Count Request Counts the number of points which satisfy the given filter. If filter is not provided, the count of all points in the collection will be returned.',
  },
)

export const CountResultSchema = t.Object({
  count: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of points which satisfy the conditions',
  }),
})

export const ReplicaStateSchema = t.UnionEnum(
  [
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
  ],
  { description: 'State of the single shard within a replica set.', default: undefined },
)

export const LocalShardInfoSchema = t.Object({
  shard_id: t.Integer({
    format: 'uint32',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Local shard id',
  }),
  shard_key: t.Optional(
    t.Union([ShardKeySchema, t.Unknown()], { description: 'User-defined sharding key' }),
  ),
  points_count: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of points in the shard',
  }),
  state: ReplicaStateSchema,
})

export const RemoteShardInfoSchema = t.Object({
  shard_id: t.Integer({
    format: 'uint32',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Remote shard id',
  }),
  shard_key: t.Optional(
    t.Union([ShardKeySchema, t.Unknown()], { description: 'User-defined sharding key' }),
  ),
  peer_id: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Remote peer id',
  }),
  state: ReplicaStateSchema,
})

export const ShardTransferMethodSchema = t.UnionEnum(
  ['stream_records', 'snapshot', 'wal_delta', 'resharding_stream_records'],
  {
    description:
      'Methods for transferring a shard from one node to another.\n\n- `stream_records` - Stream all shard records in batches until the whole shard is transferred.\n\n- `snapshot` - Snapshot the shard, transfer and restore it on the receiver.\n\n- `wal_delta` - Attempt to transfer shard difference by WAL delta.\n\n- `resharding_stream_records` - Shard transfer for resharding: stream all records in batches until all points are transferred.',
    default: undefined,
  },
)

export const ShardTransferInfoSchema = t.Object({
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  to_shard_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Target shard ID if different than source shard ID\n\nUsed exclusively with `ReshardingStreamRecords` transfer method.',
      }),
      t.Null(),
    ]),
  ),
  from: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Source peer id',
  }),
  to: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Destination peer id',
  }),
  sync: t.Boolean({
    description:
      'If `true` transfer is a synchronization of a replicas If `false` transfer is a moving of a shard from one peer to another',
  }),
  method: t.Optional(t.Union([ShardTransferMethodSchema, t.Unknown()])),
  comment: t.Optional(
    t.Union([
      t.String({
        description:
          'A human-readable report of the transfer progress. Available only on the source peer, and on the target peer during snapshot recovery.',
      }),
      t.Null(),
    ]),
  ),
})

export const ReshardingDirectionSchema = t.UnionEnum(['up', 'down'], {
  description:
    'Resharding direction, scale up or down in number of shards\n\n- `up` - Scale up, add a new shard\n\n- `down` - Scale down, remove a shard',
  default: undefined,
})

export const ReshardingInfoSchema = t.Object({
  direction: ReshardingDirectionSchema,
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  shard_key: t.Optional(t.Union([ShardKeySchema, t.Unknown()])),
})

export const CollectionClusterInfoSchema = t.Object(
  {
    peer_id: t.Integer({
      format: 'uint64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'ID of this peer',
    }),
    shard_count: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total number of shards',
    }),
    local_shards: t.Array(LocalShardInfoSchema, { description: 'Local shards' }),
    remote_shards: t.Array(RemoteShardInfoSchema, { description: 'Remote shards' }),
    shard_transfers: t.Array(ShardTransferInfoSchema, { description: 'Shard transfers' }),
    resharding_operations: t.Optional(
      t.Union([t.Array(ReshardingInfoSchema, { description: 'Resharding operations' }), t.Null()]),
    ),
  },
  { description: 'Current clustering distribution for the collection' },
)

export const AppFeaturesTelemetrySchema = t.Object({
  debug: t.Boolean(),
  service_debug_feature: t.Boolean(),
  recovery_mode: t.Boolean(),
  gpu: t.Boolean(),
  rocksdb: t.Boolean(),
  staging: t.Boolean(),
})

export const FeatureFlagsSchema = t.Object({
  all: t.Optional(
    t.Boolean({
      description:
        'Magic feature flag that enables all features.\n\nNote that this will only be applied to all flags when passed into [`init_feature_flags`].',
      default: false,
    }),
  ),
  incremental_hnsw_building: t.Optional(
    t.Boolean({
      description: 'Use incremental HNSW building.\n\nEnabled by default in Qdrant 1.14.1.',
      default: true,
    }),
  ),
  appendable_quantization: t.Optional(
    t.Boolean({
      description:
        'Use appendable quantization in appendable plain segments.\n\nEnabled by default in Qdrant 1.16.0.',
      default: true,
    }),
  ),
  single_file_mmap_vector_storage: t.Optional(
    t.Boolean({
      description:
        'Use single-file mmap in-ram vector storage (InRamMmap)\n\nEnabled by default in Qdrant 1.18.3+',
      default: true,
    }),
  ),
  async_payload_storage: t.Optional(
    t.Boolean({
      description:
        'Allow the io_uring-based payload storage implementation. When disabled, io_uring payload storage is *never* used. When enabled, payload storage backend is decided based on `storage.performance.io_uring` option and payload storage type.',
      default: true,
    }),
  ),
  async_hnsw_graph: t.Optional(
    t.Boolean({
      description:
        'Allow the batched io_uring-based HNSW graph search. When disabled, the HNSW graph is *never* opened on io_uring. When enabled, the graph backend is decided based on `storage.performance.io_uring` option and links placement.',
      default: false,
    }),
  ),
  write_segment_manifest: t.Optional(
    t.Boolean({
      description:
        "Write a segment manifest (`segments_manifest.json`, next to the `segments/` directory) listing the shard's segments and their state, so out-of-process readers can discover segments without scanning the filesystem.",
      default: false,
    }),
  ),
  append_only_mutations: t.Optional(
    t.Boolean({
      description:
        'Build new segments in append-only mode: in-place point mutations become clone-and-tombstone appends instead. Intended for testing the append-only storage path.',
      default: false,
    }),
  ),
  compact_bitmask: t.Optional(
    t.Boolean({
      description:
        'Persist write-once bitmasks in the compact `StoredBitmask` format instead of raw dense bitslices. Only gates writing: both formats are always readable.',
      default: false,
    }),
  ),
  append_only_storages: t.Optional(
    t.Boolean({
      description:
        'Create Blobstore-backed storages (payload storage, appendable field indexes, sparse vectors) in the append-only Logstore mode. Gates creation only: an existing storage keeps its persisted mode, and both modes are always readable.\n\nImplies [`Self::append_only_mutations`], enforced by [`init_feature_flags`].',
      default: false,
    }),
  ),
  compact_logstore_tracker: t.Optional(
    t.Boolean({
      description:
        'In non-appendable segments built by the optimizer, store the tracker of an append-only payload storage in the compacted format: read into RAM whole on open instead of one lookup per value. Only has an effect together with [`Self::append_only_storages`]. Gates creation only: both formats are always readable.',
      default: false,
    }),
  ),
  transfer_raw_points: t.Optional(
    t.Boolean({
      description:
        'Transfer points as storage-native bytes (raw points), for every collection rather than only those whose vector storage would lose precision in a decode-encode round-trip (TurboQuant).\n\nRead on the sending side only, where the transfer batch is prepared: nodes accept raw points regardless.',
      default: true,
    }),
  ),
  transfer_raw_payloads: t.Optional(
    t.Boolean({
      description:
        'Send the payload of a raw point as the byte blob it is stored as, so the sending node does not parse it and neither node builds a protobuf value tree for it. The receiving node still parses the blob, once, when the operation is applied. Only has an effect on points transferred raw, see [`Self::transfer_raw_points`].\n\nRead on the sending side only: nodes accept raw payloads regardless.',
      default: true,
    }),
  ),
  combined_vector_storage: t.Optional(
    t.Boolean({
      description:
        'When `hnsw_config.inline_storage` enabled, use the `GraphInline` vector storage (aka inline-storage without standalone vector storage) for new segments.\n\nExisting `GraphInline` segments are always readable, regardless of this flag.',
      default: true,
    }),
  ),
  versioned_deletes: t.Optional(
    t.Boolean({
      description:
        'Record the version of every delete, in formats older readers cannot parse: versioned delete entries in appendable mappings logs, and a delete log next to the deleted mask of immutable segments, which takes their deletes in place of the mask. Followers use the versions to never apply the delete of a moved point before they see its new copy. Gates writing only: both formats are always read, and the deletes of an immutable segment are the union of its mask and its log.',
      default: false,
    }),
  ),
  pipnn_graph_building: t.Optional(
    t.Boolean({
      description:
        'Build the main HNSW graph of large segments with PiPNN instead of inserting point by point. When disabled, PiPNN is *never* used and graphs are built with HNSW, whatever the `indexing_algorithm` of the HNSW config. When enabled, the `auto` algorithm uses PiPNN where it applies: segments that are large enough, have no older graph to build from, and whose vectors support it. Only changes how graphs are built: the resulting graph has the same format either way.\n\nDisabled by default.',
      default: false,
    }),
  ),
  serverless_compatible: t.Optional(
    t.Boolean({
      description:
        'Serverless-compatible deployment mode. Implies [`Self::write_segment_manifest`], [`Self::append_only_mutations`], [`Self::compact_bitmask`], [`Self::append_only_storages`], [`Self::compact_logstore_tracker`] and [`Self::versioned_deletes`].\n\nNote that this will only be applied when passed into [`init_feature_flags`].',
      default: false,
    }),
  ),
})

export const LowMemoryModeSchema = t.Union(
  [
    t.Literal('disabled', {
      description: 'No special handling. Every component loads as persisted.',
    }),
    t.Literal('no_resident', {
      description:
        'Load RAM-friendly components as their on-disk variants where possible:\n\n* Quantization is loaded as if `always_ram = false`. * Payload field indexes are loaded as if `on_disk = true`. * Payload storage is loaded as the mmap variant (lazy populate).',
    }),
    t.Literal('no_populate', {
      description:
        'Same as [`LowMemoryMode::NoResident`], plus mmap page population is skipped on load (for original vectors, HNSW graph and payload storage).',
    }),
  ],
  {
    description:
      'Controls how segments are loaded on startup to reduce memory pressure.\n\nConfigured via `storage.low_memory_mode` in the configuration file.\n\nThis setting only affects *loading* — it never modifies the persisted configuration of any segment. The same data directory will behave differently depending on how this mode is set at startup, which makes it safe to toggle for recovery from out-of-memory crash loops.',
  },
)

export const HnswGlobalConfigSchema = t.Object({
  healing_threshold: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description:
        'Enable HNSW healing if the ratio of missing points is no more than this value. To disable healing completely, set this value to `0.0`.',
      default: 0.3,
    }),
  ),
})

export const ContainerRuntimeSchema = t.UnionEnum(['none', 'docker', 'kubernetes', 'other'], {
  description: 'Container runtime Qdrant is running under (`none` if bare metal).',
  default: undefined,
})

export const CpuEndianSchema = t.UnionEnum(['little', 'big', 'other'], { default: undefined })

export const GpuDeviceTelemetrySchema = t.Object({ name: t.String() })

export const RunningEnvironmentTelemetrySchema = t.Object({
  distribution: t.Optional(t.Union([t.String(), t.Null()])),
  distribution_version: t.Optional(t.Union([t.String(), t.Null()])),
  is_docker: t.Boolean(),
  container_runtime: ContainerRuntimeSchema,
  cores: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  cpu_cores_used: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description:
          'Average number of CPU cores used by this process over roughly the last two seconds. `None` on unsupported platforms, before two samples are collected, or on transient failures reading process CPU time.',
      }),
      t.Null(),
    ]),
  ),
  ram_size: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Effective total memory for this process in KiB (cgroup limit or host RAM).',
      }),
      t.Null(),
    ]),
  ),
  disk_size: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Size in KiB of the filesystem hosting Qdrant's /storage path (if not available, fallback to host disk size)",
      }),
      t.Null(),
    ]),
  ),
  cpu_flags: t.String(),
  cpu_endian: t.Optional(t.Union([CpuEndianSchema, t.Unknown()])),
  gpu_devices: t.Optional(t.Union([t.Array(GpuDeviceTelemetrySchema), t.Null()])),
})

export const AuditTelemetrySchema = t.Object({
  dir: t.String(),
  rotation: t.String(),
  max_log_files: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  trust_forwarded_headers: t.Boolean(),
  log_api: t.Boolean(),
  output: t.String(),
  dir_size_bytes: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const AppBuildTelemetrySchema = t.Object({
  name: t.String(),
  version: t.String(),
  features: t.Optional(t.Union([AppFeaturesTelemetrySchema, t.Unknown()])),
  runtime_features: t.Optional(t.Union([FeatureFlagsSchema, t.Unknown()])),
  low_memory_mode: t.Optional(t.Union([LowMemoryModeSchema, t.Unknown()])),
  hnsw_global_config: t.Optional(t.Union([HnswGlobalConfigSchema, t.Unknown()])),
  system: t.Optional(t.Union([RunningEnvironmentTelemetrySchema, t.Unknown()])),
  jwt_rbac: t.Optional(t.Union([t.Boolean(), t.Null()])),
  hide_jwt_dashboard: t.Optional(t.Union([t.Boolean(), t.Null()])),
  audit: t.Optional(t.Union([AuditTelemetrySchema, t.Unknown()])),
  startup: t.Date(),
})

export const CollectionConfigTelemetrySchema = t.Object({
  params: CollectionParamsSchema,
  hnsw_config: HnswConfigSchema,
  optimizer_config: OptimizersConfigSchema,
  wal_config: WalConfigSchema,
  quantization_config: t.Optional(
    t.Union([QuantizationConfigSchema, t.Unknown()], { default: null }),
  ),
  strict_mode_config: t.Optional(t.Union([StrictModeConfigOutputSchema, t.Unknown()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid', default: null }), t.Null()])),
  metadata: t.Optional(
    t.Union([PayloadSchema, t.Unknown()], {
      description: 'Arbitrary JSON metadata for the collection',
    }),
  ),
})

export const ShardStatusSchema = t.UnionEnum(['green', 'yellow', 'grey', 'red'], {
  description:
    "Current state of the shard (supports same states as the collection)\n\n`Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
  default: undefined,
})

export const SegmentTypeSchema = t.UnionEnum(['plain', 'indexed', 'special'], {
  description: 'Type of segment',
  default: undefined,
})

export const IoBackendSchema = t.UnionEnum(['mmap', 'io_uring'], {
  description:
    'Universal I/O backend that is used to read files.\n\nDecided when the component is opened based on `storage.performance.io_uring` option, component memory placement and kernel io_uring support.\n\nOptions:\n\n* `Mmap` - Reads are served by the page cache through a memory mapping.\n\n* `IoUring` - Reads are submitted to the kernel with io_uring.',
  default: undefined,
})

export const VectorDataInfoSchema = t.Object({
  num_vectors: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  num_indexed_vectors: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  num_deleted_vectors: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  io_backend: t.Optional(
    t.Union([IoBackendSchema, t.Unknown()], {
      description:
        'Universal I/O backend that this vector storage reads files with. Absent if vector storage does not support configurable backends or only supports a single backend type.',
    }),
  ),
})

export const SegmentInfoSchema = t.Object(
  {
    uuid: t.String({ format: 'uuid' }),
    segment_type: SegmentTypeSchema,
    num_vectors: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    num_points: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    num_deferred_points: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    num_deleted_deferred_points: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    num_indexed_vectors: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    num_deleted_vectors: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    vectors_size_bytes: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
    }),
    payloads_size_bytes: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'An estimation of the effective amount of bytes used for payloads',
    }),
    ram_usage_bytes: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    disk_usage_bytes: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
    is_appendable: t.Boolean(),
    index_schema: t.Record(t.String(), PayloadIndexInfoSchema),
    vector_data: t.Record(t.String(), VectorDataInfoSchema),
    payload_storage_io_backend: t.Optional(
      t.Union([IoBackendSchema, t.Unknown()], {
        description:
          'Universal I/O backend that payload storage reads files with. Absent if payload storage does not support configurable backends or only supports a single backend type.',
      }),
    ),
    deferred_internal_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Internal ID from which points are deferred (hidden from reads). Only set for appendable segments.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Aggregated information about segment' },
)

export const VectorStorageTypeSchema = t.Union(
  [
    t.Literal('Memory', {
      description:
        'Storage in memory (RAM)\n\nWill be very fast at the cost of consuming a lot of memory.',
    }),
    t.Literal('Mmap', {
      description:
        'Storage in mmap file, not appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
    }),
    t.Literal('ChunkedMmap', {
      description:
        'Storage in chunked mmap files, appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
    }),
    t.Literal('InRamChunkedMmap', {
      description:
        'Same as `ChunkedMmap`, but vectors are forced to be locked in RAM In this way we avoid cold requests to disk, but risk to run out of memory',
    }),
    t.Literal('InRamMmap', {
      description: 'Storage in a single mmap file, not appendable Pre-fetched into RAM on load',
    }),
    t.Literal('GraphInline', {
      description:
        'Vectors are inlined in the HNSW links file, not in a dedicated storage. Not appendable.',
    }),
  ],
  { description: 'Storage types for vectors' },
)

export const IndexesSchema = t.Union(
  [
    t.Object(
      { type: t.Literal('plain'), options: t.Object({}) },
      {
        description:
          'Do not use any index, scan whole vector collection during search. Guarantee 100% precision, but may be time consuming on large collections.',
      },
    ),
    t.Object(
      { type: t.Literal('hnsw'), options: HnswConfigSchema },
      {
        description:
          'Use filterable HNSW index for approximate search. Is very fast even on a very huge collections, but require additional space to store index and additional time to build it.',
      },
    ),
  ],
  { description: 'Vector index configuration' },
)

export const VectorStorageDatatypeSchema = t.UnionEnum(
  ['float32', 'float16', 'uint8', 'turbo4', 'turbo8', 'turbo16'],
  { description: 'Storage types for vectors', default: undefined },
)

export const VectorDataConfigSchema = t.Object(
  {
    size: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Size/dimensionality of the vectors used',
    }),
    distance: DistanceSchema,
    storage_type: VectorStorageTypeSchema,
    index: IndexesSchema,
    quantization_config: t.Optional(
      t.Union([QuantizationConfigSchema, t.Unknown()], {
        description: 'Vector specific quantization config that overrides collection config',
      }),
    ),
    multivector_config: t.Optional(
      t.Union([MultiVectorConfigSchema, t.Unknown()], {
        description: 'Vector specific configuration to enable multiple vectors per point',
      }),
    ),
    datatype: t.Optional(
      t.Union([VectorStorageDatatypeSchema, t.Unknown()], {
        description: 'Vector specific configuration to set specific storage element type',
      }),
    ),
  },
  { description: 'Config of single vector data storage' },
)

export const SparseIndexTypeSchema = t.Union(
  [
    t.Literal('MutableRam', { description: 'Mutable RAM sparse index' }),
    t.Literal('ImmutableRam', { description: 'Immutable RAM sparse index' }),
    t.Literal('Mmap', { description: 'Mmap sparse index' }),
  ],
  { description: 'Sparse index types' },
)

export const SparseIndexConfigSchema = t.Object(
  {
    full_scan_threshold: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
        }),
        t.Null(),
      ]),
    ),
    index_type: SparseIndexTypeSchema,
    datatype: t.Optional(
      t.Union([VectorStorageDatatypeSchema, t.Unknown()], {
        description: 'Datatype used to store weights in the index.',
      }),
    ),
    memory: t.Optional(
      t.Union([MemorySchema, t.Unknown()], {
        description:
          'Requested memory placement of the index.\n\nThe structural decision is carried by `index_type`; this field additionally distinguishes `cold` from `cached` for the mmap index variant.',
      }),
    ),
  },
  { description: 'Configuration for sparse inverted index.' },
)

export const SparseVectorStorageTypeSchema = t.Literal('mmap', {
  description: 'Storage in memory maps (gridstore storage)',
})

export const SparseVectorDataConfigSchema = t.Object(
  {
    index: SparseIndexConfigSchema,
    storage_type: t.Optional(SparseVectorStorageTypeSchema),
    modifier: t.Optional(
      t.Union([ModifierSchema, t.Unknown()], {
        description: 'Configures addition value modifications for sparse vectors. Default: none',
      }),
    ),
  },
  { description: 'Config of single sparse vector data storage' },
)

export const PayloadStorageTypeSchema = t.Union(
  [t.Object({ type: t.Literal('mmap') }), t.Object({ type: t.Literal('in_ram_mmap') })],
  { description: 'Type of payload storage' },
)

export const SegmentConfigSchema = t.Object({
  vector_data: t.Optional(t.Record(t.String(), VectorDataConfigSchema, { default: {} })),
  sparse_vector_data: t.Optional(t.Record(t.String(), SparseVectorDataConfigSchema)),
  payload_storage_type: PayloadStorageTypeSchema,
  id_tracker_memory: t.Optional(
    t.Union([MemorySchema, t.Unknown()], {
      description:
        'Memory placement of the id tracker in non-appendable segments. Unset means the deployment default: `cold` in serverless-compatible mode, `pinned` otherwise.',
    }),
  ),
})

export const OperationDurationStatisticsSchema = t.Object({
  count: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  fail_count: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  avg_duration_micros: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description:
          'The average time taken by 128 latest operations, calculated as a weighted mean.',
      }),
      t.Null(),
    ]),
  ),
  min_duration_micros: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description: 'The minimum duration of the operations across all the measurements.',
      }),
      t.Null(),
    ]),
  ),
  max_duration_micros: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description: 'The maximum duration of the operations across all the measurements.',
      }),
      t.Null(),
    ]),
  ),
  total_duration_micros: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The total duration of all operations in microseconds.',
      }),
      t.Null(),
    ]),
  ),
  last_responded: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const VectorIndexSearchesTelemetrySchema = t.Object({
  index_name: t.Optional(t.Union([t.String(), t.Null()])),
  unfiltered_plain: OperationDurationStatisticsSchema,
  unfiltered_hnsw: OperationDurationStatisticsSchema,
  unfiltered_sparse: OperationDurationStatisticsSchema,
  filtered_plain: OperationDurationStatisticsSchema,
  filtered_small_cardinality: OperationDurationStatisticsSchema,
  filtered_large_cardinality: OperationDurationStatisticsSchema,
  filtered_acorn: t.Optional(OperationDurationStatisticsSchema),
  filtered_exact: OperationDurationStatisticsSchema,
  filtered_sparse: OperationDurationStatisticsSchema,
  unfiltered_exact: OperationDurationStatisticsSchema,
})

export const PayloadIndexTelemetrySchema = t.Object({
  field_name: t.Optional(t.Union([t.String(), t.Null()])),
  index_type: t.String(),
  points_values_count: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'The amount of values indexed for all points.',
  }),
  points_count: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'The amount of points that have at least one value indexed.',
  }),
  histogram_bucket_size: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const SegmentTelemetrySchema = t.Object({
  info: SegmentInfoSchema,
  config: SegmentConfigSchema,
  vector_index_searches: t.Array(VectorIndexSearchesTelemetrySchema),
  payload_field_indices: t.Array(PayloadIndexTelemetrySchema),
})

export const TrackerStatusSchema = t.Union(
  [
    t.UnionEnum(['optimizing', 'done'], { default: undefined }),
    t.Object({ cancelled: t.String() }, { additionalProperties: false }),
    t.Object({ error: t.String() }, { additionalProperties: false }),
  ],
  { description: 'Represents the current state of the optimizer being tracked' },
)

export const TrackerTelemetrySchema = t.Object(
  {
    name: t.String({ description: 'Name of the optimizer' }),
    uuid: t.String({
      format: 'uuid',
      description: 'UUID of the upcoming segment being created by the optimizer',
    }),
    segment_ids: t.Array(t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), {
      description:
        'Internal segment IDs being optimized. These are local and in-memory, meaning that they can refer to different segments after a service restart.',
    }),
    segment_uuids: t.Array(t.String({ format: 'uuid' }), {
      description:
        'Segment UUIDs being optimized. Refers to same segments as in `segment_ids`, but trackable across restarts, and reflect their directory name.',
    }),
    status: TrackerStatusSchema,
    start_at: t.Date({ description: 'Start time of the optimizer' }),
    end_at: t.Optional(t.Union([t.Date({ description: 'End time of the optimizer' }), t.Null()])),
  },
  { description: 'Tracker object used in telemetry' },
)

export const OptimizerTelemetrySchema = t.Object({
  status: OptimizersStatusSchema,
  optimizations: OperationDurationStatisticsSchema,
  log: t.Optional(t.Union([t.Array(TrackerTelemetrySchema), t.Null()])),
})

export const ShardUpdateQueueInfoSchema = t.Object({
  length: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of elements in the queue',
  }),
  op_num: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'last operation number processed',
      }),
      t.Null(),
    ]),
  ),
  deferred_points: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
      }),
      t.Null(),
    ]),
  ),
})

export const LocalShardTelemetrySchema = t.Object({
  variant_name: t.Optional(t.Union([t.String(), t.Null()])),
  status: t.Optional(t.Union([ShardStatusSchema, t.Unknown()])),
  total_optimized_points: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Total number of optimized points since the last start.',
  }),
  vectors_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
      }),
      t.Null(),
    ]),
  ),
  payloads_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'An estimation of the effective amount of bytes used for payloads Do NOT rely on this number unless you know what you are doing',
      }),
      t.Null(),
    ]),
  ),
  num_points: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Sum of segment points This is an approximate number Do NOT rely on this number unless you know what you are doing',
      }),
      t.Null(),
    ]),
  ),
  num_vectors: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Sum of number of vectors in all segments This is an approximate number Do NOT rely on this number unless you know what you are doing',
      }),
      t.Null(),
    ]),
  ),
  num_vectors_by_name: t.Optional(
    t.Union([
      t.Record(t.String(), t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), {
        description:
          'Sum of number of vectors across all segments, grouped by their name. This is an approximate number. Do NOT rely on this number unless you know what you are doing',
      }),
      t.Null(),
    ]),
  ),
  segments: t.Optional(t.Union([t.Array(SegmentTelemetrySchema), t.Null()])),
  optimizations: t.Optional(t.Union([OptimizerTelemetrySchema, t.Unknown()])),
  async_scorer: t.Optional(t.Union([t.Boolean(), t.Null()])),
  indexed_only_excluded_vectors: t.Optional(
    t.Union([
      t.Record(t.String(), t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 })),
      t.Null(),
    ]),
  ),
  update_queue: t.Optional(
    t.Union([ShardUpdateQueueInfoSchema, t.Unknown()], { description: 'Update queue status' }),
  ),
})

export const RemoteShardTelemetrySchema = t.Object({
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  searches: t.Optional(t.Union([OperationDurationStatisticsSchema, t.Unknown()])),
  updates: t.Optional(t.Union([OperationDurationStatisticsSchema, t.Unknown()])),
})

export const PartialSnapshotTelemetrySchema = t.Object({
  ongoing_create_snapshot_requests: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
  }),
  is_recovering: t.Boolean(),
  recovery_timestamp: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
})

export const ReplicaSetTelemetrySchema = t.Object({
  id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  key: t.Optional(t.Union([ShardKeySchema, t.Unknown()])),
  local: t.Optional(t.Union([LocalShardTelemetrySchema, t.Unknown()])),
  remote: t.Array(RemoteShardTelemetrySchema),
  replicate_states: t.Record(t.String(), ReplicaStateSchema),
  partial_snapshot: t.Optional(t.Union([PartialSnapshotTelemetrySchema, t.Unknown()])),
})

export const ReshardingStageSchema = t.UnionEnum(
  ['migrating_points', 'read_hash_ring_committed', 'write_hash_ring_committed'],
  { description: 'Resharding stages', default: undefined },
)

export const ReshardingTelemetrySchema = t.Object({
  stage: ReshardingStageSchema,
  direction: ReshardingDirectionSchema,
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  shard_key: t.Optional(t.Union([ShardKeySchema, t.Unknown()])),
  uuid: t.String({ format: 'uuid' }),
})

export const ShardCleanStatusProgressTelemetrySchema = t.Object({
  deleted_points: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
})

export const ShardCleanStatusFailedTelemetrySchema = t.Object({ reason: t.String() })

export const ShardCleanStatusTelemetrySchema = t.Union([
  t.UnionEnum(['started', 'done', 'cancelled'], { default: undefined }),
  t.Object({ progress: ShardCleanStatusProgressTelemetrySchema }, { additionalProperties: false }),
  t.Object({ failed: ShardCleanStatusFailedTelemetrySchema }, { additionalProperties: false }),
])

export const CollectionTelemetrySchema = t.Object({
  id: t.String(),
  init_time_ms: t.Optional(
    t.Union([t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  config: t.Optional(t.Union([CollectionConfigTelemetrySchema, t.Unknown()])),
  shards: t.Optional(t.Union([t.Array(ReplicaSetTelemetrySchema), t.Null()])),
  transfers: t.Optional(t.Union([t.Array(ShardTransferInfoSchema), t.Null()])),
  resharding: t.Optional(t.Union([t.Array(ReshardingTelemetrySchema), t.Null()])),
  shard_clean_tasks: t.Optional(
    t.Union([t.Record(t.String(), ShardCleanStatusTelemetrySchema), t.Null()]),
  ),
})

export const CollectionsAggregatedTelemetrySchema = t.Object({
  vectors: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  optimizers_status: OptimizersStatusSchema,
  params: CollectionParamsSchema,
})

export const CollectionTelemetryEnumSchema = t.Union([
  CollectionTelemetrySchema,
  CollectionsAggregatedTelemetrySchema,
])

export const CollectionSnapshotTelemetrySchema = t.Object({
  id: t.String(),
  running_snapshots: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  running_snapshot_recovery: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  total_snapshot_creations: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const CollectionsTelemetrySchema = t.Object({
  number_of_collections: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  max_collections: t.Optional(
    t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  collections: t.Optional(t.Union([t.Array(CollectionTelemetryEnumSchema), t.Null()])),
  snapshots: t.Optional(t.Union([t.Array(CollectionSnapshotTelemetrySchema), t.Null()])),
})

export const ClusterStatusTelemetrySchema = t.Object({
  number_of_peers: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  term: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  commit: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  pending_operations: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  role: t.Optional(t.Union([StateRoleSchema, t.Unknown()])),
  is_voter: t.Boolean(),
  peer_id: t.Optional(
    t.Union([t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  consensus_thread_status: ConsensusThreadStatusSchema,
})

export const P2pConfigTelemetrySchema = t.Object({
  connection_pool_size: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
})

export const ConsensusConfigTelemetrySchema = t.Object({
  max_message_queue_size: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
  tick_period_ms: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  bootstrap_timeout_sec: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
})

export const ClusterConfigTelemetrySchema = t.Object({
  grpc_timeout_ms: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  p2p: P2pConfigTelemetrySchema,
  consensus: ConsensusConfigTelemetrySchema,
})

export const PeerMetadataSchema = t.Object(
  { version: t.String({ description: 'Peer Qdrant version' }) },
  { description: 'Metadata describing extra properties for each peer' },
)

export const ClusterTelemetrySchema = t.Object({
  enabled: t.Boolean(),
  status: t.Optional(t.Union([ClusterStatusTelemetrySchema, t.Unknown()])),
  config: t.Optional(t.Union([ClusterConfigTelemetrySchema, t.Unknown()])),
  peers: t.Optional(t.Union([t.Record(t.String(), PeerInfoSchema), t.Null()])),
  peer_metadata: t.Optional(t.Union([t.Record(t.String(), PeerMetadataSchema), t.Null()])),
  metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
  resharding_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
})

export const WebApiTelemetrySchema = t.Object({
  responses: t.Record(t.String(), t.Record(t.String(), OperationDurationStatisticsSchema)),
  per_collection_responses: t.Optional(
    t.Record(
      t.String(),
      t.Record(t.String(), t.Record(t.String(), OperationDurationStatisticsSchema)),
    ),
  ),
})

export const GrpcTelemetrySchema = t.Object({
  responses: t.Record(t.String(), t.Record(t.String(), OperationDurationStatisticsSchema)),
  per_collection_responses: t.Optional(
    t.Record(
      t.String(),
      t.Record(t.String(), t.Record(t.String(), OperationDurationStatisticsSchema)),
    ),
  ),
})

export const RequestsTelemetrySchema = t.Object({
  rest: WebApiTelemetrySchema,
  grpc: GrpcTelemetrySchema,
})

export const MemoryTelemetrySchema = t.Object({
  active_bytes: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Total number of bytes in active pages allocated by the application',
  }),
  allocated_bytes: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Total number of bytes allocated by the application',
  }),
  metadata_bytes: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Total number of bytes dedicated to metadata',
  }),
  resident_bytes: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Maximum number of bytes in physically resident data pages mapped',
  }),
  retained_bytes: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Total number of bytes in virtual memory mappings',
  }),
})

export const HardwareUsageSchema = t.Object(
  {
    cpu: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    payload_io_read: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    payload_io_write: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    payload_index_io_read: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    payload_index_io_write: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    vector_io_read: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    vector_io_write: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    remote_io_cached_read: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    remote_io_non_cached_read: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    updated_bytes: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    updated_indexed_bytes: t.Optional(
      t.Union([t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  { description: 'Usage of the hardware resources, spent to process the request' },
)

export const HardwareTelemetrySchema = t.Object({
  collection_data: t.Record(t.String(), HardwareUsageSchema),
})

export const SearchThreadPoolTelemetrySchema = t.Object(
  {
    mode: t.String({ description: 'Currently active mode (`high_cpu` or `high_io`).' }),
    high_cpu_threads: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Blocking-thread count of the high-CPU runtime.',
    }),
    high_io_threads: t.Integer({
      format: 'uint',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Blocking-thread count of the high-IO runtime.',
    }),
  },
  {
    description:
      'Live snapshot of the adaptive search routing.\n\n`mode` is the runtime currently selected by [`SearchMode`]; `high_cpu_threads` and `high_io_threads` are the blocking-thread budgets of the two underlying runtimes that the adaptive handle routes between.',
  },
)

export const QuotaConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether the limits below are enforced.', default: false }),
    ),
    max_resident_memory_percent: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint8',
          minimum: 1,
          maximum: 100,
          description:
            'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
        }),
        t.Null(),
      ]),
    ),
    max_disk_usage_percent: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint8',
          minimum: 1,
          maximum: 100,
          description:
            'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
        }),
        t.Null(),
      ]),
    ),
    release_margin_percent: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint8',
          minimum: 0,
          maximum: 100,
          description:
            'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Cluster-wide limits on node resources.\n\nAn unset limit means the corresponding resource is not capped. Limits are only enforced while `enabled` is true.',
  },
)

export const QuotaExceededSchema = t.Object(
  {
    resident_memory: t.Optional(t.Union([t.Boolean(), t.Null()])),
    disk_usage: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  {
    description:
      'Which of the enforced limits a node is currently refusing work over.\n\nReported per resource because they are freed by different actions: disk by deleting or optimizing, memory by unloading. A single flag would not say which one to go and fix.\n\n`true` outlasts the reading that caused it: a resource that reaches its limit stays flagged until it has fallen a margin below, so that one resting near the limit does not flip the node in and out of service. Expect to see it set while the reported utilization is already back under the configured limit.\n\nA field is `null` when the node is not enforcing that resource — the quota is disabled, no limit is set for it, or it cannot be measured here. That is deliberately distinct from `false`: a resource that can never trip must not be reported as one that is within its limits, or it invites an alert that can never fire.',
  },
)

export const QuotaTelemetrySchema = t.Object(
  { config: QuotaConfigSchema, exceeded: QuotaExceededSchema },
  {
    description:
      'What a node reports about the quota it is enforcing.\n\nCarries the verdict rather than the raw utilization, because the point of reporting it is to know whether this node is currently refusing writes — which depends on the limits as well as the readings.',
  },
)

export const TelemetryDataSchema = t.Object({
  id: t.String(),
  app: t.Optional(t.Union([AppBuildTelemetrySchema, t.Unknown()])),
  collections: CollectionsTelemetrySchema,
  cluster: t.Optional(t.Union([ClusterTelemetrySchema, t.Unknown()])),
  requests: t.Optional(t.Union([RequestsTelemetrySchema, t.Unknown()])),
  memory: t.Optional(t.Union([MemoryTelemetrySchema, t.Unknown()])),
  hardware: t.Optional(t.Union([HardwareTelemetrySchema, t.Unknown()])),
  search_pool: t.Optional(t.Union([SearchThreadPoolTelemetrySchema, t.Unknown()])),
  quota: t.Optional(
    t.Union([QuotaTelemetrySchema, t.Unknown()], {
      description:
        'Resource quota this node is enforcing, and whether it is currently over it. The config is whatever this node last persisted, so a peer that missed a consensus update reports what it is actually applying rather than what the cluster agreed on. Absent for a token without global access, which `GET /quotas` requires as well.',
    }),
  ),
})

export const MoveShardSchema = t.Object({
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  to_peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  from_peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  method: t.Optional(
    t.Union([ShardTransferMethodSchema, t.Unknown()], {
      description: 'Method for transferring the shard from one node to another',
    }),
  ),
})

export const MoveShardOperationSchema = t.Object({ move_shard: MoveShardSchema })

export const ReplicateShardSchema = t.Object({
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  to_peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  from_peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  method: t.Optional(
    t.Union([ShardTransferMethodSchema, t.Unknown()], {
      description: 'Method for transferring the shard from one node to another',
    }),
  ),
})

export const ReplicateShardOperationSchema = t.Object({ replicate_shard: ReplicateShardSchema })

export const AbortShardTransferSchema = t.Object({
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  to_peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  from_peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
})

export const AbortTransferOperationSchema = t.Object({ abort_transfer: AbortShardTransferSchema })

export const ReplicaSchema = t.Object({
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
})

export const DropReplicaOperationSchema = t.Object({ drop_replica: ReplicaSchema })

export const CreateShardingKeySchema = t.Object({
  shard_key: ShardKeySchema,
  shards_number: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'How many shards to create for this key If not specified, will use the default value from config',
      }),
      t.Null(),
    ]),
  ),
  replication_factor: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'How many replicas to create for each shard If not specified, will use the default value from config',
      }),
      t.Null(),
    ]),
  ),
  placement: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }), {
        description:
          'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
      }),
      t.Null(),
    ]),
  ),
  initial_state: t.Optional(
    t.Union([ReplicaStateSchema, t.Unknown()], {
      description:
        'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
    }),
  ),
})

export const CreateShardingKeyOperationSchema = t.Object({
  create_sharding_key: CreateShardingKeySchema,
})

export const DropShardingKeySchema = t.Object({ shard_key: ShardKeySchema })

export const DropShardingKeyOperationSchema = t.Object({ drop_sharding_key: DropShardingKeySchema })

export const RestartTransferSchema = t.Object({
  shard_id: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
  from_peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  to_peer_id: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
  method: ShardTransferMethodSchema,
})

export const RestartTransferOperationSchema = t.Object({ restart_transfer: RestartTransferSchema })

export const StartReshardingSchema = t.Object({
  direction: ReshardingDirectionSchema,
  peer_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Peer to create the new shard on, or to migrate points away from when scaling down. If not specified, the least loaded peer is picked when scaling up, a peer holding the removed shard when scaling down.',
      }),
      t.Null(),
    ]),
  ),
  shard_key: t.Optional(
    t.Union([ShardKeySchema, t.Unknown()], {
      description:
        'Custom shard key to reshard, must already exist. If not specified, shards without a shard key are resharded.',
    }),
  ),
})

export const StartReshardingOperationSchema = t.Object({ start_resharding: StartReshardingSchema })

export const AbortReshardingSchema = t.Object({})

export const AbortReshardingOperationSchema = t.Object({ abort_resharding: AbortReshardingSchema })

export const ReplicatePointsSchema = t.Object({
  filter: t.Optional(t.Union([FilterSchema, t.Unknown()])),
  from_shard_key: ShardKeySchema,
  to_shard_key: ShardKeySchema,
})

export const ReplicatePointsOperationSchema = t.Object({ replicate_points: ReplicatePointsSchema })

export const ClusterOperationsSchema = t.Union([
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

export const SnapshotPrioritySchema = t.UnionEnum(['no_sync', 'snapshot', 'replica'], {
  description:
    'Defines source of truth for snapshot recovery:\n\n`NoSync` means - restore snapshot without *any* additional synchronization. `Snapshot` means - prefer snapshot data over the current state. `Replica` means - prefer existing data over the snapshot.',
  default: undefined,
})

export const SnapshotRecoverSchema = t.Object({
  location: t.String({
    format: 'uri',
    description:
      'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
  }),
  priority: t.Optional(
    t.Union([SnapshotPrioritySchema, t.Unknown()], {
      description:
        'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
      default: null,
    }),
  ),
  checksum: t.Optional(
    t.Union([
      t.String({
        description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  api_key: t.Optional(
    t.Union([
      t.String({
        description: 'Optional API key used when fetching the snapshot from a remote URL.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
})

export const AliasDescriptionSchema = t.Object(
  { alias_name: t.String(), collection_name: t.String() },
  { example: { alias_name: 'blogs-title', collection_name: 'arivx-title' } },
)

export const CollectionsAliasesResponseSchema = t.Object({
  aliases: t.Array(AliasDescriptionSchema),
})

export const WriteOrderingSchema = t.UnionEnum(['weak', 'medium', 'strong'], {
  description:
    'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
  default: undefined,
})

export const ReadConsistencyTypeSchema = t.UnionEnum(['majority', 'quorum', 'all'], {
  description:
    '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
  default: undefined,
})

export const ReadConsistencySchema = t.Union(
  [t.Integer({ format: 'uint', minimum: 1, maximum: 9007199254740991 }), ReadConsistencyTypeSchema],
  {
    description:
      'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
  },
)

export const PointVectorsSchema = t.Object({
  id: ExtendedPointIdSchema,
  vector: VectorStructSchema,
})

export const UpdateVectorsSchema = t.Object({
  points: t.Array(PointVectorsSchema, { minItems: 1, description: 'Points with named vectors' }),
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
  update_filter: t.Optional(t.Union([FilterSchema, t.Unknown()])),
})

export const DeleteVectorsSchema = t.Object({
  points: t.Optional(
    t.Union([
      t.Array(ExtendedPointIdSchema, {
        description: 'Deletes values from each point in this list',
      }),
      t.Null(),
    ]),
  ),
  filter: t.Optional(
    t.Union([FilterSchema, t.Unknown()], {
      description: 'Deletes values from points that satisfy this filter condition',
    }),
  ),
  vector: t.Array(t.String(), { minItems: 1, uniqueItems: true, description: 'Vector names' }),
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
})

export const GroupIdSchema = t.Union(
  [
    t.String(),
    t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ],
  { description: 'Value of the group_by key, shared across all the hits in the group' },
)

export const PointGroupSchema = t.Object({
  hits: t.Array(ScoredPointSchema, {
    description: 'Scored points that have the same value of the group_by key',
  }),
  id: GroupIdSchema,
  lookup: t.Optional(
    t.Union([RecordSchema, t.Unknown()], {
      description: 'Record that has been looked up using the group id',
    }),
  ),
})

export const GroupsResultSchema = t.Object({ groups: t.Array(PointGroupSchema) })

export const UpsertOperationSchema = t.Object({ upsert: PointInsertOperationsSchema })

export const DeleteOperationSchema = t.Object({ delete: PointsSelectorSchema })

export const SetPayloadOperationSchema = t.Object({ set_payload: SetPayloadSchema })

export const OverwritePayloadOperationSchema = t.Object({ overwrite_payload: SetPayloadSchema })

export const DeletePayloadOperationSchema = t.Object({ delete_payload: DeletePayloadSchema })

export const ClearPayloadOperationSchema = t.Object({ clear_payload: PointsSelectorSchema })

export const UpdateVectorsOperationSchema = t.Object({ update_vectors: UpdateVectorsSchema })

export const DeleteVectorsOperationSchema = t.Object({ delete_vectors: DeleteVectorsSchema })

export const UpdateOperationSchema = t.Union([
  UpsertOperationSchema,
  DeleteOperationSchema,
  SetPayloadOperationSchema,
  OverwritePayloadOperationSchema,
  DeletePayloadOperationSchema,
  ClearPayloadOperationSchema,
  UpdateVectorsOperationSchema,
  DeleteVectorsOperationSchema,
])

export const UpdateOperationsSchema = t.Object({ operations: t.Array(UpdateOperationSchema) })

export const ShardSnapshotLocationSchema = t.Union([t.String({ format: 'uri' }), t.String()])

export const ShardSnapshotRecoverSchema = t.Object({
  location: ShardSnapshotLocationSchema,
  priority: t.Optional(t.Union([SnapshotPrioritySchema, t.Unknown()], { default: null })),
  checksum: t.Optional(
    t.Union([
      t.String({
        description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  api_key: t.Optional(
    t.Union([
      t.String({
        description: 'Optional API key used when fetching the snapshot from a remote URL.',
        default: null,
      }),
      t.Null(),
    ]),
  ),
})

export const VersionInfoSchema = t.Object({
  title: t.String(),
  version: t.String(),
  commit: t.Optional(t.Union([t.String(), t.Null()])),
})

export const CollectionExistenceSchema = t.Object(
  { exists: t.Boolean() },
  { description: 'State of existence of a collection, true = exists, false = does not exist' },
)

export const VectorInputSchema = t.Union([
  t.Array(t.Number({ format: 'float' })),
  SparseVectorSchema,
  t.Array(t.Array(t.Number({ format: 'float' }))),
  ExtendedPointIdSchema,
  DocumentSchema,
  ImageSchema,
  InferenceObjectSchema,
])

export const MmrSchema = t.Object(
  {
    diversity: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          minimum: 0,
          maximum: 1,
          description:
            'Tunable parameter for the MMR algorithm. Determines the balance between diversity and relevance.\n\nA higher value favors diversity (dissimilarity to selected results), while a lower value favors relevance (similarity to the query vector).\n\nMust be in the range [0, 1]. Default value is 0.5.',
        }),
        t.Null(),
      ]),
    ),
    candidates_limit: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 0,
          maximum: 16384,
          description:
            'The maximum number of candidates to consider for re-ranking.\n\nIf not specified, the `limit` value is used.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Maximal Marginal Relevance (MMR) algorithm for re-ranking the points.' },
)

export const NearestQuerySchema = t.Object({
  nearest: VectorInputSchema,
  mmr: t.Optional(
    t.Union([MmrSchema, t.Unknown()], {
      description:
        'Perform MMR (Maximal Marginal Relevance) reranking after search, using the same vector in this query to calculate relevance.',
    }),
  ),
})

export const RecommendStrategySchema = t.UnionEnum(['average_vector', 'best_score', 'sum_scores'], {
  description:
    'How to use positive and negative examples to find the results, default is `average_vector`:\n\n* `average_vector` - Average positive and negative vectors and create a single query with the formula `query = avg_pos + avg_pos - avg_neg`. Then performs normal search.\n\n* `best_score` - Uses custom search objective. Each candidate is compared against all examples, its score is then chosen from the `max(max_pos_score, max_neg_score)`. If the `max_neg_score` is chosen then it is squared and negated, otherwise it is just the `max_pos_score`.\n\n* `sum_scores` - Uses custom search objective. Compares against all inputs, sums all the scores. Scores against positive vectors are added, against negatives are subtracted.',
  default: undefined,
})

export const RecommendInputSchema = t.Object({
  positive: t.Optional(
    t.Union([
      t.Array(VectorInputSchema, {
        description: 'Look for vectors closest to the vectors from these points',
      }),
      t.Null(),
    ]),
  ),
  negative: t.Optional(
    t.Union([
      t.Array(VectorInputSchema, {
        description: 'Try to avoid vectors like the vector from these points',
      }),
      t.Null(),
    ]),
  ),
  strategy: t.Optional(
    t.Union([RecommendStrategySchema, t.Unknown()], {
      description: 'How to use the provided vectors to find the results',
    }),
  ),
})

export const RecommendQuerySchema = t.Object({ recommend: RecommendInputSchema })

export const ContextPairSchema = t.Object({
  positive: VectorInputSchema,
  negative: VectorInputSchema,
})

export const DiscoverInputSchema = t.Object({
  target: VectorInputSchema,
  context: t.Union([ContextPairSchema, t.Array(ContextPairSchema), t.Unknown()], {
    description: 'Search space will be constrained by these pairs of vectors',
  }),
})

export const DiscoverQuerySchema = t.Object({ discover: DiscoverInputSchema })

export const ContextInputSchema = t.Union([
  ContextPairSchema,
  t.Array(ContextPairSchema),
  t.Unknown(),
])

export const ContextQuerySchema = t.Object({ context: ContextInputSchema })

export const OrderByQuerySchema = t.Object({ order_by: OrderByInterfaceSchema })

export const FusionSchema = t.UnionEnum(['rrf', 'dbsf'], {
  description:
    'Fusion algorithm allows to combine results of multiple prefetches.\n\nAvailable fusion algorithms:\n\n* `rrf` - Reciprocal Rank Fusion (with default parameters) * `dbsf` - Distribution-Based Score Fusion',
  default: undefined,
})

export const FusionQuerySchema = t.Object({ fusion: FusionSchema })

export const RrfSchema = t.Object(
  {
    k: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 1,
          maximum: 9007199254740991,
          description: 'K parameter for reciprocal rank fusion',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    weights: t.Optional(
      t.Union([
        t.Array(t.Number({ format: 'float' }), {
          description:
            'Weights for each prefetch source. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Parameters for Reciprocal Rank Fusion' },
)

export const RrfQuerySchema = t.Object({ rrf: RrfSchema })

export const DbsfSchema = t.Object(
  {
    weights: t.Optional(
      t.Union([
        t.Array(t.Number({ format: 'float' }), {
          description:
            'Weights for each prefetch source. Normalized scores of each prefetch are multiplied by its weight before being summed. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches. Weights must be non-negative.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Parameters for Distribution-Based Score Fusion' },
)

export const DbsfQuerySchema = t.Object({ dbsf: DbsfSchema })

export const GeoDistanceParamsSchema = t.Object({
  origin: GeoPointSchema,
  to: t.String({
    description:
      'Payload field with the destination geo point. If the field holds several geo points, the distance to the nearest one is used',
  }),
})

export const GeoDistanceSchema = t.Object({ geo_distance: GeoDistanceParamsSchema })

export const DatetimeExpressionSchema = t.Object({ datetime: t.String() })

export const DatetimeKeyExpressionSchema = t.Object({ datetime_key: t.String() })

const GaussDecayExpressionModule = t.Module({
  GaussDecayExpression: t.Object({ gauss_decay: t.Ref('DecayParamsExpression') }),
  ExpDecayExpression: t.Object({ exp_decay: t.Ref('DecayParamsExpression') }),
  DecayParamsExpression: t.Object({
    x: t.Ref('Expression'),
    target: t.Optional(
      t.Union([t.Ref('Expression'), t.Unknown()], {
        description: 'The target value to start decaying from. Defaults to 0.',
      }),
    ),
    scale: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          description:
            'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
        }),
        t.Null(),
      ]),
    ),
    midpoint: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          description:
            'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
        }),
        t.Null(),
      ]),
    ),
  }),
  LinDecayExpression: t.Object({ lin_decay: t.Ref('DecayParamsExpression') }),
  AcoshExpression: t.Object({ acosh: t.Ref('Expression') }),
  LnExpression: t.Object({ ln: t.Ref('Expression') }),
  Log10Expression: t.Object({ log10: t.Ref('Expression') }),
  ExpExpression: t.Object({ exp: t.Ref('Expression') }),
  PowParams: t.Object({ base: t.Ref('Expression'), exponent: t.Ref('Expression') }),
  PowExpression: t.Object({ pow: t.Ref('PowParams') }),
  SqrtExpression: t.Object({ sqrt: t.Ref('Expression') }),
  DivParams: t.Object({
    left: t.Ref('Expression'),
    right: t.Ref('Expression'),
    by_zero_default: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  }),
  DivExpression: t.Object({ div: t.Ref('DivParams') }),
  AbsExpression: t.Object({ abs: t.Ref('Expression') }),
  NegExpression: t.Object({ neg: t.Ref('Expression') }),
  MinExpression: t.Object(
    { min: t.Array(t.Ref('Expression')) },
    { description: 'Smallest of the given expressions. Requires at least one operand.' },
  ),
  MaxExpression: t.Object(
    { max: t.Array(t.Ref('Expression')) },
    { description: 'Largest of the given expressions. Requires at least one operand.' },
  ),
  SumExpression: t.Object({ sum: t.Array(t.Ref('Expression')) }),
  MultExpression: t.Object({ mult: t.Array(t.Ref('Expression')) }),
  Expression: t.Union([
    t.Number({ format: 'float' }),
    t.String(),
    ConditionSchema,
    GeoDistanceSchema,
    DatetimeExpressionSchema,
    DatetimeKeyExpressionSchema,
    t.Ref('MultExpression'),
    t.Ref('SumExpression'),
    t.Ref('MaxExpression'),
    t.Ref('MinExpression'),
    t.Ref('NegExpression'),
    t.Ref('AbsExpression'),
    t.Ref('DivExpression'),
    t.Ref('SqrtExpression'),
    t.Ref('PowExpression'),
    t.Ref('ExpExpression'),
    t.Ref('Log10Expression'),
    t.Ref('LnExpression'),
    t.Ref('AcoshExpression'),
    t.Ref('LinDecayExpression'),
    t.Ref('ExpDecayExpression'),
    t.Ref('GaussDecayExpression'),
  ]),
})

export const GaussDecayExpressionSchema = GaussDecayExpressionModule.Import('GaussDecayExpression')

export const ExpDecayExpressionSchema = GaussDecayExpressionModule.Import('ExpDecayExpression')

export const DecayParamsExpressionSchema =
  GaussDecayExpressionModule.Import('DecayParamsExpression')

export const LinDecayExpressionSchema = GaussDecayExpressionModule.Import('LinDecayExpression')

export const AcoshExpressionSchema = GaussDecayExpressionModule.Import('AcoshExpression')

export const LnExpressionSchema = GaussDecayExpressionModule.Import('LnExpression')

export const Log10ExpressionSchema = GaussDecayExpressionModule.Import('Log10Expression')

export const ExpExpressionSchema = GaussDecayExpressionModule.Import('ExpExpression')

export const PowParamsSchema = GaussDecayExpressionModule.Import('PowParams')

export const PowExpressionSchema = GaussDecayExpressionModule.Import('PowExpression')

export const SqrtExpressionSchema = GaussDecayExpressionModule.Import('SqrtExpression')

export const DivParamsSchema = GaussDecayExpressionModule.Import('DivParams')

export const DivExpressionSchema = GaussDecayExpressionModule.Import('DivExpression')

export const AbsExpressionSchema = GaussDecayExpressionModule.Import('AbsExpression')

export const NegExpressionSchema = GaussDecayExpressionModule.Import('NegExpression')

export const MinExpressionSchema = GaussDecayExpressionModule.Import('MinExpression')

export const MaxExpressionSchema = GaussDecayExpressionModule.Import('MaxExpression')

export const SumExpressionSchema = GaussDecayExpressionModule.Import('SumExpression')

export const MultExpressionSchema = GaussDecayExpressionModule.Import('MultExpression')

export const ExpressionSchema = GaussDecayExpressionModule.Import('Expression')

export const FormulaQuerySchema = t.Object({
  formula: ExpressionSchema,
  defaults: t.Optional(t.Object({}, { default: {} })),
})

export const SampleSchema = t.Literal('random')

export const SampleQuerySchema = t.Object({ sample: SampleSchema })

export const FeedbackItemSchema = t.Object({
  example: VectorInputSchema,
  score: t.Number({ format: 'float' }),
})

export const NaiveFeedbackStrategyParamsSchema = t.Object({
  a: t.Number({ format: 'float' }),
  b: t.Number({ format: 'float', minimum: 0 }),
  c: t.Number({ format: 'float' }),
})

export const NaiveFeedbackStrategySchema = t.Object({ naive: NaiveFeedbackStrategyParamsSchema })

export const FeedbackStrategySchema = NaiveFeedbackStrategySchema

export const RelevanceFeedbackInputSchema = t.Object({
  target: VectorInputSchema,
  feedback: t.Array(FeedbackItemSchema),
  strategy: FeedbackStrategySchema,
})

export const RelevanceFeedbackQuerySchema = t.Object({
  relevance_feedback: RelevanceFeedbackInputSchema,
})

export const Bm25ParamsSchema = t.Object({
  k: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: 0,
        description: 'Term frequency saturation. Default is 1.2.',
      }),
      t.Null(),
    ]),
  ),
  b: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        description: 'Document length normalization, from 0 (none) to 1 (full). Default is 0.75.',
      }),
      t.Null(),
    ]),
  ),
})

export const Bm25ScoringSchema = t.Object({ bm25: Bm25ParamsSchema })

export const TextQueryScoringSchema = Bm25ScoringSchema

export const TextQueryInputSchema = t.Object({
  query: t.String({ description: "Text to search for, tokenized by the field's text index." }),
  scoring: t.Optional(
    t.Union([TextQueryScoringSchema, t.Unknown()], {
      description:
        "Parameters of the scorer, keyed by its name. They must match the `scoring` type of the field's text index. If absent, the scorer runs with its defaults.",
    }),
  ),
})

export const TextInterfaceSchema = t.Union([t.String(), TextQueryInputSchema], {
  description: 'The text to search for, or the text with scorer parameters.',
})

export const TextQuerySchema = t.Object(
  { text: TextInterfaceSchema },
  {
    description:
      "Rank by BM25 over the text index of the payload field named by `using`, which must have `scoring` set. A point scores when it holds any of the query's terms: required or excluded terms belong in the request's `filter`.",
  },
)

export const QuerySchema = t.Union([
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

export const QueryInterfaceSchema = t.Union([VectorInputSchema, QuerySchema])

export const QuantizationSearchParamsSchema = t.Object(
  {
    ignore: t.Optional(
      t.Boolean({
        description: 'If true, quantized vectors are ignored. Default is false.',
        default: false,
      }),
    ),
    rescore: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If true, use original vectors to re-score top-k results. Might require more time in case if original vectors are stored on disk. If not set, qdrant decides automatically apply rescoring or not.',
        }),
        t.Null(),
      ]),
    ),
    oversampling: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 1,
          description:
            'Oversampling factor for quantization. Default is 1.0.\n\nDefines how many extra vectors should be preselected using quantized index, and then re-scored using original vectors.\n\nFor example, if `oversampling` is 2.4 and `limit` is 100, then 240 vectors will be preselected using quantized index, and then top-100 will be returned after re-scoring.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Additional parameters of the search' },
)

export const AcornSearchParamsSchema = t.Object(
  {
    enable: t.Optional(
      t.Boolean({
        description:
          'If true, then ACORN may be used for the HNSW search based on filters selectivity. Improves search recall for searches with multiple low-selectivity payload filters, at cost of performance.',
        default: false,
      }),
    ),
    max_selectivity: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            'Maximum selectivity of filters to enable ACORN.\n\nIf estimated filters selectivity is higher than this value, ACORN will not be used. Selectivity is estimated as: `estimated number of points satisfying the filters / total number of points`.\n\n0.0 for never, 1.0 for always. Default is 0.4.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'ACORN-related search parameters' },
)

export const IdfScopeSchema = t.Literal('global', {
  description: 'Named IDF scope without a corpus filter.',
})

export const IdfCorpusParamsSchema = t.Object(
  { corpus: FilterSchema },
  { description: 'IDF statistics computed over the points matching a corpus filter.' },
)

export const IdfParamsSchema = t.Union([IdfScopeSchema, IdfCorpusParamsSchema], {
  description:
    'Population over which IDF statistics are computed for scoring — the *IDF corpus*.\n\n- `"global"` — collection-wide statistics, same as omitting the parameter. - `{ "corpus": <filter> }` — document count and per-term document frequencies (and, for BM25 over a text index, the average document length) are computed over the points matching the corpus filter only. The corpus is independent of the retrieval filter and is usually broader than it.',
})

export const SearchParamsSchema = t.Object(
  {
    hnsw_ef: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'Params relevant to HNSW index Size of the beam in a beam-search. Larger the value - more accurate the result, more time required for search.',
        }),
        t.Null(),
      ]),
    ),
    exact: t.Optional(
      t.Boolean({
        description:
          'Search without approximation. If set to true, search may run long but with exact results. Cannot be used together with `max_sparse_dims`.',
        default: false,
      }),
    ),
    quantization: t.Optional(
      t.Union([QuantizationSearchParamsSchema, t.Unknown()], {
        description: 'Quantization params',
      }),
    ),
    indexed_only: t.Optional(
      t.Boolean({
        description:
          'If enabled, the engine will only perform search among indexed or small segments. Using this option prevents slow searches in case of delayed index, but does not guarantee that all uploaded vectors will be included in search results',
        default: false,
      }),
    ),
    acorn: t.Optional(
      t.Union([AcornSearchParamsSchema, t.Unknown()], { description: 'ACORN search params' }),
    ),
    idf: t.Optional(
      t.Union([IdfParamsSchema, t.Unknown()], {
        description:
          'Which population IDF statistics are computed over. By default (or with explicit `"global"`) statistics are collection-wide. Only applicable to sparse vectors with the IDF modifier enabled, and to BM25 over a text index.',
      }),
    ),
    max_sparse_dims: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 1,
          maximum: 9007199254740991,
          description:
            "Only applicable to sparse vectors. Keep only the provided number of dimensions from the query. Dimensions are selected by largest absolute weight. This parameter enables approximate sparse search (Qdrant's default is exact): use with caution. Cannot be used together with `exact`.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Additional parameters of the search' },
)

export const LookupLocationSchema = t.Object(
  {
    collection: t.String({ description: 'Name of the collection used for lookup' }),
    vector: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional name of the vector field within the collection. If not provided, the default vector field will be used.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    shard_key: t.Optional(
      t.Union([ShardKeySelectorSchema, t.Unknown()], {
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      }),
    ),
  },
  {
    description:
      'Defines a location to use for looking up the vector. Specifies collection and vector field name.',
  },
)

export const PrefetchSchema = t.Recursive((Self) =>
  t.Object({
    prefetch: t.Optional(
      t.Union([Self, t.Array(Self), t.Unknown()], {
        description:
          'Sub-requests to perform first. If present, the query will be performed on the results of the prefetches.',
        default: null,
      }),
    ),
    query: t.Optional(
      t.Union([QueryInterfaceSchema, t.Unknown()], {
        description:
          'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
      }),
    ),
    using: t.Optional(
      t.Union([
        t.String({
          description:
            'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        }),
        t.Null(),
      ]),
    ),
    filter: t.Optional(
      t.Union([FilterSchema, t.Unknown()], {
        description:
          'Filter conditions - return only those points that satisfy the specified conditions.',
      }),
    ),
    params: t.Optional(
      t.Union([SearchParamsSchema, t.Unknown()], {
        description: 'Search params for when there is no prefetch',
      }),
    ),
    score_threshold: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          description: 'Return points with scores better than this threshold.',
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint',
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Max number of points to return. Default is 10.',
        }),
        t.Null(),
      ]),
    ),
    lookup_from: t.Optional(
      t.Union([LookupLocationSchema, t.Unknown()], {
        description:
          "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
        default: null,
      }),
    ),
  }),
)

export const QueryRequestSchema = t.Object({
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
  prefetch: t.Optional(
    t.Union([PrefetchSchema, t.Array(PrefetchSchema), t.Unknown()], {
      description:
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
      default: null,
    }),
  ),
  query: t.Optional(
    t.Union([QueryInterfaceSchema, t.Unknown()], {
      description:
        'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    }),
  ),
  using: t.Optional(
    t.Union([
      t.String({
        description:
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
      }),
      t.Null(),
    ]),
  ),
  filter: t.Optional(
    t.Union([FilterSchema, t.Unknown()], {
      description:
        'Filter conditions - return only those points that satisfy the specified conditions.',
    }),
  ),
  params: t.Optional(
    t.Union([SearchParamsSchema, t.Unknown()], {
      description: 'Search params for when there is no prefetch',
    }),
  ),
  score_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description: 'Return points with scores better than this threshold.',
      }),
      t.Null(),
    ]),
  ),
  limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max number of points to return. Default is 10.',
      }),
      t.Null(),
    ]),
  ),
  offset: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Offset of the result. Skip this many points. Default is 0',
      }),
      t.Null(),
    ]),
  ),
  with_vector: t.Optional(
    t.Union([WithVectorSchema, t.Unknown()], {
      description:
        'Options for specifying which vectors to include into the response. Default is false.',
    }),
  ),
  with_payload: t.Optional(
    t.Union([WithPayloadInterfaceSchema, t.Unknown()], {
      description: 'Options for specifying which payload to include or not. Default is false.',
    }),
  ),
  lookup_from: t.Optional(
    t.Union([LookupLocationSchema, t.Unknown()], {
      description:
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
      default: null,
    }),
  ),
})

export const BatchErrorModeSchema = t.UnionEnum(['fail_batch', 'fail_query'], {
  description:
    'Defines how an error in one of the queries of a batch affects the whole batch\n\n* `fail_batch` - default, an error in any query fails the whole batch request * `fail_query` - an error caused by a query itself (e.g. a referenced point is not found) fails only that query. Its result is returned with empty `points` and the `error` field set, other queries are executed normally. Errors not related to a specific query (e.g. timeout, unavailable shards, strict mode) still fail the whole batch.',
  default: undefined,
})

export const QueryRequestBatchSchema = t.Object({
  searches: t.Array(QueryRequestSchema),
  on_error: t.Optional(
    t.Union([BatchErrorModeSchema, t.Unknown()], {
      description: 'What to do if one of the queries in the batch fails. Default: `fail_batch`',
    }),
  ),
})

export const QueryBatchErrorCodeSchema = t.UnionEnum(
  ['point_not_found', 'not_found', 'bad_request', 'other'],
  {
    description:
      'Category of an error of a single query in a batch\n\n* `point_not_found` - a point referenced by the query (e.g. as a recommend example) does not exist * `not_found` - some other object referenced by the query does not exist * `bad_request` - the query is invalid * `other` - any other error',
    default: undefined,
  },
)

export const QueryBatchErrorSchema = t.Object(
  {
    code: QueryBatchErrorCodeSchema,
    message: t.String({ description: 'Human-readable description of the error' }),
    point_id: t.Optional(
      t.Union([ExtendedPointIdSchema, t.Unknown()], {
        description: 'ID of the point which was not found, if `code` is `point_not_found`',
      }),
    ),
  },
  { description: 'Error of a single query in a batch' },
)

export const QueryResponseSchema = t.Object({
  points: t.Array(ScoredPointSchema),
  error: t.Optional(
    t.Union([QueryBatchErrorSchema, t.Unknown()], {
      description:
        'Error of this query, if it failed. Only set in batch responses requested with `on_error: fail_query`.',
    }),
  ),
})

export const WithLookupSchema = t.Object({
  collection: t.String({ description: 'Name of the collection to use for points lookup' }),
  with_payload: t.Optional(
    t.Union([WithPayloadInterfaceSchema, t.Unknown()], {
      description: 'Options for specifying which payload to include (or not)',
      default: true,
    }),
  ),
  with_vectors: t.Optional(
    t.Union([WithVectorSchema, t.Unknown()], {
      description: 'Options for specifying which vectors to include (or not)',
      default: null,
    }),
  ),
})

export const WithLookupInterfaceSchema = t.Union([t.String(), WithLookupSchema])

export const QueryGroupsRequestSchema = t.Object({
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
  prefetch: t.Optional(
    t.Union([PrefetchSchema, t.Array(PrefetchSchema), t.Unknown()], {
      description:
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
      default: null,
    }),
  ),
  query: t.Optional(
    t.Union([QueryInterfaceSchema, t.Unknown()], {
      description:
        'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    }),
  ),
  using: t.Optional(
    t.Union([
      t.String({
        description:
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
      }),
      t.Null(),
    ]),
  ),
  filter: t.Optional(
    t.Union([FilterSchema, t.Unknown()], {
      description:
        'Filter conditions - return only those points that satisfy the specified conditions.',
    }),
  ),
  params: t.Optional(
    t.Union([SearchParamsSchema, t.Unknown()], {
      description: 'Search params for when there is no prefetch',
    }),
  ),
  score_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        description: 'Return points with scores better than this threshold.',
      }),
      t.Null(),
    ]),
  ),
  with_vector: t.Optional(
    t.Union([WithVectorSchema, t.Unknown()], {
      description:
        'Options for specifying which vectors to include into the response. Default is false.',
    }),
  ),
  with_payload: t.Optional(
    t.Union([WithPayloadInterfaceSchema, t.Unknown()], {
      description: 'Options for specifying which payload to include or not. Default is false.',
    }),
  ),
  lookup_from: t.Optional(
    t.Union([LookupLocationSchema, t.Unknown()], {
      description:
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
      default: null,
    }),
  ),
  group_by: t.String({
    minLength: 1,
    description:
      'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
  }),
  group_size: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Maximum amount of points to return per group. Default is 3.',
      }),
      t.Null(),
    ]),
  ),
  limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Maximum amount of groups to return. Default is 10.',
      }),
      t.Null(),
    ]),
  ),
  with_lookup: t.Optional(
    t.Union([WithLookupInterfaceSchema, t.Unknown()], {
      description: 'Look for points in another collection using the group ids',
    }),
  ),
})

export const SearchMatrixRequestSchema = t.Object({
  shard_key: t.Optional(
    t.Union([ShardKeySelectorSchema, t.Unknown()], {
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    }),
  ),
  filter: t.Optional(
    t.Union([FilterSchema, t.Unknown()], {
      description: 'Look only for points which satisfies this conditions',
    }),
  ),
  sample: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 2,
        maximum: 9007199254740991,
        description: 'How many points to select and search within. Default is 10.',
      }),
      t.Null(),
    ]),
  ),
  limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'How many neighbours per sample to find. Default is 3.',
      }),
      t.Null(),
    ]),
  ),
  using: t.Optional(
    t.Union([
      t.String({
        description:
          'Define which vector name to use for querying. If missing, the default vector is used.',
      }),
      t.Null(),
    ]),
  ),
})

export const SearchMatrixOffsetsResponseSchema = t.Object({
  offsets_row: t.Array(t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }), {
    description: 'Row indices of the matrix',
  }),
  offsets_col: t.Array(t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }), {
    description: 'Column indices of the matrix',
  }),
  scores: t.Array(t.Number({ format: 'float' }), {
    description: 'Scores associated with matrix coordinates',
  }),
  ids: t.Array(ExtendedPointIdSchema, { description: 'Ids of the points in order' }),
})

export const SearchMatrixPairSchema = t.Object(
  { a: ExtendedPointIdSchema, b: ExtendedPointIdSchema, score: t.Number({ format: 'float' }) },
  { description: 'Pair of points (a, b) with score' },
)

export const SearchMatrixPairsResponseSchema = t.Object({
  pairs: t.Array(SearchMatrixPairSchema, { description: 'List of pairs of points with scores' }),
})

export const FacetRequestSchema = t.Object({
  shard_key: t.Optional(t.Union([ShardKeySelectorSchema, t.Unknown()])),
  key: t.String({ description: 'Payload key to use for faceting.' }),
  limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max number of hits to return. Default is 10.',
      }),
      t.Null(),
    ]),
  ),
  filter: t.Optional(
    t.Union([FilterSchema, t.Unknown()], {
      description: 'Filter conditions - only consider points that satisfy these conditions.',
    }),
  ),
  exact: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
      }),
      t.Null(),
    ]),
  ),
})

export const FacetValueSchema = t.Union([
  t.String(),
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  t.Boolean(),
])

export const FacetValueHitSchema = t.Object({
  value: FacetValueSchema,
  count: t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }),
})

export const FacetResponseSchema = t.Object({ hits: t.Array(FacetValueHitSchema) })

export const ModelUsageSchema = t.Object({
  tokens: t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }),
})

export const InferenceUsageSchema = t.Object({ models: t.Record(t.String(), ModelUsageSchema) })

export const UsageSchema = t.Object(
  {
    hardware: t.Optional(t.Union([HardwareUsageSchema, t.Unknown()])),
    inference: t.Optional(t.Union([InferenceUsageSchema, t.Unknown()])),
  },
  { description: 'Usage of the hardware resources, spent to process the request' },
)

export const ShardKeyDescriptionSchema = t.Object({ key: ShardKeySchema })

export const ShardKeysResponseSchema = t.Object({
  shard_keys: t.Optional(
    t.Union([
      t.Array(ShardKeyDescriptionSchema, {
        description: 'The existing shard keys. Only available when sharding method is `custom`',
      }),
      t.Null(),
    ]),
  ),
})

export const OptimizationsSummarySchema = t.Object({
  queued_optimizations: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description:
      'Number of pending optimizations in the queue. Each optimization will take one or more unoptimized segments and produce one optimized segment.',
  }),
  queued_segments: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of unoptimized segments in the queue.',
  }),
  queued_points: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of points in unoptimized segments in the queue.',
  }),
  idle_segments: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: "Number of segments that don't require optimization.",
  }),
})

export const OptimizationSegmentInfoSchema = t.Object({
  uuid: t.String({ format: 'uuid', description: 'Unique identifier of the segment.' }),
  points_count: t.Integer({
    format: 'uint',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of non-deleted points in the segment.',
  }),
})

export const ProgressTreeSchema = t.Recursive((Self) =>
  t.Object({
    name: t.String({ description: 'Name of the operation.' }),
    started_at: t.Optional(
      t.Union([t.Date({ description: 'When the operation started.' }), t.Null()]),
    ),
    finished_at: t.Optional(
      t.Union([t.Date({ description: 'When the operation finished.' }), t.Null()]),
    ),
    duration_sec: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'For finished operations, how long they took, in seconds.',
        }),
        t.Null(),
      ]),
    ),
    done: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Number of completed units of work, if applicable.',
        }),
        t.Null(),
      ]),
    ),
    total: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Total number of units of work, if applicable and known.',
        }),
        t.Null(),
      ]),
    ),
    children: t.Optional(t.Array(Self, { description: 'Child operations.' })),
  }),
)

export const OptimizationSchema = t.Object({
  uuid: t.String({
    format: 'uuid',
    description:
      'Unique identifier of the optimization process.\n\nAfter the optimization is complete, a new segment will be created with this UUID.',
  }),
  optimizer: t.String({ description: 'Name of the optimizer that performed this optimization.' }),
  status: TrackerStatusSchema,
  segments: t.Array(OptimizationSegmentInfoSchema, {
    description:
      'Segments being optimized.\n\nAfter the optimization is complete, these segments will be replaced by the new optimized segment.',
  }),
  progress: ProgressTreeSchema,
})

export const PendingOptimizationSchema = t.Object({
  optimizer: t.String({ description: 'Name of the optimizer that scheduled this optimization.' }),
  segments: t.Array(OptimizationSegmentInfoSchema, {
    description: 'Segments that will be optimized.',
  }),
})

export const OptimizationsResponseSchema = t.Object(
  {
    summary: OptimizationsSummarySchema,
    running: t.Array(OptimizationSchema, { description: 'Currently running optimizations.' }),
    queued: t.Optional(
      t.Union([
        t.Array(PendingOptimizationSchema, {
          description: 'An estimated queue of pending optimizations. Requires `?with=queued`.',
        }),
        t.Null(),
      ]),
    ),
    completed: t.Optional(
      t.Union([
        t.Array(OptimizationSchema, {
          description:
            'Completed optimizations. Requires `?with=completed`. Limited by `?completed_limit=N`.',
        }),
        t.Null(),
      ]),
    ),
    idle_segments: t.Optional(
      t.Union([
        t.Array(OptimizationSegmentInfoSchema, {
          description: "Segments that don't require optimization. Requires `?with=idle_segments`.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Optimizations progress for the collection' },
)

export const DistributedReplicaTelemetrySchema = t.Object({
  peer_id: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Peer ID hosting this replica',
  }),
  state: ReplicaStateSchema,
  status: t.Optional(t.Union([ShardStatusSchema, t.Unknown()], { description: 'Shard status' })),
  total_optimized_points: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Total optimized points',
      }),
      t.Null(),
    ]),
  ),
  vectors_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Estimated vectors size in bytes',
      }),
      t.Null(),
    ]),
  ),
  payloads_size_bytes: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Estimated payloads size in bytes',
      }),
      t.Null(),
    ]),
  ),
  num_points: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Approximate number of points',
      }),
      t.Null(),
    ]),
  ),
  num_vectors: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Approximate number of vectors',
      }),
      t.Null(),
    ]),
  ),
  num_vectors_by_name: t.Optional(
    t.Union([
      t.Record(t.String(), t.Integer({ format: 'uint', minimum: 0, maximum: 9007199254740991 }), {
        description: 'Approximate number of vectors by name',
      }),
      t.Null(),
    ]),
  ),
  shard_cleaning_status: t.Optional(
    t.Union([ShardCleanStatusTelemetrySchema, t.Unknown()], {
      description:
        'Shard cleaning task status. After a resharding, a cleanup task is performed to remove outdated points from this shard.',
    }),
  ),
  partial_snapshot: t.Optional(
    t.Union([PartialSnapshotTelemetrySchema, t.Unknown()], {
      description: 'Partial snapshot telemetry',
    }),
  ),
})

export const DistributedShardTelemetrySchema = t.Object({
  id: t.Integer({
    format: 'uint32',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Shard ID',
  }),
  key: t.Optional(t.Union([ShardKeySchema, t.Unknown()], { description: 'Optional shard key' })),
  replicas: t.Array(DistributedReplicaTelemetrySchema, { description: 'Replica information' }),
})

export const DistributedCollectionTelemetrySchema = t.Object({
  id: t.String({ description: 'Collection name' }),
  shards: t.Optional(
    t.Union([
      t.Array(DistributedShardTelemetrySchema, { description: 'Shards topology' }),
      t.Null(),
    ]),
  ),
  reshardings: t.Optional(
    t.Union([
      t.Array(ReshardingInfoSchema, { description: 'Ongoing resharding operations' }),
      t.Null(),
    ]),
  ),
  shard_transfers: t.Optional(
    t.Union([
      t.Array(ShardTransferInfoSchema, { description: 'Ongoing shard transfers' }),
      t.Null(),
    ]),
  ),
})

export const DistributedPeerDetailsSchema = t.Object({
  version: t.String({ description: 'Qdrant version' }),
  role: t.Optional(
    t.Union([StateRoleSchema, t.Unknown()], { description: 'Consensus role for the peer' }),
  ),
  is_voter: t.Boolean({ description: 'Whether it can participate in leader elections' }),
  term: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Election term',
  }),
  commit: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Latest accepted commit',
  }),
  num_pending_operations: t.Integer({
    format: 'uint64',
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of operations pending for being applied',
  }),
  consensus_thread_status: ConsensusThreadStatusSchema,
})

export const DistributedPeerInfoSchema = t.Object({
  uri: t.String({ description: 'URI of the peer' }),
  responsive: t.Boolean({ description: 'Whether this peer responded for this request' }),
  details: t.Optional(
    t.Union([DistributedPeerDetailsSchema, t.Unknown()], {
      description: 'If responsive, these details should be available',
    }),
  ),
})

export const DistributedClusterTelemetrySchema = t.Object({
  enabled: t.Boolean(),
  number_of_peers: t.Optional(
    t.Union([t.Integer({ format: 'uint64', minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  peers: t.Record(t.String(), DistributedPeerInfoSchema),
})

export const DistributedTelemetryDataSchema = t.Object({
  collections: t.Record(t.String(), DistributedCollectionTelemetrySchema),
  cluster: t.Optional(t.Union([DistributedClusterTelemetrySchema, t.Unknown()])),
})

export const DenseVectorConfigSchema = t.Object(
  {
    size: t.Integer({
      format: 'uint',
      minimum: 1,
      maximum: 65536,
      description: 'Dimensionality of the vectors',
    }),
    distance: DistanceSchema,
    multivector_config: t.Optional(
      t.Union([MultiVectorConfigSchema, t.Unknown()], {
        description: 'Configuration for multi-vector points (e.g., ColBERT)',
      }),
    ),
    datatype: t.Optional(
      t.Union([VectorStorageDatatypeSchema, t.Unknown()], {
        description: 'Element storage type (Float32, Float16, Uint8, Turbo4, Turbo8, Turbo16)',
      }),
    ),
  },
  {
    description:
      'Configuration for creating a new dense named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation. Storage type, index type, and quantization are inferred.',
  },
)

export const DenseVectorNameConfigSchema = t.Object(
  { dense: DenseVectorConfigSchema },
  { description: 'Wrapper for dense vector creation config.' },
)

export const SparseVectorConfigSchema = t.Object(
  {
    modifier: t.Optional(
      t.Union([ModifierSchema, t.Unknown()], {
        description: 'Value modifier for sparse vectors (e.g., IDF)',
      }),
    ),
    datatype: t.Optional(
      t.Union([VectorStorageDatatypeSchema, t.Unknown()], {
        description: 'Datatype used to store weights in the index',
      }),
    ),
  },
  {
    description:
      'Configuration for creating a new sparse named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation.',
  },
)

export const SparseVectorNameConfigSchema = t.Object(
  { sparse: SparseVectorConfigSchema },
  { description: 'Wrapper for sparse vector creation config.' },
)

export const VectorNameConfigSchema = t.Union(
  [DenseVectorNameConfigSchema, SparseVectorNameConfigSchema],
  {
    description:
      'Configuration for creating a new named vector.\n\nContains only the immutable properties that define a vector space. Storage type, index, and quantization are determined automatically based on the segment type and can be configured separately later.\n\nExample JSON for a dense vector: ```json { "dense": { "size": 768, "distance": "Cosine" } } ```\n\nExample JSON for a sparse vector: ```json { "sparse": { "modifier": "Idf" } } ```',
  },
)

export const QuotaUsageSchema = t.Object(
  {
    resident_memory_percent: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint8',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
        }),
        t.Null(),
      ]),
    ),
    disk_usage_percent: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint8',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            "Used space of this node's storage filesystem, as a percentage of its capacity.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Utilization of the quota-managed resources **on this node alone** — memory and disk are node-local, so a peer under its limit says nothing about the rest of the cluster.\n\nA field is `null` when the platform does not expose the underlying stat.',
  },
)

export const PeerQuotaUsageSchema = t.Object(
  {
    exceeded: t.Boolean({
      description:
        'Whether this peer is at or over one of the enforced limits, and so is currently refusing updates. Always false while the quota is disabled.',
    }),
    resident_memory_percent: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint8',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
        }),
        t.Null(),
      ]),
    ),
    disk_usage_percent: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint8',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            "Used space of this node's storage filesystem, as a percentage of its capacity.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'What one peer reports about the quota it is enforcing.' },
)

export const QuotaStatusSchema = t.Object(
  {
    config: QuotaConfigSchema,
    usage: QuotaUsageSchema,
    peers: t.Optional(
      t.Union([
        t.Record(t.String(), PeerQuotaUsageSchema, {
          description:
            'Utilization reported by each peer, keyed by peer ID, including the one that served the request.\n\nOnly peers that answered are listed: a peer missing from the map could not be reached, which is itself worth seeing. Absent entirely outside distributed mode, where there are no peers to ask.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Quota configuration in effect, and how close each peer is to it.\n\nThe configuration is cluster-wide; the utilization is not. `usage` is the node that served the request, and `peers` is what every peer that answered reports about itself — memory and disk are node-local, so one peer being under its limit says nothing about the others.',
  },
)
