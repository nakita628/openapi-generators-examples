import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorResponseSchema = z.object({
  time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
  status: z
    .object({
      error: z.string().meta({ description: 'Description of the occurred error.' }).exactOptional(),
    })
    .exactOptional(),
  result: z.object({}).nullable().exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const CollectionDescriptionSchema = z.object({ name: z.string() })

export type CollectionDescription = z.infer<typeof CollectionDescriptionSchema>

export const CollectionsResponseSchema = z
  .object({ collections: z.array(CollectionDescriptionSchema) })
  .meta({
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
  })

export type CollectionsResponse = z.infer<typeof CollectionsResponseSchema>

export const CollectionStatusSchema = z
  .enum(['green', 'yellow', 'grey', 'red'])
  .meta({
    description:
      "Current state of the collection. `Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
  })

export type CollectionStatus = z.infer<typeof CollectionStatusSchema>

export const OptimizersStatusSchema = z
  .xor([
    z.literal('ok').meta({ description: 'Optimizers are reporting as expected' }),
    z
      .strictObject({ error: z.string() })
      .meta({ description: 'Something wrong happened with optimizers' }),
  ])
  .meta({ description: 'Current state of the collection' })

export type OptimizersStatus = z.infer<typeof OptimizersStatusSchema>

export const CollectionWarningSchema = z.object({
  message: z.string().meta({ description: 'Warning message' }),
})

export type CollectionWarning = z.infer<typeof CollectionWarningSchema>

export const DistanceSchema = z
  .enum(['Cosine', 'Euclid', 'Dot', 'Manhattan'])
  .meta({
    description:
      'Type of internal tags, build from payload Distance function types used to compare vectors',
  })

export type Distance = z.infer<typeof DistanceSchema>

export const MemorySchema = z
  .enum(['cold', 'cached', 'pinned'])
  .meta({
    description:
      "Memory placement of a component's data.\n\nData is always persisted on disk regardless of this setting; it only controls how the data is held in RAM.\n\nOptions:\n\n* `Cold` - Data is not pre-loaded from disk to RAM. Preferred for rarely queried components or components larger than RAM size. First request might be slow, but data is cached with usage.\n\n* `Cached` - Data is pre-loaded into disk-cache RAM on start. First request is fast, but data may be evicted if there is not enough memory and some other component's data is used more frequently.\n\n* `Pinned` - Data is loaded in RAM and never evicted. First request is fast, but the component must fit in RAM at all times. Recommended for frequently queried small components like quantized vectors or primary indexes.",
  })

export type Memory = z.infer<typeof MemorySchema>

export const IndexingAlgorithmSchema = z
  .enum(['auto', 'hnsw'])
  .meta({
    description:
      'Algorithm that builds the HNSW graph. Searches work the same way on graphs built by any of them.\n\n* `auto` - Pick per segment: PiPNN for the main graph of large segments with vectors it supports, HNSW otherwise. Default.\n\n* `hnsw` - Insert the points one by one into the graph. `ef_construct` controls the quality.',
  })

export type IndexingAlgorithm = z.infer<typeof IndexingAlgorithmSchema>

export const IndexingEffortSchema = z
  .enum(['low', 'medium', 'high', 'xhigh'])
  .meta({
    description:
      'How much work the graph build may spend on quality. Higher efforts take longer to build and give more accurate searches.\n\nSets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. An `ef_construct` set explicitly takes precedence.',
  })

export type IndexingEffort = z.infer<typeof IndexingEffortSchema>

export const HnswConfigDiffSchema = z.object({
  m: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
    })
    .exactOptional(),
  ef_construct: z
    .int()
    .min(4)
    .nullable()
    .meta({
      description:
        'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build the index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
    })
    .exactOptional(),
  full_scan_threshold: z
    .int()
    .min(10)
    .nullable()
    .meta({
      description:
        'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
    })
    .exactOptional(),
  max_indexing_threads: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of building broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
    })
    .exactOptional(),
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, the index will be stored in RAM. Default: false',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  payload_m: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
    })
    .exactOptional(),
  inline_storage: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
    })
    .exactOptional(),
  indexing_algorithm: z
    .union([IndexingAlgorithmSchema, z.any().nullable()])
    .meta({ description: 'Algorithm that builds the graph. Default: `auto`.' })
    .exactOptional(),
  indexing_effort: z
    .union([IndexingEffortSchema, z.any().nullable()])
    .meta({
      description:
        'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
    })
    .exactOptional(),
})

export type HnswConfigDiff = z.infer<typeof HnswConfigDiffSchema>

export const ScalarTypeSchema = z.literal('int8')

export type ScalarType = z.infer<typeof ScalarTypeSchema>

export const ScalarQuantizationConfigSchema = z.object({
  type: ScalarTypeSchema,
  quantile: z
    .float32()
    .min(0.5)
    .max(1)
    .nullable()
    .meta({
      description:
        'Quantile for quantization. Expected value range in [0.5, 1.0]. If not set - use the whole range of values',
    })
    .exactOptional(),
  always_ram: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true - quantized vectors always will be stored in RAM, ignoring the config of main storage',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    })
    .exactOptional(),
})

export type ScalarQuantizationConfig = z.infer<typeof ScalarQuantizationConfigSchema>

export const ScalarQuantizationSchema = z.object({ scalar: ScalarQuantizationConfigSchema })

export type ScalarQuantization = z.infer<typeof ScalarQuantizationSchema>

export const CompressionRatioSchema = z.enum(['x4', 'x8', 'x16', 'x32', 'x64'])

export type CompressionRatio = z.infer<typeof CompressionRatioSchema>

export const ProductQuantizationConfigSchema = z.object({
  compression: CompressionRatioSchema,
  always_ram: z
    .boolean()
    .nullable()
    .meta({ description: 'Deprecated: use `memory` instead.', deprecated: true })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    })
    .exactOptional(),
})

export type ProductQuantizationConfig = z.infer<typeof ProductQuantizationConfigSchema>

export const ProductQuantizationSchema = z.object({ product: ProductQuantizationConfigSchema })

export type ProductQuantization = z.infer<typeof ProductQuantizationSchema>

export const BinaryQuantizationEncodingSchema = z.enum(['one_bit', 'two_bits', 'one_and_half_bits'])

export type BinaryQuantizationEncoding = z.infer<typeof BinaryQuantizationEncodingSchema>

export const BinaryQuantizationQueryEncodingSchema = z.enum([
  'default',
  'binary',
  'scalar4bits',
  'scalar8bits',
])

export type BinaryQuantizationQueryEncoding = z.infer<typeof BinaryQuantizationQueryEncodingSchema>

export const BinaryQuantizationConfigSchema = z.object({
  always_ram: z
    .boolean()
    .nullable()
    .meta({ description: 'Deprecated: use `memory` instead.', deprecated: true })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    })
    .exactOptional(),
  encoding: z.union([BinaryQuantizationEncodingSchema, z.any().nullable()]).exactOptional(),
  query_encoding: z
    .union([BinaryQuantizationQueryEncodingSchema, z.any().nullable()])
    .meta({
      description:
        'Asymmetric quantization configuration allows a query to have different quantization than stored vectors. It can increase the accuracy of search at the cost of performance.',
    })
    .exactOptional(),
})

export type BinaryQuantizationConfig = z.infer<typeof BinaryQuantizationConfigSchema>

export const BinaryQuantizationSchema = z.object({ binary: BinaryQuantizationConfigSchema })

export type BinaryQuantization = z.infer<typeof BinaryQuantizationSchema>

export const TurboQuantBitSizeSchema = z.enum(['bits1', 'bits1_5', 'bits2', 'bits4', 'bits8'])

export type TurboQuantBitSize = z.infer<typeof TurboQuantBitSizeSchema>

export const TurboQuantQuantizationConfigSchema = z.object({
  always_ram: z
    .boolean()
    .nullable()
    .meta({ description: 'Deprecated: use `memory` instead.', deprecated: true })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of quantized vectors. Overrides the deprecated `always_ram` flag if both are set. Default: follow the memory placement of the original vector storage.',
    })
    .exactOptional(),
  bits: z.union([TurboQuantBitSizeSchema, z.any().nullable()]).exactOptional(),
})

export type TurboQuantQuantizationConfig = z.infer<typeof TurboQuantQuantizationConfigSchema>

export const TurboQuantizationSchema = z.object({ turbo: TurboQuantQuantizationConfigSchema })

export type TurboQuantization = z.infer<typeof TurboQuantizationSchema>

export const QuantizationConfigSchema = z.union([
  ScalarQuantizationSchema,
  ProductQuantizationSchema,
  BinaryQuantizationSchema,
  TurboQuantizationSchema,
])

export type QuantizationConfig = z.infer<typeof QuantizationConfigSchema>

export const DatatypeSchema = z.enum(['float32', 'uint8', 'float16', 'turbo4', 'turbo8', 'turbo16'])

export type Datatype = z.infer<typeof DatatypeSchema>

export const MultiVectorComparatorSchema = z.literal('max_sim')

export type MultiVectorComparator = z.infer<typeof MultiVectorComparatorSchema>

export const MultiVectorConfigSchema = z.object({ comparator: MultiVectorComparatorSchema })

export type MultiVectorConfig = z.infer<typeof MultiVectorConfigSchema>

export const VectorParamsSchema = z
  .object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(1n).max(65536n))
      .meta({ description: 'Size of a vectors used' }),
    distance: DistanceSchema,
    hnsw_config: z
      .union([HnswConfigDiffSchema, z.any().nullable()])
      .meta({
        description:
          'Custom params for HNSW index. If none - values from collection configuration are used.',
      })
      .exactOptional(),
    quantization_config: z
      .union([QuantizationConfigSchema, z.any().nullable()])
      .meta({
        description:
          'Custom params for quantization. If none - values from collection configuration are used.',
      })
      .exactOptional(),
    on_disk: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency Default: false',
        deprecated: true,
      })
      .exactOptional(),
    memory: z
      .union([MemorySchema, z.any().nullable()])
      .meta({
        description:
          'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage. Default: `cached` (`cold` if `on_disk` is set to true).',
      })
      .exactOptional(),
    datatype: z
      .union([DatatypeSchema, z.any().nullable()])
      .meta({
        description:
          'Defines which datatype should be used to represent vectors in the storage. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are stored as unsigned 8-bit integers, 1 byte. It expects vector elements to be in range `[0, 255]`. - For `turbo4` datatype - vectors are quantized to 4 bits per element using the TurboQuant algorithm. - For `turbo8` datatype - vectors are quantized to 8 bits per element using the TurboQuant algorithm. - For `turbo16` datatype - vectors are quantized to 16 bits per element using the TurboQuant algorithm.',
      })
      .exactOptional(),
    multivector_config: z.union([MultiVectorConfigSchema, z.any().nullable()]).exactOptional(),
  })
  .meta({ description: 'Params of single vector data storage' })

export type VectorParams = z.infer<typeof VectorParamsSchema>

export const VectorsConfigSchema = z
  .union([VectorParamsSchema, z.record(z.string(), VectorParamsSchema)])
  .meta({
    description:
      'Vector params separator for single and multiple vector modes Single mode:\n\n{ "size": 128, "distance": "Cosine" }\n\nor multiple mode:\n\n{ "default": { "size": 128, "distance": "Cosine" } }',
  })

export type VectorsConfig = z.infer<typeof VectorsConfigSchema>

export const ShardingMethodSchema = z.enum(['auto', 'custom'])

export type ShardingMethod = z.infer<typeof ShardingMethodSchema>

export const PayloadStorageParamsSchema = z
  .object({
    memory: z
      .union([MemorySchema, z.any().nullable()])
      .meta({
        description:
          'Memory placement of the payload storage. Overrides the deprecated `on_disk_payload` flag if both are set. `pinned` is not supported for payload storage. Default: `cold` (`cached` if `on_disk_payload` is set to false).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Params of the payload storage' })

export type PayloadStorageParams = z.infer<typeof PayloadStorageParamsSchema>

export const IdTrackerParamsSchema = z
  .object({
    memory: z
      .union([MemorySchema, z.any().nullable()])
      .meta({
        description:
          'Memory placement of the point id mapping in indexed segments: `cold` keeps it on disk and reads it on demand, `cached` keeps it on disk but primes the page cache with it on load, `pinned` keeps it in RAM. Default: `pinned`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Params of the point id tracker' })

export type IdTrackerParams = z.infer<typeof IdTrackerParamsSchema>

export const SparseIndexParamsSchema = z
  .object({
    full_scan_threshold: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
      })
      .exactOptional(),
    on_disk: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Deprecated: use `memory` instead. Store index on disk. If set to false, the index will be stored in RAM. Default: false',
        deprecated: true,
      })
      .exactOptional(),
    memory: z
      .union([MemorySchema, z.any().nullable()])
      .meta({
        description:
          'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
      })
      .exactOptional(),
    datatype: z
      .union([DatatypeSchema, z.any().nullable()])
      .meta({
        description:
          'Defines which datatype should be used for the index. Choosing different datatypes allows to optimize memory usage and performance vs accuracy.\n\n- For `float32` datatype - vectors are stored as single-precision floating point numbers, 4 bytes. - For `float16` datatype - vectors are stored as half-precision floating point numbers, 2 bytes. - For `uint8` datatype - vectors are quantized to unsigned 8-bit integers, 1 byte. Quantization to fit byte range `[0, 255]` happens during indexing automatically, so the actual vector data does not need to conform to this range.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for sparse inverted index.' })

export type SparseIndexParams = z.infer<typeof SparseIndexParamsSchema>

export const ModifierSchema = z
  .enum(['none', 'idf'])
  .meta({
    description:
      'If used, include weight modification, which will be applied to sparse vectors at query time: None - no modification (default) Idf - inverse document frequency, based on statistics of the collection',
  })

export type Modifier = z.infer<typeof ModifierSchema>

export const SparseVectorParamsSchema = z
  .object({
    index: z
      .union([SparseIndexParamsSchema, z.any().nullable()])
      .meta({
        description:
          'Custom params for index. If none - values from collection configuration are used.',
      })
      .exactOptional(),
    modifier: z
      .union([ModifierSchema, z.any().nullable()])
      .meta({
        description: 'Configures addition value modifications for sparse vectors. Default: none',
      })
      .exactOptional(),
  })
  .meta({ description: 'Params of single sparse vector data storage' })

export type SparseVectorParams = z.infer<typeof SparseVectorParamsSchema>

export const CollectionParamsSchema = z.object({
  vectors: VectorsConfigSchema.exactOptional(),
  shard_number: z
    .uint32()
    .min(1)
    .default(1)
    .meta({ description: 'Number of shards the collection has' })
    .exactOptional(),
  sharding_method: z
    .union([ShardingMethodSchema, z.any().nullable()])
    .meta({
      description:
        'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
    })
    .exactOptional(),
  replication_factor: z
    .uint32()
    .min(1)
    .default(1)
    .meta({ description: 'Number of replicas for each shard' })
    .exactOptional(),
  write_consistency_factor: z
    .uint32()
    .min(1)
    .default(1)
    .meta({
      description:
        'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
    })
    .exactOptional(),
  read_fan_out_factor: z
    .uint32()
    .min(0)
    .nullable()
    .meta({
      description:
        'Defines how many additional replicas should be processing read request at the same time. Default value is Auto, which means that fan-out will be determined automatically based on the busyness of the local replica. Having more than 0 might be useful to smooth latency spikes of individual nodes.',
    })
    .exactOptional(),
  read_fan_out_delay_ms: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .meta({
      description:
        'Define number of milliseconds to wait before attempting to read from another replica. This setting can help to reduce latency spikes in case of occasional slow replicas. Default is 0, which means delayed fan out request is disabled.',
    })
    .exactOptional(),
  on_disk_payload: z
    .boolean()
    .nullable()
    .default(true)
    .meta({
      description:
        "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
      deprecated: true,
    })
    .exactOptional(),
  payload: z
    .union([PayloadStorageParamsSchema, z.any().nullable()])
    .meta({ description: 'Configuration of the payload storage' })
    .exactOptional(),
  id_tracker: z
    .union([IdTrackerParamsSchema, z.any().nullable()])
    .meta({ description: 'Configuration of the point id tracker' })
    .exactOptional(),
  sparse_vectors: z
    .record(z.string(), SparseVectorParamsSchema)
    .nullable()
    .meta({ description: 'Configuration of the sparse vector storage' })
    .exactOptional(),
})

export type CollectionParams = z.infer<typeof CollectionParamsSchema>

export const HnswConfigSchema = z
  .object({
    m: z
      .int()
      .min(0)
      .meta({
        description:
          'Number of edges per node in the index graph. Larger the value - more accurate the search, more space required. Set to 0 to disable the main HNSW graph. Additional payload-aware links may still be built when the effective payload M is positive (see payload_m). This setting alone does not guarantee exact search.',
      }),
    ef_construct: z
      .int()
      .min(4)
      .nullable()
      .meta({
        description:
          'Number of neighbours to consider during the index building. Larger the value - more accurate the search, more time required to build index. If unset, derived from `indexing_effort`: 64 for `low`, 100 for `medium`, 200 for `high`, 400 for `xhigh`.',
      })
      .exactOptional(),
    full_scan_threshold: z
      .int()
      .min(0)
      .meta({
        description:
          'Minimal size threshold (in KiloBytes) below which full-scan is preferred over HNSW search. This measures the total size of vectors being queried against. When the maximum estimated amount of points that a condition satisfies is smaller than `full_scan_threshold_kb`, the query planner will use full-scan search instead of HNSW index traversal for better performance. Note: 1Kb = 1 vector of size 256',
      }),
    max_indexing_threads: z
      .int()
      .min(0)
      .default(0)
      .meta({
        description:
          'Number of parallel threads used for background index building. If 0 - automatically select from 8 to 16. Best to keep between 8 and 16 to prevent likelihood of slow building or broken/inefficient HNSW graphs. On small CPUs, less threads are used.',
      })
      .exactOptional(),
    on_disk: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Deprecated: use `memory` instead. Store HNSW index on disk. If set to false, index will be stored in RAM. Default: false',
        deprecated: true,
      })
      .exactOptional(),
    memory: z
      .union([MemorySchema, z.any().nullable()])
      .meta({
        description:
          'Memory placement of the HNSW graph. Overrides the deprecated `on_disk` flag if both are set. Default: `cached` (`cold` if `on_disk` is set to true).',
      })
      .exactOptional(),
    payload_m: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Number of additional payload-aware links per node. If unset, the value of m is used. An effective value of 0 disables these additional links. A positive value allows them for indexed payload fields with HNSW enabled, even when m is 0.',
      })
      .exactOptional(),
    inline_storage: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Store copies of original and quantized vectors within the HNSW index file. Default: false. Enabling this option will trade the search speed for disk usage by reducing amount of random seeks during the search. Requires quantized vectors to be enabled. Multi-vectors are not supported.',
      })
      .exactOptional(),
    indexing_algorithm: z
      .union([IndexingAlgorithmSchema, z.any().nullable()])
      .meta({ description: 'Algorithm that builds the graph. Default: `auto`.' })
      .exactOptional(),
    indexing_effort: z
      .union([IndexingEffortSchema, z.any().nullable()])
      .meta({
        description:
          'How much work the graph build may spend on quality. Sets the parameters of graphs built by PiPNN, and the default `ef_construct` of graphs built by HNSW. Default: `medium`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config of HNSW index' })

export type HnswConfig = z.infer<typeof HnswConfigSchema>

export const OptimizersConfigSchema = z.object({
  deleted_threshold: z
    .number()
    .min(0)
    .max(1)
    .default(0.2)
    .meta({
      description:
        'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
    })
    .exactOptional(),
  vacuum_min_vector_number: z
    .int()
    .min(100)
    .default(1000)
    .meta({
      description:
        'The minimal number of vectors in a segment, required to perform segment optimization',
    })
    .exactOptional(),
  default_segment_number: z
    .int()
    .min(0)
    .meta({
      description:
        'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads. If `default_segment_number = 0`, will be automatically selected by the number of available CPUs.',
    }),
  max_segment_size: z
    .int()
    .min(1)
    .nullable()
    .default(null)
    .meta({
      description:
        'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexing speed is more important - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256 If not set, will be automatically selected considering the number of available CPUs.',
    })
    .exactOptional(),
  memmap_threshold: z
    .int()
    .min(0)
    .nullable()
    .default(null)
    .meta({
      description:
        'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`. Internally it will use the largest threshold possible.\n\nNote: 1Kb = 1 vector of size 256',
      deprecated: true,
    })
    .exactOptional(),
  indexing_threshold: z
    .int()
    .min(0)
    .nullable()
    .default(null)
    .meta({
      description:
        'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 10,000, based on experiments and observations.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
    })
    .exactOptional(),
  flush_interval_sec: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ description: 'Minimum interval between forced flushes.' }),
  max_optimization_threads: z
    .int()
    .min(0)
    .nullable()
    .default(null)
    .meta({
      description:
        'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If null - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
    })
    .exactOptional(),
  prevent_unoptimized: z
    .boolean()
    .nullable()
    .default(null)
    .meta({
      description:
        'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
    })
    .exactOptional(),
})

export type OptimizersConfig = z.infer<typeof OptimizersConfigSchema>

export const WalConfigSchema = z.object({
  wal_capacity_mb: z.int().min(1).meta({ description: 'Size of a single WAL segment in MB' }),
  wal_segments_ahead: z
    .int()
    .min(0)
    .meta({ description: 'Number of WAL segments to create ahead of actually used ones' }),
  wal_retain_closed: z
    .int()
    .min(1)
    .default(1)
    .meta({ description: 'Number of closed WAL segments to keep' })
    .exactOptional(),
})

export type WalConfig = z.infer<typeof WalConfigSchema>

export const StrictModeMultivectorOutputSchema = z.object({
  max_vectors: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max number of vectors in a multivector' })
    .exactOptional(),
})

export type StrictModeMultivectorOutput = z.infer<typeof StrictModeMultivectorOutputSchema>

export const StrictModeMultivectorConfigOutputSchema = z.record(
  z.string(),
  StrictModeMultivectorOutputSchema,
)

export type StrictModeMultivectorConfigOutput = z.infer<
  typeof StrictModeMultivectorConfigOutputSchema
>

export const StrictModeSparseOutputSchema = z.object({
  max_length: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max length of sparse vector' })
    .exactOptional(),
})

export type StrictModeSparseOutput = z.infer<typeof StrictModeSparseOutputSchema>

export const StrictModeSparseConfigOutputSchema = z.record(z.string(), StrictModeSparseOutputSchema)

export type StrictModeSparseConfigOutput = z.infer<typeof StrictModeSparseConfigOutputSchema>

export const StrictModeConfigOutputSchema = z.object({
  enabled: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether strict mode is enabled for a collection or not.' })
    .exactOptional(),
  max_query_limit: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
    })
    .exactOptional(),
  max_timeout: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max allowed `timeout` parameter.' })
    .exactOptional(),
  unindexed_filtering_retrieve: z
    .boolean()
    .nullable()
    .meta({
      description: 'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
    })
    .exactOptional(),
  unindexed_filtering_update: z
    .boolean()
    .nullable()
    .meta({
      description: 'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
    })
    .exactOptional(),
  require_tenant_filter: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
    })
    .exactOptional(),
  search_max_hnsw_ef: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max HNSW value allowed in search parameters.' })
    .exactOptional(),
  search_allow_exact: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether exact search is allowed or not.' })
    .exactOptional(),
  search_max_oversampling: z
    .number()
    .nullable()
    .meta({ description: 'Max oversampling value allowed in search.' })
    .exactOptional(),
  upsert_max_batchsize: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max batchsize when upserting' })
    .exactOptional(),
  search_max_batchsize: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max batchsize when searching' })
    .exactOptional(),
  max_collection_vector_size_bytes: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max size of a collections vector storage in bytes, ignoring replicas.' })
    .exactOptional(),
  read_rate_limit: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max number of read operations per minute per replica' })
    .exactOptional(),
  write_rate_limit: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max number of write operations per minute per replica' })
    .exactOptional(),
  max_collection_payload_size_bytes: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max size of a collections payload storage in bytes' })
    .exactOptional(),
  max_points_count: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max number of points estimated in a collection' })
    .exactOptional(),
  filter_max_conditions: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max conditions a filter can have.' })
    .exactOptional(),
  condition_max_size: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max size of a condition, eg. items in `MatchAny`.' })
    .exactOptional(),
  multivector_config: z
    .union([StrictModeMultivectorConfigOutputSchema, z.any().nullable()])
    .meta({ description: 'Multivector configuration' })
    .exactOptional(),
  sparse_config: z
    .union([StrictModeSparseConfigOutputSchema, z.any().nullable()])
    .meta({ description: 'Sparse vector configuration' })
    .exactOptional(),
  max_payload_index_count: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max number of payload indexes in a collection' })
    .exactOptional(),
  max_resident_memory_percent: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Deprecated: use the node-wide quota config instead. Reject memory-consuming update operations when resident memory exceeds this percentage of total RAM (1-100)',
      deprecated: true,
    })
    .exactOptional(),
})

export type StrictModeConfigOutput = z.infer<typeof StrictModeConfigOutputSchema>

export const PayloadSchema = z.any().meta({ examples: [{ city: 'London', color: 'green' }] })

export type Payload = z.infer<typeof PayloadSchema>

export const CollectionConfigSchema = z
  .object({
    params: CollectionParamsSchema,
    hnsw_config: HnswConfigSchema,
    optimizer_config: OptimizersConfigSchema,
    wal_config: z.union([WalConfigSchema, z.any().nullable()]).exactOptional(),
    quantization_config: z
      .union([QuantizationConfigSchema, z.any().nullable()])
      .default(null)
      .exactOptional(),
    strict_mode_config: z.union([StrictModeConfigOutputSchema, z.any().nullable()]).exactOptional(),
    metadata: z
      .union([PayloadSchema, z.any().nullable()])
      .meta({
        description:
          'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the collection configuration' })

export type CollectionConfig = z.infer<typeof CollectionConfigSchema>

export const PayloadSchemaTypeSchema = z
  .enum(['keyword', 'integer', 'float', 'geo', 'text', 'bool', 'datetime', 'uuid'])
  .meta({ description: 'All possible names of payload types' })

export type PayloadSchemaType = z.infer<typeof PayloadSchemaTypeSchema>

export const KeywordIndexTypeSchema = z.literal('keyword')

export type KeywordIndexType = z.infer<typeof KeywordIndexTypeSchema>

export const KeywordIndexParamsSchema = z.object({
  type: KeywordIndexTypeSchema,
  is_tenant: z
    .boolean()
    .nullable()
    .meta({ description: 'If true - used for tenant optimization. Default: false.' })
    .exactOptional(),
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  enable_hnsw: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    })
    .exactOptional(),
  prefix: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true, enable prefix matching (`match: { "prefix": ... }`) on this field. Default: false.',
    })
    .exactOptional(),
  nested: z
    .string()
    .nullable()
    .meta({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    })
    .exactOptional(),
})

export type KeywordIndexParams = z.infer<typeof KeywordIndexParamsSchema>

export const IntegerIndexTypeSchema = z.literal('integer')

export type IntegerIndexType = z.infer<typeof IntegerIndexTypeSchema>

export const IntegerIndexParamsSchema = z.object({
  type: IntegerIndexTypeSchema,
  lookup: z
    .boolean()
    .nullable()
    .meta({ description: 'If true - support direct lookups. Default is true.' })
    .exactOptional(),
  range: z
    .boolean()
    .nullable()
    .meta({ description: 'If true - support ranges filters. Default is true.' })
    .exactOptional(),
  is_principal: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests. Default is false.',
    })
    .exactOptional(),
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  enable_hnsw: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    })
    .exactOptional(),
  nested: z
    .string()
    .nullable()
    .meta({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    })
    .exactOptional(),
})

export type IntegerIndexParams = z.infer<typeof IntegerIndexParamsSchema>

export const FloatIndexTypeSchema = z.literal('float')

export type FloatIndexType = z.infer<typeof FloatIndexTypeSchema>

export const FloatIndexParamsSchema = z.object({
  type: FloatIndexTypeSchema,
  is_principal: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
    })
    .exactOptional(),
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  enable_hnsw: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    })
    .exactOptional(),
  nested: z
    .string()
    .nullable()
    .meta({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    })
    .exactOptional(),
})

export type FloatIndexParams = z.infer<typeof FloatIndexParamsSchema>

export const GeoIndexTypeSchema = z.literal('geo')

export type GeoIndexType = z.infer<typeof GeoIndexTypeSchema>

export const GeoIndexParamsSchema = z.object({
  type: GeoIndexTypeSchema,
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  enable_hnsw: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    })
    .exactOptional(),
  nested: z
    .string()
    .nullable()
    .meta({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    })
    .exactOptional(),
})

export type GeoIndexParams = z.infer<typeof GeoIndexParamsSchema>

export const TextIndexTypeSchema = z.literal('text')

export type TextIndexType = z.infer<typeof TextIndexTypeSchema>

export const TokenizerTypeSchema = z.enum(['prefix', 'whitespace', 'word', 'multilingual', 'code'])

export type TokenizerType = z.infer<typeof TokenizerTypeSchema>

export const LanguageSchema = z.enum([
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

export type Language = z.infer<typeof LanguageSchema>

export const StopwordsSetSchema = z.object({
  languages: z
    .array(LanguageSchema)
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .meta({
      description:
        'Set of languages to use for stopwords. Multiple pre-defined lists of stopwords can be combined.',
    })
    .exactOptional(),
  custom: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .meta({ description: 'Custom stopwords set. Will be merged with the languages set.' })
    .exactOptional(),
})

export type StopwordsSet = z.infer<typeof StopwordsSetSchema>

export const StopwordsInterfaceSchema = z.union([LanguageSchema, StopwordsSetSchema])

export type StopwordsInterface = z.infer<typeof StopwordsInterfaceSchema>

export const SnowballSchema = z.literal('snowball')

export type Snowball = z.infer<typeof SnowballSchema>

export const SnowballLanguageSchema = z
  .enum([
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
  ])
  .meta({ description: 'Languages supported by snowball stemmer.' })

export type SnowballLanguage = z.infer<typeof SnowballLanguageSchema>

export const SnowballParamsSchema = z.object({
  type: SnowballSchema,
  language: SnowballLanguageSchema,
})

export type SnowballParams = z.infer<typeof SnowballParamsSchema>

export const NoStemmerSchema = z
  .literal('none')
  .meta({ description: 'Tag selecting the explicit "no stemming" algorithm.' })

export type NoStemmer = z.infer<typeof NoStemmerSchema>

export const DisabledStemmerParamsSchema = z.object({ type: NoStemmerSchema })

export type DisabledStemmerParams = z.infer<typeof DisabledStemmerParamsSchema>

export const StemmingAlgorithmSchema = z
  .union([SnowballParamsSchema, DisabledStemmerParamsSchema])
  .meta({ description: 'Different stemming algorithms with their configs.' })

export type StemmingAlgorithm = z.infer<typeof StemmingAlgorithmSchema>

export const TextScoringTypeSchema = z
  .literal('bm25')
  .meta({ description: 'How a text index ranks documents.' })

export type TextScoringType = z.infer<typeof TextScoringTypeSchema>

export const TextScoringParamsSchema = z
  .object({ type: TextScoringTypeSchema })
  .meta({
    description:
      'Parameters of ranking over a text index. The index records the length of each document, which BM25 normalizes by. `k1` and `b` are set per query.',
  })

export type TextScoringParams = z.infer<typeof TextScoringParamsSchema>

export const TextScoringInterfaceSchema = z
  .union([z.boolean(), TextScoringParamsSchema])
  .meta({
    description:
      'BM25 scoring for a text index: `true` for the default parameters, `false` to disable it, or the parameters themselves.',
  })

export type TextScoringInterface = z.infer<typeof TextScoringInterfaceSchema>

export const TextIndexParamsSchema = z.object({
  type: TextIndexTypeSchema,
  tokenizer: TokenizerTypeSchema.exactOptional(),
  min_token_len: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Minimum characters to be tokenized.' })
    .exactOptional(),
  max_token_len: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Maximum characters to be tokenized.' })
    .exactOptional(),
  lowercase: z
    .boolean()
    .nullable()
    .meta({ description: 'If true, lowercase all tokens. Default: true.' })
    .exactOptional(),
  ascii_folding: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default: false.',
    })
    .exactOptional(),
  phrase_matching: z
    .boolean()
    .nullable()
    .meta({ description: 'If true, support phrase matching. Default: false.' })
    .exactOptional(),
  stopwords: z
    .union([StopwordsInterfaceSchema, z.any().nullable()])
    .meta({
      description:
        'Ignore this set of tokens. Can select from predefined languages and/or provide a custom set.',
    })
    .exactOptional(),
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  stemmer: z
    .union([StemmingAlgorithmSchema, z.any().nullable()])
    .meta({ description: 'Algorithm for stemming. Default: disabled.' })
    .exactOptional(),
  enable_hnsw: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    })
    .exactOptional(),
  scoring: z
    .union([TextScoringInterfaceSchema, z.any().nullable()])
    .meta({
      description:
        'Enable ranking points by BM25 over this field; `true` for the defaults. Changing it rebuilds the index. Default: disabled.',
    })
    .exactOptional(),
  nested: z
    .string()
    .nullable()
    .meta({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].title`. The field must be inside the array's elements. Every query on the field, not only nested filters, treats each element as its own document: a condition matches a point when a single element matches it, and BM25 scores elements separately. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    })
    .exactOptional(),
})

export type TextIndexParams = z.infer<typeof TextIndexParamsSchema>

export const BoolIndexTypeSchema = z.literal('bool')

export type BoolIndexType = z.infer<typeof BoolIndexTypeSchema>

export const BoolIndexParamsSchema = z.object({
  type: BoolIndexTypeSchema,
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  enable_hnsw: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    })
    .exactOptional(),
  nested: z
    .string()
    .nullable()
    .meta({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    })
    .exactOptional(),
})

export type BoolIndexParams = z.infer<typeof BoolIndexParamsSchema>

export const DatetimeIndexTypeSchema = z.literal('datetime')

export type DatetimeIndexType = z.infer<typeof DatetimeIndexTypeSchema>

export const DatetimeIndexParamsSchema = z.object({
  type: DatetimeIndexTypeSchema,
  is_principal: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true - use this key to organize storage of the collection data. This option assumes that this key will be used in majority of filtered requests.',
    })
    .exactOptional(),
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  enable_hnsw: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    })
    .exactOptional(),
  nested: z
    .string()
    .nullable()
    .meta({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    })
    .exactOptional(),
})

export type DatetimeIndexParams = z.infer<typeof DatetimeIndexParamsSchema>

export const UuidIndexTypeSchema = z.literal('uuid')

export type UuidIndexType = z.infer<typeof UuidIndexTypeSchema>

export const UuidIndexParamsSchema = z.object({
  type: UuidIndexTypeSchema,
  is_tenant: z
    .boolean()
    .nullable()
    .meta({ description: 'If true - used for tenant optimization.' })
    .exactOptional(),
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, store the index on disk. Default: false.',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the index. Overrides the deprecated `on_disk` flag if both are set. Default: `pinned` (`cold` if `on_disk` is set to true).',
    })
    .exactOptional(),
  enable_hnsw: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable HNSW graph building for this payload field. If true, builds additional HNSW links (Need payload_m > 0). Default: true.',
    })
    .exactOptional(),
  nested: z
    .string()
    .nullable()
    .meta({
      description:
        "Index every object of this array as a separate entry, e.g. `offers` for the field `offers[].price`. The field must be inside the array's elements. `is_empty` on the field matches a point when one of its elements lacks the field, and never a point without elements. Default: disabled.",
    })
    .exactOptional(),
})

export type UuidIndexParams = z.infer<typeof UuidIndexParamsSchema>

export const PayloadSchemaParamsSchema = z
  .union([
    KeywordIndexParamsSchema,
    IntegerIndexParamsSchema,
    FloatIndexParamsSchema,
    GeoIndexParamsSchema,
    TextIndexParamsSchema,
    BoolIndexParamsSchema,
    DatetimeIndexParamsSchema,
    UuidIndexParamsSchema,
  ])
  .meta({ description: 'Payload type with parameters' })

export type PayloadSchemaParams = z.infer<typeof PayloadSchemaParamsSchema>

export const PayloadIndexInfoSchema = z
  .object({
    data_type: PayloadSchemaTypeSchema,
    params: z.union([PayloadSchemaParamsSchema, z.any().nullable()]).exactOptional(),
    points: z.int().min(0).meta({ description: 'Number of points indexed with this index' }),
  })
  .meta({ description: 'Display payload field type & index information' })

export type PayloadIndexInfo = z.infer<typeof PayloadIndexInfoSchema>

export const UpdateQueueInfoSchema = z.object({
  length: z.int().min(0).meta({ description: 'Number of elements in the queue' }),
  deferred_points: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
    })
    .exactOptional(),
})

export type UpdateQueueInfo = z.infer<typeof UpdateQueueInfoSchema>

export const CollectionInfoSchema = z
  .object({
    status: CollectionStatusSchema,
    optimizer_status: OptimizersStatusSchema,
    warnings: z
      .array(CollectionWarningSchema)
      .meta({ description: 'Warnings related to the collection' })
      .exactOptional(),
    indexed_vectors_count: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Approximate number of indexed vectors in the collection. Indexed vectors in large segments are faster to query, as it is stored in a specialized vector index.',
      })
      .exactOptional(),
    points_count: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Approximate number of points (vectors + payloads) in collection. Each point could be accessed by unique id.',
      })
      .exactOptional(),
    segments_count: z
      .int()
      .min(0)
      .meta({
        description:
          'Number of segments in collection. Each segment has independent vector as payload indexes',
      }),
    config: CollectionConfigSchema,
    payload_schema: z
      .record(z.string(), PayloadIndexInfoSchema)
      .meta({ description: 'Types of stored payload' }),
    update_queue: z
      .union([UpdateQueueInfoSchema, z.any().nullable()])
      .meta({ description: 'Update queue info' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Time of the collection creation. Absent for collections created before Qdrant started recording it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Current statistics and configuration of the collection' })

export type CollectionInfo = z.infer<typeof CollectionInfoSchema>

export const ShardKeySchema = z.union([
  z.string().meta({ examples: ['region_1'] }),
  z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ examples: [12] }),
])

export type ShardKey = z.infer<typeof ShardKeySchema>

export const ShardKeyWithFallbackSchema = z.object({
  target: ShardKeySchema,
  fallback: ShardKeySchema,
})

export type ShardKeyWithFallback = z.infer<typeof ShardKeyWithFallbackSchema>

export const ShardKeySelectorSchema = z.union([
  ShardKeySchema,
  z.array(ShardKeySchema),
  ShardKeyWithFallbackSchema,
])

export type ShardKeySelector = z.infer<typeof ShardKeySelectorSchema>

export const ExtendedPointIdSchema = z
  .union([
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({ examples: [42] }),
    z.uuid().meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
  ])
  .meta({ description: 'Type, used for specifying point ID in user interface' })

export type ExtendedPointId = z.infer<typeof ExtendedPointIdSchema>

export const PayloadSelectorIncludeSchema = z.strictObject({
  include: z.array(z.string()).meta({ description: 'Only include this payload keys' }),
})

export type PayloadSelectorInclude = z.infer<typeof PayloadSelectorIncludeSchema>

export const PayloadSelectorExcludeSchema = z.strictObject({
  exclude: z.array(z.string()).meta({ description: 'Exclude this fields from returning payload' }),
})

export type PayloadSelectorExclude = z.infer<typeof PayloadSelectorExcludeSchema>

export const PayloadSelectorSchema = z
  .union([PayloadSelectorIncludeSchema, PayloadSelectorExcludeSchema])
  .meta({ description: 'Specifies how to treat payload selector' })

export type PayloadSelector = z.infer<typeof PayloadSelectorSchema>

export const WithPayloadInterfaceSchema = z
  .union([
    z
      .boolean()
      .meta({ description: 'If `true` - return all payload, If `false` - do not return payload' }),
    z.array(z.string()).meta({ description: 'Specify which fields to return' }),
    PayloadSelectorSchema,
  ])
  .meta({ description: 'Options for specifying which payload to include or not' })

export type WithPayloadInterface = z.infer<typeof WithPayloadInterfaceSchema>

export const WithVectorSchema = z
  .union([
    z
      .boolean()
      .meta({ description: 'If `true` - return all vector, If `false` - do not return vector' }),
    z.array(z.string()).meta({ description: 'Specify which vector to return' }),
  ])
  .meta({ description: 'Options for specifying which vector to include' })

export type WithVector = z.infer<typeof WithVectorSchema>

export const PointRequestSchema = z.object({
  shard_key: z
    .union([ShardKeySelectorSchema, z.any().nullable()])
    .meta({
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    })
    .exactOptional(),
  ids: z.array(ExtendedPointIdSchema).meta({ description: 'Look for points with ids' }),
  with_payload: z
    .union([WithPayloadInterfaceSchema, z.any().nullable()])
    .meta({ description: 'Select which payload to return with the response. Default is true.' })
    .exactOptional(),
  with_vector: WithVectorSchema.exactOptional(),
})

export type PointRequest = z.infer<typeof PointRequestSchema>

export const SparseVectorSchema = z
  .object({
    indices: z.array(z.uint32().min(0)).meta({ description: 'Indices must be unique' }),
    values: z
      .array(z.float32())
      .meta({ description: 'Values and indices must be the same length' }),
  })
  .meta({ description: 'Sparse vector structure' })

export type SparseVector = z.infer<typeof SparseVectorSchema>

export const VectorOutputSchema = z
  .union([z.array(z.float32()), SparseVectorSchema, z.array(z.array(z.float32()))])
  .meta({ description: 'Vector Data stored in Point' })

export type VectorOutput = z.infer<typeof VectorOutputSchema>

export const VectorStructOutputSchema = z
  .union([
    z.array(z.float32()).meta({ examples: [[0.875, 0.140625, 0.897599995136261]] }),
    z.array(z.array(z.float32())).meta({
      examples: [
        [
          [0.875, 0.140625, 0.11020000278949738],
          [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
          [0.6209999918937683, 0.42187801003456116, 0.9375],
        ],
      ],
    }),
    z
      .record(z.string(), VectorOutputSchema)
      .meta({
        examples: [{ 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] }],
      }),
  ])
  .meta({ description: 'Vector data stored in Point' })

export type VectorStructOutput = z.infer<typeof VectorStructOutputSchema>

export const OrderValueSchema = z.union([
  z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [42] }),
  z.number().meta({ examples: [42.5] }),
])

export type OrderValue = z.infer<typeof OrderValueSchema>

export const RecordSchema = z
  .object({
    id: ExtendedPointIdSchema,
    payload: z
      .union([PayloadSchema, z.any().nullable()])
      .meta({ description: 'Payload - values assigned to the point' })
      .exactOptional(),
    vector: z
      .union([VectorStructOutputSchema, z.any().nullable()])
      .meta({ description: 'Vector of the point' })
      .exactOptional(),
    shard_key: z
      .union([ShardKeySchema, z.any().nullable()])
      .meta({ description: 'Shard Key' })
      .exactOptional(),
    order_value: z.union([OrderValueSchema, z.any().nullable()]).exactOptional(),
  })
  .meta({ description: 'Point data' })

export type Record = z.infer<typeof RecordSchema>

export const ScoredPointSchema = z
  .object({
    id: ExtendedPointIdSchema,
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({ description: 'Point version', examples: [3] }),
    score: z
      .float32()
      .meta({ description: 'Points vector distance to the query vector', examples: [0.75] }),
    payload: z
      .union([PayloadSchema, z.any().nullable()])
      .meta({ description: 'Payload - values assigned to the point' })
      .exactOptional(),
    vector: z
      .union([VectorStructOutputSchema, z.any().nullable()])
      .meta({ description: 'Vector of the point' })
      .exactOptional(),
    shard_key: z
      .union([ShardKeySchema, z.any().nullable()])
      .meta({ description: 'Shard Key' })
      .exactOptional(),
    order_value: z
      .union([OrderValueSchema, z.any().nullable()])
      .meta({ description: 'Order-by value' })
      .exactOptional(),
  })
  .meta({ description: 'Search result' })

export type ScoredPoint = z.infer<typeof ScoredPointSchema>

export const UpdateStatusSchema = z
  .enum(['acknowledged', 'completed', 'wait_timeout'])
  .meta({
    description:
      '`Acknowledged` - Request is saved to WAL and will be process in a queue. `Completed` - Request is completed, changes are actual. `WaitTimeout` - Request is waiting for timeout.',
  })

export type UpdateStatus = z.infer<typeof UpdateStatusSchema>

export const UpdateResultSchema = z.object({
  operation_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .meta({ description: 'Sequential number of the operation' })
    .exactOptional(),
  status: UpdateStatusSchema,
})

export type UpdateResult = z.infer<typeof UpdateResultSchema>

export const ValueVariantsSchema = z.union([
  z.string(),
  z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  z.boolean(),
])

export type ValueVariants = z.infer<typeof ValueVariantsSchema>

export const MatchValueSchema = z
  .object({ value: ValueVariantsSchema })
  .meta({ description: 'Exact match of the given value' })

export type MatchValue = z.infer<typeof MatchValueSchema>

export const MatchTextSchema = z
  .object({ text: z.string() })
  .meta({ description: 'Full-text match of the strings.' })

export type MatchText = z.infer<typeof MatchTextSchema>

export const MatchTextAnySchema = z
  .object({ text_any: z.string() })
  .meta({ description: 'Full-text match of at least one token of the string.' })

export type MatchTextAny = z.infer<typeof MatchTextAnySchema>

export const MatchPhraseSchema = z
  .object({ phrase: z.string() })
  .meta({ description: 'Full-text phrase match of the string.' })

export type MatchPhrase = z.infer<typeof MatchPhraseSchema>

export const MatchPrefixSchema = z
  .object({ prefix: z.string() })
  .meta({
    description:
      'Match keyword values that start with the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword matching. Served efficiently by a keyword index created with the `prefix` option.',
  })

export type MatchPrefix = z.infer<typeof MatchPrefixSchema>

export const MatchSubstringSchema = z
  .object({ substring: z.string() })
  .meta({
    description:
      'Match keyword values that contain the given string.\n\nByte-wise (hence, for valid UTF-8, character-wise) and case-sensitive, consistent with exact keyword and prefix matching. Served by a keyword index with the `prefix` option, through a scan of its key dictionary; without one, falls back to reading the payload.',
  })

export type MatchSubstring = z.infer<typeof MatchSubstringSchema>

export const AnyVariantsSchema = z.union([
  z.array(z.string()).refine((val) => new Set(val).size === val.length),
  z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .refine((val) => new Set(val).size === val.length),
])

export type AnyVariants = z.infer<typeof AnyVariantsSchema>

export const MatchAnySchema = z
  .object({ any: AnyVariantsSchema })
  .meta({ description: 'Exact match on any of the given values' })

export type MatchAny = z.infer<typeof MatchAnySchema>

export const MatchExceptSchema = z
  .object({ except: AnyVariantsSchema })
  .meta({ description: 'Should have at least one value not matching the any given values' })

export type MatchExcept = z.infer<typeof MatchExceptSchema>

export const MatchSchema = z
  .union([
    MatchValueSchema,
    MatchTextSchema,
    MatchTextAnySchema,
    MatchPhraseSchema,
    MatchPrefixSchema,
    MatchSubstringSchema,
    MatchAnySchema,
    MatchExceptSchema,
  ])
  .meta({ description: 'Match filter request' })

export type Match = z.infer<typeof MatchSchema>

export const RangeSchema = z
  .object({
    lt: z.number().nullable().meta({ description: 'point.key < range.lt' }).exactOptional(),
    gt: z.number().nullable().meta({ description: 'point.key > range.gt' }).exactOptional(),
    gte: z.number().nullable().meta({ description: 'point.key >= range.gte' }).exactOptional(),
    lte: z.number().nullable().meta({ description: 'point.key <= range.lte' }).exactOptional(),
  })
  .meta({ description: 'Range filter request' })

export type Range = z.infer<typeof RangeSchema>

export const DatetimeRangeSchema = z
  .object({
    lt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'point.key < range.lt' })
      .exactOptional(),
    gt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'point.key > range.gt' })
      .exactOptional(),
    gte: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'point.key >= range.gte' })
      .exactOptional(),
    lte: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'point.key <= range.lte' })
      .exactOptional(),
  })
  .meta({ description: 'Range filter request' })

export type DatetimeRange = z.infer<typeof DatetimeRangeSchema>

export const RangeInterfaceSchema = z.union([RangeSchema, DatetimeRangeSchema])

export type RangeInterface = z.infer<typeof RangeInterfaceSchema>

export const GeoPointSchema = z
  .object({ lon: z.number(), lat: z.number() })
  .meta({ description: 'Geo point payload schema' })

export type GeoPoint = z.infer<typeof GeoPointSchema>

export const GeoBoundingBoxSchema = z
  .object({ top_left: GeoPointSchema, bottom_right: GeoPointSchema })
  .meta({
    description:
      'Geo filter request\n\nMatches coordinates inside the rectangle, described by coordinates of lop-left and bottom-right edges',
  })

export type GeoBoundingBox = z.infer<typeof GeoBoundingBoxSchema>

export const GeoRadiusSchema = z
  .object({
    center: GeoPointSchema,
    radius: z.number().meta({ description: 'Radius of the area in meters' }),
  })
  .meta({
    description:
      'Geo filter request\n\nMatches coordinates inside the circle of `radius` and center with coordinates `center`',
  })

export type GeoRadius = z.infer<typeof GeoRadiusSchema>

export const GeoLineStringSchema = z
  .object({ points: z.array(GeoPointSchema) })
  .meta({ description: 'Ordered sequence of GeoPoints representing the line' })

export type GeoLineString = z.infer<typeof GeoLineStringSchema>

export const GeoPolygonSchema = z
  .object({
    exterior: GeoLineStringSchema,
    interiors: z
      .array(GeoLineStringSchema)
      .nullable()
      .meta({
        description:
          'Interior lines (if present) bound holes within the surface each GeoLineString must consist of a minimum of 4 points, and the first and last points must be the same.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Geo filter request\n\nMatches coordinates inside the polygon, defined by `exterior` and `interiors`',
  })

export type GeoPolygon = z.infer<typeof GeoPolygonSchema>

export const ValuesCountSchema = z
  .object({
    lt: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'point.key.length() < values_count.lt' })
      .exactOptional(),
    gt: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'point.key.length() > values_count.gt' })
      .exactOptional(),
    gte: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'point.key.length() >= values_count.gte' })
      .exactOptional(),
    lte: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'point.key.length() <= values_count.lte' })
      .exactOptional(),
  })
  .meta({ description: 'Values count filter request' })

export type ValuesCount = z.infer<typeof ValuesCountSchema>

export const FieldConditionSchema = z
  .object({
    key: z.string().meta({ description: 'Payload key' }),
    match: z
      .union([MatchSchema, z.any().nullable()])
      .meta({ description: 'Check if point has field with a given value' })
      .exactOptional(),
    range: z
      .union([RangeInterfaceSchema, z.any().nullable()])
      .meta({ description: 'Check if points value lies in a given range' })
      .exactOptional(),
    geo_bounding_box: z
      .union([GeoBoundingBoxSchema, z.any().nullable()])
      .meta({ description: 'Check if points geolocation lies in a given area' })
      .exactOptional(),
    geo_radius: z
      .union([GeoRadiusSchema, z.any().nullable()])
      .meta({ description: 'Check if geo point is within a given radius' })
      .exactOptional(),
    geo_polygon: z
      .union([GeoPolygonSchema, z.any().nullable()])
      .meta({ description: 'Check if geo point is within a given polygon' })
      .exactOptional(),
    values_count: z
      .union([ValuesCountSchema, z.any().nullable()])
      .meta({ description: 'Check number of values of the field' })
      .exactOptional(),
    is_empty: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Check that the field is empty, alternative syntax for `is_empty: "field_name"`',
      })
      .exactOptional(),
    is_null: z
      .boolean()
      .nullable()
      .meta({
        description: 'Check that the field is null, alternative syntax for `is_null: "field_name"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'All possible payload filtering conditions' })

export type FieldCondition = z.infer<typeof FieldConditionSchema>

export const PayloadFieldSchema = z
  .object({ key: z.string().meta({ description: 'Payload field name' }) })
  .meta({ description: 'Payload field' })

export type PayloadField = z.infer<typeof PayloadFieldSchema>

export const IsEmptyConditionSchema = z
  .object({ is_empty: PayloadFieldSchema })
  .meta({ description: 'Select points with empty payload for a specified field' })

export type IsEmptyCondition = z.infer<typeof IsEmptyConditionSchema>

export const IsNullConditionSchema = z
  .object({ is_null: PayloadFieldSchema })
  .meta({ description: 'Select points with null payload for a specified field' })

export type IsNullCondition = z.infer<typeof IsNullConditionSchema>

export const HasIdConditionSchema = z
  .object({
    has_id: z.array(ExtendedPointIdSchema).refine((val) => new Set(val).size === val.length),
  })
  .meta({ description: 'ID-based filtering condition' })

export type HasIdCondition = z.infer<typeof HasIdConditionSchema>

export const HasVectorConditionSchema = z
  .object({ has_vector: z.string() })
  .meta({ description: 'Filter points which have specific vector assigned' })

export type HasVectorCondition = z.infer<typeof HasVectorConditionSchema>

export const SliceSchema = z
  .object({
    total: z
      .uint32()
      .min(1)
      .meta({ description: 'Total number of disjoint slices the id space is split into' }),
    index: z.uint32().min(0).meta({ description: 'Which slice to select, must be in `0..total`' }),
  })
  .meta({
    description:
      'One of `total` disjoint deterministic slices of the id space.\n\nA point belongs to the slice iff `hash(id) % total == index`, where `hash` is SipHash-2-4 with a zero key over the canonical id bytes: 8 little-endian bytes for numeric ids, the 16 RFC 4122 bytes for UUIDs. For a fixed `total`, slices `0..total` are disjoint and together cover all points; membership is uniform regardless of the id scheme and stable across queries, segments, platforms and Qdrant versions.\n\nSlices with different `total` values are correlated (same hash, no salt): e.g. slice `0` of `total: 4` is a strict subset of slice `0` of `total: 2`. This keeps a smaller sample contained in a larger one.',
  })

export type Slice = z.infer<typeof SliceSchema>

export const SliceConditionSchema = z
  .object({ slice: SliceSchema })
  .meta({
    description:
      'Select points that fall into one of `total` disjoint deterministic slices of the id space, for parallel scans and reproducible sampling.',
  })

export type SliceCondition = z.infer<typeof SliceConditionSchema>

type FilterType = {
  should?:
    | z.infer<typeof ConditionSchema>
    | z.infer<typeof ConditionSchema>[]
    | ({ [key: string]: unknown } | null)
  min_should?: z.infer<typeof MinShouldSchema> | ({ [key: string]: unknown } | null)
  must?:
    | z.infer<typeof ConditionSchema>
    | z.infer<typeof ConditionSchema>[]
    | ({ [key: string]: unknown } | null)
  must_not?:
    | z.infer<typeof ConditionSchema>
    | z.infer<typeof ConditionSchema>[]
    | ({ [key: string]: unknown } | null)
}

export const FilterSchema: z.ZodType<FilterType> = z.strictObject({
  should: z
    .union([
      z.lazy(() => ConditionSchema),
      z.array(z.lazy(() => ConditionSchema)),
      z.any().nullable(),
    ])
    .meta({ description: 'At least one of those conditions should match' })
    .exactOptional(),
  min_should: z
    .union([z.lazy(() => MinShouldSchema), z.any().nullable()])
    .meta({ description: 'At least minimum amount of given conditions should match' })
    .exactOptional(),
  must: z
    .union([
      z.lazy(() => ConditionSchema),
      z.array(z.lazy(() => ConditionSchema)),
      z.any().nullable(),
    ])
    .meta({ description: 'All conditions must match' })
    .exactOptional(),
  must_not: z
    .union([
      z.lazy(() => ConditionSchema),
      z.array(z.lazy(() => ConditionSchema)),
      z.any().nullable(),
    ])
    .meta({ description: 'All conditions must NOT match' })
    .exactOptional(),
})

export type Filter = z.infer<typeof FilterSchema>

type ConditionType =
  | z.infer<typeof FieldConditionSchema>
  | z.infer<typeof IsEmptyConditionSchema>
  | z.infer<typeof IsNullConditionSchema>
  | z.infer<typeof HasIdConditionSchema>
  | z.infer<typeof HasVectorConditionSchema>
  | z.infer<typeof SliceConditionSchema>
  | z.infer<typeof NestedConditionSchema>
  | z.infer<typeof FilterSchema>

export const ConditionSchema: z.ZodType<ConditionType> = z.union([
  FieldConditionSchema,
  IsEmptyConditionSchema,
  IsNullConditionSchema,
  HasIdConditionSchema,
  HasVectorConditionSchema,
  SliceConditionSchema,
  z.lazy(() => NestedConditionSchema),
  z.lazy(() => FilterSchema),
])

export type Condition = z.infer<typeof ConditionSchema>

type NestedConditionType = { nested: z.infer<typeof NestedSchema> }

export const NestedConditionSchema: z.ZodType<NestedConditionType> = z.object({
  nested: z.lazy(() => NestedSchema),
})

export type NestedCondition = z.infer<typeof NestedConditionSchema>

type NestedType = { key: string; filter: z.infer<typeof FilterSchema> }

export const NestedSchema: z.ZodType<NestedType> = z
  .object({ key: z.string(), filter: z.lazy(() => FilterSchema) })
  .meta({ description: 'Select points with payload for a specified nested field' })

export type Nested = z.infer<typeof NestedSchema>

type MinShouldType = { conditions: z.infer<typeof ConditionSchema>[]; min_count: number }

export const MinShouldSchema: z.ZodType<MinShouldType> = z.object({
  conditions: z.array(z.lazy(() => ConditionSchema)),
  min_count: z.int().min(1),
})

export type MinShould = z.infer<typeof MinShouldSchema>

export const DirectionSchema = z.enum(['asc', 'desc'])

export type Direction = z.infer<typeof DirectionSchema>

export const StartFromSchema = z.union([
  z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  z.number(),
  z.iso.datetime({ offset: true }),
])

export type StartFrom = z.infer<typeof StartFromSchema>

export const OrderBySchema = z.object({
  key: z.string().meta({ description: 'Payload key to order by' }),
  direction: z
    .union([DirectionSchema, z.any().nullable()])
    .meta({ description: 'Direction of ordering: `asc` or `desc`. Default is ascending.' })
    .exactOptional(),
  start_from: z
    .union([StartFromSchema, z.any().nullable()])
    .meta({
      description:
        'Which payload value to start scrolling from. Default is the lowest value for `asc` and the highest for `desc`',
    })
    .exactOptional(),
})

export type OrderBy = z.infer<typeof OrderBySchema>

export const OrderByInterfaceSchema = z.union([z.string(), OrderBySchema])

export type OrderByInterface = z.infer<typeof OrderByInterfaceSchema>

export const ScrollRequestSchema = z
  .object({
    shard_key: z
      .union([ShardKeySelectorSchema, z.any().nullable()])
      .meta({
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      })
      .exactOptional(),
    offset: z
      .union([ExtendedPointIdSchema, z.any().nullable()])
      .meta({ description: 'Start ID to read points from.' })
      .exactOptional(),
    limit: z
      .int()
      .min(1)
      .nullable()
      .meta({ description: 'Page size. Default: 10' })
      .exactOptional(),
    filter: z
      .union([FilterSchema, z.any().nullable()])
      .meta({
        description:
          'Look only for points which satisfies this conditions. If not provided - all points.',
      })
      .exactOptional(),
    with_payload: z
      .union([WithPayloadInterfaceSchema, z.any().nullable()])
      .meta({ description: 'Select which payload to return with the response. Default is true.' })
      .exactOptional(),
    with_vector: WithVectorSchema.exactOptional(),
    order_by: z
      .union([OrderByInterfaceSchema, z.any().nullable()])
      .meta({ description: 'Order the records by a payload field.' })
      .exactOptional(),
  })
  .meta({ description: 'Scroll request - paginate over all points which matches given condition' })

export type ScrollRequest = z.infer<typeof ScrollRequestSchema>

export const ScrollResultSchema = z
  .object({
    points: z.array(RecordSchema).meta({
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
    next_page_offset: z
      .union([ExtendedPointIdSchema, z.any().nullable()])
      .meta({ description: 'Offset which should be used to retrieve a next page result' })
      .exactOptional(),
  })
  .meta({ description: 'Result of the points read request' })

export type ScrollResult = z.infer<typeof ScrollResultSchema>

export const WalConfigDiffSchema = z.object({
  wal_capacity_mb: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Size of a single WAL segment in MB' })
    .exactOptional(),
  wal_segments_ahead: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Number of WAL segments to create ahead of actually used ones' })
    .exactOptional(),
  wal_retain_closed: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Number of closed WAL segments to retain' })
    .exactOptional(),
})

export type WalConfigDiff = z.infer<typeof WalConfigDiffSchema>

export const MaxOptimizationThreadsSettingSchema = z.literal('auto')

export type MaxOptimizationThreadsSetting = z.infer<typeof MaxOptimizationThreadsSettingSchema>

export const MaxOptimizationThreadsSchema = z.union([
  MaxOptimizationThreadsSettingSchema,
  z.int().min(0),
])

export type MaxOptimizationThreads = z.infer<typeof MaxOptimizationThreadsSchema>

export const OptimizersConfigDiffSchema = z.object({
  deleted_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'The minimal fraction of deleted vectors in a segment, required to perform segment optimization',
    })
    .exactOptional(),
  vacuum_min_vector_number: z
    .int()
    .min(100)
    .nullable()
    .meta({
      description:
        'The minimal number of vectors in a segment, required to perform segment optimization',
    })
    .exactOptional(),
  default_segment_number: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Target amount of segments optimizer will try to keep. Real amount of segments may vary depending on multiple parameters: - Amount of stored points - Current write RPS\n\nIt is recommended to select default number of segments as a factor of the number of search threads, so that each segment would be handled evenly by one of the threads If `default_segment_number = 0`, will be automatically selected by the number of available CPUs',
    })
    .exactOptional(),
  max_segment_size: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        'Do not create segments larger than this size (in kilobytes). Large segments might require disproportionately long indexation times, therefore it makes sense to limit the size of segments.\n\nIf indexation speed have more priority for your - make this parameter lower. If search speed is more important - make this parameter higher. Note: 1Kb = 1 vector of size 256',
    })
    .exactOptional(),
  memmap_threshold: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Maximum size (in kilobytes) of vectors to store in-memory per segment. Segments larger than this threshold will be stored as read-only memmapped file.\n\nMemmap storage is disabled by default, to enable it, set this threshold to a reasonable value.\n\nTo disable memmap storage, set this to `0`.\n\nNote: 1Kb = 1 vector of size 256\n\nDeprecated since Qdrant 1.15.0',
      deprecated: true,
    })
    .exactOptional(),
  indexing_threshold: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Maximum size (in kilobytes) of vectors allowed for plain index, exceeding this threshold will enable vector indexing\n\nDefault value is 20,000, based on <https://github.com/google-research/google-research/blob/master/scann/docs/algorithms.md>.\n\nTo disable vector indexing, set to `0`.\n\nNote: 1kB = 1 vector of size 256.',
    })
    .exactOptional(),
  flush_interval_sec: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .meta({ description: 'Minimum interval between forced flushes.' })
    .exactOptional(),
  max_optimization_threads: z
    .union([MaxOptimizationThreadsSchema, z.any().nullable()])
    .meta({
      description:
        'Max number of threads (jobs) for running optimizations per shard. Note: each optimization job will also use `max_indexing_threads` threads by itself for index building. If "auto" - have no limit and choose dynamically to saturate CPU. If 0 - no optimization threads, optimizations will be disabled.',
    })
    .exactOptional(),
  prevent_unoptimized: z
    .boolean()
    .nullable()
    .default(null)
    .meta({
      description:
        'If enabled, the service will try to prevent the creation of large unoptimized segments. When enabled, new points written to segments larger than the indexing threshold are stored as "deferred points": they are persisted in the WAL and segments, but excluded from read/search results until the corresponding segments are optimized (e.g. indexed, quantized, or moved to mmap storage). Update requests with `wait=true` will only return after the deferred points become visible, which may significantly increase the perceived latency between submitting an update and its completion. Update requests with `wait=false` are not affected. Default is disabled.',
    })
    .exactOptional(),
})

export type OptimizersConfigDiff = z.infer<typeof OptimizersConfigDiffSchema>

export const StrictModeMultivectorSchema = z.object({
  max_vectors: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max number of vectors in a multivector' })
    .exactOptional(),
})

export type StrictModeMultivector = z.infer<typeof StrictModeMultivectorSchema>

export const StrictModeMultivectorConfigSchema = z.record(z.string(), StrictModeMultivectorSchema)

export type StrictModeMultivectorConfig = z.infer<typeof StrictModeMultivectorConfigSchema>

export const StrictModeSparseSchema = z.object({
  max_length: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max length of sparse vector' })
    .exactOptional(),
})

export type StrictModeSparse = z.infer<typeof StrictModeSparseSchema>

export const StrictModeSparseConfigSchema = z.record(z.string(), StrictModeSparseSchema)

export type StrictModeSparseConfig = z.infer<typeof StrictModeSparseConfigSchema>

export const StrictModeConfigSchema = z.object({
  enabled: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether strict mode is enabled for a collection or not.' })
    .exactOptional(),
  max_query_limit: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        "Max allowed `limit` parameter for all APIs that don't have their own max limit.",
    })
    .exactOptional(),
  max_timeout: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max allowed `timeout` parameter.' })
    .exactOptional(),
  unindexed_filtering_retrieve: z
    .boolean()
    .nullable()
    .meta({
      description: 'Allow usage of unindexed fields in retrieval based (e.g. search) filters.',
    })
    .exactOptional(),
  unindexed_filtering_update: z
    .boolean()
    .nullable()
    .meta({
      description: 'Allow usage of unindexed fields in filtered updates (e.g. delete by payload).',
    })
    .exactOptional(),
  require_tenant_filter: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Require filter-based reads (e.g. search, scroll, count, facet) to restrict results to tenants. Applies only when the collection has a payload index with `is_tenant: true`: the top-level `must` of the request filter must then contain a `match` (`value` or `any`) condition on one of the tenant keys. Reads by point id are not affected.',
    })
    .exactOptional(),
  search_max_hnsw_ef: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max HNSW ef value allowed in search parameters.' })
    .exactOptional(),
  search_allow_exact: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether exact search is allowed.' })
    .exactOptional(),
  search_max_oversampling: z
    .number()
    .nullable()
    .meta({ description: 'Max oversampling value allowed in search.' })
    .exactOptional(),
  upsert_max_batchsize: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max batchsize when upserting' })
    .exactOptional(),
  search_max_batchsize: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max batchsize when searching' })
    .exactOptional(),
  max_collection_vector_size_bytes: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max size of a collections vector storage in bytes, ignoring replicas.' })
    .exactOptional(),
  read_rate_limit: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max number of read operations per minute per replica' })
    .exactOptional(),
  write_rate_limit: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max number of write operations per minute per replica' })
    .exactOptional(),
  max_collection_payload_size_bytes: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max size of a collections payload storage in bytes' })
    .exactOptional(),
  max_points_count: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max number of points estimated in a collection' })
    .exactOptional(),
  filter_max_conditions: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max conditions a filter can have.' })
    .exactOptional(),
  condition_max_size: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max size of a condition, eg. items in `MatchAny`.' })
    .exactOptional(),
  multivector_config: z
    .union([StrictModeMultivectorConfigSchema, z.any().nullable()])
    .meta({ description: 'Multivector strict mode configuration' })
    .exactOptional(),
  sparse_config: z
    .union([StrictModeSparseConfigSchema, z.any().nullable()])
    .meta({ description: 'Sparse vector strict mode configuration' })
    .exactOptional(),
  max_payload_index_count: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Max number of payload indexes in a collection' })
    .exactOptional(),
  max_resident_memory_percent: z
    .int()
    .min(1)
    .max(100)
    .nullable()
    .meta({
      description:
        'Deprecated: use the node-wide quota config (`PUT /quotas`) instead, which caps the same resource for every collection. Scheduled for removal in 1.21.\n\nReject memory-consuming update operations (e.g. upsert, set payload) when the process resident memory exceeds this percentage of total system memory (or cgroup limit). Value in [1, 100]. Memory is a node-wide resource, so this only tightens the quota for one collection; it cannot lift it. Delete operations are not affected, so callers can still free memory.',
      deprecated: true,
    })
    .exactOptional(),
})

export type StrictModeConfig = z.infer<typeof StrictModeConfigSchema>

export const CreateCollectionSchema = z
  .object({
    vectors: VectorsConfigSchema.exactOptional(),
    shard_number: z
      .uint32()
      .min(1)
      .nullable()
      .default(null)
      .meta({
        description:
          'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
      })
      .exactOptional(),
    sharding_method: z
      .union([ShardingMethodSchema, z.any().nullable()])
      .default(null)
      .meta({
        description:
          'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
      })
      .exactOptional(),
    replication_factor: z
      .uint32()
      .min(1)
      .nullable()
      .default(null)
      .meta({ description: 'Number of shards replicas. Default is 1 Minimum is 1' })
      .exactOptional(),
    write_consistency_factor: z
      .uint32()
      .min(1)
      .nullable()
      .default(null)
      .meta({
        description:
          'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
      })
      .exactOptional(),
    on_disk_payload: z
      .boolean()
      .nullable()
      .default(null)
      .meta({
        description:
          "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
        deprecated: true,
      })
      .exactOptional(),
    payload: z
      .union([PayloadStorageParamsSchema, z.any().nullable()])
      .default(null)
      .meta({ description: 'Configuration of the payload storage' })
      .exactOptional(),
    id_tracker: z
      .union([IdTrackerParamsSchema, z.any().nullable()])
      .default(null)
      .meta({ description: 'Configuration of the point id tracker' })
      .exactOptional(),
    hnsw_config: z
      .union([HnswConfigDiffSchema, z.any().nullable()])
      .meta({
        description:
          'Custom params for HNSW index. If none - values from service configuration file are used.',
      })
      .exactOptional(),
    wal_config: z
      .union([WalConfigDiffSchema, z.any().nullable()])
      .meta({
        description:
          'Custom params for WAL. If none - values from service configuration file are used.',
      })
      .exactOptional(),
    optimizers_config: z
      .union([OptimizersConfigDiffSchema, z.any().nullable()])
      .meta({
        description:
          'Custom params for Optimizers.  If none - values from service configuration file are used.',
      })
      .exactOptional(),
    quantization_config: z
      .union([QuantizationConfigSchema, z.any().nullable()])
      .default(null)
      .meta({ description: 'Quantization parameters. If none - quantization is disabled.' })
      .exactOptional(),
    sparse_vectors: z
      .record(z.string(), SparseVectorParamsSchema)
      .nullable()
      .meta({ description: 'Sparse vector data config.' })
      .exactOptional(),
    strict_mode_config: z
      .union([StrictModeConfigSchema, z.any().nullable()])
      .meta({ description: 'Strict-mode config.' })
      .exactOptional(),
    metadata: z
      .union([PayloadSchema, z.any().nullable()])
      .meta({
        description:
          'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Operation for creating new collection and (optionally) specify index params',
  })

export type CreateCollection = z.infer<typeof CreateCollectionSchema>

export const DisabledSchema = z.literal('Disabled')

export type Disabled = z.infer<typeof DisabledSchema>

export const QuantizationConfigDiffSchema = z.union([
  ScalarQuantizationSchema,
  ProductQuantizationSchema,
  BinaryQuantizationSchema,
  TurboQuantizationSchema,
  DisabledSchema,
])

export type QuantizationConfigDiff = z.infer<typeof QuantizationConfigDiffSchema>

export const VectorParamsDiffSchema = z.object({
  hnsw_config: z
    .union([HnswConfigDiffSchema, z.any().nullable()])
    .meta({ description: 'Update params for HNSW index. If empty object - it will be unset.' })
    .exactOptional(),
  quantization_config: z
    .union([QuantizationConfigDiffSchema, z.any().nullable()])
    .meta({ description: 'Update params for quantization. If none - it is left unchanged.' })
    .exactOptional(),
  on_disk: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Deprecated: use `memory` instead. If true, vectors are served from disk, improving RAM usage at the cost of latency',
      deprecated: true,
    })
    .exactOptional(),
  memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the original vector storage. Overrides the deprecated `on_disk` flag if both are set. `pinned` is not supported for dense vector storage.',
    })
    .exactOptional(),
})

export type VectorParamsDiff = z.infer<typeof VectorParamsDiffSchema>

export const VectorsConfigDiffSchema = z
  .record(z.string(), VectorParamsDiffSchema)
  .meta({
    description:
      'Vector update params for multiple vectors\n\n{ "vector_name": { "hnsw_config": { "m": 8 } } }',
  })

export type VectorsConfigDiff = z.infer<typeof VectorsConfigDiffSchema>

export const CollectionParamsDiffSchema = z.object({
  replication_factor: z
    .uint32()
    .min(1)
    .nullable()
    .meta({ description: 'Number of replicas for each shard' })
    .exactOptional(),
  write_consistency_factor: z
    .uint32()
    .min(1)
    .nullable()
    .meta({
      description:
        'Minimal number successful responses from replicas to consider operation successful',
    })
    .exactOptional(),
  read_fan_out_factor: z
    .uint32()
    .min(0)
    .nullable()
    .meta({
      description:
        'Fan-out every read request to these many additional remote nodes (and return first available response)',
    })
    .exactOptional(),
  read_fan_out_delay_ms: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .meta({ description: 'Delay in milliseconds before sending read requests to remote nodes' })
    .exactOptional(),
  on_disk_payload: z
    .boolean()
    .nullable()
    .default(null)
    .meta({
      description:
        "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.",
      deprecated: true,
    })
    .exactOptional(),
  payload: z
    .union([PayloadStorageParamsSchema, z.any().nullable()])
    .meta({ description: 'Update params of the payload storage. If none - it is left unchanged.' })
    .exactOptional(),
  id_tracker: z
    .union([IdTrackerParamsSchema, z.any().nullable()])
    .meta({ description: 'Update params of the point id tracker. If none - it is left unchanged.' })
    .exactOptional(),
})

export type CollectionParamsDiff = z.infer<typeof CollectionParamsDiffSchema>

export const SparseVectorsConfigSchema = z.record(z.string(), SparseVectorParamsSchema)

export type SparseVectorsConfig = z.infer<typeof SparseVectorsConfigSchema>

export const UpdateCollectionSchema = z
  .object({
    vectors: z
      .union([VectorsConfigDiffSchema, z.any().nullable()])
      .meta({
        description:
          'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
      })
      .exactOptional(),
    optimizers_config: z
      .union([OptimizersConfigDiffSchema, z.any().nullable()])
      .meta({
        description:
          'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
      })
      .exactOptional(),
    params: z
      .union([CollectionParamsDiffSchema, z.any().nullable()])
      .meta({ description: 'Collection base params. If none - it is left unchanged.' })
      .exactOptional(),
    hnsw_config: z
      .union([HnswConfigDiffSchema, z.any().nullable()])
      .meta({
        description:
          'HNSW parameters to update for the collection index. If none - it is left unchanged.',
      })
      .exactOptional(),
    quantization_config: z
      .union([QuantizationConfigDiffSchema, z.any().nullable()])
      .default(null)
      .meta({ description: 'Quantization parameters to update. If none - it is left unchanged.' })
      .exactOptional(),
    sparse_vectors: z
      .union([SparseVectorsConfigSchema, z.any().nullable()])
      .meta({
        description: 'Map of sparse vector data parameters to update for each sparse vector.',
      })
      .exactOptional(),
    strict_mode_config: z.union([StrictModeConfigSchema, z.any().nullable()]).exactOptional(),
    metadata: z
      .union([PayloadSchema, z.any().nullable()])
      .meta({
        description:
          'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Operation for updating parameters of the existing collection' })

export type UpdateCollection = z.infer<typeof UpdateCollectionSchema>

export const CreateAliasSchema = z
  .object({ collection_name: z.string(), alias_name: z.string() })
  .meta({
    description:
      'Create alternative name for a collection. Collection will be available under both names for search, retrieve,',
  })

export type CreateAlias = z.infer<typeof CreateAliasSchema>

export const CreateAliasOperationSchema = z.object({ create_alias: CreateAliasSchema })

export type CreateAliasOperation = z.infer<typeof CreateAliasOperationSchema>

export const DeleteAliasSchema = z
  .object({ alias_name: z.string() })
  .meta({ description: 'Delete alias if exists' })

export type DeleteAlias = z.infer<typeof DeleteAliasSchema>

export const DeleteAliasOperationSchema = z
  .object({ delete_alias: DeleteAliasSchema })
  .meta({ description: 'Delete alias if exists' })

export type DeleteAliasOperation = z.infer<typeof DeleteAliasOperationSchema>

export const RenameAliasSchema = z
  .object({ old_alias_name: z.string(), new_alias_name: z.string() })
  .meta({ description: 'Change alias to a new one' })

export type RenameAlias = z.infer<typeof RenameAliasSchema>

export const RenameAliasOperationSchema = z
  .object({ rename_alias: RenameAliasSchema })
  .meta({ description: 'Change alias to a new one' })

export type RenameAliasOperation = z.infer<typeof RenameAliasOperationSchema>

export const AliasOperationsSchema = z
  .union([CreateAliasOperationSchema, DeleteAliasOperationSchema, RenameAliasOperationSchema])
  .meta({ description: 'Group of all the possible operations related to collection aliases' })

export type AliasOperations = z.infer<typeof AliasOperationsSchema>

export const ChangeAliasesOperationSchema = z
  .object({ actions: z.array(AliasOperationsSchema) })
  .meta({
    description:
      'Operation for performing changes of collection aliases. Alias changes are atomic, meaning that no collection modifications can happen between alias operations.',
  })

export type ChangeAliasesOperation = z.infer<typeof ChangeAliasesOperationSchema>

export const PayloadFieldSchemaSchema = z.union([
  PayloadSchemaTypeSchema,
  PayloadSchemaParamsSchema,
])

export type PayloadFieldSchema = z.infer<typeof PayloadFieldSchemaSchema>

export const CreateFieldIndexSchema = z.object({
  field_name: z.string(),
  field_schema: z.union([PayloadFieldSchemaSchema, z.any().nullable()]).exactOptional(),
})

export type CreateFieldIndex = z.infer<typeof CreateFieldIndexSchema>

export const PointIdsListSchema = z.object({
  points: z.array(ExtendedPointIdSchema),
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
})

export type PointIdsList = z.infer<typeof PointIdsListSchema>

export const FilterSelectorSchema = z.object({
  filter: FilterSchema,
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
})

export type FilterSelector = z.infer<typeof FilterSelectorSchema>

export const PointsSelectorSchema = z.union([PointIdsListSchema, FilterSelectorSchema])

export type PointsSelector = z.infer<typeof PointsSelectorSchema>

export const Bm25ConfigSchema = z
  .object({
    k: z
      .number()
      .default(1.2)
      .meta({
        description:
          'Controls term frequency saturation. Higher values mean term frequency has more impact. Default is 1.2',
      })
      .exactOptional(),
    b: z
      .number()
      .default(0.75)
      .meta({
        description:
          'Controls document length normalization. Ranges from 0 (no normalization) to 1 (full normalization). Higher values mean longer documents have less impact. Default is 0.75.',
      })
      .exactOptional(),
    avg_len: z
      .number()
      .default(256)
      .meta({ description: 'Expected average document length in the collection. Default is 256.' })
      .exactOptional(),
    tokenizer: TokenizerTypeSchema.exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({
        description:
          'Defines which language to use for text preprocessing. This parameter is used to construct default stopwords filter and stemmer. To disable language-specific processing, set `stemmer` to `{"type": "none"}` and configure an empty stopword set. The legacy `"language": "none"` hack is deprecated and may be rejected in a future release. If not specified, English is assumed.',
      })
      .exactOptional(),
    lowercase: z
      .boolean()
      .nullable()
      .meta({ description: 'Lowercase the text before tokenization. Default is `true`.' })
      .exactOptional(),
    ascii_folding: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true, normalize tokens by folding accented characters to ASCII (e.g., "ação" -> "acao"). Default is `false`.',
      })
      .exactOptional(),
    stopwords: z
      .union([StopwordsInterfaceSchema, z.any().nullable()])
      .meta({
        description:
          'Configuration of the stopwords filter. Supports list of pre-defined languages and custom stopwords. Default: initialized for specified `language` or English if not specified.',
      })
      .exactOptional(),
    stemmer: z
      .union([StemmingAlgorithmSchema, z.any().nullable()])
      .meta({
        description:
          'Configuration of the stemmer. Processes tokens to their root form. Default: initialized Snowball stemmer for specified `language` or English if not specified.',
      })
      .exactOptional(),
    min_token_len: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Minimum token length to keep. If token is shorter than this, it will be discarded. Default is `None`, which means no minimum length.',
      })
      .exactOptional(),
    max_token_len: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Maximum token length to keep. If token is longer than this, it will be discarded. Default is `None`, which means no maximum length.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of the local bm25 models.' })

export type Bm25Config = z.infer<typeof Bm25ConfigSchema>

export const DocumentOptionsSchema = z
  .union([z.any(), Bm25ConfigSchema])
  .meta({
    description:
      'Option variants for text documents. Ether general-purpose options or BM25-specific options. BM25-specific will only take effect if the `qdrant/bm25` is specified as a model.',
  })

export type DocumentOptions = z.infer<typeof DocumentOptionsSchema>

export const DocumentSchema = z
  .object({
    text: z
      .string()
      .meta({
        description:
          'Text of the document. This field will be used as input for the embedding model.',
        examples: ['This is a document text'],
      }),
    model: z
      .string()
      .min(1)
      .meta({
        description:
          'Name of the model used to generate the vector. List of available models depends on a provider.',
        examples: ['jinaai/jina-embeddings-v2-base-en'],
      }),
    options: z
      .union([DocumentOptionsSchema, z.any().nullable()])
      .meta({
        description:
          'Additional options for the model, will be passed to the inference service as-is. See model cards for available options.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'WARN: Work-in-progress, unimplemented\n\nText document for embedding. Requires inference infrastructure, unimplemented.',
  })

export type Document = z.infer<typeof DocumentSchema>

export const ImageSchema = z
  .object({
    image: z
      .any()
      .meta({
        description: 'Image data: base64 encoded image or an URL',
        examples: ['https://example.com/image.jpg'],
      }),
    model: z
      .string()
      .min(1)
      .meta({
        description:
          'Name of the model used to generate the vector. List of available models depends on a provider.',
        examples: ['Qdrant/clip-ViT-B-32-vision'],
      }),
    options: z
      .any()
      .nullable()
      .meta({ description: 'Parameters for the model Values of the parameters are model-specific' })
      .exactOptional(),
  })
  .meta({
    description:
      'WARN: Work-in-progress, unimplemented\n\nImage object for embedding. Requires inference infrastructure, unimplemented.',
  })

export type Image = z.infer<typeof ImageSchema>

export const InferenceObjectSchema = z
  .object({
    object: z
      .any()
      .meta({
        description:
          'Arbitrary data, used as input for the embedding model. Used if the model requires more than one input or a custom input.',
      }),
    model: z
      .string()
      .min(1)
      .meta({
        description:
          'Name of the model used to generate the vector. List of available models depends on a provider.',
        examples: ['jinaai/jina-embeddings-v2-base-en'],
      }),
    options: z
      .any()
      .nullable()
      .meta({ description: 'Parameters for the model Values of the parameters are model-specific' })
      .exactOptional(),
  })
  .meta({
    description:
      'WARN: Work-in-progress, unimplemented\n\nCustom object for embedding. Requires inference infrastructure, unimplemented.',
  })

export type InferenceObject = z.infer<typeof InferenceObjectSchema>

export const VectorSchema = z
  .union([
    z.array(z.float32()),
    SparseVectorSchema,
    z.array(z.array(z.float32())),
    DocumentSchema,
    ImageSchema,
    InferenceObjectSchema,
  ])
  .meta({
    description:
      'Vector Data Vectors can be described directly with values Or specified with source "objects" for inference',
  })

export type Vector = z.infer<typeof VectorSchema>

export const BatchVectorStructSchema = z.union([
  z.array(z.array(z.float32())),
  z.array(z.array(z.array(z.float32()))),
  z.record(z.string(), z.array(VectorSchema)),
  z.array(DocumentSchema),
  z.array(ImageSchema),
  z.array(InferenceObjectSchema),
])

export type BatchVectorStruct = z.infer<typeof BatchVectorStructSchema>

export const BatchSchema = z.object({
  ids: z.array(ExtendedPointIdSchema),
  vectors: BatchVectorStructSchema,
  payloads: z
    .array(z.union([PayloadSchema, z.any().nullable()]))
    .nullable()
    .exactOptional(),
})

export type Batch = z.infer<typeof BatchSchema>

export const UpdateModeSchema = z
  .enum(['upsert', 'insert_only', 'update_only'])
  .meta({
    description:
      'Defines the mode of the upsert operation\n\n* `upsert` - default mode, insert new points, update existing points * `insert_only` - only insert new points, do not update existing points * `update_only` - only update existing points, do not insert new points',
  })

export type UpdateMode = z.infer<typeof UpdateModeSchema>

export const PointsBatchSchema = z.object({
  batch: BatchSchema,
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
  update_filter: z
    .union([FilterSchema, z.any().nullable()])
    .meta({
      description:
        "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
    })
    .exactOptional(),
  update_mode: z
    .union([UpdateModeSchema, z.any().nullable()])
    .meta({
      description: 'Mode of the upsert operation: insert_only, upsert (default), update_only',
    })
    .exactOptional(),
})

export type PointsBatch = z.infer<typeof PointsBatchSchema>

export const VectorStructSchema = z
  .union([
    z.array(z.float32()).meta({ examples: [[0.875, 0.140625, 0.897599995136261]] }),
    z.array(z.array(z.float32())).meta({
      examples: [
        [
          [0.875, 0.140625, 0.11020000278949738],
          [0.7580000162124634, 0.28126001358032227, 0.9687100052833557],
          [0.6209999918937683, 0.42187801003456116, 0.9375],
        ],
      ],
    }),
    z
      .record(z.string(), VectorSchema)
      .meta({
        examples: [{ 'image-embeddings': [0.8730000257492065, 0.140625, 0.897599995136261] }],
      }),
    DocumentSchema,
    ImageSchema,
    InferenceObjectSchema,
  ])
  .meta({
    description: 'Full vector data per point separator with single and multiple vector modes',
  })

export type VectorStruct = z.infer<typeof VectorStructSchema>

export const PointStructSchema = z.object({
  id: ExtendedPointIdSchema,
  vector: VectorStructSchema,
  payload: z
    .union([PayloadSchema, z.any().nullable()])
    .meta({ description: 'Payload values (optional)' })
    .exactOptional(),
})

export type PointStruct = z.infer<typeof PointStructSchema>

export const PointsListSchema = z.object({
  points: z.array(PointStructSchema),
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
  update_filter: z
    .union([FilterSchema, z.any().nullable()])
    .meta({
      description:
        "Filter to apply when updating existing points. Only points matching this filter will be updated. Points that don't match will keep their current state. New points will be inserted regardless of the filter.",
    })
    .exactOptional(),
  update_mode: z
    .union([UpdateModeSchema, z.any().nullable()])
    .meta({
      description: 'Mode of the upsert operation: insert_only, upsert (default), update_only',
    })
    .exactOptional(),
})

export type PointsList = z.infer<typeof PointsListSchema>

export const PointInsertOperationsSchema = z.union([PointsBatchSchema, PointsListSchema])

export type PointInsertOperations = z.infer<typeof PointInsertOperationsSchema>

export const SetPayloadSchema = z
  .object({
    payload: PayloadSchema,
    points: z
      .array(ExtendedPointIdSchema)
      .nullable()
      .meta({ description: 'Assigns payload to each point in this list' })
      .exactOptional(),
    filter: z
      .union([FilterSchema, z.any().nullable()])
      .meta({ description: 'Assigns payload to each point that satisfy this filter condition' })
      .exactOptional(),
    shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
    key: z
      .string()
      .nullable()
      .meta({ description: 'Assigns payload to each point that satisfy this path of property' })
      .exactOptional(),
  })
  .meta({
    description: 'This data structure is used in API interface and applied across multiple shards',
  })

export type SetPayload = z.infer<typeof SetPayloadSchema>

export const DeletePayloadSchema = z
  .object({
    keys: z.array(z.string()).meta({ description: 'List of payload keys to remove from payload' }),
    points: z
      .array(ExtendedPointIdSchema)
      .nullable()
      .meta({ description: 'Deletes values from each point in this list' })
      .exactOptional(),
    filter: z
      .union([FilterSchema, z.any().nullable()])
      .meta({ description: 'Deletes values from points that satisfy this filter condition' })
      .exactOptional(),
    shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
  })
  .meta({
    description: 'This data structure is used in API interface and applied across multiple shards',
  })

export type DeletePayload = z.infer<typeof DeletePayloadSchema>

export const PeerInfoSchema = z
  .object({ uri: z.string() })
  .meta({ description: 'Information of a peer in the cluster' })

export type PeerInfo = z.infer<typeof PeerInfoSchema>

export const StateRoleSchema = z
  .enum(['Follower', 'Candidate', 'Leader', 'PreCandidate'])
  .meta({ description: 'Role of the peer in the consensus' })

export type StateRole = z.infer<typeof StateRoleSchema>

export const RaftInfoSchema = z
  .object({
    term: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({
        description:
          'Raft divides time into terms of arbitrary length, each beginning with an election. If a candidate wins the election, it remains the leader for the rest of the term. The term number increases monotonically. Each server stores the current term number which is also exchanged in every communication.',
      }),
    commit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({
        description:
          'The index of the latest committed (finalized) operation that this peer is aware of.',
      }),
    pending_operations: z
      .int()
      .min(0)
      .meta({ description: 'Number of consensus operations pending to be applied on this peer' }),
    leader: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .nullable()
      .meta({ description: 'Leader of the current term' })
      .exactOptional(),
    role: z
      .union([StateRoleSchema, z.any().nullable()])
      .meta({ description: 'Role of this peer in the current term' })
      .exactOptional(),
    is_voter: z.boolean().meta({ description: 'Is this peer a voter or a learner' }),
  })
  .meta({ description: 'Summary information about the current raft state' })

export type RaftInfo = z.infer<typeof RaftInfoSchema>

export const ConsensusThreadStatusSchema = z
  .xor([
    z.object({
      consensus_thread_status: z.literal('working'),
      last_update: z.iso.datetime({ offset: true }),
    }),
    z.object({ consensus_thread_status: z.literal('stopped') }),
    z.object({ consensus_thread_status: z.literal('stopped_with_err'), err: z.string() }),
  ])
  .meta({ description: 'Information about current consensus thread status' })

export type ConsensusThreadStatus = z.infer<typeof ConsensusThreadStatusSchema>

export const MessageSendErrorsSchema = z
  .object({
    count: z.int().min(0),
    latest_error: z.string().nullable().exactOptional(),
    latest_error_timestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp of the latest error' })
      .exactOptional(),
  })
  .meta({ description: 'Message send failures for a particular peer' })

export type MessageSendErrors = z.infer<typeof MessageSendErrorsSchema>

export const ClusterStatusSchema = z
  .xor([
    z.object({ status: z.literal('disabled') }),
    z
      .object({
        status: z.literal('enabled'),
        peer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .meta({ description: 'ID of this peer' }),
        peers: z
          .record(z.string(), PeerInfoSchema)
          .meta({ description: 'Peers composition of the cluster with main information' }),
        raft_info: RaftInfoSchema,
        consensus_thread_status: ConsensusThreadStatusSchema,
        message_send_failures: z
          .record(z.string(), MessageSendErrorsSchema)
          .meta({
            description:
              'Consequent failures of message send operations in consensus by peer address. On the first success to send to that peer - entry is removed from this hashmap.',
          }),
      })
      .meta({ description: 'Description of enabled cluster' }),
  ])
  .meta({ description: 'Information about current cluster status and structure' })

export type ClusterStatus = z.infer<typeof ClusterStatusSchema>

export const SnapshotDescriptionSchema = z
  .object({
    name: z.string(),
    creation_time: z.string().nullable().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n)),
    checksum: z.string().nullable().exactOptional(),
  })
  .meta({
    examples: [
      {
        name: 'my-collection-3766212330831337-2024-07-22-08-31-55.snapshot',
        creation_time: '2022-08-04T10:49:10',
        size: 1000000,
        checksum: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
      },
    ],
  })

export type SnapshotDescription = z.infer<typeof SnapshotDescriptionSchema>

export const CountRequestSchema = z
  .object({
    shard_key: z
      .union([ShardKeySelectorSchema, z.any().nullable()])
      .meta({
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      })
      .exactOptional(),
    filter: z
      .union([FilterSchema, z.any().nullable()])
      .meta({ description: 'Look only for points which satisfies this conditions' })
      .exactOptional(),
    exact: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Count Request Counts the number of points which satisfy the given filter. If filter is not provided, the count of all points in the collection will be returned.',
  })

export type CountRequest = z.infer<typeof CountRequestSchema>

export const CountResultSchema = z.object({
  count: z.int().min(0).meta({ description: 'Number of points which satisfy the conditions' }),
})

export type CountResult = z.infer<typeof CountResultSchema>

export const ReplicaStateSchema = z
  .enum([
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
  ])
  .meta({ description: 'State of the single shard within a replica set.' })

export type ReplicaState = z.infer<typeof ReplicaStateSchema>

export const LocalShardInfoSchema = z.object({
  shard_id: z.uint32().min(0).meta({ description: 'Local shard id' }),
  shard_key: z
    .union([ShardKeySchema, z.any().nullable()])
    .meta({ description: 'User-defined sharding key' })
    .exactOptional(),
  points_count: z.int().min(0).meta({ description: 'Number of points in the shard' }),
  state: ReplicaStateSchema,
})

export type LocalShardInfo = z.infer<typeof LocalShardInfoSchema>

export const RemoteShardInfoSchema = z.object({
  shard_id: z.uint32().min(0).meta({ description: 'Remote shard id' }),
  shard_key: z
    .union([ShardKeySchema, z.any().nullable()])
    .meta({ description: 'User-defined sharding key' })
    .exactOptional(),
  peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ description: 'Remote peer id' }),
  state: ReplicaStateSchema,
})

export type RemoteShardInfo = z.infer<typeof RemoteShardInfoSchema>

export const ShardTransferMethodSchema = z
  .enum(['stream_records', 'snapshot', 'wal_delta', 'resharding_stream_records'])
  .meta({
    description:
      'Methods for transferring a shard from one node to another.\n\n- `stream_records` - Stream all shard records in batches until the whole shard is transferred.\n\n- `snapshot` - Snapshot the shard, transfer and restore it on the receiver.\n\n- `wal_delta` - Attempt to transfer shard difference by WAL delta.\n\n- `resharding_stream_records` - Shard transfer for resharding: stream all records in batches until all points are transferred.',
  })

export type ShardTransferMethod = z.infer<typeof ShardTransferMethodSchema>

export const ShardTransferInfoSchema = z.object({
  shard_id: z.uint32().min(0),
  to_shard_id: z
    .uint32()
    .min(0)
    .nullable()
    .meta({
      description:
        'Target shard ID if different than source shard ID\n\nUsed exclusively with `ReshardingStreamRecords` transfer method.',
    })
    .exactOptional(),
  from: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ description: 'Source peer id' }),
  to: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ description: 'Destination peer id' }),
  sync: z
    .boolean()
    .meta({
      description:
        'If `true` transfer is a synchronization of a replicas If `false` transfer is a moving of a shard from one peer to another',
    }),
  method: z.union([ShardTransferMethodSchema, z.any().nullable()]).exactOptional(),
  comment: z
    .string()
    .nullable()
    .meta({
      description:
        'A human-readable report of the transfer progress. Available only on the source peer, and on the target peer during snapshot recovery.',
    })
    .exactOptional(),
})

export type ShardTransferInfo = z.infer<typeof ShardTransferInfoSchema>

export const ReshardingDirectionSchema = z
  .enum(['up', 'down'])
  .meta({
    description:
      'Resharding direction, scale up or down in number of shards\n\n- `up` - Scale up, add a new shard\n\n- `down` - Scale down, remove a shard',
  })

export type ReshardingDirection = z.infer<typeof ReshardingDirectionSchema>

export const ReshardingInfoSchema = z.object({
  direction: ReshardingDirectionSchema,
  shard_id: z.uint32().min(0),
  peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  shard_key: z.union([ShardKeySchema, z.any().nullable()]).exactOptional(),
})

export type ReshardingInfo = z.infer<typeof ReshardingInfoSchema>

export const CollectionClusterInfoSchema = z
  .object({
    peer_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n))
      .meta({ description: 'ID of this peer' }),
    shard_count: z.int().min(0).meta({ description: 'Total number of shards' }),
    local_shards: z.array(LocalShardInfoSchema).meta({ description: 'Local shards' }),
    remote_shards: z.array(RemoteShardInfoSchema).meta({ description: 'Remote shards' }),
    shard_transfers: z.array(ShardTransferInfoSchema).meta({ description: 'Shard transfers' }),
    resharding_operations: z
      .array(ReshardingInfoSchema)
      .nullable()
      .meta({ description: 'Resharding operations' })
      .exactOptional(),
  })
  .meta({ description: 'Current clustering distribution for the collection' })

export type CollectionClusterInfo = z.infer<typeof CollectionClusterInfoSchema>

export const AppFeaturesTelemetrySchema = z.object({
  debug: z.boolean(),
  service_debug_feature: z.boolean(),
  recovery_mode: z.boolean(),
  gpu: z.boolean(),
  rocksdb: z.boolean(),
  staging: z.boolean(),
})

export type AppFeaturesTelemetry = z.infer<typeof AppFeaturesTelemetrySchema>

export const FeatureFlagsSchema = z.object({
  all: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Magic feature flag that enables all features.\n\nNote that this will only be applied to all flags when passed into [`init_feature_flags`].',
    })
    .exactOptional(),
  incremental_hnsw_building: z
    .boolean()
    .default(true)
    .meta({ description: 'Use incremental HNSW building.\n\nEnabled by default in Qdrant 1.14.1.' })
    .exactOptional(),
  appendable_quantization: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Use appendable quantization in appendable plain segments.\n\nEnabled by default in Qdrant 1.16.0.',
    })
    .exactOptional(),
  single_file_mmap_vector_storage: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Use single-file mmap in-ram vector storage (InRamMmap)\n\nEnabled by default in Qdrant 1.18.3+',
    })
    .exactOptional(),
  async_payload_storage: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Allow the io_uring-based payload storage implementation. When disabled, io_uring payload storage is *never* used. When enabled, payload storage backend is decided based on `storage.performance.io_uring` option and payload storage type.',
    })
    .exactOptional(),
  async_hnsw_graph: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Allow the batched io_uring-based HNSW graph search. When disabled, the HNSW graph is *never* opened on io_uring. When enabled, the graph backend is decided based on `storage.performance.io_uring` option and links placement.',
    })
    .exactOptional(),
  write_segment_manifest: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Write a segment manifest (`segments_manifest.json`, next to the `segments/` directory) listing the shard's segments and their state, so out-of-process readers can discover segments without scanning the filesystem.",
    })
    .exactOptional(),
  append_only_mutations: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Build new segments in append-only mode: in-place point mutations become clone-and-tombstone appends instead. Intended for testing the append-only storage path.',
    })
    .exactOptional(),
  compact_bitmask: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Persist write-once bitmasks in the compact `StoredBitmask` format instead of raw dense bitslices. Only gates writing: both formats are always readable.',
    })
    .exactOptional(),
  append_only_storages: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Create Blobstore-backed storages (payload storage, appendable field indexes, sparse vectors) in the append-only Logstore mode. Gates creation only: an existing storage keeps its persisted mode, and both modes are always readable.\n\nImplies [`Self::append_only_mutations`], enforced by [`init_feature_flags`].',
    })
    .exactOptional(),
  compact_logstore_tracker: z
    .boolean()
    .default(false)
    .meta({
      description:
        'In non-appendable segments built by the optimizer, store the tracker of an append-only payload storage in the compacted format: read into RAM whole on open instead of one lookup per value. Only has an effect together with [`Self::append_only_storages`]. Gates creation only: both formats are always readable.',
    })
    .exactOptional(),
  transfer_raw_points: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Transfer points as storage-native bytes (raw points), for every collection rather than only those whose vector storage would lose precision in a decode-encode round-trip (TurboQuant).\n\nRead on the sending side only, where the transfer batch is prepared: nodes accept raw points regardless.',
    })
    .exactOptional(),
  transfer_raw_payloads: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Send the payload of a raw point as the byte blob it is stored as, so the sending node does not parse it and neither node builds a protobuf value tree for it. The receiving node still parses the blob, once, when the operation is applied. Only has an effect on points transferred raw, see [`Self::transfer_raw_points`].\n\nRead on the sending side only: nodes accept raw payloads regardless.',
    })
    .exactOptional(),
  combined_vector_storage: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When `hnsw_config.inline_storage` enabled, use the `GraphInline` vector storage (aka inline-storage without standalone vector storage) for new segments.\n\nExisting `GraphInline` segments are always readable, regardless of this flag.',
    })
    .exactOptional(),
  versioned_deletes: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Record the version of every delete, in formats older readers cannot parse: versioned delete entries in appendable mappings logs, and a delete log next to the deleted mask of immutable segments, which takes their deletes in place of the mask. Followers use the versions to never apply the delete of a moved point before they see its new copy. Gates writing only: both formats are always read, and the deletes of an immutable segment are the union of its mask and its log.',
    })
    .exactOptional(),
  pipnn_graph_building: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Build the main HNSW graph of large segments with PiPNN instead of inserting point by point. When disabled, PiPNN is *never* used and graphs are built with HNSW, whatever the `indexing_algorithm` of the HNSW config. When enabled, the `auto` algorithm uses PiPNN where it applies: segments that are large enough, have no older graph to build from, and whose vectors support it. Only changes how graphs are built: the resulting graph has the same format either way.\n\nDisabled by default.',
    })
    .exactOptional(),
  serverless_compatible: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Serverless-compatible deployment mode. Implies [`Self::write_segment_manifest`], [`Self::append_only_mutations`], [`Self::compact_bitmask`], [`Self::append_only_storages`], [`Self::compact_logstore_tracker`] and [`Self::versioned_deletes`].\n\nNote that this will only be applied when passed into [`init_feature_flags`].',
    })
    .exactOptional(),
})

export type FeatureFlags = z.infer<typeof FeatureFlagsSchema>

export const LowMemoryModeSchema = z
  .xor([
    z
      .literal('disabled')
      .meta({ description: 'No special handling. Every component loads as persisted.' }),
    z
      .literal('no_resident')
      .meta({
        description:
          'Load RAM-friendly components as their on-disk variants where possible:\n\n* Quantization is loaded as if `always_ram = false`. * Payload field indexes are loaded as if `on_disk = true`. * Payload storage is loaded as the mmap variant (lazy populate).',
      }),
    z
      .literal('no_populate')
      .meta({
        description:
          'Same as [`LowMemoryMode::NoResident`], plus mmap page population is skipped on load (for original vectors, HNSW graph and payload storage).',
      }),
  ])
  .meta({
    description:
      'Controls how segments are loaded on startup to reduce memory pressure.\n\nConfigured via `storage.low_memory_mode` in the configuration file.\n\nThis setting only affects *loading* — it never modifies the persisted configuration of any segment. The same data directory will behave differently depending on how this mode is set at startup, which makes it safe to toggle for recovery from out-of-memory crash loops.',
  })

export type LowMemoryMode = z.infer<typeof LowMemoryModeSchema>

export const HnswGlobalConfigSchema = z.object({
  healing_threshold: z
    .number()
    .min(0)
    .max(1)
    .default(0.3)
    .meta({
      description:
        'Enable HNSW healing if the ratio of missing points is no more than this value. To disable healing completely, set this value to `0.0`.',
    })
    .exactOptional(),
})

export type HnswGlobalConfig = z.infer<typeof HnswGlobalConfigSchema>

export const ContainerRuntimeSchema = z
  .enum(['none', 'docker', 'kubernetes', 'other'])
  .meta({ description: 'Container runtime Qdrant is running under (`none` if bare metal).' })

export type ContainerRuntime = z.infer<typeof ContainerRuntimeSchema>

export const CpuEndianSchema = z.enum(['little', 'big', 'other'])

export type CpuEndian = z.infer<typeof CpuEndianSchema>

export const GpuDeviceTelemetrySchema = z.object({ name: z.string() })

export type GpuDeviceTelemetry = z.infer<typeof GpuDeviceTelemetrySchema>

export const RunningEnvironmentTelemetrySchema = z.object({
  distribution: z.string().nullable().exactOptional(),
  distribution_version: z.string().nullable().exactOptional(),
  is_docker: z.boolean(),
  container_runtime: ContainerRuntimeSchema,
  cores: z.int().min(0).nullable().exactOptional(),
  cpu_cores_used: z
    .float32()
    .nullable()
    .meta({
      description:
        'Average number of CPU cores used by this process over roughly the last two seconds. `None` on unsupported platforms, before two samples are collected, or on transient failures reading process CPU time.',
    })
    .exactOptional(),
  ram_size: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description: 'Effective total memory for this process in KiB (cgroup limit or host RAM).',
    })
    .exactOptional(),
  disk_size: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        "Size in KiB of the filesystem hosting Qdrant's /storage path (if not available, fallback to host disk size)",
    })
    .exactOptional(),
  cpu_flags: z.string(),
  cpu_endian: z.union([CpuEndianSchema, z.any().nullable()]).exactOptional(),
  gpu_devices: z.array(GpuDeviceTelemetrySchema).nullable().exactOptional(),
})

export type RunningEnvironmentTelemetry = z.infer<typeof RunningEnvironmentTelemetrySchema>

export const AuditTelemetrySchema = z.object({
  dir: z.string(),
  rotation: z.string(),
  max_log_files: z.int().min(0),
  trust_forwarded_headers: z.boolean(),
  log_api: z.boolean(),
  output: z.string(),
  dir_size_bytes: z.int().min(0).nullable().exactOptional(),
})

export type AuditTelemetry = z.infer<typeof AuditTelemetrySchema>

export const AppBuildTelemetrySchema = z.object({
  name: z.string(),
  version: z.string(),
  features: z.union([AppFeaturesTelemetrySchema, z.any().nullable()]).exactOptional(),
  runtime_features: z.union([FeatureFlagsSchema, z.any().nullable()]).exactOptional(),
  low_memory_mode: z.union([LowMemoryModeSchema, z.any().nullable()]).exactOptional(),
  hnsw_global_config: z.union([HnswGlobalConfigSchema, z.any().nullable()]).exactOptional(),
  system: z.union([RunningEnvironmentTelemetrySchema, z.any().nullable()]).exactOptional(),
  jwt_rbac: z.boolean().nullable().exactOptional(),
  hide_jwt_dashboard: z.boolean().nullable().exactOptional(),
  audit: z.union([AuditTelemetrySchema, z.any().nullable()]).exactOptional(),
  startup: z.iso.datetime({ offset: true }),
})

export type AppBuildTelemetry = z.infer<typeof AppBuildTelemetrySchema>

export const CollectionConfigTelemetrySchema = z.object({
  params: CollectionParamsSchema,
  hnsw_config: HnswConfigSchema,
  optimizer_config: OptimizersConfigSchema,
  wal_config: WalConfigSchema,
  quantization_config: z
    .union([QuantizationConfigSchema, z.any().nullable()])
    .default(null)
    .exactOptional(),
  strict_mode_config: z.union([StrictModeConfigOutputSchema, z.any().nullable()]).exactOptional(),
  uuid: z.uuid().nullable().default(null).exactOptional(),
  metadata: z
    .union([PayloadSchema, z.any().nullable()])
    .meta({ description: 'Arbitrary JSON metadata for the collection' })
    .exactOptional(),
})

export type CollectionConfigTelemetry = z.infer<typeof CollectionConfigTelemetrySchema>

export const ShardStatusSchema = z
  .enum(['green', 'yellow', 'grey', 'red'])
  .meta({
    description:
      "Current state of the shard (supports same states as the collection)\n\n`Green` - all good. `Yellow` - optimization is running, 'Grey' - optimizations are possible but not triggered, `Red` - some operations failed and was not recovered",
  })

export type ShardStatus = z.infer<typeof ShardStatusSchema>

export const SegmentTypeSchema = z
  .enum(['plain', 'indexed', 'special'])
  .meta({ description: 'Type of segment' })

export type SegmentType = z.infer<typeof SegmentTypeSchema>

export const IoBackendSchema = z
  .enum(['mmap', 'io_uring'])
  .meta({
    description:
      'Universal I/O backend that is used to read files.\n\nDecided when the component is opened based on `storage.performance.io_uring` option, component memory placement and kernel io_uring support.\n\nOptions:\n\n* `Mmap` - Reads are served by the page cache through a memory mapping.\n\n* `IoUring` - Reads are submitted to the kernel with io_uring.',
  })

export type IoBackend = z.infer<typeof IoBackendSchema>

export const VectorDataInfoSchema = z.object({
  num_vectors: z.int().min(0),
  num_indexed_vectors: z.int().min(0),
  num_deleted_vectors: z.int().min(0),
  io_backend: z
    .union([IoBackendSchema, z.any().nullable()])
    .meta({
      description:
        'Universal I/O backend that this vector storage reads files with. Absent if vector storage does not support configurable backends or only supports a single backend type.',
    })
    .exactOptional(),
})

export type VectorDataInfo = z.infer<typeof VectorDataInfoSchema>

export const SegmentInfoSchema = z
  .object({
    uuid: z.uuid(),
    segment_type: SegmentTypeSchema,
    num_vectors: z.int().min(0),
    num_points: z.int().min(0),
    num_deferred_points: z.int().min(0).nullable().exactOptional(),
    num_deleted_deferred_points: z.int().min(0).nullable().exactOptional(),
    num_indexed_vectors: z.int().min(0),
    num_deleted_vectors: z.int().min(0),
    vectors_size_bytes: z
      .int()
      .min(0)
      .meta({
        description:
          'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
      }),
    payloads_size_bytes: z
      .int()
      .min(0)
      .meta({ description: 'An estimation of the effective amount of bytes used for payloads' }),
    ram_usage_bytes: z.int().min(0),
    disk_usage_bytes: z.int().min(0),
    is_appendable: z.boolean(),
    index_schema: z.record(z.string(), PayloadIndexInfoSchema),
    vector_data: z.record(z.string(), VectorDataInfoSchema),
    payload_storage_io_backend: z
      .union([IoBackendSchema, z.any().nullable()])
      .meta({
        description:
          'Universal I/O backend that payload storage reads files with. Absent if payload storage does not support configurable backends or only supports a single backend type.',
      })
      .exactOptional(),
    deferred_internal_id: z
      .uint32()
      .min(0)
      .nullable()
      .meta({
        description:
          'Internal ID from which points are deferred (hidden from reads). Only set for appendable segments.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Aggregated information about segment' })

export type SegmentInfo = z.infer<typeof SegmentInfoSchema>

export const VectorStorageTypeSchema = z
  .xor([
    z
      .literal('Memory')
      .meta({
        description:
          'Storage in memory (RAM)\n\nWill be very fast at the cost of consuming a lot of memory.',
      }),
    z
      .literal('Mmap')
      .meta({
        description:
          'Storage in mmap file, not appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
      }),
    z
      .literal('ChunkedMmap')
      .meta({
        description:
          'Storage in chunked mmap files, appendable\n\nSearch performance is defined by disk speed and the fraction of vectors that fit in memory.',
      }),
    z
      .literal('InRamChunkedMmap')
      .meta({
        description:
          'Same as `ChunkedMmap`, but vectors are forced to be locked in RAM In this way we avoid cold requests to disk, but risk to run out of memory',
      }),
    z
      .literal('InRamMmap')
      .meta({
        description: 'Storage in a single mmap file, not appendable Pre-fetched into RAM on load',
      }),
    z
      .literal('GraphInline')
      .meta({
        description:
          'Vectors are inlined in the HNSW links file, not in a dedicated storage. Not appendable.',
      }),
  ])
  .meta({ description: 'Storage types for vectors' })

export type VectorStorageType = z.infer<typeof VectorStorageTypeSchema>

export const IndexesSchema = z
  .xor([
    z
      .object({ type: z.literal('plain'), options: z.object({}) })
      .meta({
        description:
          'Do not use any index, scan whole vector collection during search. Guarantee 100% precision, but may be time consuming on large collections.',
      }),
    z
      .object({ type: z.literal('hnsw'), options: HnswConfigSchema })
      .meta({
        description:
          'Use filterable HNSW index for approximate search. Is very fast even on a very huge collections, but require additional space to store index and additional time to build it.',
      }),
  ])
  .meta({ description: 'Vector index configuration' })

export type Indexes = z.infer<typeof IndexesSchema>

export const VectorStorageDatatypeSchema = z
  .enum(['float32', 'float16', 'uint8', 'turbo4', 'turbo8', 'turbo16'])
  .meta({ description: 'Storage types for vectors' })

export type VectorStorageDatatype = z.infer<typeof VectorStorageDatatypeSchema>

export const VectorDataConfigSchema = z
  .object({
    size: z.int().min(0).meta({ description: 'Size/dimensionality of the vectors used' }),
    distance: DistanceSchema,
    storage_type: VectorStorageTypeSchema,
    index: IndexesSchema,
    quantization_config: z
      .union([QuantizationConfigSchema, z.any().nullable()])
      .meta({ description: 'Vector specific quantization config that overrides collection config' })
      .exactOptional(),
    multivector_config: z
      .union([MultiVectorConfigSchema, z.any().nullable()])
      .meta({ description: 'Vector specific configuration to enable multiple vectors per point' })
      .exactOptional(),
    datatype: z
      .union([VectorStorageDatatypeSchema, z.any().nullable()])
      .meta({ description: 'Vector specific configuration to set specific storage element type' })
      .exactOptional(),
  })
  .meta({ description: 'Config of single vector data storage' })

export type VectorDataConfig = z.infer<typeof VectorDataConfigSchema>

export const SparseIndexTypeSchema = z
  .xor([
    z.literal('MutableRam').meta({ description: 'Mutable RAM sparse index' }),
    z.literal('ImmutableRam').meta({ description: 'Immutable RAM sparse index' }),
    z.literal('Mmap').meta({ description: 'Mmap sparse index' }),
  ])
  .meta({ description: 'Sparse index types' })

export type SparseIndexType = z.infer<typeof SparseIndexTypeSchema>

export const SparseIndexConfigSchema = z
  .object({
    full_scan_threshold: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'We prefer a full scan search upto (excluding) this number of vectors.\n\nNote: this is number of vectors, not KiloBytes.',
      })
      .exactOptional(),
    index_type: SparseIndexTypeSchema,
    datatype: z
      .union([VectorStorageDatatypeSchema, z.any().nullable()])
      .meta({ description: 'Datatype used to store weights in the index.' })
      .exactOptional(),
    memory: z
      .union([MemorySchema, z.any().nullable()])
      .meta({
        description:
          'Requested memory placement of the index.\n\nThe structural decision is carried by `index_type`; this field additionally distinguishes `cold` from `cached` for the mmap index variant.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for sparse inverted index.' })

export type SparseIndexConfig = z.infer<typeof SparseIndexConfigSchema>

export const SparseVectorStorageTypeSchema = z.xor([
  z.literal('mmap').meta({ description: 'Storage in memory maps (gridstore storage)' }),
])

export type SparseVectorStorageType = z.infer<typeof SparseVectorStorageTypeSchema>

export const SparseVectorDataConfigSchema = z
  .object({
    index: SparseIndexConfigSchema,
    storage_type: SparseVectorStorageTypeSchema.exactOptional(),
    modifier: z
      .union([ModifierSchema, z.any().nullable()])
      .meta({
        description: 'Configures addition value modifications for sparse vectors. Default: none',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config of single sparse vector data storage' })

export type SparseVectorDataConfig = z.infer<typeof SparseVectorDataConfigSchema>

export const PayloadStorageTypeSchema = z
  .xor([z.object({ type: z.literal('mmap') }), z.object({ type: z.literal('in_ram_mmap') })])
  .meta({ description: 'Type of payload storage' })

export type PayloadStorageType = z.infer<typeof PayloadStorageTypeSchema>

export const SegmentConfigSchema = z.object({
  vector_data: z.record(z.string(), VectorDataConfigSchema).default({}).exactOptional(),
  sparse_vector_data: z.record(z.string(), SparseVectorDataConfigSchema).exactOptional(),
  payload_storage_type: PayloadStorageTypeSchema,
  id_tracker_memory: z
    .union([MemorySchema, z.any().nullable()])
    .meta({
      description:
        'Memory placement of the id tracker in non-appendable segments. Unset means the deployment default: `cold` in serverless-compatible mode, `pinned` otherwise.',
    })
    .exactOptional(),
})

export type SegmentConfig = z.infer<typeof SegmentConfigSchema>

export const OperationDurationStatisticsSchema = z.object({
  count: z.int().min(0),
  fail_count: z.int().min(0).nullable().exactOptional(),
  avg_duration_micros: z
    .float32()
    .nullable()
    .meta({
      description:
        'The average time taken by 128 latest operations, calculated as a weighted mean.',
    })
    .exactOptional(),
  min_duration_micros: z
    .float32()
    .nullable()
    .meta({ description: 'The minimum duration of the operations across all the measurements.' })
    .exactOptional(),
  max_duration_micros: z
    .float32()
    .nullable()
    .meta({ description: 'The maximum duration of the operations across all the measurements.' })
    .exactOptional(),
  total_duration_micros: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .meta({ description: 'The total duration of all operations in microseconds.' })
    .exactOptional(),
  last_responded: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type OperationDurationStatistics = z.infer<typeof OperationDurationStatisticsSchema>

export const VectorIndexSearchesTelemetrySchema = z.object({
  index_name: z.string().nullable().exactOptional(),
  unfiltered_plain: OperationDurationStatisticsSchema,
  unfiltered_hnsw: OperationDurationStatisticsSchema,
  unfiltered_sparse: OperationDurationStatisticsSchema,
  filtered_plain: OperationDurationStatisticsSchema,
  filtered_small_cardinality: OperationDurationStatisticsSchema,
  filtered_large_cardinality: OperationDurationStatisticsSchema,
  filtered_acorn: OperationDurationStatisticsSchema.exactOptional(),
  filtered_exact: OperationDurationStatisticsSchema,
  filtered_sparse: OperationDurationStatisticsSchema,
  unfiltered_exact: OperationDurationStatisticsSchema,
})

export type VectorIndexSearchesTelemetry = z.infer<typeof VectorIndexSearchesTelemetrySchema>

export const PayloadIndexTelemetrySchema = z.object({
  field_name: z.string().nullable().exactOptional(),
  index_type: z.string(),
  points_values_count: z
    .int()
    .min(0)
    .meta({ description: 'The amount of values indexed for all points.' }),
  points_count: z
    .int()
    .min(0)
    .meta({ description: 'The amount of points that have at least one value indexed.' }),
  histogram_bucket_size: z.int().min(0).nullable().exactOptional(),
})

export type PayloadIndexTelemetry = z.infer<typeof PayloadIndexTelemetrySchema>

export const SegmentTelemetrySchema = z.object({
  info: SegmentInfoSchema,
  config: SegmentConfigSchema,
  vector_index_searches: z.array(VectorIndexSearchesTelemetrySchema),
  payload_field_indices: z.array(PayloadIndexTelemetrySchema),
})

export type SegmentTelemetry = z.infer<typeof SegmentTelemetrySchema>

export const TrackerStatusSchema = z
  .xor([
    z.enum(['optimizing', 'done']),
    z.strictObject({ cancelled: z.string() }),
    z.strictObject({ error: z.string() }),
  ])
  .meta({ description: 'Represents the current state of the optimizer being tracked' })

export type TrackerStatus = z.infer<typeof TrackerStatusSchema>

export const TrackerTelemetrySchema = z
  .object({
    name: z.string().meta({ description: 'Name of the optimizer' }),
    uuid: z
      .uuid()
      .meta({ description: 'UUID of the upcoming segment being created by the optimizer' }),
    segment_ids: z
      .array(z.int().min(0))
      .meta({
        description:
          'Internal segment IDs being optimized. These are local and in-memory, meaning that they can refer to different segments after a service restart.',
      }),
    segment_uuids: z
      .array(z.uuid())
      .meta({
        description:
          'Segment UUIDs being optimized. Refers to same segments as in `segment_ids`, but trackable across restarts, and reflect their directory name.',
      }),
    status: TrackerStatusSchema,
    start_at: z.iso.datetime({ offset: true }).meta({ description: 'Start time of the optimizer' }),
    end_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'End time of the optimizer' })
      .exactOptional(),
  })
  .meta({ description: 'Tracker object used in telemetry' })

export type TrackerTelemetry = z.infer<typeof TrackerTelemetrySchema>

export const OptimizerTelemetrySchema = z.object({
  status: OptimizersStatusSchema,
  optimizations: OperationDurationStatisticsSchema,
  log: z.array(TrackerTelemetrySchema).nullable().exactOptional(),
})

export type OptimizerTelemetry = z.infer<typeof OptimizerTelemetrySchema>

export const ShardUpdateQueueInfoSchema = z.object({
  length: z.int().min(0).meta({ description: 'Number of elements in the queue' }),
  op_num: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'last operation number processed' })
    .exactOptional(),
  deferred_points: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        "Number of points that are deferred (i.e hidden from search as they're not yet optimized).",
    })
    .exactOptional(),
})

export type ShardUpdateQueueInfo = z.infer<typeof ShardUpdateQueueInfoSchema>

export const LocalShardTelemetrySchema = z.object({
  variant_name: z.string().nullable().exactOptional(),
  status: z.union([ShardStatusSchema, z.any().nullable()]).exactOptional(),
  total_optimized_points: z
    .int()
    .min(0)
    .meta({ description: 'Total number of optimized points since the last start.' }),
  vectors_size_bytes: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'An ESTIMATION of effective amount of bytes used for vectors Do NOT rely on this number unless you know what you are doing',
    })
    .exactOptional(),
  payloads_size_bytes: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'An estimation of the effective amount of bytes used for payloads Do NOT rely on this number unless you know what you are doing',
    })
    .exactOptional(),
  num_points: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Sum of segment points This is an approximate number Do NOT rely on this number unless you know what you are doing',
    })
    .exactOptional(),
  num_vectors: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Sum of number of vectors in all segments This is an approximate number Do NOT rely on this number unless you know what you are doing',
    })
    .exactOptional(),
  num_vectors_by_name: z
    .record(z.string(), z.int().min(0))
    .nullable()
    .meta({
      description:
        'Sum of number of vectors across all segments, grouped by their name. This is an approximate number. Do NOT rely on this number unless you know what you are doing',
    })
    .exactOptional(),
  segments: z.array(SegmentTelemetrySchema).nullable().exactOptional(),
  optimizations: z.union([OptimizerTelemetrySchema, z.any().nullable()]).exactOptional(),
  async_scorer: z.boolean().nullable().exactOptional(),
  indexed_only_excluded_vectors: z.record(z.string(), z.int().min(0)).nullable().exactOptional(),
  update_queue: z
    .union([ShardUpdateQueueInfoSchema, z.any().nullable()])
    .meta({ description: 'Update queue status' })
    .exactOptional(),
})

export type LocalShardTelemetry = z.infer<typeof LocalShardTelemetrySchema>

export const RemoteShardTelemetrySchema = z.object({
  shard_id: z.uint32().min(0),
  peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  searches: z.union([OperationDurationStatisticsSchema, z.any().nullable()]).exactOptional(),
  updates: z.union([OperationDurationStatisticsSchema, z.any().nullable()]).exactOptional(),
})

export type RemoteShardTelemetry = z.infer<typeof RemoteShardTelemetrySchema>

export const PartialSnapshotTelemetrySchema = z.object({
  ongoing_create_snapshot_requests: z.int().min(0),
  is_recovering: z.boolean(),
  recovery_timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
})

export type PartialSnapshotTelemetry = z.infer<typeof PartialSnapshotTelemetrySchema>

export const ReplicaSetTelemetrySchema = z.object({
  id: z.uint32().min(0),
  key: z.union([ShardKeySchema, z.any().nullable()]).exactOptional(),
  local: z.union([LocalShardTelemetrySchema, z.any().nullable()]).exactOptional(),
  remote: z.array(RemoteShardTelemetrySchema),
  replicate_states: z.record(z.string(), ReplicaStateSchema),
  partial_snapshot: z.union([PartialSnapshotTelemetrySchema, z.any().nullable()]).exactOptional(),
})

export type ReplicaSetTelemetry = z.infer<typeof ReplicaSetTelemetrySchema>

export const ReshardingStageSchema = z
  .enum(['migrating_points', 'read_hash_ring_committed', 'write_hash_ring_committed'])
  .meta({ description: 'Resharding stages' })

export type ReshardingStage = z.infer<typeof ReshardingStageSchema>

export const ReshardingTelemetrySchema = z.object({
  stage: ReshardingStageSchema,
  direction: ReshardingDirectionSchema,
  shard_id: z.uint32().min(0),
  peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  shard_key: z.union([ShardKeySchema, z.any().nullable()]).exactOptional(),
  uuid: z.uuid(),
})

export type ReshardingTelemetry = z.infer<typeof ReshardingTelemetrySchema>

export const ShardCleanStatusProgressTelemetrySchema = z.object({ deleted_points: z.int().min(0) })

export type ShardCleanStatusProgressTelemetry = z.infer<
  typeof ShardCleanStatusProgressTelemetrySchema
>

export const ShardCleanStatusFailedTelemetrySchema = z.object({ reason: z.string() })

export type ShardCleanStatusFailedTelemetry = z.infer<typeof ShardCleanStatusFailedTelemetrySchema>

export const ShardCleanStatusTelemetrySchema = z.xor([
  z.enum(['started', 'done', 'cancelled']),
  z.strictObject({ progress: ShardCleanStatusProgressTelemetrySchema }),
  z.strictObject({ failed: ShardCleanStatusFailedTelemetrySchema }),
])

export type ShardCleanStatusTelemetry = z.infer<typeof ShardCleanStatusTelemetrySchema>

export const CollectionTelemetrySchema = z.object({
  id: z.string(),
  init_time_ms: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .exactOptional(),
  config: z.union([CollectionConfigTelemetrySchema, z.any().nullable()]).exactOptional(),
  shards: z.array(ReplicaSetTelemetrySchema).nullable().exactOptional(),
  transfers: z.array(ShardTransferInfoSchema).nullable().exactOptional(),
  resharding: z.array(ReshardingTelemetrySchema).nullable().exactOptional(),
  shard_clean_tasks: z
    .record(z.string(), ShardCleanStatusTelemetrySchema)
    .nullable()
    .exactOptional(),
})

export type CollectionTelemetry = z.infer<typeof CollectionTelemetrySchema>

export const CollectionsAggregatedTelemetrySchema = z.object({
  vectors: z.int().min(0),
  optimizers_status: OptimizersStatusSchema,
  params: CollectionParamsSchema,
})

export type CollectionsAggregatedTelemetry = z.infer<typeof CollectionsAggregatedTelemetrySchema>

export const CollectionTelemetryEnumSchema = z.union([
  CollectionTelemetrySchema,
  CollectionsAggregatedTelemetrySchema,
])

export type CollectionTelemetryEnum = z.infer<typeof CollectionTelemetryEnumSchema>

export const CollectionSnapshotTelemetrySchema = z.object({
  id: z.string(),
  running_snapshots: z.int().min(0).nullable().exactOptional(),
  running_snapshot_recovery: z.int().min(0).nullable().exactOptional(),
  total_snapshot_creations: z.int().min(0).nullable().exactOptional(),
})

export type CollectionSnapshotTelemetry = z.infer<typeof CollectionSnapshotTelemetrySchema>

export const CollectionsTelemetrySchema = z.object({
  number_of_collections: z.int().min(0),
  max_collections: z.int().min(0).nullable().exactOptional(),
  collections: z.array(CollectionTelemetryEnumSchema).nullable().exactOptional(),
  snapshots: z.array(CollectionSnapshotTelemetrySchema).nullable().exactOptional(),
})

export type CollectionsTelemetry = z.infer<typeof CollectionsTelemetrySchema>

export const ClusterStatusTelemetrySchema = z.object({
  number_of_peers: z.int().min(0),
  term: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  commit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  pending_operations: z.int().min(0),
  role: z.union([StateRoleSchema, z.any().nullable()]).exactOptional(),
  is_voter: z.boolean(),
  peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .exactOptional(),
  consensus_thread_status: ConsensusThreadStatusSchema,
})

export type ClusterStatusTelemetry = z.infer<typeof ClusterStatusTelemetrySchema>

export const P2pConfigTelemetrySchema = z.object({ connection_pool_size: z.int().min(0) })

export type P2pConfigTelemetry = z.infer<typeof P2pConfigTelemetrySchema>

export const ConsensusConfigTelemetrySchema = z.object({
  max_message_queue_size: z.int().min(0),
  tick_period_ms: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  bootstrap_timeout_sec: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
})

export type ConsensusConfigTelemetry = z.infer<typeof ConsensusConfigTelemetrySchema>

export const ClusterConfigTelemetrySchema = z.object({
  grpc_timeout_ms: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  p2p: P2pConfigTelemetrySchema,
  consensus: ConsensusConfigTelemetrySchema,
})

export type ClusterConfigTelemetry = z.infer<typeof ClusterConfigTelemetrySchema>

export const PeerMetadataSchema = z
  .object({ version: z.string().meta({ description: 'Peer Qdrant version' }) })
  .meta({ description: 'Metadata describing extra properties for each peer' })

export type PeerMetadata = z.infer<typeof PeerMetadataSchema>

export const ClusterTelemetrySchema = z.object({
  enabled: z.boolean(),
  status: z.union([ClusterStatusTelemetrySchema, z.any().nullable()]).exactOptional(),
  config: z.union([ClusterConfigTelemetrySchema, z.any().nullable()]).exactOptional(),
  peers: z.record(z.string(), PeerInfoSchema).nullable().exactOptional(),
  peer_metadata: z.record(z.string(), PeerMetadataSchema).nullable().exactOptional(),
  metadata: z.any().nullable().exactOptional(),
  resharding_enabled: z.boolean().nullable().exactOptional(),
})

export type ClusterTelemetry = z.infer<typeof ClusterTelemetrySchema>

export const WebApiTelemetrySchema = z.object({
  responses: z.record(z.string(), z.record(z.string(), OperationDurationStatisticsSchema)),
  per_collection_responses: z
    .record(
      z.string(),
      z.record(z.string(), z.record(z.string(), OperationDurationStatisticsSchema)),
    )
    .exactOptional(),
})

export type WebApiTelemetry = z.infer<typeof WebApiTelemetrySchema>

export const GrpcTelemetrySchema = z.object({
  responses: z.record(z.string(), z.record(z.string(), OperationDurationStatisticsSchema)),
  per_collection_responses: z
    .record(
      z.string(),
      z.record(z.string(), z.record(z.string(), OperationDurationStatisticsSchema)),
    )
    .exactOptional(),
})

export type GrpcTelemetry = z.infer<typeof GrpcTelemetrySchema>

export const RequestsTelemetrySchema = z.object({
  rest: WebApiTelemetrySchema,
  grpc: GrpcTelemetrySchema,
})

export type RequestsTelemetry = z.infer<typeof RequestsTelemetrySchema>

export const MemoryTelemetrySchema = z.object({
  active_bytes: z
    .int()
    .min(0)
    .meta({ description: 'Total number of bytes in active pages allocated by the application' }),
  allocated_bytes: z
    .int()
    .min(0)
    .meta({ description: 'Total number of bytes allocated by the application' }),
  metadata_bytes: z
    .int()
    .min(0)
    .meta({ description: 'Total number of bytes dedicated to metadata' }),
  resident_bytes: z
    .int()
    .min(0)
    .meta({ description: 'Maximum number of bytes in physically resident data pages mapped' }),
  retained_bytes: z
    .int()
    .min(0)
    .meta({ description: 'Total number of bytes in virtual memory mappings' }),
})

export type MemoryTelemetry = z.infer<typeof MemoryTelemetrySchema>

export const HardwareUsageSchema = z
  .object({
    cpu: z.int().min(0).nullable().exactOptional(),
    payload_io_read: z.int().min(0).nullable().exactOptional(),
    payload_io_write: z.int().min(0).nullable().exactOptional(),
    payload_index_io_read: z.int().min(0).nullable().exactOptional(),
    payload_index_io_write: z.int().min(0).nullable().exactOptional(),
    vector_io_read: z.int().min(0).nullable().exactOptional(),
    vector_io_write: z.int().min(0).nullable().exactOptional(),
    remote_io_cached_read: z.int().min(0).nullable().exactOptional(),
    remote_io_non_cached_read: z.int().min(0).nullable().exactOptional(),
    updated_bytes: z.int().min(0).nullable().exactOptional(),
    updated_indexed_bytes: z.int().min(0).nullable().exactOptional(),
  })
  .meta({ description: 'Usage of the hardware resources, spent to process the request' })

export type HardwareUsage = z.infer<typeof HardwareUsageSchema>

export const HardwareTelemetrySchema = z.object({
  collection_data: z.record(z.string(), HardwareUsageSchema),
})

export type HardwareTelemetry = z.infer<typeof HardwareTelemetrySchema>

export const SearchThreadPoolTelemetrySchema = z
  .object({
    mode: z.string().meta({ description: 'Currently active mode (`high_cpu` or `high_io`).' }),
    high_cpu_threads: z
      .int()
      .min(0)
      .meta({ description: 'Blocking-thread count of the high-CPU runtime.' }),
    high_io_threads: z
      .int()
      .min(0)
      .meta({ description: 'Blocking-thread count of the high-IO runtime.' }),
  })
  .meta({
    description:
      'Live snapshot of the adaptive search routing.\n\n`mode` is the runtime currently selected by [`SearchMode`]; `high_cpu_threads` and `high_io_threads` are the blocking-thread budgets of the two underlying runtimes that the adaptive handle routes between.',
  })

export type SearchThreadPoolTelemetry = z.infer<typeof SearchThreadPoolTelemetrySchema>

export const QuotaConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the limits below are enforced.' })
      .exactOptional(),
    max_resident_memory_percent: z
      .int()
      .min(1)
      .max(100)
      .nullable()
      .meta({
        description:
          'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
      })
      .exactOptional(),
    max_disk_usage_percent: z
      .int()
      .min(1)
      .max(100)
      .nullable()
      .meta({
        description:
          'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
      })
      .exactOptional(),
    release_margin_percent: z
      .int()
      .min(0)
      .max(100)
      .nullable()
      .meta({
        description:
          'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Cluster-wide limits on node resources.\n\nAn unset limit means the corresponding resource is not capped. Limits are only enforced while `enabled` is true.',
  })

export type QuotaConfig = z.infer<typeof QuotaConfigSchema>

export const QuotaExceededSchema = z
  .object({
    resident_memory: z.boolean().nullable().exactOptional(),
    disk_usage: z.boolean().nullable().exactOptional(),
  })
  .meta({
    description:
      'Which of the enforced limits a node is currently refusing work over.\n\nReported per resource because they are freed by different actions: disk by deleting or optimizing, memory by unloading. A single flag would not say which one to go and fix.\n\n`true` outlasts the reading that caused it: a resource that reaches its limit stays flagged until it has fallen a margin below, so that one resting near the limit does not flip the node in and out of service. Expect to see it set while the reported utilization is already back under the configured limit.\n\nA field is `null` when the node is not enforcing that resource — the quota is disabled, no limit is set for it, or it cannot be measured here. That is deliberately distinct from `false`: a resource that can never trip must not be reported as one that is within its limits, or it invites an alert that can never fire.',
  })

export type QuotaExceeded = z.infer<typeof QuotaExceededSchema>

export const QuotaTelemetrySchema = z
  .object({ config: QuotaConfigSchema, exceeded: QuotaExceededSchema })
  .meta({
    description:
      'What a node reports about the quota it is enforcing.\n\nCarries the verdict rather than the raw utilization, because the point of reporting it is to know whether this node is currently refusing writes — which depends on the limits as well as the readings.',
  })

export type QuotaTelemetry = z.infer<typeof QuotaTelemetrySchema>

export const TelemetryDataSchema = z.object({
  id: z.string(),
  app: z.union([AppBuildTelemetrySchema, z.any().nullable()]).exactOptional(),
  collections: CollectionsTelemetrySchema,
  cluster: z.union([ClusterTelemetrySchema, z.any().nullable()]).exactOptional(),
  requests: z.union([RequestsTelemetrySchema, z.any().nullable()]).exactOptional(),
  memory: z.union([MemoryTelemetrySchema, z.any().nullable()]).exactOptional(),
  hardware: z.union([HardwareTelemetrySchema, z.any().nullable()]).exactOptional(),
  search_pool: z.union([SearchThreadPoolTelemetrySchema, z.any().nullable()]).exactOptional(),
  quota: z
    .union([QuotaTelemetrySchema, z.any().nullable()])
    .meta({
      description:
        'Resource quota this node is enforcing, and whether it is currently over it. The config is whatever this node last persisted, so a peer that missed a consensus update reports what it is actually applying rather than what the cluster agreed on. Absent for a token without global access, which `GET /quotas` requires as well.',
    })
    .exactOptional(),
})

export type TelemetryData = z.infer<typeof TelemetryDataSchema>

export const MoveShardSchema = z.object({
  shard_id: z.uint32().min(0),
  to_peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  from_peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  method: z
    .union([ShardTransferMethodSchema, z.any().nullable()])
    .meta({ description: 'Method for transferring the shard from one node to another' })
    .exactOptional(),
})

export type MoveShard = z.infer<typeof MoveShardSchema>

export const MoveShardOperationSchema = z.object({ move_shard: MoveShardSchema })

export type MoveShardOperation = z.infer<typeof MoveShardOperationSchema>

export const ReplicateShardSchema = z.object({
  shard_id: z.uint32().min(0),
  to_peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  from_peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  method: z
    .union([ShardTransferMethodSchema, z.any().nullable()])
    .meta({ description: 'Method for transferring the shard from one node to another' })
    .exactOptional(),
})

export type ReplicateShard = z.infer<typeof ReplicateShardSchema>

export const ReplicateShardOperationSchema = z.object({ replicate_shard: ReplicateShardSchema })

export type ReplicateShardOperation = z.infer<typeof ReplicateShardOperationSchema>

export const AbortShardTransferSchema = z.object({
  shard_id: z.uint32().min(0),
  to_peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  from_peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
})

export type AbortShardTransfer = z.infer<typeof AbortShardTransferSchema>

export const AbortTransferOperationSchema = z.object({ abort_transfer: AbortShardTransferSchema })

export type AbortTransferOperation = z.infer<typeof AbortTransferOperationSchema>

export const ReplicaSchema = z.object({
  shard_id: z.uint32().min(0),
  peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
})

export type Replica = z.infer<typeof ReplicaSchema>

export const DropReplicaOperationSchema = z.object({ drop_replica: ReplicaSchema })

export type DropReplicaOperation = z.infer<typeof DropReplicaOperationSchema>

export const CreateShardingKeySchema = z.object({
  shard_key: ShardKeySchema,
  shards_number: z
    .uint32()
    .min(1)
    .nullable()
    .meta({
      description:
        'How many shards to create for this key If not specified, will use the default value from config',
    })
    .exactOptional(),
  replication_factor: z
    .uint32()
    .min(1)
    .nullable()
    .meta({
      description:
        'How many replicas to create for each shard If not specified, will use the default value from config',
    })
    .exactOptional(),
  placement: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.uint64().min(0n)),
    )
    .nullable()
    .meta({
      description:
        'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
    })
    .exactOptional(),
  initial_state: z
    .union([ReplicaStateSchema, z.any().nullable()])
    .meta({
      description:
        'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
    })
    .exactOptional(),
})

export type CreateShardingKey = z.infer<typeof CreateShardingKeySchema>

export const CreateShardingKeyOperationSchema = z.object({
  create_sharding_key: CreateShardingKeySchema,
})

export type CreateShardingKeyOperation = z.infer<typeof CreateShardingKeyOperationSchema>

export const DropShardingKeySchema = z.object({ shard_key: ShardKeySchema })

export type DropShardingKey = z.infer<typeof DropShardingKeySchema>

export const DropShardingKeyOperationSchema = z.object({ drop_sharding_key: DropShardingKeySchema })

export type DropShardingKeyOperation = z.infer<typeof DropShardingKeyOperationSchema>

export const RestartTransferSchema = z.object({
  shard_id: z.uint32().min(0),
  from_peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  to_peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
  method: ShardTransferMethodSchema,
})

export type RestartTransfer = z.infer<typeof RestartTransferSchema>

export const RestartTransferOperationSchema = z.object({ restart_transfer: RestartTransferSchema })

export type RestartTransferOperation = z.infer<typeof RestartTransferOperationSchema>

export const StartReshardingSchema = z.object({
  direction: ReshardingDirectionSchema,
  peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .meta({
      description:
        'Peer to create the new shard on, or to migrate points away from when scaling down. If not specified, the least loaded peer is picked when scaling up, a peer holding the removed shard when scaling down.',
    })
    .exactOptional(),
  shard_key: z
    .union([ShardKeySchema, z.any().nullable()])
    .meta({
      description:
        'Custom shard key to reshard, must already exist. If not specified, shards without a shard key are resharded.',
    })
    .exactOptional(),
})

export type StartResharding = z.infer<typeof StartReshardingSchema>

export const StartReshardingOperationSchema = z.object({ start_resharding: StartReshardingSchema })

export type StartReshardingOperation = z.infer<typeof StartReshardingOperationSchema>

export const AbortReshardingSchema = z.object({})

export type AbortResharding = z.infer<typeof AbortReshardingSchema>

export const AbortReshardingOperationSchema = z.object({ abort_resharding: AbortReshardingSchema })

export type AbortReshardingOperation = z.infer<typeof AbortReshardingOperationSchema>

export const ReplicatePointsSchema = z.object({
  filter: z.union([FilterSchema, z.any().nullable()]).exactOptional(),
  from_shard_key: ShardKeySchema,
  to_shard_key: ShardKeySchema,
})

export type ReplicatePoints = z.infer<typeof ReplicatePointsSchema>

export const ReplicatePointsOperationSchema = z.object({ replicate_points: ReplicatePointsSchema })

export type ReplicatePointsOperation = z.infer<typeof ReplicatePointsOperationSchema>

export const ClusterOperationsSchema = z.union([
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

export type ClusterOperations = z.infer<typeof ClusterOperationsSchema>

export const SnapshotPrioritySchema = z
  .enum(['no_sync', 'snapshot', 'replica'])
  .meta({
    description:
      'Defines source of truth for snapshot recovery:\n\n`NoSync` means - restore snapshot without *any* additional synchronization. `Snapshot` means - prefer snapshot data over the current state. `Replica` means - prefer existing data over the snapshot.',
  })

export type SnapshotPriority = z.infer<typeof SnapshotPrioritySchema>

export const SnapshotRecoverSchema = z.object({
  location: z
    .url()
    .meta({
      description:
        'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
    }),
  priority: z
    .union([SnapshotPrioritySchema, z.any().nullable()])
    .default(null)
    .meta({
      description:
        'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
    })
    .exactOptional(),
  checksum: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.' })
    .exactOptional(),
  api_key: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: 'Optional API key used when fetching the snapshot from a remote URL.' })
    .exactOptional(),
})

export type SnapshotRecover = z.infer<typeof SnapshotRecoverSchema>

export const AliasDescriptionSchema = z
  .object({ alias_name: z.string(), collection_name: z.string() })
  .meta({ examples: [{ alias_name: 'blogs-title', collection_name: 'arivx-title' }] })

export type AliasDescription = z.infer<typeof AliasDescriptionSchema>

export const CollectionsAliasesResponseSchema = z.object({
  aliases: z.array(AliasDescriptionSchema),
})

export type CollectionsAliasesResponse = z.infer<typeof CollectionsAliasesResponseSchema>

export const WriteOrderingSchema = z
  .enum(['weak', 'medium', 'strong'])
  .meta({
    description:
      'Defines write ordering guarantees for collection operations\n\n* `weak` - write operations may be reordered, works faster, default\n\n* `medium` - write operations go through dynamically selected leader, may be inconsistent for a short period of time in case of leader change\n\n* `strong` - Write operations go through the permanent leader, consistent, but may be unavailable if leader is down',
  })

export type WriteOrdering = z.infer<typeof WriteOrderingSchema>

export const ReadConsistencyTypeSchema = z
  .enum(['majority', 'quorum', 'all'])
  .meta({
    description:
      '* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of nodes\n\n* `all` - send requests to all nodes and return points which present on all nodes',
  })

export type ReadConsistencyType = z.infer<typeof ReadConsistencyTypeSchema>

export const ReadConsistencySchema = z
  .union([z.int().min(1), ReadConsistencyTypeSchema])
  .meta({
    description:
      'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
  })

export type ReadConsistency = z.infer<typeof ReadConsistencySchema>

export const PointVectorsSchema = z.object({
  id: ExtendedPointIdSchema,
  vector: VectorStructSchema,
})

export type PointVectors = z.infer<typeof PointVectorsSchema>

export const UpdateVectorsSchema = z.object({
  points: z.array(PointVectorsSchema).min(1).meta({ description: 'Points with named vectors' }),
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
  update_filter: z.union([FilterSchema, z.any().nullable()]).exactOptional(),
})

export type UpdateVectors = z.infer<typeof UpdateVectorsSchema>

export const DeleteVectorsSchema = z.object({
  points: z
    .array(ExtendedPointIdSchema)
    .nullable()
    .meta({ description: 'Deletes values from each point in this list' })
    .exactOptional(),
  filter: z
    .union([FilterSchema, z.any().nullable()])
    .meta({ description: 'Deletes values from points that satisfy this filter condition' })
    .exactOptional(),
  vector: z
    .array(z.string())
    .min(1)
    .refine((val) => new Set(val).size === val.length)
    .meta({ description: 'Vector names' }),
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
})

export type DeleteVectors = z.infer<typeof DeleteVectorsSchema>

export const GroupIdSchema = z
  .union([
    z.string(),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64().min(0n)),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ])
  .meta({ description: 'Value of the group_by key, shared across all the hits in the group' })

export type GroupId = z.infer<typeof GroupIdSchema>

export const PointGroupSchema = z.object({
  hits: z
    .array(ScoredPointSchema)
    .meta({ description: 'Scored points that have the same value of the group_by key' }),
  id: GroupIdSchema,
  lookup: z
    .union([RecordSchema, z.any().nullable()])
    .meta({ description: 'Record that has been looked up using the group id' })
    .exactOptional(),
})

export type PointGroup = z.infer<typeof PointGroupSchema>

export const GroupsResultSchema = z.object({ groups: z.array(PointGroupSchema) })

export type GroupsResult = z.infer<typeof GroupsResultSchema>

export const UpsertOperationSchema = z.object({ upsert: PointInsertOperationsSchema })

export type UpsertOperation = z.infer<typeof UpsertOperationSchema>

export const DeleteOperationSchema = z.object({ delete: PointsSelectorSchema })

export type DeleteOperation = z.infer<typeof DeleteOperationSchema>

export const SetPayloadOperationSchema = z.object({ set_payload: SetPayloadSchema })

export type SetPayloadOperation = z.infer<typeof SetPayloadOperationSchema>

export const OverwritePayloadOperationSchema = z.object({ overwrite_payload: SetPayloadSchema })

export type OverwritePayloadOperation = z.infer<typeof OverwritePayloadOperationSchema>

export const DeletePayloadOperationSchema = z.object({ delete_payload: DeletePayloadSchema })

export type DeletePayloadOperation = z.infer<typeof DeletePayloadOperationSchema>

export const ClearPayloadOperationSchema = z.object({ clear_payload: PointsSelectorSchema })

export type ClearPayloadOperation = z.infer<typeof ClearPayloadOperationSchema>

export const UpdateVectorsOperationSchema = z.object({ update_vectors: UpdateVectorsSchema })

export type UpdateVectorsOperation = z.infer<typeof UpdateVectorsOperationSchema>

export const DeleteVectorsOperationSchema = z.object({ delete_vectors: DeleteVectorsSchema })

export type DeleteVectorsOperation = z.infer<typeof DeleteVectorsOperationSchema>

export const UpdateOperationSchema = z.union([
  UpsertOperationSchema,
  DeleteOperationSchema,
  SetPayloadOperationSchema,
  OverwritePayloadOperationSchema,
  DeletePayloadOperationSchema,
  ClearPayloadOperationSchema,
  UpdateVectorsOperationSchema,
  DeleteVectorsOperationSchema,
])

export type UpdateOperation = z.infer<typeof UpdateOperationSchema>

export const UpdateOperationsSchema = z.object({ operations: z.array(UpdateOperationSchema) })

export type UpdateOperations = z.infer<typeof UpdateOperationsSchema>

export const ShardSnapshotLocationSchema = z.union([z.url(), z.string()])

export type ShardSnapshotLocation = z.infer<typeof ShardSnapshotLocationSchema>

export const ShardSnapshotRecoverSchema = z.object({
  location: ShardSnapshotLocationSchema,
  priority: z.union([SnapshotPrioritySchema, z.any().nullable()]).default(null).exactOptional(),
  checksum: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.' })
    .exactOptional(),
  api_key: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: 'Optional API key used when fetching the snapshot from a remote URL.' })
    .exactOptional(),
})

export type ShardSnapshotRecover = z.infer<typeof ShardSnapshotRecoverSchema>

export const VersionInfoSchema = z.object({
  title: z.string(),
  version: z.string(),
  commit: z.string().nullable().exactOptional(),
})

export type VersionInfo = z.infer<typeof VersionInfoSchema>

export const CollectionExistenceSchema = z
  .object({ exists: z.boolean() })
  .meta({
    description: 'State of existence of a collection, true = exists, false = does not exist',
  })

export type CollectionExistence = z.infer<typeof CollectionExistenceSchema>

export const VectorInputSchema = z.union([
  z.array(z.float32()),
  SparseVectorSchema,
  z.array(z.array(z.float32())),
  ExtendedPointIdSchema,
  DocumentSchema,
  ImageSchema,
  InferenceObjectSchema,
])

export type VectorInput = z.infer<typeof VectorInputSchema>

export const MmrSchema = z
  .object({
    diversity: z
      .float32()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'Tunable parameter for the MMR algorithm. Determines the balance between diversity and relevance.\n\nA higher value favors diversity (dissimilarity to selected results), while a lower value favors relevance (similarity to the query vector).\n\nMust be in the range [0, 1]. Default value is 0.5.',
      })
      .exactOptional(),
    candidates_limit: z
      .int()
      .min(0)
      .max(16384)
      .nullable()
      .meta({
        description:
          'The maximum number of candidates to consider for re-ranking.\n\nIf not specified, the `limit` value is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Maximal Marginal Relevance (MMR) algorithm for re-ranking the points.' })

export type Mmr = z.infer<typeof MmrSchema>

export const NearestQuerySchema = z.object({
  nearest: VectorInputSchema,
  mmr: z
    .union([MmrSchema, z.any().nullable()])
    .meta({
      description:
        'Perform MMR (Maximal Marginal Relevance) reranking after search, using the same vector in this query to calculate relevance.',
    })
    .exactOptional(),
})

export type NearestQuery = z.infer<typeof NearestQuerySchema>

export const RecommendStrategySchema = z
  .enum(['average_vector', 'best_score', 'sum_scores'])
  .meta({
    description:
      'How to use positive and negative examples to find the results, default is `average_vector`:\n\n* `average_vector` - Average positive and negative vectors and create a single query with the formula `query = avg_pos + avg_pos - avg_neg`. Then performs normal search.\n\n* `best_score` - Uses custom search objective. Each candidate is compared against all examples, its score is then chosen from the `max(max_pos_score, max_neg_score)`. If the `max_neg_score` is chosen then it is squared and negated, otherwise it is just the `max_pos_score`.\n\n* `sum_scores` - Uses custom search objective. Compares against all inputs, sums all the scores. Scores against positive vectors are added, against negatives are subtracted.',
  })

export type RecommendStrategy = z.infer<typeof RecommendStrategySchema>

export const RecommendInputSchema = z.object({
  positive: z
    .array(VectorInputSchema)
    .nullable()
    .meta({ description: 'Look for vectors closest to the vectors from these points' })
    .exactOptional(),
  negative: z
    .array(VectorInputSchema)
    .nullable()
    .meta({ description: 'Try to avoid vectors like the vector from these points' })
    .exactOptional(),
  strategy: z
    .union([RecommendStrategySchema, z.any().nullable()])
    .meta({ description: 'How to use the provided vectors to find the results' })
    .exactOptional(),
})

export type RecommendInput = z.infer<typeof RecommendInputSchema>

export const RecommendQuerySchema = z.object({ recommend: RecommendInputSchema })

export type RecommendQuery = z.infer<typeof RecommendQuerySchema>

export const ContextPairSchema = z.object({
  positive: VectorInputSchema,
  negative: VectorInputSchema,
})

export type ContextPair = z.infer<typeof ContextPairSchema>

export const DiscoverInputSchema = z.object({
  target: VectorInputSchema,
  context: z
    .union([ContextPairSchema, z.array(ContextPairSchema), z.any().nullable()])
    .meta({ description: 'Search space will be constrained by these pairs of vectors' }),
})

export type DiscoverInput = z.infer<typeof DiscoverInputSchema>

export const DiscoverQuerySchema = z.object({ discover: DiscoverInputSchema })

export type DiscoverQuery = z.infer<typeof DiscoverQuerySchema>

export const ContextInputSchema = z.union([
  ContextPairSchema,
  z.array(ContextPairSchema),
  z.any().nullable(),
])

export type ContextInput = z.infer<typeof ContextInputSchema>

export const ContextQuerySchema = z.object({ context: ContextInputSchema })

export type ContextQuery = z.infer<typeof ContextQuerySchema>

export const OrderByQuerySchema = z.object({ order_by: OrderByInterfaceSchema })

export type OrderByQuery = z.infer<typeof OrderByQuerySchema>

export const FusionSchema = z
  .enum(['rrf', 'dbsf'])
  .meta({
    description:
      'Fusion algorithm allows to combine results of multiple prefetches.\n\nAvailable fusion algorithms:\n\n* `rrf` - Reciprocal Rank Fusion (with default parameters) * `dbsf` - Distribution-Based Score Fusion',
  })

export type Fusion = z.infer<typeof FusionSchema>

export const FusionQuerySchema = z.object({ fusion: FusionSchema })

export type FusionQuery = z.infer<typeof FusionQuerySchema>

export const RrfSchema = z
  .object({
    k: z
      .int()
      .min(1)
      .nullable()
      .default(null)
      .meta({ description: 'K parameter for reciprocal rank fusion' })
      .exactOptional(),
    weights: z
      .array(z.float32())
      .nullable()
      .meta({
        description:
          'Weights for each prefetch source. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for Reciprocal Rank Fusion' })

export type Rrf = z.infer<typeof RrfSchema>

export const RrfQuerySchema = z.object({ rrf: RrfSchema })

export type RrfQuery = z.infer<typeof RrfQuerySchema>

export const DbsfSchema = z
  .object({
    weights: z
      .array(z.float32())
      .nullable()
      .meta({
        description:
          'Weights for each prefetch source. Normalized scores of each prefetch are multiplied by its weight before being summed. Higher weight gives more influence on the final ranking. If not specified, all prefetches are weighted equally. The number of weights should match the number of prefetches. Weights must be non-negative.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for Distribution-Based Score Fusion' })

export type Dbsf = z.infer<typeof DbsfSchema>

export const DbsfQuerySchema = z.object({ dbsf: DbsfSchema })

export type DbsfQuery = z.infer<typeof DbsfQuerySchema>

export const GeoDistanceParamsSchema = z.object({
  origin: GeoPointSchema,
  to: z
    .string()
    .meta({
      description:
        'Payload field with the destination geo point. If the field holds several geo points, the distance to the nearest one is used',
    }),
})

export type GeoDistanceParams = z.infer<typeof GeoDistanceParamsSchema>

export const GeoDistanceSchema = z.object({ geo_distance: GeoDistanceParamsSchema })

export type GeoDistance = z.infer<typeof GeoDistanceSchema>

export const DatetimeExpressionSchema = z.object({ datetime: z.string() })

export type DatetimeExpression = z.infer<typeof DatetimeExpressionSchema>

export const DatetimeKeyExpressionSchema = z.object({ datetime_key: z.string() })

export type DatetimeKeyExpression = z.infer<typeof DatetimeKeyExpressionSchema>

type ExpressionType =
  | number
  | string
  | z.infer<typeof ConditionSchema>
  | z.infer<typeof GeoDistanceSchema>
  | z.infer<typeof DatetimeExpressionSchema>
  | z.infer<typeof DatetimeKeyExpressionSchema>
  | z.infer<typeof MultExpressionSchema>
  | z.infer<typeof SumExpressionSchema>
  | z.infer<typeof MaxExpressionSchema>
  | z.infer<typeof MinExpressionSchema>
  | z.infer<typeof NegExpressionSchema>
  | z.infer<typeof AbsExpressionSchema>
  | z.infer<typeof DivExpressionSchema>
  | z.infer<typeof SqrtExpressionSchema>
  | z.infer<typeof PowExpressionSchema>
  | z.infer<typeof ExpExpressionSchema>
  | z.infer<typeof Log10ExpressionSchema>
  | z.infer<typeof LnExpressionSchema>
  | z.infer<typeof AcoshExpressionSchema>
  | z.infer<typeof LinDecayExpressionSchema>
  | z.infer<typeof ExpDecayExpressionSchema>
  | z.infer<typeof GaussDecayExpressionSchema>

export const ExpressionSchema: z.ZodType<ExpressionType> = z.union([
  z.float32(),
  z.string(),
  ConditionSchema,
  GeoDistanceSchema,
  DatetimeExpressionSchema,
  DatetimeKeyExpressionSchema,
  z.lazy(() => MultExpressionSchema),
  z.lazy(() => SumExpressionSchema),
  z.lazy(() => MaxExpressionSchema),
  z.lazy(() => MinExpressionSchema),
  z.lazy(() => NegExpressionSchema),
  z.lazy(() => AbsExpressionSchema),
  z.lazy(() => DivExpressionSchema),
  z.lazy(() => SqrtExpressionSchema),
  z.lazy(() => PowExpressionSchema),
  z.lazy(() => ExpExpressionSchema),
  z.lazy(() => Log10ExpressionSchema),
  z.lazy(() => LnExpressionSchema),
  z.lazy(() => AcoshExpressionSchema),
  z.lazy(() => LinDecayExpressionSchema),
  z.lazy(() => ExpDecayExpressionSchema),
  z.lazy(() => GaussDecayExpressionSchema),
])

export type Expression = z.infer<typeof ExpressionSchema>

type MultExpressionType = { mult: z.infer<typeof ExpressionSchema>[] }

export const MultExpressionSchema: z.ZodType<MultExpressionType> = z.object({
  mult: z.array(z.lazy(() => ExpressionSchema)),
})

export type MultExpression = z.infer<typeof MultExpressionSchema>

type SumExpressionType = { sum: z.infer<typeof ExpressionSchema>[] }

export const SumExpressionSchema: z.ZodType<SumExpressionType> = z.object({
  sum: z.array(z.lazy(() => ExpressionSchema)),
})

export type SumExpression = z.infer<typeof SumExpressionSchema>

type MaxExpressionType = { max: z.infer<typeof ExpressionSchema>[] }

export const MaxExpressionSchema: z.ZodType<MaxExpressionType> = z
  .object({ max: z.array(z.lazy(() => ExpressionSchema)) })
  .meta({ description: 'Largest of the given expressions. Requires at least one operand.' })

export type MaxExpression = z.infer<typeof MaxExpressionSchema>

type MinExpressionType = { min: z.infer<typeof ExpressionSchema>[] }

export const MinExpressionSchema: z.ZodType<MinExpressionType> = z
  .object({ min: z.array(z.lazy(() => ExpressionSchema)) })
  .meta({ description: 'Smallest of the given expressions. Requires at least one operand.' })

export type MinExpression = z.infer<typeof MinExpressionSchema>

type NegExpressionType = { neg: z.infer<typeof ExpressionSchema> }

export const NegExpressionSchema: z.ZodType<NegExpressionType> = z.object({
  neg: z.lazy(() => ExpressionSchema),
})

export type NegExpression = z.infer<typeof NegExpressionSchema>

type AbsExpressionType = { abs: z.infer<typeof ExpressionSchema> }

export const AbsExpressionSchema: z.ZodType<AbsExpressionType> = z.object({
  abs: z.lazy(() => ExpressionSchema),
})

export type AbsExpression = z.infer<typeof AbsExpressionSchema>

type DivExpressionType = { div: z.infer<typeof DivParamsSchema> }

export const DivExpressionSchema: z.ZodType<DivExpressionType> = z.object({
  div: z.lazy(() => DivParamsSchema),
})

export type DivExpression = z.infer<typeof DivExpressionSchema>

type DivParamsType = {
  left: z.infer<typeof ExpressionSchema>
  right: z.infer<typeof ExpressionSchema>
  by_zero_default?: number | null
}

export const DivParamsSchema: z.ZodType<DivParamsType> = z.object({
  left: z.lazy(() => ExpressionSchema),
  right: z.lazy(() => ExpressionSchema),
  by_zero_default: z.float32().nullable().exactOptional(),
})

export type DivParams = z.infer<typeof DivParamsSchema>

type SqrtExpressionType = { sqrt: z.infer<typeof ExpressionSchema> }

export const SqrtExpressionSchema: z.ZodType<SqrtExpressionType> = z.object({
  sqrt: z.lazy(() => ExpressionSchema),
})

export type SqrtExpression = z.infer<typeof SqrtExpressionSchema>

type PowExpressionType = { pow: z.infer<typeof PowParamsSchema> }

export const PowExpressionSchema: z.ZodType<PowExpressionType> = z.object({
  pow: z.lazy(() => PowParamsSchema),
})

export type PowExpression = z.infer<typeof PowExpressionSchema>

type PowParamsType = {
  base: z.infer<typeof ExpressionSchema>
  exponent: z.infer<typeof ExpressionSchema>
}

export const PowParamsSchema: z.ZodType<PowParamsType> = z.object({
  base: z.lazy(() => ExpressionSchema),
  exponent: z.lazy(() => ExpressionSchema),
})

export type PowParams = z.infer<typeof PowParamsSchema>

type ExpExpressionType = { exp: z.infer<typeof ExpressionSchema> }

export const ExpExpressionSchema: z.ZodType<ExpExpressionType> = z.object({
  exp: z.lazy(() => ExpressionSchema),
})

export type ExpExpression = z.infer<typeof ExpExpressionSchema>

type Log10ExpressionType = { log10: z.infer<typeof ExpressionSchema> }

export const Log10ExpressionSchema: z.ZodType<Log10ExpressionType> = z.object({
  log10: z.lazy(() => ExpressionSchema),
})

export type Log10Expression = z.infer<typeof Log10ExpressionSchema>

type LnExpressionType = { ln: z.infer<typeof ExpressionSchema> }

export const LnExpressionSchema: z.ZodType<LnExpressionType> = z.object({
  ln: z.lazy(() => ExpressionSchema),
})

export type LnExpression = z.infer<typeof LnExpressionSchema>

type AcoshExpressionType = { acosh: z.infer<typeof ExpressionSchema> }

export const AcoshExpressionSchema: z.ZodType<AcoshExpressionType> = z.object({
  acosh: z.lazy(() => ExpressionSchema),
})

export type AcoshExpression = z.infer<typeof AcoshExpressionSchema>

type LinDecayExpressionType = { lin_decay: z.infer<typeof DecayParamsExpressionSchema> }

export const LinDecayExpressionSchema: z.ZodType<LinDecayExpressionType> = z.object({
  lin_decay: z.lazy(() => DecayParamsExpressionSchema),
})

export type LinDecayExpression = z.infer<typeof LinDecayExpressionSchema>

type DecayParamsExpressionType = {
  x: z.infer<typeof ExpressionSchema>
  target?: z.infer<typeof ExpressionSchema> | ({ [key: string]: unknown } | null)
  scale?: number | null
  midpoint?: number | null
}

export const DecayParamsExpressionSchema: z.ZodType<DecayParamsExpressionType> = z.object({
  x: z.lazy(() => ExpressionSchema),
  target: z
    .union([z.lazy(() => ExpressionSchema), z.any().nullable()])
    .meta({ description: 'The target value to start decaying from. Defaults to 0.' })
    .exactOptional(),
  scale: z
    .float32()
    .nullable()
    .meta({
      description:
        'The scale factor of the decay, in terms of `x`. Defaults to 1.0. Must be a non-zero positive number.',
    })
    .exactOptional(),
  midpoint: z
    .float32()
    .nullable()
    .meta({
      description:
        'The midpoint of the decay. Should be between 0 and 1.Defaults to 0.5. Output will be this value when `|x - target| == scale`.',
    })
    .exactOptional(),
})

export type DecayParamsExpression = z.infer<typeof DecayParamsExpressionSchema>

type ExpDecayExpressionType = { exp_decay: z.infer<typeof DecayParamsExpressionSchema> }

export const ExpDecayExpressionSchema: z.ZodType<ExpDecayExpressionType> = z.object({
  exp_decay: z.lazy(() => DecayParamsExpressionSchema),
})

export type ExpDecayExpression = z.infer<typeof ExpDecayExpressionSchema>

type GaussDecayExpressionType = { gauss_decay: z.infer<typeof DecayParamsExpressionSchema> }

export const GaussDecayExpressionSchema: z.ZodType<GaussDecayExpressionType> = z.object({
  gauss_decay: z.lazy(() => DecayParamsExpressionSchema),
})

export type GaussDecayExpression = z.infer<typeof GaussDecayExpressionSchema>

export const FormulaQuerySchema = z.object({
  formula: ExpressionSchema,
  defaults: z.any().default({}).exactOptional(),
})

export type FormulaQuery = z.infer<typeof FormulaQuerySchema>

export const SampleSchema = z.literal('random')

export type Sample = z.infer<typeof SampleSchema>

export const SampleQuerySchema = z.object({ sample: SampleSchema })

export type SampleQuery = z.infer<typeof SampleQuerySchema>

export const FeedbackItemSchema = z.object({ example: VectorInputSchema, score: z.float32() })

export type FeedbackItem = z.infer<typeof FeedbackItemSchema>

export const NaiveFeedbackStrategyParamsSchema = z.object({
  a: z.float32(),
  b: z.float32().min(0),
  c: z.float32(),
})

export type NaiveFeedbackStrategyParams = z.infer<typeof NaiveFeedbackStrategyParamsSchema>

export const NaiveFeedbackStrategySchema = z.object({ naive: NaiveFeedbackStrategyParamsSchema })

export type NaiveFeedbackStrategy = z.infer<typeof NaiveFeedbackStrategySchema>

export const FeedbackStrategySchema = z.union([NaiveFeedbackStrategySchema])

export type FeedbackStrategy = z.infer<typeof FeedbackStrategySchema>

export const RelevanceFeedbackInputSchema = z.object({
  target: VectorInputSchema,
  feedback: z.array(FeedbackItemSchema),
  strategy: FeedbackStrategySchema,
})

export type RelevanceFeedbackInput = z.infer<typeof RelevanceFeedbackInputSchema>

export const RelevanceFeedbackQuerySchema = z.object({
  relevance_feedback: RelevanceFeedbackInputSchema,
})

export type RelevanceFeedbackQuery = z.infer<typeof RelevanceFeedbackQuerySchema>

export const Bm25ParamsSchema = z.object({
  k: z
    .float32()
    .min(0)
    .nullable()
    .meta({ description: 'Term frequency saturation. Default is 1.2.' })
    .exactOptional(),
  b: z
    .float32()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description: 'Document length normalization, from 0 (none) to 1 (full). Default is 0.75.',
    })
    .exactOptional(),
})

export type Bm25Params = z.infer<typeof Bm25ParamsSchema>

export const Bm25ScoringSchema = z.object({ bm25: Bm25ParamsSchema })

export type Bm25Scoring = z.infer<typeof Bm25ScoringSchema>

export const TextQueryScoringSchema = z
  .union([Bm25ScoringSchema])
  .meta({ description: 'Parameters of one scorer, keyed by its name.' })

export type TextQueryScoring = z.infer<typeof TextQueryScoringSchema>

export const TextQueryInputSchema = z.object({
  query: z
    .string()
    .meta({ description: "Text to search for, tokenized by the field's text index." }),
  scoring: z
    .union([TextQueryScoringSchema, z.any().nullable()])
    .meta({
      description:
        "Parameters of the scorer, keyed by its name. They must match the `scoring` type of the field's text index. If absent, the scorer runs with its defaults.",
    })
    .exactOptional(),
})

export type TextQueryInput = z.infer<typeof TextQueryInputSchema>

export const TextInterfaceSchema = z
  .union([z.string(), TextQueryInputSchema])
  .meta({ description: 'The text to search for, or the text with scorer parameters.' })

export type TextInterface = z.infer<typeof TextInterfaceSchema>

export const TextQuerySchema = z
  .object({ text: TextInterfaceSchema })
  .meta({
    description:
      "Rank by BM25 over the text index of the payload field named by `using`, which must have `scoring` set. A point scores when it holds any of the query's terms: required or excluded terms belong in the request's `filter`.",
  })

export type TextQuery = z.infer<typeof TextQuerySchema>

export const QuerySchema = z.union([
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

export type Query = z.infer<typeof QuerySchema>

export const QueryInterfaceSchema = z.union([VectorInputSchema, QuerySchema])

export type QueryInterface = z.infer<typeof QueryInterfaceSchema>

export const QuantizationSearchParamsSchema = z
  .object({
    ignore: z
      .boolean()
      .default(false)
      .meta({ description: 'If true, quantized vectors are ignored. Default is false.' })
      .exactOptional(),
    rescore: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true, use original vectors to re-score top-k results. Might require more time in case if original vectors are stored on disk. If not set, qdrant decides automatically apply rescoring or not.',
      })
      .exactOptional(),
    oversampling: z
      .number()
      .min(1)
      .nullable()
      .meta({
        description:
          'Oversampling factor for quantization. Default is 1.0.\n\nDefines how many extra vectors should be preselected using quantized index, and then re-scored using original vectors.\n\nFor example, if `oversampling` is 2.4 and `limit` is 100, then 240 vectors will be preselected using quantized index, and then top-100 will be returned after re-scoring.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional parameters of the search' })

export type QuantizationSearchParams = z.infer<typeof QuantizationSearchParamsSchema>

export const AcornSearchParamsSchema = z
  .object({
    enable: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, then ACORN may be used for the HNSW search based on filters selectivity. Improves search recall for searches with multiple low-selectivity payload filters, at cost of performance.',
      })
      .exactOptional(),
    max_selectivity: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'Maximum selectivity of filters to enable ACORN.\n\nIf estimated filters selectivity is higher than this value, ACORN will not be used. Selectivity is estimated as: `estimated number of points satisfying the filters / total number of points`.\n\n0.0 for never, 1.0 for always. Default is 0.4.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ACORN-related search parameters' })

export type AcornSearchParams = z.infer<typeof AcornSearchParamsSchema>

export const IdfScopeSchema = z
  .literal('global')
  .meta({ description: 'Named IDF scope without a corpus filter.' })

export type IdfScope = z.infer<typeof IdfScopeSchema>

export const IdfCorpusParamsSchema = z
  .object({ corpus: FilterSchema })
  .meta({ description: 'IDF statistics computed over the points matching a corpus filter.' })

export type IdfCorpusParams = z.infer<typeof IdfCorpusParamsSchema>

export const IdfParamsSchema = z
  .union([IdfScopeSchema, IdfCorpusParamsSchema])
  .meta({
    description:
      'Population over which IDF statistics are computed for scoring — the *IDF corpus*.\n\n- `"global"` — collection-wide statistics, same as omitting the parameter. - `{ "corpus": <filter> }` — document count and per-term document frequencies (and, for BM25 over a text index, the average document length) are computed over the points matching the corpus filter only. The corpus is independent of the retrieval filter and is usually broader than it.',
  })

export type IdfParams = z.infer<typeof IdfParamsSchema>

export const SearchParamsSchema = z
  .object({
    hnsw_ef: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'Params relevant to HNSW index Size of the beam in a beam-search. Larger the value - more accurate the result, more time required for search.',
      })
      .exactOptional(),
    exact: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Search without approximation. If set to true, search may run long but with exact results. Cannot be used together with `max_sparse_dims`.',
      })
      .exactOptional(),
    quantization: z
      .union([QuantizationSearchParamsSchema, z.any().nullable()])
      .meta({ description: 'Quantization params' })
      .exactOptional(),
    indexed_only: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If enabled, the engine will only perform search among indexed or small segments. Using this option prevents slow searches in case of delayed index, but does not guarantee that all uploaded vectors will be included in search results',
      })
      .exactOptional(),
    acorn: z
      .union([AcornSearchParamsSchema, z.any().nullable()])
      .meta({ description: 'ACORN search params' })
      .exactOptional(),
    idf: z
      .union([IdfParamsSchema, z.any().nullable()])
      .meta({
        description:
          'Which population IDF statistics are computed over. By default (or with explicit `"global"`) statistics are collection-wide. Only applicable to sparse vectors with the IDF modifier enabled, and to BM25 over a text index.',
      })
      .exactOptional(),
    max_sparse_dims: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          "Only applicable to sparse vectors. Keep only the provided number of dimensions from the query. Dimensions are selected by largest absolute weight. This parameter enables approximate sparse search (Qdrant's default is exact): use with caution. Cannot be used together with `exact`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional parameters of the search' })

export type SearchParams = z.infer<typeof SearchParamsSchema>

export const LookupLocationSchema = z
  .object({
    collection: z.string().meta({ description: 'Name of the collection used for lookup' }),
    vector: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'Optional name of the vector field within the collection. If not provided, the default vector field will be used.',
      })
      .exactOptional(),
    shard_key: z
      .union([ShardKeySelectorSchema, z.any().nullable()])
      .meta({
        description:
          'Specify in which shards to look for the points, if not specified - look in all shards',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a location to use for looking up the vector. Specifies collection and vector field name.',
  })

export type LookupLocation = z.infer<typeof LookupLocationSchema>

type PrefetchType = {
  prefetch?: PrefetchType | PrefetchType[] | ({ [key: string]: unknown } | null)
  query?: z.infer<typeof QueryInterfaceSchema> | ({ [key: string]: unknown } | null)
  using?: string | null
  filter?: z.infer<typeof FilterSchema> | ({ [key: string]: unknown } | null)
  params?: z.infer<typeof SearchParamsSchema> | ({ [key: string]: unknown } | null)
  score_threshold?: number | null
  limit?: number | null
  lookup_from?: z.infer<typeof LookupLocationSchema> | ({ [key: string]: unknown } | null)
}

export const PrefetchSchema: z.ZodType<PrefetchType> = z.object({
  prefetch: z
    .union([
      z.lazy(() => PrefetchSchema),
      z.array(z.lazy(() => PrefetchSchema)),
      z.any().nullable(),
    ])
    .default(null)
    .meta({
      description:
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetches.',
    })
    .exactOptional(),
  query: z
    .union([QueryInterfaceSchema, z.any().nullable()])
    .meta({
      description:
        'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    })
    .exactOptional(),
  using: z
    .string()
    .nullable()
    .meta({
      description:
        'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
    })
    .exactOptional(),
  filter: z
    .union([FilterSchema, z.any().nullable()])
    .meta({
      description:
        'Filter conditions - return only those points that satisfy the specified conditions.',
    })
    .exactOptional(),
  params: z
    .union([SearchParamsSchema, z.any().nullable()])
    .meta({ description: 'Search params for when there is no prefetch' })
    .exactOptional(),
  score_threshold: z
    .float32()
    .nullable()
    .meta({ description: 'Return points with scores better than this threshold.' })
    .exactOptional(),
  limit: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max number of points to return. Default is 10.' })
    .exactOptional(),
  lookup_from: z
    .union([LookupLocationSchema, z.any().nullable()])
    .default(null)
    .meta({
      description:
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    })
    .exactOptional(),
})

export type Prefetch = z.infer<typeof PrefetchSchema>

export const QueryRequestSchema = z.object({
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
  prefetch: z
    .union([PrefetchSchema, z.array(PrefetchSchema), z.any().nullable()])
    .default(null)
    .meta({
      description:
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
    })
    .exactOptional(),
  query: z
    .union([QueryInterfaceSchema, z.any().nullable()])
    .meta({
      description:
        'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    })
    .exactOptional(),
  using: z
    .string()
    .nullable()
    .meta({
      description:
        'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
    })
    .exactOptional(),
  filter: z
    .union([FilterSchema, z.any().nullable()])
    .meta({
      description:
        'Filter conditions - return only those points that satisfy the specified conditions.',
    })
    .exactOptional(),
  params: z
    .union([SearchParamsSchema, z.any().nullable()])
    .meta({ description: 'Search params for when there is no prefetch' })
    .exactOptional(),
  score_threshold: z
    .float32()
    .nullable()
    .meta({ description: 'Return points with scores better than this threshold.' })
    .exactOptional(),
  limit: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max number of points to return. Default is 10.' })
    .exactOptional(),
  offset: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Offset of the result. Skip this many points. Default is 0' })
    .exactOptional(),
  with_vector: z
    .union([WithVectorSchema, z.any().nullable()])
    .meta({
      description:
        'Options for specifying which vectors to include into the response. Default is false.',
    })
    .exactOptional(),
  with_payload: z
    .union([WithPayloadInterfaceSchema, z.any().nullable()])
    .meta({
      description: 'Options for specifying which payload to include or not. Default is false.',
    })
    .exactOptional(),
  lookup_from: z
    .union([LookupLocationSchema, z.any().nullable()])
    .default(null)
    .meta({
      description:
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    })
    .exactOptional(),
})

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const BatchErrorModeSchema = z
  .enum(['fail_batch', 'fail_query'])
  .meta({
    description:
      'Defines how an error in one of the queries of a batch affects the whole batch\n\n* `fail_batch` - default, an error in any query fails the whole batch request * `fail_query` - an error caused by a query itself (e.g. a referenced point is not found) fails only that query. Its result is returned with empty `points` and the `error` field set, other queries are executed normally. Errors not related to a specific query (e.g. timeout, unavailable shards, strict mode) still fail the whole batch.',
  })

export type BatchErrorMode = z.infer<typeof BatchErrorModeSchema>

export const QueryRequestBatchSchema = z.object({
  searches: z.array(QueryRequestSchema),
  on_error: z
    .union([BatchErrorModeSchema, z.any().nullable()])
    .meta({
      description: 'What to do if one of the queries in the batch fails. Default: `fail_batch`',
    })
    .exactOptional(),
})

export type QueryRequestBatch = z.infer<typeof QueryRequestBatchSchema>

export const QueryBatchErrorCodeSchema = z
  .enum(['point_not_found', 'not_found', 'bad_request', 'other'])
  .meta({
    description:
      'Category of an error of a single query in a batch\n\n* `point_not_found` - a point referenced by the query (e.g. as a recommend example) does not exist * `not_found` - some other object referenced by the query does not exist * `bad_request` - the query is invalid * `other` - any other error',
  })

export type QueryBatchErrorCode = z.infer<typeof QueryBatchErrorCodeSchema>

export const QueryBatchErrorSchema = z
  .object({
    code: QueryBatchErrorCodeSchema,
    message: z.string().meta({ description: 'Human-readable description of the error' }),
    point_id: z
      .union([ExtendedPointIdSchema, z.any().nullable()])
      .meta({ description: 'ID of the point which was not found, if `code` is `point_not_found`' })
      .exactOptional(),
  })
  .meta({ description: 'Error of a single query in a batch' })

export type QueryBatchError = z.infer<typeof QueryBatchErrorSchema>

export const QueryResponseSchema = z.object({
  points: z.array(ScoredPointSchema),
  error: z
    .union([QueryBatchErrorSchema, z.any().nullable()])
    .meta({
      description:
        'Error of this query, if it failed. Only set in batch responses requested with `on_error: fail_query`.',
    })
    .exactOptional(),
})

export type QueryResponse = z.infer<typeof QueryResponseSchema>

export const WithLookupSchema = z.object({
  collection: z.string().meta({ description: 'Name of the collection to use for points lookup' }),
  with_payload: z
    .union([WithPayloadInterfaceSchema, z.any().nullable()])
    .default(true)
    .meta({ description: 'Options for specifying which payload to include (or not)' })
    .exactOptional(),
  with_vectors: z
    .union([WithVectorSchema, z.any().nullable()])
    .default(null)
    .meta({ description: 'Options for specifying which vectors to include (or not)' })
    .exactOptional(),
})

export type WithLookup = z.infer<typeof WithLookupSchema>

export const WithLookupInterfaceSchema = z.union([z.string(), WithLookupSchema])

export type WithLookupInterface = z.infer<typeof WithLookupInterfaceSchema>

export const QueryGroupsRequestSchema = z.object({
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
  prefetch: z
    .union([PrefetchSchema, z.array(PrefetchSchema), z.any().nullable()])
    .default(null)
    .meta({
      description:
        'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
    })
    .exactOptional(),
  query: z
    .union([QueryInterfaceSchema, z.any().nullable()])
    .meta({
      description:
        'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
    })
    .exactOptional(),
  using: z
    .string()
    .nullable()
    .meta({
      description:
        'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
    })
    .exactOptional(),
  filter: z
    .union([FilterSchema, z.any().nullable()])
    .meta({
      description:
        'Filter conditions - return only those points that satisfy the specified conditions.',
    })
    .exactOptional(),
  params: z
    .union([SearchParamsSchema, z.any().nullable()])
    .meta({ description: 'Search params for when there is no prefetch' })
    .exactOptional(),
  score_threshold: z
    .float32()
    .nullable()
    .meta({ description: 'Return points with scores better than this threshold.' })
    .exactOptional(),
  with_vector: z
    .union([WithVectorSchema, z.any().nullable()])
    .meta({
      description:
        'Options for specifying which vectors to include into the response. Default is false.',
    })
    .exactOptional(),
  with_payload: z
    .union([WithPayloadInterfaceSchema, z.any().nullable()])
    .meta({
      description: 'Options for specifying which payload to include or not. Default is false.',
    })
    .exactOptional(),
  lookup_from: z
    .union([LookupLocationSchema, z.any().nullable()])
    .default(null)
    .meta({
      description:
        "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
    })
    .exactOptional(),
  group_by: z
    .string()
    .min(1)
    .meta({
      description:
        'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
    }),
  group_size: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Maximum amount of points to return per group. Default is 3.' })
    .exactOptional(),
  limit: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Maximum amount of groups to return. Default is 10.' })
    .exactOptional(),
  with_lookup: z
    .union([WithLookupInterfaceSchema, z.any().nullable()])
    .meta({ description: 'Look for points in another collection using the group ids' })
    .exactOptional(),
})

export type QueryGroupsRequest = z.infer<typeof QueryGroupsRequestSchema>

export const SearchMatrixRequestSchema = z.object({
  shard_key: z
    .union([ShardKeySelectorSchema, z.any().nullable()])
    .meta({
      description:
        'Specify in which shards to look for the points, if not specified - look in all shards',
    })
    .exactOptional(),
  filter: z
    .union([FilterSchema, z.any().nullable()])
    .meta({ description: 'Look only for points which satisfies this conditions' })
    .exactOptional(),
  sample: z
    .int()
    .min(2)
    .nullable()
    .meta({ description: 'How many points to select and search within. Default is 10.' })
    .exactOptional(),
  limit: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'How many neighbours per sample to find. Default is 3.' })
    .exactOptional(),
  using: z
    .string()
    .nullable()
    .meta({
      description:
        'Define which vector name to use for querying. If missing, the default vector is used.',
    })
    .exactOptional(),
})

export type SearchMatrixRequest = z.infer<typeof SearchMatrixRequestSchema>

export const SearchMatrixOffsetsResponseSchema = z.object({
  offsets_row: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.uint64().min(0n)),
    )
    .meta({ description: 'Row indices of the matrix' }),
  offsets_col: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.uint64().min(0n)),
    )
    .meta({ description: 'Column indices of the matrix' }),
  scores: z.array(z.float32()).meta({ description: 'Scores associated with matrix coordinates' }),
  ids: z.array(ExtendedPointIdSchema).meta({ description: 'Ids of the points in order' }),
})

export type SearchMatrixOffsetsResponse = z.infer<typeof SearchMatrixOffsetsResponseSchema>

export const SearchMatrixPairSchema = z
  .object({ a: ExtendedPointIdSchema, b: ExtendedPointIdSchema, score: z.float32() })
  .meta({ description: 'Pair of points (a, b) with score' })

export type SearchMatrixPair = z.infer<typeof SearchMatrixPairSchema>

export const SearchMatrixPairsResponseSchema = z.object({
  pairs: z
    .array(SearchMatrixPairSchema)
    .meta({ description: 'List of pairs of points with scores' }),
})

export type SearchMatrixPairsResponse = z.infer<typeof SearchMatrixPairsResponseSchema>

export const FacetRequestSchema = z.object({
  shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
  key: z.string().meta({ description: 'Payload key to use for faceting.' }),
  limit: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Max number of hits to return. Default is 10.' })
    .exactOptional(),
  filter: z
    .union([FilterSchema, z.any().nullable()])
    .meta({
      description: 'Filter conditions - only consider points that satisfy these conditions.',
    })
    .exactOptional(),
  exact: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
    })
    .exactOptional(),
})

export type FacetRequest = z.infer<typeof FacetRequestSchema>

export const FacetValueSchema = z.union([
  z.string(),
  z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  z.boolean(),
])

export type FacetValue = z.infer<typeof FacetValueSchema>

export const FacetValueHitSchema = z.object({ value: FacetValueSchema, count: z.int().min(0) })

export type FacetValueHit = z.infer<typeof FacetValueHitSchema>

export const FacetResponseSchema = z.object({ hits: z.array(FacetValueHitSchema) })

export type FacetResponse = z.infer<typeof FacetResponseSchema>

export const ModelUsageSchema = z.object({
  tokens: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n)),
})

export type ModelUsage = z.infer<typeof ModelUsageSchema>

export const InferenceUsageSchema = z.object({ models: z.record(z.string(), ModelUsageSchema) })

export type InferenceUsage = z.infer<typeof InferenceUsageSchema>

export const UsageSchema = z
  .object({
    hardware: z.union([HardwareUsageSchema, z.any().nullable()]).exactOptional(),
    inference: z.union([InferenceUsageSchema, z.any().nullable()]).exactOptional(),
  })
  .meta({ description: 'Usage of the hardware resources, spent to process the request' })

export type Usage = z.infer<typeof UsageSchema>

export const ShardKeyDescriptionSchema = z.object({ key: ShardKeySchema })

export type ShardKeyDescription = z.infer<typeof ShardKeyDescriptionSchema>

export const ShardKeysResponseSchema = z.object({
  shard_keys: z
    .array(ShardKeyDescriptionSchema)
    .nullable()
    .meta({
      description: 'The existing shard keys. Only available when sharding method is `custom`',
    })
    .exactOptional(),
})

export type ShardKeysResponse = z.infer<typeof ShardKeysResponseSchema>

export const OptimizationsSummarySchema = z.object({
  queued_optimizations: z
    .int()
    .min(0)
    .meta({
      description:
        'Number of pending optimizations in the queue. Each optimization will take one or more unoptimized segments and produce one optimized segment.',
    }),
  queued_segments: z
    .int()
    .min(0)
    .meta({ description: 'Number of unoptimized segments in the queue.' }),
  queued_points: z
    .int()
    .min(0)
    .meta({ description: 'Number of points in unoptimized segments in the queue.' }),
  idle_segments: z
    .int()
    .min(0)
    .meta({ description: "Number of segments that don't require optimization." }),
})

export type OptimizationsSummary = z.infer<typeof OptimizationsSummarySchema>

export const OptimizationSegmentInfoSchema = z.object({
  uuid: z.uuid().meta({ description: 'Unique identifier of the segment.' }),
  points_count: z
    .int()
    .min(0)
    .meta({ description: 'Number of non-deleted points in the segment.' }),
})

export type OptimizationSegmentInfo = z.infer<typeof OptimizationSegmentInfoSchema>

type ProgressTreeType = {
  name: string
  started_at?: string | null
  finished_at?: string | null
  duration_sec?: number | null
  done?: number | null
  total?: number | null
  children?: ProgressTreeType[]
}

export const ProgressTreeSchema: z.ZodType<ProgressTreeType> = z.object({
  name: z.string().meta({ description: 'Name of the operation.' }),
  started_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the operation started.' })
    .exactOptional(),
  finished_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the operation finished.' })
    .exactOptional(),
  duration_sec: z
    .number()
    .nullable()
    .meta({ description: 'For finished operations, how long they took, in seconds.' })
    .exactOptional(),
  done: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .meta({ description: 'Number of completed units of work, if applicable.' })
    .exactOptional(),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .meta({ description: 'Total number of units of work, if applicable and known.' })
    .exactOptional(),
  children: z
    .array(z.lazy(() => ProgressTreeSchema))
    .meta({ description: 'Child operations.' })
    .exactOptional(),
})

export type ProgressTree = z.infer<typeof ProgressTreeSchema>

export const OptimizationSchema = z.object({
  uuid: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the optimization process.\n\nAfter the optimization is complete, a new segment will be created with this UUID.',
    }),
  optimizer: z
    .string()
    .meta({ description: 'Name of the optimizer that performed this optimization.' }),
  status: TrackerStatusSchema,
  segments: z
    .array(OptimizationSegmentInfoSchema)
    .meta({
      description:
        'Segments being optimized.\n\nAfter the optimization is complete, these segments will be replaced by the new optimized segment.',
    }),
  progress: ProgressTreeSchema,
})

export type Optimization = z.infer<typeof OptimizationSchema>

export const PendingOptimizationSchema = z.object({
  optimizer: z
    .string()
    .meta({ description: 'Name of the optimizer that scheduled this optimization.' }),
  segments: z
    .array(OptimizationSegmentInfoSchema)
    .meta({ description: 'Segments that will be optimized.' }),
})

export type PendingOptimization = z.infer<typeof PendingOptimizationSchema>

export const OptimizationsResponseSchema = z
  .object({
    summary: OptimizationsSummarySchema,
    running: z.array(OptimizationSchema).meta({ description: 'Currently running optimizations.' }),
    queued: z
      .array(PendingOptimizationSchema)
      .nullable()
      .meta({
        description: 'An estimated queue of pending optimizations. Requires `?with=queued`.',
      })
      .exactOptional(),
    completed: z
      .array(OptimizationSchema)
      .nullable()
      .meta({
        description:
          'Completed optimizations. Requires `?with=completed`. Limited by `?completed_limit=N`.',
      })
      .exactOptional(),
    idle_segments: z
      .array(OptimizationSegmentInfoSchema)
      .nullable()
      .meta({
        description: "Segments that don't require optimization. Requires `?with=idle_segments`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Optimizations progress for the collection' })

export type OptimizationsResponse = z.infer<typeof OptimizationsResponseSchema>

export const DistributedReplicaTelemetrySchema = z.object({
  peer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ description: 'Peer ID hosting this replica' }),
  state: ReplicaStateSchema,
  status: z
    .union([ShardStatusSchema, z.any().nullable()])
    .meta({ description: 'Shard status' })
    .exactOptional(),
  total_optimized_points: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Total optimized points' })
    .exactOptional(),
  vectors_size_bytes: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Estimated vectors size in bytes' })
    .exactOptional(),
  payloads_size_bytes: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Estimated payloads size in bytes' })
    .exactOptional(),
  num_points: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Approximate number of points' })
    .exactOptional(),
  num_vectors: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Approximate number of vectors' })
    .exactOptional(),
  num_vectors_by_name: z
    .record(z.string(), z.int().min(0))
    .nullable()
    .meta({ description: 'Approximate number of vectors by name' })
    .exactOptional(),
  shard_cleaning_status: z
    .union([ShardCleanStatusTelemetrySchema, z.any().nullable()])
    .meta({
      description:
        'Shard cleaning task status. After a resharding, a cleanup task is performed to remove outdated points from this shard.',
    })
    .exactOptional(),
  partial_snapshot: z
    .union([PartialSnapshotTelemetrySchema, z.any().nullable()])
    .meta({ description: 'Partial snapshot telemetry' })
    .exactOptional(),
})

export type DistributedReplicaTelemetry = z.infer<typeof DistributedReplicaTelemetrySchema>

export const DistributedShardTelemetrySchema = z.object({
  id: z.uint32().min(0).meta({ description: 'Shard ID' }),
  key: z
    .union([ShardKeySchema, z.any().nullable()])
    .meta({ description: 'Optional shard key' })
    .exactOptional(),
  replicas: z.array(DistributedReplicaTelemetrySchema).meta({ description: 'Replica information' }),
})

export type DistributedShardTelemetry = z.infer<typeof DistributedShardTelemetrySchema>

export const DistributedCollectionTelemetrySchema = z.object({
  id: z.string().meta({ description: 'Collection name' }),
  shards: z
    .array(DistributedShardTelemetrySchema)
    .nullable()
    .meta({ description: 'Shards topology' })
    .exactOptional(),
  reshardings: z
    .array(ReshardingInfoSchema)
    .nullable()
    .meta({ description: 'Ongoing resharding operations' })
    .exactOptional(),
  shard_transfers: z
    .array(ShardTransferInfoSchema)
    .nullable()
    .meta({ description: 'Ongoing shard transfers' })
    .exactOptional(),
})

export type DistributedCollectionTelemetry = z.infer<typeof DistributedCollectionTelemetrySchema>

export const DistributedPeerDetailsSchema = z.object({
  version: z.string().meta({ description: 'Qdrant version' }),
  role: z
    .union([StateRoleSchema, z.any().nullable()])
    .meta({ description: 'Consensus role for the peer' })
    .exactOptional(),
  is_voter: z.boolean().meta({ description: 'Whether it can participate in leader elections' }),
  term: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ description: 'Election term' }),
  commit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ description: 'Latest accepted commit' }),
  num_pending_operations: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .meta({ description: 'Number of operations pending for being applied' }),
  consensus_thread_status: ConsensusThreadStatusSchema,
})

export type DistributedPeerDetails = z.infer<typeof DistributedPeerDetailsSchema>

export const DistributedPeerInfoSchema = z.object({
  uri: z.string().meta({ description: 'URI of the peer' }),
  responsive: z.boolean().meta({ description: 'Whether this peer responded for this request' }),
  details: z
    .union([DistributedPeerDetailsSchema, z.any().nullable()])
    .meta({ description: 'If responsive, these details should be available' })
    .exactOptional(),
})

export type DistributedPeerInfo = z.infer<typeof DistributedPeerInfoSchema>

export const DistributedClusterTelemetrySchema = z.object({
  enabled: z.boolean(),
  number_of_peers: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64().min(0n))
    .nullable()
    .exactOptional(),
  peers: z.record(z.string(), DistributedPeerInfoSchema),
})

export type DistributedClusterTelemetry = z.infer<typeof DistributedClusterTelemetrySchema>

export const DistributedTelemetryDataSchema = z.object({
  collections: z.record(z.string(), DistributedCollectionTelemetrySchema),
  cluster: z.union([DistributedClusterTelemetrySchema, z.any().nullable()]).exactOptional(),
})

export type DistributedTelemetryData = z.infer<typeof DistributedTelemetryDataSchema>

export const DenseVectorConfigSchema = z
  .object({
    size: z.int().min(1).max(65536).meta({ description: 'Dimensionality of the vectors' }),
    distance: DistanceSchema,
    multivector_config: z
      .union([MultiVectorConfigSchema, z.any().nullable()])
      .meta({ description: 'Configuration for multi-vector points (e.g., ColBERT)' })
      .exactOptional(),
    datatype: z
      .union([VectorStorageDatatypeSchema, z.any().nullable()])
      .meta({
        description: 'Element storage type (Float32, Float16, Uint8, Turbo4, Turbo8, Turbo16)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for creating a new dense named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation. Storage type, index type, and quantization are inferred.',
  })

export type DenseVectorConfig = z.infer<typeof DenseVectorConfigSchema>

export const DenseVectorNameConfigSchema = z
  .object({ dense: DenseVectorConfigSchema })
  .meta({ description: 'Wrapper for dense vector creation config.' })

export type DenseVectorNameConfig = z.infer<typeof DenseVectorNameConfigSchema>

export const SparseVectorConfigSchema = z
  .object({
    modifier: z
      .union([ModifierSchema, z.any().nullable()])
      .meta({ description: 'Value modifier for sparse vectors (e.g., IDF)' })
      .exactOptional(),
    datatype: z
      .union([VectorStorageDatatypeSchema, z.any().nullable()])
      .meta({ description: 'Datatype used to store weights in the index' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for creating a new sparse named vector.\n\nOnly includes properties that define the vector space and cannot be changed after creation.',
  })

export type SparseVectorConfig = z.infer<typeof SparseVectorConfigSchema>

export const SparseVectorNameConfigSchema = z
  .object({ sparse: SparseVectorConfigSchema })
  .meta({ description: 'Wrapper for sparse vector creation config.' })

export type SparseVectorNameConfig = z.infer<typeof SparseVectorNameConfigSchema>

export const VectorNameConfigSchema = z
  .union([DenseVectorNameConfigSchema, SparseVectorNameConfigSchema])
  .meta({
    description:
      'Configuration for creating a new named vector.\n\nContains only the immutable properties that define a vector space. Storage type, index, and quantization are determined automatically based on the segment type and can be configured separately later.\n\nExample JSON for a dense vector: ```json { "dense": { "size": 768, "distance": "Cosine" } } ```\n\nExample JSON for a sparse vector: ```json { "sparse": { "modifier": "Idf" } } ```',
  })

export type VectorNameConfig = z.infer<typeof VectorNameConfigSchema>

export const QuotaUsageSchema = z
  .object({
    resident_memory_percent: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
      })
      .exactOptional(),
    disk_usage_percent: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          "Used space of this node's storage filesystem, as a percentage of its capacity.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Utilization of the quota-managed resources **on this node alone** — memory and disk are node-local, so a peer under its limit says nothing about the rest of the cluster.\n\nA field is `null` when the platform does not expose the underlying stat.',
  })

export type QuotaUsage = z.infer<typeof QuotaUsageSchema>

export const PeerQuotaUsageSchema = z
  .object({
    exceeded: z
      .boolean()
      .meta({
        description:
          'Whether this peer is at or over one of the enforced limits, and so is currently refusing updates. Always false while the quota is disabled.',
      }),
    resident_memory_percent: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          "Resident memory of this node's process, as a percentage of the memory available to it (cgroup limit if one applies, else total system memory).",
      })
      .exactOptional(),
    disk_usage_percent: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          "Used space of this node's storage filesystem, as a percentage of its capacity.",
      })
      .exactOptional(),
  })
  .meta({ description: 'What one peer reports about the quota it is enforcing.' })

export type PeerQuotaUsage = z.infer<typeof PeerQuotaUsageSchema>

export const QuotaStatusSchema = z
  .object({
    config: QuotaConfigSchema,
    usage: QuotaUsageSchema,
    peers: z
      .record(z.string(), PeerQuotaUsageSchema)
      .nullable()
      .meta({
        description:
          'Utilization reported by each peer, keyed by peer ID, including the one that served the request.\n\nOnly peers that answered are listed: a peer missing from the map could not be reached, which is itself worth seeing. Absent entirely outside distributed mode, where there are no peers to ask.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Quota configuration in effect, and how close each peer is to it.\n\nThe configuration is cluster-wide; the utilization is not. `usage` is the node that served the request, and `peers` is what every peer that answered reports about itself — memory and disk are node-local, so one peer being under its limit says nothing about the others.',
  })

export type QuotaStatus = z.infer<typeof QuotaStatusSchema>

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api-key',
  description: 'Authorization key, either read-write or read-only',
}
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getCollectionsCollectionNameShardsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: ShardKeysResponseSchema.exactOptional(),
  }),
})

export const putCollectionsCollectionNameShardsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: CreateShardingKeySchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const postCollectionsCollectionNameShardsDeleteHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: DropShardingKeySchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const getCollectionsHandler = defineHandler({
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: CollectionsResponseSchema.exactOptional(),
  }),
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: CollectionInfoSchema.exactOptional(),
  }),
})

export const putCollectionsCollectionNameHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: CreateCollectionSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const patchCollectionsCollectionNameHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: UpdateCollectionSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const postCollectionsAliasesHandler = defineHandler({
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: ChangeAliasesOperationSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const putCollectionsCollectionNameIndexHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: CreateFieldIndexSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const getCollectionsCollectionNameExistsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: CollectionExistenceSchema.exactOptional(),
  }),
})

export const deleteCollectionsCollectionNameIndexFieldNameHandler = defineHandler({
  param: z.object({ collection_name: z.string(), field_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const putCollectionsCollectionNameVectorsVectorNameHandler = defineHandler({
  param: z.object({ collection_name: z.string(), vector_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: VectorNameConfigSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const deleteCollectionsCollectionNameVectorsVectorNameHandler = defineHandler({
  param: z.object({ collection_name: z.string(), vector_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const getCollectionsCollectionNameClusterHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: CollectionClusterInfoSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNameClusterHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: ClusterOperationsSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const getCollectionsCollectionNameOptimizationsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    with: z.string().exactOptional(),
    completed_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(16)
      .exactOptional(),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: OptimizationsResponseSchema.exactOptional(),
  }),
})

export const getCollectionsCollectionNameAliasesHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: CollectionsAliasesResponseSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNameSnapshotsUploadHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    priority: SnapshotPrioritySchema.exactOptional(),
    checksum: z.string().exactOptional(),
  }),
  form: z.object({ snapshot: z.file().exactOptional() }),
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})

export const putCollectionsCollectionNameSnapshotsRecoverHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({ wait: z.stringbool().exactOptional() }),
  json: SnapshotRecoverSchema,
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})

export const getCollectionsCollectionNameSnapshotsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.array(SnapshotDescriptionSchema).exactOptional(),
  }),
})

export const postCollectionsCollectionNameSnapshotsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({ wait: z.stringbool().exactOptional() }),
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: SnapshotDescriptionSchema.exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})

export const getCollectionsCollectionNameSnapshotsSnapshotNameHandler = defineHandler({
  param: z.object({ collection_name: z.string(), snapshot_name: z.string() }),
})

export const deleteCollectionsCollectionNameSnapshotsSnapshotNameHandler = defineHandler({
  param: z.object({ collection_name: z.string(), snapshot_name: z.string() }),
  query: z.object({ wait: z.stringbool().exactOptional() }),
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})

export const getCollectionsCollectionNameShardsShardIdSnapshotHandler = defineHandler({
  param: z.object({
    collection_name: z.string(),
    shard_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postCollectionsCollectionNameShardsShardIdSnapshotsUploadHandler = defineHandler({
  param: z.object({
    collection_name: z.string(),
    shard_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    priority: SnapshotPrioritySchema.exactOptional(),
    checksum: z.string().exactOptional(),
  }),
  form: z.object({ snapshot: z.file().exactOptional() }),
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})

export const putCollectionsCollectionNameShardsShardIdSnapshotsRecoverHandler = defineHandler({
  param: z.object({
    collection_name: z.string(),
    shard_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ wait: z.stringbool().exactOptional() }),
  json: ShardSnapshotRecoverSchema,
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})

export const getCollectionsCollectionNameShardsShardIdSnapshotsHandler = defineHandler({
  param: z.object({
    collection_name: z.string(),
    shard_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.array(SnapshotDescriptionSchema).exactOptional(),
  }),
})

export const postCollectionsCollectionNameShardsShardIdSnapshotsHandler = defineHandler({
  param: z.object({
    collection_name: z.string(),
    shard_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ wait: z.stringbool().exactOptional() }),
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: SnapshotDescriptionSchema.exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})

export const getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler = defineHandler({
  param: z.object({
    collection_name: z.string(),
    shard_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    snapshot_name: z.string(),
  }),
})

export const deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotNameHandler =
  defineHandler({
    param: z.object({
      collection_name: z.string(),
      shard_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      snapshot_name: z.string(),
    }),
    query: z.object({ wait: z.stringbool().exactOptional() }),
    response: z.union([
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request' })
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ]),
  })

export const getCollectionsCollectionNamePointsIdHandler = defineHandler({
  param: z.object({
    collection_name: z.string(),
    id: z
      .union([
        z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ examples: [42] }),
        z.uuid().meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ])
      .meta({ description: 'Type, used for specifying point ID in user interface' }),
  }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: RecordSchema.exactOptional(),
  }),
})

export const putCollectionsCollectionNamePointsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: PointInsertOperationsSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: PointRequestSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.array(RecordSchema).exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsDeleteHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: PointsSelectorSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const putCollectionsCollectionNamePointsVectorsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: UpdateVectorsSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsVectorsDeleteHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: DeleteVectorsSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const putCollectionsCollectionNamePointsPayloadHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: SetPayloadSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsPayloadHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: SetPayloadSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsPayloadDeleteHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: DeletePayloadSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsPayloadClearHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: PointsSelectorSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: UpdateResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsBatchHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    wait: z.stringbool().exactOptional(),
    ordering: WriteOrderingSchema.exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: UpdateOperationsSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.array(UpdateResultSchema).exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsScrollHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: ScrollRequestSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: ScrollResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsCountHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: CountRequestSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: CountResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNameFacetHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: FacetRequestSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: FacetResponseSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsQueryHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: QueryRequestSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: QueryResponseSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsQueryBatchHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: QueryRequestBatchSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.array(QueryResponseSchema).exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsQueryGroupsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: QueryGroupsRequestSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: GroupsResultSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsSearchMatrixPairsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: SearchMatrixRequestSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: SearchMatrixPairsResponseSchema.exactOptional(),
  }),
})

export const postCollectionsCollectionNamePointsSearchMatrixOffsetsHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  query: z.object({
    consistency: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        ReadConsistencyTypeSchema,
      ])
      .meta({
        description:
          'Read consistency parameter\n\nDefines how many replicas should be queried to get the result\n\n* `N` - send N random request and return points, which present on all of them\n\n* `majority` - send N/2+1 random request and return points, which present on all of them\n\n* `quorum` - send requests to all nodes and return points which present on majority of them\n\n* `all` - send requests to all nodes and return points which present on all of them\n\nDefault value is `Factor(1)`',
      })
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  json: SearchMatrixRequestSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: SearchMatrixOffsetsResponseSchema.exactOptional(),
  }),
})

export const getHandler = defineHandler({ response: VersionInfoSchema })

export const getTelemetryHandler = defineHandler({
  query: z.object({
    anonymize: z.stringbool().exactOptional(),
    details_level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    per_collection: z.stringbool().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(60)
      .exactOptional(),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: TelemetryDataSchema.exactOptional(),
  }),
})

export const getMetricsHandler = defineHandler({
  query: z.object({
    anonymize: z.stringbool().exactOptional(),
    per_collection: z.stringbool().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(60)
      .exactOptional(),
  }),
})

export const getHealthzHandler = defineHandler({})

export const getLivezHandler = defineHandler({})

export const getReadyzHandler = defineHandler({})

export const getIssuesHandler = defineHandler({ response: z.object({}) })

export const deleteIssuesHandler = defineHandler({
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const getClusterHandler = defineHandler({
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: ClusterStatusSchema.exactOptional(),
  }),
})

export const getClusterTelemetryHandler = defineHandler({
  query: z.object({
    details_level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(60)
      .exactOptional(),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: DistributedTelemetryDataSchema.exactOptional(),
  }),
})

export const postClusterRecoverHandler = defineHandler({
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const deleteClusterPeerPeerIdHandler = defineHandler({
  param: z.object({
    peer_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    force: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const getQuotasHandler = defineHandler({
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: QuotaStatusSchema.exactOptional(),
  }),
})

export const putQuotasHandler = defineHandler({
  query: z.object({ wait: z.stringbool().default(false).exactOptional() }),
  json: QuotaConfigSchema,
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.boolean().exactOptional(),
  }),
})

export const getAliasesHandler = defineHandler({
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: CollectionsAliasesResponseSchema.exactOptional(),
  }),
})

export const getSnapshotsHandler = defineHandler({
  response: z.object({
    usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
    time: z
      .float32()
      .meta({ description: 'Time spent to process this request', examples: [0.002] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    result: z.array(SnapshotDescriptionSchema).exactOptional(),
  }),
})

export const postSnapshotsHandler = defineHandler({
  query: z.object({ wait: z.stringbool().exactOptional() }),
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: SnapshotDescriptionSchema.exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})

export const getSnapshotsSnapshotNameHandler = defineHandler({
  param: z.object({ snapshot_name: z.string() }),
})

export const deleteSnapshotsSnapshotNameHandler = defineHandler({
  param: z.object({ snapshot_name: z.string() }),
  query: z.object({ wait: z.stringbool().exactOptional() }),
  response: z.union([
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
    z.object({
      time: z.float32().meta({ description: 'Time spent to process this request' }).exactOptional(),
      status: z.string().exactOptional(),
    }),
  ]),
})
