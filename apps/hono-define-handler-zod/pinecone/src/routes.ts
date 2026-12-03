import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PaginationResponseSchema = z
  .object({
    next: z
      .string()
      .meta({
        description: 'The token to use to retrieve the next page of results.',
        examples: ['dXNlcl9pZD11c2VyXzE='],
      }),
  })
  .meta({
    description: 'The pagination object that is returned with paginated responses.',
    examples: [{ next: 'dXNlcl9pZD11c2VyXzE=' }],
  })

export type PaginationResponse = z.infer<typeof PaginationResponseSchema>

export const ErrorResponseSchema = z
  .object({
    status: z.int().meta({ description: 'The HTTP status code of the error.', examples: [500] }),
    error: z
      .object({
        code: z.enum([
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
        ]),
        message: z
          .string()
          .meta({
            examples: [
              'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
            ],
          }),
        details: z
          .object({})
          .meta({
            description:
              'Additional information about the error. This field is not guaranteed to be present.',
          })
          .exactOptional(),
      })
      .meta({
        description: 'Detailed information about the error that occurred.',
        examples: [
          {
            code: 'INVALID_ARGUMENT',
            message:
              'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
          },
        ],
      }),
  })
  .meta({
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
  })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const IndexTagsSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      "Custom user tags added to an index. Keys must be 80 characters or less. Values must be 120 characters or less. Keys must be alphanumeric, '_', or '-'.  Values must be alphanumeric, ';', '@', '_', '-', '.', '+', or ' '. To unset a key, set the value to be an empty string.",
    examples: [{ tag0: 'val0', tag1: 'val1' }],
  })

export type IndexTags = z.infer<typeof IndexTagsSchema>

export const DeletionProtectionSchema = z
  .enum(['disabled', 'enabled'])
  .default('disabled')
  .meta({
    description:
      'Whether [deletion protection](http://docs.pinecone.io/guides/manage-data/manage-indexes#configure-deletion-protection) is enabled/disabled for the index.\n',
  })

export type DeletionProtection = z.infer<typeof DeletionProtectionSchema>

export const CreateIndexFromBackupRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(45)
      .meta({
        description:
          "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
        examples: ['example-index'],
      }),
    tags: IndexTagsSchema.exactOptional(),
    deletion_protection: DeletionProtectionSchema.exactOptional(),
  })
  .meta({ description: 'The configuration needed to create a Pinecone index from a backup.' })

export type CreateIndexFromBackupRequest = z.infer<typeof CreateIndexFromBackupRequestSchema>

export const ModelIndexEmbedSchema = z
  .object({
    model: z
      .string()
      .meta({
        description: 'The name of the embedding model used to create the index.',
        examples: ['multilingual-e5-large'],
      }),
    metric: z
      .enum(['cosine', 'euclidean', 'dotproduct'])
      .meta({
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
      })
      .exactOptional(),
    dimension: z
      .int32()
      .min(1)
      .max(20000)
      .meta({
        description: 'The dimensions of the vectors to be inserted in the index.',
        examples: [1536],
      })
      .exactOptional(),
    vector_type: z
      .string()
      .default('dense')
      .meta({
        description:
          "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
      })
      .exactOptional(),
    field_map: z
      .object({})
      .meta({
        description:
          'Identifies the name of the text field from your document model that is embedded.',
        examples: [{ text: 'your-text-field' }],
      })
      .exactOptional(),
    read_parameters: z
      .object({})
      .meta({ description: 'The read parameters for the embedding model.' })
      .exactOptional(),
    write_parameters: z
      .object({})
      .meta({ description: 'The write parameters for the embedding model.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ModelIndexEmbed = z.infer<typeof ModelIndexEmbedSchema>

export const BackupModelSchema = z
  .object({
    backup_id: z
      .string()
      .meta({
        description: 'Unique identifier for the backup.',
        examples: ['670e8400-e29b-41d4-a716-446655440001'],
      }),
    source_index_name: z
      .string()
      .meta({
        description: 'Name of the index from which the backup was taken.',
        examples: ['my-index'],
      }),
    source_index_id: z
      .string()
      .meta({
        description: 'ID of the index.',
        examples: ['670e8400-e29b-41d4-a716-446655440000'],
      }),
    name: z
      .string()
      .meta({
        description: 'Optional user-defined name for the backup.',
        examples: ['backup-2025-02-04'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description providing context for the backup.',
        examples: ['Backup before bulk update.'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Current status of the backup (e.g., Initializing, Ready, Failed).',
        examples: ['Ready'],
      }),
    cloud: z
      .string()
      .meta({ description: 'Cloud provider where the backup is stored.', examples: ['aws'] }),
    region: z
      .string()
      .meta({ description: 'Cloud region where the backup is stored.', examples: ['us-east-1'] }),
    dimension: z
      .int32()
      .min(1)
      .max(20000)
      .meta({
        description: 'The dimensions of the vectors to be inserted in the index.',
        examples: [1536],
      })
      .exactOptional(),
    metric: z
      .enum(['cosine', 'euclidean', 'dotproduct'])
      .meta({
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
      })
      .exactOptional(),
    record_count: z
      .int()
      .meta({ description: 'Total number of records in the backup.', examples: [120000] })
      .exactOptional(),
    namespace_count: z
      .int()
      .meta({ description: 'Number of namespaces in the backup.', examples: [3] })
      .exactOptional(),
    size_bytes: z
      .int()
      .meta({ description: 'Size of the backup in bytes.', examples: [10000000] })
      .exactOptional(),
    tags: IndexTagsSchema.exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'Timestamp when the backup was created.' })
      .exactOptional(),
  })
  .meta({
    description: 'The BackupModel describes the configuration and status of a Pinecone backup.',
  })

export type BackupModel = z.infer<typeof BackupModelSchema>

export const BackupListSchema = z
  .object({
    data: z.array(BackupModelSchema).exactOptional(),
    pagination: PaginationResponseSchema.exactOptional(),
  })
  .meta({ description: 'The list of backups that exist in the project.' })

export type BackupList = z.infer<typeof BackupListSchema>

export const ServerlessSpecSchema = z
  .object({
    cloud: z
      .enum(['gcp', 'aws', 'azure'])
      .meta({
        description: 'The public cloud where you would like your index hosted.',
        examples: ['aws'],
      }),
    region: z
      .string()
      .meta({
        description: 'The region where you would like your index to be created.',
        examples: ['us-east-1'],
      }),
    source_collection: z
      .string()
      .meta({ description: 'The name of the collection to be used as the source for the index.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration needed to deploy a serverless index.' })

export type ServerlessSpec = z.infer<typeof ServerlessSpecSchema>

export const PodSpecSchema = z
  .object({
    environment: z
      .string()
      .meta({
        description: 'The environment where the index is hosted.',
        examples: ['us-east1-gcp'],
      }),
    replicas: z
      .int32()
      .min(1)
      .default(1)
      .meta({
        description:
          'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
      })
      .exactOptional(),
    shards: z
      .int32()
      .min(1)
      .default(1)
      .meta({
        description:
          'The number of shards. Shards split your data across multiple pods so you can fit more data into an index.',
      })
      .exactOptional(),
    pod_type: z
      .string()
      .default('p1.x1')
      .meta({
        description:
          'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
      }),
    pods: z
      .int()
      .min(1)
      .default(1)
      .meta({
        description:
          "The number of pods to be used in the index. This should be equal to `shards` x `replicas`.'",
        examples: [1],
      })
      .exactOptional(),
    metadata_config: z
      .object({
        indexed: z
          .array(z.string())
          .meta({
            description:
              'By default, all metadata is indexed; to change this behavior, use this property to specify an array of metadata fields that should be indexed.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when `metadata_config` is present, only specified metadata fields are indexed. These configurations are only valid for use with pod-based indexes.",
        examples: [{ indexed: ['genre', 'title', 'imdb_rating'] }],
      })
      .exactOptional(),
    source_collection: z
      .string()
      .meta({
        description: 'The name of the collection to be used as the source for the index.',
        examples: ['movie-embeddings'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PodSpec = z.infer<typeof PodSpecSchema>

export const ByocSpecSchema = z
  .object({
    environment: z
      .string()
      .meta({
        description: 'The environment where the index is hosted.',
        examples: ['aws-us-east-1-b921'],
      }),
  })
  .meta({
    description: 'Configuration needed to deploy an index in a BYOC environment.',
    examples: [{ environment: 'aws-us-east-1-b921' }],
  })

export type ByocSpec = z.infer<typeof ByocSpecSchema>

export const IndexSpecSchema = z
  .xor([z.any(), z.any(), z.any()])
  .meta({
    description:
      'The spec object defines how the index should be deployed.\n\nFor serverless indexes, you set only the [cloud and region](http://docs.pinecone.io/guides/index-data/create-an-index#cloud-regions) where the index should be hosted. For pod-based indexes, you set the [environment](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-environments) where the index should be hosted, the [pod type and size](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-types) to use, and other index characteristics. For [BYOC indexes](http://docs.pinecone.io/guides/production/bring-your-own-cloud), you set the environment name provided to you during onboarding.\n',
  })

export type IndexSpec = z.infer<typeof IndexSpecSchema>

export const CreateIndexRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(45)
      .meta({
        description:
          "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
        examples: ['example-index'],
      }),
    dimension: z
      .int32()
      .min(1)
      .max(20000)
      .meta({
        description: 'The dimensions of the vectors to be inserted in the index.',
        examples: [1536],
      })
      .exactOptional(),
    metric: z
      .enum(['cosine', 'euclidean', 'dotproduct'])
      .meta({
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
      })
      .exactOptional(),
    deletion_protection: DeletionProtectionSchema.exactOptional(),
    tags: IndexTagsSchema.exactOptional(),
    spec: IndexSpecSchema,
    vector_type: z
      .string()
      .default('dense')
      .meta({
        description:
          "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration needed to create a Pinecone index.' })

export type CreateIndexRequest = z.infer<typeof CreateIndexRequestSchema>

export const IndexModelSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(45)
      .meta({
        description:
          "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
        examples: ['example-index'],
      }),
    dimension: z
      .int32()
      .min(1)
      .max(20000)
      .meta({
        description: 'The dimensions of the vectors to be inserted in the index.',
        examples: [1536],
      })
      .exactOptional(),
    metric: z
      .enum(['cosine', 'euclidean', 'dotproduct'])
      .meta({
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
      }),
    host: z
      .string()
      .meta({
        description: 'The URL address where the index is hosted.',
        examples: ['semantic-search-c01b5b5.svc.us-west1-gcp.pinecone.io'],
      }),
    private_host: z
      .string()
      .meta({
        description: 'The private endpoint URL of an index.',
        examples: ['semantic-search-c01b5b5.svc.private.us-west1-gcp.pinecone.io'],
      })
      .exactOptional(),
    deletion_protection: DeletionProtectionSchema.exactOptional(),
    tags: IndexTagsSchema.exactOptional(),
    embed: ModelIndexEmbedSchema.exactOptional(),
    spec: z
      .object({
        byoc: ByocSpecSchema.exactOptional(),
        pod: PodSpecSchema.exactOptional(),
        serverless: ServerlessSpecSchema.exactOptional(),
      })
      .meta({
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
      }),
    status: z
      .object({
        ready: z.boolean(),
        state: z.enum([
          'Initializing',
          'InitializationFailed',
          'ScalingUp',
          'ScalingDown',
          'ScalingUpPodSize',
          'ScalingDownPodSize',
          'Terminating',
          'Ready',
          'Disabled',
        ]),
      })
      .meta({ examples: [{ ready: true, state: 'ScalingUpPodSize' }] }),
    vector_type: z
      .string()
      .default('dense')
      .meta({
        description:
          "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
      }),
  })
  .meta({
    description: 'The IndexModel describes the configuration and status of a Pinecone index.',
  })

export type IndexModel = z.infer<typeof IndexModelSchema>

export const IndexListSchema = z
  .object({ indexes: z.array(IndexModelSchema).exactOptional() })
  .meta({ description: 'The list of indexes that exist in the project.' })

export type IndexList = z.infer<typeof IndexListSchema>

export const RestoreJobModelSchema = z
  .object({
    restore_job_id: z
      .string()
      .meta({
        description: 'Unique identifier for the restore job',
        examples: ['670e8400-e29b-41d4-a716-446655440001'],
      }),
    backup_id: z
      .string()
      .meta({
        description: 'Backup used for the restore',
        examples: ['670e8400-e29b-41d4-a716-446655440000'],
      }),
    target_index_name: z
      .string()
      .meta({
        description: 'Name of the index into which data is being restored',
        examples: ['sample-index'],
      }),
    target_index_id: z
      .string()
      .meta({ description: 'ID of the index', examples: ['670e8400-e29b-41d4-a716-446655440002'] }),
    status: z.string().meta({ description: 'Status of the restore job', examples: ['Completed'] }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the restore job started',
        examples: ['2025-02-04T13:00:00Z'],
      }),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the restore job finished',
        examples: ['2025-02-04T14:00:00Z'],
      })
      .exactOptional(),
    percent_complete: z
      .float32()
      .min(0)
      .max(100)
      .meta({ description: 'The progress made by the restore job out of 100', examples: [42.2] })
      .exactOptional(),
  })
  .meta({ description: 'The RestoreJobModel describes the status of a restore job.' })

export type RestoreJobModel = z.infer<typeof RestoreJobModelSchema>

export const RestoreJobListSchema = z
  .object({
    data: z.array(RestoreJobModelSchema),
    pagination: PaginationResponseSchema.exactOptional(),
  })
  .meta({ description: 'The list of restore jobs that exist in the project.' })

export type RestoreJobList = z.infer<typeof RestoreJobListSchema>

export const CreateCollectionRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(45)
      .meta({
        description:
          "The name of the collection to be created. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      }),
    source: z
      .string()
      .meta({
        description: 'The name of the index to be used as the source for the collection.',
        examples: ['example-source-index'],
      }),
  })
  .meta({ description: 'The configuration needed to create a Pinecone collection.' })

export type CreateCollectionRequest = z.infer<typeof CreateCollectionRequestSchema>

export const CreateIndexForModelRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(45)
      .meta({
        description:
          "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
        examples: ['example-index'],
      }),
    cloud: z
      .enum(['gcp', 'aws', 'azure'])
      .meta({
        description: 'The public cloud where you would like your index hosted.',
        examples: ['aws'],
      }),
    region: z
      .string()
      .meta({
        description: 'The region where you would like your index to be created.',
        examples: ['us-east-1'],
      }),
    deletion_protection: DeletionProtectionSchema.exactOptional(),
    tags: IndexTagsSchema.exactOptional(),
    embed: z
      .object({
        model: z
          .string()
          .meta({
            description: 'The name of the embedding model to use for the index.',
            examples: ['multilingual-e5-large'],
          }),
        metric: z
          .enum(['cosine', 'euclidean', 'dotproduct'])
          .meta({
            description:
              "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
          })
          .exactOptional(),
        field_map: z
          .object({})
          .meta({
            description:
              'Identifies the name of the text field from your document model that will be embedded.',
            examples: [{ text: 'your-text-field' }],
          }),
        dimension: z
          .int()
          .meta({ description: 'The dimension of embedding vectors produced for the index.' })
          .exactOptional(),
        read_parameters: z
          .object({})
          .meta({ description: 'The read parameters for the embedding model.' })
          .exactOptional(),
        write_parameters: z
          .object({})
          .meta({ description: 'The write parameters for the embedding model.' })
          .exactOptional(),
      })
      .meta({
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
      }),
  })
  .meta({ description: 'The desired configuration for the index and associated embedding model.' })

export type CreateIndexForModelRequest = z.infer<typeof CreateIndexForModelRequestSchema>

export const ConfigureIndexRequestSchema = z
  .object({
    spec: z
      .object({
        pod: z.object({
          replicas: z
            .int32()
            .min(1)
            .default(1)
            .meta({
              description:
                'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
            })
            .exactOptional(),
          pod_type: z
            .string()
            .default('p1.x1')
            .meta({
              description:
                'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
            })
            .exactOptional(),
        }),
      })
      .exactOptional(),
    deletion_protection: DeletionProtectionSchema.exactOptional(),
    tags: IndexTagsSchema.exactOptional(),
    embed: z
      .object({
        model: z
          .string()
          .meta({
            description:
              'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
            examples: ['multilingual-e5-large'],
          })
          .exactOptional(),
        field_map: z
          .object({})
          .meta({
            description:
              'Identifies the name of the text field from your document model that will be embedded.',
            examples: [{ text: 'your-text-field' }],
          })
          .exactOptional(),
        read_parameters: z
          .object({})
          .meta({ description: 'The read parameters for the embedding model.' })
          .exactOptional(),
        write_parameters: z
          .object({})
          .meta({ description: 'The write parameters for the embedding model.' })
          .exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration used to scale an index.' })

export type ConfigureIndexRequest = z.infer<typeof ConfigureIndexRequestSchema>

export const CreateIndexFromBackupResponseSchema = z
  .object({
    restore_job_id: z
      .string()
      .meta({
        description: 'The ID of the restore job that was created.',
        examples: ['670e8400-e29b-41d4-a716-446655440000'],
      }),
    index_id: z
      .string()
      .meta({
        description: 'The ID of the index that was created from the backup.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
  })
  .meta({ description: 'The response for creating an index from a backup.' })

export type CreateIndexFromBackupResponse = z.infer<typeof CreateIndexFromBackupResponseSchema>

export const CollectionModelSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the collection.', examples: ['example-collection'] }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the collection in bytes.', examples: [10000000] })
      .exactOptional(),
    status: z
      .enum(['Initializing', 'Ready', 'Terminating'])
      .meta({ description: 'The status of the collection.', examples: ['Initializing'] }),
    dimension: z
      .int32()
      .min(1)
      .max(20000)
      .meta({
        description: 'The dimension of the vectors stored in each record held in the collection.',
        examples: [1536],
      })
      .exactOptional(),
    vector_count: z
      .int32()
      .meta({ description: 'The number of records stored in the collection.', examples: [120000] })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description: 'The environment where the collection is hosted.',
        examples: ['us-east1-gcp'],
      }),
  })
  .meta({
    description:
      'The CollectionModel describes the configuration and status of a Pinecone collection.',
  })

export type CollectionModel = z.infer<typeof CollectionModelSchema>

export const CollectionListSchema = z
  .object({ collections: z.array(CollectionModelSchema).exactOptional() })
  .meta({ description: 'The list of collections that exist in the project.' })

export type CollectionList = z.infer<typeof CollectionListSchema>

export const CreateBackupRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the backup.' }).exactOptional(),
    description: z.string().meta({ description: 'A description of the backup.' }).exactOptional(),
  })
  .meta({ description: 'The configuration needed to create a backup of an index.' })

export type CreateBackupRequest = z.infer<typeof CreateBackupRequestSchema>

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Api-Key',
  description:
    'An API Key is required to call Pinecone APIs. Get yours from the [console](https://app.pinecone.io/).',
}

export const getIndexesHandler = defineHandler({ response: IndexListSchema })

export const postIndexesHandler = defineHandler({
  json: CreateIndexRequestSchema,
  response: IndexModelSchema,
})

export const getIndexesIndexNameHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  response: IndexModelSchema,
})

export const deleteIndexesIndexNameHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
})

export const patchIndexesIndexNameHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: ConfigureIndexRequestSchema,
  response: IndexModelSchema,
})

export const getIndexesIndexNameBackupsHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    paginationToken: z.string().exactOptional(),
  }),
  response: BackupListSchema,
})

export const postIndexesIndexNameBackupsHandler = defineHandler({
  param: z.object({ index_name: z.string() }),
  json: CreateBackupRequestSchema,
  response: BackupModelSchema,
})

export const postIndexesCreateForModelHandler = defineHandler({
  json: CreateIndexForModelRequestSchema,
  response: IndexModelSchema,
})

export const getCollectionsHandler = defineHandler({ response: CollectionListSchema })

export const postCollectionsHandler = defineHandler({
  json: CreateCollectionRequestSchema,
  response: CollectionModelSchema,
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
  response: CollectionModelSchema,
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: z.object({ collection_name: z.string() }),
})

export const getBackupsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    paginationToken: z.string().exactOptional(),
  }),
  response: BackupListSchema,
})

export const getBackupsBackupIdHandler = defineHandler({
  param: z.object({ backup_id: z.string() }),
  response: BackupModelSchema,
})

export const deleteBackupsBackupIdHandler = defineHandler({
  param: z.object({ backup_id: z.string() }),
})

export const postBackupsBackupIdCreateIndexHandler = defineHandler({
  param: z.object({ backup_id: z.string() }),
  json: CreateIndexFromBackupRequestSchema,
  response: CreateIndexFromBackupResponseSchema,
})

export const getRestoreJobsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    paginationToken: z.string().exactOptional(),
  }),
  response: RestoreJobListSchema,
})

export const getRestoreJobsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.string() }),
  response: RestoreJobModelSchema,
})
