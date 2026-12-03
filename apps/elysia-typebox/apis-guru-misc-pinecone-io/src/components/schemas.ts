import { t } from 'elysia'

export const CollectionNameSchema = t.String({
  example: 'example',
  description: 'The unique name of a collection.',
})

export const CollectionStateSchema = t.String({
  example: 'Ready',
  description: 'The current status of a collection.',
})

export const CollectionSchema = t.Object({
  name: CollectionNameSchema,
  size: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 3590359 }),
  status: CollectionStateSchema,
})

export const IndexNameSchema = t.String({
  minLength: 1,
  maxLength: 45,
  example: 'example',
  description: 'The unique name of an index.',
})

export const CollectionDefinitionSchema = t.Object({
  name: CollectionNameSchema,
  source: IndexNameSchema,
})

export const CollectionsListSchema = t.Array(CollectionNameSchema)

export const VectorFilterSchema = t.Object(
  {},
  {
    example: { hello: ['alpha', 'bravo'] },
    description:
      'If this parameter is present, the operation only affects vectors that satisfy the filter. See https://www.pinecone.io/docs/metadata-filtering/.',
  },
)

export const VectorIdSchema = t.String({
  example: 'vector-0',
  description: 'The unique ID of a vector',
})

export const NamespaceNameSchema = t.String({
  example: 'namespace-0',
  description: 'An index namespace name',
})

export const DeleteRequestSchema = t.Object({
  deleteAll: t.Optional(t.Boolean({ default: false })),
  filter: t.Optional(VectorFilterSchema),
  ids: t.Optional(t.Array(VectorIdSchema)),
  namespace: t.Optional(NamespaceNameSchema),
})

export const DeleteResponseSchema = t.Object({})

export const DescribeIndexStatsRequestSchema = t.Object({ filter: t.Optional(VectorFilterSchema) })

export const VectorDimensionalitySchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 20000,
  description: 'The number of dimensions in the vector representation',
})

export const IndexNamespaceStatsSchema = t.Object({
  vectorCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DescribeIndexStatsResponseSchema = t.Object({
  dimension: t.Optional(VectorDimensionalitySchema),
  indexFullness: t.Optional(
    t.Number({
      format: 'float',
      description:
        'The fullness of the index, regardless of whether a metadata filter expression was passed. The granularity of this metric is 10%.',
    }),
  ),
  namespaces: t.Optional(t.Record(t.String(), IndexNamespaceStatsSchema)),
  totalVectorCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const EnvironmentSchema = t.UnionEnum(
  ['us-west1-gcp', 'us-east1-gcp', 'eu-west1-gcp', 'us-east1-aws'],
  { default: undefined },
)

export const ErrorMessageSchema = t.String()

export const FetchRequestSchema = t.Object({
  ids: t.Array(VectorIdSchema),
  namespace: t.Optional(NamespaceNameSchema),
})

export const VectorDataSchema = t.Array(t.Number({ format: 'float' }), {
  example: [1, 2, 3],
  description:
    'Vector dense data. This should be the same length as the dimension of the index being queried.',
})

export const FetchResponseSchema = t.Object({
  namespace: t.Optional(NamespaceNameSchema),
  vectors: t.Optional(t.Record(t.String(), VectorDataSchema)),
})

export const IndexMetricSchema = t.UnionEnum(['euclidean', 'cosine', 'dotproduct'], {
  description: 'The vector similarity metric of the index',
  default: undefined,
})

export const PodTypeSchema = t.UnionEnum(
  [
    's1.x1',
    's1.x2',
    's1.x4',
    's1.x8',
    'p1.x1',
    'p1.x2',
    'p1.x4',
    'p1.x8',
    'p2.x1',
    'p2.x2',
    'p2.x4',
    'p2.x8',
  ],
  { description: 'The pod type', default: undefined },
)

export const IndexDatabaseSchema = t.Object({
  dimension: t.Optional(VectorDimensionalitySchema),
  metric: t.Optional(IndexMetricSchema),
  name: t.Optional(IndexNameSchema),
  pod_type: t.Optional(PodTypeSchema),
  pods: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  replicas: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  shards: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
})

export const IndexStateSchema = t.UnionEnum(
  ['Initializing', 'ScalingUp', 'ScalingDown', 'Terminating', 'Ready'],
  { example: 'Ready', description: 'The current status of a index.', default: undefined },
)

export const IndexStatusSchema = t.Object({
  host: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ready: t.Optional(t.Boolean()),
  state: t.Optional(IndexStateSchema),
})

export const IndexSchema = t.Object({
  database: t.Optional(IndexDatabaseSchema),
  status: t.Optional(IndexStatusSchema),
})

export const IndexConfigurationSchema = t.Object({
  pod_type: t.Optional(PodTypeSchema),
  replicas: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      description: 'The desired number of replicas for the index.',
      default: 1,
    }),
  ),
})

export const IndexMetadataConfigSchema = t.Object(
  { indexed: t.Optional(t.Array(t.String(), { example: ['hello'] })) },
  {
    description:
      "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when metadata_config is present, only specified metadata fields are indexed.",
  },
)

export const IndexDefinitionSchema = t.Object({
  dimension: VectorDimensionalitySchema,
  metadata_config: t.Optional(IndexMetadataConfigSchema),
  metric: t.Optional(IndexMetricSchema),
  name: IndexNameSchema,
  pod_type: t.Optional(PodTypeSchema),
  pods: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      description: 'The number of pods for the index to use,including replicas.',
      default: 1,
    }),
  ),
  replicas: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      description:
        'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput.',
      default: 1,
    }),
  ),
  source_collection: t.Optional(CollectionNameSchema),
})

export const IndexesListSchema = t.Array(IndexNameSchema)

export const VectorMetadataSchema = t.Object({}, { example: { hello: 'alpha' } })

export const SparseVectorDataSchema = t.Object(
  {
    indices: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [1],
      description: 'The indices of the sparse data.',
    }),
    values: t.Array(t.Number({ format: 'float' }), {
      example: [2],
      description:
        'The corresponding values of the sparse data, which must be the same length as the indices.',
    }),
  },
  {
    description:
      'Vector sparse data. Represented as a list of indices and a list of corresponded values, which must be the same length.',
  },
)

export const QueryMatchSchema = t.Object({
  id: VectorIdSchema,
  metadata: t.Optional(VectorMetadataSchema),
  score: t.Optional(t.Number({ format: 'float' })),
  sparseValues: t.Optional(SparseVectorDataSchema),
  values: t.Optional(VectorDataSchema),
})

export const QueryRequestSchema = t.Object({
  filter: t.Optional(VectorFilterSchema),
  id: t.Optional(VectorIdSchema),
  includeMetadata: t.Optional(t.Boolean({ default: false })),
  includeValues: t.Optional(t.Boolean({ default: false })),
  namespace: t.Optional(NamespaceNameSchema),
  sparseVector: t.Optional(SparseVectorDataSchema),
  topK: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 10000,
    description: 'The number of results to return for each query.',
    default: 100,
  }),
  vector: t.Optional(VectorDataSchema),
})

export const QueryResponseSchema = t.Object({
  matches: t.Optional(t.Array(QueryMatchSchema)),
  namespace: t.Optional(NamespaceNameSchema),
})

export const UpdateRequestSchema = t.Object({
  id: t.String({ description: "The vector's unique ID" }),
  namespace: t.Optional(NamespaceNameSchema),
  setMetadata: t.Optional(VectorMetadataSchema),
  sparseValues: t.Optional(SparseVectorDataSchema),
  values: t.Optional(VectorDataSchema),
})

export const UpdateResponseSchema = t.Object({})

export const UpsertVectorSchema = t.Object({
  id: t.Optional(VectorIdSchema),
  metadata: t.Optional(VectorMetadataSchema),
  sparseValues: t.Optional(SparseVectorDataSchema),
  values: t.Optional(VectorDataSchema),
})

export const UpsertRequestSchema = t.Object({
  namespace: t.Optional(NamespaceNameSchema),
  vectors: t.Array(UpsertVectorSchema),
})

export const UpsertResponseSchema = t.Object({
  upsertedCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})
