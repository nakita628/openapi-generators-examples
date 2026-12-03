import { t } from 'elysia'

export const PaginationResponseSchema = t.Object(
  {
    next: t.String({
      example: 'dXNlcl9pZD11c2VyXzE=',
      description: 'The token to use to retrieve the next page of results.',
    }),
  },
  {
    example: { next: 'dXNlcl9pZD11c2VyXzE=' },
    description: 'The pagination object that is returned with paginated responses.',
  },
)

export const ErrorResponseSchema = t.Object(
  {
    status: t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The HTTP status code of the error.',
    }),
    error: t.Object(
      {
        code: t.UnionEnum(
          [
            'OK',
            'UNKNOWN',
            'INVALID_ARGUMENT',
            'DEADLINE_EXCEEDED',
            'QUOTA_EXCEEDED',
            'NOT_FOUND',
            'ALREADY_EXISTS',
            'PERMISSION_DENIED',
            'UNAUTHENTICATED',
            'RESOURCE_EXHAUSTED',
            'FAILED_PRECONDITION',
            'ABORTED',
            'OUT_OF_RANGE',
            'UNIMPLEMENTED',
            'INTERNAL',
            'UNAVAILABLE',
            'DATA_LOSS',
            'FORBIDDEN',
            'UNPROCESSABLE_ENTITY',
            'PAYMENT_REQUIRED',
          ],
          { default: undefined },
        ),
        message: t.String({
          example:
            'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
        }),
        details: t.Optional(
          t.Object(
            {},
            {
              description:
                'Additional information about the error. This field is not guaranteed to be present.',
            },
          ),
        ),
      },
      {
        example: {
          code: 'INVALID_ARGUMENT',
          message:
            'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
        },
        description: 'Detailed information about the error that occurred.',
      },
    ),
  },
  {
    example: {
      error: {
        code: 'QUOTA_EXCEEDED',
        message:
          'The index exceeds the project quota of 5 pods by 2 pods. Upgrade your account or change the project settings to increase the quota.',
      },
      status: 429,
    },
    description: 'The response shape used for all error responses.',
  },
)

export const IndexTagsSchema = t.Record(t.String(), t.String(), {
  example: { tag0: 'val0', tag1: 'val1' },
  description:
    "Custom user tags added to an index. Keys must be 80 characters or less. Values must be 120 characters or less. Keys must be alphanumeric, '_', or '-'.  Values must be alphanumeric, ';', '@', '_', '-', '.', '+', or ' '. To unset a key, set the value to be an empty string.",
})

export const DeletionProtectionSchema = t.UnionEnum(['disabled', 'enabled'], {
  description:
    'Whether [deletion protection](http://docs.pinecone.io/guides/manage-data/manage-indexes#configure-deletion-protection) is enabled/disabled for the index.\n',
  default: 'disabled',
})

export const CreateIndexFromBackupRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 45,
      example: 'example-index',
      description:
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    }),
    tags: t.Optional(IndexTagsSchema),
    deletion_protection: t.Optional(DeletionProtectionSchema),
  },
  { description: 'The configuration needed to create a Pinecone index from a backup.' },
)

export const ModelIndexEmbedSchema = t.Object(
  {
    model: t.String({
      example: 'multilingual-e5-large',
      description: 'The name of the embedding model used to create the index.',
    }),
    metric: t.Optional(
      t.UnionEnum(['cosine', 'euclidean', 'dotproduct'], {
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
        default: undefined,
      }),
    ),
    dimension: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 20000,
        example: 1536,
        description: 'The dimensions of the vectors to be inserted in the index.',
      }),
    ),
    vector_type: t.Optional(
      t.String({
        description:
          "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
        default: 'dense',
      }),
    ),
    field_map: t.Optional(
      t.Object(
        {},
        {
          example: { text: 'your-text-field' },
          description:
            'Identifies the name of the text field from your document model that is embedded.',
        },
      ),
    ),
    read_parameters: t.Optional(
      t.Object({}, { description: 'The read parameters for the embedding model.' }),
    ),
    write_parameters: t.Optional(
      t.Object({}, { description: 'The write parameters for the embedding model.' }),
    ),
  },
  {
    example: {
      field_map: { text: 'your-text-field' },
      metric: 'cosine',
      model: 'multilingual-e5-large',
      read_parameters: { input_type: 'query', truncate: 'NONE' },
      write_parameters: { input_type: 'passage' },
    },
    description: 'The embedding model and document fields mapped to embedding inputs.',
  },
)

export const BackupModelSchema = t.Object(
  {
    backup_id: t.String({
      example: '670e8400-e29b-41d4-a716-446655440001',
      description: 'Unique identifier for the backup.',
    }),
    source_index_name: t.String({
      example: 'my-index',
      description: 'Name of the index from which the backup was taken.',
    }),
    source_index_id: t.String({
      example: '670e8400-e29b-41d4-a716-446655440000',
      description: 'ID of the index.',
    }),
    name: t.Optional(
      t.String({
        example: 'backup-2025-02-04',
        description: 'Optional user-defined name for the backup.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Backup before bulk update.',
        description: 'Optional description providing context for the backup.',
      }),
    ),
    status: t.String({
      example: 'Ready',
      description: 'Current status of the backup (e.g., Initializing, Ready, Failed).',
    }),
    cloud: t.String({ example: 'aws', description: 'Cloud provider where the backup is stored.' }),
    region: t.String({
      example: 'us-east-1',
      description: 'Cloud region where the backup is stored.',
    }),
    dimension: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 20000,
        example: 1536,
        description: 'The dimensions of the vectors to be inserted in the index.',
      }),
    ),
    metric: t.Optional(
      t.UnionEnum(['cosine', 'euclidean', 'dotproduct'], {
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
        default: undefined,
      }),
    ),
    record_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 120000,
        description: 'Total number of records in the backup.',
      }),
    ),
    namespace_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Number of namespaces in the backup.',
      }),
    ),
    size_bytes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10000000,
        description: 'Size of the backup in bytes.',
      }),
    ),
    tags: t.Optional(IndexTagsSchema),
    created_at: t.Optional(t.String({ description: 'Timestamp when the backup was created.' })),
  },
  { description: 'The BackupModel describes the configuration and status of a Pinecone backup.' },
)

export const BackupListSchema = t.Object(
  {
    data: t.Optional(t.Array(BackupModelSchema)),
    pagination: t.Optional(PaginationResponseSchema),
  },
  { description: 'The list of backups that exist in the project.' },
)

export const ServerlessSpecSchema = t.Object(
  {
    cloud: t.UnionEnum(['gcp', 'aws', 'azure'], {
      example: 'aws',
      description: 'The public cloud where you would like your index hosted.',
      default: undefined,
    }),
    region: t.String({
      example: 'us-east-1',
      description: 'The region where you would like your index to be created.',
    }),
    source_collection: t.Optional(
      t.String({
        description: 'The name of the collection to be used as the source for the index.',
      }),
    ),
  },
  { description: 'Configuration needed to deploy a serverless index.' },
)

export const PodSpecSchema = t.Object(
  {
    environment: t.String({
      example: 'us-east1-gcp',
      description: 'The environment where the index is hosted.',
    }),
    replicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
        default: 1,
      }),
    ),
    shards: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        description:
          'The number of shards. Shards split your data across multiple pods so you can fit more data into an index.',
        default: 1,
      }),
    ),
    pod_type: t.String({
      description:
        'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
      default: 'p1.x1',
    }),
    pods: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          "The number of pods to be used in the index. This should be equal to `shards` x `replicas`.'",
        default: 1,
      }),
    ),
    metadata_config: t.Optional(
      t.Object(
        {
          indexed: t.Optional(
            t.Array(t.String(), {
              description:
                'By default, all metadata is indexed; to change this behavior, use this property to specify an array of metadata fields that should be indexed.',
            }),
          ),
        },
        {
          example: { indexed: ['genre', 'title', 'imdb_rating'] },
          description:
            "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when `metadata_config` is present, only specified metadata fields are indexed. These configurations are only valid for use with pod-based indexes.",
        },
      ),
    ),
    source_collection: t.Optional(
      t.String({
        example: 'movie-embeddings',
        description: 'The name of the collection to be used as the source for the index.',
      }),
    ),
  },
  {
    example: {
      environment: 'us-east1-gcp',
      metadata_config: { indexed: ['genre', 'title', 'imdb_rating'] },
      pod_type: 'p1.x1',
      pods: 1,
      replicas: 1,
      shards: 1,
      source_collection: 'movie-embeddings',
    },
    description: 'Configuration needed to deploy a pod-based index.',
  },
)

export const ByocSpecSchema = t.Object(
  {
    environment: t.String({
      example: 'aws-us-east-1-b921',
      description: 'The environment where the index is hosted.',
    }),
  },
  {
    example: { environment: 'aws-us-east-1-b921' },
    description: 'Configuration needed to deploy an index in a BYOC environment.',
  },
)

export const IndexSpecSchema = t.Union([t.Unknown(), t.Unknown(), t.Unknown()], {
  description:
    'The spec object defines how the index should be deployed.\n\nFor serverless indexes, you set only the [cloud and region](http://docs.pinecone.io/guides/index-data/create-an-index#cloud-regions) where the index should be hosted. For pod-based indexes, you set the [environment](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-environments) where the index should be hosted, the [pod type and size](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-types) to use, and other index characteristics. For [BYOC indexes](http://docs.pinecone.io/guides/production/bring-your-own-cloud), you set the environment name provided to you during onboarding.\n',
})

export const CreateIndexRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 45,
      example: 'example-index',
      description:
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    }),
    dimension: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 20000,
        example: 1536,
        description: 'The dimensions of the vectors to be inserted in the index.',
      }),
    ),
    metric: t.Optional(
      t.UnionEnum(['cosine', 'euclidean', 'dotproduct'], {
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
        default: undefined,
      }),
    ),
    deletion_protection: t.Optional(DeletionProtectionSchema),
    tags: t.Optional(IndexTagsSchema),
    spec: IndexSpecSchema,
    vector_type: t.Optional(
      t.String({
        description:
          "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
        default: 'dense',
      }),
    ),
  },
  { description: 'The configuration needed to create a Pinecone index.' },
)

export const IndexModelSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 45,
      example: 'example-index',
      description:
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    }),
    dimension: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 20000,
        example: 1536,
        description: 'The dimensions of the vectors to be inserted in the index.',
      }),
    ),
    metric: t.UnionEnum(['cosine', 'euclidean', 'dotproduct'], {
      description:
        "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
      default: undefined,
    }),
    host: t.String({
      example: 'semantic-search-c01b5b5.svc.us-west1-gcp.pinecone.io',
      description: 'The URL address where the index is hosted.',
    }),
    private_host: t.Optional(
      t.String({
        example: 'semantic-search-c01b5b5.svc.private.us-west1-gcp.pinecone.io',
        description: 'The private endpoint URL of an index.',
      }),
    ),
    deletion_protection: t.Optional(DeletionProtectionSchema),
    tags: t.Optional(IndexTagsSchema),
    embed: t.Optional(ModelIndexEmbedSchema),
    spec: t.Object(
      {
        byoc: t.Optional(ByocSpecSchema),
        pod: t.Optional(PodSpecSchema),
        serverless: t.Optional(ServerlessSpecSchema),
      },
      {
        example: {
          pod: {
            environment: 'us-east-1-aws',
            metadata_config: { indexed: ['genre', 'title', 'imdb_rating'] },
            pod_type: 'p1.x1',
            pods: 1,
            replicas: 1,
            shards: 1,
          },
        },
      },
    ),
    status: t.Object(
      {
        ready: t.Boolean(),
        state: t.UnionEnum(
          [
            'Initializing',
            'InitializationFailed',
            'ScalingUp',
            'ScalingDown',
            'ScalingUpPodSize',
            'ScalingDownPodSize',
            'Terminating',
            'Ready',
            'Disabled',
          ],
          { default: undefined },
        ),
      },
      { example: { ready: true, state: 'ScalingUpPodSize' } },
    ),
    vector_type: t.String({
      description:
        "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
      default: 'dense',
    }),
  },
  { description: 'The IndexModel describes the configuration and status of a Pinecone index.' },
)

export const IndexListSchema = t.Object(
  { indexes: t.Optional(t.Array(IndexModelSchema)) },
  { description: 'The list of indexes that exist in the project.' },
)

export const RestoreJobModelSchema = t.Object(
  {
    restore_job_id: t.String({
      example: '670e8400-e29b-41d4-a716-446655440001',
      description: 'Unique identifier for the restore job',
    }),
    backup_id: t.String({
      example: '670e8400-e29b-41d4-a716-446655440000',
      description: 'Backup used for the restore',
    }),
    target_index_name: t.String({
      example: 'sample-index',
      description: 'Name of the index into which data is being restored',
    }),
    target_index_id: t.String({
      example: '670e8400-e29b-41d4-a716-446655440002',
      description: 'ID of the index',
    }),
    status: t.String({ example: 'Completed', description: 'Status of the restore job' }),
    created_at: t.Date({
      example: '2025-02-04T13:00:00Z',
      description: 'Timestamp when the restore job started',
    }),
    completed_at: t.Optional(
      t.Date({
        example: '2025-02-04T14:00:00Z',
        description: 'Timestamp when the restore job finished',
      }),
    ),
    percent_complete: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 100,
        example: 42.2,
        description: 'The progress made by the restore job out of 100',
      }),
    ),
  },
  { description: 'The RestoreJobModel describes the status of a restore job.' },
)

export const RestoreJobListSchema = t.Object(
  { data: t.Array(RestoreJobModelSchema), pagination: t.Optional(PaginationResponseSchema) },
  { description: 'The list of restore jobs that exist in the project.' },
)

export const CreateCollectionRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 45,
      description:
        "The name of the collection to be created. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    }),
    source: t.String({
      example: 'example-source-index',
      description: 'The name of the index to be used as the source for the collection.',
    }),
  },
  { description: 'The configuration needed to create a Pinecone collection.' },
)

export const CreateIndexForModelRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 45,
      example: 'example-index',
      description:
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    }),
    cloud: t.UnionEnum(['gcp', 'aws', 'azure'], {
      example: 'aws',
      description: 'The public cloud where you would like your index hosted.',
      default: undefined,
    }),
    region: t.String({
      example: 'us-east-1',
      description: 'The region where you would like your index to be created.',
    }),
    deletion_protection: t.Optional(DeletionProtectionSchema),
    tags: t.Optional(IndexTagsSchema),
    embed: t.Object(
      {
        model: t.String({
          example: 'multilingual-e5-large',
          description: 'The name of the embedding model to use for the index.',
        }),
        metric: t.Optional(
          t.UnionEnum(['cosine', 'euclidean', 'dotproduct'], {
            description:
              "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
            default: undefined,
          }),
        ),
        field_map: t.Object(
          {},
          {
            example: { text: 'your-text-field' },
            description:
              'Identifies the name of the text field from your document model that will be embedded.',
          },
        ),
        dimension: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The dimension of embedding vectors produced for the index.',
          }),
        ),
        read_parameters: t.Optional(
          t.Object({}, { description: 'The read parameters for the embedding model.' }),
        ),
        write_parameters: t.Optional(
          t.Object({}, { description: 'The write parameters for the embedding model.' }),
        ),
      },
      {
        example: {
          field_map: { text: 'your-text-field' },
          metric: 'cosine',
          model: 'multilingual-e5-large',
          read_parameters: { input_type: 'query', truncate: 'NONE' },
          write_parameters: { input_type: 'passage' },
        },
        description:
          'Specify the integrated inference embedding configuration for the index.\n\nOnce set the model cannot be changed, but you can later update the embedding configuration for an integrated inference index including field map, read parameters, or write parameters.\n\nRefer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.',
      },
    ),
  },
  { description: 'The desired configuration for the index and associated embedding model.' },
)

export const ConfigureIndexRequestSchema = t.Object(
  {
    spec: t.Optional(
      t.Object({
        pod: t.Object({
          replicas: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: 1,
              maximum: 2147483647,
              description:
                'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
              default: 1,
            }),
          ),
          pod_type: t.Optional(
            t.String({
              description:
                'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
              default: 'p1.x1',
            }),
          ),
        }),
      }),
    ),
    deletion_protection: t.Optional(DeletionProtectionSchema),
    tags: t.Optional(IndexTagsSchema),
    embed: t.Optional(
      t.Object(
        {
          model: t.Optional(
            t.String({
              example: 'multilingual-e5-large',
              description:
                'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
            }),
          ),
          field_map: t.Optional(
            t.Object(
              {},
              {
                example: { text: 'your-text-field' },
                description:
                  'Identifies the name of the text field from your document model that will be embedded.',
              },
            ),
          ),
          read_parameters: t.Optional(
            t.Object({}, { description: 'The read parameters for the embedding model.' }),
          ),
          write_parameters: t.Optional(
            t.Object({}, { description: 'The write parameters for the embedding model.' }),
          ),
        },
        {
          example: {
            field_map: { text: 'your-text-field' },
            model: 'multilingual-e5-large',
            read_parameters: { input_type: 'query', truncate: 'NONE' },
            write_parameters: { input_type: 'passage' },
          },
          description:
            'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
        },
      ),
    ),
  },
  { description: 'Configuration used to scale an index.' },
)

export const CreateIndexFromBackupResponseSchema = t.Object(
  {
    restore_job_id: t.String({
      example: '670e8400-e29b-41d4-a716-446655440000',
      description: 'The ID of the restore job that was created.',
    }),
    index_id: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'The ID of the index that was created from the backup.',
    }),
  },
  { description: 'The response for creating an index from a backup.' },
)

export const CollectionModelSchema = t.Object(
  {
    name: t.String({ example: 'example-collection', description: 'The name of the collection.' }),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000000,
        description: 'The size of the collection in bytes.',
      }),
    ),
    status: t.UnionEnum(['Initializing', 'Ready', 'Terminating'], {
      example: 'Initializing',
      description: 'The status of the collection.',
      default: undefined,
    }),
    dimension: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 20000,
        example: 1536,
        description: 'The dimension of the vectors stored in each record held in the collection.',
      }),
    ),
    vector_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 120000,
        description: 'The number of records stored in the collection.',
      }),
    ),
    environment: t.String({
      example: 'us-east1-gcp',
      description: 'The environment where the collection is hosted.',
    }),
  },
  {
    description:
      'The CollectionModel describes the configuration and status of a Pinecone collection.',
  },
)

export const CollectionListSchema = t.Object(
  { collections: t.Optional(t.Array(CollectionModelSchema)) },
  { description: 'The list of collections that exist in the project.' },
)

export const CreateBackupRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the backup.' })),
    description: t.Optional(t.String({ description: 'A description of the backup.' })),
  },
  { description: 'The configuration needed to create a backup of an index.' },
)
