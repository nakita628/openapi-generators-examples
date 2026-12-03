import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PaginationResponseSchema = v.pipe(
  v.object({
    next: v.pipe(
      v.string(),
      v.description('The token to use to retrieve the next page of results.'),
      v.metadata({ examples: ['dXNlcl9pZD11c2VyXzE='] }),
    ),
  }),
  v.description('The pagination object that is returned with paginated responses.'),
  v.metadata({ examples: [{ next: 'dXNlcl9pZD11c2VyXzE=' }] }),
)

export type PaginationResponse = v.InferOutput<typeof PaginationResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The HTTP status code of the error.'),
      v.metadata({ examples: [500] }),
    ),
    error: v.pipe(
      v.object({
        code: v.picklist([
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
        message: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
            ],
          }),
        ),
        details: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Additional information about the error. This field is not guaranteed to be present.',
            ),
          ),
        ),
      }),
      v.description('Detailed information about the error that occurred.'),
      v.metadata({
        examples: [
          {
            code: 'INVALID_ARGUMENT',
            message:
              'Index name must contain only lowercase alphanumeric characters or hyphens, and must not begin or end with a hyphen.',
          },
        ],
      }),
    ),
  }),
  v.description('The response shape used for all error responses.'),
  v.metadata({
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
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const IndexTagsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    "Custom user tags added to an index. Keys must be 80 characters or less. Values must be 120 characters or less. Keys must be alphanumeric, '_', or '-'.  Values must be alphanumeric, ';', '@', '_', '-', '.', '+', or ' '. To unset a key, set the value to be an empty string.",
  ),
  v.metadata({ examples: [{ tag0: 'val0', tag1: 'val1' }] }),
)

export type IndexTags = v.InferOutput<typeof IndexTagsSchema>

export const DeletionProtectionSchema = v.pipe(
  v.optional(v.picklist(['disabled', 'enabled']), 'disabled'),
  v.description(
    'Whether [deletion protection](http://docs.pinecone.io/guides/manage-data/manage-indexes#configure-deletion-protection) is enabled/disabled for the index.\n',
  ),
)

export type DeletionProtection = v.InferOutput<typeof DeletionProtectionSchema>

export const CreateIndexFromBackupRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
      v.description(
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      ),
      v.metadata({ examples: ['example-index'] }),
    ),
    tags: v.optional(IndexTagsSchema),
    deletion_protection: v.optional(DeletionProtectionSchema),
  }),
  v.description('The configuration needed to create a Pinecone index from a backup.'),
)

export type CreateIndexFromBackupRequest = v.InferOutput<typeof CreateIndexFromBackupRequestSchema>

export const ModelIndexEmbedSchema = v.pipe(
  v.object({
    model: v.pipe(
      v.string(),
      v.description('The name of the embedding model used to create the index.'),
      v.metadata({ examples: ['multilingual-e5-large'] }),
    ),
    metric: v.optional(
      v.pipe(
        v.picklist(['cosine', 'euclidean', 'dotproduct']),
        v.description(
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
        ),
      ),
    ),
    dimension: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(20000),
        ),
        v.description('The dimensions of the vectors to be inserted in the index.'),
        v.metadata({ examples: [1536] }),
      ),
    ),
    vector_type: v.pipe(
      v.optional(v.string(), 'dense'),
      v.description(
        "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
      ),
    ),
    field_map: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Identifies the name of the text field from your document model that is embedded.',
        ),
        v.metadata({ examples: [{ text: 'your-text-field' }] }),
      ),
    ),
    read_parameters: v.optional(
      v.pipe(v.object({}), v.description('The read parameters for the embedding model.')),
    ),
    write_parameters: v.optional(
      v.pipe(v.object({}), v.description('The write parameters for the embedding model.')),
    ),
  }),
  v.description('The embedding model and document fields mapped to embedding inputs.'),
  v.metadata({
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
)

export type ModelIndexEmbed = v.InferOutput<typeof ModelIndexEmbedSchema>

export const BackupModelSchema = v.pipe(
  v.object({
    backup_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the backup.'),
      v.metadata({ examples: ['670e8400-e29b-41d4-a716-446655440001'] }),
    ),
    source_index_name: v.pipe(
      v.string(),
      v.description('Name of the index from which the backup was taken.'),
      v.metadata({ examples: ['my-index'] }),
    ),
    source_index_id: v.pipe(
      v.string(),
      v.description('ID of the index.'),
      v.metadata({ examples: ['670e8400-e29b-41d4-a716-446655440000'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional user-defined name for the backup.'),
        v.metadata({ examples: ['backup-2025-02-04'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description providing context for the backup.'),
        v.metadata({ examples: ['Backup before bulk update.'] }),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('Current status of the backup (e.g., Initializing, Ready, Failed).'),
      v.metadata({ examples: ['Ready'] }),
    ),
    cloud: v.pipe(
      v.string(),
      v.description('Cloud provider where the backup is stored.'),
      v.metadata({ examples: ['aws'] }),
    ),
    region: v.pipe(
      v.string(),
      v.description('Cloud region where the backup is stored.'),
      v.metadata({ examples: ['us-east-1'] }),
    ),
    dimension: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(20000),
        ),
        v.description('The dimensions of the vectors to be inserted in the index.'),
        v.metadata({ examples: [1536] }),
      ),
    ),
    metric: v.optional(
      v.pipe(
        v.picklist(['cosine', 'euclidean', 'dotproduct']),
        v.description(
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
        ),
      ),
    ),
    record_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of records in the backup.'),
        v.metadata({ examples: [120000] }),
      ),
    ),
    namespace_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of namespaces in the backup.'),
        v.metadata({ examples: [3] }),
      ),
    ),
    size_bytes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Size of the backup in bytes.'),
        v.metadata({ examples: [10000000] }),
      ),
    ),
    tags: v.optional(IndexTagsSchema),
    created_at: v.optional(
      v.pipe(v.string(), v.description('Timestamp when the backup was created.')),
    ),
  }),
  v.description('The BackupModel describes the configuration and status of a Pinecone backup.'),
)

export type BackupModel = v.InferOutput<typeof BackupModelSchema>

export const BackupListSchema = v.pipe(
  v.partial(v.object({ data: v.array(BackupModelSchema), pagination: PaginationResponseSchema })),
  v.description('The list of backups that exist in the project.'),
)

export type BackupList = v.InferOutput<typeof BackupListSchema>

export const ServerlessSpecSchema = v.pipe(
  v.object({
    cloud: v.pipe(
      v.picklist(['gcp', 'aws', 'azure']),
      v.description('The public cloud where you would like your index hosted.'),
      v.metadata({ examples: ['aws'] }),
    ),
    region: v.pipe(
      v.string(),
      v.description('The region where you would like your index to be created.'),
      v.metadata({ examples: ['us-east-1'] }),
    ),
    source_collection: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the collection to be used as the source for the index.'),
      ),
    ),
  }),
  v.description('Configuration needed to deploy a serverless index.'),
)

export type ServerlessSpec = v.InferOutput<typeof ServerlessSpecSchema>

export const PodSpecSchema = v.pipe(
  v.object({
    environment: v.pipe(
      v.string(),
      v.description('The environment where the index is hosted.'),
      v.metadata({ examples: ['us-east1-gcp'] }),
    ),
    replicas: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        1,
      ),
      v.description(
        'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
      ),
    ),
    shards: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        1,
      ),
      v.description(
        'The number of shards. Shards split your data across multiple pods so you can fit more data into an index.',
      ),
    ),
    pod_type: v.pipe(
      v.optional(v.string(), 'p1.x1'),
      v.description(
        'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
      ),
    ),
    pods: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      v.description(
        "The number of pods to be used in the index. This should be equal to `shards` x `replicas`.'",
      ),
      v.metadata({ examples: [1] }),
    ),
    metadata_config: v.optional(
      v.pipe(
        v.partial(
          v.object({
            indexed: v.pipe(
              v.array(v.string()),
              v.description(
                'By default, all metadata is indexed; to change this behavior, use this property to specify an array of metadata fields that should be indexed.',
              ),
            ),
          }),
        ),
        v.description(
          "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when `metadata_config` is present, only specified metadata fields are indexed. These configurations are only valid for use with pod-based indexes.",
        ),
        v.metadata({ examples: [{ indexed: ['genre', 'title', 'imdb_rating'] }] }),
      ),
    ),
    source_collection: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the collection to be used as the source for the index.'),
        v.metadata({ examples: ['movie-embeddings'] }),
      ),
    ),
  }),
  v.description('Configuration needed to deploy a pod-based index.'),
  v.metadata({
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
  }),
)

export type PodSpec = v.InferOutput<typeof PodSpecSchema>

export const ByocSpecSchema = v.pipe(
  v.object({
    environment: v.pipe(
      v.string(),
      v.description('The environment where the index is hosted.'),
      v.metadata({ examples: ['aws-us-east-1-b921'] }),
    ),
  }),
  v.description('Configuration needed to deploy an index in a BYOC environment.'),
  v.metadata({ examples: [{ environment: 'aws-us-east-1-b921' }] }),
)

export type ByocSpec = v.InferOutput<typeof ByocSpecSchema>

export const IndexSpecSchema = v.pipe(
  v.union([v.any(), v.any(), v.any()]),
  v.description(
    'The spec object defines how the index should be deployed.\n\nFor serverless indexes, you set only the [cloud and region](http://docs.pinecone.io/guides/index-data/create-an-index#cloud-regions) where the index should be hosted. For pod-based indexes, you set the [environment](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-environments) where the index should be hosted, the [pod type and size](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-types) to use, and other index characteristics. For [BYOC indexes](http://docs.pinecone.io/guides/production/bring-your-own-cloud), you set the environment name provided to you during onboarding.\n',
  ),
)

export type IndexSpec = v.InferOutput<typeof IndexSpecSchema>

export const CreateIndexRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
      v.description(
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      ),
      v.metadata({ examples: ['example-index'] }),
    ),
    dimension: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(20000),
        ),
        v.description('The dimensions of the vectors to be inserted in the index.'),
        v.metadata({ examples: [1536] }),
      ),
    ),
    metric: v.optional(
      v.pipe(
        v.picklist(['cosine', 'euclidean', 'dotproduct']),
        v.description(
          "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
        ),
      ),
    ),
    deletion_protection: v.optional(DeletionProtectionSchema),
    tags: v.optional(IndexTagsSchema),
    spec: IndexSpecSchema,
    vector_type: v.pipe(
      v.optional(v.string(), 'dense'),
      v.description(
        "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
      ),
    ),
  }),
  v.description('The configuration needed to create a Pinecone index.'),
)

export type CreateIndexRequest = v.InferOutput<typeof CreateIndexRequestSchema>

export const IndexModelSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
      v.description(
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      ),
      v.metadata({ examples: ['example-index'] }),
    ),
    dimension: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(20000),
        ),
        v.description('The dimensions of the vectors to be inserted in the index.'),
        v.metadata({ examples: [1536] }),
      ),
    ),
    metric: v.pipe(
      v.picklist(['cosine', 'euclidean', 'dotproduct']),
      v.description(
        "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
      ),
    ),
    host: v.pipe(
      v.string(),
      v.description('The URL address where the index is hosted.'),
      v.metadata({ examples: ['semantic-search-c01b5b5.svc.us-west1-gcp.pinecone.io'] }),
    ),
    private_host: v.optional(
      v.pipe(
        v.string(),
        v.description('The private endpoint URL of an index.'),
        v.metadata({ examples: ['semantic-search-c01b5b5.svc.private.us-west1-gcp.pinecone.io'] }),
      ),
    ),
    deletion_protection: v.optional(DeletionProtectionSchema),
    tags: v.optional(IndexTagsSchema),
    embed: v.optional(ModelIndexEmbedSchema),
    spec: v.pipe(
      v.partial(
        v.object({ byoc: ByocSpecSchema, pod: PodSpecSchema, serverless: ServerlessSpecSchema }),
      ),
      v.metadata({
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
    ),
    status: v.pipe(
      v.object({
        ready: v.boolean(),
        state: v.picklist([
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
      }),
      v.metadata({ examples: [{ ready: true, state: 'ScalingUpPodSize' }] }),
    ),
    vector_type: v.pipe(
      v.optional(v.string(), 'dense'),
      v.description(
        "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
      ),
    ),
  }),
  v.description('The IndexModel describes the configuration and status of a Pinecone index.'),
)

export type IndexModel = v.InferOutput<typeof IndexModelSchema>

export const IndexListSchema = v.pipe(
  v.partial(v.object({ indexes: v.array(IndexModelSchema) })),
  v.description('The list of indexes that exist in the project.'),
)

export type IndexList = v.InferOutput<typeof IndexListSchema>

export const RestoreJobModelSchema = v.pipe(
  v.object({
    restore_job_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the restore job'),
      v.metadata({ examples: ['670e8400-e29b-41d4-a716-446655440001'] }),
    ),
    backup_id: v.pipe(
      v.string(),
      v.description('Backup used for the restore'),
      v.metadata({ examples: ['670e8400-e29b-41d4-a716-446655440000'] }),
    ),
    target_index_name: v.pipe(
      v.string(),
      v.description('Name of the index into which data is being restored'),
      v.metadata({ examples: ['sample-index'] }),
    ),
    target_index_id: v.pipe(
      v.string(),
      v.description('ID of the index'),
      v.metadata({ examples: ['670e8400-e29b-41d4-a716-446655440002'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the restore job'),
      v.metadata({ examples: ['Completed'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the restore job started'),
      v.metadata({ examples: ['2025-02-04T13:00:00Z'] }),
    ),
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the restore job finished'),
        v.metadata({ examples: ['2025-02-04T14:00:00Z'] }),
      ),
    ),
    percent_complete: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(100),
        ),
        v.description('The progress made by the restore job out of 100'),
        v.metadata({ examples: [42.2] }),
      ),
    ),
  }),
  v.description('The RestoreJobModel describes the status of a restore job.'),
)

export type RestoreJobModel = v.InferOutput<typeof RestoreJobModelSchema>

export const RestoreJobListSchema = v.pipe(
  v.object({
    data: v.array(RestoreJobModelSchema),
    pagination: v.optional(PaginationResponseSchema),
  }),
  v.description('The list of restore jobs that exist in the project.'),
)

export type RestoreJobList = v.InferOutput<typeof RestoreJobListSchema>

export const CreateCollectionRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
      v.description(
        "The name of the collection to be created. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      ),
    ),
    source: v.pipe(
      v.string(),
      v.description('The name of the index to be used as the source for the collection.'),
      v.metadata({ examples: ['example-source-index'] }),
    ),
  }),
  v.description('The configuration needed to create a Pinecone collection.'),
)

export type CreateCollectionRequest = v.InferOutput<typeof CreateCollectionRequestSchema>

export const CreateIndexForModelRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
      v.description(
        "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
      ),
      v.metadata({ examples: ['example-index'] }),
    ),
    cloud: v.pipe(
      v.picklist(['gcp', 'aws', 'azure']),
      v.description('The public cloud where you would like your index hosted.'),
      v.metadata({ examples: ['aws'] }),
    ),
    region: v.pipe(
      v.string(),
      v.description('The region where you would like your index to be created.'),
      v.metadata({ examples: ['us-east-1'] }),
    ),
    deletion_protection: v.optional(DeletionProtectionSchema),
    tags: v.optional(IndexTagsSchema),
    embed: v.pipe(
      v.object({
        model: v.pipe(
          v.string(),
          v.description('The name of the embedding model to use for the index.'),
          v.metadata({ examples: ['multilingual-e5-large'] }),
        ),
        metric: v.optional(
          v.pipe(
            v.picklist(['cosine', 'euclidean', 'dotproduct']),
            v.description(
              "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
            ),
          ),
        ),
        field_map: v.pipe(
          v.object({}),
          v.description(
            'Identifies the name of the text field from your document model that will be embedded.',
          ),
          v.metadata({ examples: [{ text: 'your-text-field' }] }),
        ),
        dimension: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The dimension of embedding vectors produced for the index.'),
          ),
        ),
        read_parameters: v.optional(
          v.pipe(v.object({}), v.description('The read parameters for the embedding model.')),
        ),
        write_parameters: v.optional(
          v.pipe(v.object({}), v.description('The write parameters for the embedding model.')),
        ),
      }),
      v.description(
        'Specify the integrated inference embedding configuration for the index.\n\nOnce set the model cannot be changed, but you can later update the embedding configuration for an integrated inference index including field map, read parameters, or write parameters.\n\nRefer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.',
      ),
      v.metadata({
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
    ),
  }),
  v.description('The desired configuration for the index and associated embedding model.'),
)

export type CreateIndexForModelRequest = v.InferOutput<typeof CreateIndexForModelRequestSchema>

export const ConfigureIndexRequestSchema = v.pipe(
  v.partial(
    v.object({
      spec: v.object({
        pod: v.object({
          replicas: v.pipe(
            v.optional(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              1,
            ),
            v.description(
              'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
            ),
          ),
          pod_type: v.pipe(
            v.optional(v.string(), 'p1.x1'),
            v.description(
              'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
            ),
          ),
        }),
      }),
      deletion_protection: DeletionProtectionSchema,
      tags: IndexTagsSchema,
      embed: v.pipe(
        v.partial(
          v.object({
            model: v.pipe(
              v.string(),
              v.description(
                'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
              ),
              v.metadata({ examples: ['multilingual-e5-large'] }),
            ),
            field_map: v.pipe(
              v.object({}),
              v.description(
                'Identifies the name of the text field from your document model that will be embedded.',
              ),
              v.metadata({ examples: [{ text: 'your-text-field' }] }),
            ),
            read_parameters: v.pipe(
              v.object({}),
              v.description('The read parameters for the embedding model.'),
            ),
            write_parameters: v.pipe(
              v.object({}),
              v.description('The write parameters for the embedding model.'),
            ),
          }),
        ),
        v.description(
          'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
        ),
        v.metadata({
          examples: [
            {
              field_map: { text: 'your-text-field' },
              model: 'multilingual-e5-large',
              read_parameters: { input_type: 'query', truncate: 'NONE' },
              write_parameters: { input_type: 'passage' },
            },
          ],
        }),
      ),
    }),
  ),
  v.description('Configuration used to scale an index.'),
)

export type ConfigureIndexRequest = v.InferOutput<typeof ConfigureIndexRequestSchema>

export const CreateIndexFromBackupResponseSchema = v.pipe(
  v.object({
    restore_job_id: v.pipe(
      v.string(),
      v.description('The ID of the restore job that was created.'),
      v.metadata({ examples: ['670e8400-e29b-41d4-a716-446655440000'] }),
    ),
    index_id: v.pipe(
      v.string(),
      v.description('The ID of the index that was created from the backup.'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
  }),
  v.description('The response for creating an index from a backup.'),
)

export type CreateIndexFromBackupResponse = v.InferOutput<
  typeof CreateIndexFromBackupResponseSchema
>

export const CollectionModelSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the collection.'),
      v.metadata({ examples: ['example-collection'] }),
    ),
    size: v.optional(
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
        v.description('The size of the collection in bytes.'),
        v.metadata({ examples: [10000000] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['Initializing', 'Ready', 'Terminating']),
      v.description('The status of the collection.'),
      v.metadata({ examples: ['Initializing'] }),
    ),
    dimension: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(20000),
        ),
        v.description('The dimension of the vectors stored in each record held in the collection.'),
        v.metadata({ examples: [1536] }),
      ),
    ),
    vector_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of records stored in the collection.'),
        v.metadata({ examples: [120000] }),
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description('The environment where the collection is hosted.'),
      v.metadata({ examples: ['us-east1-gcp'] }),
    ),
  }),
  v.description(
    'The CollectionModel describes the configuration and status of a Pinecone collection.',
  ),
)

export type CollectionModel = v.InferOutput<typeof CollectionModelSchema>

export const CollectionListSchema = v.pipe(
  v.partial(v.object({ collections: v.array(CollectionModelSchema) })),
  v.description('The list of collections that exist in the project.'),
)

export type CollectionList = v.InferOutput<typeof CollectionListSchema>

export const CreateBackupRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the backup.')),
      description: v.pipe(v.string(), v.description('A description of the backup.')),
    }),
  ),
  v.description('The configuration needed to create a backup of an index.'),
)

export type CreateBackupRequest = v.InferOutput<typeof CreateBackupRequestSchema>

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
  param: v.object({ index_name: v.string() }),
  response: IndexModelSchema,
})

export const deleteIndexesIndexNameHandler = defineHandler({
  param: v.object({ index_name: v.string() }),
})

export const patchIndexesIndexNameHandler = defineHandler({
  param: v.object({ index_name: v.string() }),
  json: ConfigureIndexRequestSchema,
  response: IndexModelSchema,
})

export const getIndexesIndexNameBackupsHandler = defineHandler({
  param: v.object({ index_name: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    paginationToken: v.optional(v.string()),
  }),
  response: BackupListSchema,
})

export const postIndexesIndexNameBackupsHandler = defineHandler({
  param: v.object({ index_name: v.string() }),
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
  param: v.object({ collection_name: v.string() }),
  response: CollectionModelSchema,
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: v.object({ collection_name: v.string() }),
})

export const getBackupsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    paginationToken: v.optional(v.string()),
  }),
  response: BackupListSchema,
})

export const getBackupsBackupIdHandler = defineHandler({
  param: v.object({ backup_id: v.string() }),
  response: BackupModelSchema,
})

export const deleteBackupsBackupIdHandler = defineHandler({
  param: v.object({ backup_id: v.string() }),
})

export const postBackupsBackupIdCreateIndexHandler = defineHandler({
  param: v.object({ backup_id: v.string() }),
  json: CreateIndexFromBackupRequestSchema,
  response: CreateIndexFromBackupResponseSchema,
})

export const getRestoreJobsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    paginationToken: v.optional(v.string()),
  }),
  response: RestoreJobListSchema,
})

export const getRestoreJobsJobIdHandler = defineHandler({
  param: v.object({ job_id: v.string() }),
  response: RestoreJobModelSchema,
})
