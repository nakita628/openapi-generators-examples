import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PaginationResponseSchema = type({
  next: type('string').describe('The token to use to retrieve the next page of results.'),
}).describe('The pagination object that is returned with paginated responses.')

export type PaginationResponse = typeof PaginationResponseSchema.infer

export const ErrorResponseSchema = type({
  status: type('number.integer').describe('The HTTP status code of the error.'),
  error: type({
    code: type.enumerated(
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
    ),
    message: 'string',
    'details?': type({}).describe(
      'Additional information about the error. This field is not guaranteed to be present.',
    ),
  }).describe('Detailed information about the error that occurred.'),
}).describe('The response shape used for all error responses.')

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const IndexTagsSchema = type({ '[string]': 'string' }).describe(
  "Custom user tags added to an index. Keys must be 80 characters or less. Values must be 120 characters or less. Keys must be alphanumeric, '_', or '-'.  Values must be alphanumeric, ';', '@', '_', '-', '.', '+', or ' '. To unset a key, set the value to be an empty string.",
)

export type IndexTags = typeof IndexTagsSchema.infer

export const DeletionProtectionSchema = type("'disabled' | 'enabled'").describe(
  'Whether [deletion protection](http://docs.pinecone.io/guides/manage-data/manage-indexes#configure-deletion-protection) is enabled/disabled for the index.\n',
)

export type DeletionProtection = typeof DeletionProtectionSchema.infer

export const CreateIndexFromBackupRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
    .describe(
      "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    ),
  'tags?': IndexTagsSchema,
  'deletion_protection?': DeletionProtectionSchema,
}).describe('The configuration needed to create a Pinecone index from a backup.')

export type CreateIndexFromBackupRequest = typeof CreateIndexFromBackupRequestSchema.infer

export const ModelIndexEmbedSchema = type({
  model: type('string').describe('The name of the embedding model used to create the index.'),
  'metric?': type("'cosine' | 'euclidean' | 'dotproduct'").describe(
    "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
  ),
  'dimension?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20000',
  ).describe('The dimensions of the vectors to be inserted in the index.'),
  'vector_type?': type('string').describe(
    "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
  ),
  'field_map?': type({}).describe(
    'Identifies the name of the text field from your document model that is embedded.',
  ),
  'read_parameters?': type({}).describe('The read parameters for the embedding model.'),
  'write_parameters?': type({}).describe('The write parameters for the embedding model.'),
}).describe('The embedding model and document fields mapped to embedding inputs.')

export type ModelIndexEmbed = typeof ModelIndexEmbedSchema.infer

export const BackupModelSchema = type({
  backup_id: type('string').describe('Unique identifier for the backup.'),
  source_index_name: type('string').describe('Name of the index from which the backup was taken.'),
  source_index_id: type('string').describe('ID of the index.'),
  'name?': type('string').describe('Optional user-defined name for the backup.'),
  'description?': type('string').describe('Optional description providing context for the backup.'),
  status: type('string').describe(
    'Current status of the backup (e.g., Initializing, Ready, Failed).',
  ),
  cloud: type('string').describe('Cloud provider where the backup is stored.'),
  region: type('string').describe('Cloud region where the backup is stored.'),
  'dimension?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20000',
  ).describe('The dimensions of the vectors to be inserted in the index.'),
  'metric?': type("'cosine' | 'euclidean' | 'dotproduct'").describe(
    "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
  ),
  'record_count?': type('number.integer').describe('Total number of records in the backup.'),
  'namespace_count?': type('number.integer').describe('Number of namespaces in the backup.'),
  'size_bytes?': type('number.integer').describe('Size of the backup in bytes.'),
  'tags?': IndexTagsSchema,
  'created_at?': type('string').describe('Timestamp when the backup was created.'),
}).describe('The BackupModel describes the configuration and status of a Pinecone backup.')

export type BackupModel = typeof BackupModelSchema.infer

export const BackupListSchema = type({
  'data?': type(BackupModelSchema).array(),
  'pagination?': PaginationResponseSchema,
}).describe('The list of backups that exist in the project.')

export type BackupList = typeof BackupListSchema.infer

export const ServerlessSpecSchema = type({
  cloud: type("'gcp' | 'aws' | 'azure'").describe(
    'The public cloud where you would like your index hosted.',
  ),
  region: type('string').describe('The region where you would like your index to be created.'),
  'source_collection?': type('string').describe(
    'The name of the collection to be used as the source for the index.',
  ),
}).describe('Configuration needed to deploy a serverless index.')

export type ServerlessSpec = typeof ServerlessSpecSchema.infer

export const PodSpecSchema = type({
  environment: type('string').describe('The environment where the index is hosted.'),
  'replicas?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
  ),
  'shards?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'The number of shards. Shards split your data across multiple pods so you can fit more data into an index.',
  ),
  pod_type: type('string').describe(
    'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
  ),
  'pods?': type('number.integer >= 1').describe(
    "The number of pods to be used in the index. This should be equal to `shards` x `replicas`.'",
  ),
  'metadata_config?': type({
    'indexed?': type('string[]').describe(
      'By default, all metadata is indexed; to change this behavior, use this property to specify an array of metadata fields that should be indexed.',
    ),
  }).describe(
    "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when `metadata_config` is present, only specified metadata fields are indexed. These configurations are only valid for use with pod-based indexes.",
  ),
  'source_collection?': type('string').describe(
    'The name of the collection to be used as the source for the index.',
  ),
}).describe('Configuration needed to deploy a pod-based index.')

export type PodSpec = typeof PodSpecSchema.infer

export const ByocSpecSchema = type({
  environment: type('string').describe('The environment where the index is hosted.'),
}).describe('Configuration needed to deploy an index in a BYOC environment.')

export type ByocSpec = typeof ByocSpecSchema.infer

export const IndexSpecSchema = type('unknown | unknown | unknown').describe(
  'The spec object defines how the index should be deployed.\n\nFor serverless indexes, you set only the [cloud and region](http://docs.pinecone.io/guides/index-data/create-an-index#cloud-regions) where the index should be hosted. For pod-based indexes, you set the [environment](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-environments) where the index should be hosted, the [pod type and size](http://docs.pinecone.io/guides/indexes/pods/understanding-pod-based-indexes#pod-types) to use, and other index characteristics. For [BYOC indexes](http://docs.pinecone.io/guides/production/bring-your-own-cloud), you set the environment name provided to you during onboarding.\n',
)

export type IndexSpec = typeof IndexSpecSchema.infer

export const CreateIndexRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
    .describe(
      "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    ),
  'dimension?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20000',
  ).describe('The dimensions of the vectors to be inserted in the index.'),
  'metric?': type("'cosine' | 'euclidean' | 'dotproduct'").describe(
    "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
  ),
  'deletion_protection?': DeletionProtectionSchema,
  'tags?': IndexTagsSchema,
  spec: IndexSpecSchema,
  'vector_type?': type('string').describe(
    "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
  ),
}).describe('The configuration needed to create a Pinecone index.')

export type CreateIndexRequest = typeof CreateIndexRequestSchema.infer

export const IndexModelSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
    .describe(
      "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    ),
  'dimension?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20000',
  ).describe('The dimensions of the vectors to be inserted in the index.'),
  metric: type("'cosine' | 'euclidean' | 'dotproduct'").describe(
    "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If the 'vector_type' is 'sparse', the metric must be 'dotproduct'. If the `vector_type` is `dense`, the metric defaults to 'cosine'.",
  ),
  host: type('string').describe('The URL address where the index is hosted.'),
  'private_host?': type('string').describe('The private endpoint URL of an index.'),
  'deletion_protection?': DeletionProtectionSchema,
  'tags?': IndexTagsSchema,
  'embed?': ModelIndexEmbedSchema,
  spec: type({
    'byoc?': ByocSpecSchema,
    'pod?': PodSpecSchema,
    'serverless?': ServerlessSpecSchema,
  }),
  status: type({
    ready: 'boolean',
    state:
      "'Initializing' | 'InitializationFailed' | 'ScalingUp' | 'ScalingDown' | 'ScalingUpPodSize' | 'ScalingDownPodSize' | 'Terminating' | 'Ready' | 'Disabled'",
  }),
  vector_type: type('string').describe(
    "The index vector type. You can use 'dense' or 'sparse'. If 'dense', the vector dimension must be specified.  If 'sparse', the vector dimension should not be specified.",
  ),
}).describe('The IndexModel describes the configuration and status of a Pinecone index.')

export type IndexModel = typeof IndexModelSchema.infer

export const IndexListSchema = type({ 'indexes?': type(IndexModelSchema).array() }).describe(
  'The list of indexes that exist in the project.',
)

export type IndexList = typeof IndexListSchema.infer

export const RestoreJobModelSchema = type({
  restore_job_id: type('string').describe('Unique identifier for the restore job'),
  backup_id: type('string').describe('Backup used for the restore'),
  target_index_name: type('string').describe('Name of the index into which data is being restored'),
  target_index_id: type('string').describe('ID of the index'),
  status: type('string').describe('Status of the restore job'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the restore job started'),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the restore job finished'),
  'percent_complete?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(100)
    .describe('The progress made by the restore job out of 100'),
}).describe('The RestoreJobModel describes the status of a restore job.')

export type RestoreJobModel = typeof RestoreJobModelSchema.infer

export const RestoreJobListSchema = type({
  data: type(RestoreJobModelSchema).array(),
  'pagination?': PaginationResponseSchema,
}).describe('The list of restore jobs that exist in the project.')

export type RestoreJobList = typeof RestoreJobListSchema.infer

export const CreateCollectionRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
    .describe(
      "The name of the collection to be created. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    ),
  source: type('string').describe(
    'The name of the index to be used as the source for the collection.',
  ),
}).describe('The configuration needed to create a Pinecone collection.')

export type CreateCollectionRequest = typeof CreateCollectionRequestSchema.infer

export const CreateIndexForModelRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
    .describe(
      "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
    ),
  cloud: type("'gcp' | 'aws' | 'azure'").describe(
    'The public cloud where you would like your index hosted.',
  ),
  region: type('string').describe('The region where you would like your index to be created.'),
  'deletion_protection?': DeletionProtectionSchema,
  'tags?': IndexTagsSchema,
  embed: type({
    model: type('string').describe('The name of the embedding model to use for the index.'),
    'metric?': type("'cosine' | 'euclidean' | 'dotproduct'").describe(
      "The distance metric to be used for similarity search. You can use 'euclidean', 'cosine', or 'dotproduct'. If not specified, the metric will be defaulted according to the model. Cannot be updated once set.",
    ),
    field_map: type({}).describe(
      'Identifies the name of the text field from your document model that will be embedded.',
    ),
    'dimension?': type('number.integer').describe(
      'The dimension of embedding vectors produced for the index.',
    ),
    'read_parameters?': type({}).describe('The read parameters for the embedding model.'),
    'write_parameters?': type({}).describe('The write parameters for the embedding model.'),
  }).describe(
    'Specify the integrated inference embedding configuration for the index.\n\nOnce set the model cannot be changed, but you can later update the embedding configuration for an integrated inference index including field map, read parameters, or write parameters.\n\nRefer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.',
  ),
}).describe('The desired configuration for the index and associated embedding model.')

export type CreateIndexForModelRequest = typeof CreateIndexForModelRequestSchema.infer

export const ConfigureIndexRequestSchema = type({
  'spec?': type({
    pod: type({
      'replicas?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ).describe(
        'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
      ),
      'pod_type?': type('string').describe(
        'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
      ),
    }),
  }),
  'deletion_protection?': DeletionProtectionSchema,
  'tags?': IndexTagsSchema,
  'embed?': type({
    'model?': type('string').describe(
      'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
    ),
    'field_map?': type({}).describe(
      'Identifies the name of the text field from your document model that will be embedded.',
    ),
    'read_parameters?': type({}).describe('The read parameters for the embedding model.'),
    'write_parameters?': type({}).describe('The write parameters for the embedding model.'),
  }).describe(
    'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
  ),
}).describe('Configuration used to scale an index.')

export type ConfigureIndexRequest = typeof ConfigureIndexRequestSchema.infer

export const CreateIndexFromBackupResponseSchema = type({
  restore_job_id: type('string').describe('The ID of the restore job that was created.'),
  index_id: type('string').describe('The ID of the index that was created from the backup.'),
}).describe('The response for creating an index from a backup.')

export type CreateIndexFromBackupResponse = typeof CreateIndexFromBackupResponseSchema.infer

export const CollectionModelSchema = type({
  name: type('string').describe('The name of the collection.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the collection in bytes.'),
  status: type("'Initializing' | 'Ready' | 'Terminating'").describe(
    'The status of the collection.',
  ),
  'dimension?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20000',
  ).describe('The dimension of the vectors stored in each record held in the collection.'),
  'vector_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of records stored in the collection.',
  ),
  environment: type('string').describe('The environment where the collection is hosted.'),
}).describe('The CollectionModel describes the configuration and status of a Pinecone collection.')

export type CollectionModel = typeof CollectionModelSchema.infer

export const CollectionListSchema = type({
  'collections?': type(CollectionModelSchema).array(),
}).describe('The list of collections that exist in the project.')

export type CollectionList = typeof CollectionListSchema.infer

export const CreateBackupRequestSchema = type({
  'name?': type('string').describe('The name of the backup.'),
  'description?': type('string').describe('A description of the backup.'),
}).describe('The configuration needed to create a backup of an index.')

export type CreateBackupRequest = typeof CreateBackupRequestSchema.infer

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Api-Key',
  description:
    'An API Key is required to call Pinecone APIs. Get yours from the [console](https://app.pinecone.io/).',
}

export const getIndexesHandler = defineHandler({
  response: { '~standard': IndexListSchema['~standard'] },
})

export const postIndexesHandler = defineHandler({
  json: { '~standard': CreateIndexRequestSchema['~standard'] },
  response: { '~standard': IndexModelSchema['~standard'] },
})

export const getIndexesIndexNameHandler = defineHandler({
  param: { '~standard': type({ index_name: 'string' })['~standard'] },
  response: { '~standard': IndexModelSchema['~standard'] },
})

export const deleteIndexesIndexNameHandler = defineHandler({
  param: { '~standard': type({ index_name: 'string' })['~standard'] },
})

export const patchIndexesIndexNameHandler = defineHandler({
  param: { '~standard': type({ index_name: 'string' })['~standard'] },
  json: { '~standard': ConfigureIndexRequestSchema['~standard'] },
  response: { '~standard': IndexModelSchema['~standard'] },
})

export const getIndexesIndexNameBackupsHandler = defineHandler({
  param: { '~standard': type({ index_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'paginationToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': BackupListSchema['~standard'] },
})

export const postIndexesIndexNameBackupsHandler = defineHandler({
  param: { '~standard': type({ index_name: 'string' })['~standard'] },
  json: { '~standard': CreateBackupRequestSchema['~standard'] },
  response: { '~standard': BackupModelSchema['~standard'] },
})

export const postIndexesCreateForModelHandler = defineHandler({
  json: { '~standard': CreateIndexForModelRequestSchema['~standard'] },
  response: { '~standard': IndexModelSchema['~standard'] },
})

export const getCollectionsHandler = defineHandler({
  response: { '~standard': CollectionListSchema['~standard'] },
})

export const postCollectionsHandler = defineHandler({
  json: { '~standard': CreateCollectionRequestSchema['~standard'] },
  response: { '~standard': CollectionModelSchema['~standard'] },
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
  response: { '~standard': CollectionModelSchema['~standard'] },
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collection_name: 'string' })['~standard'] },
})

export const getBackupsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'paginationToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': BackupListSchema['~standard'] },
})

export const getBackupsBackupIdHandler = defineHandler({
  param: { '~standard': type({ backup_id: 'string' })['~standard'] },
  response: { '~standard': BackupModelSchema['~standard'] },
})

export const deleteBackupsBackupIdHandler = defineHandler({
  param: { '~standard': type({ backup_id: 'string' })['~standard'] },
})

export const postBackupsBackupIdCreateIndexHandler = defineHandler({
  param: { '~standard': type({ backup_id: 'string' })['~standard'] },
  json: { '~standard': CreateIndexFromBackupRequestSchema['~standard'] },
  response: { '~standard': CreateIndexFromBackupResponseSchema['~standard'] },
})

export const getRestoreJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'paginationToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': RestoreJobListSchema['~standard'] },
})

export const getRestoreJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string' })['~standard'] },
  response: { '~standard': RestoreJobModelSchema['~standard'] },
})
