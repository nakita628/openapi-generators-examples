import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnnotationQueueStatusSchema = z.enum(['PENDING', 'COMPLETED'])

export type AnnotationQueueStatus = z.infer<typeof AnnotationQueueStatusSchema>

export const AnnotationQueueObjectTypeSchema = z.enum(['TRACE', 'OBSERVATION', 'SESSION'])

export type AnnotationQueueObjectType = z.infer<typeof AnnotationQueueObjectTypeSchema>

export const AnnotationQueueSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  scoreConfigIds: z.array(z.string()),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type AnnotationQueue = z.infer<typeof AnnotationQueueSchema>

export const AnnotationQueueItemSchema = z.object({
  id: z.string(),
  queueId: z.string(),
  objectId: z.string(),
  objectType: AnnotationQueueObjectTypeSchema,
  status: AnnotationQueueStatusSchema,
  completedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type AnnotationQueueItem = z.infer<typeof AnnotationQueueItemSchema>

export const UtilsMetaResponseSchema = z.object({
  page: z.int().meta({ description: 'current page number' }),
  limit: z.int().meta({ description: 'number of items per page' }),
  totalItems: z
    .int()
    .meta({ description: 'number of total items given the current filters/selection (if any)' }),
  totalPages: z.int().meta({ description: 'number of total pages given the current limit' }),
})

export type UtilsMetaResponse = z.infer<typeof UtilsMetaResponseSchema>

export const PaginatedAnnotationQueuesSchema = z.object({
  data: z.array(AnnotationQueueSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedAnnotationQueues = z.infer<typeof PaginatedAnnotationQueuesSchema>

export const PaginatedAnnotationQueueItemsSchema = z.object({
  data: z.array(AnnotationQueueItemSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedAnnotationQueueItems = z.infer<typeof PaginatedAnnotationQueueItemsSchema>

export const CreateAnnotationQueueRequestSchema = z.object({
  name: z.string(),
  description: z.string().nullable().exactOptional(),
  scoreConfigIds: z.array(z.string()),
})

export type CreateAnnotationQueueRequest = z.infer<typeof CreateAnnotationQueueRequestSchema>

export const CreateAnnotationQueueItemRequestSchema = z.object({
  objectId: z.string(),
  objectType: AnnotationQueueObjectTypeSchema,
  status: AnnotationQueueStatusSchema.nullable()
    .meta({ description: 'Defaults to PENDING for new queue items' })
    .exactOptional(),
})

export type CreateAnnotationQueueItemRequest = z.infer<
  typeof CreateAnnotationQueueItemRequestSchema
>

export const UpdateAnnotationQueueItemRequestSchema = z.object({
  status: AnnotationQueueStatusSchema.nullable().exactOptional(),
})

export type UpdateAnnotationQueueItemRequest = z.infer<
  typeof UpdateAnnotationQueueItemRequestSchema
>

export const DeleteAnnotationQueueItemResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
})

export type DeleteAnnotationQueueItemResponse = z.infer<
  typeof DeleteAnnotationQueueItemResponseSchema
>

export const AnnotationQueueAssignmentRequestSchema = z.object({ userId: z.string() })

export type AnnotationQueueAssignmentRequest = z.infer<
  typeof AnnotationQueueAssignmentRequestSchema
>

export const DeleteAnnotationQueueAssignmentResponseSchema = z.object({ success: z.boolean() })

export type DeleteAnnotationQueueAssignmentResponse = z.infer<
  typeof DeleteAnnotationQueueAssignmentResponseSchema
>

export const CreateAnnotationQueueAssignmentResponseSchema = z.object({
  userId: z.string(),
  queueId: z.string(),
  projectId: z.string(),
})

export type CreateAnnotationQueueAssignmentResponse = z.infer<
  typeof CreateAnnotationQueueAssignmentResponseSchema
>

export const BlobStorageIntegrationTypeSchema = z.enum([
  'S3',
  'S3_COMPATIBLE',
  'AZURE_BLOB_STORAGE',
  'GOOGLE_CLOUD_STORAGE',
])

export type BlobStorageIntegrationType = z.infer<typeof BlobStorageIntegrationTypeSchema>

export const BlobStorageIntegrationAuthTypeSchema = z
  .enum(['ACCESS_KEYS', 'ROLE_ARN'])
  .meta({
    description:
      "How Langfuse authenticates to the bucket.\n- `ACCESS_KEYS`: stored access key ID and secret access key.\n- `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`, using a session limited to writing under the configured prefix. Requires an Enterprise plan and a deployment that configures a cross-account role; `crossAccountRoleArn` is not null when both apply.",
  })

export type BlobStorageIntegrationAuthType = z.infer<typeof BlobStorageIntegrationAuthTypeSchema>

export const BlobStorageIntegrationFileTypeSchema = z
  .enum(['JSON', 'CSV', 'JSONL', 'PARQUET'])
  .meta({
    description:
      'File format for exported data. `PARQUET` is a columnar binary format encoded and compressed by the storage engine; gzip compression does not apply to it. Note that the model-price columns (`input_price`, `output_price`, `total_price`) are not included in Parquet observation exports.',
  })

export type BlobStorageIntegrationFileType = z.infer<typeof BlobStorageIntegrationFileTypeSchema>

export const BlobStorageIntegrationFileTypeResponseSchema = z
  .enum(['JSON', 'CSV', 'JSONL', 'PARQUET'])
  .meta({ description: 'File type reported for an existing integration.' })

export type BlobStorageIntegrationFileTypeResponse = z.infer<
  typeof BlobStorageIntegrationFileTypeResponseSchema
>

export const BlobStorageExportModeSchema = z.enum([
  'FULL_HISTORY',
  'FROM_TODAY',
  'FROM_CUSTOM_DATE',
])

export type BlobStorageExportMode = z.infer<typeof BlobStorageExportModeSchema>

export const BlobStorageExportFrequencySchema = z.enum([
  'every_20_minutes',
  'hourly',
  'daily',
  'weekly',
])

export type BlobStorageExportFrequency = z.infer<typeof BlobStorageExportFrequencySchema>

export const BlobStorageExportSourceSchema = z
  .enum([
    'LEGACY_TRACES_OBSERVATIONS',
    'OBSERVATIONS_V2',
    'LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS',
  ])
  .meta({
    description:
      'What data the integration exports.\n- `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted.\n- `OBSERVATIONS_V2`: same data model as the `/api/public/v2/observations` endpoint, plus scores. Columns are controlled by `exportFieldGroups`.\n- `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS`: both sets. Observation columns of both portions are controlled by `exportFieldGroups`.\n\n**Note:** which sources a deployment accepts depends on how far it has moved to the v4 data model. `OBSERVATIONS_V2` and the enriched-observations portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the enriched observations table, so they require a deployment that already populates it. `LEGACY_TRACES_OBSERVATIONS` and the legacy portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the legacy traces and observations tables, so they require a deployment that still populates those. A deployment part-way through the migration populates both and accepts every source. Selecting a source the deployment cannot serve is rejected with `400`, rather than exporting an empty result. See https://langfuse.com/docs/v4.',
  })

export type BlobStorageExportSource = z.infer<typeof BlobStorageExportSourceSchema>

export const BlobStorageExportFieldGroupSchema = z
  .enum([
    'core',
    'basic',
    'time',
    'io',
    'metadata',
    'model',
    'usage',
    'prompt',
    'metrics',
    'tools',
    'trace_context',
    'score_metadata',
    'score_provenance',
  ])
  .meta({
    description:
      'Field group selecting which columns are included in the export. Applies to all export sources.\n- Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations export.\n- Score groups (`score_` prefix) add optional columns to the scores export. The core score columns (`id`, `timestamp`, `trace_id`, `name`, `value`, …) are always exported and are not a selectable group; score groups add columns on top of them. `score_metadata` adds the score `metadata` column. `score_provenance` adds the references to where a score came from: `author_user_id`, `config_id`, `queue_id`, `evaluator_id`, `evaluation_rule_id`, `execution_trace_id`. Score groups are never selected by default.',
  })

export type BlobStorageExportFieldGroup = z.infer<typeof BlobStorageExportFieldGroupSchema>

export const CreateBlobStorageIntegrationRequestSchema = z.object({
  projectId: z
    .string()
    .meta({ description: 'ID of the project in which to configure the blob storage integration' }),
  type: BlobStorageIntegrationTypeSchema,
  bucketName: z
    .string()
    .meta({
      description:
        'Name of the storage bucket. For AZURE_BLOB_STORAGE, must be a valid Azure container name (3-63 chars, lowercase letters, numbers, and hyphens only, must start and end with a letter or number, no consecutive hyphens). For GOOGLE_CLOUD_STORAGE with default credentials, the bucket must be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`.',
    }),
  endpoint: z
    .string()
    .nullable()
    .meta({
      description:
        'Custom endpoint URL (required for S3_COMPATIBLE type). Ignored for GOOGLE_CLOUD_STORAGE.',
    })
    .exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Storage region used by S3-compatible clients (AWS, GCS, Cloudflare R2, MinIO, Azure location IDs such as eastus, OCI). Leading and trailing whitespace is removed. The remaining value must be 1-63 letters, numbers, or hyphens, and cannot start or end with a hyphen. Examples: us-east-1, europe-west1, eastus, auto. Not used by GOOGLE_CLOUD_STORAGE; pass auto.',
    }),
  authType: BlobStorageIntegrationAuthTypeSchema.nullable()
    .meta({
      description:
        'Authentication method. `ROLE_ARN` requires type `S3`, a concrete AWS region (not `auto`), and `roleArn`; `accessKeyId` and `secretAccessKey` must then be omitted, and `endpoint` and `forcePathStyle` are ignored. When omitted, `ROLE_ARN` applies to type `S3` if the request sends `roleArn` or the integration already uses `ROLE_ARN`, unless the request sends `accessKeyId` or `secretAccessKey`; otherwise `ACCESS_KEYS` applies.\n\nThe external ID is generated on the first save that uses `ROLE_ARN` and stays the same afterwards. That save stores the integration with `enabled: false`, because the trust policy cannot reference the new ID yet. Add the trust policy for `crossAccountRoleArn` with the returned `externalId` to your role, then update the integration with `enabled: true`.',
    })
    .exactOptional(),
  roleArn: z
    .string()
    .nullable()
    .meta({
      description:
        'ARN of the IAM role in your AWS account that Langfuse assumes when `authType` is `ROLE_ARN`, e.g. `arn:aws:iam::123456789012:role/langfuse-export`. When omitted on update, the stored role ARN is kept.',
    })
    .exactOptional(),
  accessKeyId: z
    .string()
    .nullable()
    .meta({
      description:
        'Access key ID for authentication. Not used for GOOGLE_CLOUD_STORAGE or when `authType` is `ROLE_ARN`.',
    })
    .exactOptional(),
  secretAccessKey: z
    .string()
    .nullable()
    .meta({
      description:
        "Secret access key for authentication (will be encrypted when stored). When omitted on update, the stored secret is kept, unless the type changes between GOOGLE_CLOUD_STORAGE and another type.\n\nFor GOOGLE_CLOUD_STORAGE, a GCP service account JSON key. On self-hosted deployments, pass `__GCS_DEFAULT_CREDENTIALS__` instead to use the deployment's Application Default Credentials; the bucket must then be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`. Default credentials are not available on Langfuse Cloud.",
    })
    .exactOptional(),
  prefix: z
    .string()
    .nullable()
    .meta({
      description: 'Path prefix for exported files (must end with forward slash if provided)',
    })
    .exactOptional(),
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: z.boolean().meta({ description: 'Whether the integration is active' }),
  forcePathStyle: z.boolean().meta({ description: 'Use path-style URLs for S3 requests' }),
  fileType: BlobStorageIntegrationFileTypeSchema,
  exportMode: BlobStorageExportModeSchema,
  exportStartDate: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Custom start date for exports (required when exportMode is FROM_CUSTOM_DATE). Must not be in the future (27 h tolerance for timezone differences).',
    })
    .exactOptional(),
  compressed: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enable gzip compression for exported files (.csv.gz, .json.gz, .jsonl.gz). Defaults to true.',
    })
    .exactOptional(),
  exportSource: BlobStorageExportSourceSchema.nullable()
    .meta({
      description:
        'Data to export. When omitted on update, the existing value is preserved. When omitted on create, the default is `OBSERVATIONS_V2` on Langfuse Cloud, and on self-hosted deployments `LEGACY_TRACES_OBSERVATIONS` — or `OBSERVATIONS_V2` where the deployment no longer populates the legacy tables. The default is never a source the deployment cannot serve. Required when `exportFieldGroups` is provided.\n\n**Cloud-only project deprecation gate (effective 2026-05-20):** For projects created on or after 2026-05-20 on Langfuse Cloud, `LEGACY_TRACES_OBSERVATIONS` and `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` for all new integrations. Self-hosted deployments are unaffected.\n\n**Cloud-only integration deprecation gate (effective 2026-06-22):** On Langfuse Cloud, legacy export sources are only accepted for blob storage integrations created before 2026-06-22, regardless of project age. Requests that would create a new integration with `LEGACY_TRACES_OBSERVATIONS` or `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` instead. Self-hosted deployments are unaffected.',
    })
    .exactOptional(),
  exportFieldGroups: z
    .array(BlobStorageExportFieldGroupSchema)
    .nullable()
    .meta({
      description:
        'Field groups to include in each exported observation and score row. Applies to all export sources; must include the observation `core` group if provided. Core score columns are always exported; score groups add columns on top. When omitted on create, all observation groups are selected and no score groups. When omitted on update, the existing value is preserved.\n\n`exportFieldGroups` requires `exportSource` to be provided in the same request.',
    })
    .exactOptional(),
})

export type CreateBlobStorageIntegrationRequest = z.infer<
  typeof CreateBlobStorageIntegrationRequestSchema
>

export const BlobStorageIntegrationResponseSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  type: BlobStorageIntegrationTypeSchema,
  bucketName: z.string(),
  endpoint: z.string().nullable(),
  region: z.string(),
  authType: BlobStorageIntegrationAuthTypeSchema,
  accessKeyId: z.string().nullable(),
  roleArn: z
    .string()
    .nullable()
    .meta({
      description:
        'IAM role Langfuse assumes. May be set while `authType` is `ACCESS_KEYS` if the integration used `ROLE_ARN` before.',
    }),
  externalId: z
    .string()
    .nullable()
    .meta({
      description:
        "External ID Langfuse passes when assuming `roleArn`. Require it in the role's trust policy with an `sts:ExternalId` condition. Null until the integration first uses `ROLE_ARN`.",
    }),
  crossAccountRoleArn: z
    .string()
    .nullable()
    .meta({
      description:
        'Langfuse role that must be trusted by `roleArn`. Null when the deployment does not support IAM role auth or the organization is not on an Enterprise plan.',
    }),
  prefix: z.string(),
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: z.boolean(),
  forcePathStyle: z.boolean(),
  fileType: BlobStorageIntegrationFileTypeResponseSchema,
  exportMode: BlobStorageExportModeSchema,
  exportStartDate: z.iso.datetime({ offset: true }).nullable(),
  compressed: z.boolean(),
  exportSource: BlobStorageExportSourceSchema,
  exportFieldGroups: z
    .array(BlobStorageExportFieldGroupSchema)
    .nullable()
    .meta({
      description:
        'Field groups included in each exported observation and score row. An empty list is treated as all observation groups and no score groups during export. Core score columns are always exported.',
    }),
  nextSyncAt: z.iso.datetime({ offset: true }).nullable(),
  lastSyncAt: z.iso.datetime({ offset: true }).nullable(),
  lastError: z.string().nullable(),
  lastErrorAt: z.iso.datetime({ offset: true }).nullable(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type BlobStorageIntegrationResponse = z.infer<typeof BlobStorageIntegrationResponseSchema>

export const BlobStorageIntegrationsResponseSchema = z.object({
  data: z.array(BlobStorageIntegrationResponseSchema),
})

export type BlobStorageIntegrationsResponse = z.infer<typeof BlobStorageIntegrationsResponseSchema>

export const BlobStorageSyncStatusSchema = z
  .enum(['idle', 'running', 'queued', 'up_to_date', 'disabled', 'error'])
  .meta({
    description:
      'Sync status of the blob storage integration:\n- `disabled` — integration is not enabled\n- `error` — last export failed (see `lastError` for details)\n- `running` — an export job is currently being processed\n- `queued` — next export is overdue (`nextSyncAt` is in the past) and waiting to be picked up by the worker\n- `idle` — enabled but has never exported yet and no export is queued\n- `up_to_date` — all available data has been exported; next export is scheduled for the future\n\n**ETL usage**: poll this endpoint and check for `up_to_date` status. Compare `lastSyncAt` against your\nETL bookmark to determine if new data is available. Note that exports run with a 20-minute lag buffer,\nso `lastSyncAt` will always be at least 20 minutes behind real-time.',
  })

export type BlobStorageSyncStatus = z.infer<typeof BlobStorageSyncStatusSchema>

export const BlobStorageIntegrationStatusResponseSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  syncStatus: BlobStorageSyncStatusSchema,
  enabled: z.boolean(),
  lastSyncAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'End of the last successfully exported time window. Compare against your ETL bookmark to determine if new data is available. Null if the integration has never synced.',
    }),
  nextSyncAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the next export is scheduled. Null if no sync has occurred yet.' }),
  lastError: z
    .string()
    .nullable()
    .meta({
      description:
        'Raw error message from the storage provider (S3/Azure/GCS) if the last export failed. Cleared on successful export.',
    }),
  lastErrorAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the last error occurred. Cleared on successful export.' }),
})

export type BlobStorageIntegrationStatusResponse = z.infer<
  typeof BlobStorageIntegrationStatusResponseSchema
>

export const BlobStorageIntegrationDeletionResponseSchema = z.object({ message: z.string() })

export type BlobStorageIntegrationDeletionResponse = z.infer<
  typeof BlobStorageIntegrationDeletionResponseSchema
>

export const CreateCommentRequestSchema = z.object({
  projectId: z.string().meta({ description: 'The id of the project to attach the comment to.' }),
  objectType: z
    .string()
    .meta({
      description:
        'The type of the object to attach the comment to (trace, observation, session, prompt).',
    }),
  objectId: z
    .string()
    .meta({
      description:
        'The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown.',
    }),
  content: z
    .string()
    .meta({
      description:
        'The content of the comment. May include markdown. Currently limited to 5000 characters.',
    }),
  authorUserId: z
    .string()
    .nullable()
    .meta({
      description:
        'The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown.',
    })
    .exactOptional(),
})

export type CreateCommentRequest = z.infer<typeof CreateCommentRequestSchema>

export const CreateCommentResponseSchema = z.object({
  id: z.string().meta({ description: 'The id of the created object in Langfuse' }),
})

export type CreateCommentResponse = z.infer<typeof CreateCommentResponseSchema>

export const CommentObjectTypeSchema = z.enum(['TRACE', 'OBSERVATION', 'SESSION', 'PROMPT'])

export type CommentObjectType = z.infer<typeof CommentObjectTypeSchema>

export const CommentSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  objectType: CommentObjectTypeSchema,
  objectId: z.string(),
  content: z.string(),
  authorUserId: z
    .string()
    .nullable()
    .meta({ description: 'The user ID of the comment author' })
    .exactOptional(),
})

export type Comment = z.infer<typeof CommentSchema>

export const GetCommentsResponseSchema = z.object({
  data: z.array(CommentSchema),
  meta: UtilsMetaResponseSchema,
})

export type GetCommentsResponse = z.infer<typeof GetCommentsResponseSchema>

export const DeprecationSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'Human- and agent-readable summary of the deprecation and its replacement.',
      }),
    replacement: z
      .string()
      .nullable()
      .meta({
        description:
          'The replacement endpoint, e.g. "GET /api/public/v2/observations". Omitted when the endpoint is being removed without a direct replacement.',
      })
      .exactOptional(),
    docsUrl: z
      .string()
      .nullable()
      .meta({ description: 'Link to the migration documentation (markdown), when available.' })
      .exactOptional(),
    sunsetAt: z
      .string()
      .nullable()
      .meta({
        description:
          'ISO date after which the endpoint may stop working, when a removal date is committed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Migration signal returned by deprecated endpoints. Optional fields are omitted when they have no value.',
  })

export type Deprecation = z.infer<typeof DeprecationSchema>

export const ObservationLevelSchema = z.enum(['DEBUG', 'DEFAULT', 'WARNING', 'ERROR'])

export type ObservationLevel = z.infer<typeof ObservationLevelSchema>

export const ObservationV2Schema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of the observation' }),
    traceId: z
      .string()
      .nullable()
      .meta({ description: 'The trace ID associated with the observation' }),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start time of the observation' }),
    endTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The end time of the observation' }),
    projectId: z.string().meta({ description: 'The project ID this observation belongs to' }),
    parentObservationId: z
      .string()
      .nullable()
      .meta({
        description:
          'The physical parent observation ID, if present.\nObservations marked as app roots by the SDK may retain a non-null parent ID.',
      }),
    type: z
      .string()
      .meta({ description: 'The type of the observation (e.g. GENERATION, SPAN, EVENT)' }),
    isRootObservation: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether this observation is a logical root.\nThis is true for observations without a physical parent and observations marked as app roots by the SDK.',
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the observation' })
      .exactOptional(),
    level: ObservationLevelSchema.nullable()
      .meta({ description: 'The level of the observation' })
      .exactOptional(),
    statusMessage: z
      .string()
      .nullable()
      .meta({ description: 'The status message of the observation' })
      .exactOptional(),
    version: z
      .string()
      .nullable()
      .meta({ description: 'The version of the observation' })
      .exactOptional(),
    environment: z
      .string()
      .nullable()
      .meta({ description: 'The environment from which this observation originated' })
      .exactOptional(),
    bookmarked: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the observation is bookmarked' })
      .exactOptional(),
    public: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the observation is public' })
      .exactOptional(),
    userId: z
      .string()
      .nullable()
      .meta({ description: 'The user ID associated with the observation' })
      .exactOptional(),
    sessionId: z
      .string()
      .nullable()
      .meta({ description: 'The session ID associated with the observation' })
      .exactOptional(),
    completionStartTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The completion start time of the observation' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The creation timestamp of the observation' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The last update timestamp of the observation' })
      .exactOptional(),
    input: z
      .any()
      .nullable()
      .meta({ description: 'The input data of the observation' })
      .exactOptional(),
    output: z
      .any()
      .nullable()
      .meta({ description: 'The output data of the observation' })
      .exactOptional(),
    metadata: z
      .any()
      .nullable()
      .meta({ description: 'Additional metadata of the observation' })
      .exactOptional(),
    model: z
      .string()
      .nullable()
      .meta({ description: 'The model name as provided by the user' })
      .exactOptional(),
    internalModelId: z
      .string()
      .nullable()
      .meta({ description: 'The internal model ID matched by Langfuse' })
      .exactOptional(),
    modelParameters: z
      .any()
      .nullable()
      .meta({ description: 'The parameters of the model used for the observation' })
      .exactOptional(),
    usageDetails: z
      .record(z.string(), z.int())
      .nullable()
      .meta({
        description:
          'The usage details of the observation. Key is the usage metric name, value is the number of units consumed.',
      })
      .exactOptional(),
    costDetails: z
      .record(z.string(), z.number())
      .nullable()
      .meta({
        description:
          'The cost details of the observation. Key is the cost metric name, value is the cost in USD.',
      })
      .exactOptional(),
    totalCost: z
      .number()
      .nullable()
      .meta({ description: 'The total cost of the observation in USD' })
      .exactOptional(),
    usagePricingTierName: z
      .string()
      .nullable()
      .meta({
        description: "The name of the pricing tier applied to this observation's usage costs",
      })
      .exactOptional(),
    promptId: z
      .string()
      .nullable()
      .meta({ description: 'The prompt ID associated with the observation' })
      .exactOptional(),
    promptName: z
      .string()
      .nullable()
      .meta({ description: 'The prompt name associated with the observation' })
      .exactOptional(),
    promptVersion: z
      .int()
      .nullable()
      .meta({ description: 'The prompt version associated with the observation' })
      .exactOptional(),
    latency: z.number().nullable().meta({ description: 'The latency in seconds' }).exactOptional(),
    timeToFirstToken: z
      .number()
      .nullable()
      .meta({ description: 'The time to first token in seconds' })
      .exactOptional(),
    modelId: z
      .string()
      .nullable()
      .meta({
        description: 'The matched model ID. Null when the `model` field group is not requested.',
      }),
    inputPrice: z
      .string()
      .nullable()
      .meta({
        description:
          'The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
    outputPrice: z
      .string()
      .nullable()
      .meta({
        description:
          'The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
    totalPrice: z
      .string()
      .nullable()
      .meta({
        description:
          'The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
    traceName: z
      .string()
      .nullable()
      .meta({ description: 'The name of the parent trace' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Tags from the parent trace (denormalized onto the observation)' })
      .exactOptional(),
    release: z
      .string()
      .nullable()
      .meta({ description: 'The release version of the parent trace' })
      .exactOptional(),
  })
  .meta({
    description:
      'An observation from the v2 API with field-group-based selection.\nCore fields are always present. Other fields are included only when their field group is requested.',
  })

export type ObservationV2 = z.infer<typeof ObservationV2Schema>

export const UsageSchema = z
  .object({
    input: z.int().meta({ description: 'Number of input units (e.g. tokens)' }),
    output: z.int().meta({ description: 'Number of output units (e.g. tokens)' }),
    total: z.int().meta({ description: 'Defaults to input+output if not set' }),
    unit: z.string().nullable().meta({ description: 'Unit of measurement' }),
    inputCost: z.number().nullable().meta({ description: 'USD input cost' }).exactOptional(),
    outputCost: z.number().nullable().meta({ description: 'USD output cost' }).exactOptional(),
    totalCost: z
      .number()
      .nullable()
      .meta({ description: 'USD total cost, defaults to input+output' })
      .exactOptional(),
  })
  .meta({
    description:
      '(Deprecated. Use usageDetails and costDetails instead.) Standard interface for usage and cost',
  })

export type Usage = z.infer<typeof UsageSchema>

export const ScoreConfigDataTypeSchema = z.enum(['NUMERIC', 'BOOLEAN', 'CATEGORICAL', 'TEXT'])

export type ScoreConfigDataType = z.infer<typeof ScoreConfigDataTypeSchema>

export const ConfigCategorySchema = z.object({ value: z.number(), label: z.string() })

export type ConfigCategory = z.infer<typeof ConfigCategorySchema>

export const ScoreConfigSchema = z
  .object({
    id: z.string(),
    name: z.string().meta({ description: 'Score config name. Maximum 80 characters.' }),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    projectId: z.string(),
    dataType: ScoreConfigDataTypeSchema,
    isArchived: z
      .boolean()
      .meta({ description: 'Whether the score config is archived. Defaults to false' }),
    minValue: z
      .number()
      .nullable()
      .meta({
        description:
          'Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞',
      })
      .exactOptional(),
    maxValue: z
      .number()
      .nullable()
      .meta({
        description:
          'Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞',
      })
      .exactOptional(),
    categories: z
      .array(ConfigCategorySchema)
      .nullable()
      .meta({ description: 'Configures custom categories for categorical scores' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the score config' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a score' })

export type ScoreConfig = z.infer<typeof ScoreConfigSchema>

export const ScoreSourceSchema = z.enum(['ANNOTATION', 'API', 'EVAL'])

export type ScoreSource = z.infer<typeof ScoreSourceSchema>

export const BaseScoreSchema = z.object({
  id: z.string(),
  traceId: z
    .string()
    .nullable()
    .meta({ description: 'The trace ID associated with the score' })
    .exactOptional(),
  sessionId: z
    .string()
    .nullable()
    .meta({ description: 'The session ID associated with the score' })
    .exactOptional(),
  observationId: z
    .string()
    .nullable()
    .meta({ description: 'The observation ID associated with the score' })
    .exactOptional(),
  datasetRunId: z
    .string()
    .nullable()
    .meta({ description: 'The dataset run ID associated with the score' })
    .exactOptional(),
  name: z.string(),
  source: ScoreSourceSchema,
  timestamp: z.iso.datetime({ offset: true }),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  authorUserId: z.string().nullable().meta({ description: 'The user ID of the author' }),
  comment: z.string().nullable().meta({ description: 'Comment on the score' }),
  metadata: z
    .any()
    .nullable()
    .meta({ description: 'Metadata associated with the score' })
    .exactOptional(),
  configId: z
    .string()
    .nullable()
    .meta({
      description:
        'Reference a score config on a score. When set, config and score name must be equal and value must comply to optionally defined numerical range',
    }),
  queueId: z
    .string()
    .nullable()
    .meta({
      description:
        'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
    }),
  environment: z
    .string()
    .meta({
      description:
        "The environment from which this score originated. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
    }),
})

export type BaseScore = z.infer<typeof BaseScoreSchema>

export const NumericScoreSchema = BaseScoreSchema

export type NumericScore = z.infer<typeof NumericScoreSchema>

export const BooleanScoreSchema = BaseScoreSchema

export type BooleanScore = z.infer<typeof BooleanScoreSchema>

export const CategoricalScoreSchema = BaseScoreSchema

export type CategoricalScore = z.infer<typeof CategoricalScoreSchema>

export const CorrectionScoreSchema = BaseScoreSchema

export type CorrectionScore = z.infer<typeof CorrectionScoreSchema>

export const TextScoreSchema = BaseScoreSchema

export type TextScore = z.infer<typeof TextScoreSchema>

export const ScoreSchema = z.xor([
  z.intersection(z.object({ dataType: z.literal('NUMERIC').exactOptional() }), NumericScoreSchema),
  z.intersection(
    z.object({ dataType: z.literal('CATEGORICAL').exactOptional() }),
    CategoricalScoreSchema,
  ),
  z.intersection(z.object({ dataType: z.literal('BOOLEAN').exactOptional() }), BooleanScoreSchema),
  z.intersection(
    z.object({ dataType: z.literal('CORRECTION').exactOptional() }),
    CorrectionScoreSchema,
  ),
  z.intersection(z.object({ dataType: z.literal('TEXT').exactOptional() }), TextScoreSchema),
])

export type Score = z.infer<typeof ScoreSchema>

export const CreateScoreValueSchema = z
  .xor([z.number(), z.string()])
  .meta({
    description:
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores',
  })

export type CreateScoreValue = z.infer<typeof CreateScoreValueSchema>

export const DatasetSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable().meta({ description: 'Description of the dataset' }),
  metadata: z.any().meta({ description: 'Metadata associated with the dataset' }),
  inputSchema: z
    .any()
    .nullable()
    .meta({ description: 'JSON Schema for validating dataset item inputs' }),
  expectedOutputSchema: z
    .any()
    .nullable()
    .meta({ description: 'JSON Schema for validating dataset item expected outputs' }),
  projectId: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetStatusSchema = z.enum(['ACTIVE', 'ARCHIVED'])

export type DatasetStatus = z.infer<typeof DatasetStatusSchema>

export const DatasetItemMediaReferenceFieldSchema = z.enum(['input', 'expectedOutput', 'metadata'])

export type DatasetItemMediaReferenceField = z.infer<typeof DatasetItemMediaReferenceFieldSchema>

export const DatasetItemMediaReferenceMediaSchema = z.object({
  mediaId: z.string().meta({ description: 'The unique langfuse identifier of the media record' }),
  contentType: z.string().meta({ description: 'The MIME type of the media record' }),
  contentLength: z.int().meta({ description: 'The size of the media record in bytes' }),
  url: z.string().meta({ description: 'The signed download URL of the media record' }),
  urlExpiry: z.string().meta({ description: 'The expiry date and time of the download URL' }),
})

export type DatasetItemMediaReferenceMedia = z.infer<typeof DatasetItemMediaReferenceMediaSchema>

export const DatasetItemMediaReferenceSchema = z.object({
  field: DatasetItemMediaReferenceFieldSchema.meta({
    description: 'The dataset item field containing the reference',
  }),
  referenceString: z
    .string()
    .meta({
      description:
        'The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@`',
    }),
  jsonPath: z
    .string()
    .meta({
      description:
        "JSONPath of the string holding the reference within the field, e.g. `$['image']`",
    }),
  media: DatasetItemMediaReferenceMediaSchema.meta({ description: 'The resolved media record.' }),
})

export type DatasetItemMediaReference = z.infer<typeof DatasetItemMediaReferenceSchema>

export const DatasetItemSchema = z.object({
  id: z.string(),
  status: DatasetStatusSchema,
  input: z.any().meta({ description: 'Input data for the dataset item' }),
  expectedOutput: z.any().meta({ description: 'Expected output for the dataset item' }),
  metadata: z.any().meta({ description: 'Metadata associated with the dataset item' }),
  sourceTraceId: z
    .string()
    .nullable()
    .meta({ description: 'The trace ID that sourced this dataset item' }),
  sourceObservationId: z
    .string()
    .nullable()
    .meta({ description: 'The observation ID that sourced this dataset item' }),
  datasetId: z.string(),
  datasetName: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  version: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in place, so there it stays at the item's first write.",
    })
    .exactOptional(),
  mediaReferences: z
    .array(DatasetItemMediaReferenceSchema)
    .meta({
      description:
        'Resolved Langfuse media references found in input, expectedOutput, and metadata.',
    }),
})

export type DatasetItem = z.infer<typeof DatasetItemSchema>

export const ModelUsageUnitSchema = z
  .enum(['CHARACTERS', 'TOKENS', 'MILLISECONDS', 'SECONDS', 'IMAGES', 'REQUESTS'])
  .meta({ description: 'Unit of usage in Langfuse' })

export type ModelUsageUnit = z.infer<typeof ModelUsageUnitSchema>

export const ModelScopeSchema = z
  .enum(['PROJECT', 'ORGANIZATION', 'LANGFUSE'])
  .meta({
    description:
      'Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions.',
  })

export type ModelScope = z.infer<typeof ModelScopeSchema>

export const ModelPriceSchema = z.object({ price: z.number() })

export type ModelPrice = z.infer<typeof ModelPriceSchema>

export const PricingTierOperatorSchema = z
  .enum(['gt', 'gte', 'lt', 'lte', 'eq', 'neq'])
  .meta({ description: 'Comparison operators for pricing tier conditions' })

export type PricingTierOperator = z.infer<typeof PricingTierOperatorSchema>

export const PricingTierUsageConditionSchema = z
  .object({
    usageDetailPattern: z
      .string()
      .meta({ description: 'Regex pattern matched against usage detail keys.' }),
    operator: PricingTierOperatorSchema,
    value: z
      .number()
      .meta({ description: 'Numeric threshold for the summed matching usage values.' }),
    caseSensitive: z
      .boolean()
      .meta({ description: 'Whether the usage-detail regex is case-sensitive.' }),
  })
  .meta({ description: 'Condition that sums usage details whose keys match a regex.' })

export type PricingTierUsageCondition = z.infer<typeof PricingTierUsageConditionSchema>

export const PricingTierAttributeSourceSchema = z.enum(['model_parameters', 'metadata'])

export type PricingTierAttributeSource = z.infer<typeof PricingTierAttributeSourceSchema>

export const PricingTierAttributeConditionSchema = z
  .object({
    source: PricingTierAttributeSourceSchema.meta({
      description: 'Observation attribute object evaluated by this condition.',
    }),
    key: z.string().meta({ description: 'Exact top-level attribute key.' }),
    operator: z.literal('in').meta({ description: 'Membership operator.' }),
    values: z
      .array(z.string())
      .meta({ description: 'Accepted string attribute values. At least one value is required.' }),
  })
  .meta({
    description:
      'Condition that matches any configured value for a top-level observation attribute.',
  })

export type PricingTierAttributeCondition = z.infer<typeof PricingTierAttributeConditionSchema>

export const PricingTierConditionSchema = z
  .xor([PricingTierUsageConditionSchema, PricingTierAttributeConditionSchema])
  .meta({
    description:
      'Condition for matching a pricing tier against usage details or observation attributes.\n\nUsage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key against one or more string values.',
  })

export type PricingTierCondition = z.infer<typeof PricingTierConditionSchema>

export const PricingTierSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for the pricing tier' }),
    name: z
      .string()
      .meta({
        description:
          'Name of the pricing tier for display and identification purposes.\n\nExamples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier"',
      }),
    isDefault: z
      .boolean()
      .meta({
        description:
          'Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions.\n\nThe default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds.\nIt typically represents the base pricing for standard usage patterns.',
      }),
    priority: z
      .int()
      .meta({
        description:
          'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nThe default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc.\n\nExample ordering:\n- Priority 0: Default tier (no conditions, always matches as fallback)\n- Priority 1: High usage tier (e.g., >200K tokens)\n- Priority 2: Medium usage tier (e.g., >100K tokens)\n\nThis ensures more specific conditions are checked before general ones.',
      }),
    conditions: z
      .array(PricingTierConditionSchema)
      .meta({
        description:
          'Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty conditions array. Conditional tiers should have one or more conditions\nthat define when this tier\'s pricing applies.\n\nMultiple conditions enable complex matching scenarios (e.g., "high input tokens AND low output tokens").',
      }),
    prices: z
      .record(z.string(), z.number())
      .meta({
        description:
          'Prices (USD) by usage type for this tier.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are specified in USD per unit (e.g., per token, per request, per second).\n\nExample: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million output tokens.',
      }),
  })
  .meta({
    description:
      'Pricing tier definition with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes.\nFor example, some providers charge higher rates when context size exceeds certain thresholds or when an accelerated service tier is selected.\n\nHow tier matching works:\n1. Tiers are evaluated in ascending priority order (priority 1 before priority 2, etc.)\n2. The first tier where ALL conditions match is selected\n3. If no conditional tiers match, the default tier is used as a fallback\n4. The default tier has priority 0 and no conditions\n\nWhy priorities matter:\n- Lower priority numbers are evaluated first, allowing you to define specific cases before general ones\n- Example: Priority 1 for "high usage" (>200K tokens), Priority 2 for "medium usage" (>100K tokens), Priority 0 for default\n- Without proper ordering, a less specific condition might match before a more specific one\n\nEvery model must have exactly one default tier to ensure cost calculation always succeeds.',
  })

export type PricingTier = z.infer<typeof PricingTierSchema>

export const ModelSchema = z
  .object({
    id: z.string(),
    modelName: z
      .string()
      .meta({
        description:
          'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
      }),
    matchPattern: z
      .string()
      .meta({
        description:
          'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
      }),
    startDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Apply only to generations which are newer than this ISO date.' }),
    unit: ModelUsageUnitSchema.nullable()
      .meta({ description: 'Unit used by this model.' })
      .exactOptional(),
    inputPrice: z
      .number()
      .nullable()
      .meta({ description: "Deprecated. See 'prices' instead. Price (USD) per input unit" }),
    outputPrice: z
      .number()
      .nullable()
      .meta({ description: "Deprecated. See 'prices' instead. Price (USD) per output unit" }),
    totalPrice: z
      .number()
      .nullable()
      .meta({
        description:
          "Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set.",
      }),
    tokenizerId: z
      .string()
      .nullable()
      .meta({
        description:
          'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
      }),
    tokenizerConfig: z
      .any()
      .meta({
        description:
          'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
      }),
    scope: ModelScopeSchema.meta({
      description:
        'Owner of the model definition. Only `PROJECT` models can be changed through the project models API.',
    }),
    isLangfuseManaged: z
      .boolean()
      .meta({
        description:
          "Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`.",
        deprecated: true,
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the model was created' }),
    prices: z
      .record(z.string(), ModelPriceSchema)
      .meta({
        description:
          "Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations.\n\nThis field shows prices by usage type from the default pricing tier. Maintained for backward compatibility.\nIf the model uses tiered pricing, this field will be populated from the default tier's prices.",
      }),
    pricingTiers: z
      .array(PricingTierSchema)
      .meta({
        description:
          'Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns\nor request attributes (e.g., high-volume usage, large context windows, cached tokens, or service tiers).\n\nEach model must have exactly one default tier (isDefault=true, priority=0) that serves as a fallback.\nAdditional conditional tiers can be defined with specific matching criteria.\n\nIf this array is empty, the model uses legacy flat pricing from the inputPrice/outputPrice/totalPrice fields.',
      }),
  })
  .meta({
    description:
      'Model definition used for calculating USD cost from usage submitted with observations.\n\nModels can have either simple flat pricing or tiered pricing:\n- Flat pricing: Single price per usage type (legacy, but still supported)\n- Tiered pricing: Multiple pricing tiers with conditional matching based on usage patterns or observation attributes\n\nThe pricing tiers approach is recommended for models with usage-based pricing variations.\nWhen using tiered pricing, the flat price fields (inputPrice, outputPrice, prices) are populated\nfrom the default tier for backward compatibility.',
  })

export type Model = z.infer<typeof ModelSchema>

export const PricingTierUsageConditionInputSchema = z
  .object({
    usageDetailPattern: z
      .string()
      .meta({ description: 'Regex pattern matched against usage detail keys.' }),
    operator: PricingTierOperatorSchema,
    value: z
      .number()
      .meta({ description: 'Numeric threshold for the summed matching usage values.' }),
    caseSensitive: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the usage-detail regex is case-sensitive. Defaults to false.' })
      .exactOptional(),
  })
  .meta({ description: 'Input condition that sums usage details whose keys match a regex.' })

export type PricingTierUsageConditionInput = z.infer<typeof PricingTierUsageConditionInputSchema>

export const PricingTierConditionInputSchema = z
  .xor([PricingTierUsageConditionInputSchema, PricingTierAttributeConditionSchema])
  .meta({ description: 'Condition input for matching a pricing tier.' })

export type PricingTierConditionInput = z.infer<typeof PricingTierConditionInputSchema>

export const PricingTierInputSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name of the pricing tier for display and identification purposes.\n\nMust be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context"',
      }),
    isDefault: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether this is the default tier. Exactly one tier per model must be marked as default.\n\nRequirements for default tier:\n- Must have isDefault=true\n- Must have priority=0\n- Must have empty conditions array (conditions=[])\n\nThe default tier acts as a fallback when no conditional tiers match. Defaults to false when omitted.',
      })
      .exactOptional(),
    priority: z
      .int()
      .meta({
        description:
          'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nMust be unique within the model. The default tier must have priority=0.\nConditional tiers should use priority 1, 2, 3, etc. based on their specificity.',
      }),
    conditions: z
      .array(PricingTierConditionInputSchema)
      .meta({
        description:
          "Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty array (conditions=[]).\nConditional tiers should define one or more conditions that specify when this tier's pricing applies.\n\nConditions can compare summed matching usage details to a numeric threshold, or exactly match a top-level model parameter or metadata value.",
      }),
    prices: z
      .record(z.string(), z.number())
      .meta({
        description:
          'Prices (USD) by usage type for this tier. At least one price must be defined.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are in USD per unit (e.g., per token).\n\nExample: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per million output tokens.',
      }),
  })
  .meta({
    description:
      "Input schema for creating a pricing tier. The tier ID will be automatically generated server-side.\n\nWhen creating a model with pricing tiers:\n- Exactly one tier must have isDefault=true (the fallback tier)\n- The default tier must have priority=0 and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nSee PricingTier for detailed information about how tiers work and why they're useful.",
  })

export type PricingTierInput = z.infer<typeof PricingTierInputSchema>

export const MapValueSchema = z.xor([
  z.string().nullable(),
  z.int().nullable(),
  z.float32().nullable(),
  z.boolean().nullable(),
  z.array(z.string()).nullable(),
])

export type MapValue = z.infer<typeof MapValueSchema>

export const ScoreDataTypeSchema = z.enum([
  'NUMERIC',
  'BOOLEAN',
  'CATEGORICAL',
  'CORRECTION',
  'TEXT',
])

export type ScoreDataType = z.infer<typeof ScoreDataTypeSchema>

export const OpenAIUsageSchema = z
  .object({
    promptTokens: z.int().nullable().exactOptional(),
    completionTokens: z.int().nullable().exactOptional(),
    totalTokens: z.int().nullable().exactOptional(),
  })
  .meta({ description: 'Usage interface of OpenAI for improved compatibility.' })

export type OpenAIUsage = z.infer<typeof OpenAIUsageSchema>

export const DeleteDatasetItemResponseSchema = z.object({
  message: z.string().meta({ description: 'Success message after deletion' }),
})

export type DeleteDatasetItemResponse = z.infer<typeof DeleteDatasetItemResponseSchema>

export const CreateDatasetItemRequestSchema = z.object({
  datasetName: z.string(),
  input: z.any().nullable().exactOptional(),
  expectedOutput: z.any().nullable().exactOptional(),
  metadata: z.any().nullable().exactOptional(),
  sourceTraceId: z.string().nullable().exactOptional(),
  sourceObservationId: z.string().nullable().exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({
      description:
        'Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters.',
    })
    .exactOptional(),
  status: DatasetStatusSchema.nullable()
    .meta({ description: 'Defaults to ACTIVE for newly created items' })
    .exactOptional(),
})

export type CreateDatasetItemRequest = z.infer<typeof CreateDatasetItemRequestSchema>

export const PaginatedDatasetItemsSchema = z.object({
  data: z.array(DatasetItemSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedDatasetItems = z.infer<typeof PaginatedDatasetItemsSchema>

export const PaginatedDatasetsSchema = z.object({
  data: z.array(DatasetSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedDatasets = z.infer<typeof PaginatedDatasetsSchema>

export const CreateDatasetRequestSchema = z.object({
  name: z.string(),
  description: z.string().nullable().exactOptional(),
  metadata: z.any().nullable().exactOptional(),
  inputSchema: z
    .any()
    .nullable()
    .meta({
      description:
        'JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema.',
    })
    .exactOptional(),
  expectedOutputSchema: z
    .any()
    .nullable()
    .meta({
      description:
        'JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema.',
    })
    .exactOptional(),
})

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const EvaluatorTypeSchema = z
  .enum(['llm_as_judge', 'code', 'decision_model'])
  .meta({
    description:
      'The evaluator type.\n\nThe public API supports LLM-as-a-judge, code, and decision-model evaluators.',
  })

export type EvaluatorType = z.infer<typeof EvaluatorTypeSchema>

export const CodeEvaluatorSourceCodeLanguageSchema = z
  .enum(['PYTHON', 'TYPESCRIPT'])
  .meta({ description: 'Code evaluator runtime language.' })

export type CodeEvaluatorSourceCodeLanguage = z.infer<typeof CodeEvaluatorSourceCodeLanguageSchema>

export const PromptVariableMappingSourceSchema = z
  .enum([
    'input',
    'output',
    'metadata',
    'tool_calls',
    'expected_output',
    'experiment_item_metadata',
  ])
  .meta({
    description:
      "Source field used to populate a prompt variable.\n\nUse these values when mapping evaluator prompt variables to live data.\n\nSource semantics:\n- `input`: the observation input payload\n- `output`: the observation output payload\n- `metadata`: the observation metadata object. Combine with `jsonPath` when you need one nested field instead of the whole object.\n- `tool_calls`: the tool calls recorded on the observation, as an array of `{id, name, arguments, type, index}` objects in the order the model emitted them. Combine with `jsonPath` (for example `$[*].name`) to select parts of each call.\n- `expected_output`: the experiment item's expected output when the observation belongs to an experiment.\n- `experiment_item_metadata`: the experiment item's metadata when the observation belongs to an experiment.",
  })

export type PromptVariableMappingSource = z.infer<typeof PromptVariableMappingSourceSchema>

export const EvaluatorOutputScoreTypeSchema = z
  .enum(['NUMERIC', 'BOOLEAN', 'CATEGORICAL'])
  .meta({
    description:
      'Structured score type returned by an evaluator.\n\nThis controls the type of score value Langfuse stores for evaluation results:\n- `NUMERIC`: a numeric score such as `0.82`\n- `BOOLEAN`: a boolean score such as `true`\n- `CATEGORICAL`: one or more category labels from a fixed list',
  })

export type EvaluatorOutputScoreType = z.infer<typeof EvaluatorOutputScoreTypeSchema>

export const EvaluatorOutputDefinitionBaseSchema = z.object({
  scoreReasoningInstructions: z
    .string()
    .nullable()
    .meta({
      description: 'Optional instructions for deriving the reasoning returned with the score.',
    })
    .exactOptional(),
  scoreValueInstructions: z
    .string()
    .nullable()
    .meta({ description: 'Optional instructions for deriving the score value.' })
    .exactOptional(),
})

export type EvaluatorOutputDefinitionBase = z.infer<typeof EvaluatorOutputDefinitionBaseSchema>

export const PublicEvaluatorNumericScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorNumericScore = z.infer<typeof PublicEvaluatorNumericScoreSchema>

export const PublicEvaluatorBooleanScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorBooleanScore = z.infer<typeof PublicEvaluatorBooleanScoreSchema>

export const PublicEvaluatorCategoricalScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorCategoricalScore = z.infer<typeof PublicEvaluatorCategoricalScoreSchema>

export const EvaluatorOutputDefinitionSchema = z
  .xor([
    z.intersection(
      z.object({ dataType: z.literal('NUMERIC').exactOptional() }),
      PublicEvaluatorNumericScoreSchema,
    ),
    z.intersection(
      z.object({ dataType: z.literal('BOOLEAN').exactOptional() }),
      PublicEvaluatorBooleanScoreSchema,
    ),
    z.intersection(
      z.object({ dataType: z.literal('CATEGORICAL').exactOptional() }),
      PublicEvaluatorCategoricalScoreSchema,
    ),
  ])
  .meta({
    description:
      'Flat structured output definition used when creating or updating an evaluator.\n\n- `dataType` is required.\n- `scoreReasoningInstructions` and `scoreValueInstructions` are optional instructions.\n- `minValue` and `maxValue` apply only to `NUMERIC` outputs. If both are set, `minValue` must not exceed `maxValue`.\n- `categories` and `shouldAllowMultipleMatches` apply only to `CATEGORICAL` outputs.\n- Do not send `version`; that is an internal storage detail.',
  })

export type EvaluatorOutputDefinition = z.infer<typeof EvaluatorOutputDefinitionSchema>

export const PublicEvaluatorOutputDefinitionSchema = z
  .xor([
    z.intersection(
      z.object({ dataType: z.literal('NUMERIC').exactOptional() }),
      PublicEvaluatorNumericScoreSchema,
    ),
    z.intersection(
      z.object({ dataType: z.literal('BOOLEAN').exactOptional() }),
      PublicEvaluatorBooleanScoreSchema,
    ),
    z.intersection(
      z.object({ dataType: z.literal('CATEGORICAL').exactOptional() }),
      PublicEvaluatorCategoricalScoreSchema,
    ),
  ])
  .meta({
    description:
      'Flat evaluator output definition returned by the public API.\n\nThis response always includes `dataType` and never includes an internal output-definition `version`.\nOptional empty descriptions from legacy definitions are omitted.',
  })

export type PublicEvaluatorOutputDefinition = z.infer<typeof PublicEvaluatorOutputDefinitionSchema>

export const EvaluationRuleStringFilterOperatorSchema = z.enum([
  '=',
  'contains',
  'does not contain',
  'starts with',
  'ends with',
])

export type EvaluationRuleStringFilterOperator = z.infer<
  typeof EvaluationRuleStringFilterOperatorSchema
>

export const EvaluationRuleStringObjectFilterOperatorSchema = z.enum([
  '=',
  'contains',
  'does not contain',
  'starts with',
  'ends with',
  'is set',
  'is not set',
])

export type EvaluationRuleStringObjectFilterOperator = z.infer<
  typeof EvaluationRuleStringObjectFilterOperatorSchema
>

export const EvaluationRuleNumberFilterOperatorSchema = z.enum(['=', '>', '<', '>=', '<='])

export type EvaluationRuleNumberFilterOperator = z.infer<
  typeof EvaluationRuleNumberFilterOperatorSchema
>

export const EvaluationRuleOptionsFilterOperatorSchema = z.enum(['any of', 'none of'])

export type EvaluationRuleOptionsFilterOperator = z.infer<
  typeof EvaluationRuleOptionsFilterOperatorSchema
>

export const EvaluationRuleArrayOptionsFilterOperatorSchema = z.enum([
  'any of',
  'none of',
  'all of',
])

export type EvaluationRuleArrayOptionsFilterOperator = z.infer<
  typeof EvaluationRuleArrayOptionsFilterOperatorSchema
>

export const EvaluationRuleBooleanFilterOperatorSchema = z.enum(['=', '<>'])

export type EvaluationRuleBooleanFilterOperator = z.infer<
  typeof EvaluationRuleBooleanFilterOperatorSchema
>

export const EvaluationRuleNullFilterOperatorSchema = z.enum(['is null', 'is not null'])

export type EvaluationRuleNullFilterOperator = z.infer<
  typeof EvaluationRuleNullFilterOperatorSchema
>

export const DateTimeEvaluationRuleFilterSchema = z.object({
  column: z.string().meta({ description: 'Column to filter on.' }),
  operator: EvaluationRuleNumberFilterOperatorSchema.meta({
    description: 'Comparison operator for datetime values.',
  }),
  value: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Datetime value to compare against.' }),
})

export type DateTimeEvaluationRuleFilter = z.infer<typeof DateTimeEvaluationRuleFilterSchema>

export const StringEvaluationRuleFilterSchema = z.object({
  column: z.string().meta({ description: 'Column to filter on.' }),
  operator: EvaluationRuleStringFilterOperatorSchema,
  value: z.string(),
})

export type StringEvaluationRuleFilter = z.infer<typeof StringEvaluationRuleFilterSchema>

export const NumberEvaluationRuleFilterSchema = z.object({
  column: z.string().meta({ description: 'Column to filter on.' }),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: z.number(),
})

export type NumberEvaluationRuleFilter = z.infer<typeof NumberEvaluationRuleFilterSchema>

export const StringOptionsEvaluationRuleFilterSchema = z.object({
  column: z.string().meta({ description: 'Column to filter on.' }),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: z.array(z.string()).meta({ description: 'One or more allowed string values.' }),
})

export type StringOptionsEvaluationRuleFilter = z.infer<
  typeof StringOptionsEvaluationRuleFilterSchema
>

export const ArrayOptionsEvaluationRuleFilterSchema = z.object({
  column: z.string().meta({ description: 'Column to filter on.' }),
  operator: EvaluationRuleArrayOptionsFilterOperatorSchema,
  value: z.array(z.string()).meta({ description: 'One or more array elements to match.' }),
})

export type ArrayOptionsEvaluationRuleFilter = z.infer<
  typeof ArrayOptionsEvaluationRuleFilterSchema
>

export const StringObjectEvaluationRuleFilterSchema = z.object({
  column: z
    .string()
    .meta({
      description: 'Object-valued column to filter on. Currently only `metadata` is supported.',
    }),
  key: z
    .string()
    .meta({ description: 'Top-level key inside the object-valued column to filter on.' }),
  operator: EvaluationRuleStringObjectFilterOperatorSchema.meta({
    description: 'Use `is set` / `is not set` to filter on key presence.',
  }),
  value: z
    .string()
    .meta({
      description: 'Value to compare against. Ignored for `is set` / `is not set`; send `""`.',
    }),
})

export type StringObjectEvaluationRuleFilter = z.infer<
  typeof StringObjectEvaluationRuleFilterSchema
>

export const NumberObjectEvaluationRuleFilterSchema = z.object({
  column: z.string().meta({ description: 'Object-valued column to filter on.' }),
  key: z.string().meta({ description: 'Key inside the object-valued column to filter on.' }),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: z.number(),
})

export type NumberObjectEvaluationRuleFilter = z.infer<
  typeof NumberObjectEvaluationRuleFilterSchema
>

export const CategoryOptionsEvaluationRuleFilterSchema = z.object({
  column: z.string().meta({ description: 'Object-valued column to filter on.' }),
  key: z.string().meta({ description: 'Key inside the object-valued column to filter on.' }),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: z.array(z.string()),
})

export type CategoryOptionsEvaluationRuleFilter = z.infer<
  typeof CategoryOptionsEvaluationRuleFilterSchema
>

export const BooleanEvaluationRuleFilterSchema = z.object({
  column: z.string().meta({ description: 'Column to filter on.' }),
  operator: EvaluationRuleBooleanFilterOperatorSchema,
  value: z.boolean(),
})

export type BooleanEvaluationRuleFilter = z.infer<typeof BooleanEvaluationRuleFilterSchema>

export const NullEvaluationRuleFilterSchema = z.object({
  column: z
    .string()
    .meta({ description: 'Column to filter on, for example `parentObservationId`.' }),
  operator: EvaluationRuleNullFilterOperatorSchema,
  value: z
    .literal('')
    .meta({
      description: 'Empty-string placeholder. Can be omitted on servers newer than v4.78.0.',
    }),
})

export type NullEvaluationRuleFilter = z.infer<typeof NullEvaluationRuleFilterSchema>

export const PromptVariableMappingInputSchema = z
  .object({
    variable: z
      .string()
      .meta({
        description:
          'Prompt variable name without braces.\n\nExample: for the prompt `Judge {{input}} against {{output}}`, use `input` and `output`.',
      }),
    source: PromptVariableMappingSourceSchema.meta({
      description:
        'Source field that should populate the prompt variable.\n\nAvailable sources are `input`, `output`, `metadata`, `tool_calls`, `expected_output`, and `experiment_item_metadata`.',
    }),
    jsonPath: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional JSONPath selector applied to the selected source before it is passed to the evaluator prompt.\n\nRequirements:\n- Must start with `$`\n- Must be a syntactically valid JSONPath expression\n- Most useful with `source=metadata`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Connects one prompt variable to data from an observation or experiment.\n\nManual mappings are used for `llm_as_judge` evaluators. `code` evaluators use a fixed runtime mapping managed by Langfuse.\n\nHow to build a valid mapping list:\n1. Create the evaluator or fetch it with `GET /evaluators/{id}`.\n2. Read the evaluator `variables` array.\n3. Add exactly one mapping object for each variable in that array.\n4. Use the variable name exactly as returned, without braces such as `{{` or `}}`.\n5. Choose the source field that should populate the variable.\n\n`jsonPath` is optional. Use it only when the selected source is a JSON object and you want to extract one nested field before inserting it into the evaluator prompt.\n\nInvalid, missing, or duplicate mappings return a validation error. Malformed JSONPath expressions are also rejected.',
  })

export type PromptVariableMappingInput = z.infer<typeof PromptVariableMappingInputSchema>

export const PromptVariableMappingReadSchema = z
  .object({
    variable: z.string().meta({ description: 'Prompt variable name without braces.' }),
    source: z
      .string()
      .nullable()
      .meta({
        description:
          'Stored source field populating the variable, or `null` when the mapping is incomplete.',
      }),
    jsonPath: z
      .string()
      .nullable()
      .meta({ description: 'Optional JSONPath selector applied to the selected source.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Connects one prompt variable to source data.\n\n`source` is `null` when the mapping is incomplete.',
  })

export type PromptVariableMappingRead = z.infer<typeof PromptVariableMappingReadSchema>

export const LegacyEvaluationObjectSchema = z
  .enum([
    'trace',
    'span',
    'generation',
    'event',
    'agent',
    'tool',
    'chain',
    'retriever',
    'evaluator',
    'embedding',
    'guardrail',
    'dataset_item',
  ])
  .meta({
    description:
      '**Deprecated:** Legacy Langfuse object kind used by trace and dataset evaluation rules.',
  })

export type LegacyEvaluationObject = z.infer<typeof LegacyEvaluationObjectSchema>

export const LegacyPromptVariableMappingSchema = z
  .object({
    mappingType: z
      .literal('legacy')
      .meta({ description: 'Explicitly marks this as a legacy mapping.' }),
    variable: z.string().meta({ description: 'Prompt variable name without braces.' }),
    langfuseObject: LegacyEvaluationObjectSchema.meta({
      description: 'Legacy object kind selected as the mapping source.',
    }),
    objectName: z
      .string()
      .nullable()
      .meta({
        description:
          'Observation name to match, or `null` when `langfuseObject` is `trace` or `dataset_item`.',
      }),
    source: z.string().meta({ description: 'Field selected from the legacy object.' }),
    jsonPath: z
      .string()
      .nullable()
      .meta({ description: 'Optional JSONPath selector applied to the selected field.' })
      .exactOptional(),
  })
  .meta({
    description:
      '**Deprecated:** Connects one prompt variable to data from a legacy trace or dataset evaluation rule.\n\n`langfuseObject` selects the object kind. `objectName` separately selects a named observation and is `null` for trace and dataset-item mappings.',
  })

export type LegacyPromptVariableMapping = z.infer<typeof LegacyPromptVariableMappingSchema>

export const PromptVariableMappingSchema = z
  .xor([PromptVariableMappingReadSchema, LegacyPromptVariableMappingSchema])
  .meta({ description: 'Connects one prompt variable to source data.' })

export type PromptVariableMapping = z.infer<typeof PromptVariableMappingSchema>

export const EvaluationRuleFilterSchema = z
  .xor([
    z.intersection(
      z.object({ type: z.literal('datetime').exactOptional() }),
      DateTimeEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('string').exactOptional() }),
      StringEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('number').exactOptional() }),
      NumberEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('stringOptions').exactOptional() }),
      StringOptionsEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('categoryOptions').exactOptional() }),
      CategoryOptionsEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('arrayOptions').exactOptional() }),
      ArrayOptionsEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('stringObject').exactOptional() }),
      StringObjectEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('numberObject').exactOptional() }),
      NumberObjectEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('boolean').exactOptional() }),
      BooleanEvaluationRuleFilterSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('null').exactOptional() }),
      NullEvaluationRuleFilterSchema,
    ),
  ])
  .meta({
    description:
      'One filter condition used to decide whether a live-ingested observation should be evaluated.\n\nAll filters must be satisfied for the rule to run. Experiment scope is expressed with filters rather than a separate target field:\n- `isExperimentItemRootSpan = true` limits execution to experiment item roots.\n- `datasetId` limits execution to experiments for the selected datasets. Use dataset IDs from `GET /api/public/v2/datasets`.\n\nPick the filter `type` first, as it determines the required fields and value shape. Use `key` only for object filters such as `metadata`.\n\nOperator quick reference by filter `type`:\n- `string`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`\n- `number`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `datetime`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `stringOptions`: `any of`, `none of`\n- `arrayOptions`: `any of`, `none of`, `all of`\n- `stringObject`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set` (use `is set` / `is not set` for key presence; an empty value for `contains`, `starts with`, or `ends with` is treated as `is set`)\n- `boolean`: `"="`, `"<>"`\n- `null`: `is null`, `is not null`\n\nSupported columns. Each column accepts exactly one filter `type`; sending a column with a different `type` is rejected with `400`.\n- `type`: `stringOptions`, values `SPAN`, `EVENT`, `GENERATION`, `AGENT`, `TOOL`, `CHAIN`, `RETRIEVER`, `EVALUATOR`, `EMBEDDING`, `GUARDRAIL`\n- `name`: `stringOptions`\n- `environment`: `stringOptions`\n- `level`: `stringOptions`, values `DEBUG`, `DEFAULT`, `WARNING`, `ERROR`\n- `version`: `string`\n- `traceName`: `stringOptions`\n- `userId`: `string`\n- `sessionId`: `string`\n- `tags`: `arrayOptions`\n- `metadata`: `stringObject`, requires `key`\n- `isRootObservation`: `boolean`; true when the observation has no parent or is explicitly marked as an application root\n- `parentObservationId`: `null`\n- `experimentId`: `stringOptions`\n- `isExperimentItemRootSpan`: `boolean`\n- `calledToolNames`: `arrayOptions`\n- `toolCalls`: `number`, the number of tool calls on the observation\n- `datasetId`: `stringOptions`. Use dataset `id` values from `GET /api/public/v2/datasets`, not dataset names.',
  })

export type EvaluationRuleFilter = z.infer<typeof EvaluationRuleFilterSchema>

export const EvaluationRuleReadFilterBaseSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'Stored filter type. This is not broken down into separate public response types.',
      }),
    column: z.string(),
    operator: z.string(),
    value: z
      .any()
      .nullable()
      .meta({ description: 'Stored filter value. Its shape depends on the filter type.' })
      .exactOptional(),
  })
  .meta({ description: 'Stored filter returned verbatim by evaluation-rule read endpoints.' })

export type EvaluationRuleReadFilterBase = z.infer<typeof EvaluationRuleReadFilterBaseSchema>

export const EvaluationRuleReadFilterWithKeySchema = EvaluationRuleReadFilterBaseSchema

export type EvaluationRuleReadFilterWithKey = z.infer<typeof EvaluationRuleReadFilterWithKeySchema>

export const EvaluationRuleReadFilterSchema = z
  .xor([EvaluationRuleReadFilterWithKeySchema, EvaluationRuleReadFilterBaseSchema])
  .meta({
    description:
      'Filter returned verbatim by evaluation-rule read endpoints.\n\nFilters with a stored `key` use the keyed shape. All other filters use the base shape. Response filters are intentionally not broken down by their internal `type` value.',
  })

export type EvaluationRuleReadFilter = z.infer<typeof EvaluationRuleReadFilterSchema>

export const PublicApiErrorCodeSchema = z
  .enum([
    'authentication_failed',
    'access_denied',
    'invalid_request',
    'invalid_query',
    'invalid_body',
    'resource_not_found',
    'conflict',
    'rate_limited',
    'method_not_allowed',
    'internal_error',
  ])
  .meta({
    description:
      'Stable machine-readable error code returned by the evaluators and evaluation-rules API.',
  })

export type PublicApiErrorCode = z.infer<typeof PublicApiErrorCodeSchema>

export const PublicApiValidationIssueSchema = z
  .object({
    code: z.string().meta({ description: 'Validator issue code.' }),
    message: z.string().meta({ description: 'Human-readable explanation.' }),
    path: z.array(z.any()).meta({ description: 'Path to the invalid request field.' }),
  })
  .meta({ description: 'One request validation issue.' })

export type PublicApiValidationIssue = z.infer<typeof PublicApiValidationIssueSchema>

export const PublicApiErrorDetailsSchema = z
  .object({
    issues: z
      .array(PublicApiValidationIssueSchema)
      .nullable()
      .meta({ description: 'Validation issues for an invalid request body or query.' })
      .exactOptional(),
    retryAfterSeconds: z
      .int()
      .nullable()
      .meta({ description: 'Number of seconds to wait before retrying a rate-limited request.' })
      .exactOptional(),
    limit: z
      .int()
      .nullable()
      .meta({ description: 'Rate-limit request allowance.' })
      .exactOptional(),
    remaining: z
      .int()
      .nullable()
      .meta({ description: 'Remaining requests in the current rate-limit window.' })
      .exactOptional(),
    resetAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Time when the current rate-limit window resets.' })
      .exactOptional(),
  })
  .meta({ description: 'Optional structured context for validation and rate-limit errors.' })

export type PublicApiErrorDetails = z.infer<typeof PublicApiErrorDetailsSchema>

export const PublicApiErrorSchema = z
  .object({
    message: z.string().meta({ description: 'Human-readable description of the failure.' }),
    code: PublicApiErrorCodeSchema.meta({ description: 'Stable machine-readable error code.' }),
    details: PublicApiErrorDetailsSchema.nullable()
      .meta({ description: 'Optional structured validation or rate-limit context.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Standard error response for the stable evaluators and evaluation-rules API.\n\nUse the HTTP status for the broad failure class and `code` for programmatic handling. `details` is included when field-level validation or retry information is available.',
  })

export type PublicApiError = z.infer<typeof PublicApiErrorSchema>

export const EvaluationRuleEvaluatorAssignmentInputSchema = z.object({
  evaluatorId: z
    .string()
    .meta({
      description:
        "Stable evaluator identifier. The rule automatically uses that evaluator's latest version.",
    }),
  variableMapping: z
    .array(PromptVariableMappingInputSchema)
    .nullable()
    .meta({
      description:
        "Rule-specific prompt-variable mapping.\n\nSet to `null` or omit to inherit the evaluator's latest default mapping. Code evaluators use the fixed runtime mapping and should use `null`.",
    })
    .exactOptional(),
})

export type EvaluationRuleEvaluatorAssignmentInput = z.infer<
  typeof EvaluationRuleEvaluatorAssignmentInputSchema
>

export const EvaluatorAssignmentSchema = z.object({
  evaluatorId: z
    .string()
    .meta({ description: 'Stable identifier of the evaluator associated with this rule.' }),
  variableMapping: z
    .array(PromptVariableMappingSchema)
    .nullable()
    .meta({
      description:
        "Stored rule-specific override, or `null` when the evaluator's latest default mapping is inherited. Legacy mappings are returned as an explicit `legacy` variant.",
    }),
})

export type EvaluatorAssignment = z.infer<typeof EvaluatorAssignmentSchema>

export const CreatorSchema = z
  .object({
    id: z.string().meta({ description: 'User identifier.' }),
    name: z.string().nullable().meta({ description: 'User name, or `null` when unavailable.' }),
  })
  .meta({ description: 'User who created the resource, or `null` when no user can be resolved.' })

export type Creator = z.infer<typeof CreatorSchema>

export const EvaluationRuleSchema = z
  .object({
    id: z.string().meta({ description: 'Stable evaluation-rule identifier.' }),
    name: z
      .string()
      .meta({
        description:
          'Human-readable rule name. This is independent from evaluator names and does not need to be unique.',
      }),
    createdBy: CreatorSchema.nullable().meta({
      description: 'User who created this rule, or `null` when no user can be resolved.',
    }),
    enabled: z.boolean().meta({ description: 'Whether live execution is enabled for this rule.' }),
    sampling: z
      .number()
      .meta({
        description:
          'Fraction of matching observations that should be evaluated.\n\nMust be between `0` and `1`.\n- `1` evaluates every matching observation.\n- `0.25` evaluates approximately 25% of matching observations.',
      }),
    filter: z
      .array(EvaluationRuleReadFilterSchema)
      .meta({
        description:
          'List of stored filter conditions returned verbatim. Filters with a `key` use the keyed response shape; all others use the base shape. These response shapes are not broken down by internal filter type. An empty list matches every incoming object.',
      }),
    evaluatorAssignments: z
      .array(EvaluatorAssignmentSchema)
      .meta({ description: 'Evaluators attached to this rule in deterministic assignment order.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the evaluation rule was created.' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the evaluation rule was last updated.' }),
  })
  .meta({
    description:
      'Live evaluation rule for incoming observations.\n\nA rule determines which evaluators should be used, which observations should trigger scoring, how often scoring should run, and which observation fields should populate prompt variables.',
  })

export type EvaluationRule = z.infer<typeof EvaluationRuleSchema>

export const CreateEvaluationRuleRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Human-readable rule name. Names are not identifiers and do not need to be unique.',
    }),
  enabled: z
    .boolean()
    .meta({
      description:
        'Whether live execution should start immediately. Enabled rules require at least one evaluator assignment.',
    }),
  sampling: z
    .number()
    .nullable()
    .meta({
      description:
        'Fraction of matching observations to evaluate. Omit this field to use the default of `1`, which evaluates every match. `null` is not accepted.',
    })
    .exactOptional(),
  filter: z
    .array(EvaluationRuleFilterSchema)
    .nullable()
    .meta({
      description:
        'Conditions used to select observations. Defaults to an empty list, which matches every incoming observation.',
    })
    .exactOptional(),
  evaluatorAssignments: z
    .array(EvaluationRuleEvaluatorAssignmentInputSchema)
    .meta({
      description:
        'Evaluators to attach to this rule. Disabled rules may use an empty list as a draft.',
    }),
})

export type CreateEvaluationRuleRequest = z.infer<typeof CreateEvaluationRuleRequestSchema>

export const UpdateEvaluationRuleRequestSchema = z
  .object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'New human-readable rule name.' })
      .exactOptional(),
    enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'New desired live-execution state.' })
      .exactOptional(),
    sampling: z
      .number()
      .nullable()
      .meta({
        description:
          'New fraction of matching observations to evaluate. Omit to keep the current value.',
      })
      .exactOptional(),
    filter: z
      .array(EvaluationRuleFilterSchema)
      .nullable()
      .meta({
        description:
          'Complete replacement filter list. An empty list matches every incoming observation.',
      })
      .exactOptional(),
    evaluatorAssignments: z
      .array(EvaluationRuleEvaluatorAssignmentInputSchema)
      .nullable()
      .meta({
        description: 'Complete replacement assignment list. An empty list disables the rule.',
      })
      .exactOptional(),
  })
  .meta({ description: 'At least one field must be provided.' })

export type UpdateEvaluationRuleRequest = z.infer<typeof UpdateEvaluationRuleRequestSchema>

export const UtilsCursorMetaResponseSchema = z
  .object({
    cursor: z
      .string()
      .nullable()
      .meta({ description: 'Opaque cursor for the next page. Omitted when there is no next page.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for cursor-based pagination.' })

export type UtilsCursorMetaResponse = z.infer<typeof UtilsCursorMetaResponseSchema>

export const CursorMetaSchema = UtilsCursorMetaResponseSchema.meta({
  description: 'Cursor pagination metadata.',
})

export type CursorMeta = z.infer<typeof CursorMetaSchema>

export const EvaluationRulesPageSchema = z.object({
  data: z.array(EvaluationRuleSchema).meta({ description: 'Evaluation rules for this page.' }),
  meta: CursorMetaSchema.meta({ description: 'Cursor pagination metadata.' }),
})

export type EvaluationRulesPage = z.infer<typeof EvaluationRulesPageSchema>

export const DeletedEvaluationRuleSchema = z
  .object({ id: z.string().meta({ description: 'Identifier of the deleted evaluation rule.' }) })
  .meta({ description: 'Confirmation returned after successful evaluation-rule deletion.' })

export type DeletedEvaluationRule = z.infer<typeof DeletedEvaluationRuleSchema>

export const EvaluatorModelConfigSchema = z
  .object({
    provider: z
      .string()
      .meta({
        description:
          'Provider identifier, for example `openai` or `anthropic`.\n\nTo discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values.',
      }),
    model: z
      .string()
      .meta({
        description: 'Model identifier exposed by the provider, for example `gpt-4.1-mini`.',
      }),
  })
  .meta({
    description:
      "Explicit model configuration for an evaluator.\n\nIf the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model.\nIf provided, the model must be available to the project when the evaluator or evaluation rule is enabled.",
  })

export type EvaluatorModelConfig = z.infer<typeof EvaluatorModelConfigSchema>

export const EvaluatorChatMessageRoleSchema = z
  .enum(['system', 'user', 'assistant'])
  .meta({ description: 'Role of an evaluator prompt message.' })

export type EvaluatorChatMessageRole = z.infer<typeof EvaluatorChatMessageRoleSchema>

export const EvaluatorChatMessageSchema = z
  .object({
    role: EvaluatorChatMessageRoleSchema,
    content: z
      .string()
      .meta({ description: 'Message content. Evaluator variables use `{{variable}}` syntax.' }),
  })
  .meta({ description: 'One chat message in an evaluator prompt.' })

export type EvaluatorChatMessage = z.infer<typeof EvaluatorChatMessageSchema>

export const EvaluatorChatPromptSchema = z
  .array(EvaluatorChatMessageSchema)
  .meta({
    description:
      'An ordered list of chat messages. A system message is only allowed as the first message.',
  })

export type EvaluatorChatPrompt = z.infer<typeof EvaluatorChatPromptSchema>

export const EvaluatorChatPromptInputSchema = z
  .xor([z.string(), EvaluatorChatPromptSchema])
  .meta({ description: 'A user prompt string shortcut, or an ordered list of chat messages.' })

export type EvaluatorChatPromptInput = z.infer<typeof EvaluatorChatPromptInputSchema>

export const EvaluatorVersionBaseSchema = z.object({
  id: z.string().meta({ description: 'Stable identifier of this evaluator version.' }),
  version: z.int().meta({ description: 'Monotonically increasing evaluator version number.' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when this evaluator version was created.' }),
  createdBy: CreatorSchema.nullable().meta({
    description: 'User who created this version, or `null` when no user can be resolved.',
  }),
})

export type EvaluatorVersionBase = z.infer<typeof EvaluatorVersionBaseSchema>

export const LlmAsJudgeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type LlmAsJudgeEvaluatorVersion = z.infer<typeof LlmAsJudgeEvaluatorVersionSchema>

export const CodeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type CodeEvaluatorVersion = z.infer<typeof CodeEvaluatorVersionSchema>

export const DecisionModelEntrySchema = z
  .xor([z.string(), z.any(), z.array(z.any()), z.number(), z.boolean()])
  .meta({
    description:
      'Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions.',
  })

export type DecisionModelEntry = z.infer<typeof DecisionModelEntrySchema>

export const DecisionModelChoiceCriterionSchema = z
  .object({
    value: z
      .string()
      .meta({
        description:
          'Answer value stored as the categorical score value. Must be unique within the question.',
      }),
    description: DecisionModelEntrySchema.nullable()
      .meta({ description: 'Optional description of when this answer applies.' })
      .exactOptional(),
  })
  .meta({ description: 'One allowed answer of a `choice` question.' })

export type DecisionModelChoiceCriterion = z.infer<typeof DecisionModelChoiceCriterionSchema>

export const DecisionModelScoreCriterionSchema = z
  .object({
    description: DecisionModelEntrySchema.meta({ description: 'Description of this level.' }),
  })
  .meta({ description: 'One level of a `score` question, ordered from lowest to highest.' })

export type DecisionModelScoreCriterion = z.infer<typeof DecisionModelScoreCriterionSchema>

export const DecisionModelBooleanCriterionSchema = z
  .object({
    description: DecisionModelEntrySchema.meta({
      description: 'Description of when this answer applies.',
    }),
  })
  .meta({ description: 'One answer of a `boolean` question.' })

export type DecisionModelBooleanCriterion = z.infer<typeof DecisionModelBooleanCriterionSchema>

export const DecisionModelBooleanCriteriaSchema = z
  .object({
    true: DecisionModelBooleanCriterionSchema.nullable()
      .meta({ description: 'When the statement is true.' })
      .exactOptional(),
    false: DecisionModelBooleanCriterionSchema.nullable()
      .meta({ description: 'When the statement is false.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies.',
  })

export type DecisionModelBooleanCriteria = z.infer<typeof DecisionModelBooleanCriteriaSchema>

export const DecisionModelChoiceQuestionSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: z
      .string()
      .meta({
        description:
          'Name of the score this question produces. Must be unique within the evaluator.',
      }),
    instructions: DecisionModelEntrySchema.meta({
      description:
        'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
    }),
    criteria: z
      .array(DecisionModelChoiceCriterionSchema)
      .meta({ description: 'The allowed answers. Between 2 and 255, with unique values.' }),
  })
  .meta({ description: 'Pick one of a fixed list of options. Produces a categorical score.' })

export type DecisionModelChoiceQuestion = z.infer<typeof DecisionModelChoiceQuestionSchema>

export const DecisionModelScoreQuestionSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: z
      .string()
      .meta({
        description:
          'Name of the score this question produces. Must be unique within the evaluator.',
      }),
    instructions: DecisionModelEntrySchema.meta({
      description:
        'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
    }),
    criteria: z
      .array(DecisionModelScoreCriterionSchema)
      .meta({
        description: 'The levels of the scale. Between 2 and 10, ordered from lowest to highest.',
      }),
  })
  .meta({ description: 'Rate on an ordered scale. Produces a numeric score.' })

export type DecisionModelScoreQuestion = z.infer<typeof DecisionModelScoreQuestionSchema>

export const DecisionModelBooleanQuestionSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: z
      .string()
      .meta({
        description:
          'Name of the score this question produces. Must be unique within the evaluator.',
      }),
    instructions: DecisionModelEntrySchema.meta({
      description:
        'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
    }),
    criteria: DecisionModelBooleanCriteriaSchema.nullable()
      .meta({
        description: 'Optional descriptions of when the statement is true and when it is false.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true.',
  })

export type DecisionModelBooleanQuestion = z.infer<typeof DecisionModelBooleanQuestionSchema>

export const DecisionModelQuestionSchema = z
  .xor([
    z.intersection(
      z.object({ type: z.literal('choice').exactOptional() }),
      DecisionModelChoiceQuestionSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('score').exactOptional() }),
      DecisionModelScoreQuestionSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('boolean').exactOptional() }),
      DecisionModelBooleanQuestionSchema,
    ),
  ])
  .meta({
    description:
      'One typed question answered by a decision-model evaluator. Each question produces one score.',
  })

export type DecisionModelQuestion = z.infer<typeof DecisionModelQuestionSchema>

export const DecisionModelEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type DecisionModelEvaluatorVersion = z.infer<typeof DecisionModelEvaluatorVersionSchema>

export const EvaluatorVersionSchema = z.xor([
  z.intersection(
    z.object({ type: z.literal('llm_as_judge').exactOptional() }),
    LlmAsJudgeEvaluatorVersionSchema,
  ),
  z.intersection(z.object({ type: z.literal('code').exactOptional() }), CodeEvaluatorVersionSchema),
  z.intersection(
    z.object({ type: z.literal('decision_model').exactOptional() }),
    DecisionModelEvaluatorVersionSchema,
  ),
])

export type EvaluatorVersion = z.infer<typeof EvaluatorVersionSchema>

export const EvaluationRuleAssignmentSchema = z
  .object({
    evaluationRuleId: z
      .string()
      .meta({ description: 'Stable identifier of the assigned evaluation rule.' }),
    variableMappingOverride: z
      .array(PromptVariableMappingSchema)
      .nullable()
      .meta({
        description:
          "Rule-specific variable mapping override. Omitted when the evaluator's latest default mapping is inherited. Legacy mappings use the explicit `legacy` variant.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Evaluation-rule assignment associated with this evaluator.' })

export type EvaluationRuleAssignment = z.infer<typeof EvaluationRuleAssignmentSchema>

export const EvaluatorStatusSchema = z
  .enum(['active', 'paused'])
  .meta({
    description:
      'Effective evaluator runtime status.\n\n- `active`: the evaluator can run.\n- `paused`: Langfuse paused execution until the underlying issue is resolved.',
  })

export type EvaluatorStatus = z.infer<typeof EvaluatorStatusSchema>

export const EvaluatorBaseSchema = z.object({
  id: z.string().meta({ description: 'Stable identifier of this evaluator across all versions.' }),
  name: z
    .string()
    .meta({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Optional human-readable evaluator description.' }),
  createdBy: CreatorSchema.nullable().meta({
    description: 'User who created this evaluator, or `null` when no user can be resolved.',
  }),
  status: EvaluatorStatusSchema.meta({
    description: 'Effective evaluator status after Langfuse validates its runtime configuration.',
  }),
  pausedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Timestamp when the evaluator was paused, otherwise `null`.' }),
  pausedReason: z
    .string()
    .nullable()
    .meta({ description: 'Machine-readable reason when `status=paused`, otherwise `null`.' }),
  pausedMessage: z
    .string()
    .nullable()
    .meta({ description: 'Human-readable explanation when `status=paused`, otherwise `null`.' }),
  evaluationRuleAssignments: z
    .array(EvaluationRuleAssignmentSchema)
    .meta({
      description:
        'All modern and legacy evaluation-rule assignments in newest-assignment-first order. Rule-specific mappings are exposed as `variableMappingOverride`; inherited defaults are omitted.',
    }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the evaluator was created.' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the evaluator was last updated.' }),
  versionId: z.string().meta({ description: 'Stable identifier of the latest evaluator version.' }),
  version: z
    .int()
    .meta({ description: 'Monotonically increasing latest evaluator version number.' }),
  versionCreatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the latest evaluator version was created.' }),
  versionCreatedBy: CreatorSchema.nullable().meta({
    description:
      'User who created the latest evaluator version, or `null` when no user can be resolved.',
  }),
})

export type EvaluatorBase = z.infer<typeof EvaluatorBaseSchema>

export const LlmAsJudgeEvaluatorSchema = EvaluatorBaseSchema

export type LlmAsJudgeEvaluator = z.infer<typeof LlmAsJudgeEvaluatorSchema>

export const CodeEvaluatorSchema = EvaluatorBaseSchema

export type CodeEvaluator = z.infer<typeof CodeEvaluatorSchema>

export const DecisionModelEvaluatorSchema = EvaluatorBaseSchema

export type DecisionModelEvaluator = z.infer<typeof DecisionModelEvaluatorSchema>

export const EvaluatorSchema = z
  .xor([
    z.intersection(
      z.object({ type: z.literal('llm_as_judge').exactOptional() }),
      LlmAsJudgeEvaluatorSchema,
    ),
    z.intersection(z.object({ type: z.literal('code').exactOptional() }), CodeEvaluatorSchema),
    z.intersection(
      z.object({ type: z.literal('decision_model').exactOptional() }),
      DecisionModelEvaluatorSchema,
    ),
  ])
  .meta({
    description:
      'One evaluator that can be used for scoring.\n\nAn evaluator describes **how** to score data. Associated evaluation rules describe **which** live objects should be evaluated.',
  })

export type Evaluator = z.infer<typeof EvaluatorSchema>

export const CreateLlmAsJudgeEvaluatorRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Optional human-readable evaluator description.' })
    .exactOptional(),
  type: z.literal('llm_as_judge').meta({ description: 'Evaluator type.' }),
  prompt: EvaluatorChatPromptInputSchema.meta({
    description: 'User prompt string shortcut or an ordered list of chat messages.',
  }),
  modelConfig: EvaluatorModelConfigSchema.nullable()
    .meta({
      description:
        "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
    })
    .exactOptional(),
  variableMapping: z
    .array(PromptVariableMappingInputSchema)
    .nullable()
    .meta({
      description: 'Default prompt-variable mapping, or `null` when no default is configured.',
    })
    .exactOptional(),
  outputDefinition: EvaluatorOutputDefinitionSchema.meta({
    description:
      'Structured output schema returned by this evaluator. Do not include an internal persistence version.',
  }),
})

export type CreateLlmAsJudgeEvaluatorRequest = z.infer<
  typeof CreateLlmAsJudgeEvaluatorRequestSchema
>

export const CreateCodeEvaluatorRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Optional human-readable evaluator description.' })
    .exactOptional(),
  type: z.literal('code').meta({ description: 'Evaluator type.' }),
  sourceCode: z
    .string()
    .meta({ description: 'Source code executed for each matched observation.' }),
  sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema.meta({
    description: 'Runtime language used to execute the source code.',
  }),
})

export type CreateCodeEvaluatorRequest = z.infer<typeof CreateCodeEvaluatorRequestSchema>

export const CreateDecisionModelEvaluatorRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Optional human-readable evaluator description.' })
    .exactOptional(),
  type: z.literal('decision_model').meta({ description: 'Evaluator type.' }),
  questions: z
    .array(DecisionModelQuestionSchema)
    .meta({
      description: 'Between 1 and 50 typed questions. Question ids and score names must be unique.',
    }),
  modelConfig: EvaluatorModelConfigSchema.meta({
    description:
      'Decision-model connection and model. Required.\n\nThe provider must be a decision-model connection of the project. Call `GET /api/public/llm-connections` to discover available providers.',
  }),
  variableMapping: z
    .array(PromptVariableMappingInputSchema)
    .meta({
      description:
        'At least one mapping from observation data to a state key. Each `variable` is a state key that starts with a letter or underscore and contains only letters, digits, and underscores.',
    }),
})

export type CreateDecisionModelEvaluatorRequest = z.infer<
  typeof CreateDecisionModelEvaluatorRequestSchema
>

export const CreateEvaluatorRequestSchema = z
  .xor([
    z.intersection(
      z.object({ type: z.literal('llm_as_judge').exactOptional() }),
      CreateLlmAsJudgeEvaluatorRequestSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('code').exactOptional() }),
      CreateCodeEvaluatorRequestSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('decision_model').exactOptional() }),
      CreateDecisionModelEvaluatorRequestSchema,
    ),
  ])
  .meta({
    description:
      'Initial evaluator definition with metadata and definition fields at the same level. The returned evaluator starts at version `1`.',
  })

export type CreateEvaluatorRequest = z.infer<typeof CreateEvaluatorRequestSchema>

export const UpdateEvaluatorMetadataRequestSchema = z
  .object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'New human-readable evaluator name.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'New description. Set to `null` to clear it.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata-only update. At least one field must be provided.' })

export type UpdateEvaluatorMetadataRequest = z.infer<typeof UpdateEvaluatorMetadataRequestSchema>

export const UpdateLlmAsJudgeEvaluatorRequestSchema = z.object({
  name: z
    .string()
    .nullable()
    .meta({ description: 'New human-readable evaluator name.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'New description. Set to `null` to clear it.' })
    .exactOptional(),
  type: z
    .literal('llm_as_judge')
    .meta({ description: 'Evaluator type. The type of an existing evaluator cannot change.' }),
  prompt: EvaluatorChatPromptInputSchema.meta({
    description: 'Complete replacement user prompt string or an ordered list of chat messages.',
  }),
  modelConfig: EvaluatorModelConfigSchema.nullable()
    .meta({
      description:
        "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
    })
    .exactOptional(),
  variableMapping: z
    .array(PromptVariableMappingInputSchema)
    .nullable()
    .meta({
      description:
        'Complete replacement default variable mapping, or `null` when no default is configured.',
    })
    .exactOptional(),
  outputDefinition: EvaluatorOutputDefinitionSchema.meta({
    description:
      'Complete replacement output schema. Do not include an internal persistence version.',
  }),
})

export type UpdateLlmAsJudgeEvaluatorRequest = z.infer<
  typeof UpdateLlmAsJudgeEvaluatorRequestSchema
>

export const UpdateCodeEvaluatorRequestSchema = z.object({
  name: z
    .string()
    .nullable()
    .meta({ description: 'New human-readable evaluator name.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'New description. Set to `null` to clear it.' })
    .exactOptional(),
  type: z
    .literal('code')
    .meta({ description: 'Evaluator type. The type of an existing evaluator cannot change.' }),
  sourceCode: z.string().meta({ description: 'Complete replacement source code.' }),
  sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema.meta({
    description: 'Runtime language used to execute the source code.',
  }),
})

export type UpdateCodeEvaluatorRequest = z.infer<typeof UpdateCodeEvaluatorRequestSchema>

export const UpdateDecisionModelEvaluatorRequestSchema = z.object({
  name: z
    .string()
    .nullable()
    .meta({ description: 'New human-readable evaluator name.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'New description. Set to `null` to clear it.' })
    .exactOptional(),
  type: z
    .literal('decision_model')
    .meta({ description: 'Evaluator type. The type of an existing evaluator cannot change.' }),
  questions: z
    .array(DecisionModelQuestionSchema)
    .meta({ description: 'Complete replacement list of typed questions.' }),
  modelConfig: EvaluatorModelConfigSchema.meta({
    description: 'Decision-model connection and model. Required.',
  }),
  variableMapping: z
    .array(PromptVariableMappingInputSchema)
    .meta({ description: 'Complete replacement mapping from observation data to state keys.' }),
})

export type UpdateDecisionModelEvaluatorRequest = z.infer<
  typeof UpdateDecisionModelEvaluatorRequestSchema
>

export const UpdateEvaluatorRequestSchema = z
  .xor([
    UpdateEvaluatorMetadataRequestSchema,
    UpdateLlmAsJudgeEvaluatorRequestSchema,
    UpdateCodeEvaluatorRequestSchema,
    UpdateDecisionModelEvaluatorRequestSchema,
  ])
  .meta({
    description:
      'Metadata-only update or complete flattened definition replacement. At least one field must be provided.',
  })

export type UpdateEvaluatorRequest = z.infer<typeof UpdateEvaluatorRequestSchema>

export const EvaluatorsPageSchema = z.object({
  data: z.array(EvaluatorSchema).meta({ description: 'Evaluators for this page.' }),
  meta: CursorMetaSchema.meta({ description: 'Cursor pagination metadata.' }),
})

export type EvaluatorsPage = z.infer<typeof EvaluatorsPageSchema>

export const EvaluatorVersionsPageSchema = z.object({
  data: z
    .array(EvaluatorVersionSchema)
    .meta({ description: 'Evaluator versions for this page in newest-first order.' }),
  meta: CursorMetaSchema.meta({ description: 'Cursor pagination metadata.' }),
})

export type EvaluatorVersionsPage = z.infer<typeof EvaluatorVersionsPageSchema>

export const DeletedEvaluatorSchema = z
  .object({ id: z.string().meta({ description: 'Identifier of the deleted evaluator.' }) })
  .meta({ description: 'Confirmation returned after successful evaluator deletion.' })

export type DeletedEvaluator = z.infer<typeof DeletedEvaluatorSchema>

export const ScoreSubjectTraceV3Schema = z.object({
  id: z.string().meta({ description: 'The trace ID.' }),
})

export type ScoreSubjectTraceV3 = z.infer<typeof ScoreSubjectTraceV3Schema>

export const ScoreSubjectObservationV3Schema = z.object({
  id: z.string().meta({ description: 'The observation ID.' }),
  traceId: z
    .string()
    .nullable()
    .meta({ description: 'The parent trace ID, if available.' })
    .exactOptional(),
})

export type ScoreSubjectObservationV3 = z.infer<typeof ScoreSubjectObservationV3Schema>

export const ScoreSubjectSessionV3Schema = z.object({
  id: z.string().meta({ description: 'The session ID.' }),
})

export type ScoreSubjectSessionV3 = z.infer<typeof ScoreSubjectSessionV3Schema>

export const ScoreSubjectExperimentV3Schema = z.object({
  id: z.string().meta({ description: 'The dataset run ID (experiment ID).' }),
})

export type ScoreSubjectExperimentV3 = z.infer<typeof ScoreSubjectExperimentV3Schema>

export const ScoreSubjectV3Schema = z
  .xor([
    z.intersection(
      z.object({ kind: z.literal('trace').exactOptional() }),
      ScoreSubjectTraceV3Schema,
    ),
    z.intersection(
      z.object({ kind: z.literal('observation').exactOptional() }),
      ScoreSubjectObservationV3Schema,
    ),
    z.intersection(
      z.object({ kind: z.literal('session').exactOptional() }),
      ScoreSubjectSessionV3Schema,
    ),
    z.intersection(
      z.object({ kind: z.literal('experiment').exactOptional() }),
      ScoreSubjectExperimentV3Schema,
    ),
  ])
  .meta({
    description:
      'A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment.',
  })

export type ScoreSubjectV3 = z.infer<typeof ScoreSubjectV3Schema>

export const BaseScoreV3Schema = z.object({
  id: z.string(),
  projectId: z.string(),
  name: z.string(),
  source: ScoreSourceSchema,
  timestamp: z.iso.datetime({ offset: true }),
  environment: z
    .string()
    .meta({ description: 'The environment from which this score originated.' }),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  comment: z
    .string()
    .nullable()
    .meta({
      description:
        'Optional comment attached to the score. Present when "details" is included in the fields parameter.',
    })
    .exactOptional(),
  configId: z
    .string()
    .nullable()
    .meta({
      description:
        'The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter.',
    })
    .exactOptional(),
  metadata: z
    .any()
    .nullable()
    .meta({
      description:
        'Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter.',
    })
    .exactOptional(),
  authorUserId: z
    .string()
    .nullable()
    .meta({
      description:
        'The user who created this score, if available. Present when "annotation" is included in the fields parameter.',
    })
    .exactOptional(),
  queueId: z
    .string()
    .nullable()
    .meta({
      description:
        'The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter.',
    })
    .exactOptional(),
  subject: ScoreSubjectV3Schema.nullable()
    .meta({
      description:
        'The entity this score is attached to (trace, observation, session, or experiment). Present when "subject" is included in the fields parameter.',
    })
    .exactOptional(),
})

export type BaseScoreV3 = z.infer<typeof BaseScoreV3Schema>

export const NumericScoreV3Schema = BaseScoreV3Schema

export type NumericScoreV3 = z.infer<typeof NumericScoreV3Schema>

export const BooleanScoreV3Schema = BaseScoreV3Schema

export type BooleanScoreV3 = z.infer<typeof BooleanScoreV3Schema>

export const CategoricalScoreV3Schema = BaseScoreV3Schema

export type CategoricalScoreV3 = z.infer<typeof CategoricalScoreV3Schema>

export const TextScoreV3Schema = BaseScoreV3Schema

export type TextScoreV3 = z.infer<typeof TextScoreV3Schema>

export const CorrectionScoreV3Schema = BaseScoreV3Schema

export type CorrectionScoreV3 = z.infer<typeof CorrectionScoreV3Schema>

export const ScoreV3Schema = z.xor([
  z.intersection(
    z.object({ dataType: z.literal('NUMERIC').exactOptional() }),
    NumericScoreV3Schema,
  ),
  z.intersection(
    z.object({ dataType: z.literal('BOOLEAN').exactOptional() }),
    BooleanScoreV3Schema,
  ),
  z.intersection(
    z.object({ dataType: z.literal('CATEGORICAL').exactOptional() }),
    CategoricalScoreV3Schema,
  ),
  z.intersection(z.object({ dataType: z.literal('TEXT').exactOptional() }), TextScoreV3Schema),
  z.intersection(
    z.object({ dataType: z.literal('CORRECTION').exactOptional() }),
    CorrectionScoreV3Schema,
  ),
])

export type ScoreV3 = z.infer<typeof ScoreV3Schema>

export const ExperimentSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Start of the experiment, i.e. the earliest event within the\nrequested time range. Clipped to `fromStartTime` when the\nexperiment started before the requested range.',
    }),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'End of the experiment, i.e. the latest event end within the\nrequested time range.',
    }),
  itemCount: z
    .int()
    .meta({ description: 'Number of experiment items within the requested time range.' }),
  datasetId: z
    .string()
    .nullable()
    .meta({ description: 'Null when the experiment is not associated with a dataset.' }),
  metadata: z
    .any()
    .nullable()
    .meta({ description: 'Included only when `fields=metadata` is requested.' })
    .exactOptional(),
  scores: z
    .array(ScoreV3Schema)
    .nullable()
    .meta({
      description:
        'Included only when `fields=scores` is requested. Contains scores directly attached to the experiment.',
    })
    .exactOptional(),
})

export type Experiment = z.infer<typeof ExperimentSchema>

export const ExperimentsResponseMetaSchema = UtilsCursorMetaResponseSchema.meta({
  description: 'Metadata for cursor-based pagination.',
})

export type ExperimentsResponseMeta = z.infer<typeof ExperimentsResponseMetaSchema>

export const ExperimentsResponseSchema = z.object({
  data: z.array(ExperimentSchema),
  meta: ExperimentsResponseMetaSchema,
})

export type ExperimentsResponse = z.infer<typeof ExperimentsResponseSchema>

export const ExperimentItemSchema = z.object({
  id: z.string(),
  traceId: z.string(),
  startTime: z.iso.datetime({ offset: true }),
  endTime: z.iso.datetime({ offset: true }).nullable(),
  level: ObservationLevelSchema,
  environment: z.string(),
  experimentId: z.string(),
  experimentName: z.string(),
  experimentItemId: z.string(),
  experimentDatasetId: z
    .string()
    .nullable()
    .meta({ description: 'Included when `fields=dataset` is requested.' })
    .exactOptional(),
  experimentItemVersion: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Included when `fields=dataset` is requested.' })
    .exactOptional(),
  input: z
    .any()
    .nullable()
    .meta({ description: 'Included when `fields=io` is requested.' })
    .exactOptional(),
  output: z
    .any()
    .nullable()
    .meta({ description: 'Included when `fields=io` is requested.' })
    .exactOptional(),
  expectedOutput: z
    .any()
    .nullable()
    .meta({ description: 'Included when `fields=io` is requested.' })
    .exactOptional(),
  metadata: z
    .any()
    .nullable()
    .meta({ description: 'Included when `fields=metadata` is requested.' })
    .exactOptional(),
  experimentItemMetadata: z
    .any()
    .nullable()
    .meta({ description: 'Included when `fields=itemMetadata` is requested.' })
    .exactOptional(),
  experimentMetadata: z
    .any()
    .nullable()
    .meta({ description: 'Included when `fields=experimentMetadata` is requested.' })
    .exactOptional(),
  experimentDescription: z
    .string()
    .nullable()
    .meta({ description: 'Included when `fields=experimentMetadata` is requested.' })
    .exactOptional(),
  scores: z
    .array(ScoreV3Schema)
    .nullable()
    .meta({
      description:
        'Included only when `fields=scores` is requested. Contains item and trace scores only; experiment-level scores are returned by the experiments endpoint.',
    })
    .exactOptional(),
})

export type ExperimentItem = z.infer<typeof ExperimentItemSchema>

export const ExperimentItemsResponseSchema = z.object({
  data: z.array(ExperimentItemSchema),
  meta: ExperimentsResponseMetaSchema,
})

export type ExperimentItemsResponse = z.infer<typeof ExperimentItemsResponseSchema>

export const FeedbackTargetTypeSchema = z.enum([
  'skill',
  'mcp-tool',
  'cli',
  'docs',
  'public-api',
  'other',
])

export type FeedbackTargetType = z.infer<typeof FeedbackTargetTypeSchema>

export const SubmitFeedbackRequestSchema = z.object({
  targetType: FeedbackTargetTypeSchema.meta({
    description: 'Category of the thing the feedback is about.',
  }),
  target: z
    .string()
    .meta({
      description:
        "The specific instance within targetType: the skill name, MCP tool name, CLI command, API endpoint path, or docs page path (e.g. 'queryMetrics', '/docs/mcp'). An identifier, not a sentence. Must be between 1 and 200 characters.",
    }),
  feedback: z
    .string()
    .meta({
      description:
        'Concise feedback text approved by the user. Must be between 1 and 3000 characters.',
    }),
  goal: z
    .string()
    .nullable()
    .meta({
      description:
        'Optional user-approved goal or use case they were trying to achieve. Must be between 1 and 1500 characters when provided. Do not include secrets, customer data, trace payloads, or broad unrelated context.',
    })
    .exactOptional(),
  referenceUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'Optional HTTP(S) reference URL. Langfuse stores it as text for triage and does not fetch it.',
    })
    .exactOptional(),
})

export type SubmitFeedbackRequest = z.infer<typeof SubmitFeedbackRequestSchema>

export const SubmitFeedbackResponseSchema = z.object({
  id: z.string().meta({ description: 'Correlation ID for the submitted feedback.' }),
})

export type SubmitFeedbackResponse = z.infer<typeof SubmitFeedbackResponseSchema>

export const HealthResponseSchema = z.object({
  version: z.string().meta({ description: 'Langfuse server version' }),
  status: z.string(),
})

export type HealthResponse = z.infer<typeof HealthResponseSchema>

export const LlmConnectionSchema = z
  .object({
    id: z.string(),
    provider: z
      .string()
      .meta({
        description:
          "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
      }),
    adapter: z.string().meta({ description: 'The adapter used to interface with the LLM' }),
    displaySecretKey: z
      .string()
      .meta({ description: 'Masked version of the secret key for display purposes' }),
    baseURL: z
      .string()
      .nullable()
      .meta({ description: 'Custom base URL for the LLM API' })
      .exactOptional(),
    customModels: z
      .array(z.string())
      .meta({ description: 'List of custom model names available for this connection' }),
    withDefaultModels: z
      .boolean()
      .meta({ description: 'Whether to include default models for this adapter' }),
    extraHeaderKeys: z
      .array(z.string())
      .meta({
        description: 'Keys of extra headers sent with requests (values excluded for security)',
      }),
    config: z
      .any()
      .nullable()
      .meta({
        description:
          'Adapter-specific configuration. Required for Bedrock (`{"region":"us-east-1"}`, optionally with `"customModelConfig"`), optional for OpenAI (`{"useResponsesApi":true}`), optional for VertexAI (`{"location":"us-central1"}`), not used by other adapters.',
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'LLM API connection configuration (secrets excluded)' })

export type LlmConnection = z.infer<typeof LlmConnectionSchema>

export const PaginatedLlmConnectionsSchema = z.object({
  data: z.array(LlmConnectionSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedLlmConnections = z.infer<typeof PaginatedLlmConnectionsSchema>

export const LlmAdapterSchema = z.enum([
  'anthropic',
  'openai',
  'azure',
  'bedrock',
  'google-vertex-ai',
  'google-ai-studio',
])

export type LlmAdapter = z.infer<typeof LlmAdapterSchema>

export const UpsertLlmConnectionRequestSchema = z
  .object({
    provider: z
      .string()
      .meta({
        description:
          "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
      }),
    adapter: LlmAdapterSchema.meta({ description: 'The adapter used to interface with the LLM' }),
    secretKey: z.string().meta({ description: 'Secret key for the LLM API.' }),
    baseURL: z
      .string()
      .nullable()
      .meta({ description: 'Custom base URL for the LLM API' })
      .exactOptional(),
    customModels: z
      .array(z.string())
      .nullable()
      .meta({ description: 'List of custom model names' })
      .exactOptional(),
    withDefaultModels: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether to include default models. Default is true.' })
      .exactOptional(),
    extraHeaders: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Extra headers to send with requests' })
      .exactOptional(),
    config: z
      .any()
      .nullable()
      .meta({
        description:
          'Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`)\n  Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile ARNs, whose id does not show that they run an Anthropic model.\n- **OpenAI**: Optional. If provided, must be `{"useResponsesApi": <boolean>}` to control whether Langfuse routes calls through OpenAI\'s Responses API. - **VertexAI**: Optional. If provided, must be `{"location": "<gcp-location>"}` (e.g., `{"location":"us-central1"}`) - **Other adapters**: Not supported. Omit this field or set to null.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to create or update an LLM connection (upsert)' })

export type UpsertLlmConnectionRequest = z.infer<typeof UpsertLlmConnectionRequestSchema>

export const DeleteLlmConnectionResponseSchema = z.object({ message: z.string() })

export type DeleteLlmConnectionResponse = z.infer<typeof DeleteLlmConnectionResponseSchema>

export const GetMediaResponseSchema = z.object({
  mediaId: z.string().meta({ description: 'The unique langfuse identifier of a media record' }),
  contentType: z.string().meta({ description: 'The MIME type of the media record' }),
  contentLength: z.int().meta({ description: 'The size of the media record in bytes' }),
  uploadedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the media record was uploaded' }),
  url: z.string().meta({ description: 'The download URL of the media record' }),
  urlExpiry: z
    .string()
    .meta({ description: 'The expiry date and time of the media record download URL' }),
})

export type GetMediaResponse = z.infer<typeof GetMediaResponseSchema>

export const PatchMediaBodySchema = z.object({
  uploadedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the media record was uploaded' }),
  uploadHttpStatus: z.int().meta({ description: 'The HTTP status code of the upload' }),
  uploadHttpError: z
    .string()
    .nullable()
    .meta({ description: 'The HTTP error message of the upload' })
    .exactOptional(),
  uploadTimeMs: z
    .int()
    .nullable()
    .meta({ description: 'The time in milliseconds it took to upload the media record' })
    .exactOptional(),
})

export type PatchMediaBody = z.infer<typeof PatchMediaBodySchema>

export const MediaContentTypeSchema = z
  .enum([
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
    'image/gif',
    'image/svg+xml',
    'image/tiff',
    'image/bmp',
    'image/avif',
    'image/heic',
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/ogg',
    'audio/oga',
    'audio/aac',
    'audio/mp4',
    'audio/flac',
    'audio/opus',
    'audio/webm',
    'video/mp4',
    'video/webm',
    'video/ogg',
    'video/mpeg',
    'video/quicktime',
    'video/x-msvideo',
    'video/x-matroska',
    'text/plain',
    'text/html',
    'text/css',
    'text/csv',
    'text/markdown',
    'text/x-python',
    'application/javascript',
    'text/x-typescript',
    'application/x-yaml',
    'application/pdf',
    'application/msword',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/zip',
    'application/json',
    'application/xml',
    'application/octet-stream',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/rtf',
    'application/x-ndjson',
    'application/vnd.apache.parquet',
    'application/gzip',
    'application/x-tar',
    'application/x-7z-compressed',
  ])
  .meta({ description: 'The MIME type of the media record' })

export type MediaContentType = z.infer<typeof MediaContentTypeSchema>

export const GetMediaUploadUrlRequestSchema = z
  .object({
    traceId: z
      .string()
      .nullable()
      .meta({
        description: 'The trace the media is associated with. Null for dataset item media uploads.',
      })
      .exactOptional(),
    observationId: z
      .string()
      .nullable()
      .meta({
        description:
          'The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null.',
      })
      .exactOptional(),
    datasetId: z
      .string()
      .nullable()
      .meta({
        description: 'The dataset the media belongs to. Null for trace/observation media uploads.',
      })
      .exactOptional(),
    datasetItemId: z
      .string()
      .nullable()
      .meta({
        description:
          'The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads.',
      })
      .exactOptional(),
    contentType: MediaContentTypeSchema,
    contentLength: z.int().meta({ description: 'The size of the media record in bytes' }),
    sha256Hash: z.string().meta({ description: 'The SHA-256 hash of the media record' }),
    field: z
      .string()
      .meta({
        description:
          'The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item).',
      }),
  })
  .meta({
    description:
      'Request a presigned media upload URL. Provide exactly one context: a trace (traceId, optionally observationId) or a dataset item (datasetId + datasetItemId). field is required and must match the chosen context.',
  })

export type GetMediaUploadUrlRequest = z.infer<typeof GetMediaUploadUrlRequestSchema>

export const GetMediaUploadUrlResponseSchema = z.object({
  uploadUrl: z
    .string()
    .nullable()
    .meta({
      description: 'The presigned upload URL. If the asset is already uploaded, this will be null',
    })
    .exactOptional(),
  mediaId: z.string().meta({ description: 'The unique langfuse identifier of a media record' }),
})

export type GetMediaUploadUrlResponse = z.infer<typeof GetMediaUploadUrlResponseSchema>

export const MetricsV2ResponseSchema = z.object({
  data: z
    .array(z.any())
    .meta({
      description:
        'The metrics data. Each item in the list contains the metric values and dimensions requested in the query.\nFormat varies based on the query parameters.\nHistograms will return an array with [lower, upper, height] tuples.',
    }),
})

export type MetricsV2Response = z.infer<typeof MetricsV2ResponseSchema>

export const ModelTokenizerIdSchema = z
  .enum(['openai', 'claude'])
  .meta({
    description:
      'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  })

export type ModelTokenizerId = z.infer<typeof ModelTokenizerIdSchema>

export const PaginatedModelsSchema = z.object({
  data: z.array(ModelSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedModels = z.infer<typeof PaginatedModelsSchema>

export const CreateModelRequestSchema = z.object({
  modelName: z
    .string()
    .meta({
      description:
        'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
    }),
  matchPattern: z
    .string()
    .meta({
      description:
        'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
    }),
  startDate: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Apply only to generations which are newer than this ISO date.' })
    .exactOptional(),
  unit: ModelUsageUnitSchema.meta({ description: 'Unit used by this model.' }),
  inputPrice: z
    .number()
    .nullable()
    .meta({
      description:
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
    })
    .exactOptional(),
  outputPrice: z
    .number()
    .nullable()
    .meta({
      description:
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
    })
    .exactOptional(),
  totalPrice: z
    .number()
    .nullable()
    .meta({
      description:
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
    })
    .exactOptional(),
  pricingTiers: z
    .array(PricingTierInputSchema)
    .nullable()
    .meta({
      description:
        'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
    })
    .exactOptional(),
  tokenizerId: ModelTokenizerIdSchema.nullable()
    .meta({
      description:
        'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
    })
    .exactOptional(),
  tokenizerConfig: z
    .any()
    .nullable()
    .meta({
      description:
        'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
    })
    .exactOptional(),
})

export type CreateModelRequest = z.infer<typeof CreateModelRequestSchema>

export const ObservationsV2MetaSchema = UtilsCursorMetaResponseSchema.meta({
  description: 'Metadata for cursor-based pagination.',
})

export type ObservationsV2Meta = z.infer<typeof ObservationsV2MetaSchema>

export const ObservationsV2ResponseSchema = z
  .object({
    data: z
      .array(ObservationV2Schema)
      .meta({
        description:
          'Array of observation objects. Fields included depend on the `fields` parameter in the request.',
      }),
    meta: ObservationsV2MetaSchema,
  })
  .meta({
    description:
      'Response containing observations with field-group-based filtering and cursor-based pagination.\n\nThe `data` array contains observation objects with only the requested field groups included.\nUse the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer\nthan the requested `limit` items, or be empty, while a cursor is present. Continue until the\ncursor is absent.',
  })

export type ObservationsV2Response = z.infer<typeof ObservationsV2ResponseSchema>

export const OtelAttributeValueSchema = z
  .object({
    stringValue: z.string().nullable().meta({ description: 'String value' }).exactOptional(),
    intValue: z.int().nullable().meta({ description: 'Integer value' }).exactOptional(),
    doubleValue: z.number().nullable().meta({ description: 'Double value' }).exactOptional(),
    boolValue: z.boolean().nullable().meta({ description: 'Boolean value' }).exactOptional(),
  })
  .meta({ description: 'Attribute value wrapper supporting different value types' })

export type OtelAttributeValue = z.infer<typeof OtelAttributeValueSchema>

export const OtelAttributeSchema = z
  .object({
    key: z
      .string()
      .nullable()
      .meta({ description: 'Attribute key (e.g., "service.name", "langfuse.observation.type")' })
      .exactOptional(),
    value: OtelAttributeValueSchema.nullable()
      .meta({ description: 'Attribute value' })
      .exactOptional(),
  })
  .meta({ description: 'Key-value attribute pair for resources, scopes, or spans' })

export type OtelAttribute = z.infer<typeof OtelAttributeSchema>

export const OtelResourceSchema = z
  .object({
    attributes: z
      .array(OtelAttributeSchema)
      .nullable()
      .meta({ description: 'Resource attributes like service.name, service.version, etc.' })
      .exactOptional(),
  })
  .meta({ description: 'Resource attributes identifying the source of telemetry' })

export type OtelResource = z.infer<typeof OtelResourceSchema>

export const OtelScopeSchema = z
  .object({
    name: z.string().nullable().meta({ description: 'Instrumentation scope name' }).exactOptional(),
    version: z
      .string()
      .nullable()
      .meta({ description: 'Instrumentation scope version' })
      .exactOptional(),
    attributes: z
      .array(OtelAttributeSchema)
      .nullable()
      .meta({ description: 'Additional scope attributes' })
      .exactOptional(),
  })
  .meta({ description: 'Instrumentation scope information' })

export type OtelScope = z.infer<typeof OtelScopeSchema>

export const OtelSpanSchema = z
  .object({
    traceId: z
      .any()
      .nullable()
      .meta({ description: 'Trace ID (16 bytes, hex-encoded string in JSON or Buffer in binary)' })
      .exactOptional(),
    spanId: z
      .any()
      .nullable()
      .meta({ description: 'Span ID (8 bytes, hex-encoded string in JSON or Buffer in binary)' })
      .exactOptional(),
    parentSpanId: z
      .any()
      .nullable()
      .meta({ description: 'Parent span ID if this is a child span' })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Span name describing the operation' })
      .exactOptional(),
    kind: z
      .int()
      .nullable()
      .meta({ description: 'Span kind (1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER)' })
      .exactOptional(),
    startTimeUnixNano: z
      .any()
      .nullable()
      .meta({ description: 'Start time in nanoseconds since Unix epoch' })
      .exactOptional(),
    endTimeUnixNano: z
      .any()
      .nullable()
      .meta({ description: 'End time in nanoseconds since Unix epoch' })
      .exactOptional(),
    attributes: z
      .array(OtelAttributeSchema)
      .nullable()
      .meta({
        description:
          'Span attributes including Langfuse-specific attributes (langfuse.observation.*)',
      })
      .exactOptional(),
    status: z.any().nullable().meta({ description: 'Span status object' }).exactOptional(),
  })
  .meta({ description: 'Individual span representing a unit of work or operation' })

export type OtelSpan = z.infer<typeof OtelSpanSchema>

export const OtelScopeSpanSchema = z
  .object({
    scope: OtelScopeSchema.nullable()
      .meta({ description: 'Instrumentation scope information' })
      .exactOptional(),
    spans: z
      .array(OtelSpanSchema)
      .nullable()
      .meta({ description: 'Array of spans' })
      .exactOptional(),
  })
  .meta({ description: 'Collection of spans from a single instrumentation scope' })

export type OtelScopeSpan = z.infer<typeof OtelScopeSpanSchema>

export const OtelResourceSpanSchema = z
  .object({
    resource: OtelResourceSchema.nullable()
      .meta({ description: 'Resource information' })
      .exactOptional(),
    scopeSpans: z
      .array(OtelScopeSpanSchema)
      .nullable()
      .meta({ description: 'Array of scope spans' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a collection of spans from a single resource as per OTLP specification',
  })

export type OtelResourceSpan = z.infer<typeof OtelResourceSpanSchema>

export const OtelTraceResponseSchema = z
  .object({})
  .meta({ description: 'Response from trace export request. Empty object indicates success.' })

export type OtelTraceResponse = z.infer<typeof OtelTraceResponseSchema>

export const OrganizationModelScopeFilterSchema = z.enum(['ORGANIZATION', 'LANGFUSE', 'ALL'])

export type OrganizationModelScopeFilter = z.infer<typeof OrganizationModelScopeFilterSchema>

export const OrganizationModelSchema = z
  .object({
    id: z.string(),
    scope: ModelScopeSchema.meta({
      description:
        "`ORGANIZATION` for the organization's own models, `LANGFUSE` for the read-only models Langfuse maintains. Never `PROJECT`.",
    }),
    modelName: z
      .string()
      .meta({ description: 'Name of the model. Unique within the organization.' }),
    matchPattern: z
      .string()
      .meta({ description: 'Postgres regex matched against the `model` of an observation.' }),
    pricingTiers: z
      .array(PricingTierSchema)
      .meta({ description: 'Pricing tiers, ordered by priority.' }),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
  })
  .meta({
    description:
      "Model definition used to calculate the USD cost of observations in the organization's projects.",
  })

export type OrganizationModel = z.infer<typeof OrganizationModelSchema>

export const PaginatedOrganizationModelsSchema = z.object({
  data: z.array(OrganizationModelSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedOrganizationModels = z.infer<typeof PaginatedOrganizationModelsSchema>

export const UpsertOrganizationModelRequestSchema = z
  .object({
    modelName: z
      .string()
      .meta({
        description:
          'Name of the model, at most 255 characters and not blank. Identifies the model to create or replace, matched exactly, including case and surrounding whitespace.',
      }),
    matchPattern: z
      .string()
      .meta({
        description:
          'Postgres regex matched against the `model` of an observation, at most 1,000 characters. Anchor it, for example `(?i)^(openai/)?gpt-4o$`.',
      }),
    pricingTiers: z
      .array(PricingTierInputSchema)
      .meta({
        description:
          'At most 50 tiers. Exactly one tier is the default, with `priority: 0` and no conditions; every other tier has at least one condition. Every tier prices the same usage keys as the default tier, at most 100 keys per tier.\n\nPrices are in USD per single unit of the usage key, for example `{"input": 0.0000027}` is $2.70 per million input tokens. Usage keys must match the usage-detail keys observations are ingested with; usage without a price for its key stays unpriced.',
      }),
  })
  .meta({
    description:
      'The complete model definition. Unknown fields, including the legacy `inputPrice`, `outputPrice`, `totalPrice`, `unit`, `startDate`, `tokenizerId` and `tokenizerConfig`, are rejected.',
  })

export type UpsertOrganizationModelRequest = z.infer<typeof UpsertOrganizationModelRequestSchema>

export const DeleteOrganizationModelResponseSchema = z.object({ message: z.string() })

export type DeleteOrganizationModelResponse = z.infer<typeof DeleteOrganizationModelResponseSchema>

export const MembershipRoleSchema = z.enum(['OWNER', 'ADMIN', 'MEMBER', 'VIEWER'])

export type MembershipRole = z.infer<typeof MembershipRoleSchema>

export const MembershipRequestSchema = z.object({ userId: z.string(), role: MembershipRoleSchema })

export type MembershipRequest = z.infer<typeof MembershipRequestSchema>

export const DeleteMembershipRequestSchema = z.object({ userId: z.string() })

export type DeleteMembershipRequest = z.infer<typeof DeleteMembershipRequestSchema>

export const MembershipResponseSchema = z.object({
  userId: z.string(),
  role: MembershipRoleSchema,
  email: z.string(),
  name: z.string(),
})

export type MembershipResponse = z.infer<typeof MembershipResponseSchema>

export const MembershipDeletionResponseSchema = z.object({
  message: z.string(),
  userId: z.string(),
})

export type MembershipDeletionResponse = z.infer<typeof MembershipDeletionResponseSchema>

export const MembershipsResponseSchema = z.object({
  memberships: z.array(MembershipResponseSchema),
})

export type MembershipsResponse = z.infer<typeof MembershipsResponseSchema>

export const OrganizationProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  metadata: z.any().nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type OrganizationProject = z.infer<typeof OrganizationProjectSchema>

export const OrganizationProjectsResponseSchema = z.object({
  projects: z.array(OrganizationProjectSchema),
})

export type OrganizationProjectsResponse = z.infer<typeof OrganizationProjectsResponseSchema>

export const OrganizationApiKeySchema = z.object({
  id: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Expiration timestamp. Null if the key does not expire.' })
    .exactOptional(),
  lastUsedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of the API key. Contains the same value as note; null if no name was provided.',
    })
    .exactOptional(),
  note: z
    .string()
    .nullable()
    .meta({
      description: 'Deprecated alias for name. Contains the same value as name.',
      deprecated: true,
    })
    .exactOptional(),
  publicKey: z.string(),
  displaySecretKey: z.string(),
})

export type OrganizationApiKey = z.infer<typeof OrganizationApiKeySchema>

export const OrganizationApiKeysResponseSchema = z.object({
  apiKeys: z.array(OrganizationApiKeySchema),
})

export type OrganizationApiKeysResponse = z.infer<typeof OrganizationApiKeysResponseSchema>

export const OrganizationSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier of the organization' }),
  name: z.string().meta({ description: 'The name of the organization' }),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const ProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  organization: OrganizationSchema.meta({
    description: 'The organization this project belongs to',
  }),
  metadata: z.any().meta({ description: 'Metadata for the project' }),
  retentionDays: z
    .int()
    .nullable()
    .meta({
      description:
        'Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured.',
    })
    .exactOptional(),
})

export type Project = z.infer<typeof ProjectSchema>

export const ProjectsSchema = z.object({ data: z.array(ProjectSchema) })

export type Projects = z.infer<typeof ProjectsSchema>

export const ProjectDeletionResponseSchema = z.object({ success: z.boolean(), message: z.string() })

export type ProjectDeletionResponse = z.infer<typeof ProjectDeletionResponseSchema>

export const ApiKeySummarySchema = z
  .object({
    id: z.string(),
    createdAt: z.iso.datetime({ offset: true }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Expiration timestamp. Null if the key does not expire.' })
      .exactOptional(),
    lastUsedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'Name of the API key. Contains the same value as note; null if no name was provided.',
      })
      .exactOptional(),
    note: z
      .string()
      .nullable()
      .meta({
        description: 'Deprecated alias for name. Contains the same value as name.',
        deprecated: true,
      })
      .exactOptional(),
    publicKey: z.string(),
    displaySecretKey: z.string(),
  })
  .meta({ description: 'Summary of an API key' })

export type ApiKeySummary = z.infer<typeof ApiKeySummarySchema>

export const ApiKeyListSchema = z
  .object({ apiKeys: z.array(ApiKeySummarySchema) })
  .meta({ description: 'List of API keys for a project' })

export type ApiKeyList = z.infer<typeof ApiKeyListSchema>

export const ApiKeyResponseSchema = z
  .object({
    id: z.string(),
    createdAt: z.iso.datetime({ offset: true }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Expiration timestamp. Null if the key does not expire.' })
      .exactOptional(),
    publicKey: z.string(),
    secretKey: z.string(),
    displaySecretKey: z.string(),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'Name of the API key. Contains the same value as note; null if no name was provided.',
      })
      .exactOptional(),
    note: z
      .string()
      .nullable()
      .meta({
        description: 'Deprecated alias for name. Contains the same value as name.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for API key creation' })

export type ApiKeyResponse = z.infer<typeof ApiKeyResponseSchema>

export const ApiKeyDeletionResponseSchema = z
  .object({ success: z.boolean() })
  .meta({ description: 'Response for API key deletion' })

export type ApiKeyDeletionResponse = z.infer<typeof ApiKeyDeletionResponseSchema>

export const PromptTypeSchema = z.enum(['chat', 'text'])

export type PromptType = z.infer<typeof PromptTypeSchema>

export const PromptMetaSchema = z.object({
  name: z.string(),
  type: PromptTypeSchema.meta({
    description: 'Indicates whether the prompt is a text or chat prompt.',
  }),
  versions: z.array(z.int()),
  labels: z.array(z.string()),
  tags: z.array(z.string()),
  lastUpdatedAt: z.iso.datetime({ offset: true }),
  lastConfig: z
    .any()
    .meta({
      description:
        'Config object of the most recent prompt version that matches the filters (if any are provided)',
    }),
})

export type PromptMeta = z.infer<typeof PromptMetaSchema>

export const PromptMetaListResponseSchema = z.object({
  data: z.array(PromptMetaSchema),
  meta: UtilsMetaResponseSchema,
})

export type PromptMetaListResponse = z.infer<typeof PromptMetaListResponseSchema>

export const PromptMetaListV3MetaSchema = UtilsCursorMetaResponseSchema

export type PromptMetaListV3Meta = z.infer<typeof PromptMetaListV3MetaSchema>

export const PromptMetaV3Schema = z
  .object({
    name: z.string(),
    type: PromptTypeSchema.meta({
      description: 'Indicates whether the latest version is a text or chat prompt.',
    }),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags of the prompt. Tags are shared across all versions.' }),
    latestVersion: z.int(),
    latestVersionCreatedAt: z.iso.datetime({ offset: true }),
    productionVersion: z
      .int()
      .nullable()
      .meta({
        description: 'Version assigned the production label, or null when no version is assigned.',
      }),
    productionVersionCreatedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Creation time of the production version, or null when no version is assigned.',
      }),
  })
  .meta({
    description:
      'A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config.',
  })

export type PromptMetaV3 = z.infer<typeof PromptMetaV3Schema>

export const PromptMetaListV3ResponseSchema = z.object({
  data: z.array(PromptMetaV3Schema),
  meta: PromptMetaListV3MetaSchema,
})

export type PromptMetaListV3Response = z.infer<typeof PromptMetaListV3ResponseSchema>

export const ChatMessageTypeSchema = z.literal('chatmessage')

export type ChatMessageType = z.infer<typeof ChatMessageTypeSchema>

export const ChatMessageSchema = z.object({
  role: z.string(),
  content: z.string(),
  type: ChatMessageTypeSchema.nullable().exactOptional(),
})

export type ChatMessage = z.infer<typeof ChatMessageSchema>

export const PlaceholderMessageTypeSchema = z.literal('placeholder')

export type PlaceholderMessageType = z.infer<typeof PlaceholderMessageTypeSchema>

export const PlaceholderMessageSchema = z.object({
  name: z.string(),
  type: PlaceholderMessageTypeSchema.nullable().exactOptional(),
})

export type PlaceholderMessage = z.infer<typeof PlaceholderMessageSchema>

export const ChatMessageWithPlaceholdersSchema = z.xor([
  ChatMessageSchema,
  PlaceholderMessageSchema,
])

export type ChatMessageWithPlaceholders = z.infer<typeof ChatMessageWithPlaceholdersSchema>

export const CreateChatPromptTypeSchema = z.literal('chat')

export type CreateChatPromptType = z.infer<typeof CreateChatPromptTypeSchema>

export const CreateChatPromptRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'The full prompt name, including any folder path, with at most 255 characters.',
    }),
  prompt: z.array(ChatMessageWithPlaceholdersSchema),
  config: z.any().nullable().exactOptional(),
  type: CreateChatPromptTypeSchema,
  labels: z
    .array(z.string())
    .nullable()
    .meta({ description: 'List of deployment labels of this prompt version.' })
    .exactOptional(),
  tags: z
    .array(z.string())
    .nullable()
    .meta({ description: 'List of tags to apply to all versions of this prompt.' })
    .exactOptional(),
  commitMessage: z
    .string()
    .nullable()
    .meta({ description: 'Commit message for this prompt version.' })
    .exactOptional(),
})

export type CreateChatPromptRequest = z.infer<typeof CreateChatPromptRequestSchema>

export const CreateTextPromptTypeSchema = z.literal('text')

export type CreateTextPromptType = z.infer<typeof CreateTextPromptTypeSchema>

export const CreateTextPromptRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'The full prompt name, including any folder path, with at most 255 characters.',
    }),
  prompt: z.string(),
  config: z.any().nullable().exactOptional(),
  type: CreateTextPromptTypeSchema.nullable().exactOptional(),
  labels: z
    .array(z.string())
    .nullable()
    .meta({ description: 'List of deployment labels of this prompt version.' })
    .exactOptional(),
  tags: z
    .array(z.string())
    .nullable()
    .meta({ description: 'List of tags to apply to all versions of this prompt.' })
    .exactOptional(),
  commitMessage: z
    .string()
    .nullable()
    .meta({ description: 'Commit message for this prompt version.' })
    .exactOptional(),
})

export type CreateTextPromptRequest = z.infer<typeof CreateTextPromptRequestSchema>

export const CreatePromptRequestSchema = z.xor([
  CreateChatPromptRequestSchema,
  CreateTextPromptRequestSchema,
])

export type CreatePromptRequest = z.infer<typeof CreatePromptRequestSchema>

export const BasePromptSchema = z.object({
  name: z.string(),
  version: z.int(),
  config: z.any(),
  labels: z
    .array(z.string())
    .meta({ description: 'List of deployment labels of this prompt version.' }),
  tags: z
    .array(z.string())
    .meta({
      description:
        'List of tags. Used to filter via UI and API. The same across versions of a prompt.',
    }),
  commitMessage: z
    .string()
    .nullable()
    .meta({ description: 'Commit message for this prompt version.' })
    .exactOptional(),
  resolutionGraph: z
    .any()
    .nullable()
    .meta({
      description:
        'The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used.',
    })
    .exactOptional(),
})

export type BasePrompt = z.infer<typeof BasePromptSchema>

export const ChatPromptSchema = BasePromptSchema

export type ChatPrompt = z.infer<typeof ChatPromptSchema>

export const TextPromptSchema = BasePromptSchema

export type TextPrompt = z.infer<typeof TextPromptSchema>

export const PromptSchema = z.xor([
  z.intersection(z.object({ type: z.literal('chat').exactOptional() }), ChatPromptSchema),
  z.intersection(z.object({ type: z.literal('text').exactOptional() }), TextPromptSchema),
])

export type Prompt = z.infer<typeof PromptSchema>

export const ScimFeatureSupportSchema = z.object({ supported: z.boolean() })

export type ScimFeatureSupport = z.infer<typeof ScimFeatureSupportSchema>

export const BulkConfigSchema = z.object({
  supported: z.boolean(),
  maxOperations: z.int(),
  maxPayloadSize: z.int(),
})

export type BulkConfig = z.infer<typeof BulkConfigSchema>

export const FilterConfigSchema = z.object({ supported: z.boolean(), maxResults: z.int() })

export type FilterConfig = z.infer<typeof FilterConfigSchema>

export const AuthenticationSchemeSchema = z.object({
  name: z.string(),
  description: z.string(),
  specUri: z.string(),
  type: z.string(),
  primary: z.boolean(),
})

export type AuthenticationScheme = z.infer<typeof AuthenticationSchemeSchema>

export const ResourceMetaSchema = z.object({ resourceType: z.string(), location: z.string() })

export type ResourceMeta = z.infer<typeof ResourceMetaSchema>

export const ServiceProviderConfigSchema = z.object({
  schemas: z.array(z.string()),
  documentationUri: z.string(),
  patch: ScimFeatureSupportSchema,
  bulk: BulkConfigSchema,
  filter: FilterConfigSchema,
  changePassword: ScimFeatureSupportSchema,
  sort: ScimFeatureSupportSchema,
  etag: ScimFeatureSupportSchema,
  authenticationSchemes: z.array(AuthenticationSchemeSchema),
  meta: ResourceMetaSchema,
})

export type ServiceProviderConfig = z.infer<typeof ServiceProviderConfigSchema>

export const SchemaExtensionSchema = z.object({ schema: z.string(), required: z.boolean() })

export type SchemaExtension = z.infer<typeof SchemaExtensionSchema>

export const ResourceTypeSchema = z.object({
  schemas: z.array(z.string()).nullable().exactOptional(),
  id: z.string(),
  name: z.string(),
  endpoint: z.string(),
  description: z.string(),
  schema: z.string(),
  schemaExtensions: z.array(SchemaExtensionSchema),
  meta: ResourceMetaSchema,
})

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceTypesResponseSchema = z.object({
  schemas: z.array(z.string()),
  totalResults: z.int(),
  Resources: z.array(ResourceTypeSchema),
})

export type ResourceTypesResponse = z.infer<typeof ResourceTypesResponseSchema>

export const SchemaResourceSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  attributes: z.array(z.any()),
  meta: ResourceMetaSchema,
})

export type SchemaResource = z.infer<typeof SchemaResourceSchema>

export const SchemasResponseSchema = z.object({
  schemas: z.array(z.string()),
  totalResults: z.int(),
  Resources: z.array(SchemaResourceSchema),
})

export type SchemasResponse = z.infer<typeof SchemasResponseSchema>

export const ScimNameSchema = z.object({ formatted: z.string().nullable().exactOptional() })

export type ScimName = z.infer<typeof ScimNameSchema>

export const ScimEmailSchema = z.object({
  primary: z.boolean(),
  value: z.string(),
  type: z.string(),
})

export type ScimEmail = z.infer<typeof ScimEmailSchema>

export const UserMetaSchema = z.object({
  resourceType: z.string(),
  created: z.string().nullable().exactOptional(),
  lastModified: z.string().nullable().exactOptional(),
})

export type UserMeta = z.infer<typeof UserMetaSchema>

export const ScimUserSchema = z.object({
  schemas: z.array(z.string()),
  id: z.string(),
  userName: z.string(),
  name: ScimNameSchema,
  emails: z.array(ScimEmailSchema),
  meta: UserMetaSchema,
})

export type ScimUser = z.infer<typeof ScimUserSchema>

export const ScimUsersListResponseSchema = z.object({
  schemas: z.array(z.string()),
  totalResults: z.int(),
  startIndex: z.int(),
  itemsPerPage: z.int(),
  Resources: z.array(ScimUserSchema),
})

export type ScimUsersListResponse = z.infer<typeof ScimUsersListResponseSchema>

export const EmptyResponseSchema = z
  .object({})
  .meta({ description: 'Empty response for 204 No Content responses' })

export type EmptyResponse = z.infer<typeof EmptyResponseSchema>

export const ScoreConfigsSchema = z.object({
  data: z.array(ScoreConfigSchema),
  meta: UtilsMetaResponseSchema,
})

export type ScoreConfigs = z.infer<typeof ScoreConfigsSchema>

export const CreateScoreConfigRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
    }),
  dataType: ScoreConfigDataTypeSchema,
  categories: z
    .array(ConfigCategorySchema)
    .nullable()
    .meta({
      description:
        'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
    })
    .exactOptional(),
  minValue: z
    .number()
    .nullable()
    .meta({
      description:
        'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
    })
    .exactOptional(),
  maxValue: z
    .number()
    .nullable()
    .meta({
      description:
        'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description:
        'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
    })
    .exactOptional(),
})

export type CreateScoreConfigRequest = z.infer<typeof CreateScoreConfigRequestSchema>

export const UpdateScoreConfigRequestSchema = z.object({
  isArchived: z
    .boolean()
    .nullable()
    .meta({ description: 'The status of the score config showing if it is archived or not' })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
    })
    .exactOptional(),
  categories: z
    .array(ConfigCategorySchema)
    .nullable()
    .meta({
      description:
        'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
    })
    .exactOptional(),
  minValue: z
    .number()
    .nullable()
    .meta({
      description:
        'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
    })
    .exactOptional(),
  maxValue: z
    .number()
    .nullable()
    .meta({
      description:
        'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description:
        'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
    })
    .exactOptional(),
})

export type UpdateScoreConfigRequest = z.infer<typeof UpdateScoreConfigRequestSchema>

export const CreateScoreSourceSchema = z
  .enum(['API', 'ANNOTATION'])
  .meta({
    description:
      'Source values accepted when creating a score via the public REST API.\nEVAL is reserved for internal evaluator outputs and is intentionally not\nexposed here — use commons.ScoreSource when reading scores.',
  })

export type CreateScoreSource = z.infer<typeof CreateScoreSourceSchema>

export const CreateScoreRequestSchema = z.object({
  id: z.string().nullable().exactOptional(),
  traceId: z.string().nullable().exactOptional(),
  sessionId: z.string().nullable().exactOptional(),
  observationId: z.string().nullable().exactOptional(),
  datasetRunId: z.string().nullable().exactOptional(),
  name: z.string(),
  value: CreateScoreValueSchema.meta({
    description:
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
  }),
  comment: z.string().nullable().exactOptional(),
  metadata: z.any().nullable().exactOptional(),
  environment: z
    .string()
    .nullable()
    .meta({
      description:
        "The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
    })
    .exactOptional(),
  queueId: z
    .string()
    .nullable()
    .meta({
      description:
        'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
    })
    .exactOptional(),
  dataType: ScoreDataTypeSchema.nullable()
    .meta({
      description:
        'The data type of the score. When passing a configId this field is inferred. Otherwise, this field must be passed or will default to numeric.',
    })
    .exactOptional(),
  configId: z
    .string()
    .nullable()
    .meta({
      description:
        'Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated.',
    })
    .exactOptional(),
  source: CreateScoreSourceSchema.nullable()
    .meta({
      description:
        'The source of the score. Defaults to API. Set to ANNOTATION to prefill scores (e.g. from an LLM) for a human reviewer to verify in an annotation queue. When source is ANNOTATION, a configId is required unless dataType is CORRECTION. EVAL is reserved for internal evaluator outputs and is not accepted on this endpoint.',
    })
    .exactOptional(),
  timestamp: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp.',
    })
    .exactOptional(),
})

export type CreateScoreRequest = z.infer<typeof CreateScoreRequestSchema>

export const CreateScoresRequestSchema = z.array(CreateScoreRequestSchema)

export type CreateScoresRequest = z.infer<typeof CreateScoresRequestSchema>

export const CreateScoreBatchErrorSchema = z.object({ message: z.string() })

export type CreateScoreBatchError = z.infer<typeof CreateScoreBatchErrorSchema>

export const CreateScoreBatchResultsSchema = z
  .object({ accepted: z.int(), rejected: z.int(), errors: z.array(CreateScoreBatchErrorSchema) })
  .meta({ description: 'Acceptance counts and errors (HTTP 207).' })

export type CreateScoreBatchResults = z.infer<typeof CreateScoreBatchResultsSchema>

export const CreateScoreBatchResponseSchema = z
  .object({ message: z.literal('Accepted') })
  .meta({ description: 'Batch accepted (HTTP 202).' })

export type CreateScoreBatchResponse = z.infer<typeof CreateScoreBatchResponseSchema>

export const CreateScoresResponseSchema = z.xor([
  CreateScoreBatchResultsSchema,
  CreateScoreBatchResponseSchema,
])

export type CreateScoresResponse = z.infer<typeof CreateScoresResponseSchema>

export const GetScoresV3MetaSchema = UtilsCursorMetaResponseSchema

export type GetScoresV3Meta = z.infer<typeof GetScoresV3MetaSchema>

export const GetScoresV3ResponseSchema = z.object({
  data: z.array(ScoreV3Schema),
  meta: GetScoresV3MetaSchema,
})

export type GetScoresV3Response = z.infer<typeof GetScoresV3ResponseSchema>

export const ScoreBodySchema = z.object({
  id: z.string().nullable().exactOptional(),
  traceId: z.string().nullable().exactOptional(),
  sessionId: z.string().nullable().exactOptional(),
  observationId: z.string().nullable().exactOptional(),
  datasetRunId: z.string().nullable().exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The name of the score. Always overrides "output" for correction scores.',
    }),
  environment: z.string().nullable().exactOptional(),
  queueId: z
    .string()
    .nullable()
    .meta({
      description:
        'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
    })
    .exactOptional(),
  value: CreateScoreValueSchema.meta({
    description:
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
  }),
  comment: z.string().nullable().exactOptional(),
  metadata: z.any().nullable().exactOptional(),
  dataType: ScoreDataTypeSchema.nullable()
    .meta({
      description:
        "When set, must match the score value's type. If not set, will be inferred from the score value or config",
    })
    .exactOptional(),
  configId: z
    .string()
    .nullable()
    .meta({
      description:
        "Reference a score config on a score. When set, the score name must equal the config name and scores must comply with the config's range and data type. For categorical scores, the value must map to a config category. Numeric scores might be constrained by the score config's max and min values",
    })
    .exactOptional(),
})

export type ScoreBody = z.infer<typeof ScoreBodySchema>

export const SkillMetaSchema = z.object({
  name: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  latestVersion: z.int(),
  latestVersionCreatedAt: z.iso.datetime({ offset: true }),
  latestVersionLastUpdatedAt: z.iso.datetime({ offset: true }),
  productionVersion: z
    .int()
    .nullable()
    .meta({
      description: 'Version assigned the production label, or null when no version is assigned.',
    }),
})

export type SkillMeta = z.infer<typeof SkillMetaSchema>

export const SkillListPaginationSchema = UtilsMetaResponseSchema

export type SkillListPagination = z.infer<typeof SkillListPaginationSchema>

export const SkillMetaListResponseSchema = z.object({
  data: z.array(SkillMetaSchema),
  meta: SkillListPaginationSchema,
})

export type SkillMetaListResponse = z.infer<typeof SkillMetaListResponseSchema>

export const SkillVersionFileInputSchema = z.object({
  path: z.string(),
  content: z
    .string()
    .meta({ description: 'UTF-8 text content. The server computes the hash and byte length.' }),
})

export type SkillVersionFileInput = z.infer<typeof SkillVersionFileInputSchema>

export const SkillVersionFileReferenceSchema = z.object({
  path: z.string(),
  sha256Hash: z
    .string()
    .meta({
      description:
        'Canonical base64-encoded SHA-256 from a skill file manifest. The content must already exist in this project.',
    }),
})

export type SkillVersionFileReference = z.infer<typeof SkillVersionFileReferenceSchema>

export const SkillVersionFileCreateInputSchema = z
  .xor([SkillVersionFileInputSchema, SkillVersionFileReferenceSchema])
  .meta({ description: 'Provide exactly one of content or sha256Hash for each path.' })

export type SkillVersionFileCreateInput = z.infer<typeof SkillVersionFileCreateInputSchema>

export const CreateSkillVersionRequestSchema = z.object({
  files: z.array(SkillVersionFileCreateInputSchema),
  commitMessage: z.string().nullable().exactOptional(),
})

export type CreateSkillVersionRequest = z.infer<typeof CreateSkillVersionRequestSchema>

export const SkillFileSchema = z.object({
  id: z.string(),
  path: z.string(),
  blobId: z.string(),
  sha256Hash: z.string(),
  contentType: z.string(),
  contentLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  content: z
    .string()
    .nullable()
    .meta({
      description:
        'UTF-8 text content, included when fetching a skill with includeContent enabled.',
    })
    .exactOptional(),
})

export type SkillFile = z.infer<typeof SkillFileSchema>

export const SkillFileContentSchema = z.object({ sha256Hash: z.string(), content: z.string() })

export type SkillFileContent = z.infer<typeof SkillFileContentSchema>

export const SkillFileContentsResponseSchema = z.object({ data: z.array(SkillFileContentSchema) })

export type SkillFileContentsResponse = z.infer<typeof SkillFileContentsResponseSchema>

export const SkillVersionSchema = z.object({
  id: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  projectId: z.string(),
  createdBy: z.string(),
  name: z.string(),
  description: z.string(),
  frontmatter: z.any(),
  version: z.int(),
  tags: z.array(z.string()),
  labels: z.array(z.string()),
  commitMessage: z.string().nullable(),
  files: z.array(SkillFileSchema),
})

export type SkillVersion = z.infer<typeof SkillVersionSchema>

export const UpdateSkillRequestSchema = z.object({
  tags: z
    .array(z.string())
    .meta({
      description:
        'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
    }),
})

export type UpdateSkillRequest = z.infer<typeof UpdateSkillRequestSchema>

export const UpdateSkillLabelsRequestSchema = z.object({ labels: z.array(z.string()) })

export type UpdateSkillLabelsRequest = z.infer<typeof UpdateSkillLabelsRequestSchema>

export const DeleteSkillVersionResponseSchema = z.object({ deleted: z.boolean() })

export type DeleteSkillVersionResponse = z.infer<typeof DeleteSkillVersionResponseSchema>

export const DeleteTraceResponseSchema = z.object({ message: z.string() })

export type DeleteTraceResponse = z.infer<typeof DeleteTraceResponseSchema>

export const UnstableBillableUnitsGranularitySchema = z.enum(['hour', 'day', 'week', 'month'])

export type UnstableBillableUnitsGranularity = z.infer<
  typeof UnstableBillableUnitsGranularitySchema
>

export const UnstableBillableUnitsRowSchema = z
  .object({
    bucket: z.iso.datetime({ offset: true }).meta({ description: 'Start of the UTC bucket.' }),
    projectId: z.string(),
    count: z.int().meta({ description: 'All billable units, the sum of the per-type counts.' }),
    traces: z.int(),
    observations: z.int(),
    scores: z.int(),
    topicFacetSummaries: z.int(),
  })
  .meta({ description: 'Billable units of one project in one bucket.' })

export type UnstableBillableUnitsRow = z.infer<typeof UnstableBillableUnitsRowSchema>

export const UnstableBillableUnitsResponseSchema = z.object({
  data: z.array(UnstableBillableUnitsRowSchema),
  usageRecordedFrom: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When usage recording started on this deployment. Buckets before it show no usage. Null while nothing has been recorded, and on deployments that count the legacy tables.',
    })
    .exactOptional(),
})

export type UnstableBillableUnitsResponse = z.infer<typeof UnstableBillableUnitsResponseSchema>

export const UnstableDashboardWidgetViewSchema = z.enum([
  'observations',
  'scores-numeric',
  'scores-boolean',
  'scores-categorical',
  'billable-units',
])

export type UnstableDashboardWidgetView = z.infer<typeof UnstableDashboardWidgetViewSchema>

export const UnstableDashboardWidgetViewWithLegacySchema = z
  .enum([
    'observations',
    'scores-numeric',
    'scores-boolean',
    'scores-categorical',
    'billable-units',
    'traces',
  ])
  .meta({
    description:
      'Widget data view. Responses may include the legacy `traces` value for\nwidgets created before this API existed.',
  })

export type UnstableDashboardWidgetViewWithLegacy = z.infer<
  typeof UnstableDashboardWidgetViewWithLegacySchema
>

export const UnstableDashboardWidgetChartTypeSchema = z.enum([
  'LINE_TIME_SERIES',
  'AREA_TIME_SERIES',
  'BAR_TIME_SERIES',
  'HORIZONTAL_BAR',
  'VERTICAL_BAR',
  'PIE',
  'NUMBER',
  'HISTOGRAM',
  'PIVOT_TABLE',
])

export type UnstableDashboardWidgetChartType = z.infer<
  typeof UnstableDashboardWidgetChartTypeSchema
>

export const UnstableDashboardWidgetMetricAggregationSchema = z.enum([
  'sum',
  'avg',
  'count',
  'max',
  'min',
  'p50',
  'p75',
  'p90',
  'p95',
  'p99',
  'histogram',
  'uniq',
])

export type UnstableDashboardWidgetMetricAggregation = z.infer<
  typeof UnstableDashboardWidgetMetricAggregationSchema
>

export const UnstableDashboardWidgetDimensionSchema = z.object({ field: z.string() })

export type UnstableDashboardWidgetDimension = z.infer<
  typeof UnstableDashboardWidgetDimensionSchema
>

export const UnstableDashboardWidgetMetricSchema = z.object({
  measure: z.string(),
  agg: UnstableDashboardWidgetMetricAggregationSchema,
})

export type UnstableDashboardWidgetMetric = z.infer<typeof UnstableDashboardWidgetMetricSchema>

export const UnstableDashboardWidgetFilterSchema = z
  .object({
    column: z.string(),
    operator: z.string(),
    type: z.string(),
    value: z.any().nullable().exactOptional(),
    key: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      'A filter in Langfuse filter-state shape. The `value` shape and the\nallowed operators depend on `type`:\n\n| `type` | `value` | operators |\n|---|---|---|\n| `string` | string | `=`, `contains`, `does not contain`, `starts with`, `ends with` |\n| `number` | number | `=`, `>`, `<`, `>=`, `<=` |\n| `datetime` | ISO datetime string | `>`, `<`, `>=`, `<=` |\n| `boolean` | boolean | `=`, `<>` |\n| `null` | `""` (can be omitted on servers newer than v4.78.0) | `is null`, `is not null` |\n| `stringOptions` | list of strings | `any of`, `none of` |\n| `arrayOptions` | list of strings | `any of`, `none of`, `all of` |\n| `categoryOptions` | list of strings (requires `key`) | `any of`, `none of` |\n| `stringObject` | string (requires `key`, e.g. a metadata key) | same as `string` |\n| `numberObject` | number (requires `key`, e.g. a score name) | same as `number` |\n| `booleanObject` | boolean (requires `key`) | `=`, `<>` |',
  })

export type UnstableDashboardWidgetFilter = z.infer<typeof UnstableDashboardWidgetFilterSchema>

export const UnstableDashboardWidgetSortOrderSchema = z.enum(['ASC', 'DESC'])

export type UnstableDashboardWidgetSortOrder = z.infer<
  typeof UnstableDashboardWidgetSortOrderSchema
>

export const UnstableDashboardWidgetDefaultSortSchema = z.object({
  column: z.string(),
  order: UnstableDashboardWidgetSortOrderSchema,
})

export type UnstableDashboardWidgetDefaultSort = z.infer<
  typeof UnstableDashboardWidgetDefaultSortSchema
>

export const UnstableDashboardWidgetChartConfigSchema = z
  .object({
    type: UnstableDashboardWidgetChartTypeSchema,
    row_limit: z.int().nullable().exactOptional(),
    show_value_labels: z.boolean().nullable().exactOptional(),
    bins: z.int().nullable().exactOptional(),
    defaultSort: UnstableDashboardWidgetDefaultSortSchema.nullable().exactOptional(),
  })
  .meta({
    description:
      'Chart-specific widget configuration.\n\n`type` must match the top-level `chartType`.\n`row_limit` applies to total-value charts and pivot tables.\n`bins` applies to histograms.\n`defaultSort` applies to pivot tables.',
  })

export type UnstableDashboardWidgetChartConfig = z.infer<
  typeof UnstableDashboardWidgetChartConfigSchema
>

export const UnstableDashboardWidgetChartConfigInputSchema = z
  .object({
    type: UnstableDashboardWidgetChartTypeSchema.nullable().exactOptional(),
    row_limit: z.int().nullable().exactOptional(),
    show_value_labels: z.boolean().nullable().exactOptional(),
    bins: z.int().nullable().exactOptional(),
    defaultSort: UnstableDashboardWidgetDefaultSortSchema.nullable().exactOptional(),
  })
  .meta({
    description:
      "Input-side chart config. `type` is optional and defaults to the\nwidget's `chartType`; when given it must match.",
  })

export type UnstableDashboardWidgetChartConfigInput = z.infer<
  typeof UnstableDashboardWidgetChartConfigInputSchema
>

export const UnstableCreateDashboardWidgetRequestSchema = z.object({
  name: z.string(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Defaults to an empty string.' })
    .exactOptional(),
  view: UnstableDashboardWidgetViewSchema,
  dimensions: z.array(UnstableDashboardWidgetDimensionSchema),
  metrics: z.array(UnstableDashboardWidgetMetricSchema),
  filters: z.array(UnstableDashboardWidgetFilterSchema),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  chartConfig: UnstableDashboardWidgetChartConfigInputSchema.nullable()
    .meta({ description: 'Defaults to the plain config for `chartType`.' })
    .exactOptional(),
})

export type UnstableCreateDashboardWidgetRequest = z.infer<
  typeof UnstableCreateDashboardWidgetRequestSchema
>

export const UnstableUpdateDashboardWidgetRequestSchema = z.object({
  name: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  view: UnstableDashboardWidgetViewSchema.nullable().exactOptional(),
  dimensions: z.array(UnstableDashboardWidgetDimensionSchema).nullable().exactOptional(),
  metrics: z.array(UnstableDashboardWidgetMetricSchema).nullable().exactOptional(),
  filters: z.array(UnstableDashboardWidgetFilterSchema).nullable().exactOptional(),
  chartType: UnstableDashboardWidgetChartTypeSchema.nullable().exactOptional(),
  chartConfig: UnstableDashboardWidgetChartConfigInputSchema.nullable().exactOptional(),
})

export type UnstableUpdateDashboardWidgetRequest = z.infer<
  typeof UnstableUpdateDashboardWidgetRequestSchema
>

export const UnstableDashboardWidgetSchema = z.object({
  id: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  name: z.string(),
  description: z.string(),
  view: UnstableDashboardWidgetViewWithLegacySchema,
  dimensions: z.array(UnstableDashboardWidgetDimensionSchema),
  metrics: z.array(UnstableDashboardWidgetMetricSchema),
  filters: z.array(UnstableDashboardWidgetFilterSchema),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  chartConfig: UnstableDashboardWidgetChartConfigSchema,
})

export type UnstableDashboardWidget = z.infer<typeof UnstableDashboardWidgetSchema>

export const UnstableDashboardWidgetListSchema = z.object({
  data: z.array(UnstableDashboardWidgetSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableDashboardWidgetList = z.infer<typeof UnstableDashboardWidgetListSchema>

export const UnstableDeleteDashboardWidgetResponseSchema = z.object({ message: z.string() })

export type UnstableDeleteDashboardWidgetResponse = z.infer<
  typeof UnstableDeleteDashboardWidgetResponseSchema
>

export const UnstableWidgetPlacementSchema = z.object({
  id: z.string(),
  widgetId: z.string(),
  x: z.int(),
  y: z.int(),
  width: z.int(),
  height: z.int(),
})

export type UnstableWidgetPlacement = z.infer<typeof UnstableWidgetPlacementSchema>

export const UnstablePresetPlacementSchema = z.object({
  id: z.string(),
  presetId: z.string(),
  x: z.int(),
  y: z.int(),
  width: z.int(),
  height: z.int(),
})

export type UnstablePresetPlacement = z.infer<typeof UnstablePresetPlacementSchema>

export const UnstableDashboardPlacementSchema = z
  .xor([
    z.intersection(
      z.object({ type: z.literal('widget').exactOptional() }),
      UnstableWidgetPlacementSchema,
    ),
    z.intersection(
      z.object({ type: z.literal('preset').exactOptional() }),
      UnstablePresetPlacementSchema,
    ),
  ])
  .meta({
    description:
      "A tile on the dashboard's 12-column grid. `x`/`y` are the tile's\ntop-left cell (0-based; `y` grows downward), `width`/`height` its size\nin cells. The UI default tile is 6x6 (half width). Overlapping tiles\nare not rejected; prefer appending below existing tiles (or omit the\nposition on create to let the server do it).",
  })

export type UnstableDashboardPlacement = z.infer<typeof UnstableDashboardPlacementSchema>

export const UnstableCreateWidgetPlacementSchema = z.object({
  id: z.string().nullable().meta({ description: 'Server-generated when omitted.' }).exactOptional(),
  widgetId: z.string(),
  x: z
    .int()
    .nullable()
    .meta({ description: 'Grid column (12-column grid). Defaults to `0`.' })
    .exactOptional(),
  y: z
    .int()
    .nullable()
    .meta({ description: 'Grid row. Defaults to the first row below all existing tiles.' })
    .exactOptional(),
  width: z
    .int()
    .nullable()
    .meta({ description: 'Width in grid columns. Defaults to `6`.' })
    .exactOptional(),
  height: z
    .int()
    .nullable()
    .meta({ description: 'Height in grid rows. Defaults to `6`.' })
    .exactOptional(),
})

export type UnstableCreateWidgetPlacement = z.infer<typeof UnstableCreateWidgetPlacementSchema>

export const UnstableCreatePresetPlacementSchema = z.object({
  id: z.string().nullable().meta({ description: 'Server-generated when omitted.' }).exactOptional(),
  presetId: z.string(),
  x: z
    .int()
    .nullable()
    .meta({ description: 'Grid column (12-column grid). Defaults to `0`.' })
    .exactOptional(),
  y: z
    .int()
    .nullable()
    .meta({ description: 'Grid row. Defaults to the first row below all existing tiles.' })
    .exactOptional(),
  width: z
    .int()
    .nullable()
    .meta({ description: 'Width in grid columns. Defaults to `6`.' })
    .exactOptional(),
  height: z
    .int()
    .nullable()
    .meta({ description: 'Height in grid rows. Defaults to `6`.' })
    .exactOptional(),
})

export type UnstableCreatePresetPlacement = z.infer<typeof UnstableCreatePresetPlacementSchema>

export const UnstableCreateDashboardPlacementRequestSchema = z.xor([
  z.intersection(
    z.object({ type: z.literal('widget').exactOptional() }),
    UnstableCreateWidgetPlacementSchema,
  ),
  z.intersection(
    z.object({ type: z.literal('preset').exactOptional() }),
    UnstableCreatePresetPlacementSchema,
  ),
])

export type UnstableCreateDashboardPlacementRequest = z.infer<
  typeof UnstableCreateDashboardPlacementRequestSchema
>

export const UnstableUpdateDashboardPlacementRequestSchema = z.object({
  x: z.int().nullable().meta({ description: 'Grid column (12-column grid).' }).exactOptional(),
  y: z.int().nullable().meta({ description: 'Grid row.' }).exactOptional(),
  width: z.int().nullable().meta({ description: 'Width in grid columns.' }).exactOptional(),
  height: z.int().nullable().meta({ description: 'Height in grid rows.' }).exactOptional(),
})

export type UnstableUpdateDashboardPlacementRequest = z.infer<
  typeof UnstableUpdateDashboardPlacementRequestSchema
>

export const UnstableDeleteDashboardPlacementResponseSchema = z.object({ message: z.string() })

export type UnstableDeleteDashboardPlacementResponse = z.infer<
  typeof UnstableDeleteDashboardPlacementResponseSchema
>

export const UnstableDashboardDefinitionSchema = z.object({
  widgets: z.array(UnstableDashboardPlacementSchema),
})

export type UnstableDashboardDefinition = z.infer<typeof UnstableDashboardDefinitionSchema>

export const UnstableDashboardSchema = z.object({
  id: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  name: z.string(),
  description: z.string(),
  definition: UnstableDashboardDefinitionSchema,
  filters: z
    .array(UnstableDashboardWidgetFilterSchema)
    .meta({ description: 'Dashboard-level filters applied to all widgets on the dashboard.' }),
})

export type UnstableDashboard = z.infer<typeof UnstableDashboardSchema>

export const UnstableDashboardListSchema = z.object({
  data: z.array(UnstableDashboardSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableDashboardList = z.infer<typeof UnstableDashboardListSchema>

export const UnstableCreateDashboardRequestSchema = z.object({
  name: z.string(),
  description: z.string().nullable().exactOptional(),
  definition: UnstableDashboardDefinitionSchema.nullable().exactOptional(),
  filters: z.array(UnstableDashboardWidgetFilterSchema).nullable().exactOptional(),
})

export type UnstableCreateDashboardRequest = z.infer<typeof UnstableCreateDashboardRequestSchema>

export const UnstableUpdateDashboardRequestSchema = z.object({
  name: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  definition: UnstableDashboardDefinitionSchema.nullable().exactOptional(),
  filters: z.array(UnstableDashboardWidgetFilterSchema).nullable().exactOptional(),
})

export type UnstableUpdateDashboardRequest = z.infer<typeof UnstableUpdateDashboardRequestSchema>

export const UnstableDeleteDashboardResponseSchema = z.object({ message: z.string() })

export type UnstableDeleteDashboardResponse = z.infer<typeof UnstableDeleteDashboardResponseSchema>

export const UnstablePublicApiErrorCodeSchema = z
  .enum([
    'authentication_failed',
    'access_denied',
    'invalid_request',
    'invalid_query',
    'invalid_body',
    'resource_not_found',
    'conflict',
    'rate_limited',
    'method_not_allowed',
    'internal_error',
  ])
  .meta({ description: 'Machine-readable error code returned by unstable public API endpoints.' })

export type UnstablePublicApiErrorCode = z.infer<typeof UnstablePublicApiErrorCodeSchema>

export const UnstablePublicApiValidationIssueSchema = z
  .object({ code: z.string(), message: z.string(), path: z.array(z.any()) })
  .meta({
    description: 'A validation issue returned for malformed request bodies or query parameters.',
  })

export type UnstablePublicApiValidationIssue = z.infer<
  typeof UnstablePublicApiValidationIssueSchema
>

export const UnstablePublicApiErrorDetailsSchema = z
  .object({
    issues: z.array(UnstablePublicApiValidationIssueSchema).nullable().exactOptional(),
    field: z.string().nullable().exactOptional(),
    column: z.string().nullable().exactOptional(),
    invalidValues: z.array(z.string()).nullable().exactOptional(),
    allowedValues: z.array(z.string()).nullable().exactOptional(),
    value: z.string().nullable().exactOptional(),
    retryAfterSeconds: z.int().nullable().exactOptional(),
    limit: z.int().nullable().exactOptional(),
    remaining: z.int().nullable().exactOptional(),
    resetAt: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Optional structured context attached to an error.' })

export type UnstablePublicApiErrorDetails = z.infer<typeof UnstablePublicApiErrorDetailsSchema>

export const UnstablePublicApiErrorSchema = z
  .object({
    message: z.string().meta({ description: 'Human-readable description of the failure.' }),
    code: UnstablePublicApiErrorCodeSchema.meta({ description: 'Machine-readable error code.' }),
    details: UnstablePublicApiErrorDetailsSchema.nullable()
      .meta({ description: 'Optional structured error context.' })
      .exactOptional(),
  })
  .meta({ description: 'Standard error envelope for unstable public API endpoints.' })

export type UnstablePublicApiError = z.infer<typeof UnstablePublicApiErrorSchema>

export const UnstableTopicResultsOrderBySchema = z.enum(['timestamp.desc', 'timestamp.asc'])

export type UnstableTopicResultsOrderBy = z.infer<typeof UnstableTopicResultsOrderBySchema>

export const UnstableTopicResultListMetaSchema = z.object({
  cursor: z
    .string()
    .nullable()
    .meta({ description: 'Pass as `cursor` to fetch the next page. Null on the last page.' })
    .exactOptional(),
  comment: z
    .string()
    .nullable()
    .meta({ description: 'Set when the page is shorter than `limit` but more rows may follow.' })
    .exactOptional(),
})

export type UnstableTopicResultListMeta = z.infer<typeof UnstableTopicResultListMetaSchema>

export const UnstableTopicRuleSchema = z.object({
  id: z.string(),
  name: z.string(),
  filter: z
    .array(EvaluationRuleReadFilterSchema)
    .meta({ description: "Observation filter that selects the rule's traces, returned verbatim." }),
  sampling: z
    .number()
    .meta({ description: 'Fraction of matching traces that are processed, between `0` and `1`.' }),
  facetIds: z.array(z.string()).meta({ description: 'Facets the rule runs.' }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type UnstableTopicRule = z.infer<typeof UnstableTopicRuleSchema>

export const UnstableTopicRuleListSchema = z.object({
  data: z.array(UnstableTopicRuleSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicRuleList = z.infer<typeof UnstableTopicRuleListSchema>

export const UnstableTopicSummaryStateSchema = z.enum([
  'complete',
  'not_applicable',
  'insufficient_input',
  'empty_input',
  'input_too_large',
])

export type UnstableTopicSummaryState = z.infer<typeof UnstableTopicSummaryStateSchema>

export const UnstableTopicSummarySchema = z.object({
  traceId: z.string(),
  traceName: z.string(),
  environment: z.string(),
  timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Trace start time.' }),
  facetId: z.string(),
  facetName: z.string(),
  facetVersion: z.int(),
  state: UnstableTopicSummaryStateSchema,
  summary: z
    .string()
    .nullable()
    .meta({ description: 'Set when `state` is `complete`.' })
    .exactOptional(),
  summaryTruncated: z.boolean(),
  createdAt: z.iso.datetime({ offset: true }),
})

export type UnstableTopicSummary = z.infer<typeof UnstableTopicSummarySchema>

export const UnstableTopicWindowSchema = z.object({
  from: z.iso.datetime({ offset: true }),
  to: z.iso.datetime({ offset: true }),
})

export type UnstableTopicWindow = z.infer<typeof UnstableTopicWindowSchema>

export const UnstableTopicSummaryListSchema = z.object({
  window: UnstableTopicWindowSchema,
  data: z.array(UnstableTopicSummarySchema),
  meta: UnstableTopicResultListMetaSchema,
})

export type UnstableTopicSummaryList = z.infer<typeof UnstableTopicSummaryListSchema>

export const UnstableTopicAssignmentStatusSchema = z.enum(['assigned', 'outlier'])

export type UnstableTopicAssignmentStatus = z.infer<typeof UnstableTopicAssignmentStatusSchema>

export const UnstableTopicAssignmentTopicSchema = z.object({
  stableId: z.string().meta({ description: 'Stable topic id.' }),
  versionId: z.string().meta({ description: 'Id of this topic version.' }),
  name: z.string(),
})

export type UnstableTopicAssignmentTopic = z.infer<typeof UnstableTopicAssignmentTopicSchema>

export const UnstableTopicAssignmentSchema = z.object({
  traceId: z.string(),
  timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Trace start time.' }),
  facetId: z.string(),
  facetName: z.string(),
  facetVersion: z.int(),
  ruleId: z
    .string()
    .nullable()
    .meta({
      description: 'The rule whose map assigned the trace. Null when the project has no rule.',
    })
    .exactOptional(),
  status: UnstableTopicAssignmentStatusSchema,
  topic: UnstableTopicAssignmentTopicSchema.nullable()
    .meta({ description: 'Set when `status` is `assigned`.' })
    .exactOptional(),
  mapId: z
    .string()
    .nullable()
    .meta({ description: 'The map that assigned the trace.' })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }),
})

export type UnstableTopicAssignment = z.infer<typeof UnstableTopicAssignmentSchema>

export const UnstableTopicAssignmentListSchema = z.object({
  window: UnstableTopicWindowSchema,
  data: z.array(UnstableTopicAssignmentSchema),
  meta: UnstableTopicResultListMetaSchema,
})

export type UnstableTopicAssignmentList = z.infer<typeof UnstableTopicAssignmentListSchema>

export const UnstableTopicsOrderBySchema = z.enum([
  'traceCount.desc',
  'traceCount.asc',
  'name.asc',
  'name.desc',
])

export type UnstableTopicsOrderBy = z.infer<typeof UnstableTopicsOrderBySchema>

export const UnstableTopicFacetPublishedMapSchema = z.object({
  id: z.string(),
  completedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  topicCount: z.int(),
})

export type UnstableTopicFacetPublishedMap = z.infer<typeof UnstableTopicFacetPublishedMapSchema>

export const UnstableTopicFacetSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  isBuiltIn: z.boolean(),
  active: z
    .boolean()
    .meta({
      description:
        'Whether a Topics rule runs the facet. True for all facets if the project has no rule.',
    }),
  ruleIds: z.array(z.string()).meta({ description: 'The rules that run the facet.' }),
  version: z.int().meta({ description: 'Latest facet version.' }),
  prompt: z.string().meta({ description: 'Prompt of the latest facet version.' }),
  publishedMap: UnstableTopicFacetPublishedMapSchema.nullable()
    .meta({ description: "The facet's current published topic map. Null before the first map." })
    .exactOptional(),
})

export type UnstableTopicFacet = z.infer<typeof UnstableTopicFacetSchema>

export const UnstableTopicFacetListSchema = z.object({
  data: z.array(UnstableTopicFacetSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicFacetList = z.infer<typeof UnstableTopicFacetListSchema>

export const UnstableTopicFacetRefSchema = z.object({
  id: z.string(),
  name: z.string(),
  version: z.int(),
})

export type UnstableTopicFacetRef = z.infer<typeof UnstableTopicFacetRefSchema>

export const UnstableTopicSchema = z.object({
  stableId: z.string().meta({ description: 'Stable topic id, kept across map updates.' }),
  versionId: z.string().meta({ description: 'Id of this topic version.' }),
  name: z.string(),
  description: z.string(),
  facet: UnstableTopicFacetRefSchema,
  ruleId: z
    .string()
    .nullable()
    .meta({
      description: 'The rule whose live map has the topic. Null when the project has no rule.',
    })
    .exactOptional(),
  mapId: z.string().meta({ description: 'The map that produced this topic version.' }),
  traceCount: z
    .int()
    .meta({
      description: 'Traces in the window whose current result for the facet is this topic.',
    }),
})

export type UnstableTopic = z.infer<typeof UnstableTopicSchema>

export const UnstableTopicWithStatusSchema = UnstableTopicSchema

export type UnstableTopicWithStatus = z.infer<typeof UnstableTopicWithStatusSchema>

export const UnstableTopicStatusCountsSchema = z
  .object({
    assigned: z.int(),
    outlier: z.int(),
    awaitingMap: z.int(),
    notApplicable: z.int(),
    insufficientInput: z.int(),
    emptyInput: z.int(),
    inputTooLarge: z.int(),
  })
  .meta({ description: 'Traces in the window by their current result for one facet.' })

export type UnstableTopicStatusCounts = z.infer<typeof UnstableTopicStatusCountsSchema>

export const UnstableTopicFacetCountsSchema = z.object({
  facet: UnstableTopicFacetRefSchema,
  ruleId: z.string().nullable().exactOptional(),
  publishedMapId: z.string().nullable().exactOptional(),
  counts: UnstableTopicStatusCountsSchema,
})

export type UnstableTopicFacetCounts = z.infer<typeof UnstableTopicFacetCountsSchema>

export const UnstableTopicListSchema = z.object({
  window: UnstableTopicWindowSchema,
  data: z.array(UnstableTopicSchema),
  facets: z.array(UnstableTopicFacetCountsSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicList = z.infer<typeof UnstableTopicListSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getApiPublicAnnotationQueuesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: PaginatedAnnotationQueuesSchema,
})

export const postApiPublicAnnotationQueuesHandler = defineHandler({
  json: CreateAnnotationQueueRequestSchema,
  response: AnnotationQueueSchema,
})

export const getApiPublicAnnotationQueuesQueueIdHandler = defineHandler({
  param: z.object({ queueId: z.string() }),
  response: AnnotationQueueSchema,
})

export const getApiPublicAnnotationQueuesQueueIdItemsHandler = defineHandler({
  param: z.object({ queueId: z.string() }),
  query: z.object({
    status: z
      .preprocess((val) => (val === 'null' ? null : val), AnnotationQueueStatusSchema.nullable())
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: PaginatedAnnotationQueueItemsSchema,
})

export const postApiPublicAnnotationQueuesQueueIdItemsHandler = defineHandler({
  param: z.object({ queueId: z.string() }),
  json: CreateAnnotationQueueItemRequestSchema,
  response: AnnotationQueueItemSchema,
})

export const getApiPublicAnnotationQueuesQueueIdItemsItemIdHandler = defineHandler({
  param: z.object({ queueId: z.string(), itemId: z.string() }),
  response: AnnotationQueueItemSchema,
})

export const deleteApiPublicAnnotationQueuesQueueIdItemsItemIdHandler = defineHandler({
  param: z.object({ queueId: z.string(), itemId: z.string() }),
  response: DeleteAnnotationQueueItemResponseSchema,
})

export const patchApiPublicAnnotationQueuesQueueIdItemsItemIdHandler = defineHandler({
  param: z.object({ queueId: z.string(), itemId: z.string() }),
  json: UpdateAnnotationQueueItemRequestSchema,
  response: AnnotationQueueItemSchema,
})

export const postApiPublicAnnotationQueuesQueueIdAssignmentsHandler = defineHandler({
  param: z.object({ queueId: z.string() }),
  json: AnnotationQueueAssignmentRequestSchema,
  response: CreateAnnotationQueueAssignmentResponseSchema,
})

export const deleteApiPublicAnnotationQueuesQueueIdAssignmentsHandler = defineHandler({
  param: z.object({ queueId: z.string() }),
  json: AnnotationQueueAssignmentRequestSchema,
  response: DeleteAnnotationQueueAssignmentResponseSchema,
})

export const getApiPublicIntegrationsBlobStorageHandler = defineHandler({
  response: BlobStorageIntegrationsResponseSchema,
})

export const putApiPublicIntegrationsBlobStorageHandler = defineHandler({
  json: CreateBlobStorageIntegrationRequestSchema,
  response: BlobStorageIntegrationResponseSchema,
})

export const getApiPublicIntegrationsBlobStorageIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BlobStorageIntegrationStatusResponseSchema,
})

export const deleteApiPublicIntegrationsBlobStorageIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BlobStorageIntegrationDeletionResponseSchema,
})

export const getApiPublicCommentsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    objectType: z.string().nullable().exactOptional(),
    objectId: z.string().nullable().exactOptional(),
    authorUserId: z.string().nullable().exactOptional(),
  }),
  response: GetCommentsResponseSchema,
})

export const postApiPublicCommentsHandler = defineHandler({
  json: CreateCommentRequestSchema,
  response: CreateCommentResponseSchema,
})

export const getApiPublicCommentsCommentIdHandler = defineHandler({
  param: z.object({ commentId: z.string() }),
  response: CommentSchema,
})

export const getApiPublicDatasetItemsHandler = defineHandler({
  query: z.object({
    datasetName: z.string().nullable().exactOptional(),
    sourceTraceId: z.string().nullable().exactOptional(),
    sourceObservationId: z.string().nullable().exactOptional(),
    version: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: PaginatedDatasetItemsSchema,
})

export const postApiPublicDatasetItemsHandler = defineHandler({
  json: CreateDatasetItemRequestSchema,
  response: DatasetItemSchema,
})

export const getApiPublicDatasetItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DatasetItemSchema,
})

export const deleteApiPublicDatasetItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeleteDatasetItemResponseSchema,
})

export const getApiPublicV2DatasetsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: PaginatedDatasetsSchema,
})

export const postApiPublicV2DatasetsHandler = defineHandler({
  json: CreateDatasetRequestSchema,
  response: DatasetSchema,
})

export const getApiPublicV2DatasetsDatasetNameHandler = defineHandler({
  param: z.object({ datasetName: z.string() }),
  response: DatasetSchema,
})

export const getApiPublicV2EvaluationRulesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
  }),
  response: EvaluationRulesPageSchema,
})

export const postApiPublicV2EvaluationRulesHandler = defineHandler({
  json: CreateEvaluationRuleRequestSchema,
  response: EvaluationRuleSchema,
})

export const getApiPublicV2EvaluationRulesEvaluationRuleIdHandler = defineHandler({
  param: z.object({ evaluationRuleId: z.string() }),
  response: EvaluationRuleSchema,
})

export const deleteApiPublicV2EvaluationRulesEvaluationRuleIdHandler = defineHandler({
  param: z.object({ evaluationRuleId: z.string() }),
  response: DeletedEvaluationRuleSchema,
})

export const patchApiPublicV2EvaluationRulesEvaluationRuleIdHandler = defineHandler({
  param: z.object({ evaluationRuleId: z.string() }),
  json: UpdateEvaluationRuleRequestSchema,
  response: EvaluationRuleSchema,
})

export const getApiPublicV2EvaluatorsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
  }),
  response: EvaluatorsPageSchema,
})

export const postApiPublicV2EvaluatorsHandler = defineHandler({
  json: CreateEvaluatorRequestSchema,
  response: EvaluatorSchema,
})

export const getApiPublicV2EvaluatorsEvaluatorIdHandler = defineHandler({
  param: z.object({ evaluatorId: z.string() }),
  response: EvaluatorSchema,
})

export const deleteApiPublicV2EvaluatorsEvaluatorIdHandler = defineHandler({
  param: z.object({ evaluatorId: z.string() }),
  response: DeletedEvaluatorSchema,
})

export const patchApiPublicV2EvaluatorsEvaluatorIdHandler = defineHandler({
  param: z.object({ evaluatorId: z.string() }),
  json: UpdateEvaluatorRequestSchema,
  response: EvaluatorSchema,
})

export const getApiPublicV2EvaluatorsEvaluatorIdVersionsHandler = defineHandler({
  param: z.object({ evaluatorId: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
  }),
  response: EvaluatorVersionsPageSchema,
})

export const getApiPublicExperimentsHandler = defineHandler({
  query: z.object({
    fields: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    scoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    fromStartTime: z.iso.datetime({ offset: true }),
    toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    datasetId: z.string().nullable().exactOptional(),
    filter: z.string().nullable().exactOptional(),
  }),
  response: ExperimentsResponseSchema,
})

export const getApiPublicExperimentItemsHandler = defineHandler({
  query: z.object({
    fields: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    scoreLimit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    fromStartTime: z.iso.datetime({ offset: true }),
    toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    experimentId: z.string().nullable().exactOptional(),
    experimentName: z.string().nullable().exactOptional(),
    experimentItemId: z.string().nullable().exactOptional(),
    datasetId: z.string().nullable().exactOptional(),
    filter: z.string().nullable().exactOptional(),
  }),
  response: ExperimentItemsResponseSchema,
})

export const postApiPublicFeedbackHandler = defineHandler({
  json: SubmitFeedbackRequestSchema,
  response: SubmitFeedbackResponseSchema,
})

export const getApiPublicHealthHandler = defineHandler({ response: HealthResponseSchema })

export const getApiPublicLlmConnectionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: PaginatedLlmConnectionsSchema,
})

export const putApiPublicLlmConnectionsHandler = defineHandler({
  json: UpsertLlmConnectionRequestSchema,
  response: LlmConnectionSchema,
})

export const deleteApiPublicLlmConnectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeleteLlmConnectionResponseSchema,
})

export const getApiPublicOrganizationsLlmConnectionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: PaginatedLlmConnectionsSchema,
})

export const putApiPublicOrganizationsLlmConnectionsHandler = defineHandler({
  json: UpsertLlmConnectionRequestSchema,
  response: LlmConnectionSchema,
})

export const deleteApiPublicOrganizationsLlmConnectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeleteLlmConnectionResponseSchema,
})

export const getApiPublicMediaMediaIdHandler = defineHandler({
  param: z.object({ mediaId: z.string() }),
  response: GetMediaResponseSchema,
})

export const patchApiPublicMediaMediaIdHandler = defineHandler({
  param: z.object({ mediaId: z.string() }),
  json: PatchMediaBodySchema,
})

export const postApiPublicMediaHandler = defineHandler({
  json: GetMediaUploadUrlRequestSchema,
  response: GetMediaUploadUrlResponseSchema,
})

export const getApiPublicV2MetricsHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: MetricsV2ResponseSchema,
})

export const getApiPublicModelsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: PaginatedModelsSchema,
})

export const postApiPublicModelsHandler = defineHandler({
  json: CreateModelRequestSchema,
  response: ModelSchema,
})

export const getApiPublicModelsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ModelSchema,
})

export const putApiPublicModelsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CreateModelRequestSchema,
  response: ModelSchema,
})

export const deleteApiPublicModelsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiPublicV2ObservationsHandler = defineHandler({
  query: z.object({
    fields: z.string().nullable().exactOptional(),
    expandMetadata: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    parseIoAsJson: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
    name: z.string().nullable().exactOptional(),
    userId: z.string().nullable().exactOptional(),
    sessionId: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
    traceId: z.string().nullable().exactOptional(),
    level: z
      .preprocess((val) => (val === 'null' ? null : val), ObservationLevelSchema.nullable())
      .exactOptional(),
    parentObservationId: z.string().nullable().exactOptional(),
    isRootObservation: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
    environment: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().nullable()),
      )
      .exactOptional(),
    fromStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    version: z.string().nullable().exactOptional(),
    filter: z.string().nullable().exactOptional(),
  }),
  response: ObservationsV2ResponseSchema,
})

export const postApiPublicOtelV1TracesHandler = defineHandler({
  json: z.object({
    resourceSpans: z
      .array(OtelResourceSpanSchema)
      .meta({
        description:
          'Array of resource spans containing trace data as defined in the OTLP specification',
      }),
  }),
  response: OtelTraceResponseSchema,
})

export const getApiPublicOrganizationsModelsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    scope: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        OrganizationModelScopeFilterSchema.nullable(),
      )
      .exactOptional(),
    search: z.string().nullable().exactOptional(),
  }),
  response: PaginatedOrganizationModelsSchema,
})

export const putApiPublicOrganizationsModelsHandler = defineHandler({
  json: UpsertOrganizationModelRequestSchema,
  response: OrganizationModelSchema,
})

export const getApiPublicOrganizationsModelsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OrganizationModelSchema,
})

export const deleteApiPublicOrganizationsModelsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeleteOrganizationModelResponseSchema,
})

export const getApiPublicOrganizationsMembershipsHandler = defineHandler({
  response: MembershipsResponseSchema,
})

export const putApiPublicOrganizationsMembershipsHandler = defineHandler({
  json: MembershipRequestSchema,
  response: MembershipResponseSchema,
})

export const deleteApiPublicOrganizationsMembershipsHandler = defineHandler({
  json: DeleteMembershipRequestSchema,
  response: MembershipDeletionResponseSchema,
})

export const getApiPublicProjectsProjectIdMembershipsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: MembershipsResponseSchema,
})

export const putApiPublicProjectsProjectIdMembershipsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: MembershipRequestSchema,
  response: MembershipResponseSchema,
})

export const deleteApiPublicProjectsProjectIdMembershipsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: DeleteMembershipRequestSchema,
  response: MembershipDeletionResponseSchema,
})

export const getApiPublicOrganizationsProjectsHandler = defineHandler({
  response: OrganizationProjectsResponseSchema,
})

export const getApiPublicOrganizationsApiKeysHandler = defineHandler({
  response: OrganizationApiKeysResponseSchema,
})

export const getApiPublicProjectsHandler = defineHandler({ response: ProjectsSchema })

export const postApiPublicProjectsHandler = defineHandler({
  json: z.object({
    name: z.string(),
    metadata: z
      .any()
      .nullable()
      .meta({ description: 'Optional metadata for the project' })
      .exactOptional(),
    retention: z
      .int()
      .meta({
        description:
          'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
      }),
  }),
  response: ProjectSchema,
})

export const putApiPublicProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: z.object({
    name: z.string(),
    metadata: z
      .any()
      .nullable()
      .meta({ description: 'Optional metadata for the project' })
      .exactOptional(),
    retention: z
      .int()
      .nullable()
      .meta({
        description:
          'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
      })
      .exactOptional(),
  }),
  response: ProjectSchema,
})

export const deleteApiPublicProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ProjectDeletionResponseSchema,
})

export const getApiPublicProjectsProjectIdApiKeysHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ApiKeyListSchema,
})

export const postApiPublicProjectsProjectIdApiKeysHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: z.object({
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
      })
      .exactOptional(),
    note: z
      .string()
      .nullable()
      .meta({
        description:
          'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
        deprecated: true,
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
      })
      .exactOptional(),
    publicKey: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
      })
      .exactOptional(),
    secretKey: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
      })
      .exactOptional(),
  }),
  response: ApiKeyResponseSchema,
})

export const deleteApiPublicProjectsProjectIdApiKeysApiKeyIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), apiKeyId: z.string() }),
  response: ApiKeyDeletionResponseSchema,
})

export const patchApiPublicV2PromptsNameVersionsVersionHandler = defineHandler({
  param: z.object({
    name: z.string(),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    newLabels: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
      })
      .exactOptional(),
    removeLabels: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
      })
      .exactOptional(),
  }),
  response: PromptSchema,
})

export const getApiPublicV2PromptsPromptNameHandler = defineHandler({
  param: z.object({ promptName: z.string() }),
  query: z.object({
    version: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    label: z.string().nullable().exactOptional(),
    resolve: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
  }),
  response: PromptSchema,
})

export const deleteApiPublicV2PromptsPromptNameHandler = defineHandler({
  param: z.object({ promptName: z.string() }),
  query: z.object({
    label: z.string().nullable().exactOptional(),
    version: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
})

export const getApiPublicV3PromptsHandler = defineHandler({
  query: z.object({
    name: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    tag: z.string().nullable().exactOptional(),
    version: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filter: z.string().nullable().exactOptional(),
  }),
  response: PromptMetaListV3ResponseSchema,
})

export const getApiPublicV2PromptsHandler = defineHandler({
  query: z.object({
    name: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    tag: z.string().nullable().exactOptional(),
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filter: z.string().nullable().exactOptional(),
  }),
  response: PromptMetaListResponseSchema,
})

export const postApiPublicV2PromptsHandler = defineHandler({
  json: CreatePromptRequestSchema,
  response: PromptSchema,
})

export const getApiPublicScimServiceProviderConfigHandler = defineHandler({
  response: ServiceProviderConfigSchema,
})

export const getApiPublicScimResourceTypesHandler = defineHandler({
  response: ResourceTypesResponseSchema,
})

export const getApiPublicScimSchemasHandler = defineHandler({ response: SchemasResponseSchema })

export const getApiPublicScimUsersHandler = defineHandler({
  query: z.object({
    filter: z.string().nullable().exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: ScimUsersListResponseSchema,
})

export const postApiPublicScimUsersHandler = defineHandler({
  json: z.object({
    userName: z.string().meta({ description: "User's email address (required)" }),
    name: ScimNameSchema.meta({ description: "User's name information" }),
    emails: z
      .array(ScimEmailSchema)
      .nullable()
      .meta({ description: "User's email addresses" })
      .exactOptional(),
    active: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the user is active' })
      .exactOptional(),
    password: z
      .string()
      .nullable()
      .meta({
        description:
          'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
        deprecated: true,
      })
      .exactOptional(),
  }),
  response: ScimUserSchema,
})

export const getApiPublicScimUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: ScimUserSchema,
})

export const deleteApiPublicScimUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: EmptyResponseSchema,
})

export const getApiPublicScoreConfigsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: ScoreConfigsSchema,
})

export const postApiPublicScoreConfigsHandler = defineHandler({
  json: CreateScoreConfigRequestSchema,
  response: ScoreConfigSchema,
})

export const getApiPublicScoreConfigsConfigIdHandler = defineHandler({
  param: z.object({ configId: z.string() }),
  response: ScoreConfigSchema,
})

export const patchApiPublicScoreConfigsConfigIdHandler = defineHandler({
  param: z.object({ configId: z.string() }),
  json: UpdateScoreConfigRequestSchema,
  response: ScoreConfigSchema,
})

export const postApiPublicScoresHandler = defineHandler({
  json: CreateScoresRequestSchema,
  response: CreateScoresResponseSchema,
})

export const deleteApiPublicScoresScoreIdHandler = defineHandler({
  param: z.object({ scoreId: z.string() }),
})

export const getApiPublicV3ScoresHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    fields: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    source: z.string().nullable().exactOptional(),
    dataType: z.string().nullable().exactOptional(),
    environment: z.string().nullable().exactOptional(),
    configId: z.string().nullable().exactOptional(),
    queueId: z.string().nullable().exactOptional(),
    authorUserId: z.string().nullable().exactOptional(),
    value: z.string().nullable().exactOptional(),
    valueMin: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable(),
      )
      .exactOptional(),
    valueMax: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable(),
      )
      .exactOptional(),
    traceId: z.string().nullable().exactOptional(),
    sessionId: z.string().nullable().exactOptional(),
    observationId: z.string().nullable().exactOptional(),
    experimentId: z.string().nullable().exactOptional(),
    fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  response: GetScoresV3ResponseSchema,
})

export const getApiPublicSkillsHandler = defineHandler({
  query: z.object({
    name: z.string().nullable().exactOptional(),
    search: z.string().nullable().exactOptional(),
    tag: z.string().nullable().exactOptional(),
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  response: SkillMetaListResponseSchema,
})

export const postApiPublicSkillsHandler = defineHandler({
  json: CreateSkillVersionRequestSchema,
  response: SkillVersionSchema,
})

export const getApiPublicSkillsSkillNameHandler = defineHandler({
  param: z.object({ skillName: z.string() }),
  query: z.object({
    version: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    label: z.string().nullable().exactOptional(),
    includeContent: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
  }),
  response: SkillVersionSchema,
})

export const patchApiPublicSkillsSkillNameHandler = defineHandler({
  param: z.object({ skillName: z.string() }),
  json: UpdateSkillRequestSchema,
  response: SkillVersionSchema,
})

export const getApiPublicSkillsFilesContentHandler = defineHandler({
  query: z.object({ sha256Hashes: z.string() }),
  response: SkillFileContentsResponseSchema,
})

export const deleteApiPublicSkillsSkillNameVersionsSkillVersionHandler = defineHandler({
  param: z.object({
    skillName: z.string(),
    skillVersion: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DeleteSkillVersionResponseSchema,
})

export const patchApiPublicSkillsSkillNameVersionsSkillVersionHandler = defineHandler({
  param: z.object({
    skillName: z.string(),
    skillVersion: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UpdateSkillLabelsRequestSchema,
  response: SkillVersionSchema,
})

export const deleteApiPublicTracesTraceIdHandler = defineHandler({
  param: z.object({ traceId: z.string() }),
  response: DeleteTraceResponseSchema,
})

export const deleteApiPublicTracesHandler = defineHandler({
  json: z.object({
    traceIds: z.array(z.string()).meta({ description: 'List of trace IDs to delete' }),
  }),
  response: DeleteTraceResponseSchema,
})

export const getApiPublicUnstableOrganizationsBillableUnitsHandler = defineHandler({
  query: z.object({
    fromTimestamp: z.iso.datetime({ offset: true }),
    toTimestamp: z.iso.datetime({ offset: true }),
    granularity: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        UnstableBillableUnitsGranularitySchema.nullable(),
      )
      .exactOptional(),
  }),
  response: UnstableBillableUnitsResponseSchema,
})

export const getApiPublicUnstableDashboardWidgetsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: UnstableDashboardWidgetListSchema,
})

export const postApiPublicUnstableDashboardWidgetsHandler = defineHandler({
  json: UnstableCreateDashboardWidgetRequestSchema,
  response: UnstableDashboardWidgetSchema,
})

export const getApiPublicUnstableDashboardWidgetsWidgetIdHandler = defineHandler({
  param: z.object({ widgetId: z.string() }),
  response: UnstableDashboardWidgetSchema,
})

export const deleteApiPublicUnstableDashboardWidgetsWidgetIdHandler = defineHandler({
  param: z.object({ widgetId: z.string() }),
  response: UnstableDeleteDashboardWidgetResponseSchema,
})

export const patchApiPublicUnstableDashboardWidgetsWidgetIdHandler = defineHandler({
  param: z.object({ widgetId: z.string() }),
  json: UnstableUpdateDashboardWidgetRequestSchema,
  response: UnstableDashboardWidgetSchema,
})

export const getApiPublicUnstableDashboardsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: UnstableDashboardListSchema,
})

export const postApiPublicUnstableDashboardsHandler = defineHandler({
  json: UnstableCreateDashboardRequestSchema,
  response: UnstableDashboardSchema,
})

export const getApiPublicUnstableDashboardsDashboardIdHandler = defineHandler({
  param: z.object({ dashboardId: z.string() }),
  response: UnstableDashboardSchema,
})

export const deleteApiPublicUnstableDashboardsDashboardIdHandler = defineHandler({
  param: z.object({ dashboardId: z.string() }),
  response: UnstableDeleteDashboardResponseSchema,
})

export const patchApiPublicUnstableDashboardsDashboardIdHandler = defineHandler({
  param: z.object({ dashboardId: z.string() }),
  json: UnstableUpdateDashboardRequestSchema,
  response: UnstableDashboardSchema,
})

export const postApiPublicUnstableDashboardsDashboardIdPlacementsHandler = defineHandler({
  param: z.object({ dashboardId: z.string() }),
  json: UnstableCreateDashboardPlacementRequestSchema,
  response: UnstableDashboardPlacementSchema,
})

export const deleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdHandler =
  defineHandler({
    param: z.object({ dashboardId: z.string(), placementId: z.string() }),
    response: UnstableDeleteDashboardPlacementResponseSchema,
  })

export const patchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdHandler =
  defineHandler({
    param: z.object({ dashboardId: z.string(), placementId: z.string() }),
    json: UnstableUpdateDashboardPlacementRequestSchema,
    response: UnstableDashboardPlacementSchema,
  })

export const getApiPublicUnstableTopicFacetsHandler = defineHandler({
  query: z.object({
    filter: z.string().nullable().exactOptional(),
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: UnstableTopicFacetListSchema,
})

export const getApiPublicUnstableTopicFacetsFacetIdHandler = defineHandler({
  param: z.object({ facetId: z.string() }),
  response: UnstableTopicFacetSchema,
})

export const getApiPublicUnstableTopicsHandler = defineHandler({
  query: z.object({
    fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filter: z.string().nullable().exactOptional(),
    orderBy: z
      .preprocess((val) => (val === 'null' ? null : val), UnstableTopicsOrderBySchema.nullable())
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: UnstableTopicListSchema,
})

export const getApiPublicUnstableTopicsTopicStableIdHandler = defineHandler({
  param: z.object({ topicStableId: z.string() }),
  query: z.object({
    fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  }),
  response: UnstableTopicWithStatusSchema,
})

export const getApiPublicUnstableTopicRulesHandler = defineHandler({
  query: z.object({
    filter: z.string().nullable().exactOptional(),
    page: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: UnstableTopicRuleListSchema,
})

export const getApiPublicUnstableTopicRulesRuleIdHandler = defineHandler({
  param: z.object({ ruleId: z.string() }),
  response: UnstableTopicRuleSchema,
})

export const getApiPublicUnstableTopicSummariesHandler = defineHandler({
  query: z.object({
    fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filter: z.string().nullable().exactOptional(),
    truncateSummaries: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
    orderBy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        UnstableTopicResultsOrderBySchema.nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
  }),
  response: UnstableTopicSummaryListSchema,
})

export const getApiPublicUnstableTopicAssignmentsHandler = defineHandler({
  query: z.object({
    fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    filter: z.string().nullable().exactOptional(),
    orderBy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        UnstableTopicResultsOrderBySchema.nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable(),
      )
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
  }),
  response: UnstableTopicAssignmentListSchema,
})
