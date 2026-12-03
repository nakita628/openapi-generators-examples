import { t } from 'elysia'

export const AnnotationQueueStatusSchema = t.UnionEnum(['PENDING', 'COMPLETED'], {
  title: 'AnnotationQueueStatus',
  default: undefined,
})

export const AnnotationQueueObjectTypeSchema = t.UnionEnum(['TRACE', 'OBSERVATION', 'SESSION'], {
  title: 'AnnotationQueueObjectType',
  default: undefined,
})

export const AnnotationQueueSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    description: t.Union([t.String(), t.Null()]),
    scoreConfigIds: t.Array(t.String()),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  },
  { title: 'AnnotationQueue' },
)

export const AnnotationQueueItemSchema = t.Object(
  {
    id: t.String(),
    queueId: t.String(),
    objectId: t.String(),
    objectType: AnnotationQueueObjectTypeSchema,
    status: AnnotationQueueStatusSchema,
    completedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  },
  { title: 'AnnotationQueueItem' },
)

export const UtilsMetaResponseSchema = t.Object(
  {
    page: t.Integer({ maximum: 9007199254740991, description: 'current page number' }),
    limit: t.Integer({ maximum: 9007199254740991, description: 'number of items per page' }),
    totalItems: t.Integer({
      maximum: 9007199254740991,
      description: 'number of total items given the current filters/selection (if any)',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      description: 'number of total pages given the current limit',
    }),
  },
  { title: 'utilsMetaResponse' },
)

export const PaginatedAnnotationQueuesSchema = t.Object(
  { data: t.Array(AnnotationQueueSchema), meta: UtilsMetaResponseSchema },
  { title: 'PaginatedAnnotationQueues' },
)

export const PaginatedAnnotationQueueItemsSchema = t.Object(
  { data: t.Array(AnnotationQueueItemSchema), meta: UtilsMetaResponseSchema },
  { title: 'PaginatedAnnotationQueueItems' },
)

export const CreateAnnotationQueueRequestSchema = t.Object(
  {
    name: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    scoreConfigIds: t.Array(t.String()),
  },
  { title: 'CreateAnnotationQueueRequest' },
)

export const CreateAnnotationQueueItemRequestSchema = t.Object(
  {
    objectId: t.String(),
    objectType: AnnotationQueueObjectTypeSchema,
    status: t.Optional(AnnotationQueueStatusSchema),
  },
  { title: 'CreateAnnotationQueueItemRequest' },
)

export const UpdateAnnotationQueueItemRequestSchema = t.Object(
  { status: t.Optional(AnnotationQueueStatusSchema) },
  { title: 'UpdateAnnotationQueueItemRequest' },
)

export const DeleteAnnotationQueueItemResponseSchema = t.Object(
  { success: t.Boolean(), message: t.String() },
  { title: 'DeleteAnnotationQueueItemResponse' },
)

export const AnnotationQueueAssignmentRequestSchema = t.Object(
  { userId: t.String() },
  { title: 'AnnotationQueueAssignmentRequest' },
)

export const DeleteAnnotationQueueAssignmentResponseSchema = t.Object(
  { success: t.Boolean() },
  { title: 'DeleteAnnotationQueueAssignmentResponse' },
)

export const CreateAnnotationQueueAssignmentResponseSchema = t.Object(
  { userId: t.String(), queueId: t.String(), projectId: t.String() },
  { title: 'CreateAnnotationQueueAssignmentResponse' },
)

export const BlobStorageIntegrationTypeSchema = t.UnionEnum(
  ['S3', 'S3_COMPATIBLE', 'AZURE_BLOB_STORAGE', 'GOOGLE_CLOUD_STORAGE'],
  { title: 'BlobStorageIntegrationType', default: undefined },
)

export const BlobStorageIntegrationAuthTypeSchema = t.UnionEnum(['ACCESS_KEYS', 'ROLE_ARN'], {
  title: 'BlobStorageIntegrationAuthType',
  description:
    "How Langfuse authenticates to the bucket.\n- `ACCESS_KEYS`: stored access key ID and secret access key.\n- `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`, using a session limited to writing under the configured prefix. Requires an Enterprise plan and a deployment that configures a cross-account role; `crossAccountRoleArn` is not null when both apply.",
  default: undefined,
})

export const BlobStorageIntegrationFileTypeSchema = t.UnionEnum(
  ['JSON', 'CSV', 'JSONL', 'PARQUET'],
  {
    title: 'BlobStorageIntegrationFileType',
    description:
      'File format for exported data. `PARQUET` is a columnar binary format encoded and compressed by the storage engine; gzip compression does not apply to it. Note that the model-price columns (`input_price`, `output_price`, `total_price`) are not included in Parquet observation exports.',
    default: undefined,
  },
)

export const BlobStorageIntegrationFileTypeResponseSchema = t.UnionEnum(
  ['JSON', 'CSV', 'JSONL', 'PARQUET'],
  {
    title: 'BlobStorageIntegrationFileTypeResponse',
    description: 'File type reported for an existing integration.',
    default: undefined,
  },
)

export const BlobStorageExportModeSchema = t.UnionEnum(
  ['FULL_HISTORY', 'FROM_TODAY', 'FROM_CUSTOM_DATE'],
  { title: 'BlobStorageExportMode', default: undefined },
)

export const BlobStorageExportFrequencySchema = t.UnionEnum(
  ['every_20_minutes', 'hourly', 'daily', 'weekly'],
  { title: 'BlobStorageExportFrequency', default: undefined },
)

export const BlobStorageExportSourceSchema = t.UnionEnum(
  ['LEGACY_TRACES_OBSERVATIONS', 'OBSERVATIONS_V2', 'LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS'],
  {
    title: 'BlobStorageExportSource',
    description:
      'What data the integration exports.\n- `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted.\n- `OBSERVATIONS_V2`: same data model as the `/api/public/v2/observations` endpoint, plus scores. Columns are controlled by `exportFieldGroups`.\n- `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS`: both sets. Observation columns of both portions are controlled by `exportFieldGroups`.\n\n**Note:** which sources a deployment accepts depends on how far it has moved to the v4 data model. `OBSERVATIONS_V2` and the enriched-observations portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the enriched observations table, so they require a deployment that already populates it. `LEGACY_TRACES_OBSERVATIONS` and the legacy portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the legacy traces and observations tables, so they require a deployment that still populates those. A deployment part-way through the migration populates both and accepts every source. Selecting a source the deployment cannot serve is rejected with `400`, rather than exporting an empty result. See https://langfuse.com/docs/v4.',
    default: undefined,
  },
)

export const BlobStorageExportFieldGroupSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'BlobStorageExportFieldGroup',
    description:
      'Field group selecting which columns are included in the export. Applies to all export sources.\n- Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations export.\n- Score groups (`score_` prefix) add optional columns to the scores export. The core score columns (`id`, `timestamp`, `trace_id`, `name`, `value`, …) are always exported and are not a selectable group; score groups add columns on top of them. `score_metadata` adds the score `metadata` column. `score_provenance` adds the references to where a score came from: `author_user_id`, `config_id`, `queue_id`, `evaluator_id`, `evaluation_rule_id`, `execution_trace_id`. Score groups are never selected by default.',
    default: undefined,
  },
)

export const CreateBlobStorageIntegrationRequestSchema = t.Object(
  {
    projectId: t.String({
      description: 'ID of the project in which to configure the blob storage integration',
    }),
    type: BlobStorageIntegrationTypeSchema,
    bucketName: t.String({
      description:
        'Name of the storage bucket. For AZURE_BLOB_STORAGE, must be a valid Azure container name (3-63 chars, lowercase letters, numbers, and hyphens only, must start and end with a letter or number, no consecutive hyphens). For GOOGLE_CLOUD_STORAGE with default credentials, the bucket must be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`.',
    }),
    endpoint: t.Optional(
      t.Union([
        t.String({
          description:
            'Custom endpoint URL (required for S3_COMPATIBLE type). Ignored for GOOGLE_CLOUD_STORAGE.',
        }),
        t.Null(),
      ]),
    ),
    region: t.String({
      description:
        'Storage region used by S3-compatible clients (AWS, GCS, Cloudflare R2, MinIO, Azure location IDs such as eastus, OCI). Leading and trailing whitespace is removed. The remaining value must be 1-63 letters, numbers, or hyphens, and cannot start or end with a hyphen. Examples: us-east-1, europe-west1, eastus, auto. Not used by GOOGLE_CLOUD_STORAGE; pass auto.',
    }),
    authType: t.Optional(BlobStorageIntegrationAuthTypeSchema),
    roleArn: t.Optional(
      t.Union([
        t.String({
          description:
            'ARN of the IAM role in your AWS account that Langfuse assumes when `authType` is `ROLE_ARN`, e.g. `arn:aws:iam::123456789012:role/langfuse-export`. When omitted on update, the stored role ARN is kept.',
        }),
        t.Null(),
      ]),
    ),
    accessKeyId: t.Optional(
      t.Union([
        t.String({
          description:
            'Access key ID for authentication. Not used for GOOGLE_CLOUD_STORAGE or when `authType` is `ROLE_ARN`.',
        }),
        t.Null(),
      ]),
    ),
    secretAccessKey: t.Optional(
      t.Union([
        t.String({
          description:
            "Secret access key for authentication (will be encrypted when stored). When omitted on update, the stored secret is kept, unless the type changes between GOOGLE_CLOUD_STORAGE and another type.\n\nFor GOOGLE_CLOUD_STORAGE, a GCP service account JSON key. On self-hosted deployments, pass `__GCS_DEFAULT_CREDENTIALS__` instead to use the deployment's Application Default Credentials; the bucket must then be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`. Default credentials are not available on Langfuse Cloud.",
        }),
        t.Null(),
      ]),
    ),
    prefix: t.Optional(
      t.Union([
        t.String({
          description: 'Path prefix for exported files (must end with forward slash if provided)',
        }),
        t.Null(),
      ]),
    ),
    exportFrequency: BlobStorageExportFrequencySchema,
    enabled: t.Boolean({ description: 'Whether the integration is active' }),
    forcePathStyle: t.Boolean({ description: 'Use path-style URLs for S3 requests' }),
    fileType: BlobStorageIntegrationFileTypeSchema,
    exportMode: BlobStorageExportModeSchema,
    exportStartDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Custom start date for exports (required when exportMode is FROM_CUSTOM_DATE). Must not be in the future (27 h tolerance for timezone differences).',
        }),
        t.Null(),
      ]),
    ),
    compressed: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Enable gzip compression for exported files (.csv.gz, .json.gz, .jsonl.gz). Defaults to true.',
        }),
        t.Null(),
      ]),
    ),
    exportSource: t.Optional(BlobStorageExportSourceSchema),
    exportFieldGroups: t.Optional(
      t.Union([
        t.Array(BlobStorageExportFieldGroupSchema, {
          description:
            'Field groups to include in each exported observation and score row. Applies to all export sources; must include the observation `core` group if provided. Core score columns are always exported; score groups add columns on top. When omitted on create, all observation groups are selected and no score groups. When omitted on update, the existing value is preserved.\n\n`exportFieldGroups` requires `exportSource` to be provided in the same request.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'CreateBlobStorageIntegrationRequest' },
)

export const BlobStorageIntegrationResponseSchema = t.Object(
  {
    id: t.String(),
    projectId: t.String(),
    type: BlobStorageIntegrationTypeSchema,
    bucketName: t.String(),
    endpoint: t.Union([t.String(), t.Null()]),
    region: t.String(),
    authType: BlobStorageIntegrationAuthTypeSchema,
    accessKeyId: t.Union([t.String(), t.Null()]),
    roleArn: t.Union([
      t.String({
        description:
          'IAM role Langfuse assumes. May be set while `authType` is `ACCESS_KEYS` if the integration used `ROLE_ARN` before.',
      }),
      t.Null(),
    ]),
    externalId: t.Union([
      t.String({
        description:
          "External ID Langfuse passes when assuming `roleArn`. Require it in the role's trust policy with an `sts:ExternalId` condition. Null until the integration first uses `ROLE_ARN`.",
      }),
      t.Null(),
    ]),
    crossAccountRoleArn: t.Union([
      t.String({
        description:
          'Langfuse role that must be trusted by `roleArn`. Null when the deployment does not support IAM role auth or the organization is not on an Enterprise plan.',
      }),
      t.Null(),
    ]),
    prefix: t.String(),
    exportFrequency: BlobStorageExportFrequencySchema,
    enabled: t.Boolean(),
    forcePathStyle: t.Boolean(),
    fileType: BlobStorageIntegrationFileTypeResponseSchema,
    exportMode: BlobStorageExportModeSchema,
    exportStartDate: t.Union([t.Date(), t.Null()]),
    compressed: t.Boolean(),
    exportSource: BlobStorageExportSourceSchema,
    exportFieldGroups: t.Union([
      t.Array(BlobStorageExportFieldGroupSchema, {
        description:
          'Field groups included in each exported observation and score row. An empty list is treated as all observation groups and no score groups during export. Core score columns are always exported.',
      }),
      t.Null(),
    ]),
    nextSyncAt: t.Union([t.Date(), t.Null()]),
    lastSyncAt: t.Union([t.Date(), t.Null()]),
    lastError: t.Union([t.String(), t.Null()]),
    lastErrorAt: t.Union([t.Date(), t.Null()]),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  },
  { title: 'BlobStorageIntegrationResponse' },
)

export const BlobStorageIntegrationsResponseSchema = t.Object(
  { data: t.Array(BlobStorageIntegrationResponseSchema) },
  { title: 'BlobStorageIntegrationsResponse' },
)

export const BlobStorageSyncStatusSchema = t.UnionEnum(
  ['idle', 'running', 'queued', 'up_to_date', 'disabled', 'error'],
  {
    title: 'BlobStorageSyncStatus',
    description:
      'Sync status of the blob storage integration:\n- `disabled` — integration is not enabled\n- `error` — last export failed (see `lastError` for details)\n- `running` — an export job is currently being processed\n- `queued` — next export is overdue (`nextSyncAt` is in the past) and waiting to be picked up by the worker\n- `idle` — enabled but has never exported yet and no export is queued\n- `up_to_date` — all available data has been exported; next export is scheduled for the future\n\n**ETL usage**: poll this endpoint and check for `up_to_date` status. Compare `lastSyncAt` against your\nETL bookmark to determine if new data is available. Note that exports run with a 20-minute lag buffer,\nso `lastSyncAt` will always be at least 20 minutes behind real-time.',
    default: undefined,
  },
)

export const BlobStorageIntegrationStatusResponseSchema = t.Object(
  {
    id: t.String(),
    projectId: t.String(),
    syncStatus: BlobStorageSyncStatusSchema,
    enabled: t.Boolean(),
    lastSyncAt: t.Union([
      t.Date({
        description:
          'End of the last successfully exported time window. Compare against your ETL bookmark to determine if new data is available. Null if the integration has never synced.',
      }),
      t.Null(),
    ]),
    nextSyncAt: t.Union([
      t.Date({
        description: 'When the next export is scheduled. Null if no sync has occurred yet.',
      }),
      t.Null(),
    ]),
    lastError: t.Union([
      t.String({
        description:
          'Raw error message from the storage provider (S3/Azure/GCS) if the last export failed. Cleared on successful export.',
      }),
      t.Null(),
    ]),
    lastErrorAt: t.Union([
      t.Date({ description: 'When the last error occurred. Cleared on successful export.' }),
      t.Null(),
    ]),
  },
  { title: 'BlobStorageIntegrationStatusResponse' },
)

export const BlobStorageIntegrationDeletionResponseSchema = t.Object(
  { message: t.String() },
  { title: 'BlobStorageIntegrationDeletionResponse' },
)

export const CreateCommentRequestSchema = t.Object(
  {
    projectId: t.String({ description: 'The id of the project to attach the comment to.' }),
    objectType: t.String({
      description:
        'The type of the object to attach the comment to (trace, observation, session, prompt).',
    }),
    objectId: t.String({
      description:
        'The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown.',
    }),
    content: t.String({
      description:
        'The content of the comment. May include markdown. Currently limited to 5000 characters.',
    }),
    authorUserId: t.Optional(
      t.Union([
        t.String({
          description:
            'The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'CreateCommentRequest' },
)

export const CreateCommentResponseSchema = t.Object(
  { id: t.String({ description: 'The id of the created object in Langfuse' }) },
  { title: 'CreateCommentResponse' },
)

export const CommentObjectTypeSchema = t.UnionEnum(['TRACE', 'OBSERVATION', 'SESSION', 'PROMPT'], {
  title: 'CommentObjectType',
  default: undefined,
})

export const CommentSchema = t.Object(
  {
    id: t.String(),
    projectId: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    objectType: CommentObjectTypeSchema,
    objectId: t.String(),
    content: t.String(),
    authorUserId: t.Optional(
      t.Union([t.String({ description: 'The user ID of the comment author' }), t.Null()]),
    ),
  },
  { title: 'Comment' },
)

export const GetCommentsResponseSchema = t.Object(
  { data: t.Array(CommentSchema), meta: UtilsMetaResponseSchema },
  { title: 'GetCommentsResponse' },
)

export const DeprecationSchema = t.Object(
  {
    message: t.String({
      description: 'Human- and agent-readable summary of the deprecation and its replacement.',
    }),
    replacement: t.Optional(
      t.Union([
        t.String({
          description:
            'The replacement endpoint, e.g. "GET /api/public/v2/observations". Omitted when the endpoint is being removed without a direct replacement.',
        }),
        t.Null(),
      ]),
    ),
    docsUrl: t.Optional(
      t.Union([
        t.String({
          description: 'Link to the migration documentation (markdown), when available.',
        }),
        t.Null(),
      ]),
    ),
    sunsetAt: t.Optional(
      t.Union([
        t.String({
          description:
            'ISO date after which the endpoint may stop working, when a removal date is committed.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Deprecation',
    description:
      'Migration signal returned by deprecated endpoints. Optional fields are omitted when they have no value.',
  },
)

export const ObservationLevelSchema = t.UnionEnum(['DEBUG', 'DEFAULT', 'WARNING', 'ERROR'], {
  title: 'ObservationLevel',
  default: undefined,
})

export const ObservationV2Schema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of the observation' }),
    traceId: t.Union([
      t.String({ description: 'The trace ID associated with the observation' }),
      t.Null(),
    ]),
    startTime: t.Date({ description: 'The start time of the observation' }),
    endTime: t.Union([t.Date({ description: 'The end time of the observation' }), t.Null()]),
    projectId: t.String({ description: 'The project ID this observation belongs to' }),
    parentObservationId: t.Union([
      t.String({
        description:
          'The physical parent observation ID, if present.\nObservations marked as app roots by the SDK may retain a non-null parent ID.',
      }),
      t.Null(),
    ]),
    type: t.String({ description: 'The type of the observation (e.g. GENERATION, SPAN, EVENT)' }),
    isRootObservation: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether this observation is a logical root.\nThis is true for observations without a physical parent and observations marked as app roots by the SDK.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'The name of the observation' }), t.Null()])),
    level: t.Optional(ObservationLevelSchema),
    statusMessage: t.Optional(
      t.Union([t.String({ description: 'The status message of the observation' }), t.Null()]),
    ),
    version: t.Optional(
      t.Union([t.String({ description: 'The version of the observation' }), t.Null()]),
    ),
    environment: t.Optional(
      t.Union([
        t.String({ description: 'The environment from which this observation originated' }),
        t.Null(),
      ]),
    ),
    bookmarked: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the observation is bookmarked' }), t.Null()]),
    ),
    public: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the observation is public' }), t.Null()]),
    ),
    userId: t.Optional(
      t.Union([t.String({ description: 'The user ID associated with the observation' }), t.Null()]),
    ),
    sessionId: t.Optional(
      t.Union([
        t.String({ description: 'The session ID associated with the observation' }),
        t.Null(),
      ]),
    ),
    completionStartTime: t.Optional(
      t.Union([t.Date({ description: 'The completion start time of the observation' }), t.Null()]),
    ),
    createdAt: t.Optional(
      t.Union([t.Date({ description: 'The creation timestamp of the observation' }), t.Null()]),
    ),
    updatedAt: t.Optional(
      t.Union([t.Date({ description: 'The last update timestamp of the observation' }), t.Null()]),
    ),
    input: t.Optional(t.Unknown()),
    output: t.Optional(t.Unknown()),
    metadata: t.Optional(
      t.Union([t.Object({}, { description: 'Additional metadata of the observation' }), t.Null()]),
    ),
    model: t.Optional(
      t.Union([t.String({ description: 'The model name as provided by the user' }), t.Null()]),
    ),
    internalModelId: t.Optional(
      t.Union([t.String({ description: 'The internal model ID matched by Langfuse' }), t.Null()]),
    ),
    modelParameters: t.Optional(t.Unknown()),
    usageDetails: t.Optional(
      t.Union([
        t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
          description:
            'The usage details of the observation. Key is the usage metric name, value is the number of units consumed.',
        }),
        t.Null(),
      ]),
    ),
    costDetails: t.Optional(
      t.Union([
        t.Record(t.String(), t.Number({ format: 'double' }), {
          description:
            'The cost details of the observation. Key is the cost metric name, value is the cost in USD.',
        }),
        t.Null(),
      ]),
    ),
    totalCost: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The total cost of the observation in USD' }),
        t.Null(),
      ]),
    ),
    usagePricingTierName: t.Optional(
      t.Union([
        t.String({
          description: "The name of the pricing tier applied to this observation's usage costs",
        }),
        t.Null(),
      ]),
    ),
    promptId: t.Optional(
      t.Union([
        t.String({ description: 'The prompt ID associated with the observation' }),
        t.Null(),
      ]),
    ),
    promptName: t.Optional(
      t.Union([
        t.String({ description: 'The prompt name associated with the observation' }),
        t.Null(),
      ]),
    ),
    promptVersion: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The prompt version associated with the observation',
        }),
        t.Null(),
      ]),
    ),
    latency: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'The latency in seconds' }), t.Null()]),
    ),
    timeToFirstToken: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The time to first token in seconds' }),
        t.Null(),
      ]),
    ),
    modelId: t.Union([
      t.String({
        description: 'The matched model ID. Null when the `model` field group is not requested.',
      }),
      t.Null(),
    ]),
    inputPrice: t.Union([
      t.String({
        description:
          'The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
      t.Null(),
    ]),
    outputPrice: t.Union([
      t.String({
        description:
          'The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
      t.Null(),
    ]),
    totalPrice: t.Union([
      t.String({
        description:
          'The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
      t.Null(),
    ]),
    traceName: t.Optional(
      t.Union([t.String({ description: 'The name of the parent trace' }), t.Null()]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Tags from the parent trace (denormalized onto the observation)',
        }),
        t.Null(),
      ]),
    ),
    release: t.Optional(
      t.Union([t.String({ description: 'The release version of the parent trace' }), t.Null()]),
    ),
  },
  {
    title: 'ObservationV2',
    description:
      'An observation from the v2 API with field-group-based selection.\nCore fields are always present. Other fields are included only when their field group is requested.',
  },
)

export const UsageSchema = t.Object(
  {
    input: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of input units (e.g. tokens)',
    }),
    output: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of output units (e.g. tokens)',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'Defaults to input+output if not set',
    }),
    unit: t.Union([t.String({ description: 'Unit of measurement' }), t.Null()]),
    inputCost: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'USD input cost' }), t.Null()]),
    ),
    outputCost: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'USD output cost' }), t.Null()]),
    ),
    totalCost: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'USD total cost, defaults to input+output' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Usage',
    description:
      '(Deprecated. Use usageDetails and costDetails instead.) Standard interface for usage and cost',
  },
)

export const ScoreConfigDataTypeSchema = t.UnionEnum(
  ['NUMERIC', 'BOOLEAN', 'CATEGORICAL', 'TEXT'],
  { title: 'ScoreConfigDataType', default: undefined },
)

export const ConfigCategorySchema = t.Object(
  { value: t.Number({ format: 'double' }), label: t.String() },
  { title: 'ConfigCategory' },
)

export const ScoreConfigSchema = t.Object(
  {
    id: t.String(),
    name: t.String({ description: 'Score config name. Maximum 80 characters.' }),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    projectId: t.String(),
    dataType: ScoreConfigDataTypeSchema,
    isArchived: t.Boolean({
      description: 'Whether the score config is archived. Defaults to false',
    }),
    minValue: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞',
        }),
        t.Null(),
      ]),
    ),
    maxValue: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞',
        }),
        t.Null(),
      ]),
    ),
    categories: t.Optional(
      t.Union([
        t.Array(ConfigCategorySchema, {
          description: 'Configures custom categories for categorical scores',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Description of the score config' }), t.Null()]),
    ),
  },
  { title: 'ScoreConfig', description: 'Configuration for a score' },
)

export const ScoreSourceSchema = t.UnionEnum(['ANNOTATION', 'API', 'EVAL'], {
  title: 'ScoreSource',
  default: undefined,
})

export const BaseScoreSchema = t.Object(
  {
    id: t.String(),
    traceId: t.Optional(
      t.Union([t.String({ description: 'The trace ID associated with the score' }), t.Null()]),
    ),
    sessionId: t.Optional(
      t.Union([t.String({ description: 'The session ID associated with the score' }), t.Null()]),
    ),
    observationId: t.Optional(
      t.Union([
        t.String({ description: 'The observation ID associated with the score' }),
        t.Null(),
      ]),
    ),
    datasetRunId: t.Optional(
      t.Union([
        t.String({ description: 'The dataset run ID associated with the score' }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    source: ScoreSourceSchema,
    timestamp: t.Date(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    authorUserId: t.Union([t.String({ description: 'The user ID of the author' }), t.Null()]),
    comment: t.Union([t.String({ description: 'Comment on the score' }), t.Null()]),
    metadata: t.Optional(
      t.Union([t.Object({}, { description: 'Metadata associated with the score' }), t.Null()]),
    ),
    configId: t.Union([
      t.String({
        description:
          'Reference a score config on a score. When set, config and score name must be equal and value must comply to optionally defined numerical range',
      }),
      t.Null(),
    ]),
    queueId: t.Union([
      t.String({
        description:
          'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
      }),
      t.Null(),
    ]),
    environment: t.String({
      description:
        "The environment from which this score originated. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
    }),
  },
  { title: 'BaseScore' },
)

export const NumericScoreSchema = BaseScoreSchema

export const BooleanScoreSchema = BaseScoreSchema

export const CategoricalScoreSchema = BaseScoreSchema

export const CorrectionScoreSchema = BaseScoreSchema

export const TextScoreSchema = BaseScoreSchema

export const ScoreSchema = t.Union(
  [
    t.Intersect([t.Object({ dataType: t.Optional(t.Literal('NUMERIC')) }), NumericScoreSchema], {
      title: 'NumericScore',
    }),
    t.Intersect(
      [t.Object({ dataType: t.Optional(t.Literal('CATEGORICAL')) }), CategoricalScoreSchema],
      { title: 'CategoricalScore' },
    ),
    t.Intersect([t.Object({ dataType: t.Optional(t.Literal('BOOLEAN')) }), BooleanScoreSchema], {
      title: 'BooleanScore',
    }),
    t.Intersect(
      [t.Object({ dataType: t.Optional(t.Literal('CORRECTION')) }), CorrectionScoreSchema],
      { title: 'CorrectionScore' },
    ),
    t.Intersect([t.Object({ dataType: t.Optional(t.Literal('TEXT')) }), TextScoreSchema], {
      title: 'TextScore',
    }),
  ],
  { title: 'Score' },
)

export const CreateScoreValueSchema = t.Union(
  [t.Number({ format: 'double', title: 'DoubleNumber' }), t.String({ title: 'String' })],
  {
    title: 'CreateScoreValue',
    description:
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores',
  },
)

export const DatasetSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    description: t.Union([t.String({ description: 'Description of the dataset' }), t.Null()]),
    metadata: t.Unknown(),
    inputSchema: t.Union([
      t.Object({}, { description: 'JSON Schema for validating dataset item inputs' }),
      t.Null(),
    ]),
    expectedOutputSchema: t.Union([
      t.Object({}, { description: 'JSON Schema for validating dataset item expected outputs' }),
      t.Null(),
    ]),
    projectId: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  },
  { title: 'Dataset' },
)

export const DatasetStatusSchema = t.UnionEnum(['ACTIVE', 'ARCHIVED'], {
  title: 'DatasetStatus',
  default: undefined,
})

export const DatasetItemMediaReferenceFieldSchema = t.UnionEnum(
  ['input', 'expectedOutput', 'metadata'],
  { title: 'DatasetItemMediaReferenceField', default: undefined },
)

export const DatasetItemMediaReferenceMediaSchema = t.Object(
  {
    mediaId: t.String({ description: 'The unique langfuse identifier of the media record' }),
    contentType: t.String({ description: 'The MIME type of the media record' }),
    contentLength: t.Integer({
      maximum: 9007199254740991,
      description: 'The size of the media record in bytes',
    }),
    url: t.String({ description: 'The signed download URL of the media record' }),
    urlExpiry: t.String({ description: 'The expiry date and time of the download URL' }),
  },
  { title: 'DatasetItemMediaReferenceMedia' },
)

export const DatasetItemMediaReferenceSchema = t.Object(
  {
    field: DatasetItemMediaReferenceFieldSchema,
    referenceString: t.String({
      description:
        'The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@`',
    }),
    jsonPath: t.String({
      description:
        "JSONPath of the string holding the reference within the field, e.g. `$['image']`",
    }),
    media: DatasetItemMediaReferenceMediaSchema,
  },
  { title: 'DatasetItemMediaReference' },
)

export const DatasetItemSchema = t.Object(
  {
    id: t.String(),
    status: DatasetStatusSchema,
    input: t.Unknown(),
    expectedOutput: t.Unknown(),
    metadata: t.Unknown(),
    sourceTraceId: t.Union([
      t.String({ description: 'The trace ID that sourced this dataset item' }),
      t.Null(),
    ]),
    sourceObservationId: t.Union([
      t.String({ description: 'The observation ID that sourced this dataset item' }),
      t.Null(),
    ]),
    datasetId: t.String(),
    datasetName: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    version: t.Optional(
      t.Union([
        t.Date({
          description:
            "When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in place, so there it stays at the item's first write.",
        }),
        t.Null(),
      ]),
    ),
    mediaReferences: t.Array(DatasetItemMediaReferenceSchema, {
      description:
        'Resolved Langfuse media references found in input, expectedOutput, and metadata.',
    }),
  },
  { title: 'DatasetItem' },
)

export const ModelUsageUnitSchema = t.UnionEnum(
  ['CHARACTERS', 'TOKENS', 'MILLISECONDS', 'SECONDS', 'IMAGES', 'REQUESTS'],
  { title: 'ModelUsageUnit', description: 'Unit of usage in Langfuse', default: undefined },
)

export const ModelScopeSchema = t.UnionEnum(['PROJECT', 'ORGANIZATION', 'LANGFUSE'], {
  title: 'ModelScope',
  description:
    'Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions.',
  default: undefined,
})

export const ModelPriceSchema = t.Object(
  { price: t.Number({ format: 'double' }) },
  { title: 'ModelPrice' },
)

export const PricingTierOperatorSchema = t.UnionEnum(['gt', 'gte', 'lt', 'lte', 'eq', 'neq'], {
  title: 'PricingTierOperator',
  description: 'Comparison operators for pricing tier conditions',
  default: undefined,
})

export const PricingTierUsageConditionSchema = t.Object(
  {
    usageDetailPattern: t.String({
      description: 'Regex pattern matched against usage detail keys.',
    }),
    operator: PricingTierOperatorSchema,
    value: t.Number({
      format: 'double',
      description: 'Numeric threshold for the summed matching usage values.',
    }),
    caseSensitive: t.Boolean({ description: 'Whether the usage-detail regex is case-sensitive.' }),
  },
  {
    title: 'PricingTierUsageCondition',
    description: 'Condition that sums usage details whose keys match a regex.',
  },
)

export const PricingTierAttributeSourceSchema = t.UnionEnum(['model_parameters', 'metadata'], {
  title: 'PricingTierAttributeSource',
  default: undefined,
})

export const PricingTierAttributeConditionSchema = t.Object(
  {
    source: PricingTierAttributeSourceSchema,
    key: t.String({ description: 'Exact top-level attribute key.' }),
    operator: t.Literal('in', { description: 'Membership operator.' }),
    values: t.Array(t.String(), {
      description: 'Accepted string attribute values. At least one value is required.',
    }),
  },
  {
    title: 'PricingTierAttributeCondition',
    description:
      'Condition that matches any configured value for a top-level observation attribute.',
  },
)

export const PricingTierConditionSchema = t.Union(
  [PricingTierUsageConditionSchema, PricingTierAttributeConditionSchema],
  {
    title: 'PricingTierCondition',
    description:
      'Condition for matching a pricing tier against usage details or observation attributes.\n\nUsage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key against one or more string values.',
  },
)

export const PricingTierSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier for the pricing tier' }),
    name: t.String({
      description:
        'Name of the pricing tier for display and identification purposes.\n\nExamples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier"',
    }),
    isDefault: t.Boolean({
      description:
        'Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions.\n\nThe default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds.\nIt typically represents the base pricing for standard usage patterns.',
    }),
    priority: t.Integer({
      maximum: 9007199254740991,
      description:
        'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nThe default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc.\n\nExample ordering:\n- Priority 0: Default tier (no conditions, always matches as fallback)\n- Priority 1: High usage tier (e.g., >200K tokens)\n- Priority 2: Medium usage tier (e.g., >100K tokens)\n\nThis ensures more specific conditions are checked before general ones.',
    }),
    conditions: t.Array(PricingTierConditionSchema, {
      description:
        'Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty conditions array. Conditional tiers should have one or more conditions\nthat define when this tier\'s pricing applies.\n\nMultiple conditions enable complex matching scenarios (e.g., "high input tokens AND low output tokens").',
    }),
    prices: t.Record(t.String(), t.Number({ format: 'double' }), {
      description:
        'Prices (USD) by usage type for this tier.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are specified in USD per unit (e.g., per token, per request, per second).\n\nExample: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million output tokens.',
    }),
  },
  {
    title: 'PricingTier',
    description:
      'Pricing tier definition with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes.\nFor example, some providers charge higher rates when context size exceeds certain thresholds or when an accelerated service tier is selected.\n\nHow tier matching works:\n1. Tiers are evaluated in ascending priority order (priority 1 before priority 2, etc.)\n2. The first tier where ALL conditions match is selected\n3. If no conditional tiers match, the default tier is used as a fallback\n4. The default tier has priority 0 and no conditions\n\nWhy priorities matter:\n- Lower priority numbers are evaluated first, allowing you to define specific cases before general ones\n- Example: Priority 1 for "high usage" (>200K tokens), Priority 2 for "medium usage" (>100K tokens), Priority 0 for default\n- Without proper ordering, a less specific condition might match before a more specific one\n\nEvery model must have exactly one default tier to ensure cost calculation always succeeds.',
  },
)

export const ModelSchema = t.Object(
  {
    id: t.String(),
    modelName: t.String({
      description:
        'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
    }),
    matchPattern: t.String({
      description:
        'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
    }),
    startDate: t.Union([
      t.Date({ description: 'Apply only to generations which are newer than this ISO date.' }),
      t.Null(),
    ]),
    unit: t.Optional(ModelUsageUnitSchema),
    inputPrice: t.Union([
      t.Number({
        format: 'double',
        description: "Deprecated. See 'prices' instead. Price (USD) per input unit",
      }),
      t.Null(),
    ]),
    outputPrice: t.Union([
      t.Number({
        format: 'double',
        description: "Deprecated. See 'prices' instead. Price (USD) per output unit",
      }),
      t.Null(),
    ]),
    totalPrice: t.Union([
      t.Number({
        format: 'double',
        description:
          "Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set.",
      }),
      t.Null(),
    ]),
    tokenizerId: t.Union([
      t.String({
        description:
          'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
      }),
      t.Null(),
    ]),
    tokenizerConfig: t.Unknown(),
    scope: ModelScopeSchema,
    isLangfuseManaged: t.Boolean({
      description:
        "Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`.",
      deprecated: true,
    }),
    createdAt: t.Date({ description: 'Timestamp when the model was created' }),
    prices: t.Record(t.String(), ModelPriceSchema, {
      description:
        "Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations.\n\nThis field shows prices by usage type from the default pricing tier. Maintained for backward compatibility.\nIf the model uses tiered pricing, this field will be populated from the default tier's prices.",
    }),
    pricingTiers: t.Array(PricingTierSchema, {
      description:
        'Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns\nor request attributes (e.g., high-volume usage, large context windows, cached tokens, or service tiers).\n\nEach model must have exactly one default tier (isDefault=true, priority=0) that serves as a fallback.\nAdditional conditional tiers can be defined with specific matching criteria.\n\nIf this array is empty, the model uses legacy flat pricing from the inputPrice/outputPrice/totalPrice fields.',
    }),
  },
  {
    title: 'Model',
    description:
      'Model definition used for calculating USD cost from usage submitted with observations.\n\nModels can have either simple flat pricing or tiered pricing:\n- Flat pricing: Single price per usage type (legacy, but still supported)\n- Tiered pricing: Multiple pricing tiers with conditional matching based on usage patterns or observation attributes\n\nThe pricing tiers approach is recommended for models with usage-based pricing variations.\nWhen using tiered pricing, the flat price fields (inputPrice, outputPrice, prices) are populated\nfrom the default tier for backward compatibility.',
  },
)

export const PricingTierUsageConditionInputSchema = t.Object(
  {
    usageDetailPattern: t.String({
      description: 'Regex pattern matched against usage detail keys.',
    }),
    operator: PricingTierOperatorSchema,
    value: t.Number({
      format: 'double',
      description: 'Numeric threshold for the summed matching usage values.',
    }),
    caseSensitive: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Whether the usage-detail regex is case-sensitive. Defaults to false.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'PricingTierUsageConditionInput',
    description: 'Input condition that sums usage details whose keys match a regex.',
  },
)

export const PricingTierConditionInputSchema = t.Union(
  [PricingTierUsageConditionInputSchema, PricingTierAttributeConditionSchema],
  {
    title: 'PricingTierConditionInput',
    description: 'Condition input for matching a pricing tier.',
  },
)

export const PricingTierInputSchema = t.Object(
  {
    name: t.String({
      description:
        'Name of the pricing tier for display and identification purposes.\n\nMust be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context"',
    }),
    isDefault: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether this is the default tier. Exactly one tier per model must be marked as default.\n\nRequirements for default tier:\n- Must have isDefault=true\n- Must have priority=0\n- Must have empty conditions array (conditions=[])\n\nThe default tier acts as a fallback when no conditional tiers match. Defaults to false when omitted.',
        }),
        t.Null(),
      ]),
    ),
    priority: t.Integer({
      maximum: 9007199254740991,
      description:
        'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nMust be unique within the model. The default tier must have priority=0.\nConditional tiers should use priority 1, 2, 3, etc. based on their specificity.',
    }),
    conditions: t.Array(PricingTierConditionInputSchema, {
      description:
        "Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty array (conditions=[]).\nConditional tiers should define one or more conditions that specify when this tier's pricing applies.\n\nConditions can compare summed matching usage details to a numeric threshold, or exactly match a top-level model parameter or metadata value.",
    }),
    prices: t.Record(t.String(), t.Number({ format: 'double' }), {
      description:
        'Prices (USD) by usage type for this tier. At least one price must be defined.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are in USD per unit (e.g., per token).\n\nExample: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per million output tokens.',
    }),
  },
  {
    title: 'PricingTierInput',
    description:
      "Input schema for creating a pricing tier. The tier ID will be automatically generated server-side.\n\nWhen creating a model with pricing tiers:\n- Exactly one tier must have isDefault=true (the fallback tier)\n- The default tier must have priority=0 and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nSee PricingTier for detailed information about how tiers work and why they're useful.",
  },
)

export const MapValueSchema = t.Union(
  [
    t.Union([t.String({ title: 'String' }), t.Null()]),
    t.Union([t.Integer({ maximum: 9007199254740991, title: 'Integer' }), t.Null()]),
    t.Union([t.Number({ format: 'float', title: 'FloatNumber' }), t.Null()]),
    t.Union([t.Boolean({ title: 'Boolean' }), t.Null()]),
    t.Union([t.Array(t.String(), { title: 'Array' }), t.Null()]),
  ],
  { title: 'MapValue' },
)

export const ScoreDataTypeSchema = t.UnionEnum(
  ['NUMERIC', 'BOOLEAN', 'CATEGORICAL', 'CORRECTION', 'TEXT'],
  { title: 'ScoreDataType', default: undefined },
)

export const OpenAIUsageSchema = t.Object(
  {
    promptTokens: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    completionTokens: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    totalTokens: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  },
  { title: 'OpenAIUsage', description: 'Usage interface of OpenAI for improved compatibility.' },
)

export const DeleteDatasetItemResponseSchema = t.Object(
  { message: t.String({ description: 'Success message after deletion' }) },
  { title: 'DeleteDatasetItemResponse' },
)

export const CreateDatasetItemRequestSchema = t.Object(
  {
    datasetName: t.String(),
    input: t.Optional(t.Unknown()),
    expectedOutput: t.Optional(t.Unknown()),
    metadata: t.Optional(t.Unknown()),
    sourceTraceId: t.Optional(t.Union([t.String(), t.Null()])),
    sourceObservationId: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(
      t.Union([
        t.String({
          description:
            'Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(DatasetStatusSchema),
  },
  { title: 'CreateDatasetItemRequest' },
)

export const PaginatedDatasetItemsSchema = t.Object(
  { data: t.Array(DatasetItemSchema), meta: UtilsMetaResponseSchema },
  { title: 'PaginatedDatasetItems' },
)

export const PaginatedDatasetsSchema = t.Object(
  { data: t.Array(DatasetSchema), meta: UtilsMetaResponseSchema },
  { title: 'PaginatedDatasets' },
)

export const CreateDatasetRequestSchema = t.Object(
  {
    name: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Unknown()),
    inputSchema: t.Optional(t.Unknown()),
    expectedOutputSchema: t.Optional(t.Unknown()),
  },
  { title: 'CreateDatasetRequest' },
)

export const EvaluatorTypeSchema = t.UnionEnum(['llm_as_judge', 'code', 'decision_model'], {
  title: 'EvaluatorType',
  description:
    'The evaluator type.\n\nThe public API supports LLM-as-a-judge, code, and decision-model evaluators.',
  default: undefined,
})

export const CodeEvaluatorSourceCodeLanguageSchema = t.UnionEnum(['PYTHON', 'TYPESCRIPT'], {
  title: 'CodeEvaluatorSourceCodeLanguage',
  description: 'Code evaluator runtime language.',
  default: undefined,
})

export const PromptVariableMappingSourceSchema = t.UnionEnum(
  ['input', 'output', 'metadata', 'tool_calls', 'expected_output', 'experiment_item_metadata'],
  {
    title: 'PromptVariableMappingSource',
    description:
      "Source field used to populate a prompt variable.\n\nUse these values when mapping evaluator prompt variables to live data.\n\nSource semantics:\n- `input`: the observation input payload\n- `output`: the observation output payload\n- `metadata`: the observation metadata object. Combine with `jsonPath` when you need one nested field instead of the whole object.\n- `tool_calls`: the tool calls recorded on the observation, as an array of `{id, name, arguments, type, index}` objects in the order the model emitted them. Combine with `jsonPath` (for example `$[*].name`) to select parts of each call.\n- `expected_output`: the experiment item's expected output when the observation belongs to an experiment.\n- `experiment_item_metadata`: the experiment item's metadata when the observation belongs to an experiment.",
    default: undefined,
  },
)

export const EvaluatorOutputScoreTypeSchema = t.UnionEnum(['NUMERIC', 'BOOLEAN', 'CATEGORICAL'], {
  title: 'EvaluatorOutputScoreType',
  description:
    'Structured score type returned by an evaluator.\n\nThis controls the type of score value Langfuse stores for evaluation results:\n- `NUMERIC`: a numeric score such as `0.82`\n- `BOOLEAN`: a boolean score such as `true`\n- `CATEGORICAL`: one or more category labels from a fixed list',
  default: undefined,
})

export const EvaluatorOutputDefinitionBaseSchema = t.Object(
  {
    scoreReasoningInstructions: t.Optional(
      t.Union([
        t.String({
          description: 'Optional instructions for deriving the reasoning returned with the score.',
        }),
        t.Null(),
      ]),
    ),
    scoreValueInstructions: t.Optional(
      t.Union([
        t.String({ description: 'Optional instructions for deriving the score value.' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'EvaluatorOutputDefinitionBase' },
)

export const PublicEvaluatorNumericScoreSchema = EvaluatorOutputDefinitionBaseSchema

export const PublicEvaluatorBooleanScoreSchema = EvaluatorOutputDefinitionBaseSchema

export const PublicEvaluatorCategoricalScoreSchema = EvaluatorOutputDefinitionBaseSchema

export const EvaluatorOutputDefinitionSchema = t.Union(
  [
    t.Intersect(
      [t.Object({ dataType: t.Optional(t.Literal('NUMERIC')) }), PublicEvaluatorNumericScoreSchema],
      { title: 'PublicEvaluatorNumericScore' },
    ),
    t.Intersect(
      [t.Object({ dataType: t.Optional(t.Literal('BOOLEAN')) }), PublicEvaluatorBooleanScoreSchema],
      { title: 'PublicEvaluatorBooleanScore' },
    ),
    t.Intersect(
      [
        t.Object({ dataType: t.Optional(t.Literal('CATEGORICAL')) }),
        PublicEvaluatorCategoricalScoreSchema,
      ],
      { title: 'PublicEvaluatorCategoricalScore' },
    ),
  ],
  {
    title: 'EvaluatorOutputDefinition',
    description:
      'Flat structured output definition used when creating or updating an evaluator.\n\n- `dataType` is required.\n- `scoreReasoningInstructions` and `scoreValueInstructions` are optional instructions.\n- `minValue` and `maxValue` apply only to `NUMERIC` outputs. If both are set, `minValue` must not exceed `maxValue`.\n- `categories` and `shouldAllowMultipleMatches` apply only to `CATEGORICAL` outputs.\n- Do not send `version`; that is an internal storage detail.',
  },
)

export const PublicEvaluatorOutputDefinitionSchema = t.Union(
  [
    t.Intersect(
      [t.Object({ dataType: t.Optional(t.Literal('NUMERIC')) }), PublicEvaluatorNumericScoreSchema],
      { title: 'PublicEvaluatorNumericScore' },
    ),
    t.Intersect(
      [t.Object({ dataType: t.Optional(t.Literal('BOOLEAN')) }), PublicEvaluatorBooleanScoreSchema],
      { title: 'PublicEvaluatorBooleanScore' },
    ),
    t.Intersect(
      [
        t.Object({ dataType: t.Optional(t.Literal('CATEGORICAL')) }),
        PublicEvaluatorCategoricalScoreSchema,
      ],
      { title: 'PublicEvaluatorCategoricalScore' },
    ),
  ],
  {
    title: 'PublicEvaluatorOutputDefinition',
    description:
      'Flat evaluator output definition returned by the public API.\n\nThis response always includes `dataType` and never includes an internal output-definition `version`.\nOptional empty descriptions from legacy definitions are omitted.',
  },
)

export const EvaluationRuleStringFilterOperatorSchema = t.UnionEnum(
  ['=', 'contains', 'does not contain', 'starts with', 'ends with'],
  { title: 'EvaluationRuleStringFilterOperator', default: undefined },
)

export const EvaluationRuleStringObjectFilterOperatorSchema = t.UnionEnum(
  ['=', 'contains', 'does not contain', 'starts with', 'ends with', 'is set', 'is not set'],
  { title: 'EvaluationRuleStringObjectFilterOperator', default: undefined },
)

export const EvaluationRuleNumberFilterOperatorSchema = t.UnionEnum(['=', '>', '<', '>=', '<='], {
  title: 'EvaluationRuleNumberFilterOperator',
  default: undefined,
})

export const EvaluationRuleOptionsFilterOperatorSchema = t.UnionEnum(['any of', 'none of'], {
  title: 'EvaluationRuleOptionsFilterOperator',
  default: undefined,
})

export const EvaluationRuleArrayOptionsFilterOperatorSchema = t.UnionEnum(
  ['any of', 'none of', 'all of'],
  { title: 'EvaluationRuleArrayOptionsFilterOperator', default: undefined },
)

export const EvaluationRuleBooleanFilterOperatorSchema = t.UnionEnum(['=', '<>'], {
  title: 'EvaluationRuleBooleanFilterOperator',
  default: undefined,
})

export const EvaluationRuleNullFilterOperatorSchema = t.UnionEnum(['is null', 'is not null'], {
  title: 'EvaluationRuleNullFilterOperator',
  default: undefined,
})

export const DateTimeEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleNumberFilterOperatorSchema,
    value: t.Date({ description: 'Datetime value to compare against.' }),
  },
  { title: 'DateTimeEvaluationRuleFilter' },
)

export const StringEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleStringFilterOperatorSchema,
    value: t.String(),
  },
  { title: 'StringEvaluationRuleFilter' },
)

export const NumberEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleNumberFilterOperatorSchema,
    value: t.Number({ format: 'double' }),
  },
  { title: 'NumberEvaluationRuleFilter' },
)

export const StringOptionsEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleOptionsFilterOperatorSchema,
    value: t.Array(t.String(), { description: 'One or more allowed string values.' }),
  },
  { title: 'StringOptionsEvaluationRuleFilter' },
)

export const ArrayOptionsEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleArrayOptionsFilterOperatorSchema,
    value: t.Array(t.String(), { description: 'One or more array elements to match.' }),
  },
  { title: 'ArrayOptionsEvaluationRuleFilter' },
)

export const StringObjectEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({
      description: 'Object-valued column to filter on. Currently only `metadata` is supported.',
    }),
    key: t.String({ description: 'Top-level key inside the object-valued column to filter on.' }),
    operator: EvaluationRuleStringObjectFilterOperatorSchema,
    value: t.String({
      description: 'Value to compare against. Ignored for `is set` / `is not set`; send `""`.',
    }),
  },
  { title: 'StringObjectEvaluationRuleFilter' },
)

export const NumberObjectEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Object-valued column to filter on.' }),
    key: t.String({ description: 'Key inside the object-valued column to filter on.' }),
    operator: EvaluationRuleNumberFilterOperatorSchema,
    value: t.Number({ format: 'double' }),
  },
  { title: 'NumberObjectEvaluationRuleFilter' },
)

export const CategoryOptionsEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Object-valued column to filter on.' }),
    key: t.String({ description: 'Key inside the object-valued column to filter on.' }),
    operator: EvaluationRuleOptionsFilterOperatorSchema,
    value: t.Array(t.String()),
  },
  { title: 'CategoryOptionsEvaluationRuleFilter' },
)

export const BooleanEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleBooleanFilterOperatorSchema,
    value: t.Boolean(),
  },
  { title: 'BooleanEvaluationRuleFilter' },
)

export const NullEvaluationRuleFilterSchema = t.Object(
  {
    column: t.String({ description: 'Column to filter on, for example `parentObservationId`.' }),
    operator: EvaluationRuleNullFilterOperatorSchema,
    value: t.Literal('', {
      description: 'Empty-string placeholder. Can be omitted on servers newer than v4.78.0.',
    }),
  },
  { title: 'NullEvaluationRuleFilter' },
)

export const PromptVariableMappingInputSchema = t.Object(
  {
    variable: t.String({
      description:
        'Prompt variable name without braces.\n\nExample: for the prompt `Judge {{input}} against {{output}}`, use `input` and `output`.',
    }),
    source: PromptVariableMappingSourceSchema,
    jsonPath: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional JSONPath selector applied to the selected source before it is passed to the evaluator prompt.\n\nRequirements:\n- Must start with `$`\n- Must be a syntactically valid JSONPath expression\n- Most useful with `source=metadata`',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'PromptVariableMappingInput',
    description:
      'Connects one prompt variable to data from an observation or experiment.\n\nManual mappings are used for `llm_as_judge` evaluators. `code` evaluators use a fixed runtime mapping managed by Langfuse.\n\nHow to build a valid mapping list:\n1. Create the evaluator or fetch it with `GET /evaluators/{id}`.\n2. Read the evaluator `variables` array.\n3. Add exactly one mapping object for each variable in that array.\n4. Use the variable name exactly as returned, without braces such as `{{` or `}}`.\n5. Choose the source field that should populate the variable.\n\n`jsonPath` is optional. Use it only when the selected source is a JSON object and you want to extract one nested field before inserting it into the evaluator prompt.\n\nInvalid, missing, or duplicate mappings return a validation error. Malformed JSONPath expressions are also rejected.',
  },
)

export const PromptVariableMappingReadSchema = t.Object(
  {
    variable: t.String({ description: 'Prompt variable name without braces.' }),
    source: t.Union([
      t.String({
        description:
          'Stored source field populating the variable, or `null` when the mapping is incomplete.',
      }),
      t.Null(),
    ]),
    jsonPath: t.Optional(
      t.Union([
        t.String({ description: 'Optional JSONPath selector applied to the selected source.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'PromptVariableMappingRead',
    description:
      'Connects one prompt variable to source data.\n\n`source` is `null` when the mapping is incomplete.',
  },
)

export const LegacyEvaluationObjectSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'LegacyEvaluationObject',
    description:
      '**Deprecated:** Legacy Langfuse object kind used by trace and dataset evaluation rules.',
    default: undefined,
  },
)

export const LegacyPromptVariableMappingSchema = t.Object(
  {
    mappingType: t.Literal('legacy', { description: 'Explicitly marks this as a legacy mapping.' }),
    variable: t.String({ description: 'Prompt variable name without braces.' }),
    langfuseObject: LegacyEvaluationObjectSchema,
    objectName: t.Union([
      t.String({
        description:
          'Observation name to match, or `null` when `langfuseObject` is `trace` or `dataset_item`.',
      }),
      t.Null(),
    ]),
    source: t.String({ description: 'Field selected from the legacy object.' }),
    jsonPath: t.Optional(
      t.Union([
        t.String({ description: 'Optional JSONPath selector applied to the selected field.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'LegacyPromptVariableMapping',
    description:
      '**Deprecated:** Connects one prompt variable to data from a legacy trace or dataset evaluation rule.\n\n`langfuseObject` selects the object kind. `objectName` separately selects a named observation and is `null` for trace and dataset-item mappings.',
  },
)

export const PromptVariableMappingSchema = t.Union(
  [PromptVariableMappingReadSchema, LegacyPromptVariableMappingSchema],
  { title: 'PromptVariableMapping', description: 'Connects one prompt variable to source data.' },
)

export const EvaluationRuleFilterSchema = t.Union(
  [
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('datetime')) }), DateTimeEvaluationRuleFilterSchema],
      { title: 'DateTimeEvaluationRuleFilter' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('string')) }), StringEvaluationRuleFilterSchema],
      { title: 'StringEvaluationRuleFilter' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('number')) }), NumberEvaluationRuleFilterSchema],
      { title: 'NumberEvaluationRuleFilter' },
    ),
    t.Intersect(
      [
        t.Object({ type: t.Optional(t.Literal('stringOptions')) }),
        StringOptionsEvaluationRuleFilterSchema,
      ],
      { title: 'StringOptionsEvaluationRuleFilter' },
    ),
    t.Intersect(
      [
        t.Object({ type: t.Optional(t.Literal('categoryOptions')) }),
        CategoryOptionsEvaluationRuleFilterSchema,
      ],
      { title: 'CategoryOptionsEvaluationRuleFilter' },
    ),
    t.Intersect(
      [
        t.Object({ type: t.Optional(t.Literal('arrayOptions')) }),
        ArrayOptionsEvaluationRuleFilterSchema,
      ],
      { title: 'ArrayOptionsEvaluationRuleFilter' },
    ),
    t.Intersect(
      [
        t.Object({ type: t.Optional(t.Literal('stringObject')) }),
        StringObjectEvaluationRuleFilterSchema,
      ],
      { title: 'StringObjectEvaluationRuleFilter' },
    ),
    t.Intersect(
      [
        t.Object({ type: t.Optional(t.Literal('numberObject')) }),
        NumberObjectEvaluationRuleFilterSchema,
      ],
      { title: 'NumberObjectEvaluationRuleFilter' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('boolean')) }), BooleanEvaluationRuleFilterSchema],
      { title: 'BooleanEvaluationRuleFilter' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('null')) }), NullEvaluationRuleFilterSchema],
      { title: 'NullEvaluationRuleFilter' },
    ),
  ],
  {
    title: 'EvaluationRuleFilter',
    description:
      'One filter condition used to decide whether a live-ingested observation should be evaluated.\n\nAll filters must be satisfied for the rule to run. Experiment scope is expressed with filters rather than a separate target field:\n- `isExperimentItemRootSpan = true` limits execution to experiment item roots.\n- `datasetId` limits execution to experiments for the selected datasets. Use dataset IDs from `GET /api/public/v2/datasets`.\n\nPick the filter `type` first, as it determines the required fields and value shape. Use `key` only for object filters such as `metadata`.\n\nOperator quick reference by filter `type`:\n- `string`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`\n- `number`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `datetime`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `stringOptions`: `any of`, `none of`\n- `arrayOptions`: `any of`, `none of`, `all of`\n- `stringObject`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set` (use `is set` / `is not set` for key presence; an empty value for `contains`, `starts with`, or `ends with` is treated as `is set`)\n- `boolean`: `"="`, `"<>"`\n- `null`: `is null`, `is not null`\n\nSupported columns. Each column accepts exactly one filter `type`; sending a column with a different `type` is rejected with `400`.\n- `type`: `stringOptions`, values `SPAN`, `EVENT`, `GENERATION`, `AGENT`, `TOOL`, `CHAIN`, `RETRIEVER`, `EVALUATOR`, `EMBEDDING`, `GUARDRAIL`\n- `name`: `stringOptions`\n- `environment`: `stringOptions`\n- `level`: `stringOptions`, values `DEBUG`, `DEFAULT`, `WARNING`, `ERROR`\n- `version`: `string`\n- `traceName`: `stringOptions`\n- `userId`: `string`\n- `sessionId`: `string`\n- `tags`: `arrayOptions`\n- `metadata`: `stringObject`, requires `key`\n- `isRootObservation`: `boolean`; true when the observation has no parent or is explicitly marked as an application root\n- `parentObservationId`: `null`\n- `experimentId`: `stringOptions`\n- `isExperimentItemRootSpan`: `boolean`\n- `calledToolNames`: `arrayOptions`\n- `toolCalls`: `number`, the number of tool calls on the observation\n- `datasetId`: `stringOptions`. Use dataset `id` values from `GET /api/public/v2/datasets`, not dataset names.',
  },
)

export const EvaluationRuleReadFilterBaseSchema = t.Object(
  {
    type: t.String({
      description:
        'Stored filter type. This is not broken down into separate public response types.',
    }),
    column: t.String(),
    operator: t.String(),
    value: t.Optional(t.Unknown()),
  },
  {
    title: 'EvaluationRuleReadFilterBase',
    description: 'Stored filter returned verbatim by evaluation-rule read endpoints.',
  },
)

export const EvaluationRuleReadFilterWithKeySchema = EvaluationRuleReadFilterBaseSchema

export const EvaluationRuleReadFilterSchema = t.Union(
  [EvaluationRuleReadFilterWithKeySchema, EvaluationRuleReadFilterBaseSchema],
  {
    title: 'EvaluationRuleReadFilter',
    description:
      'Filter returned verbatim by evaluation-rule read endpoints.\n\nFilters with a stored `key` use the keyed shape. All other filters use the base shape. Response filters are intentionally not broken down by their internal `type` value.',
  },
)

export const PublicApiErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'PublicApiErrorCode',
    description:
      'Stable machine-readable error code returned by the evaluators and evaluation-rules API.',
    default: undefined,
  },
)

export const PublicApiValidationIssueSchema = t.Object(
  {
    code: t.String({ description: 'Validator issue code.' }),
    message: t.String({ description: 'Human-readable explanation.' }),
    path: t.Array(t.Unknown(), { description: 'Path to the invalid request field.' }),
  },
  { title: 'PublicApiValidationIssue', description: 'One request validation issue.' },
)

export const PublicApiErrorDetailsSchema = t.Object(
  {
    issues: t.Optional(
      t.Union([
        t.Array(PublicApiValidationIssueSchema, {
          description: 'Validation issues for an invalid request body or query.',
        }),
        t.Null(),
      ]),
    ),
    retryAfterSeconds: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of seconds to wait before retrying a rate-limited request.',
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Rate-limit request allowance.' }),
        t.Null(),
      ]),
    ),
    remaining: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Remaining requests in the current rate-limit window.',
        }),
        t.Null(),
      ]),
    ),
    resetAt: t.Optional(
      t.Union([
        t.Date({ description: 'Time when the current rate-limit window resets.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'PublicApiErrorDetails',
    description: 'Optional structured context for validation and rate-limit errors.',
  },
)

export const PublicApiErrorSchema = t.Object(
  {
    message: t.String({ description: 'Human-readable description of the failure.' }),
    code: PublicApiErrorCodeSchema,
    details: t.Optional(PublicApiErrorDetailsSchema),
  },
  {
    title: 'PublicApiError',
    description:
      'Standard error response for the stable evaluators and evaluation-rules API.\n\nUse the HTTP status for the broad failure class and `code` for programmatic handling. `details` is included when field-level validation or retry information is available.',
  },
)

export const EvaluationRuleEvaluatorAssignmentInputSchema = t.Object(
  {
    evaluatorId: t.String({
      description:
        "Stable evaluator identifier. The rule automatically uses that evaluator's latest version.",
    }),
    variableMapping: t.Optional(
      t.Union([
        t.Array(PromptVariableMappingInputSchema, {
          description:
            "Rule-specific prompt-variable mapping.\n\nSet to `null` or omit to inherit the evaluator's latest default mapping. Code evaluators use the fixed runtime mapping and should use `null`.",
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'EvaluationRuleEvaluatorAssignmentInput' },
)

export const EvaluatorAssignmentSchema = t.Object(
  {
    evaluatorId: t.String({
      description: 'Stable identifier of the evaluator associated with this rule.',
    }),
    variableMapping: t.Union([
      t.Array(PromptVariableMappingSchema, {
        description:
          "Stored rule-specific override, or `null` when the evaluator's latest default mapping is inherited. Legacy mappings are returned as an explicit `legacy` variant.",
      }),
      t.Null(),
    ]),
  },
  { title: 'EvaluatorAssignment' },
)

export const CreatorSchema = t.Object(
  {
    id: t.String({ description: 'User identifier.' }),
    name: t.Union([t.String({ description: 'User name, or `null` when unavailable.' }), t.Null()]),
  },
  {
    title: 'Creator',
    description: 'User who created the resource, or `null` when no user can be resolved.',
  },
)

export const EvaluationRuleSchema = t.Object(
  {
    id: t.String({ description: 'Stable evaluation-rule identifier.' }),
    name: t.String({
      description:
        'Human-readable rule name. This is independent from evaluator names and does not need to be unique.',
    }),
    createdBy: CreatorSchema,
    enabled: t.Boolean({ description: 'Whether live execution is enabled for this rule.' }),
    sampling: t.Number({
      format: 'double',
      description:
        'Fraction of matching observations that should be evaluated.\n\nMust be between `0` and `1`.\n- `1` evaluates every matching observation.\n- `0.25` evaluates approximately 25% of matching observations.',
    }),
    filter: t.Array(EvaluationRuleReadFilterSchema, {
      description:
        'List of stored filter conditions returned verbatim. Filters with a `key` use the keyed response shape; all others use the base shape. These response shapes are not broken down by internal filter type. An empty list matches every incoming object.',
    }),
    evaluatorAssignments: t.Array(EvaluatorAssignmentSchema, {
      description: 'Evaluators attached to this rule in deterministic assignment order.',
    }),
    createdAt: t.Date({ description: 'Timestamp when the evaluation rule was created.' }),
    updatedAt: t.Date({ description: 'Timestamp when the evaluation rule was last updated.' }),
  },
  {
    title: 'EvaluationRule',
    description:
      'Live evaluation rule for incoming observations.\n\nA rule determines which evaluators should be used, which observations should trigger scoring, how often scoring should run, and which observation fields should populate prompt variables.',
  },
)

export const CreateEvaluationRuleRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'Human-readable rule name. Names are not identifiers and do not need to be unique.',
    }),
    enabled: t.Boolean({
      description:
        'Whether live execution should start immediately. Enabled rules require at least one evaluator assignment.',
    }),
    sampling: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Fraction of matching observations to evaluate. Omit this field to use the default of `1`, which evaluates every match. `null` is not accepted.',
        }),
        t.Null(),
      ]),
    ),
    filter: t.Optional(
      t.Union([
        t.Array(EvaluationRuleFilterSchema, {
          description:
            'Conditions used to select observations. Defaults to an empty list, which matches every incoming observation.',
        }),
        t.Null(),
      ]),
    ),
    evaluatorAssignments: t.Array(EvaluationRuleEvaluatorAssignmentInputSchema, {
      description:
        'Evaluators to attach to this rule. Disabled rules may use an empty list as a draft.',
    }),
  },
  { title: 'CreateEvaluationRuleRequest' },
)

export const UpdateEvaluationRuleRequestSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ description: 'New human-readable rule name.' }), t.Null()]),
    ),
    enabled: t.Optional(
      t.Union([t.Boolean({ description: 'New desired live-execution state.' }), t.Null()]),
    ),
    sampling: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'New fraction of matching observations to evaluate. Omit to keep the current value.',
        }),
        t.Null(),
      ]),
    ),
    filter: t.Optional(
      t.Union([
        t.Array(EvaluationRuleFilterSchema, {
          description:
            'Complete replacement filter list. An empty list matches every incoming observation.',
        }),
        t.Null(),
      ]),
    ),
    evaluatorAssignments: t.Optional(
      t.Union([
        t.Array(EvaluationRuleEvaluatorAssignmentInputSchema, {
          description: 'Complete replacement assignment list. An empty list disables the rule.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'UpdateEvaluationRuleRequest', description: 'At least one field must be provided.' },
)

export const UtilsCursorMetaResponseSchema = t.Object(
  {
    cursor: t.Optional(
      t.Union([
        t.String({
          description: 'Opaque cursor for the next page. Omitted when there is no next page.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'utilsCursorMetaResponse', description: 'Metadata for cursor-based pagination.' },
)

export const CursorMetaSchema = UtilsCursorMetaResponseSchema

export const EvaluationRulesPageSchema = t.Object(
  {
    data: t.Array(EvaluationRuleSchema, { description: 'Evaluation rules for this page.' }),
    meta: CursorMetaSchema,
  },
  { title: 'EvaluationRulesPage' },
)

export const DeletedEvaluationRuleSchema = t.Object(
  { id: t.String({ description: 'Identifier of the deleted evaluation rule.' }) },
  {
    title: 'DeletedEvaluationRule',
    description: 'Confirmation returned after successful evaluation-rule deletion.',
  },
)

export const EvaluatorModelConfigSchema = t.Object(
  {
    provider: t.String({
      description:
        'Provider identifier, for example `openai` or `anthropic`.\n\nTo discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values.',
    }),
    model: t.String({
      description: 'Model identifier exposed by the provider, for example `gpt-4.1-mini`.',
    }),
  },
  {
    title: 'EvaluatorModelConfig',
    description:
      "Explicit model configuration for an evaluator.\n\nIf the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model.\nIf provided, the model must be available to the project when the evaluator or evaluation rule is enabled.",
  },
)

export const EvaluatorChatMessageRoleSchema = t.UnionEnum(['system', 'user', 'assistant'], {
  title: 'EvaluatorChatMessageRole',
  description: 'Role of an evaluator prompt message.',
  default: undefined,
})

export const EvaluatorChatMessageSchema = t.Object(
  {
    role: EvaluatorChatMessageRoleSchema,
    content: t.String({
      description: 'Message content. Evaluator variables use `{{variable}}` syntax.',
    }),
  },
  { title: 'EvaluatorChatMessage', description: 'One chat message in an evaluator prompt.' },
)

export const EvaluatorChatPromptSchema = t.Array(EvaluatorChatMessageSchema, {
  title: 'EvaluatorChatPrompt',
  description:
    'An ordered list of chat messages. A system message is only allowed as the first message.',
})

export const EvaluatorChatPromptInputSchema = t.Union(
  [t.String({ title: 'String' }), EvaluatorChatPromptSchema],
  {
    title: 'EvaluatorChatPromptInput',
    description: 'A user prompt string shortcut, or an ordered list of chat messages.',
  },
)

export const EvaluatorVersionBaseSchema = t.Object(
  {
    id: t.String({ description: 'Stable identifier of this evaluator version.' }),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Monotonically increasing evaluator version number.',
    }),
    createdAt: t.Date({ description: 'Timestamp when this evaluator version was created.' }),
    createdBy: CreatorSchema,
  },
  { title: 'EvaluatorVersionBase' },
)

export const LlmAsJudgeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export const CodeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export const DecisionModelEntrySchema = t.Union(
  [
    t.String({ title: 'String' }),
    t.Object({}, { title: 'Object' }),
    t.Array(t.Unknown(), { title: 'Array' }),
    t.Number({ format: 'double', title: 'DoubleNumber' }),
    t.Boolean({ title: 'Boolean' }),
  ],
  {
    title: 'DecisionModelEntry',
    description:
      'Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions.',
  },
)

export const DecisionModelChoiceCriterionSchema = t.Object(
  {
    value: t.String({
      description:
        'Answer value stored as the categorical score value. Must be unique within the question.',
    }),
    description: t.Optional(DecisionModelEntrySchema),
  },
  {
    title: 'DecisionModelChoiceCriterion',
    description: 'One allowed answer of a `choice` question.',
  },
)

export const DecisionModelScoreCriterionSchema = t.Object(
  { description: DecisionModelEntrySchema },
  {
    title: 'DecisionModelScoreCriterion',
    description: 'One level of a `score` question, ordered from lowest to highest.',
  },
)

export const DecisionModelBooleanCriterionSchema = t.Object(
  { description: DecisionModelEntrySchema },
  { title: 'DecisionModelBooleanCriterion', description: 'One answer of a `boolean` question.' },
)

export const DecisionModelBooleanCriteriaSchema = t.Object(
  {
    true: t.Optional(DecisionModelBooleanCriterionSchema),
    false: t.Optional(DecisionModelBooleanCriterionSchema),
  },
  {
    title: 'DecisionModelBooleanCriteria',
    description:
      'Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies.',
  },
)

export const DecisionModelChoiceQuestionSchema = t.Object(
  {
    id: t.String({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: t.String({
      description: 'Name of the score this question produces. Must be unique within the evaluator.',
    }),
    instructions: DecisionModelEntrySchema,
    criteria: t.Array(DecisionModelChoiceCriterionSchema, {
      description: 'The allowed answers. Between 2 and 255, with unique values.',
    }),
  },
  {
    title: 'DecisionModelChoiceQuestion',
    description: 'Pick one of a fixed list of options. Produces a categorical score.',
  },
)

export const DecisionModelScoreQuestionSchema = t.Object(
  {
    id: t.String({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: t.String({
      description: 'Name of the score this question produces. Must be unique within the evaluator.',
    }),
    instructions: DecisionModelEntrySchema,
    criteria: t.Array(DecisionModelScoreCriterionSchema, {
      description: 'The levels of the scale. Between 2 and 10, ordered from lowest to highest.',
    }),
  },
  {
    title: 'DecisionModelScoreQuestion',
    description: 'Rate on an ordered scale. Produces a numeric score.',
  },
)

export const DecisionModelBooleanQuestionSchema = t.Object(
  {
    id: t.String({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: t.String({
      description: 'Name of the score this question produces. Must be unique within the evaluator.',
    }),
    instructions: DecisionModelEntrySchema,
    criteria: t.Optional(DecisionModelBooleanCriteriaSchema),
  },
  {
    title: 'DecisionModelBooleanQuestion',
    description:
      'Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true.',
  },
)

export const DecisionModelQuestionSchema = t.Union(
  [
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('choice')) }), DecisionModelChoiceQuestionSchema],
      { title: 'DecisionModelChoiceQuestion' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('score')) }), DecisionModelScoreQuestionSchema],
      { title: 'DecisionModelScoreQuestion' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('boolean')) }), DecisionModelBooleanQuestionSchema],
      { title: 'DecisionModelBooleanQuestion' },
    ),
  ],
  {
    title: 'DecisionModelQuestion',
    description:
      'One typed question answered by a decision-model evaluator. Each question produces one score.',
  },
)

export const DecisionModelEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export const EvaluatorVersionSchema = t.Union(
  [
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('llm_as_judge')) }), LlmAsJudgeEvaluatorVersionSchema],
      { title: 'LlmAsJudgeEvaluatorVersion' },
    ),
    t.Intersect([t.Object({ type: t.Optional(t.Literal('code')) }), CodeEvaluatorVersionSchema], {
      title: 'CodeEvaluatorVersion',
    }),
    t.Intersect(
      [
        t.Object({ type: t.Optional(t.Literal('decision_model')) }),
        DecisionModelEvaluatorVersionSchema,
      ],
      { title: 'DecisionModelEvaluatorVersion' },
    ),
  ],
  { title: 'EvaluatorVersion' },
)

export const EvaluationRuleAssignmentSchema = t.Object(
  {
    evaluationRuleId: t.String({
      description: 'Stable identifier of the assigned evaluation rule.',
    }),
    variableMappingOverride: t.Optional(
      t.Union([
        t.Array(PromptVariableMappingSchema, {
          description:
            "Rule-specific variable mapping override. Omitted when the evaluator's latest default mapping is inherited. Legacy mappings use the explicit `legacy` variant.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'EvaluationRuleAssignment',
    description: 'Evaluation-rule assignment associated with this evaluator.',
  },
)

export const EvaluatorStatusSchema = t.UnionEnum(['active', 'paused'], {
  title: 'EvaluatorStatus',
  description:
    'Effective evaluator runtime status.\n\n- `active`: the evaluator can run.\n- `paused`: Langfuse paused execution until the underlying issue is resolved.',
  default: undefined,
})

export const EvaluatorBaseSchema = t.Object(
  {
    id: t.String({ description: 'Stable identifier of this evaluator across all versions.' }),
    name: t.String({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
    description: t.Union([
      t.String({ description: 'Optional human-readable evaluator description.' }),
      t.Null(),
    ]),
    createdBy: CreatorSchema,
    status: EvaluatorStatusSchema,
    pausedAt: t.Union([
      t.Date({ description: 'Timestamp when the evaluator was paused, otherwise `null`.' }),
      t.Null(),
    ]),
    pausedReason: t.Union([
      t.String({ description: 'Machine-readable reason when `status=paused`, otherwise `null`.' }),
      t.Null(),
    ]),
    pausedMessage: t.Union([
      t.String({
        description: 'Human-readable explanation when `status=paused`, otherwise `null`.',
      }),
      t.Null(),
    ]),
    evaluationRuleAssignments: t.Array(EvaluationRuleAssignmentSchema, {
      description:
        'All modern and legacy evaluation-rule assignments in newest-assignment-first order. Rule-specific mappings are exposed as `variableMappingOverride`; inherited defaults are omitted.',
    }),
    createdAt: t.Date({ description: 'Timestamp when the evaluator was created.' }),
    updatedAt: t.Date({ description: 'Timestamp when the evaluator was last updated.' }),
    versionId: t.String({ description: 'Stable identifier of the latest evaluator version.' }),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Monotonically increasing latest evaluator version number.',
    }),
    versionCreatedAt: t.Date({
      description: 'Timestamp when the latest evaluator version was created.',
    }),
    versionCreatedBy: CreatorSchema,
  },
  { title: 'EvaluatorBase' },
)

export const LlmAsJudgeEvaluatorSchema = EvaluatorBaseSchema

export const CodeEvaluatorSchema = EvaluatorBaseSchema

export const DecisionModelEvaluatorSchema = EvaluatorBaseSchema

export const EvaluatorSchema = t.Union(
  [
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('llm_as_judge')) }), LlmAsJudgeEvaluatorSchema],
      { title: 'LlmAsJudgeEvaluator' },
    ),
    t.Intersect([t.Object({ type: t.Optional(t.Literal('code')) }), CodeEvaluatorSchema], {
      title: 'CodeEvaluator',
    }),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('decision_model')) }), DecisionModelEvaluatorSchema],
      { title: 'DecisionModelEvaluator' },
    ),
  ],
  {
    title: 'Evaluator',
    description:
      'One evaluator that can be used for scoring.\n\nAn evaluator describes **how** to score data. Associated evaluation rules describe **which** live objects should be evaluated.',
  },
)

export const CreateLlmAsJudgeEvaluatorRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
    description: t.Optional(
      t.Union([
        t.String({ description: 'Optional human-readable evaluator description.' }),
        t.Null(),
      ]),
    ),
    type: t.Literal('llm_as_judge', { description: 'Evaluator type.' }),
    prompt: EvaluatorChatPromptInputSchema,
    modelConfig: t.Optional(EvaluatorModelConfigSchema),
    variableMapping: t.Optional(
      t.Union([
        t.Array(PromptVariableMappingInputSchema, {
          description: 'Default prompt-variable mapping, or `null` when no default is configured.',
        }),
        t.Null(),
      ]),
    ),
    outputDefinition: EvaluatorOutputDefinitionSchema,
  },
  { title: 'CreateLlmAsJudgeEvaluatorRequest' },
)

export const CreateCodeEvaluatorRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
    description: t.Optional(
      t.Union([
        t.String({ description: 'Optional human-readable evaluator description.' }),
        t.Null(),
      ]),
    ),
    type: t.Literal('code', { description: 'Evaluator type.' }),
    sourceCode: t.String({ description: 'Source code executed for each matched observation.' }),
    sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema,
  },
  { title: 'CreateCodeEvaluatorRequest' },
)

export const CreateDecisionModelEvaluatorRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
    description: t.Optional(
      t.Union([
        t.String({ description: 'Optional human-readable evaluator description.' }),
        t.Null(),
      ]),
    ),
    type: t.Literal('decision_model', { description: 'Evaluator type.' }),
    questions: t.Array(DecisionModelQuestionSchema, {
      description: 'Between 1 and 50 typed questions. Question ids and score names must be unique.',
    }),
    modelConfig: EvaluatorModelConfigSchema,
    variableMapping: t.Array(PromptVariableMappingInputSchema, {
      description:
        'At least one mapping from observation data to a state key. Each `variable` is a state key that starts with a letter or underscore and contains only letters, digits, and underscores.',
    }),
  },
  { title: 'CreateDecisionModelEvaluatorRequest' },
)

export const CreateEvaluatorRequestSchema = t.Union(
  [
    t.Intersect(
      [
        t.Object({ type: t.Optional(t.Literal('llm_as_judge')) }),
        CreateLlmAsJudgeEvaluatorRequestSchema,
      ],
      { title: 'CreateLlmAsJudgeEvaluatorRequest' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('code')) }), CreateCodeEvaluatorRequestSchema],
      { title: 'CreateCodeEvaluatorRequest' },
    ),
    t.Intersect(
      [
        t.Object({ type: t.Optional(t.Literal('decision_model')) }),
        CreateDecisionModelEvaluatorRequestSchema,
      ],
      { title: 'CreateDecisionModelEvaluatorRequest' },
    ),
  ],
  {
    title: 'CreateEvaluatorRequest',
    description:
      'Initial evaluator definition with metadata and definition fields at the same level. The returned evaluator starts at version `1`.',
  },
)

export const UpdateEvaluatorMetadataRequestSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ description: 'New human-readable evaluator name.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'New description. Set to `null` to clear it.' }), t.Null()]),
    ),
  },
  {
    title: 'UpdateEvaluatorMetadataRequest',
    description: 'Metadata-only update. At least one field must be provided.',
  },
)

export const UpdateLlmAsJudgeEvaluatorRequestSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ description: 'New human-readable evaluator name.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'New description. Set to `null` to clear it.' }), t.Null()]),
    ),
    type: t.Literal('llm_as_judge', {
      description: 'Evaluator type. The type of an existing evaluator cannot change.',
    }),
    prompt: EvaluatorChatPromptInputSchema,
    modelConfig: t.Optional(EvaluatorModelConfigSchema),
    variableMapping: t.Optional(
      t.Union([
        t.Array(PromptVariableMappingInputSchema, {
          description:
            'Complete replacement default variable mapping, or `null` when no default is configured.',
        }),
        t.Null(),
      ]),
    ),
    outputDefinition: EvaluatorOutputDefinitionSchema,
  },
  { title: 'UpdateLlmAsJudgeEvaluatorRequest' },
)

export const UpdateCodeEvaluatorRequestSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ description: 'New human-readable evaluator name.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'New description. Set to `null` to clear it.' }), t.Null()]),
    ),
    type: t.Literal('code', {
      description: 'Evaluator type. The type of an existing evaluator cannot change.',
    }),
    sourceCode: t.String({ description: 'Complete replacement source code.' }),
    sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema,
  },
  { title: 'UpdateCodeEvaluatorRequest' },
)

export const UpdateDecisionModelEvaluatorRequestSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ description: 'New human-readable evaluator name.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'New description. Set to `null` to clear it.' }), t.Null()]),
    ),
    type: t.Literal('decision_model', {
      description: 'Evaluator type. The type of an existing evaluator cannot change.',
    }),
    questions: t.Array(DecisionModelQuestionSchema, {
      description: 'Complete replacement list of typed questions.',
    }),
    modelConfig: EvaluatorModelConfigSchema,
    variableMapping: t.Array(PromptVariableMappingInputSchema, {
      description: 'Complete replacement mapping from observation data to state keys.',
    }),
  },
  { title: 'UpdateDecisionModelEvaluatorRequest' },
)

export const UpdateEvaluatorRequestSchema = t.Union(
  [
    UpdateEvaluatorMetadataRequestSchema,
    UpdateLlmAsJudgeEvaluatorRequestSchema,
    UpdateCodeEvaluatorRequestSchema,
    UpdateDecisionModelEvaluatorRequestSchema,
  ],
  {
    title: 'UpdateEvaluatorRequest',
    description:
      'Metadata-only update or complete flattened definition replacement. At least one field must be provided.',
  },
)

export const EvaluatorsPageSchema = t.Object(
  {
    data: t.Array(EvaluatorSchema, { description: 'Evaluators for this page.' }),
    meta: CursorMetaSchema,
  },
  { title: 'EvaluatorsPage' },
)

export const EvaluatorVersionsPageSchema = t.Object(
  {
    data: t.Array(EvaluatorVersionSchema, {
      description: 'Evaluator versions for this page in newest-first order.',
    }),
    meta: CursorMetaSchema,
  },
  { title: 'EvaluatorVersionsPage' },
)

export const DeletedEvaluatorSchema = t.Object(
  { id: t.String({ description: 'Identifier of the deleted evaluator.' }) },
  {
    title: 'DeletedEvaluator',
    description: 'Confirmation returned after successful evaluator deletion.',
  },
)

export const ScoreSubjectTraceV3Schema = t.Object(
  { id: t.String({ description: 'The trace ID.' }) },
  { title: 'ScoreSubjectTraceV3' },
)

export const ScoreSubjectObservationV3Schema = t.Object(
  {
    id: t.String({ description: 'The observation ID.' }),
    traceId: t.Optional(
      t.Union([t.String({ description: 'The parent trace ID, if available.' }), t.Null()]),
    ),
  },
  { title: 'ScoreSubjectObservationV3' },
)

export const ScoreSubjectSessionV3Schema = t.Object(
  { id: t.String({ description: 'The session ID.' }) },
  { title: 'ScoreSubjectSessionV3' },
)

export const ScoreSubjectExperimentV3Schema = t.Object(
  { id: t.String({ description: 'The dataset run ID (experiment ID).' }) },
  { title: 'ScoreSubjectExperimentV3' },
)

export const ScoreSubjectV3Schema = t.Union(
  [
    t.Intersect([t.Object({ kind: t.Optional(t.Literal('trace')) }), ScoreSubjectTraceV3Schema], {
      title: 'ScoreSubjectTraceV3',
    }),
    t.Intersect(
      [t.Object({ kind: t.Optional(t.Literal('observation')) }), ScoreSubjectObservationV3Schema],
      { title: 'ScoreSubjectObservationV3' },
    ),
    t.Intersect(
      [t.Object({ kind: t.Optional(t.Literal('session')) }), ScoreSubjectSessionV3Schema],
      { title: 'ScoreSubjectSessionV3' },
    ),
    t.Intersect(
      [t.Object({ kind: t.Optional(t.Literal('experiment')) }), ScoreSubjectExperimentV3Schema],
      { title: 'ScoreSubjectExperimentV3' },
    ),
  ],
  {
    title: 'ScoreSubjectV3',
    description:
      'A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment.',
  },
)

export const BaseScoreV3Schema = t.Object(
  {
    id: t.String(),
    projectId: t.String(),
    name: t.String(),
    source: ScoreSourceSchema,
    timestamp: t.Date(),
    environment: t.String({ description: 'The environment from which this score originated.' }),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    comment: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional comment attached to the score. Present when "details" is included in the fields parameter.',
        }),
        t.Null(),
      ]),
    ),
    configId: t.Optional(
      t.Union([
        t.String({
          description:
            'The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter.',
          },
        ),
        t.Null(),
      ]),
    ),
    authorUserId: t.Optional(
      t.Union([
        t.String({
          description:
            'The user who created this score, if available. Present when "annotation" is included in the fields parameter.',
        }),
        t.Null(),
      ]),
    ),
    queueId: t.Optional(
      t.Union([
        t.String({
          description:
            'The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter.',
        }),
        t.Null(),
      ]),
    ),
    subject: t.Optional(ScoreSubjectV3Schema),
  },
  { title: 'BaseScoreV3' },
)

export const NumericScoreV3Schema = BaseScoreV3Schema

export const BooleanScoreV3Schema = BaseScoreV3Schema

export const CategoricalScoreV3Schema = BaseScoreV3Schema

export const TextScoreV3Schema = BaseScoreV3Schema

export const CorrectionScoreV3Schema = BaseScoreV3Schema

export const ScoreV3Schema = t.Union(
  [
    t.Intersect([t.Object({ dataType: t.Optional(t.Literal('NUMERIC')) }), NumericScoreV3Schema], {
      title: 'NumericScoreV3',
    }),
    t.Intersect([t.Object({ dataType: t.Optional(t.Literal('BOOLEAN')) }), BooleanScoreV3Schema], {
      title: 'BooleanScoreV3',
    }),
    t.Intersect(
      [t.Object({ dataType: t.Optional(t.Literal('CATEGORICAL')) }), CategoricalScoreV3Schema],
      { title: 'CategoricalScoreV3' },
    ),
    t.Intersect([t.Object({ dataType: t.Optional(t.Literal('TEXT')) }), TextScoreV3Schema], {
      title: 'TextScoreV3',
    }),
    t.Intersect(
      [t.Object({ dataType: t.Optional(t.Literal('CORRECTION')) }), CorrectionScoreV3Schema],
      { title: 'CorrectionScoreV3' },
    ),
  ],
  { title: 'ScoreV3' },
)

export const ExperimentSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    description: t.Union([t.String(), t.Null()]),
    startTime: t.Date({
      description:
        'Start of the experiment, i.e. the earliest event within the\nrequested time range. Clipped to `fromStartTime` when the\nexperiment started before the requested range.',
    }),
    endTime: t.Date({
      description:
        'End of the experiment, i.e. the latest event end within the\nrequested time range.',
    }),
    itemCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of experiment items within the requested time range.',
    }),
    datasetId: t.Union([
      t.String({ description: 'Null when the experiment is not associated with a dataset.' }),
      t.Null(),
    ]),
    metadata: t.Optional(
      t.Union([
        t.Object({}, { description: 'Included only when `fields=metadata` is requested.' }),
        t.Null(),
      ]),
    ),
    scores: t.Optional(
      t.Union([
        t.Array(ScoreV3Schema, {
          description:
            'Included only when `fields=scores` is requested. Contains scores directly attached to the experiment.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Experiment' },
)

export const ExperimentsResponseMetaSchema = UtilsCursorMetaResponseSchema

export const ExperimentsResponseSchema = t.Object(
  { data: t.Array(ExperimentSchema), meta: ExperimentsResponseMetaSchema },
  { title: 'ExperimentsResponse' },
)

export const ExperimentItemSchema = t.Object(
  {
    id: t.String(),
    traceId: t.String(),
    startTime: t.Date(),
    endTime: t.Union([t.Date(), t.Null()]),
    level: ObservationLevelSchema,
    environment: t.String(),
    experimentId: t.String(),
    experimentName: t.String(),
    experimentItemId: t.String(),
    experimentDatasetId: t.Optional(
      t.Union([
        t.String({ description: 'Included when `fields=dataset` is requested.' }),
        t.Null(),
      ]),
    ),
    experimentItemVersion: t.Optional(
      t.Union([t.Date({ description: 'Included when `fields=dataset` is requested.' }), t.Null()]),
    ),
    input: t.Optional(t.Unknown()),
    output: t.Optional(t.Unknown()),
    expectedOutput: t.Optional(t.Unknown()),
    metadata: t.Optional(
      t.Union([
        t.Object({}, { description: 'Included when `fields=metadata` is requested.' }),
        t.Null(),
      ]),
    ),
    experimentItemMetadata: t.Optional(
      t.Union([
        t.Object({}, { description: 'Included when `fields=itemMetadata` is requested.' }),
        t.Null(),
      ]),
    ),
    experimentMetadata: t.Optional(
      t.Union([
        t.Object({}, { description: 'Included when `fields=experimentMetadata` is requested.' }),
        t.Null(),
      ]),
    ),
    experimentDescription: t.Optional(
      t.Union([
        t.String({ description: 'Included when `fields=experimentMetadata` is requested.' }),
        t.Null(),
      ]),
    ),
    scores: t.Optional(
      t.Union([
        t.Array(ScoreV3Schema, {
          description:
            'Included only when `fields=scores` is requested. Contains item and trace scores only; experiment-level scores are returned by the experiments endpoint.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'ExperimentItem' },
)

export const ExperimentItemsResponseSchema = t.Object(
  { data: t.Array(ExperimentItemSchema), meta: ExperimentsResponseMetaSchema },
  { title: 'ExperimentItemsResponse' },
)

export const FeedbackTargetTypeSchema = t.UnionEnum(
  ['skill', 'mcp-tool', 'cli', 'docs', 'public-api', 'other'],
  { title: 'FeedbackTargetType', default: undefined },
)

export const SubmitFeedbackRequestSchema = t.Object(
  {
    targetType: FeedbackTargetTypeSchema,
    target: t.String({
      description:
        "The specific instance within targetType: the skill name, MCP tool name, CLI command, API endpoint path, or docs page path (e.g. 'queryMetrics', '/docs/mcp'). An identifier, not a sentence. Must be between 1 and 200 characters.",
    }),
    feedback: t.String({
      description:
        'Concise feedback text approved by the user. Must be between 1 and 3000 characters.',
    }),
    goal: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional user-approved goal or use case they were trying to achieve. Must be between 1 and 1500 characters when provided. Do not include secrets, customer data, trace payloads, or broad unrelated context.',
        }),
        t.Null(),
      ]),
    ),
    referenceUrl: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional HTTP(S) reference URL. Langfuse stores it as text for triage and does not fetch it.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'SubmitFeedbackRequest' },
)

export const SubmitFeedbackResponseSchema = t.Object(
  { id: t.String({ description: 'Correlation ID for the submitted feedback.' }) },
  { title: 'SubmitFeedbackResponse' },
)

export const HealthResponseSchema = t.Object(
  { version: t.String({ description: 'Langfuse server version' }), status: t.String() },
  { title: 'HealthResponse' },
)

export const LlmConnectionSchema = t.Object(
  {
    id: t.String(),
    provider: t.String({
      description:
        "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
    }),
    adapter: t.String({ description: 'The adapter used to interface with the LLM' }),
    displaySecretKey: t.String({
      description: 'Masked version of the secret key for display purposes',
    }),
    baseURL: t.Optional(
      t.Union([t.String({ description: 'Custom base URL for the LLM API' }), t.Null()]),
    ),
    customModels: t.Array(t.String(), {
      description: 'List of custom model names available for this connection',
    }),
    withDefaultModels: t.Boolean({
      description: 'Whether to include default models for this adapter',
    }),
    extraHeaderKeys: t.Array(t.String(), {
      description: 'Keys of extra headers sent with requests (values excluded for security)',
    }),
    config: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Adapter-specific configuration. Required for Bedrock (`{"region":"us-east-1"}`, optionally with `"customModelConfig"`), optional for OpenAI (`{"useResponsesApi":true}`), optional for VertexAI (`{"location":"us-central1"}`), not used by other adapters.',
          },
        ),
        t.Null(),
      ]),
    ),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  },
  { title: 'LlmConnection', description: 'LLM API connection configuration (secrets excluded)' },
)

export const PaginatedLlmConnectionsSchema = t.Object(
  { data: t.Array(LlmConnectionSchema), meta: UtilsMetaResponseSchema },
  { title: 'PaginatedLlmConnections' },
)

export const LlmAdapterSchema = t.UnionEnum(
  ['anthropic', 'openai', 'azure', 'bedrock', 'google-vertex-ai', 'google-ai-studio'],
  { title: 'LlmAdapter', default: undefined },
)

export const UpsertLlmConnectionRequestSchema = t.Object(
  {
    provider: t.String({
      description:
        "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
    }),
    adapter: LlmAdapterSchema,
    secretKey: t.String({ description: 'Secret key for the LLM API.' }),
    baseURL: t.Optional(
      t.Union([t.String({ description: 'Custom base URL for the LLM API' }), t.Null()]),
    ),
    customModels: t.Optional(
      t.Union([t.Array(t.String(), { description: 'List of custom model names' }), t.Null()]),
    ),
    withDefaultModels: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether to include default models. Default is true.' }),
        t.Null(),
      ]),
    ),
    extraHeaders: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Extra headers to send with requests' }),
        t.Null(),
      ]),
    ),
    config: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`)\n  Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile ARNs, whose id does not show that they run an Anthropic model.\n- **OpenAI**: Optional. If provided, must be `{"useResponsesApi": <boolean>}` to control whether Langfuse routes calls through OpenAI\'s Responses API. - **VertexAI**: Optional. If provided, must be `{"location": "<gcp-location>"}` (e.g., `{"location":"us-central1"}`) - **Other adapters**: Not supported. Omit this field or set to null.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'UpsertLlmConnectionRequest',
    description: 'Request to create or update an LLM connection (upsert)',
  },
)

export const DeleteLlmConnectionResponseSchema = t.Object(
  { message: t.String() },
  { title: 'DeleteLlmConnectionResponse' },
)

export const GetMediaResponseSchema = t.Object(
  {
    mediaId: t.String({ description: 'The unique langfuse identifier of a media record' }),
    contentType: t.String({ description: 'The MIME type of the media record' }),
    contentLength: t.Integer({
      maximum: 9007199254740991,
      description: 'The size of the media record in bytes',
    }),
    uploadedAt: t.Date({ description: 'The date and time when the media record was uploaded' }),
    url: t.String({ description: 'The download URL of the media record' }),
    urlExpiry: t.String({
      description: 'The expiry date and time of the media record download URL',
    }),
  },
  { title: 'GetMediaResponse' },
)

export const PatchMediaBodySchema = t.Object(
  {
    uploadedAt: t.Date({ description: 'The date and time when the media record was uploaded' }),
    uploadHttpStatus: t.Integer({
      maximum: 9007199254740991,
      description: 'The HTTP status code of the upload',
    }),
    uploadHttpError: t.Optional(
      t.Union([t.String({ description: 'The HTTP error message of the upload' }), t.Null()]),
    ),
    uploadTimeMs: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The time in milliseconds it took to upload the media record',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PatchMediaBody' },
)

export const MediaContentTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'MediaContentType',
    description: 'The MIME type of the media record',
    default: undefined,
  },
)

export const GetMediaUploadUrlRequestSchema = t.Object(
  {
    traceId: t.Optional(
      t.Union([
        t.String({
          description:
            'The trace the media is associated with. Null for dataset item media uploads.',
        }),
        t.Null(),
      ]),
    ),
    observationId: t.Optional(
      t.Union([
        t.String({
          description:
            'The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null.',
        }),
        t.Null(),
      ]),
    ),
    datasetId: t.Optional(
      t.Union([
        t.String({
          description:
            'The dataset the media belongs to. Null for trace/observation media uploads.',
        }),
        t.Null(),
      ]),
    ),
    datasetItemId: t.Optional(
      t.Union([
        t.String({
          description:
            'The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads.',
        }),
        t.Null(),
      ]),
    ),
    contentType: MediaContentTypeSchema,
    contentLength: t.Integer({
      maximum: 9007199254740991,
      description: 'The size of the media record in bytes',
    }),
    sha256Hash: t.String({ description: 'The SHA-256 hash of the media record' }),
    field: t.String({
      description:
        'The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item).',
    }),
  },
  {
    title: 'GetMediaUploadUrlRequest',
    description:
      'Request a presigned media upload URL. Provide exactly one context: a trace (traceId, optionally observationId) or a dataset item (datasetId + datasetItemId). field is required and must match the chosen context.',
  },
)

export const GetMediaUploadUrlResponseSchema = t.Object(
  {
    uploadUrl: t.Optional(
      t.Union([
        t.String({
          description:
            'The presigned upload URL. If the asset is already uploaded, this will be null',
        }),
        t.Null(),
      ]),
    ),
    mediaId: t.String({ description: 'The unique langfuse identifier of a media record' }),
  },
  { title: 'GetMediaUploadUrlResponse' },
)

export const MetricsV2ResponseSchema = t.Object(
  {
    data: t.Array(t.Object({}), {
      description:
        'The metrics data. Each item in the list contains the metric values and dimensions requested in the query.\nFormat varies based on the query parameters.\nHistograms will return an array with [lower, upper, height] tuples.',
    }),
  },
  { title: 'MetricsV2Response' },
)

export const ModelTokenizerIdSchema = t.UnionEnum(['openai', 'claude'], {
  title: 'ModelTokenizerId',
  description:
    'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  default: undefined,
})

export const PaginatedModelsSchema = t.Object(
  { data: t.Array(ModelSchema), meta: UtilsMetaResponseSchema },
  { title: 'PaginatedModels' },
)

export const CreateModelRequestSchema = t.Object(
  {
    modelName: t.String({
      description:
        'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
    }),
    matchPattern: t.String({
      description:
        'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
    }),
    startDate: t.Optional(
      t.Union([
        t.Date({ description: 'Apply only to generations which are newer than this ISO date.' }),
        t.Null(),
      ]),
    ),
    unit: ModelUsageUnitSchema,
    inputPrice: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
        }),
        t.Null(),
      ]),
    ),
    outputPrice: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
        }),
        t.Null(),
      ]),
    ),
    totalPrice: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
        }),
        t.Null(),
      ]),
    ),
    pricingTiers: t.Optional(
      t.Union([
        t.Array(PricingTierInputSchema, {
          description:
            'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
        }),
        t.Null(),
      ]),
    ),
    tokenizerId: t.Optional(ModelTokenizerIdSchema),
    tokenizerConfig: t.Optional(t.Unknown()),
  },
  { title: 'CreateModelRequest' },
)

export const ObservationsV2MetaSchema = UtilsCursorMetaResponseSchema

export const ObservationsV2ResponseSchema = t.Object(
  {
    data: t.Array(ObservationV2Schema, {
      description:
        'Array of observation objects. Fields included depend on the `fields` parameter in the request.',
    }),
    meta: ObservationsV2MetaSchema,
  },
  {
    title: 'ObservationsV2Response',
    description:
      'Response containing observations with field-group-based filtering and cursor-based pagination.\n\nThe `data` array contains observation objects with only the requested field groups included.\nUse the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer\nthan the requested `limit` items, or be empty, while a cursor is present. Continue until the\ncursor is absent.',
  },
)

export const OtelAttributeValueSchema = t.Object(
  {
    stringValue: t.Optional(t.Union([t.String({ description: 'String value' }), t.Null()])),
    intValue: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Integer value' }), t.Null()]),
    ),
    doubleValue: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Double value' }), t.Null()]),
    ),
    boolValue: t.Optional(t.Union([t.Boolean({ description: 'Boolean value' }), t.Null()])),
  },
  {
    title: 'OtelAttributeValue',
    description: 'Attribute value wrapper supporting different value types',
  },
)

export const OtelAttributeSchema = t.Object(
  {
    key: t.Optional(
      t.Union([
        t.String({
          description: 'Attribute key (e.g., "service.name", "langfuse.observation.type")',
        }),
        t.Null(),
      ]),
    ),
    value: t.Optional(OtelAttributeValueSchema),
  },
  {
    title: 'OtelAttribute',
    description: 'Key-value attribute pair for resources, scopes, or spans',
  },
)

export const OtelResourceSchema = t.Object(
  {
    attributes: t.Optional(
      t.Union([
        t.Array(OtelAttributeSchema, {
          description: 'Resource attributes like service.name, service.version, etc.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'OtelResource', description: 'Resource attributes identifying the source of telemetry' },
)

export const OtelScopeSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String({ description: 'Instrumentation scope name' }), t.Null()])),
    version: t.Optional(
      t.Union([t.String({ description: 'Instrumentation scope version' }), t.Null()]),
    ),
    attributes: t.Optional(
      t.Union([
        t.Array(OtelAttributeSchema, { description: 'Additional scope attributes' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'OtelScope', description: 'Instrumentation scope information' },
)

export const OtelSpanSchema = t.Object(
  {
    traceId: t.Optional(t.Unknown()),
    spanId: t.Optional(t.Unknown()),
    parentSpanId: t.Optional(t.Unknown()),
    name: t.Optional(
      t.Union([t.String({ description: 'Span name describing the operation' }), t.Null()]),
    ),
    kind: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Span kind (1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER)',
        }),
        t.Null(),
      ]),
    ),
    startTimeUnixNano: t.Optional(t.Unknown()),
    endTimeUnixNano: t.Optional(t.Unknown()),
    attributes: t.Optional(
      t.Union([
        t.Array(OtelAttributeSchema, {
          description:
            'Span attributes including Langfuse-specific attributes (langfuse.observation.*)',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(t.Unknown()),
  },
  { title: 'OtelSpan', description: 'Individual span representing a unit of work or operation' },
)

export const OtelScopeSpanSchema = t.Object(
  {
    scope: t.Optional(OtelScopeSchema),
    spans: t.Optional(
      t.Union([t.Array(OtelSpanSchema, { description: 'Array of spans' }), t.Null()]),
    ),
  },
  {
    title: 'OtelScopeSpan',
    description: 'Collection of spans from a single instrumentation scope',
  },
)

export const OtelResourceSpanSchema = t.Object(
  {
    resource: t.Optional(OtelResourceSchema),
    scopeSpans: t.Optional(
      t.Union([t.Array(OtelScopeSpanSchema, { description: 'Array of scope spans' }), t.Null()]),
    ),
  },
  {
    title: 'OtelResourceSpan',
    description:
      'Represents a collection of spans from a single resource as per OTLP specification',
  },
)

export const OtelTraceResponseSchema = t.Object(
  {},
  {
    title: 'OtelTraceResponse',
    description: 'Response from trace export request. Empty object indicates success.',
  },
)

export const OrganizationModelScopeFilterSchema = t.UnionEnum(['ORGANIZATION', 'LANGFUSE', 'ALL'], {
  title: 'OrganizationModelScopeFilter',
  default: undefined,
})

export const OrganizationModelSchema = t.Object(
  {
    id: t.String(),
    scope: ModelScopeSchema,
    modelName: t.String({ description: 'Name of the model. Unique within the organization.' }),
    matchPattern: t.String({
      description: 'Postgres regex matched against the `model` of an observation.',
    }),
    pricingTiers: t.Array(PricingTierSchema, {
      description: 'Pricing tiers, ordered by priority.',
    }),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  },
  {
    title: 'OrganizationModel',
    description:
      "Model definition used to calculate the USD cost of observations in the organization's projects.",
  },
)

export const PaginatedOrganizationModelsSchema = t.Object(
  { data: t.Array(OrganizationModelSchema), meta: UtilsMetaResponseSchema },
  { title: 'PaginatedOrganizationModels' },
)

export const UpsertOrganizationModelRequestSchema = t.Object(
  {
    modelName: t.String({
      description:
        'Name of the model, at most 255 characters and not blank. Identifies the model to create or replace, matched exactly, including case and surrounding whitespace.',
    }),
    matchPattern: t.String({
      description:
        'Postgres regex matched against the `model` of an observation, at most 1,000 characters. Anchor it, for example `(?i)^(openai/)?gpt-4o$`.',
    }),
    pricingTiers: t.Array(PricingTierInputSchema, {
      description:
        'At most 50 tiers. Exactly one tier is the default, with `priority: 0` and no conditions; every other tier has at least one condition. Every tier prices the same usage keys as the default tier, at most 100 keys per tier.\n\nPrices are in USD per single unit of the usage key, for example `{"input": 0.0000027}` is $2.70 per million input tokens. Usage keys must match the usage-detail keys observations are ingested with; usage without a price for its key stays unpriced.',
    }),
  },
  {
    title: 'UpsertOrganizationModelRequest',
    description:
      'The complete model definition. Unknown fields, including the legacy `inputPrice`, `outputPrice`, `totalPrice`, `unit`, `startDate`, `tokenizerId` and `tokenizerConfig`, are rejected.',
  },
)

export const DeleteOrganizationModelResponseSchema = t.Object(
  { message: t.String() },
  { title: 'DeleteOrganizationModelResponse' },
)

export const MembershipRoleSchema = t.UnionEnum(['OWNER', 'ADMIN', 'MEMBER', 'VIEWER'], {
  title: 'MembershipRole',
  default: undefined,
})

export const MembershipRequestSchema = t.Object(
  { userId: t.String(), role: MembershipRoleSchema },
  { title: 'MembershipRequest' },
)

export const DeleteMembershipRequestSchema = t.Object(
  { userId: t.String() },
  { title: 'DeleteMembershipRequest' },
)

export const MembershipResponseSchema = t.Object(
  { userId: t.String(), role: MembershipRoleSchema, email: t.String(), name: t.String() },
  { title: 'MembershipResponse' },
)

export const MembershipDeletionResponseSchema = t.Object(
  { message: t.String(), userId: t.String() },
  { title: 'MembershipDeletionResponse' },
)

export const MembershipsResponseSchema = t.Object(
  { memberships: t.Array(MembershipResponseSchema) },
  { title: 'MembershipsResponse' },
)

export const OrganizationProjectSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  },
  { title: 'OrganizationProject' },
)

export const OrganizationProjectsResponseSchema = t.Object(
  { projects: t.Array(OrganizationProjectSchema) },
  { title: 'OrganizationProjectsResponse' },
)

export const OrganizationApiKeySchema = t.Object(
  {
    id: t.String(),
    createdAt: t.Date(),
    expiresAt: t.Optional(
      t.Union([
        t.Date({ description: 'Expiration timestamp. Null if the key does not expire.' }),
        t.Null(),
      ]),
    ),
    lastUsedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    name: t.Optional(
      t.Union([
        t.String({
          description:
            'Name of the API key. Contains the same value as note; null if no name was provided.',
        }),
        t.Null(),
      ]),
    ),
    note: t.Optional(
      t.Union([
        t.String({
          description: 'Deprecated alias for name. Contains the same value as name.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    publicKey: t.String(),
    displaySecretKey: t.String(),
  },
  { title: 'OrganizationApiKey' },
)

export const OrganizationApiKeysResponseSchema = t.Object(
  { apiKeys: t.Array(OrganizationApiKeySchema) },
  { title: 'OrganizationApiKeysResponse' },
)

export const OrganizationSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of the organization' }),
    name: t.String({ description: 'The name of the organization' }),
  },
  { title: 'Organization' },
)

export const ProjectSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    organization: OrganizationSchema,
    metadata: t.Object({}, { description: 'Metadata for the project' }),
    retentionDays: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Project' },
)

export const ProjectsSchema = t.Object({ data: t.Array(ProjectSchema) }, { title: 'Projects' })

export const ProjectDeletionResponseSchema = t.Object(
  { success: t.Boolean(), message: t.String() },
  { title: 'ProjectDeletionResponse' },
)

export const ApiKeySummarySchema = t.Object(
  {
    id: t.String(),
    createdAt: t.Date(),
    expiresAt: t.Optional(
      t.Union([
        t.Date({ description: 'Expiration timestamp. Null if the key does not expire.' }),
        t.Null(),
      ]),
    ),
    lastUsedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    name: t.Optional(
      t.Union([
        t.String({
          description:
            'Name of the API key. Contains the same value as note; null if no name was provided.',
        }),
        t.Null(),
      ]),
    ),
    note: t.Optional(
      t.Union([
        t.String({
          description: 'Deprecated alias for name. Contains the same value as name.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    publicKey: t.String(),
    displaySecretKey: t.String(),
  },
  { title: 'ApiKeySummary', description: 'Summary of an API key' },
)

export const ApiKeyListSchema = t.Object(
  { apiKeys: t.Array(ApiKeySummarySchema) },
  { title: 'ApiKeyList', description: 'List of API keys for a project' },
)

export const ApiKeyResponseSchema = t.Object(
  {
    id: t.String(),
    createdAt: t.Date(),
    expiresAt: t.Optional(
      t.Union([
        t.Date({ description: 'Expiration timestamp. Null if the key does not expire.' }),
        t.Null(),
      ]),
    ),
    publicKey: t.String(),
    secretKey: t.String(),
    displaySecretKey: t.String(),
    name: t.Optional(
      t.Union([
        t.String({
          description:
            'Name of the API key. Contains the same value as note; null if no name was provided.',
        }),
        t.Null(),
      ]),
    ),
    note: t.Optional(
      t.Union([
        t.String({
          description: 'Deprecated alias for name. Contains the same value as name.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'ApiKeyResponse', description: 'Response for API key creation' },
)

export const ApiKeyDeletionResponseSchema = t.Object(
  { success: t.Boolean() },
  { title: 'ApiKeyDeletionResponse', description: 'Response for API key deletion' },
)

export const PromptTypeSchema = t.UnionEnum(['chat', 'text'], {
  title: 'PromptType',
  default: undefined,
})

export const PromptMetaSchema = t.Object(
  {
    name: t.String(),
    type: PromptTypeSchema,
    versions: t.Array(t.Integer({ maximum: 9007199254740991 })),
    labels: t.Array(t.String()),
    tags: t.Array(t.String()),
    lastUpdatedAt: t.Date(),
    lastConfig: t.Unknown(),
  },
  { title: 'PromptMeta' },
)

export const PromptMetaListResponseSchema = t.Object(
  { data: t.Array(PromptMetaSchema), meta: UtilsMetaResponseSchema },
  { title: 'PromptMetaListResponse' },
)

export const PromptMetaListV3MetaSchema = UtilsCursorMetaResponseSchema

export const PromptMetaV3Schema = t.Object(
  {
    name: t.String(),
    type: PromptTypeSchema,
    tags: t.Array(t.String(), {
      description: 'Tags of the prompt. Tags are shared across all versions.',
    }),
    latestVersion: t.Integer({ maximum: 9007199254740991 }),
    latestVersionCreatedAt: t.Date(),
    productionVersion: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Version assigned the production label, or null when no version is assigned.',
      }),
      t.Null(),
    ]),
    productionVersionCreatedAt: t.Union([
      t.Date({
        description:
          'Creation time of the production version, or null when no version is assigned.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'PromptMetaV3',
    description:
      'A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config.',
  },
)

export const PromptMetaListV3ResponseSchema = t.Object(
  { data: t.Array(PromptMetaV3Schema), meta: PromptMetaListV3MetaSchema },
  { title: 'PromptMetaListV3Response' },
)

export const ChatMessageTypeSchema = t.Literal('chatmessage', { title: 'ChatMessageType' })

export const ChatMessageSchema = t.Object(
  { role: t.String(), content: t.String(), type: t.Optional(ChatMessageTypeSchema) },
  { title: 'ChatMessage' },
)

export const PlaceholderMessageTypeSchema = t.Literal('placeholder', {
  title: 'PlaceholderMessageType',
})

export const PlaceholderMessageSchema = t.Object(
  { name: t.String(), type: t.Optional(PlaceholderMessageTypeSchema) },
  { title: 'PlaceholderMessage' },
)

export const ChatMessageWithPlaceholdersSchema = t.Union(
  [ChatMessageSchema, PlaceholderMessageSchema],
  { title: 'ChatMessageWithPlaceholders' },
)

export const CreateChatPromptTypeSchema = t.Literal('chat', { title: 'CreateChatPromptType' })

export const CreateChatPromptRequestSchema = t.Object(
  {
    name: t.String({
      description: 'The full prompt name, including any folder path, with at most 255 characters.',
    }),
    prompt: t.Array(ChatMessageWithPlaceholdersSchema),
    config: t.Optional(t.Unknown()),
    type: CreateChatPromptTypeSchema,
    labels: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'List of deployment labels of this prompt version.' }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'List of tags to apply to all versions of this prompt.',
        }),
        t.Null(),
      ]),
    ),
    commitMessage: t.Optional(
      t.Union([t.String({ description: 'Commit message for this prompt version.' }), t.Null()]),
    ),
  },
  { title: 'CreateChatPromptRequest' },
)

export const CreateTextPromptTypeSchema = t.Literal('text', { title: 'CreateTextPromptType' })

export const CreateTextPromptRequestSchema = t.Object(
  {
    name: t.String({
      description: 'The full prompt name, including any folder path, with at most 255 characters.',
    }),
    prompt: t.String(),
    config: t.Optional(t.Unknown()),
    type: t.Optional(CreateTextPromptTypeSchema),
    labels: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'List of deployment labels of this prompt version.' }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'List of tags to apply to all versions of this prompt.',
        }),
        t.Null(),
      ]),
    ),
    commitMessage: t.Optional(
      t.Union([t.String({ description: 'Commit message for this prompt version.' }), t.Null()]),
    ),
  },
  { title: 'CreateTextPromptRequest' },
)

export const CreatePromptRequestSchema = t.Union(
  [CreateChatPromptRequestSchema, CreateTextPromptRequestSchema],
  { title: 'CreatePromptRequest' },
)

export const BasePromptSchema = t.Object(
  {
    name: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
    config: t.Unknown(),
    labels: t.Array(t.String(), {
      description: 'List of deployment labels of this prompt version.',
    }),
    tags: t.Array(t.String(), {
      description:
        'List of tags. Used to filter via UI and API. The same across versions of a prompt.',
    }),
    commitMessage: t.Optional(
      t.Union([t.String({ description: 'Commit message for this prompt version.' }), t.Null()]),
    ),
    resolutionGraph: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { title: 'BasePrompt' },
)

export const ChatPromptSchema = BasePromptSchema

export const TextPromptSchema = BasePromptSchema

export const PromptSchema = t.Union(
  [
    t.Intersect([t.Object({ type: t.Optional(t.Literal('chat')) }), ChatPromptSchema], {
      title: 'ChatPrompt',
    }),
    t.Intersect([t.Object({ type: t.Optional(t.Literal('text')) }), TextPromptSchema], {
      title: 'TextPrompt',
    }),
  ],
  { title: 'Prompt' },
)

export const ScimFeatureSupportSchema = t.Object(
  { supported: t.Boolean() },
  { title: 'ScimFeatureSupport' },
)

export const BulkConfigSchema = t.Object(
  {
    supported: t.Boolean(),
    maxOperations: t.Integer({ maximum: 9007199254740991 }),
    maxPayloadSize: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'BulkConfig' },
)

export const FilterConfigSchema = t.Object(
  { supported: t.Boolean(), maxResults: t.Integer({ maximum: 9007199254740991 }) },
  { title: 'FilterConfig' },
)

export const AuthenticationSchemeSchema = t.Object(
  {
    name: t.String(),
    description: t.String(),
    specUri: t.String(),
    type: t.String(),
    primary: t.Boolean(),
  },
  { title: 'AuthenticationScheme' },
)

export const ResourceMetaSchema = t.Object(
  { resourceType: t.String(), location: t.String() },
  { title: 'ResourceMeta' },
)

export const ServiceProviderConfigSchema = t.Object(
  {
    schemas: t.Array(t.String()),
    documentationUri: t.String(),
    patch: ScimFeatureSupportSchema,
    bulk: BulkConfigSchema,
    filter: FilterConfigSchema,
    changePassword: ScimFeatureSupportSchema,
    sort: ScimFeatureSupportSchema,
    etag: ScimFeatureSupportSchema,
    authenticationSchemes: t.Array(AuthenticationSchemeSchema),
    meta: ResourceMetaSchema,
  },
  { title: 'ServiceProviderConfig' },
)

export const SchemaExtensionSchema = t.Object(
  { schema: t.String(), required: t.Boolean() },
  { title: 'SchemaExtension' },
)

export const ResourceTypeSchema = t.Object(
  {
    schemas: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    id: t.String(),
    name: t.String(),
    endpoint: t.String(),
    description: t.String(),
    schema: t.String(),
    schemaExtensions: t.Array(SchemaExtensionSchema),
    meta: ResourceMetaSchema,
  },
  { title: 'ResourceType' },
)

export const ResourceTypesResponseSchema = t.Object(
  {
    schemas: t.Array(t.String()),
    totalResults: t.Integer({ maximum: 9007199254740991 }),
    Resources: t.Array(ResourceTypeSchema),
  },
  { title: 'ResourceTypesResponse' },
)

export const SchemaResourceSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    description: t.String(),
    attributes: t.Array(t.Unknown()),
    meta: ResourceMetaSchema,
  },
  { title: 'SchemaResource' },
)

export const SchemasResponseSchema = t.Object(
  {
    schemas: t.Array(t.String()),
    totalResults: t.Integer({ maximum: 9007199254740991 }),
    Resources: t.Array(SchemaResourceSchema),
  },
  { title: 'SchemasResponse' },
)

export const ScimNameSchema = t.Object(
  { formatted: t.Optional(t.Union([t.String(), t.Null()])) },
  { title: 'ScimName' },
)

export const ScimEmailSchema = t.Object(
  { primary: t.Boolean(), value: t.String(), type: t.String() },
  { title: 'ScimEmail' },
)

export const UserMetaSchema = t.Object(
  {
    resourceType: t.String(),
    created: t.Optional(t.Union([t.String(), t.Null()])),
    lastModified: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { title: 'UserMeta' },
)

export const ScimUserSchema = t.Object(
  {
    schemas: t.Array(t.String()),
    id: t.String(),
    userName: t.String(),
    name: ScimNameSchema,
    emails: t.Array(ScimEmailSchema),
    meta: UserMetaSchema,
  },
  { title: 'ScimUser' },
)

export const ScimUsersListResponseSchema = t.Object(
  {
    schemas: t.Array(t.String()),
    totalResults: t.Integer({ maximum: 9007199254740991 }),
    startIndex: t.Integer({ maximum: 9007199254740991 }),
    itemsPerPage: t.Integer({ maximum: 9007199254740991 }),
    Resources: t.Array(ScimUserSchema),
  },
  { title: 'ScimUsersListResponse' },
)

export const EmptyResponseSchema = t.Object(
  {},
  { title: 'EmptyResponse', description: 'Empty response for 204 No Content responses' },
)

export const ScoreConfigsSchema = t.Object(
  { data: t.Array(ScoreConfigSchema), meta: UtilsMetaResponseSchema },
  { title: 'ScoreConfigs' },
)

export const CreateScoreConfigRequestSchema = t.Object(
  {
    name: t.String({
      description:
        'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
    }),
    dataType: ScoreConfigDataTypeSchema,
    categories: t.Optional(
      t.Union([
        t.Array(ConfigCategorySchema, {
          description:
            'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
        }),
        t.Null(),
      ]),
    ),
    minValue: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
        }),
        t.Null(),
      ]),
    ),
    maxValue: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'CreateScoreConfigRequest' },
)

export const UpdateScoreConfigRequestSchema = t.Object(
  {
    isArchived: t.Optional(
      t.Union([
        t.Boolean({
          description: 'The status of the score config showing if it is archived or not',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          description:
            'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
        }),
        t.Null(),
      ]),
    ),
    categories: t.Optional(
      t.Union([
        t.Array(ConfigCategorySchema, {
          description:
            'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
        }),
        t.Null(),
      ]),
    ),
    minValue: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
        }),
        t.Null(),
      ]),
    ),
    maxValue: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'UpdateScoreConfigRequest' },
)

export const CreateScoreSourceSchema = t.UnionEnum(['API', 'ANNOTATION'], {
  title: 'CreateScoreSource',
  description:
    'Source values accepted when creating a score via the public REST API.\nEVAL is reserved for internal evaluator outputs and is intentionally not\nexposed here — use commons.ScoreSource when reading scores.',
  default: undefined,
})

export const CreateScoreRequestSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    traceId: t.Optional(t.Union([t.String(), t.Null()])),
    sessionId: t.Optional(t.Union([t.String(), t.Null()])),
    observationId: t.Optional(t.Union([t.String(), t.Null()])),
    datasetRunId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    value: CreateScoreValueSchema,
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
    environment: t.Optional(
      t.Union([
        t.String({
          description:
            "The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
        }),
        t.Null(),
      ]),
    ),
    queueId: t.Optional(
      t.Union([
        t.String({
          description:
            'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
        }),
        t.Null(),
      ]),
    ),
    dataType: t.Optional(ScoreDataTypeSchema),
    configId: t.Optional(
      t.Union([
        t.String({
          description:
            'Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated.',
        }),
        t.Null(),
      ]),
    ),
    source: t.Optional(CreateScoreSourceSchema),
    timestamp: t.Optional(
      t.Union([
        t.Date({
          description:
            'The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'CreateScoreRequest' },
)

export const CreateScoresRequestSchema = t.Array(CreateScoreRequestSchema, {
  title: 'CreateScoresRequest',
})

export const CreateScoreBatchErrorSchema = t.Object(
  { message: t.String() },
  { title: 'CreateScoreBatchError' },
)

export const CreateScoreBatchResultsSchema = t.Object(
  {
    accepted: t.Integer({ maximum: 9007199254740991 }),
    rejected: t.Integer({ maximum: 9007199254740991 }),
    errors: t.Array(CreateScoreBatchErrorSchema),
  },
  { title: 'CreateScoreBatchResults', description: 'Acceptance counts and errors (HTTP 207).' },
)

export const CreateScoreBatchResponseSchema = t.Object(
  { message: t.Literal('Accepted') },
  { title: 'CreateScoreBatchResponse', description: 'Batch accepted (HTTP 202).' },
)

export const CreateScoresResponseSchema = t.Union(
  [CreateScoreBatchResultsSchema, CreateScoreBatchResponseSchema],
  { title: 'CreateScoresResponse' },
)

export const GetScoresV3MetaSchema = UtilsCursorMetaResponseSchema

export const GetScoresV3ResponseSchema = t.Object(
  { data: t.Array(ScoreV3Schema), meta: GetScoresV3MetaSchema },
  { title: 'GetScoresV3Response' },
)

export const ScoreBodySchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    traceId: t.Optional(t.Union([t.String(), t.Null()])),
    sessionId: t.Optional(t.Union([t.String(), t.Null()])),
    observationId: t.Optional(t.Union([t.String(), t.Null()])),
    datasetRunId: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String({
      description: 'The name of the score. Always overrides "output" for correction scores.',
    }),
    environment: t.Optional(t.Union([t.String(), t.Null()])),
    queueId: t.Optional(
      t.Union([
        t.String({
          description:
            'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
        }),
        t.Null(),
      ]),
    ),
    value: CreateScoreValueSchema,
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Unknown()),
    dataType: t.Optional(ScoreDataTypeSchema),
    configId: t.Optional(
      t.Union([
        t.String({
          description:
            "Reference a score config on a score. When set, the score name must equal the config name and scores must comply with the config's range and data type. For categorical scores, the value must map to a config category. Numeric scores might be constrained by the score config's max and min values",
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'ScoreBody' },
)

export const SkillMetaSchema = t.Object(
  {
    name: t.String(),
    description: t.String(),
    tags: t.Array(t.String()),
    latestVersion: t.Integer({ maximum: 9007199254740991 }),
    latestVersionCreatedAt: t.Date(),
    latestVersionLastUpdatedAt: t.Date(),
    productionVersion: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Version assigned the production label, or null when no version is assigned.',
      }),
      t.Null(),
    ]),
  },
  { title: 'SkillMeta' },
)

export const SkillListPaginationSchema = UtilsMetaResponseSchema

export const SkillMetaListResponseSchema = t.Object(
  { data: t.Array(SkillMetaSchema), meta: SkillListPaginationSchema },
  { title: 'SkillMetaListResponse' },
)

export const SkillVersionFileInputSchema = t.Object(
  {
    path: t.String(),
    content: t.String({
      description: 'UTF-8 text content. The server computes the hash and byte length.',
    }),
  },
  { title: 'SkillVersionFileInput' },
)

export const SkillVersionFileReferenceSchema = t.Object(
  {
    path: t.String(),
    sha256Hash: t.String({
      description:
        'Canonical base64-encoded SHA-256 from a skill file manifest. The content must already exist in this project.',
    }),
  },
  { title: 'SkillVersionFileReference' },
)

export const SkillVersionFileCreateInputSchema = t.Union(
  [SkillVersionFileInputSchema, SkillVersionFileReferenceSchema],
  {
    title: 'SkillVersionFileCreateInput',
    description: 'Provide exactly one of content or sha256Hash for each path.',
  },
)

export const CreateSkillVersionRequestSchema = t.Object(
  {
    files: t.Array(SkillVersionFileCreateInputSchema),
    commitMessage: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { title: 'CreateSkillVersionRequest' },
)

export const SkillFileSchema = t.Object(
  {
    id: t.String(),
    path: t.String(),
    blobId: t.String(),
    sha256Hash: t.String(),
    contentType: t.String(),
    contentLength: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    content: t.Optional(
      t.Union([
        t.String({
          description:
            'UTF-8 text content, included when fetching a skill with includeContent enabled.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'SkillFile' },
)

export const SkillFileContentSchema = t.Object(
  { sha256Hash: t.String(), content: t.String() },
  { title: 'SkillFileContent' },
)

export const SkillFileContentsResponseSchema = t.Object(
  { data: t.Array(SkillFileContentSchema) },
  { title: 'SkillFileContentsResponse' },
)

export const SkillVersionSchema = t.Object(
  {
    id: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    projectId: t.String(),
    createdBy: t.String(),
    name: t.String(),
    description: t.String(),
    frontmatter: t.Unknown(),
    version: t.Integer({ maximum: 9007199254740991 }),
    tags: t.Array(t.String()),
    labels: t.Array(t.String()),
    commitMessage: t.Union([t.String(), t.Null()]),
    files: t.Array(SkillFileSchema),
  },
  { title: 'SkillVersion' },
)

export const UpdateSkillRequestSchema = t.Object(
  {
    tags: t.Array(t.String(), {
      description:
        'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
    }),
  },
  { title: 'UpdateSkillRequest' },
)

export const UpdateSkillLabelsRequestSchema = t.Object(
  { labels: t.Array(t.String()) },
  { title: 'UpdateSkillLabelsRequest' },
)

export const DeleteSkillVersionResponseSchema = t.Object(
  { deleted: t.Boolean() },
  { title: 'DeleteSkillVersionResponse' },
)

export const DeleteTraceResponseSchema = t.Object(
  { message: t.String() },
  { title: 'DeleteTraceResponse' },
)

export const UnstableBillableUnitsGranularitySchema = t.UnionEnum(
  ['hour', 'day', 'week', 'month'],
  { title: 'unstableBillableUnitsGranularity', default: undefined },
)

export const UnstableBillableUnitsRowSchema = t.Object(
  {
    bucket: t.Date({ description: 'Start of the UTC bucket.' }),
    projectId: t.String(),
    count: t.Integer({
      maximum: 9007199254740991,
      description: 'All billable units, the sum of the per-type counts.',
    }),
    traces: t.Integer({ maximum: 9007199254740991 }),
    observations: t.Integer({ maximum: 9007199254740991 }),
    scores: t.Integer({ maximum: 9007199254740991 }),
    topicFacetSummaries: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    title: 'unstableBillableUnitsRow',
    description: 'Billable units of one project in one bucket.',
  },
)

export const UnstableBillableUnitsResponseSchema = t.Object(
  {
    data: t.Array(UnstableBillableUnitsRowSchema),
    usageRecordedFrom: t.Optional(
      t.Union([
        t.Date({
          description:
            'When usage recording started on this deployment. Buckets before it show no usage. Null while nothing has been recorded, and on deployments that count the legacy tables.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'unstableBillableUnitsResponse' },
)

export const UnstableDashboardWidgetViewSchema = t.UnionEnum(
  ['observations', 'scores-numeric', 'scores-boolean', 'scores-categorical', 'billable-units'],
  { title: 'unstableDashboardWidgetView', default: undefined },
)

export const UnstableDashboardWidgetViewWithLegacySchema = t.UnionEnum(
  [
    'observations',
    'scores-numeric',
    'scores-boolean',
    'scores-categorical',
    'billable-units',
    'traces',
  ],
  {
    title: 'unstableDashboardWidgetViewWithLegacy',
    description:
      'Widget data view. Responses may include the legacy `traces` value for\nwidgets created before this API existed.',
    default: undefined,
  },
)

export const UnstableDashboardWidgetChartTypeSchema = t.UnionEnum(
  [
    'LINE_TIME_SERIES',
    'AREA_TIME_SERIES',
    'BAR_TIME_SERIES',
    'HORIZONTAL_BAR',
    'VERTICAL_BAR',
    'PIE',
    'NUMBER',
    'HISTOGRAM',
    'PIVOT_TABLE',
  ],
  { title: 'unstableDashboardWidgetChartType', default: undefined },
)

export const UnstableDashboardWidgetMetricAggregationSchema = t.UnionEnum(
  ['sum', 'avg', 'count', 'max', 'min', 'p50', 'p75', 'p90', 'p95', 'p99', 'histogram', 'uniq'],
  { title: 'unstableDashboardWidgetMetricAggregation', default: undefined },
)

export const UnstableDashboardWidgetDimensionSchema = t.Object(
  { field: t.String() },
  { title: 'unstableDashboardWidgetDimension' },
)

export const UnstableDashboardWidgetMetricSchema = t.Object(
  { measure: t.String(), agg: UnstableDashboardWidgetMetricAggregationSchema },
  { title: 'unstableDashboardWidgetMetric' },
)

export const UnstableDashboardWidgetFilterSchema = t.Object(
  {
    column: t.String(),
    operator: t.String(),
    type: t.String(),
    value: t.Optional(t.Unknown()),
    key: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    title: 'unstableDashboardWidgetFilter',
    description:
      'A filter in Langfuse filter-state shape. The `value` shape and the\nallowed operators depend on `type`:\n\n| `type` | `value` | operators |\n|---|---|---|\n| `string` | string | `=`, `contains`, `does not contain`, `starts with`, `ends with` |\n| `number` | number | `=`, `>`, `<`, `>=`, `<=` |\n| `datetime` | ISO datetime string | `>`, `<`, `>=`, `<=` |\n| `boolean` | boolean | `=`, `<>` |\n| `null` | `""` (can be omitted on servers newer than v4.78.0) | `is null`, `is not null` |\n| `stringOptions` | list of strings | `any of`, `none of` |\n| `arrayOptions` | list of strings | `any of`, `none of`, `all of` |\n| `categoryOptions` | list of strings (requires `key`) | `any of`, `none of` |\n| `stringObject` | string (requires `key`, e.g. a metadata key) | same as `string` |\n| `numberObject` | number (requires `key`, e.g. a score name) | same as `number` |\n| `booleanObject` | boolean (requires `key`) | `=`, `<>` |',
  },
)

export const UnstableDashboardWidgetSortOrderSchema = t.UnionEnum(['ASC', 'DESC'], {
  title: 'unstableDashboardWidgetSortOrder',
  default: undefined,
})

export const UnstableDashboardWidgetDefaultSortSchema = t.Object(
  { column: t.String(), order: UnstableDashboardWidgetSortOrderSchema },
  { title: 'unstableDashboardWidgetDefaultSort' },
)

export const UnstableDashboardWidgetChartConfigSchema = t.Object(
  {
    type: UnstableDashboardWidgetChartTypeSchema,
    row_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    show_value_labels: t.Optional(t.Union([t.Boolean(), t.Null()])),
    bins: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    defaultSort: t.Optional(UnstableDashboardWidgetDefaultSortSchema),
  },
  {
    title: 'unstableDashboardWidgetChartConfig',
    description:
      'Chart-specific widget configuration.\n\n`type` must match the top-level `chartType`.\n`row_limit` applies to total-value charts and pivot tables.\n`bins` applies to histograms.\n`defaultSort` applies to pivot tables.',
  },
)

export const UnstableDashboardWidgetChartConfigInputSchema = t.Object(
  {
    type: t.Optional(UnstableDashboardWidgetChartTypeSchema),
    row_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    show_value_labels: t.Optional(t.Union([t.Boolean(), t.Null()])),
    bins: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    defaultSort: t.Optional(UnstableDashboardWidgetDefaultSortSchema),
  },
  {
    title: 'unstableDashboardWidgetChartConfigInput',
    description:
      "Input-side chart config. `type` is optional and defaults to the\nwidget's `chartType`; when given it must match.",
  },
)

export const UnstableCreateDashboardWidgetRequestSchema = t.Object(
  {
    name: t.String(),
    description: t.Optional(
      t.Union([t.String({ description: 'Defaults to an empty string.' }), t.Null()]),
    ),
    view: UnstableDashboardWidgetViewSchema,
    dimensions: t.Array(UnstableDashboardWidgetDimensionSchema),
    metrics: t.Array(UnstableDashboardWidgetMetricSchema),
    filters: t.Array(UnstableDashboardWidgetFilterSchema),
    chartType: UnstableDashboardWidgetChartTypeSchema,
    chartConfig: t.Optional(UnstableDashboardWidgetChartConfigInputSchema),
  },
  { title: 'unstableCreateDashboardWidgetRequest' },
)

export const UnstableUpdateDashboardWidgetRequestSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    view: t.Optional(UnstableDashboardWidgetViewSchema),
    dimensions: t.Optional(t.Union([t.Array(UnstableDashboardWidgetDimensionSchema), t.Null()])),
    metrics: t.Optional(t.Union([t.Array(UnstableDashboardWidgetMetricSchema), t.Null()])),
    filters: t.Optional(t.Union([t.Array(UnstableDashboardWidgetFilterSchema), t.Null()])),
    chartType: t.Optional(UnstableDashboardWidgetChartTypeSchema),
    chartConfig: t.Optional(UnstableDashboardWidgetChartConfigInputSchema),
  },
  { title: 'unstableUpdateDashboardWidgetRequest' },
)

export const UnstableDashboardWidgetSchema = t.Object(
  {
    id: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    name: t.String(),
    description: t.String(),
    view: UnstableDashboardWidgetViewWithLegacySchema,
    dimensions: t.Array(UnstableDashboardWidgetDimensionSchema),
    metrics: t.Array(UnstableDashboardWidgetMetricSchema),
    filters: t.Array(UnstableDashboardWidgetFilterSchema),
    chartType: UnstableDashboardWidgetChartTypeSchema,
    chartConfig: UnstableDashboardWidgetChartConfigSchema,
  },
  { title: 'unstableDashboardWidget' },
)

export const UnstableDashboardWidgetListSchema = t.Object(
  { data: t.Array(UnstableDashboardWidgetSchema), meta: UtilsMetaResponseSchema },
  { title: 'unstableDashboardWidgetList' },
)

export const UnstableDeleteDashboardWidgetResponseSchema = t.Object(
  { message: t.String() },
  { title: 'unstableDeleteDashboardWidgetResponse' },
)

export const UnstableWidgetPlacementSchema = t.Object(
  {
    id: t.String(),
    widgetId: t.String(),
    x: t.Integer({ maximum: 9007199254740991 }),
    y: t.Integer({ maximum: 9007199254740991 }),
    width: t.Integer({ maximum: 9007199254740991 }),
    height: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'unstableWidgetPlacement' },
)

export const UnstablePresetPlacementSchema = t.Object(
  {
    id: t.String(),
    presetId: t.String(),
    x: t.Integer({ maximum: 9007199254740991 }),
    y: t.Integer({ maximum: 9007199254740991 }),
    width: t.Integer({ maximum: 9007199254740991 }),
    height: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'unstablePresetPlacement' },
)

export const UnstableDashboardPlacementSchema = t.Union(
  [
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('widget')) }), UnstableWidgetPlacementSchema],
      { title: 'UnstableWidgetPlacement' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('preset')) }), UnstablePresetPlacementSchema],
      { title: 'UnstablePresetPlacement' },
    ),
  ],
  {
    title: 'unstableDashboardPlacement',
    description:
      "A tile on the dashboard's 12-column grid. `x`/`y` are the tile's\ntop-left cell (0-based; `y` grows downward), `width`/`height` its size\nin cells. The UI default tile is 6x6 (half width). Overlapping tiles\nare not rejected; prefer appending below existing tiles (or omit the\nposition on create to let the server do it).",
  },
)

export const UnstableCreateWidgetPlacementSchema = t.Object(
  {
    id: t.Optional(
      t.Union([t.String({ description: 'Server-generated when omitted.' }), t.Null()]),
    ),
    widgetId: t.String(),
    x: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Grid column (12-column grid). Defaults to `0`.',
        }),
        t.Null(),
      ]),
    ),
    y: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Grid row. Defaults to the first row below all existing tiles.',
        }),
        t.Null(),
      ]),
    ),
    width: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Width in grid columns. Defaults to `6`.',
        }),
        t.Null(),
      ]),
    ),
    height: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Height in grid rows. Defaults to `6`.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'unstableCreateWidgetPlacement' },
)

export const UnstableCreatePresetPlacementSchema = t.Object(
  {
    id: t.Optional(
      t.Union([t.String({ description: 'Server-generated when omitted.' }), t.Null()]),
    ),
    presetId: t.String(),
    x: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Grid column (12-column grid). Defaults to `0`.',
        }),
        t.Null(),
      ]),
    ),
    y: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Grid row. Defaults to the first row below all existing tiles.',
        }),
        t.Null(),
      ]),
    ),
    width: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Width in grid columns. Defaults to `6`.',
        }),
        t.Null(),
      ]),
    ),
    height: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Height in grid rows. Defaults to `6`.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'unstableCreatePresetPlacement' },
)

export const UnstableCreateDashboardPlacementRequestSchema = t.Union(
  [
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('widget')) }), UnstableCreateWidgetPlacementSchema],
      { title: 'UnstableCreateWidgetPlacement' },
    ),
    t.Intersect(
      [t.Object({ type: t.Optional(t.Literal('preset')) }), UnstableCreatePresetPlacementSchema],
      { title: 'UnstableCreatePresetPlacement' },
    ),
  ],
  { title: 'unstableCreateDashboardPlacementRequest' },
)

export const UnstableUpdateDashboardPlacementRequestSchema = t.Object(
  {
    x: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Grid column (12-column grid).' }),
        t.Null(),
      ]),
    ),
    y: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Grid row.' }), t.Null()]),
    ),
    width: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Width in grid columns.' }),
        t.Null(),
      ]),
    ),
    height: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Height in grid rows.' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'unstableUpdateDashboardPlacementRequest' },
)

export const UnstableDeleteDashboardPlacementResponseSchema = t.Object(
  { message: t.String() },
  { title: 'unstableDeleteDashboardPlacementResponse' },
)

export const UnstableDashboardDefinitionSchema = t.Object(
  { widgets: t.Array(UnstableDashboardPlacementSchema) },
  { title: 'unstableDashboardDefinition' },
)

export const UnstableDashboardSchema = t.Object(
  {
    id: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    name: t.String(),
    description: t.String(),
    definition: UnstableDashboardDefinitionSchema,
    filters: t.Array(UnstableDashboardWidgetFilterSchema, {
      description: 'Dashboard-level filters applied to all widgets on the dashboard.',
    }),
  },
  { title: 'unstableDashboard' },
)

export const UnstableDashboardListSchema = t.Object(
  { data: t.Array(UnstableDashboardSchema), meta: UtilsMetaResponseSchema },
  { title: 'unstableDashboardList' },
)

export const UnstableCreateDashboardRequestSchema = t.Object(
  {
    name: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    definition: t.Optional(UnstableDashboardDefinitionSchema),
    filters: t.Optional(t.Union([t.Array(UnstableDashboardWidgetFilterSchema), t.Null()])),
  },
  { title: 'unstableCreateDashboardRequest' },
)

export const UnstableUpdateDashboardRequestSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    definition: t.Optional(UnstableDashboardDefinitionSchema),
    filters: t.Optional(t.Union([t.Array(UnstableDashboardWidgetFilterSchema), t.Null()])),
  },
  { title: 'unstableUpdateDashboardRequest' },
)

export const UnstableDeleteDashboardResponseSchema = t.Object(
  { message: t.String() },
  { title: 'unstableDeleteDashboardResponse' },
)

export const UnstablePublicApiErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'unstablePublicApiErrorCode',
    description: 'Machine-readable error code returned by unstable public API endpoints.',
    default: undefined,
  },
)

export const UnstablePublicApiValidationIssueSchema = t.Object(
  { code: t.String(), message: t.String(), path: t.Array(t.Unknown()) },
  {
    title: 'unstablePublicApiValidationIssue',
    description: 'A validation issue returned for malformed request bodies or query parameters.',
  },
)

export const UnstablePublicApiErrorDetailsSchema = t.Object(
  {
    issues: t.Optional(t.Union([t.Array(UnstablePublicApiValidationIssueSchema), t.Null()])),
    field: t.Optional(t.Union([t.String(), t.Null()])),
    column: t.Optional(t.Union([t.String(), t.Null()])),
    invalidValues: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    allowedValues: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    value: t.Optional(t.Union([t.String(), t.Null()])),
    retryAfterSeconds: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    remaining: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    resetAt: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    title: 'unstablePublicApiErrorDetails',
    description: 'Optional structured context attached to an error.',
  },
)

export const UnstablePublicApiErrorSchema = t.Object(
  {
    message: t.String({ description: 'Human-readable description of the failure.' }),
    code: UnstablePublicApiErrorCodeSchema,
    details: t.Optional(UnstablePublicApiErrorDetailsSchema),
  },
  {
    title: 'unstablePublicApiError',
    description: 'Standard error envelope for unstable public API endpoints.',
  },
)

export const UnstableTopicResultsOrderBySchema = t.UnionEnum(['timestamp.desc', 'timestamp.asc'], {
  title: 'unstableTopicResultsOrderBy',
  default: undefined,
})

export const UnstableTopicResultListMetaSchema = t.Object(
  {
    cursor: t.Optional(
      t.Union([
        t.String({
          description: 'Pass as `cursor` to fetch the next page. Null on the last page.',
        }),
        t.Null(),
      ]),
    ),
    comment: t.Optional(
      t.Union([
        t.String({
          description: 'Set when the page is shorter than `limit` but more rows may follow.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'unstableTopicResultListMeta' },
)

export const UnstableTopicRuleSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    filter: t.Array(EvaluationRuleReadFilterSchema, {
      description: "Observation filter that selects the rule's traces, returned verbatim.",
    }),
    sampling: t.Number({
      format: 'double',
      description: 'Fraction of matching traces that are processed, between `0` and `1`.',
    }),
    facetIds: t.Array(t.String(), { description: 'Facets the rule runs.' }),
    updatedAt: t.Date(),
  },
  { title: 'unstableTopicRule' },
)

export const UnstableTopicRuleListSchema = t.Object(
  { data: t.Array(UnstableTopicRuleSchema), meta: UtilsMetaResponseSchema },
  { title: 'unstableTopicRuleList' },
)

export const UnstableTopicSummaryStateSchema = t.UnionEnum(
  ['complete', 'not_applicable', 'insufficient_input', 'empty_input', 'input_too_large'],
  { title: 'unstableTopicSummaryState', default: undefined },
)

export const UnstableTopicSummarySchema = t.Object(
  {
    traceId: t.String(),
    traceName: t.String(),
    environment: t.String(),
    timestamp: t.Date({ description: 'Trace start time.' }),
    facetId: t.String(),
    facetName: t.String(),
    facetVersion: t.Integer({ maximum: 9007199254740991 }),
    state: UnstableTopicSummaryStateSchema,
    summary: t.Optional(
      t.Union([t.String({ description: 'Set when `state` is `complete`.' }), t.Null()]),
    ),
    summaryTruncated: t.Boolean(),
    createdAt: t.Date(),
  },
  { title: 'unstableTopicSummary' },
)

export const UnstableTopicWindowSchema = t.Object(
  { from: t.Date(), to: t.Date() },
  { title: 'unstableTopicWindow' },
)

export const UnstableTopicSummaryListSchema = t.Object(
  {
    window: UnstableTopicWindowSchema,
    data: t.Array(UnstableTopicSummarySchema),
    meta: UnstableTopicResultListMetaSchema,
  },
  { title: 'unstableTopicSummaryList' },
)

export const UnstableTopicAssignmentStatusSchema = t.UnionEnum(['assigned', 'outlier'], {
  title: 'unstableTopicAssignmentStatus',
  default: undefined,
})

export const UnstableTopicAssignmentTopicSchema = t.Object(
  {
    stableId: t.String({ description: 'Stable topic id.' }),
    versionId: t.String({ description: 'Id of this topic version.' }),
    name: t.String(),
  },
  { title: 'unstableTopicAssignmentTopic' },
)

export const UnstableTopicAssignmentSchema = t.Object(
  {
    traceId: t.String(),
    timestamp: t.Date({ description: 'Trace start time.' }),
    facetId: t.String(),
    facetName: t.String(),
    facetVersion: t.Integer({ maximum: 9007199254740991 }),
    ruleId: t.Optional(
      t.Union([
        t.String({
          description: 'The rule whose map assigned the trace. Null when the project has no rule.',
        }),
        t.Null(),
      ]),
    ),
    status: UnstableTopicAssignmentStatusSchema,
    topic: t.Optional(UnstableTopicAssignmentTopicSchema),
    mapId: t.Optional(
      t.Union([t.String({ description: 'The map that assigned the trace.' }), t.Null()]),
    ),
    createdAt: t.Date(),
  },
  { title: 'unstableTopicAssignment' },
)

export const UnstableTopicAssignmentListSchema = t.Object(
  {
    window: UnstableTopicWindowSchema,
    data: t.Array(UnstableTopicAssignmentSchema),
    meta: UnstableTopicResultListMetaSchema,
  },
  { title: 'unstableTopicAssignmentList' },
)

export const UnstableTopicsOrderBySchema = t.UnionEnum(
  ['traceCount.desc', 'traceCount.asc', 'name.asc', 'name.desc'],
  { title: 'unstableTopicsOrderBy', default: undefined },
)

export const UnstableTopicFacetPublishedMapSchema = t.Object(
  {
    id: t.String(),
    completedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    topicCount: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'unstableTopicFacetPublishedMap' },
)

export const UnstableTopicFacetSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    description: t.String(),
    isBuiltIn: t.Boolean(),
    active: t.Boolean({
      description:
        'Whether a Topics rule runs the facet. True for all facets if the project has no rule.',
    }),
    ruleIds: t.Array(t.String(), { description: 'The rules that run the facet.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'Latest facet version.' }),
    prompt: t.String({ description: 'Prompt of the latest facet version.' }),
    publishedMap: t.Optional(UnstableTopicFacetPublishedMapSchema),
  },
  { title: 'unstableTopicFacet' },
)

export const UnstableTopicFacetListSchema = t.Object(
  { data: t.Array(UnstableTopicFacetSchema), meta: UtilsMetaResponseSchema },
  { title: 'unstableTopicFacetList' },
)

export const UnstableTopicFacetRefSchema = t.Object(
  { id: t.String(), name: t.String(), version: t.Integer({ maximum: 9007199254740991 }) },
  { title: 'unstableTopicFacetRef' },
)

export const UnstableTopicSchema = t.Object(
  {
    stableId: t.String({ description: 'Stable topic id, kept across map updates.' }),
    versionId: t.String({ description: 'Id of this topic version.' }),
    name: t.String(),
    description: t.String(),
    facet: UnstableTopicFacetRefSchema,
    ruleId: t.Optional(
      t.Union([
        t.String({
          description: 'The rule whose live map has the topic. Null when the project has no rule.',
        }),
        t.Null(),
      ]),
    ),
    mapId: t.String({ description: 'The map that produced this topic version.' }),
    traceCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Traces in the window whose current result for the facet is this topic.',
    }),
  },
  { title: 'unstableTopic' },
)

export const UnstableTopicWithStatusSchema = UnstableTopicSchema

export const UnstableTopicStatusCountsSchema = t.Object(
  {
    assigned: t.Integer({ maximum: 9007199254740991 }),
    outlier: t.Integer({ maximum: 9007199254740991 }),
    awaitingMap: t.Integer({ maximum: 9007199254740991 }),
    notApplicable: t.Integer({ maximum: 9007199254740991 }),
    insufficientInput: t.Integer({ maximum: 9007199254740991 }),
    emptyInput: t.Integer({ maximum: 9007199254740991 }),
    inputTooLarge: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    title: 'unstableTopicStatusCounts',
    description: 'Traces in the window by their current result for one facet.',
  },
)

export const UnstableTopicFacetCountsSchema = t.Object(
  {
    facet: UnstableTopicFacetRefSchema,
    ruleId: t.Optional(t.Union([t.String(), t.Null()])),
    publishedMapId: t.Optional(t.Union([t.String(), t.Null()])),
    counts: UnstableTopicStatusCountsSchema,
  },
  { title: 'unstableTopicFacetCounts' },
)

export const UnstableTopicListSchema = t.Object(
  {
    window: UnstableTopicWindowSchema,
    data: t.Array(UnstableTopicSchema),
    facets: t.Array(UnstableTopicFacetCountsSchema),
    meta: UtilsMetaResponseSchema,
  },
  { title: 'unstableTopicList' },
)
