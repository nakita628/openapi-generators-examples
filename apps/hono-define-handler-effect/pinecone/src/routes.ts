import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PaginationResponseSchema = Schema.Struct({
  next: Schema.String.annotate({
    description: 'The token to use to retrieve the next page of results.',
    jsonSchemaExamples: ['dXNlcl9pZD11c2VyXzE='],
  }),
}).annotate({
  description: 'The pagination object that is returned with paginated responses.',
  jsonSchemaExamples: [{ next: 'dXNlcl9pZD11c2VyXzE=' }],
})

export type PaginationResponse = Schema.Schema.Type<typeof PaginationResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The HTTP status code of the error.',
    jsonSchemaExamples: [500],
  }),
  error: Schema.Struct({
    code: Schema.Literals([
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
    message: Schema.String.annotate({
      jsonSchemaExamples: [
        'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
      ],
    }),
    details: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Additional information about the error. This field is not guaranteed to be present.',
      }),
    ),
  }).annotate({
    description: 'Detailed information about the error that occurred.',
    jsonSchemaExamples: [
      {
        code: 'INVALID_ARGUMENT',
        message:
          'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
      },
    ],
  }),
}).annotate({
  description: 'The response shape used for all error responses.',
  jsonSchemaExamples: [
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

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const IndexTagsSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description:
    "Custom user tags added to an index. Keys must be 80 characters or less. Values must be 120 characters or less. Keys must be alphanumeric, '_', or '-'.  Values must be alphanumeric, ';', '@', '_', '-', '.', '+', or ' '. To unset a key, set the value to be an empty string.",
  jsonSchemaExamples: [{ tag0: 'val0', tag1: 'val1' }],
})

export type IndexTags = Schema.Schema.Type<typeof IndexTagsSchema>

export const DeletionProtectionSchema = Schema.Literals(['disabled', 'enabled'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('disabled')))
  .annotate({
    description:
      'Whether [deletion protection](http://docs.pinecone.io/guides/manage-data/manage-indexes#configure-deletion-protection) is enabled/disabled for the index.\n',
  })

export type DeletionProtection = Schema.Schema.Type<typeof DeletionProtectionSchema>

export const CreateIndexFromBackupRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 45, {
      expected: 'a string of at most 45 characters',
    }),
  ).annotate({
    description:
      "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    jsonSchemaExamples: ['example-index'],
  }),
  tags: Schema.optionalKey(IndexTagsSchema),
  deletion_protection: Schema.optionalKey(DeletionProtectionSchema),
}).annotate({ description: 'The configuration needed to create a Pinecone index from a backup.' })

export type CreateIndexFromBackupRequest = Schema.Schema.Type<
  typeof CreateIndexFromBackupRequestSchema
>

export const ModelIndexEmbedSchema = Schema.Struct({
  model: Schema.String.annotate({
    description: 'The name of the embedding model used to create the index.',
    jsonSchemaExamples: ['multilingual-e5-large'],
  }),
  metric: Schema.optionalKey(
    Schema.Literals(['cosine', 'euclidean', 'dotproduct']).annotate({
      description:
        "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
    }),
  ),
  dimension: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20000),
    ).annotate({
      description: 'The dimensions of the vectors to be inserted in the index.',
      jsonSchemaExamples: [1536],
    }),
  ),
  vector_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dense'))).annotate({
    description:
      "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
  }),
  field_map: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Identifies the name of the text field from your document model that is embedded.',
      jsonSchemaExamples: [{ text: 'your-text-field' }],
    }),
  ),
  read_parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The read parameters for the embedding model.' }),
  ),
  write_parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The write parameters for the embedding model.' }),
  ),
}).annotate({
  description: 'The embedding model and document fields mapped to embedding inputs.',
  jsonSchemaExamples: [
    {
      field_map: { text: 'your-text-field' },
      metric: 'cosine',
      model: 'multilingual-e5-large',
      read_parameters: { input_type: 'query', truncate: 'NONE' },
      write_parameters: { input_type: 'passage' },
    },
  ],
})

export type ModelIndexEmbed = Schema.Schema.Type<typeof ModelIndexEmbedSchema>

export const BackupModelSchema = Schema.Struct({
  backup_id: Schema.String.annotate({
    description: 'Unique identifier for the backup.',
    jsonSchemaExamples: ['670e8400-e29b-41d4-a716-446655440001'],
  }),
  source_index_name: Schema.String.annotate({
    description: 'Name of the index from which the backup was taken.',
    jsonSchemaExamples: ['my-index'],
  }),
  source_index_id: Schema.String.annotate({
    description: 'ID of the index.',
    jsonSchemaExamples: ['670e8400-e29b-41d4-a716-446655440000'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional user-defined name for the backup.',
      jsonSchemaExamples: ['backup-2025-02-04'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description providing context for the backup.',
      jsonSchemaExamples: ['Backup before bulk update.'],
    }),
  ),
  status: Schema.String.annotate({
    description: 'Current status of the backup (e.g., Initializing, Ready, Failed).',
    jsonSchemaExamples: ['Ready'],
  }),
  cloud: Schema.String.annotate({
    description: 'Cloud provider where the backup is stored.',
    jsonSchemaExamples: ['aws'],
  }),
  region: Schema.String.annotate({
    description: 'Cloud region where the backup is stored.',
    jsonSchemaExamples: ['us-east-1'],
  }),
  dimension: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20000),
    ).annotate({
      description: 'The dimensions of the vectors to be inserted in the index.',
      jsonSchemaExamples: [1536],
    }),
  ),
  metric: Schema.optionalKey(
    Schema.Literals(['cosine', 'euclidean', 'dotproduct']).annotate({
      description:
        "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
    }),
  ),
  record_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of records in the backup.',
      jsonSchemaExamples: [120000],
    }),
  ),
  namespace_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of namespaces in the backup.',
      jsonSchemaExamples: [3],
    }),
  ),
  size_bytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Size of the backup in bytes.',
      jsonSchemaExamples: [10000000],
    }),
  ),
  tags: Schema.optionalKey(IndexTagsSchema),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp when the backup was created.' }),
  ),
}).annotate({
  description: 'The BackupModel describes the configuration and status of a Pinecone backup.',
})

export type BackupModel = Schema.Schema.Type<typeof BackupModelSchema>

export const BackupListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BackupModelSchema)),
  pagination: Schema.optionalKey(PaginationResponseSchema),
}).annotate({ description: 'The list of backups that exist in the project.' })

export type BackupList = Schema.Schema.Type<typeof BackupListSchema>

export const ServerlessSpecSchema = Schema.Struct({
  cloud: Schema.Literals(['gcp', 'aws', 'azure']).annotate({
    description: 'The public cloud where you would like your index hosted.',
    jsonSchemaExamples: ['aws'],
  }),
  region: Schema.String.annotate({
    description: 'The region where you would like your index to be created.',
    jsonSchemaExamples: ['us-east-1'],
  }),
  source_collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the collection to be used as the source for the index.',
    }),
  ),
}).annotate({ description: 'Configuration needed to deploy a serverless index.' })

export type ServerlessSpec = Schema.Schema.Type<typeof ServerlessSpecSchema>

export const PodSpecSchema = Schema.Struct({
  environment: Schema.String.annotate({
    description: 'The environment where the index is hosted.',
    jsonSchemaExamples: ['us-east1-gcp'],
  }),
  replicas: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
    }),
  shards: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The number of shards. Shards split your data across multiple pods so you can fit more data into an index.',
    }),
  pod_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('p1.x1'))).annotate({
    description:
      'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
  }),
  pods: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        "The number of pods to be used in the index. This should be equal to `shards` x `replicas`.'",
      jsonSchemaExamples: [1],
    }),
  metadata_config: Schema.optionalKey(
    Schema.Struct({
      indexed: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'By default, all metadata is indexed; to change this behavior, use this property to specify an array of metadata fields that should be indexed.',
        }),
      ),
    }).annotate({
      description:
        "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when `metadata_config` is present, only specified metadata fields are indexed. These configurations are only valid for use with pod-based indexes.",
      jsonSchemaExamples: [{ indexed: ['genre', 'title', 'imdb_rating'] }],
    }),
  ),
  source_collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the collection to be used as the source for the index.',
      jsonSchemaExamples: ['movie-embeddings'],
    }),
  ),
}).annotate({
  description: 'Configuration needed to deploy a pod-based index.',
  jsonSchemaExamples: [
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

export type PodSpec = Schema.Schema.Type<typeof PodSpecSchema>

export const ByocSpecSchema = Schema.Struct({
  environment: Schema.String.annotate({
    description: 'The environment where the index is hosted.',
    jsonSchemaExamples: ['aws-us-east-1-b921'],
  }),
}).annotate({
  description: 'Configuration needed to deploy an index in a BYOC environment.',
  jsonSchemaExamples: [{ environment: 'aws-us-east-1-b921' }],
})

export type ByocSpec = Schema.Schema.Type<typeof ByocSpecSchema>

export const IndexSpecSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    'The spec object defines how the index should be deployed.\n\nFor serverless indexes, you set only the [cloud and region](http://docs.pinecone.io/guides/index-data/create-an-index#cloud-regions) where the index should be hosted. For pod-based indexes, you set the [environment](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-environments) where the index should be hosted, the [pod type and size](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-types) to use, and other index characteristics. For [BYOC indexes](http://docs.pinecone.io/guides/production/bring-your-own-cloud), you set the environment name provided to you during onboarding.\n',
})

export type IndexSpec = Schema.Schema.Type<typeof IndexSpecSchema>

export const CreateIndexRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 45, {
      expected: 'a string of at most 45 characters',
    }),
  ).annotate({
    description:
      "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    jsonSchemaExamples: ['example-index'],
  }),
  dimension: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20000),
    ).annotate({
      description: 'The dimensions of the vectors to be inserted in the index.',
      jsonSchemaExamples: [1536],
    }),
  ),
  metric: Schema.optionalKey(
    Schema.Literals(['cosine', 'euclidean', 'dotproduct']).annotate({
      description:
        "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
    }),
  ),
  deletion_protection: Schema.optionalKey(DeletionProtectionSchema),
  tags: Schema.optionalKey(IndexTagsSchema),
  spec: IndexSpecSchema,
  vector_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dense'))).annotate({
    description:
      "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
  }),
}).annotate({ description: 'The configuration needed to create a Pinecone index.' })

export type CreateIndexRequest = Schema.Schema.Type<typeof CreateIndexRequestSchema>

export const IndexModelSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 45, {
      expected: 'a string of at most 45 characters',
    }),
  ).annotate({
    description:
      "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    jsonSchemaExamples: ['example-index'],
  }),
  dimension: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20000),
    ).annotate({
      description: 'The dimensions of the vectors to be inserted in the index.',
      jsonSchemaExamples: [1536],
    }),
  ),
  metric: Schema.Literals(['cosine', 'euclidean', 'dotproduct']).annotate({
    description:
      "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
  }),
  host: Schema.String.annotate({
    description: 'The URL address where the index is hosted.',
    jsonSchemaExamples: ['semantic-search-c01b5b5.svc.us-west1-gcp.pinecone.io'],
  }),
  private_host: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private endpoint URL of an index.',
      jsonSchemaExamples: ['semantic-search-c01b5b5.svc.private.us-west1-gcp.pinecone.io'],
    }),
  ),
  deletion_protection: Schema.optionalKey(DeletionProtectionSchema),
  tags: Schema.optionalKey(IndexTagsSchema),
  embed: Schema.optionalKey(ModelIndexEmbedSchema),
  spec: Schema.Struct({
    byoc: Schema.optionalKey(ByocSpecSchema),
    pod: Schema.optionalKey(PodSpecSchema),
    serverless: Schema.optionalKey(ServerlessSpecSchema),
  }).annotate({
    jsonSchemaExamples: [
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
  status: Schema.Struct({
    ready: Schema.Boolean,
    state: Schema.Literals([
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
  }).annotate({ jsonSchemaExamples: [{ ready: true, state: 'ScalingUpPodSize' }] }),
  vector_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dense'))).annotate({
    description:
      "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
  }),
}).annotate({
  description: 'The IndexModel describes the configuration and status of a Pinecone index.',
})

export type IndexModel = Schema.Schema.Type<typeof IndexModelSchema>

export const IndexListSchema = Schema.Struct({
  indexes: Schema.optionalKey(Schema.Array(IndexModelSchema)),
}).annotate({ description: 'The list of indexes that exist in the project.' })

export type IndexList = Schema.Schema.Type<typeof IndexListSchema>

export const RestoreJobModelSchema = Schema.Struct({
  restore_job_id: Schema.String.annotate({
    description: 'Unique identifier for the restore job',
    jsonSchemaExamples: ['670e8400-e29b-41d4-a716-446655440001'],
  }),
  backup_id: Schema.String.annotate({
    description: 'Backup used for the restore',
    jsonSchemaExamples: ['670e8400-e29b-41d4-a716-446655440000'],
  }),
  target_index_name: Schema.String.annotate({
    description: 'Name of the index into which data is being restored',
    jsonSchemaExamples: ['sample-index'],
  }),
  target_index_id: Schema.String.annotate({
    description: 'ID of the index',
    jsonSchemaExamples: ['670e8400-e29b-41d4-a716-446655440002'],
  }),
  status: Schema.String.annotate({
    description: 'Status of the restore job',
    jsonSchemaExamples: ['Completed'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the restore job started',
    jsonSchemaExamples: ['2025-02-04T13:00:00Z'],
  }),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the restore job finished',
      jsonSchemaExamples: ['2025-02-04T14:00:00Z'],
    }),
  ),
  percent_complete: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description: 'The progress made by the restore job out of 100',
      jsonSchemaExamples: [42.2],
    }),
  ),
}).annotate({ description: 'The RestoreJobModel describes the status of a restore job.' })

export type RestoreJobModel = Schema.Schema.Type<typeof RestoreJobModelSchema>

export const RestoreJobListSchema = Schema.Struct({
  data: Schema.Array(RestoreJobModelSchema),
  pagination: Schema.optionalKey(PaginationResponseSchema),
}).annotate({ description: 'The list of restore jobs that exist in the project.' })

export type RestoreJobList = Schema.Schema.Type<typeof RestoreJobListSchema>

export const CreateCollectionRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 45, {
      expected: 'a string of at most 45 characters',
    }),
  ).annotate({
    description:
      "The name of the collection to be created. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
  }),
  source: Schema.String.annotate({
    description: 'The name of the index to be used as the source for the collection.',
    jsonSchemaExamples: ['example-source-index'],
  }),
}).annotate({ description: 'The configuration needed to create a Pinecone collection.' })

export type CreateCollectionRequest = Schema.Schema.Type<typeof CreateCollectionRequestSchema>

export const CreateIndexForModelRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 45, {
      expected: 'a string of at most 45 characters',
    }),
  ).annotate({
    description:
      "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    jsonSchemaExamples: ['example-index'],
  }),
  cloud: Schema.Literals(['gcp', 'aws', 'azure']).annotate({
    description: 'The public cloud where you would like your index hosted.',
    jsonSchemaExamples: ['aws'],
  }),
  region: Schema.String.annotate({
    description: 'The region where you would like your index to be created.',
    jsonSchemaExamples: ['us-east-1'],
  }),
  deletion_protection: Schema.optionalKey(DeletionProtectionSchema),
  tags: Schema.optionalKey(IndexTagsSchema),
  embed: Schema.Struct({
    model: Schema.String.annotate({
      description: 'The name of the embedding model to use for the index.',
      jsonSchemaExamples: ['multilingual-e5-large'],
    }),
    metric: Schema.optionalKey(
      Schema.Literals(['cosine', 'euclidean', 'dotproduct']).annotate({
        description:
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
      }),
    ),
    field_map: Schema.Struct({}).annotate({
      description:
        'Identifies the name of the text field from your document model that will be embedded.',
      jsonSchemaExamples: [{ text: 'your-text-field' }],
    }),
    dimension: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The dimension of embedding vectors produced for the index.',
      }),
    ),
    read_parameters: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'The read parameters for the embedding model.' }),
    ),
    write_parameters: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'The write parameters for the embedding model.' }),
    ),
  }).annotate({
    description:
      'Specify the integrated inference embedding configuration for the index.\n\nOnce set the model cannot be changed, but you can later update the embedding configuration for an integrated inference index including field map, read parameters, or write parameters.\n\nRefer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.',
    jsonSchemaExamples: [
      {
        field_map: { text: 'your-text-field' },
        metric: 'cosine',
        model: 'multilingual-e5-large',
        read_parameters: { input_type: 'query', truncate: 'NONE' },
        write_parameters: { input_type: 'passage' },
      },
    ],
  }),
}).annotate({
  description: 'The desired configuration for the index and associated embedding model.',
})

export type CreateIndexForModelRequest = Schema.Schema.Type<typeof CreateIndexForModelRequestSchema>

export const ConfigureIndexRequestSchema = Schema.Struct({
  spec: Schema.Struct({
    pod: Schema.Struct({
      replicas: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
        }),
      pod_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('p1.x1'))).annotate({
        description:
          'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
      }),
    }),
  }),
  deletion_protection: Schema.optionalKey(DeletionProtectionSchema),
  tags: Schema.optionalKey(IndexTagsSchema),
  embed: Schema.optionalKey(
    Schema.Struct({
      model: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
          jsonSchemaExamples: ['multilingual-e5-large'],
        }),
      ),
      field_map: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Identifies the name of the text field from your document model that will be embedded.',
          jsonSchemaExamples: [{ text: 'your-text-field' }],
        }),
      ),
      read_parameters: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The read parameters for the embedding model.' }),
      ),
      write_parameters: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'The write parameters for the embedding model.',
        }),
      ),
    }).annotate({
      description:
        'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
      jsonSchemaExamples: [
        {
          field_map: { text: 'your-text-field' },
          model: 'multilingual-e5-large',
          read_parameters: { input_type: 'query', truncate: 'NONE' },
          write_parameters: { input_type: 'passage' },
        },
      ],
    }),
  ),
}).annotate({ description: 'Configuration used to scale an index.' })

export type ConfigureIndexRequest = Schema.Schema.Type<typeof ConfigureIndexRequestSchema>

export const CreateIndexFromBackupResponseSchema = Schema.Struct({
  restore_job_id: Schema.String.annotate({
    description: 'The ID of the restore job that was created.',
    jsonSchemaExamples: ['670e8400-e29b-41d4-a716-446655440000'],
  }),
  index_id: Schema.String.annotate({
    description: 'The ID of the index that was created from the backup.',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
}).annotate({ description: 'The response for creating an index from a backup.' })

export type CreateIndexFromBackupResponse = Schema.Schema.Type<
  typeof CreateIndexFromBackupResponseSchema
>

export const CollectionModelSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the collection.',
    jsonSchemaExamples: ['example-collection'],
  }),
  size: Schema.optionalKey(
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
      .annotate({
        description: 'The size of the collection in bytes.',
        jsonSchemaExamples: [10000000],
      }),
  ),
  status: Schema.Literals(['Initializing', 'Ready', 'Terminating']).annotate({
    description: 'The status of the collection.',
    jsonSchemaExamples: ['Initializing'],
  }),
  dimension: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20000),
    ).annotate({
      description: 'The dimension of the vectors stored in each record held in the collection.',
      jsonSchemaExamples: [1536],
    }),
  ),
  vector_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of records stored in the collection.',
      jsonSchemaExamples: [120000],
    }),
  ),
  environment: Schema.String.annotate({
    description: 'The environment where the collection is hosted.',
    jsonSchemaExamples: ['us-east1-gcp'],
  }),
}).annotate({
  description:
    'The CollectionModel describes the configuration and status of a Pinecone collection.',
})

export type CollectionModel = Schema.Schema.Type<typeof CollectionModelSchema>

export const CollectionListSchema = Schema.Struct({
  collections: Schema.optionalKey(Schema.Array(CollectionModelSchema)),
}).annotate({ description: 'The list of collections that exist in the project.' })

export type CollectionList = Schema.Schema.Type<typeof CollectionListSchema>

export const CreateBackupRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the backup.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the backup.' }),
  ),
}).annotate({ description: 'The configuration needed to create a backup of an index.' })

export type CreateBackupRequest = Schema.Schema.Type<typeof CreateBackupRequestSchema>

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Api-Key',
  description:
    'An API Key is required to call Pinecone APIs. Get yours from the [console](https://app.pinecone.io/).',
}

export const getIndexesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IndexListSchema),
})

export const postIndexesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateIndexRequestSchema),
  response: Schema.toStandardSchemaV1(IndexModelSchema),
})

export const getIndexesIndexNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })),
  response: Schema.toStandardSchemaV1(IndexModelSchema),
})

export const deleteIndexesIndexNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })),
})

export const patchIndexesIndexNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })),
  json: Schema.toStandardSchemaV1(ConfigureIndexRequestSchema),
  response: Schema.toStandardSchemaV1(IndexModelSchema),
})

export const getIndexesIndexNameBackupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      paginationToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackupListSchema),
})

export const postIndexesIndexNameBackupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateBackupRequestSchema),
  response: Schema.toStandardSchemaV1(BackupModelSchema),
})

export const postIndexesCreateForModelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateIndexForModelRequestSchema),
  response: Schema.toStandardSchemaV1(IndexModelSchema),
})

export const getCollectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionListSchema),
})

export const postCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCollectionRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionModelSchema),
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
  response: Schema.toStandardSchemaV1(CollectionModelSchema),
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })),
})

export const getBackupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      paginationToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackupListSchema),
})

export const getBackupsBackupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ backup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(BackupModelSchema),
})

export const deleteBackupsBackupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ backup_id: Schema.String })),
})

export const postBackupsBackupIdCreateIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ backup_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateIndexFromBackupRequestSchema),
  response: Schema.toStandardSchemaV1(CreateIndexFromBackupResponseSchema),
})

export const getRestoreJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      paginationToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RestoreJobListSchema),
})

export const getRestoreJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String })),
  response: Schema.toStandardSchemaV1(RestoreJobModelSchema),
})
