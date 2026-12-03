import { Type, type Static } from 'typebox'

export const PaginationResponseSchema = Type.Object(
  {
    next: Type.String({
      description: 'The token to use to retrieve the next page of results.',
      examples: ['dXNlcl9pZD11c2VyXzE='],
    }),
  },
  {
    ref: 'PaginationResponse',
    description: 'The pagination object that is returned with paginated responses.',
    examples: [{ next: 'dXNlcl9pZD11c2VyXzE=' }],
  },
)

export type PaginationResponse = Static<typeof PaginationResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    status: Type.Integer({ description: 'The HTTP status code of the error.', examples: [500] }),
    error: Type.Object(
      {
        code: Type.Union([
          Type.Literal('OK'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('QUOTA_EXCEEDED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ALREADY_EXISTS'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('UNAUTHENTICATED'),
          Type.Literal('RESOURCE_EXHAUSTED'),
          Type.Literal('FAILED_PRECONDITION'),
          Type.Literal('ABORTED'),
          Type.Literal('OUT_OF_RANGE'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('INTERNAL'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('DATA_LOSS'),
          Type.Literal('FORBIDDEN'),
          Type.Literal('UNPROCESSABLE_ENTITY'),
          Type.Literal('PAYMENT_REQUIRED'),
        ]),
        message: Type.String({
          examples: [
            'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
          ],
        }),
        details: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Additional information about the error. This field is not guaranteed to be present.',
            },
          ),
        ),
      },
      {
        description: 'Detailed information about the error that occurred.',
        examples: [
          {
            code: 'INVALID_ARGUMENT',
            message:
              'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
          },
        ],
      },
    ),
  },
  {
    ref: 'ErrorResponse',
    description: 'The response shape used for all error responses.',
    examples: [
      {
        error: {
          code: 'QUOTA_EXCEEDED',
          message:
            'The index exceeds the project quota of 5 pods by 2 pods. Upgrade your account or change the project settings to increase the quota.',
        },
        status: 429,
      },
    ],
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const IndexTagsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'IndexTags',
  description:
    "Custom user tags added to an index. Keys must be 80 characters or less. Values must be 120 characters or less. Keys must be alphanumeric, '_', or '-'.  Values must be alphanumeric, ';', '@', '_', '-', '.', '+', or ' '. To unset a key, set the value to be an empty string.",
  examples: [{ tag0: 'val0', tag1: 'val1' }],
})

export type IndexTags = Static<typeof IndexTagsSchema>

export const DeletionProtectionSchema = Type.Optional(
  Type.Union([Type.Literal('disabled'), Type.Literal('enabled')], {
    ref: 'DeletionProtection',
    description:
      'Whether [deletion protection](http://docs.pinecone.io/guides/manage-data/manage-indexes#configure-deletion-protection) is enabled/disabled for the index.\n',
    default: 'disabled',
  }),
)

export type DeletionProtection = Static<typeof DeletionProtectionSchema>

export const CreateIndexFromBackupRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 45,
      description:
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      examples: ['example-index'],
    }),
    tags: Type.Optional(IndexTagsSchema),
    deletion_protection: Type.Optional(DeletionProtectionSchema),
  },
  {
    ref: 'CreateIndexFromBackupRequest',
    description: 'The configuration needed to create a Pinecone index from a backup.',
  },
)

export type CreateIndexFromBackupRequest = Static<typeof CreateIndexFromBackupRequestSchema>

export const ModelIndexEmbedSchema = Type.Object(
  {
    model: Type.String({
      description: 'The name of the embedding model used to create the index.',
      examples: ['multilingual-e5-large'],
    }),
    metric: Type.Optional(
      Type.Union([Type.Literal('cosine'), Type.Literal('euclidean'), Type.Literal('dotproduct')], {
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
      }),
    ),
    dimension: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20000,
        description: 'The dimensions of the vectors to be inserted in the index.',
        examples: [1536],
      }),
    ),
    vector_type: Type.Optional(
      Type.String({
        description:
          "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
        default: 'dense',
      }),
    ),
    field_map: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Identifies the name of the text field from your document model that is embedded.',
          examples: [{ text: 'your-text-field' }],
        },
      ),
    ),
    read_parameters: Type.Optional(
      Type.Object({}, { description: 'The read parameters for the embedding model.' }),
    ),
    write_parameters: Type.Optional(
      Type.Object({}, { description: 'The write parameters for the embedding model.' }),
    ),
  },
  {
    ref: 'ModelIndexEmbed',
    description: 'The embedding model and document fields mapped to embedding inputs.',
    examples: [
      {
        field_map: { text: 'your-text-field' },
        metric: 'cosine',
        model: 'multilingual-e5-large',
        read_parameters: { input_type: 'query', truncate: 'NONE' },
        write_parameters: { input_type: 'passage' },
      },
    ],
  },
)

export type ModelIndexEmbed = Static<typeof ModelIndexEmbedSchema>

export const BackupModelSchema = Type.Object(
  {
    backup_id: Type.String({
      description: 'Unique identifier for the backup.',
      examples: ['670e8400-e29b-41d4-a716-446655440001'],
    }),
    source_index_name: Type.String({
      description: 'Name of the index from which the backup was taken.',
      examples: ['my-index'],
    }),
    source_index_id: Type.String({
      description: 'ID of the index.',
      examples: ['670e8400-e29b-41d4-a716-446655440000'],
    }),
    name: Type.Optional(
      Type.String({
        description: 'Optional user-defined name for the backup.',
        examples: ['backup-2025-02-04'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Optional description providing context for the backup.',
        examples: ['Backup before bulk update.'],
      }),
    ),
    status: Type.String({
      description: 'Current status of the backup (e.g., Initializing, Ready, Failed).',
      examples: ['Ready'],
    }),
    cloud: Type.String({
      description: 'Cloud provider where the backup is stored.',
      examples: ['aws'],
    }),
    region: Type.String({
      description: 'Cloud region where the backup is stored.',
      examples: ['us-east-1'],
    }),
    dimension: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20000,
        description: 'The dimensions of the vectors to be inserted in the index.',
        examples: [1536],
      }),
    ),
    metric: Type.Optional(
      Type.Union([Type.Literal('cosine'), Type.Literal('euclidean'), Type.Literal('dotproduct')], {
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
      }),
    ),
    record_count: Type.Optional(
      Type.Integer({ description: 'Total number of records in the backup.', examples: [120000] }),
    ),
    namespace_count: Type.Optional(
      Type.Integer({ description: 'Number of namespaces in the backup.', examples: [3] }),
    ),
    size_bytes: Type.Optional(
      Type.Integer({ description: 'Size of the backup in bytes.', examples: [10000000] }),
    ),
    tags: Type.Optional(IndexTagsSchema),
    created_at: Type.Optional(
      Type.String({ description: 'Timestamp when the backup was created.' }),
    ),
  },
  {
    ref: 'BackupModel',
    description: 'The BackupModel describes the configuration and status of a Pinecone backup.',
  },
)

export type BackupModel = Static<typeof BackupModelSchema>

export const BackupListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(BackupModelSchema)),
    pagination: Type.Optional(PaginationResponseSchema),
  },
  { ref: 'BackupList', description: 'The list of backups that exist in the project.' },
)

export type BackupList = Static<typeof BackupListSchema>

export const ServerlessSpecSchema = Type.Object(
  {
    cloud: Type.Union([Type.Literal('gcp'), Type.Literal('aws'), Type.Literal('azure')], {
      description: 'The public cloud where you would like your index hosted.',
      examples: ['aws'],
    }),
    region: Type.String({
      description: 'The region where you would like your index to be created.',
      examples: ['us-east-1'],
    }),
    source_collection: Type.Optional(
      Type.String({
        description: 'The name of the collection to be used as the source for the index.',
      }),
    ),
  },
  { ref: 'ServerlessSpec', description: 'Configuration needed to deploy a serverless index.' },
)

export type ServerlessSpec = Static<typeof ServerlessSpecSchema>

export const PodSpecSchema = Type.Object(
  {
    environment: Type.String({
      description: 'The environment where the index is hosted.',
      examples: ['us-east1-gcp'],
    }),
    replicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
        default: 1,
      }),
    ),
    shards: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of shards. Shards split your data across multiple pods so you can fit more data into an index.',
        default: 1,
      }),
    ),
    pod_type: Type.Optional(
      Type.String({
        description:
          'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
        default: 'p1.x1',
      }),
    ),
    pods: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          "The number of pods to be used in the index. This should be equal to `shards` x `replicas`.'",
        examples: [1],
        default: 1,
      }),
    ),
    metadata_config: Type.Optional(
      Type.Object(
        {
          indexed: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'By default, all metadata is indexed; to change this behavior, use this property to specify an array of metadata fields that should be indexed.',
            }),
          ),
        },
        {
          description:
            "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when `metadata_config` is present, only specified metadata fields are indexed. These configurations are only valid for use with pod-based indexes.",
          examples: [{ indexed: ['genre', 'title', 'imdb_rating'] }],
        },
      ),
    ),
    source_collection: Type.Optional(
      Type.String({
        description: 'The name of the collection to be used as the source for the index.',
        examples: ['movie-embeddings'],
      }),
    ),
  },
  {
    ref: 'PodSpec',
    description: 'Configuration needed to deploy a pod-based index.',
    examples: [
      {
        environment: 'us-east1-gcp',
        metadata_config: { indexed: ['genre', 'title', 'imdb_rating'] },
        pod_type: 'p1.x1',
        pods: 1,
        replicas: 1,
        shards: 1,
        source_collection: 'movie-embeddings',
      },
    ],
  },
)

export type PodSpec = Static<typeof PodSpecSchema>

export const ByocSpecSchema = Type.Object(
  {
    environment: Type.String({
      description: 'The environment where the index is hosted.',
      examples: ['aws-us-east-1-b921'],
    }),
  },
  {
    ref: 'ByocSpec',
    description: 'Configuration needed to deploy an index in a BYOC environment.',
    examples: [{ environment: 'aws-us-east-1-b921' }],
  },
)

export type ByocSpec = Static<typeof ByocSpecSchema>

export const IndexSpecSchema = Type.Union([Type.Any(), Type.Any(), Type.Any()], {
  ref: 'IndexSpec',
  description:
    'The spec object defines how the index should be deployed.\n\nFor serverless indexes, you set only the [cloud and region](http://docs.pinecone.io/guides/index-data/create-an-index#cloud-regions) where the index should be hosted. For pod-based indexes, you set the [environment](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-environments) where the index should be hosted, the [pod type and size](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-types) to use, and other index characteristics. For [BYOC indexes](http://docs.pinecone.io/guides/production/bring-your-own-cloud), you set the environment name provided to you during onboarding.\n',
})

export type IndexSpec = Static<typeof IndexSpecSchema>

export const CreateIndexRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 45,
      description:
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      examples: ['example-index'],
    }),
    dimension: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20000,
        description: 'The dimensions of the vectors to be inserted in the index.',
        examples: [1536],
      }),
    ),
    metric: Type.Optional(
      Type.Union([Type.Literal('cosine'), Type.Literal('euclidean'), Type.Literal('dotproduct')], {
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
      }),
    ),
    deletion_protection: Type.Optional(DeletionProtectionSchema),
    tags: Type.Optional(IndexTagsSchema),
    spec: IndexSpecSchema,
    vector_type: Type.Optional(
      Type.String({
        description:
          "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
        default: 'dense',
      }),
    ),
  },
  {
    ref: 'CreateIndexRequest',
    description: 'The configuration needed to create a Pinecone index.',
  },
)

export type CreateIndexRequest = Static<typeof CreateIndexRequestSchema>

export const IndexModelSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 45,
      description:
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      examples: ['example-index'],
    }),
    dimension: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20000,
        description: 'The dimensions of the vectors to be inserted in the index.',
        examples: [1536],
      }),
    ),
    metric: Type.Union(
      [Type.Literal('cosine'), Type.Literal('euclidean'), Type.Literal('dotproduct')],
      {
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
      },
    ),
    host: Type.String({
      description: 'The URL address where the index is hosted.',
      examples: ['semantic-search-c01b5b5.svc.us-west1-gcp.pinecone.io'],
    }),
    private_host: Type.Optional(
      Type.String({
        description: 'The private endpoint URL of an index.',
        examples: ['semantic-search-c01b5b5.svc.private.us-west1-gcp.pinecone.io'],
      }),
    ),
    deletion_protection: Type.Optional(DeletionProtectionSchema),
    tags: Type.Optional(IndexTagsSchema),
    embed: Type.Optional(ModelIndexEmbedSchema),
    spec: Type.Object(
      {
        byoc: Type.Optional(ByocSpecSchema),
        pod: Type.Optional(PodSpecSchema),
        serverless: Type.Optional(ServerlessSpecSchema),
      },
      {
        examples: [
          {
            pod: {
              environment: 'us-east-1-aws',
              metadata_config: { indexed: ['genre', 'title', 'imdb_rating'] },
              pod_type: 'p1.x1',
              pods: 1,
              replicas: 1,
              shards: 1,
            },
          },
        ],
      },
    ),
    status: Type.Object(
      {
        ready: Type.Boolean(),
        state: Type.Union([
          Type.Literal('Initializing'),
          Type.Literal('InitializationFailed'),
          Type.Literal('ScalingUp'),
          Type.Literal('ScalingDown'),
          Type.Literal('ScalingUpPodSize'),
          Type.Literal('ScalingDownPodSize'),
          Type.Literal('Terminating'),
          Type.Literal('Ready'),
          Type.Literal('Disabled'),
        ]),
      },
      { examples: [{ ready: true, state: 'ScalingUpPodSize' }] },
    ),
    vector_type: Type.Optional(
      Type.String({
        description:
          "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
        default: 'dense',
      }),
    ),
  },
  {
    ref: 'IndexModel',
    description: 'The IndexModel describes the configuration and status of a Pinecone index.',
  },
)

export type IndexModel = Static<typeof IndexModelSchema>

export const IndexListSchema = Type.Object(
  { indexes: Type.Optional(Type.Array(IndexModelSchema)) },
  { ref: 'IndexList', description: 'The list of indexes that exist in the project.' },
)

export type IndexList = Static<typeof IndexListSchema>

export const RestoreJobModelSchema = Type.Object(
  {
    restore_job_id: Type.String({
      description: 'Unique identifier for the restore job',
      examples: ['670e8400-e29b-41d4-a716-446655440001'],
    }),
    backup_id: Type.String({
      description: 'Backup used for the restore',
      examples: ['670e8400-e29b-41d4-a716-446655440000'],
    }),
    target_index_name: Type.String({
      description: 'Name of the index into which data is being restored',
      examples: ['sample-index'],
    }),
    target_index_id: Type.String({
      description: 'ID of the index',
      examples: ['670e8400-e29b-41d4-a716-446655440002'],
    }),
    status: Type.String({ description: 'Status of the restore job', examples: ['Completed'] }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the restore job started',
      examples: ['2025-02-04T13:00:00Z'],
    }),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the restore job finished',
        examples: ['2025-02-04T14:00:00Z'],
      }),
    ),
    percent_complete: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description: 'The progress made by the restore job out of 100',
        examples: [42.2],
      }),
    ),
  },
  {
    ref: 'RestoreJobModel',
    description: 'The RestoreJobModel describes the status of a restore job.',
  },
)

export type RestoreJobModel = Static<typeof RestoreJobModelSchema>

export const RestoreJobListSchema = Type.Object(
  { data: Type.Array(RestoreJobModelSchema), pagination: Type.Optional(PaginationResponseSchema) },
  { ref: 'RestoreJobList', description: 'The list of restore jobs that exist in the project.' },
)

export type RestoreJobList = Static<typeof RestoreJobListSchema>

export const CreateCollectionRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 45,
      description:
        "The name of the collection to be created. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    }),
    source: Type.String({
      description: 'The name of the index to be used as the source for the collection.',
      examples: ['example-source-index'],
    }),
  },
  {
    ref: 'CreateCollectionRequest',
    description: 'The configuration needed to create a Pinecone collection.',
  },
)

export type CreateCollectionRequest = Static<typeof CreateCollectionRequestSchema>

export const CreateIndexForModelRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 45,
      description:
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      examples: ['example-index'],
    }),
    cloud: Type.Union([Type.Literal('gcp'), Type.Literal('aws'), Type.Literal('azure')], {
      description: 'The public cloud where you would like your index hosted.',
      examples: ['aws'],
    }),
    region: Type.String({
      description: 'The region where you would like your index to be created.',
      examples: ['us-east-1'],
    }),
    deletion_protection: Type.Optional(DeletionProtectionSchema),
    tags: Type.Optional(IndexTagsSchema),
    embed: Type.Object(
      {
        model: Type.String({
          description: 'The name of the embedding model to use for the index.',
          examples: ['multilingual-e5-large'],
        }),
        metric: Type.Optional(
          Type.Union(
            [Type.Literal('cosine'), Type.Literal('euclidean'), Type.Literal('dotproduct')],
            {
              description:
                "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
            },
          ),
        ),
        field_map: Type.Object(
          {},
          {
            description:
              'Identifies the name of the text field from your document model that will be embedded.',
            examples: [{ text: 'your-text-field' }],
          },
        ),
        dimension: Type.Optional(
          Type.Integer({
            description: 'The dimension of embedding vectors produced for the index.',
          }),
        ),
        read_parameters: Type.Optional(
          Type.Object({}, { description: 'The read parameters for the embedding model.' }),
        ),
        write_parameters: Type.Optional(
          Type.Object({}, { description: 'The write parameters for the embedding model.' }),
        ),
      },
      {
        description:
          'Specify the integrated inference embedding configuration for the index.\n\nOnce set the model cannot be changed, but you can later update the embedding configuration for an integrated inference index including field map, read parameters, or write parameters.\n\nRefer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.',
        examples: [
          {
            field_map: { text: 'your-text-field' },
            metric: 'cosine',
            model: 'multilingual-e5-large',
            read_parameters: { input_type: 'query', truncate: 'NONE' },
            write_parameters: { input_type: 'passage' },
          },
        ],
      },
    ),
  },
  {
    ref: 'CreateIndexForModelRequest',
    description: 'The desired configuration for the index and associated embedding model.',
  },
)

export type CreateIndexForModelRequest = Static<typeof CreateIndexForModelRequestSchema>

export const ConfigureIndexRequestSchema = Type.Object(
  {
    spec: Type.Optional(
      Type.Object({
        pod: Type.Object({
          replicas: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
              default: 1,
            }),
          ),
          pod_type: Type.Optional(
            Type.String({
              description:
                'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
              default: 'p1.x1',
            }),
          ),
        }),
      }),
    ),
    deletion_protection: Type.Optional(DeletionProtectionSchema),
    tags: Type.Optional(IndexTagsSchema),
    embed: Type.Optional(
      Type.Object(
        {
          model: Type.Optional(
            Type.String({
              description:
                'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
              examples: ['multilingual-e5-large'],
            }),
          ),
          field_map: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Identifies the name of the text field from your document model that will be embedded.',
                examples: [{ text: 'your-text-field' }],
              },
            ),
          ),
          read_parameters: Type.Optional(
            Type.Object({}, { description: 'The read parameters for the embedding model.' }),
          ),
          write_parameters: Type.Optional(
            Type.Object({}, { description: 'The write parameters for the embedding model.' }),
          ),
        },
        {
          description:
            'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
          examples: [
            {
              field_map: { text: 'your-text-field' },
              model: 'multilingual-e5-large',
              read_parameters: { input_type: 'query', truncate: 'NONE' },
              write_parameters: { input_type: 'passage' },
            },
          ],
        },
      ),
    ),
  },
  { ref: 'ConfigureIndexRequest', description: 'Configuration used to scale an index.' },
)

export type ConfigureIndexRequest = Static<typeof ConfigureIndexRequestSchema>

export const CreateIndexFromBackupResponseSchema = Type.Object(
  {
    restore_job_id: Type.String({
      description: 'The ID of the restore job that was created.',
      examples: ['670e8400-e29b-41d4-a716-446655440000'],
    }),
    index_id: Type.String({
      description: 'The ID of the index that was created from the backup.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  },
  {
    ref: 'CreateIndexFromBackupResponse',
    description: 'The response for creating an index from a backup.',
  },
)

export type CreateIndexFromBackupResponse = Static<typeof CreateIndexFromBackupResponseSchema>

export const CollectionModelSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the collection.',
      examples: ['example-collection'],
    }),
    size: Type.Optional(
      Type.Integer({ description: 'The size of the collection in bytes.', examples: [10000000] }),
    ),
    status: Type.Union(
      [Type.Literal('Initializing'), Type.Literal('Ready'), Type.Literal('Terminating')],
      { description: 'The status of the collection.', examples: ['Initializing'] },
    ),
    dimension: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20000,
        description: 'The dimension of the vectors stored in each record held in the collection.',
        examples: [1536],
      }),
    ),
    vector_count: Type.Optional(
      Type.Integer({
        description: 'The number of records stored in the collection.',
        examples: [120000],
      }),
    ),
    environment: Type.String({
      description: 'The environment where the collection is hosted.',
      examples: ['us-east1-gcp'],
    }),
  },
  {
    ref: 'CollectionModel',
    description:
      'The CollectionModel describes the configuration and status of a Pinecone collection.',
  },
)

export type CollectionModel = Static<typeof CollectionModelSchema>

export const CollectionListSchema = Type.Object(
  { collections: Type.Optional(Type.Array(CollectionModelSchema)) },
  { ref: 'CollectionList', description: 'The list of collections that exist in the project.' },
)

export type CollectionList = Static<typeof CollectionListSchema>

export const CreateBackupRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the backup.' })),
    description: Type.Optional(Type.String({ description: 'A description of the backup.' })),
  },
  {
    ref: 'CreateBackupRequest',
    description: 'The configuration needed to create a backup of an index.',
  },
)

export type CreateBackupRequest = Static<typeof CreateBackupRequestSchema>

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Api-Key',
  description:
    'An API Key is required to call Pinecone APIs. Get yours from the [console](https://app.pinecone.io/).',
}
