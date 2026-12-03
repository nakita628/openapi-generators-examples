import { Type, type Static } from 'typebox'

export const AnnotationQueueStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('COMPLETED')],
  { ref: 'AnnotationQueueStatus' },
)

export type AnnotationQueueStatus = Static<typeof AnnotationQueueStatusSchema>

export const AnnotationQueueObjectTypeSchema = Type.Union(
  [Type.Literal('TRACE'), Type.Literal('OBSERVATION'), Type.Literal('SESSION')],
  { ref: 'AnnotationQueueObjectType' },
)

export type AnnotationQueueObjectType = Static<typeof AnnotationQueueObjectTypeSchema>

export const AnnotationQueueSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    scoreConfigIds: Type.Array(Type.String()),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'AnnotationQueue' },
)

export type AnnotationQueue = Static<typeof AnnotationQueueSchema>

export const AnnotationQueueItemSchema = Type.Object(
  {
    id: Type.String(),
    queueId: Type.String(),
    objectId: Type.String(),
    objectType: AnnotationQueueObjectTypeSchema,
    status: AnnotationQueueStatusSchema,
    completedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'AnnotationQueueItem' },
)

export type AnnotationQueueItem = Static<typeof AnnotationQueueItemSchema>

export const UtilsMetaResponseSchema = Type.Object(
  {
    page: Type.Integer({ description: 'current page number' }),
    limit: Type.Integer({ description: 'number of items per page' }),
    totalItems: Type.Integer({
      description: 'number of total items given the current filters/selection (if any)',
    }),
    totalPages: Type.Integer({ description: 'number of total pages given the current limit' }),
  },
  { ref: 'utilsMetaResponse' },
)

export type UtilsMetaResponse = Static<typeof UtilsMetaResponseSchema>

export const PaginatedAnnotationQueuesSchema = Type.Object(
  { data: Type.Array(AnnotationQueueSchema), meta: UtilsMetaResponseSchema },
  { ref: 'PaginatedAnnotationQueues' },
)

export type PaginatedAnnotationQueues = Static<typeof PaginatedAnnotationQueuesSchema>

export const PaginatedAnnotationQueueItemsSchema = Type.Object(
  { data: Type.Array(AnnotationQueueItemSchema), meta: UtilsMetaResponseSchema },
  { ref: 'PaginatedAnnotationQueueItems' },
)

export type PaginatedAnnotationQueueItems = Static<typeof PaginatedAnnotationQueueItemsSchema>

export const CreateAnnotationQueueRequestSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scoreConfigIds: Type.Array(Type.String()),
  },
  { ref: 'CreateAnnotationQueueRequest' },
)

export type CreateAnnotationQueueRequest = Static<typeof CreateAnnotationQueueRequestSchema>

export const CreateAnnotationQueueItemRequestSchema = Type.Object(
  {
    objectId: Type.String(),
    objectType: AnnotationQueueObjectTypeSchema,
    status: Type.Optional(Type.Union([AnnotationQueueStatusSchema, Type.Null()])),
  },
  { ref: 'CreateAnnotationQueueItemRequest' },
)

export type CreateAnnotationQueueItemRequest = Static<typeof CreateAnnotationQueueItemRequestSchema>

export const UpdateAnnotationQueueItemRequestSchema = Type.Object(
  { status: Type.Optional(Type.Union([AnnotationQueueStatusSchema, Type.Null()])) },
  { ref: 'UpdateAnnotationQueueItemRequest' },
)

export type UpdateAnnotationQueueItemRequest = Static<typeof UpdateAnnotationQueueItemRequestSchema>

export const DeleteAnnotationQueueItemResponseSchema = Type.Object(
  { success: Type.Boolean(), message: Type.String() },
  { ref: 'DeleteAnnotationQueueItemResponse' },
)

export type DeleteAnnotationQueueItemResponse = Static<
  typeof DeleteAnnotationQueueItemResponseSchema
>

export const AnnotationQueueAssignmentRequestSchema = Type.Object(
  { userId: Type.String() },
  { ref: 'AnnotationQueueAssignmentRequest' },
)

export type AnnotationQueueAssignmentRequest = Static<typeof AnnotationQueueAssignmentRequestSchema>

export const DeleteAnnotationQueueAssignmentResponseSchema = Type.Object(
  { success: Type.Boolean() },
  { ref: 'DeleteAnnotationQueueAssignmentResponse' },
)

export type DeleteAnnotationQueueAssignmentResponse = Static<
  typeof DeleteAnnotationQueueAssignmentResponseSchema
>

export const CreateAnnotationQueueAssignmentResponseSchema = Type.Object(
  { userId: Type.String(), queueId: Type.String(), projectId: Type.String() },
  { ref: 'CreateAnnotationQueueAssignmentResponse' },
)

export type CreateAnnotationQueueAssignmentResponse = Static<
  typeof CreateAnnotationQueueAssignmentResponseSchema
>

export const BlobStorageIntegrationTypeSchema = Type.Union(
  [
    Type.Literal('S3'),
    Type.Literal('S3_COMPATIBLE'),
    Type.Literal('AZURE_BLOB_STORAGE'),
    Type.Literal('GOOGLE_CLOUD_STORAGE'),
  ],
  { ref: 'BlobStorageIntegrationType' },
)

export type BlobStorageIntegrationType = Static<typeof BlobStorageIntegrationTypeSchema>

export const BlobStorageIntegrationAuthTypeSchema = Type.Union(
  [Type.Literal('ACCESS_KEYS'), Type.Literal('ROLE_ARN')],
  {
    ref: 'BlobStorageIntegrationAuthType',
    description:
      "How Langfuse authenticates to the bucket.\n- `ACCESS_KEYS`: stored access key ID and secret access key.\n- `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`, using a session limited to writing under the configured prefix. Requires an Enterprise plan and a deployment that configures a cross-account role; `crossAccountRoleArn` is not null when both apply.",
  },
)

export type BlobStorageIntegrationAuthType = Static<typeof BlobStorageIntegrationAuthTypeSchema>

export const BlobStorageIntegrationFileTypeSchema = Type.Union(
  [Type.Literal('JSON'), Type.Literal('CSV'), Type.Literal('JSONL'), Type.Literal('PARQUET')],
  {
    ref: 'BlobStorageIntegrationFileType',
    description:
      'File format for exported data. `PARQUET` is a columnar binary format encoded and compressed by the storage engine; gzip compression does not apply to it. Note that the model-price columns (`input_price`, `output_price`, `total_price`) are not included in Parquet observation exports.',
  },
)

export type BlobStorageIntegrationFileType = Static<typeof BlobStorageIntegrationFileTypeSchema>

export const BlobStorageIntegrationFileTypeResponseSchema = Type.Union(
  [Type.Literal('JSON'), Type.Literal('CSV'), Type.Literal('JSONL'), Type.Literal('PARQUET')],
  {
    ref: 'BlobStorageIntegrationFileTypeResponse',
    description: 'File type reported for an existing integration.',
  },
)

export type BlobStorageIntegrationFileTypeResponse = Static<
  typeof BlobStorageIntegrationFileTypeResponseSchema
>

export const BlobStorageExportModeSchema = Type.Union(
  [Type.Literal('FULL_HISTORY'), Type.Literal('FROM_TODAY'), Type.Literal('FROM_CUSTOM_DATE')],
  { ref: 'BlobStorageExportMode' },
)

export type BlobStorageExportMode = Static<typeof BlobStorageExportModeSchema>

export const BlobStorageExportFrequencySchema = Type.Union(
  [
    Type.Literal('every_20_minutes'),
    Type.Literal('hourly'),
    Type.Literal('daily'),
    Type.Literal('weekly'),
  ],
  { ref: 'BlobStorageExportFrequency' },
)

export type BlobStorageExportFrequency = Static<typeof BlobStorageExportFrequencySchema>

export const BlobStorageExportSourceSchema = Type.Union(
  [
    Type.Literal('LEGACY_TRACES_OBSERVATIONS'),
    Type.Literal('OBSERVATIONS_V2'),
    Type.Literal('LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS'),
  ],
  {
    ref: 'BlobStorageExportSource',
    description:
      'What data the integration exports.\n- `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted.\n- `OBSERVATIONS_V2`: same data model as the `/api/public/v2/observations` endpoint, plus scores. Columns are controlled by `exportFieldGroups`.\n- `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS`: both sets. Observation columns of both portions are controlled by `exportFieldGroups`.\n\n**Note:** which sources a deployment accepts depends on how far it has moved to the v4 data model. `OBSERVATIONS_V2` and the enriched-observations portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the enriched observations table, so they require a deployment that already populates it. `LEGACY_TRACES_OBSERVATIONS` and the legacy portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the legacy traces and observations tables, so they require a deployment that still populates those. A deployment part-way through the migration populates both and accepts every source. Selecting a source the deployment cannot serve is rejected with `400`, rather than exporting an empty result. See https://langfuse.com/docs/v4.',
  },
)

export type BlobStorageExportSource = Static<typeof BlobStorageExportSourceSchema>

export const BlobStorageExportFieldGroupSchema = Type.Union(
  [
    Type.Literal('core'),
    Type.Literal('basic'),
    Type.Literal('time'),
    Type.Literal('io'),
    Type.Literal('metadata'),
    Type.Literal('model'),
    Type.Literal('usage'),
    Type.Literal('prompt'),
    Type.Literal('metrics'),
    Type.Literal('tools'),
    Type.Literal('trace_context'),
    Type.Literal('score_metadata'),
    Type.Literal('score_provenance'),
  ],
  {
    ref: 'BlobStorageExportFieldGroup',
    description:
      'Field group selecting which columns are included in the export. Applies to all export sources.\n- Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations export.\n- Score groups (`score_` prefix) add optional columns to the scores export. The core score columns (`id`, `timestamp`, `trace_id`, `name`, `value`, …) are always exported and are not a selectable group; score groups add columns on top of them. `score_metadata` adds the score `metadata` column. `score_provenance` adds the references to where a score came from: `author_user_id`, `config_id`, `queue_id`, `evaluator_id`, `evaluation_rule_id`, `execution_trace_id`. Score groups are never selected by default.',
  },
)

export type BlobStorageExportFieldGroup = Static<typeof BlobStorageExportFieldGroupSchema>

export const CreateBlobStorageIntegrationRequestSchema = Type.Object(
  {
    projectId: Type.String({
      description: 'ID of the project in which to configure the blob storage integration',
    }),
    type: BlobStorageIntegrationTypeSchema,
    bucketName: Type.String({
      description:
        'Name of the storage bucket. For AZURE_BLOB_STORAGE, must be a valid Azure container name (3-63 chars, lowercase letters, numbers, and hyphens only, must start and end with a letter or number, no consecutive hyphens). For GOOGLE_CLOUD_STORAGE with default credentials, the bucket must be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`.',
    }),
    endpoint: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Custom endpoint URL (required for S3_COMPATIBLE type). Ignored for GOOGLE_CLOUD_STORAGE.',
        }),
        Type.Null(),
      ]),
    ),
    region: Type.String({
      description:
        'Storage region used by S3-compatible clients (AWS, GCS, Cloudflare R2, MinIO, Azure location IDs such as eastus, OCI). Leading and trailing whitespace is removed. The remaining value must be 1-63 letters, numbers, or hyphens, and cannot start or end with a hyphen. Examples: us-east-1, europe-west1, eastus, auto. Not used by GOOGLE_CLOUD_STORAGE; pass auto.',
    }),
    authType: Type.Optional(Type.Union([BlobStorageIntegrationAuthTypeSchema, Type.Null()])),
    roleArn: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ARN of the IAM role in your AWS account that Langfuse assumes when `authType` is `ROLE_ARN`, e.g. `arn:aws:iam::123456789012:role/langfuse-export`. When omitted on update, the stored role ARN is kept.',
        }),
        Type.Null(),
      ]),
    ),
    accessKeyId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Access key ID for authentication. Not used for GOOGLE_CLOUD_STORAGE or when `authType` is `ROLE_ARN`.',
        }),
        Type.Null(),
      ]),
    ),
    secretAccessKey: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Secret access key for authentication (will be encrypted when stored). When omitted on update, the stored secret is kept, unless the type changes between GOOGLE_CLOUD_STORAGE and another type.\n\nFor GOOGLE_CLOUD_STORAGE, a GCP service account JSON key. On self-hosted deployments, pass `__GCS_DEFAULT_CREDENTIALS__` instead to use the deployment's Application Default Credentials; the bucket must then be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`. Default credentials are not available on Langfuse Cloud.",
        }),
        Type.Null(),
      ]),
    ),
    prefix: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path prefix for exported files (must end with forward slash if provided)',
        }),
        Type.Null(),
      ]),
    ),
    exportFrequency: BlobStorageExportFrequencySchema,
    enabled: Type.Boolean({ description: 'Whether the integration is active' }),
    forcePathStyle: Type.Boolean({ description: 'Use path-style URLs for S3 requests' }),
    fileType: BlobStorageIntegrationFileTypeSchema,
    exportMode: BlobStorageExportModeSchema,
    exportStartDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Custom start date for exports (required when exportMode is FROM_CUSTOM_DATE). Must not be in the future (27 h tolerance for timezone differences).',
        }),
        Type.Null(),
      ]),
    ),
    compressed: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enable gzip compression for exported files (.csv.gz, .json.gz, .jsonl.gz). Defaults to true.',
        }),
        Type.Null(),
      ]),
    ),
    exportSource: Type.Optional(Type.Union([BlobStorageExportSourceSchema, Type.Null()])),
    exportFieldGroups: Type.Optional(
      Type.Union([
        Type.Array(BlobStorageExportFieldGroupSchema, {
          description:
            'Field groups to include in each exported observation and score row. Applies to all export sources; must include the observation `core` group if provided. Core score columns are always exported; score groups add columns on top. When omitted on create, all observation groups are selected and no score groups. When omitted on update, the existing value is preserved.\n\n`exportFieldGroups` requires `exportSource` to be provided in the same request.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateBlobStorageIntegrationRequest' },
)

export type CreateBlobStorageIntegrationRequest = Static<
  typeof CreateBlobStorageIntegrationRequestSchema
>

export const BlobStorageIntegrationResponseSchema = Type.Object(
  {
    id: Type.String(),
    projectId: Type.String(),
    type: BlobStorageIntegrationTypeSchema,
    bucketName: Type.String(),
    endpoint: Type.Union([Type.String(), Type.Null()]),
    region: Type.String(),
    authType: BlobStorageIntegrationAuthTypeSchema,
    accessKeyId: Type.Union([Type.String(), Type.Null()]),
    roleArn: Type.Union([
      Type.String({
        description:
          'IAM role Langfuse assumes. May be set while `authType` is `ACCESS_KEYS` if the integration used `ROLE_ARN` before.',
      }),
      Type.Null(),
    ]),
    externalId: Type.Union([
      Type.String({
        description:
          "External ID Langfuse passes when assuming `roleArn`. Require it in the role's trust policy with an `sts:ExternalId` condition. Null until the integration first uses `ROLE_ARN`.",
      }),
      Type.Null(),
    ]),
    crossAccountRoleArn: Type.Union([
      Type.String({
        description:
          'Langfuse role that must be trusted by `roleArn`. Null when the deployment does not support IAM role auth or the organization is not on an Enterprise plan.',
      }),
      Type.Null(),
    ]),
    prefix: Type.String(),
    exportFrequency: BlobStorageExportFrequencySchema,
    enabled: Type.Boolean(),
    forcePathStyle: Type.Boolean(),
    fileType: BlobStorageIntegrationFileTypeResponseSchema,
    exportMode: BlobStorageExportModeSchema,
    exportStartDate: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    compressed: Type.Boolean(),
    exportSource: BlobStorageExportSourceSchema,
    exportFieldGroups: Type.Union([
      Type.Array(BlobStorageExportFieldGroupSchema, {
        description:
          'Field groups included in each exported observation and score row. An empty list is treated as all observation groups and no score groups during export. Core score columns are always exported.',
      }),
      Type.Null(),
    ]),
    nextSyncAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    lastSyncAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    lastError: Type.Union([Type.String(), Type.Null()]),
    lastErrorAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'BlobStorageIntegrationResponse' },
)

export type BlobStorageIntegrationResponse = Static<typeof BlobStorageIntegrationResponseSchema>

export const BlobStorageIntegrationsResponseSchema = Type.Object(
  { data: Type.Array(BlobStorageIntegrationResponseSchema) },
  { ref: 'BlobStorageIntegrationsResponse' },
)

export type BlobStorageIntegrationsResponse = Static<typeof BlobStorageIntegrationsResponseSchema>

export const BlobStorageSyncStatusSchema = Type.Union(
  [
    Type.Literal('idle'),
    Type.Literal('running'),
    Type.Literal('queued'),
    Type.Literal('up_to_date'),
    Type.Literal('disabled'),
    Type.Literal('error'),
  ],
  {
    ref: 'BlobStorageSyncStatus',
    description:
      'Sync status of the blob storage integration:\n- `disabled` — integration is not enabled\n- `error` — last export failed (see `lastError` for details)\n- `running` — an export job is currently being processed\n- `queued` — next export is overdue (`nextSyncAt` is in the past) and waiting to be picked up by the worker\n- `idle` — enabled but has never exported yet and no export is queued\n- `up_to_date` — all available data has been exported; next export is scheduled for the future\n\n**ETL usage**: poll this endpoint and check for `up_to_date` status. Compare `lastSyncAt` against your\nETL bookmark to determine if new data is available. Note that exports run with a 20-minute lag buffer,\nso `lastSyncAt` will always be at least 20 minutes behind real-time.',
  },
)

export type BlobStorageSyncStatus = Static<typeof BlobStorageSyncStatusSchema>

export const BlobStorageIntegrationStatusResponseSchema = Type.Object(
  {
    id: Type.String(),
    projectId: Type.String(),
    syncStatus: BlobStorageSyncStatusSchema,
    enabled: Type.Boolean(),
    lastSyncAt: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'End of the last successfully exported time window. Compare against your ETL bookmark to determine if new data is available. Null if the integration has never synced.',
      }),
      Type.Null(),
    ]),
    nextSyncAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When the next export is scheduled. Null if no sync has occurred yet.',
      }),
      Type.Null(),
    ]),
    lastError: Type.Union([
      Type.String({
        description:
          'Raw error message from the storage provider (S3/Azure/GCS) if the last export failed. Cleared on successful export.',
      }),
      Type.Null(),
    ]),
    lastErrorAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When the last error occurred. Cleared on successful export.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'BlobStorageIntegrationStatusResponse' },
)

export type BlobStorageIntegrationStatusResponse = Static<
  typeof BlobStorageIntegrationStatusResponseSchema
>

export const BlobStorageIntegrationDeletionResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'BlobStorageIntegrationDeletionResponse' },
)

export type BlobStorageIntegrationDeletionResponse = Static<
  typeof BlobStorageIntegrationDeletionResponseSchema
>

export const CreateCommentRequestSchema = Type.Object(
  {
    projectId: Type.String({ description: 'The id of the project to attach the comment to.' }),
    objectType: Type.String({
      description:
        'The type of the object to attach the comment to (trace, observation, session, prompt).',
    }),
    objectId: Type.String({
      description:
        'The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown.',
    }),
    content: Type.String({
      description:
        'The content of the comment. May include markdown. Currently limited to 5000 characters.',
    }),
    authorUserId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateCommentRequest' },
)

export type CreateCommentRequest = Static<typeof CreateCommentRequestSchema>

export const CreateCommentResponseSchema = Type.Object(
  { id: Type.String({ description: 'The id of the created object in Langfuse' }) },
  { ref: 'CreateCommentResponse' },
)

export type CreateCommentResponse = Static<typeof CreateCommentResponseSchema>

export const CommentObjectTypeSchema = Type.Union(
  [
    Type.Literal('TRACE'),
    Type.Literal('OBSERVATION'),
    Type.Literal('SESSION'),
    Type.Literal('PROMPT'),
  ],
  { ref: 'CommentObjectType' },
)

export type CommentObjectType = Static<typeof CommentObjectTypeSchema>

export const CommentSchema = Type.Object(
  {
    id: Type.String(),
    projectId: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    objectType: CommentObjectTypeSchema,
    objectId: Type.String(),
    content: Type.String(),
    authorUserId: Type.Optional(
      Type.Union([Type.String({ description: 'The user ID of the comment author' }), Type.Null()]),
    ),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const GetCommentsResponseSchema = Type.Object(
  { data: Type.Array(CommentSchema), meta: UtilsMetaResponseSchema },
  { ref: 'GetCommentsResponse' },
)

export type GetCommentsResponse = Static<typeof GetCommentsResponseSchema>

export const DeprecationSchema = Type.Object(
  {
    message: Type.String({
      description: 'Human- and agent-readable summary of the deprecation and its replacement.',
    }),
    replacement: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The replacement endpoint, e.g. "GET /api/public/v2/observations". Omitted when the endpoint is being removed without a direct replacement.',
        }),
        Type.Null(),
      ]),
    ),
    docsUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to the migration documentation (markdown), when available.',
        }),
        Type.Null(),
      ]),
    ),
    sunsetAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ISO date after which the endpoint may stop working, when a removal date is committed.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Deprecation',
    description:
      'Migration signal returned by deprecated endpoints. Optional fields are omitted when they have no value.',
  },
)

export type Deprecation = Static<typeof DeprecationSchema>

export const ObservationLevelSchema = Type.Union(
  [Type.Literal('DEBUG'), Type.Literal('DEFAULT'), Type.Literal('WARNING'), Type.Literal('ERROR')],
  { ref: 'ObservationLevel' },
)

export type ObservationLevel = Static<typeof ObservationLevelSchema>

export const ObservationV2Schema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the observation' }),
    traceId: Type.Union([
      Type.String({ description: 'The trace ID associated with the observation' }),
      Type.Null(),
    ]),
    startTime: Type.String({
      format: 'date-time',
      description: 'The start time of the observation',
    }),
    endTime: Type.Union([
      Type.String({ format: 'date-time', description: 'The end time of the observation' }),
      Type.Null(),
    ]),
    projectId: Type.String({ description: 'The project ID this observation belongs to' }),
    parentObservationId: Type.Union([
      Type.String({
        description:
          'The physical parent observation ID, if present.\nObservations marked as app roots by the SDK may retain a non-null parent ID.',
      }),
      Type.Null(),
    ]),
    type: Type.String({
      description: 'The type of the observation (e.g. GENERATION, SPAN, EVENT)',
    }),
    isRootObservation: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether this observation is a logical root.\nThis is true for observations without a physical parent and observations marked as app roots by the SDK.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'The name of the observation' }), Type.Null()]),
    ),
    level: Type.Optional(Type.Union([ObservationLevelSchema, Type.Null()])),
    statusMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'The status message of the observation' }),
        Type.Null(),
      ]),
    ),
    version: Type.Optional(
      Type.Union([Type.String({ description: 'The version of the observation' }), Type.Null()]),
    ),
    environment: Type.Optional(
      Type.Union([
        Type.String({ description: 'The environment from which this observation originated' }),
        Type.Null(),
      ]),
    ),
    bookmarked: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the observation is bookmarked' }),
        Type.Null(),
      ]),
    ),
    public: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Whether the observation is public' }), Type.Null()]),
    ),
    userId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The user ID associated with the observation' }),
        Type.Null(),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The session ID associated with the observation' }),
        Type.Null(),
      ]),
    ),
    completionStartTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The completion start time of the observation',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The creation timestamp of the observation',
        }),
        Type.Null(),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The last update timestamp of the observation',
        }),
        Type.Null(),
      ]),
    ),
    input: Type.Optional(
      Type.Union([Type.Any({ description: 'The input data of the observation' }), Type.Null()]),
    ),
    output: Type.Optional(
      Type.Union([Type.Any({ description: 'The output data of the observation' }), Type.Null()]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Additional metadata of the observation' }),
        Type.Null(),
      ]),
    ),
    model: Type.Optional(
      Type.Union([
        Type.String({ description: 'The model name as provided by the user' }),
        Type.Null(),
      ]),
    ),
    internalModelId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The internal model ID matched by Langfuse' }),
        Type.Null(),
      ]),
    ),
    modelParameters: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The parameters of the model used for the observation' }),
        Type.Null(),
      ]),
    ),
    usageDetails: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer(), {
          description:
            'The usage details of the observation. Key is the usage metric name, value is the number of units consumed.',
        }),
        Type.Null(),
      ]),
    ),
    costDetails: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Number(), {
          description:
            'The cost details of the observation. Key is the cost metric name, value is the cost in USD.',
        }),
        Type.Null(),
      ]),
    ),
    totalCost: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The total cost of the observation in USD' }),
        Type.Null(),
      ]),
    ),
    usagePricingTierName: Type.Optional(
      Type.Union([
        Type.String({
          description: "The name of the pricing tier applied to this observation's usage costs",
        }),
        Type.Null(),
      ]),
    ),
    promptId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The prompt ID associated with the observation' }),
        Type.Null(),
      ]),
    ),
    promptName: Type.Optional(
      Type.Union([
        Type.String({ description: 'The prompt name associated with the observation' }),
        Type.Null(),
      ]),
    ),
    promptVersion: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The prompt version associated with the observation' }),
        Type.Null(),
      ]),
    ),
    latency: Type.Optional(
      Type.Union([Type.Number({ description: 'The latency in seconds' }), Type.Null()]),
    ),
    timeToFirstToken: Type.Optional(
      Type.Union([Type.Number({ description: 'The time to first token in seconds' }), Type.Null()]),
    ),
    modelId: Type.Union([
      Type.String({
        description: 'The matched model ID. Null when the `model` field group is not requested.',
      }),
      Type.Null(),
    ]),
    inputPrice: Type.Union([
      Type.String({
        description:
          'The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
      Type.Null(),
    ]),
    outputPrice: Type.Union([
      Type.String({
        description:
          'The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
      Type.Null(),
    ]),
    totalPrice: Type.Union([
      Type.String({
        description:
          'The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      }),
      Type.Null(),
    ]),
    traceName: Type.Optional(
      Type.Union([Type.String({ description: 'The name of the parent trace' }), Type.Null()]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Tags from the parent trace (denormalized onto the observation)',
        }),
        Type.Null(),
      ]),
    ),
    release: Type.Optional(
      Type.Union([
        Type.String({ description: 'The release version of the parent trace' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ObservationV2',
    description:
      'An observation from the v2 API with field-group-based selection.\nCore fields are always present. Other fields are included only when their field group is requested.',
  },
)

export type ObservationV2 = Static<typeof ObservationV2Schema>

export const UsageSchema = Type.Object(
  {
    input: Type.Integer({ description: 'Number of input units (e.g. tokens)' }),
    output: Type.Integer({ description: 'Number of output units (e.g. tokens)' }),
    total: Type.Integer({ description: 'Defaults to input+output if not set' }),
    unit: Type.Union([Type.String({ description: 'Unit of measurement' }), Type.Null()]),
    inputCost: Type.Optional(
      Type.Union([Type.Number({ description: 'USD input cost' }), Type.Null()]),
    ),
    outputCost: Type.Optional(
      Type.Union([Type.Number({ description: 'USD output cost' }), Type.Null()]),
    ),
    totalCost: Type.Optional(
      Type.Union([
        Type.Number({ description: 'USD total cost, defaults to input+output' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Usage',
    description:
      '(Deprecated. Use usageDetails and costDetails instead.) Standard interface for usage and cost',
  },
)

export type Usage = Static<typeof UsageSchema>

export const ScoreConfigDataTypeSchema = Type.Union(
  [
    Type.Literal('NUMERIC'),
    Type.Literal('BOOLEAN'),
    Type.Literal('CATEGORICAL'),
    Type.Literal('TEXT'),
  ],
  { ref: 'ScoreConfigDataType' },
)

export type ScoreConfigDataType = Static<typeof ScoreConfigDataTypeSchema>

export const ConfigCategorySchema = Type.Object(
  { value: Type.Number(), label: Type.String() },
  { ref: 'ConfigCategory' },
)

export type ConfigCategory = Static<typeof ConfigCategorySchema>

export const ScoreConfigSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String({ description: 'Score config name. Maximum 80 characters.' }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    projectId: Type.String(),
    dataType: ScoreConfigDataTypeSchema,
    isArchived: Type.Boolean({
      description: 'Whether the score config is archived. Defaults to false',
    }),
    minValue: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞',
        }),
        Type.Null(),
      ]),
    ),
    maxValue: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞',
        }),
        Type.Null(),
      ]),
    ),
    categories: Type.Optional(
      Type.Union([
        Type.Array(ConfigCategorySchema, {
          description: 'Configures custom categories for categorical scores',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the score config' }), Type.Null()]),
    ),
  },
  { ref: 'ScoreConfig', description: 'Configuration for a score' },
)

export type ScoreConfig = Static<typeof ScoreConfigSchema>

export const ScoreSourceSchema = Type.Union(
  [Type.Literal('ANNOTATION'), Type.Literal('API'), Type.Literal('EVAL')],
  { ref: 'ScoreSource' },
)

export type ScoreSource = Static<typeof ScoreSourceSchema>

export const BaseScoreSchema = Type.Object(
  {
    id: Type.String(),
    traceId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The trace ID associated with the score' }),
        Type.Null(),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The session ID associated with the score' }),
        Type.Null(),
      ]),
    ),
    observationId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The observation ID associated with the score' }),
        Type.Null(),
      ]),
    ),
    datasetRunId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The dataset run ID associated with the score' }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    source: ScoreSourceSchema,
    timestamp: Type.String({ format: 'date-time' }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    authorUserId: Type.Union([
      Type.String({ description: 'The user ID of the author' }),
      Type.Null(),
    ]),
    comment: Type.Union([Type.String({ description: 'Comment on the score' }), Type.Null()]),
    metadata: Type.Optional(
      Type.Union([Type.Any({ description: 'Metadata associated with the score' }), Type.Null()]),
    ),
    configId: Type.Union([
      Type.String({
        description:
          'Reference a score config on a score. When set, config and score name must be equal and value must comply to optionally defined numerical range',
      }),
      Type.Null(),
    ]),
    queueId: Type.Union([
      Type.String({
        description:
          'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
      }),
      Type.Null(),
    ]),
    environment: Type.String({
      description:
        "The environment from which this score originated. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
    }),
  },
  { ref: 'BaseScore' },
)

export type BaseScore = Static<typeof BaseScoreSchema>

export const NumericScoreSchema = BaseScoreSchema

export type NumericScore = Static<typeof NumericScoreSchema>

export const BooleanScoreSchema = BaseScoreSchema

export type BooleanScore = Static<typeof BooleanScoreSchema>

export const CategoricalScoreSchema = BaseScoreSchema

export type CategoricalScore = Static<typeof CategoricalScoreSchema>

export const CorrectionScoreSchema = BaseScoreSchema

export type CorrectionScore = Static<typeof CorrectionScoreSchema>

export const TextScoreSchema = BaseScoreSchema

export type TextScore = Static<typeof TextScoreSchema>

export const ScoreSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('NUMERIC')) }),
      NumericScoreSchema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('CATEGORICAL')) }),
      CategoricalScoreSchema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('BOOLEAN')) }),
      BooleanScoreSchema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('CORRECTION')) }),
      CorrectionScoreSchema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('TEXT')) }),
      TextScoreSchema,
    ]),
  ],
  { ref: 'Score' },
)

export type Score = Static<typeof ScoreSchema>

export const CreateScoreValueSchema = Type.Union([Type.Number(), Type.String()], {
  ref: 'CreateScoreValue',
  description:
    'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores',
})

export type CreateScoreValue = Static<typeof CreateScoreValueSchema>

export const DatasetSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Union([
      Type.String({ description: 'Description of the dataset' }),
      Type.Null(),
    ]),
    metadata: Type.Any({ description: 'Metadata associated with the dataset' }),
    inputSchema: Type.Union([
      Type.Any({ description: 'JSON Schema for validating dataset item inputs' }),
      Type.Null(),
    ]),
    expectedOutputSchema: Type.Union([
      Type.Any({ description: 'JSON Schema for validating dataset item expected outputs' }),
      Type.Null(),
    ]),
    projectId: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'Dataset' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')], {
  ref: 'DatasetStatus',
})

export type DatasetStatus = Static<typeof DatasetStatusSchema>

export const DatasetItemMediaReferenceFieldSchema = Type.Union(
  [Type.Literal('input'), Type.Literal('expectedOutput'), Type.Literal('metadata')],
  { ref: 'DatasetItemMediaReferenceField' },
)

export type DatasetItemMediaReferenceField = Static<typeof DatasetItemMediaReferenceFieldSchema>

export const DatasetItemMediaReferenceMediaSchema = Type.Object(
  {
    mediaId: Type.String({ description: 'The unique langfuse identifier of the media record' }),
    contentType: Type.String({ description: 'The MIME type of the media record' }),
    contentLength: Type.Integer({ description: 'The size of the media record in bytes' }),
    url: Type.String({ description: 'The signed download URL of the media record' }),
    urlExpiry: Type.String({ description: 'The expiry date and time of the download URL' }),
  },
  { ref: 'DatasetItemMediaReferenceMedia' },
)

export type DatasetItemMediaReferenceMedia = Static<typeof DatasetItemMediaReferenceMediaSchema>

export const DatasetItemMediaReferenceSchema = Type.Object(
  {
    field: DatasetItemMediaReferenceFieldSchema,
    referenceString: Type.String({
      description:
        'The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@`',
    }),
    jsonPath: Type.String({
      description:
        "JSONPath of the string holding the reference within the field, e.g. `$['image']`",
    }),
    media: DatasetItemMediaReferenceMediaSchema,
  },
  { ref: 'DatasetItemMediaReference' },
)

export type DatasetItemMediaReference = Static<typeof DatasetItemMediaReferenceSchema>

export const DatasetItemSchema = Type.Object(
  {
    id: Type.String(),
    status: DatasetStatusSchema,
    input: Type.Any({ description: 'Input data for the dataset item' }),
    expectedOutput: Type.Any({ description: 'Expected output for the dataset item' }),
    metadata: Type.Any({ description: 'Metadata associated with the dataset item' }),
    sourceTraceId: Type.Union([
      Type.String({ description: 'The trace ID that sourced this dataset item' }),
      Type.Null(),
    ]),
    sourceObservationId: Type.Union([
      Type.String({ description: 'The observation ID that sourced this dataset item' }),
      Type.Null(),
    ]),
    datasetId: Type.String(),
    datasetName: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    version: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in place, so there it stays at the item's first write.",
        }),
        Type.Null(),
      ]),
    ),
    mediaReferences: Type.Array(DatasetItemMediaReferenceSchema, {
      description:
        'Resolved Langfuse media references found in input, expectedOutput, and metadata.',
    }),
  },
  { ref: 'DatasetItem' },
)

export type DatasetItem = Static<typeof DatasetItemSchema>

export const ModelUsageUnitSchema = Type.Union(
  [
    Type.Literal('CHARACTERS'),
    Type.Literal('TOKENS'),
    Type.Literal('MILLISECONDS'),
    Type.Literal('SECONDS'),
    Type.Literal('IMAGES'),
    Type.Literal('REQUESTS'),
  ],
  { ref: 'ModelUsageUnit', description: 'Unit of usage in Langfuse' },
)

export type ModelUsageUnit = Static<typeof ModelUsageUnitSchema>

export const ModelScopeSchema = Type.Union(
  [Type.Literal('PROJECT'), Type.Literal('ORGANIZATION'), Type.Literal('LANGFUSE')],
  {
    ref: 'ModelScope',
    description:
      'Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions.',
  },
)

export type ModelScope = Static<typeof ModelScopeSchema>

export const ModelPriceSchema = Type.Object({ price: Type.Number() }, { ref: 'ModelPrice' })

export type ModelPrice = Static<typeof ModelPriceSchema>

export const PricingTierOperatorSchema = Type.Union(
  [
    Type.Literal('gt'),
    Type.Literal('gte'),
    Type.Literal('lt'),
    Type.Literal('lte'),
    Type.Literal('eq'),
    Type.Literal('neq'),
  ],
  { ref: 'PricingTierOperator', description: 'Comparison operators for pricing tier conditions' },
)

export type PricingTierOperator = Static<typeof PricingTierOperatorSchema>

export const PricingTierUsageConditionSchema = Type.Object(
  {
    usageDetailPattern: Type.String({
      description: 'Regex pattern matched against usage detail keys.',
    }),
    operator: PricingTierOperatorSchema,
    value: Type.Number({ description: 'Numeric threshold for the summed matching usage values.' }),
    caseSensitive: Type.Boolean({
      description: 'Whether the usage-detail regex is case-sensitive.',
    }),
  },
  {
    ref: 'PricingTierUsageCondition',
    description: 'Condition that sums usage details whose keys match a regex.',
  },
)

export type PricingTierUsageCondition = Static<typeof PricingTierUsageConditionSchema>

export const PricingTierAttributeSourceSchema = Type.Union(
  [Type.Literal('model_parameters'), Type.Literal('metadata')],
  { ref: 'PricingTierAttributeSource' },
)

export type PricingTierAttributeSource = Static<typeof PricingTierAttributeSourceSchema>

export const PricingTierAttributeConditionSchema = Type.Object(
  {
    source: PricingTierAttributeSourceSchema,
    key: Type.String({ description: 'Exact top-level attribute key.' }),
    operator: Type.Literal('in', { description: 'Membership operator.' }),
    values: Type.Array(Type.String(), {
      description: 'Accepted string attribute values. At least one value is required.',
    }),
  },
  {
    ref: 'PricingTierAttributeCondition',
    description:
      'Condition that matches any configured value for a top-level observation attribute.',
  },
)

export type PricingTierAttributeCondition = Static<typeof PricingTierAttributeConditionSchema>

export const PricingTierConditionSchema = Type.Union(
  [PricingTierUsageConditionSchema, PricingTierAttributeConditionSchema],
  {
    ref: 'PricingTierCondition',
    description:
      'Condition for matching a pricing tier against usage details or observation attributes.\n\nUsage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key against one or more string values.',
  },
)

export type PricingTierCondition = Static<typeof PricingTierConditionSchema>

export const PricingTierSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the pricing tier' }),
    name: Type.String({
      description:
        'Name of the pricing tier for display and identification purposes.\n\nExamples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier"',
    }),
    isDefault: Type.Boolean({
      description:
        'Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions.\n\nThe default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds.\nIt typically represents the base pricing for standard usage patterns.',
    }),
    priority: Type.Integer({
      description:
        'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nThe default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc.\n\nExample ordering:\n- Priority 0: Default tier (no conditions, always matches as fallback)\n- Priority 1: High usage tier (e.g., >200K tokens)\n- Priority 2: Medium usage tier (e.g., >100K tokens)\n\nThis ensures more specific conditions are checked before general ones.',
    }),
    conditions: Type.Array(PricingTierConditionSchema, {
      description:
        'Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty conditions array. Conditional tiers should have one or more conditions\nthat define when this tier\'s pricing applies.\n\nMultiple conditions enable complex matching scenarios (e.g., "high input tokens AND low output tokens").',
    }),
    prices: Type.Record(Type.String(), Type.Number(), {
      description:
        'Prices (USD) by usage type for this tier.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are specified in USD per unit (e.g., per token, per request, per second).\n\nExample: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million output tokens.',
    }),
  },
  {
    ref: 'PricingTier',
    description:
      'Pricing tier definition with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes.\nFor example, some providers charge higher rates when context size exceeds certain thresholds or when an accelerated service tier is selected.\n\nHow tier matching works:\n1. Tiers are evaluated in ascending priority order (priority 1 before priority 2, etc.)\n2. The first tier where ALL conditions match is selected\n3. If no conditional tiers match, the default tier is used as a fallback\n4. The default tier has priority 0 and no conditions\n\nWhy priorities matter:\n- Lower priority numbers are evaluated first, allowing you to define specific cases before general ones\n- Example: Priority 1 for "high usage" (>200K tokens), Priority 2 for "medium usage" (>100K tokens), Priority 0 for default\n- Without proper ordering, a less specific condition might match before a more specific one\n\nEvery model must have exactly one default tier to ensure cost calculation always succeeds.',
  },
)

export type PricingTier = Static<typeof PricingTierSchema>

export const ModelSchema = Type.Object(
  {
    id: Type.String(),
    modelName: Type.String({
      description:
        'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
    }),
    matchPattern: Type.String({
      description:
        'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
    }),
    startDate: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Apply only to generations which are newer than this ISO date.',
      }),
      Type.Null(),
    ]),
    unit: Type.Optional(Type.Union([ModelUsageUnitSchema, Type.Null()])),
    inputPrice: Type.Union([
      Type.Number({ description: "Deprecated. See 'prices' instead. Price (USD) per input unit" }),
      Type.Null(),
    ]),
    outputPrice: Type.Union([
      Type.Number({ description: "Deprecated. See 'prices' instead. Price (USD) per output unit" }),
      Type.Null(),
    ]),
    totalPrice: Type.Union([
      Type.Number({
        description:
          "Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set.",
      }),
      Type.Null(),
    ]),
    tokenizerId: Type.Union([
      Type.String({
        description:
          'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
      }),
      Type.Null(),
    ]),
    tokenizerConfig: Type.Any({
      description:
        'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
    }),
    scope: ModelScopeSchema,
    isLangfuseManaged: Type.Boolean({
      description:
        "Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`.",
      deprecated: true,
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the model was created',
    }),
    prices: Type.Record(Type.String(), ModelPriceSchema, {
      description:
        "Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations.\n\nThis field shows prices by usage type from the default pricing tier. Maintained for backward compatibility.\nIf the model uses tiered pricing, this field will be populated from the default tier's prices.",
    }),
    pricingTiers: Type.Array(PricingTierSchema, {
      description:
        'Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns\nor request attributes (e.g., high-volume usage, large context windows, cached tokens, or service tiers).\n\nEach model must have exactly one default tier (isDefault=true, priority=0) that serves as a fallback.\nAdditional conditional tiers can be defined with specific matching criteria.\n\nIf this array is empty, the model uses legacy flat pricing from the inputPrice/outputPrice/totalPrice fields.',
    }),
  },
  {
    ref: 'Model',
    description:
      'Model definition used for calculating USD cost from usage submitted with observations.\n\nModels can have either simple flat pricing or tiered pricing:\n- Flat pricing: Single price per usage type (legacy, but still supported)\n- Tiered pricing: Multiple pricing tiers with conditional matching based on usage patterns or observation attributes\n\nThe pricing tiers approach is recommended for models with usage-based pricing variations.\nWhen using tiered pricing, the flat price fields (inputPrice, outputPrice, prices) are populated\nfrom the default tier for backward compatibility.',
  },
)

export type Model = Static<typeof ModelSchema>

export const PricingTierUsageConditionInputSchema = Type.Object(
  {
    usageDetailPattern: Type.String({
      description: 'Regex pattern matched against usage detail keys.',
    }),
    operator: PricingTierOperatorSchema,
    value: Type.Number({ description: 'Numeric threshold for the summed matching usage values.' }),
    caseSensitive: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the usage-detail regex is case-sensitive. Defaults to false.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PricingTierUsageConditionInput',
    description: 'Input condition that sums usage details whose keys match a regex.',
  },
)

export type PricingTierUsageConditionInput = Static<typeof PricingTierUsageConditionInputSchema>

export const PricingTierConditionInputSchema = Type.Union(
  [PricingTierUsageConditionInputSchema, PricingTierAttributeConditionSchema],
  { ref: 'PricingTierConditionInput', description: 'Condition input for matching a pricing tier.' },
)

export type PricingTierConditionInput = Static<typeof PricingTierConditionInputSchema>

export const PricingTierInputSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Name of the pricing tier for display and identification purposes.\n\nMust be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context"',
    }),
    isDefault: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether this is the default tier. Exactly one tier per model must be marked as default.\n\nRequirements for default tier:\n- Must have isDefault=true\n- Must have priority=0\n- Must have empty conditions array (conditions=[])\n\nThe default tier acts as a fallback when no conditional tiers match. Defaults to false when omitted.',
        }),
        Type.Null(),
      ]),
    ),
    priority: Type.Integer({
      description:
        'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nMust be unique within the model. The default tier must have priority=0.\nConditional tiers should use priority 1, 2, 3, etc. based on their specificity.',
    }),
    conditions: Type.Array(PricingTierConditionInputSchema, {
      description:
        "Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty array (conditions=[]).\nConditional tiers should define one or more conditions that specify when this tier's pricing applies.\n\nConditions can compare summed matching usage details to a numeric threshold, or exactly match a top-level model parameter or metadata value.",
    }),
    prices: Type.Record(Type.String(), Type.Number(), {
      description:
        'Prices (USD) by usage type for this tier. At least one price must be defined.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are in USD per unit (e.g., per token).\n\nExample: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per million output tokens.',
    }),
  },
  {
    ref: 'PricingTierInput',
    description:
      "Input schema for creating a pricing tier. The tier ID will be automatically generated server-side.\n\nWhen creating a model with pricing tiers:\n- Exactly one tier must have isDefault=true (the fallback tier)\n- The default tier must have priority=0 and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nSee PricingTier for detailed information about how tiers work and why they're useful.",
  },
)

export type PricingTierInput = Static<typeof PricingTierInputSchema>

export const MapValueSchema = Type.Union(
  [
    Type.Union([Type.String(), Type.Null()]),
    Type.Union([Type.Integer(), Type.Null()]),
    Type.Union([Type.Number(), Type.Null()]),
    Type.Union([Type.Boolean(), Type.Null()]),
    Type.Union([Type.Array(Type.String()), Type.Null()]),
  ],
  { ref: 'MapValue' },
)

export type MapValue = Static<typeof MapValueSchema>

export const ScoreDataTypeSchema = Type.Union(
  [
    Type.Literal('NUMERIC'),
    Type.Literal('BOOLEAN'),
    Type.Literal('CATEGORICAL'),
    Type.Literal('CORRECTION'),
    Type.Literal('TEXT'),
  ],
  { ref: 'ScoreDataType' },
)

export type ScoreDataType = Static<typeof ScoreDataTypeSchema>

export const OpenAIUsageSchema = Type.Object(
  {
    promptTokens: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    completionTokens: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    totalTokens: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'OpenAIUsage', description: 'Usage interface of OpenAI for improved compatibility.' },
)

export type OpenAIUsage = Static<typeof OpenAIUsageSchema>

export const DeleteDatasetItemResponseSchema = Type.Object(
  { message: Type.String({ description: 'Success message after deletion' }) },
  { ref: 'DeleteDatasetItemResponse' },
)

export type DeleteDatasetItemResponse = Static<typeof DeleteDatasetItemResponseSchema>

export const CreateDatasetItemRequestSchema = Type.Object(
  {
    datasetName: Type.String(),
    input: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    expectedOutput: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    sourceTraceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sourceObservationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(Type.Union([DatasetStatusSchema, Type.Null()])),
  },
  { ref: 'CreateDatasetItemRequest' },
)

export type CreateDatasetItemRequest = Static<typeof CreateDatasetItemRequestSchema>

export const PaginatedDatasetItemsSchema = Type.Object(
  { data: Type.Array(DatasetItemSchema), meta: UtilsMetaResponseSchema },
  { ref: 'PaginatedDatasetItems' },
)

export type PaginatedDatasetItems = Static<typeof PaginatedDatasetItemsSchema>

export const PaginatedDatasetsSchema = Type.Object(
  { data: Type.Array(DatasetSchema), meta: UtilsMetaResponseSchema },
  { ref: 'PaginatedDatasets' },
)

export type PaginatedDatasets = Static<typeof PaginatedDatasetsSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    inputSchema: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema.',
        }),
        Type.Null(),
      ]),
    ),
    expectedOutputSchema: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const EvaluatorTypeSchema = Type.Union(
  [Type.Literal('llm_as_judge'), Type.Literal('code'), Type.Literal('decision_model')],
  {
    ref: 'EvaluatorType',
    description:
      'The evaluator type.\n\nThe public API supports LLM-as-a-judge, code, and decision-model evaluators.',
  },
)

export type EvaluatorType = Static<typeof EvaluatorTypeSchema>

export const CodeEvaluatorSourceCodeLanguageSchema = Type.Union(
  [Type.Literal('PYTHON'), Type.Literal('TYPESCRIPT')],
  { ref: 'CodeEvaluatorSourceCodeLanguage', description: 'Code evaluator runtime language.' },
)

export type CodeEvaluatorSourceCodeLanguage = Static<typeof CodeEvaluatorSourceCodeLanguageSchema>

export const PromptVariableMappingSourceSchema = Type.Union(
  [
    Type.Literal('input'),
    Type.Literal('output'),
    Type.Literal('metadata'),
    Type.Literal('tool_calls'),
    Type.Literal('expected_output'),
    Type.Literal('experiment_item_metadata'),
  ],
  {
    ref: 'PromptVariableMappingSource',
    description:
      "Source field used to populate a prompt variable.\n\nUse these values when mapping evaluator prompt variables to live data.\n\nSource semantics:\n- `input`: the observation input payload\n- `output`: the observation output payload\n- `metadata`: the observation metadata object. Combine with `jsonPath` when you need one nested field instead of the whole object.\n- `tool_calls`: the tool calls recorded on the observation, as an array of `{id, name, arguments, type, index}` objects in the order the model emitted them. Combine with `jsonPath` (for example `$[*].name`) to select parts of each call.\n- `expected_output`: the experiment item's expected output when the observation belongs to an experiment.\n- `experiment_item_metadata`: the experiment item's metadata when the observation belongs to an experiment.",
  },
)

export type PromptVariableMappingSource = Static<typeof PromptVariableMappingSourceSchema>

export const EvaluatorOutputScoreTypeSchema = Type.Union(
  [Type.Literal('NUMERIC'), Type.Literal('BOOLEAN'), Type.Literal('CATEGORICAL')],
  {
    ref: 'EvaluatorOutputScoreType',
    description:
      'Structured score type returned by an evaluator.\n\nThis controls the type of score value Langfuse stores for evaluation results:\n- `NUMERIC`: a numeric score such as `0.82`\n- `BOOLEAN`: a boolean score such as `true`\n- `CATEGORICAL`: one or more category labels from a fixed list',
  },
)

export type EvaluatorOutputScoreType = Static<typeof EvaluatorOutputScoreTypeSchema>

export const EvaluatorOutputDefinitionBaseSchema = Type.Object(
  {
    scoreReasoningInstructions: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional instructions for deriving the reasoning returned with the score.',
        }),
        Type.Null(),
      ]),
    ),
    scoreValueInstructions: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional instructions for deriving the score value.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EvaluatorOutputDefinitionBase' },
)

export type EvaluatorOutputDefinitionBase = Static<typeof EvaluatorOutputDefinitionBaseSchema>

export const PublicEvaluatorNumericScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorNumericScore = Static<typeof PublicEvaluatorNumericScoreSchema>

export const PublicEvaluatorBooleanScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorBooleanScore = Static<typeof PublicEvaluatorBooleanScoreSchema>

export const PublicEvaluatorCategoricalScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorCategoricalScore = Static<typeof PublicEvaluatorCategoricalScoreSchema>

export const EvaluatorOutputDefinitionSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('NUMERIC')) }),
      PublicEvaluatorNumericScoreSchema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('BOOLEAN')) }),
      PublicEvaluatorBooleanScoreSchema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('CATEGORICAL')) }),
      PublicEvaluatorCategoricalScoreSchema,
    ]),
  ],
  {
    ref: 'EvaluatorOutputDefinition',
    description:
      'Flat structured output definition used when creating or updating an evaluator.\n\n- `dataType` is required.\n- `scoreReasoningInstructions` and `scoreValueInstructions` are optional instructions.\n- `minValue` and `maxValue` apply only to `NUMERIC` outputs. If both are set, `minValue` must not exceed `maxValue`.\n- `categories` and `shouldAllowMultipleMatches` apply only to `CATEGORICAL` outputs.\n- Do not send `version`; that is an internal storage detail.',
  },
)

export type EvaluatorOutputDefinition = Static<typeof EvaluatorOutputDefinitionSchema>

export const PublicEvaluatorOutputDefinitionSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('NUMERIC')) }),
      PublicEvaluatorNumericScoreSchema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('BOOLEAN')) }),
      PublicEvaluatorBooleanScoreSchema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('CATEGORICAL')) }),
      PublicEvaluatorCategoricalScoreSchema,
    ]),
  ],
  {
    ref: 'PublicEvaluatorOutputDefinition',
    description:
      'Flat evaluator output definition returned by the public API.\n\nThis response always includes `dataType` and never includes an internal output-definition `version`.\nOptional empty descriptions from legacy definitions are omitted.',
  },
)

export type PublicEvaluatorOutputDefinition = Static<typeof PublicEvaluatorOutputDefinitionSchema>

export const EvaluationRuleStringFilterOperatorSchema = Type.Union(
  [
    Type.Literal('='),
    Type.Literal('contains'),
    Type.Literal('does not contain'),
    Type.Literal('starts with'),
    Type.Literal('ends with'),
  ],
  { ref: 'EvaluationRuleStringFilterOperator' },
)

export type EvaluationRuleStringFilterOperator = Static<
  typeof EvaluationRuleStringFilterOperatorSchema
>

export const EvaluationRuleStringObjectFilterOperatorSchema = Type.Union(
  [
    Type.Literal('='),
    Type.Literal('contains'),
    Type.Literal('does not contain'),
    Type.Literal('starts with'),
    Type.Literal('ends with'),
    Type.Literal('is set'),
    Type.Literal('is not set'),
  ],
  { ref: 'EvaluationRuleStringObjectFilterOperator' },
)

export type EvaluationRuleStringObjectFilterOperator = Static<
  typeof EvaluationRuleStringObjectFilterOperatorSchema
>

export const EvaluationRuleNumberFilterOperatorSchema = Type.Union(
  [Type.Literal('='), Type.Literal('>'), Type.Literal('<'), Type.Literal('>='), Type.Literal('<=')],
  { ref: 'EvaluationRuleNumberFilterOperator' },
)

export type EvaluationRuleNumberFilterOperator = Static<
  typeof EvaluationRuleNumberFilterOperatorSchema
>

export const EvaluationRuleOptionsFilterOperatorSchema = Type.Union(
  [Type.Literal('any of'), Type.Literal('none of')],
  { ref: 'EvaluationRuleOptionsFilterOperator' },
)

export type EvaluationRuleOptionsFilterOperator = Static<
  typeof EvaluationRuleOptionsFilterOperatorSchema
>

export const EvaluationRuleArrayOptionsFilterOperatorSchema = Type.Union(
  [Type.Literal('any of'), Type.Literal('none of'), Type.Literal('all of')],
  { ref: 'EvaluationRuleArrayOptionsFilterOperator' },
)

export type EvaluationRuleArrayOptionsFilterOperator = Static<
  typeof EvaluationRuleArrayOptionsFilterOperatorSchema
>

export const EvaluationRuleBooleanFilterOperatorSchema = Type.Union(
  [Type.Literal('='), Type.Literal('<>')],
  { ref: 'EvaluationRuleBooleanFilterOperator' },
)

export type EvaluationRuleBooleanFilterOperator = Static<
  typeof EvaluationRuleBooleanFilterOperatorSchema
>

export const EvaluationRuleNullFilterOperatorSchema = Type.Union(
  [Type.Literal('is null'), Type.Literal('is not null')],
  { ref: 'EvaluationRuleNullFilterOperator' },
)

export type EvaluationRuleNullFilterOperator = Static<typeof EvaluationRuleNullFilterOperatorSchema>

export const DateTimeEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleNumberFilterOperatorSchema,
    value: Type.String({ format: 'date-time', description: 'Datetime value to compare against.' }),
  },
  { ref: 'DateTimeEvaluationRuleFilter' },
)

export type DateTimeEvaluationRuleFilter = Static<typeof DateTimeEvaluationRuleFilterSchema>

export const StringEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleStringFilterOperatorSchema,
    value: Type.String(),
  },
  { ref: 'StringEvaluationRuleFilter' },
)

export type StringEvaluationRuleFilter = Static<typeof StringEvaluationRuleFilterSchema>

export const NumberEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleNumberFilterOperatorSchema,
    value: Type.Number(),
  },
  { ref: 'NumberEvaluationRuleFilter' },
)

export type NumberEvaluationRuleFilter = Static<typeof NumberEvaluationRuleFilterSchema>

export const StringOptionsEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleOptionsFilterOperatorSchema,
    value: Type.Array(Type.String(), { description: 'One or more allowed string values.' }),
  },
  { ref: 'StringOptionsEvaluationRuleFilter' },
)

export type StringOptionsEvaluationRuleFilter = Static<
  typeof StringOptionsEvaluationRuleFilterSchema
>

export const ArrayOptionsEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleArrayOptionsFilterOperatorSchema,
    value: Type.Array(Type.String(), { description: 'One or more array elements to match.' }),
  },
  { ref: 'ArrayOptionsEvaluationRuleFilter' },
)

export type ArrayOptionsEvaluationRuleFilter = Static<typeof ArrayOptionsEvaluationRuleFilterSchema>

export const StringObjectEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({
      description: 'Object-valued column to filter on. Currently only `metadata` is supported.',
    }),
    key: Type.String({
      description: 'Top-level key inside the object-valued column to filter on.',
    }),
    operator: EvaluationRuleStringObjectFilterOperatorSchema,
    value: Type.String({
      description: 'Value to compare against. Ignored for `is set` / `is not set`; send `""`.',
    }),
  },
  { ref: 'StringObjectEvaluationRuleFilter' },
)

export type StringObjectEvaluationRuleFilter = Static<typeof StringObjectEvaluationRuleFilterSchema>

export const NumberObjectEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Object-valued column to filter on.' }),
    key: Type.String({ description: 'Key inside the object-valued column to filter on.' }),
    operator: EvaluationRuleNumberFilterOperatorSchema,
    value: Type.Number(),
  },
  { ref: 'NumberObjectEvaluationRuleFilter' },
)

export type NumberObjectEvaluationRuleFilter = Static<typeof NumberObjectEvaluationRuleFilterSchema>

export const CategoryOptionsEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Object-valued column to filter on.' }),
    key: Type.String({ description: 'Key inside the object-valued column to filter on.' }),
    operator: EvaluationRuleOptionsFilterOperatorSchema,
    value: Type.Array(Type.String()),
  },
  { ref: 'CategoryOptionsEvaluationRuleFilter' },
)

export type CategoryOptionsEvaluationRuleFilter = Static<
  typeof CategoryOptionsEvaluationRuleFilterSchema
>

export const BooleanEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Column to filter on.' }),
    operator: EvaluationRuleBooleanFilterOperatorSchema,
    value: Type.Boolean(),
  },
  { ref: 'BooleanEvaluationRuleFilter' },
)

export type BooleanEvaluationRuleFilter = Static<typeof BooleanEvaluationRuleFilterSchema>

export const NullEvaluationRuleFilterSchema = Type.Object(
  {
    column: Type.String({ description: 'Column to filter on, for example `parentObservationId`.' }),
    operator: EvaluationRuleNullFilterOperatorSchema,
    value: Type.Literal('', {
      description: 'Empty-string placeholder. Can be omitted on servers newer than v4.78.0.',
    }),
  },
  { ref: 'NullEvaluationRuleFilter' },
)

export type NullEvaluationRuleFilter = Static<typeof NullEvaluationRuleFilterSchema>

export const PromptVariableMappingInputSchema = Type.Object(
  {
    variable: Type.String({
      description:
        'Prompt variable name without braces.\n\nExample: for the prompt `Judge {{input}} against {{output}}`, use `input` and `output`.',
    }),
    source: PromptVariableMappingSourceSchema,
    jsonPath: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optional JSONPath selector applied to the selected source before it is passed to the evaluator prompt.\n\nRequirements:\n- Must start with `$`\n- Must be a syntactically valid JSONPath expression\n- Most useful with `source=metadata`',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PromptVariableMappingInput',
    description:
      'Connects one prompt variable to data from an observation or experiment.\n\nManual mappings are used for `llm_as_judge` evaluators. `code` evaluators use a fixed runtime mapping managed by Langfuse.\n\nHow to build a valid mapping list:\n1. Create the evaluator or fetch it with `GET /evaluators/{id}`.\n2. Read the evaluator `variables` array.\n3. Add exactly one mapping object for each variable in that array.\n4. Use the variable name exactly as returned, without braces such as `{{` or `}}`.\n5. Choose the source field that should populate the variable.\n\n`jsonPath` is optional. Use it only when the selected source is a JSON object and you want to extract one nested field before inserting it into the evaluator prompt.\n\nInvalid, missing, or duplicate mappings return a validation error. Malformed JSONPath expressions are also rejected.',
  },
)

export type PromptVariableMappingInput = Static<typeof PromptVariableMappingInputSchema>

export const PromptVariableMappingReadSchema = Type.Object(
  {
    variable: Type.String({ description: 'Prompt variable name without braces.' }),
    source: Type.Union([
      Type.String({
        description:
          'Stored source field populating the variable, or `null` when the mapping is incomplete.',
      }),
      Type.Null(),
    ]),
    jsonPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional JSONPath selector applied to the selected source.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PromptVariableMappingRead',
    description:
      'Connects one prompt variable to source data.\n\n`source` is `null` when the mapping is incomplete.',
  },
)

export type PromptVariableMappingRead = Static<typeof PromptVariableMappingReadSchema>

export const LegacyEvaluationObjectSchema = Type.Union(
  [
    Type.Literal('trace'),
    Type.Literal('span'),
    Type.Literal('generation'),
    Type.Literal('event'),
    Type.Literal('agent'),
    Type.Literal('tool'),
    Type.Literal('chain'),
    Type.Literal('retriever'),
    Type.Literal('evaluator'),
    Type.Literal('embedding'),
    Type.Literal('guardrail'),
    Type.Literal('dataset_item'),
  ],
  {
    ref: 'LegacyEvaluationObject',
    description:
      '**Deprecated:** Legacy Langfuse object kind used by trace and dataset evaluation rules.',
  },
)

export type LegacyEvaluationObject = Static<typeof LegacyEvaluationObjectSchema>

export const LegacyPromptVariableMappingSchema = Type.Object(
  {
    mappingType: Type.Literal('legacy', {
      description: 'Explicitly marks this as a legacy mapping.',
    }),
    variable: Type.String({ description: 'Prompt variable name without braces.' }),
    langfuseObject: LegacyEvaluationObjectSchema,
    objectName: Type.Union([
      Type.String({
        description:
          'Observation name to match, or `null` when `langfuseObject` is `trace` or `dataset_item`.',
      }),
      Type.Null(),
    ]),
    source: Type.String({ description: 'Field selected from the legacy object.' }),
    jsonPath: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional JSONPath selector applied to the selected field.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'LegacyPromptVariableMapping',
    description:
      '**Deprecated:** Connects one prompt variable to data from a legacy trace or dataset evaluation rule.\n\n`langfuseObject` selects the object kind. `objectName` separately selects a named observation and is `null` for trace and dataset-item mappings.',
  },
)

export type LegacyPromptVariableMapping = Static<typeof LegacyPromptVariableMappingSchema>

export const PromptVariableMappingSchema = Type.Union(
  [PromptVariableMappingReadSchema, LegacyPromptVariableMappingSchema],
  { ref: 'PromptVariableMapping', description: 'Connects one prompt variable to source data.' },
)

export type PromptVariableMapping = Static<typeof PromptVariableMappingSchema>

export const EvaluationRuleFilterSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('datetime')) }),
      DateTimeEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('string')) }),
      StringEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('number')) }),
      NumberEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('stringOptions')) }),
      StringOptionsEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('categoryOptions')) }),
      CategoryOptionsEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('arrayOptions')) }),
      ArrayOptionsEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('stringObject')) }),
      StringObjectEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('numberObject')) }),
      NumberObjectEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('boolean')) }),
      BooleanEvaluationRuleFilterSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('null')) }),
      NullEvaluationRuleFilterSchema,
    ]),
  ],
  {
    ref: 'EvaluationRuleFilter',
    description:
      'One filter condition used to decide whether a live-ingested observation should be evaluated.\n\nAll filters must be satisfied for the rule to run. Experiment scope is expressed with filters rather than a separate target field:\n- `isExperimentItemRootSpan = true` limits execution to experiment item roots.\n- `datasetId` limits execution to experiments for the selected datasets. Use dataset IDs from `GET /api/public/v2/datasets`.\n\nPick the filter `type` first, as it determines the required fields and value shape. Use `key` only for object filters such as `metadata`.\n\nOperator quick reference by filter `type`:\n- `string`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`\n- `number`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `datetime`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `stringOptions`: `any of`, `none of`\n- `arrayOptions`: `any of`, `none of`, `all of`\n- `stringObject`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set` (use `is set` / `is not set` for key presence; an empty value for `contains`, `starts with`, or `ends with` is treated as `is set`)\n- `boolean`: `"="`, `"<>"`\n- `null`: `is null`, `is not null`\n\nSupported columns. Each column accepts exactly one filter `type`; sending a column with a different `type` is rejected with `400`.\n- `type`: `stringOptions`, values `SPAN`, `EVENT`, `GENERATION`, `AGENT`, `TOOL`, `CHAIN`, `RETRIEVER`, `EVALUATOR`, `EMBEDDING`, `GUARDRAIL`\n- `name`: `stringOptions`\n- `environment`: `stringOptions`\n- `level`: `stringOptions`, values `DEBUG`, `DEFAULT`, `WARNING`, `ERROR`\n- `version`: `string`\n- `traceName`: `stringOptions`\n- `userId`: `string`\n- `sessionId`: `string`\n- `tags`: `arrayOptions`\n- `metadata`: `stringObject`, requires `key`\n- `isRootObservation`: `boolean`; true when the observation has no parent or is explicitly marked as an application root\n- `parentObservationId`: `null`\n- `experimentId`: `stringOptions`\n- `isExperimentItemRootSpan`: `boolean`\n- `calledToolNames`: `arrayOptions`\n- `toolCalls`: `number`, the number of tool calls on the observation\n- `datasetId`: `stringOptions`. Use dataset `id` values from `GET /api/public/v2/datasets`, not dataset names.',
  },
)

export type EvaluationRuleFilter = Static<typeof EvaluationRuleFilterSchema>

export const EvaluationRuleReadFilterBaseSchema = Type.Object(
  {
    type: Type.String({
      description:
        'Stored filter type. This is not broken down into separate public response types.',
    }),
    column: Type.String(),
    operator: Type.String(),
    value: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Stored filter value. Its shape depends on the filter type.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EvaluationRuleReadFilterBase',
    description: 'Stored filter returned verbatim by evaluation-rule read endpoints.',
  },
)

export type EvaluationRuleReadFilterBase = Static<typeof EvaluationRuleReadFilterBaseSchema>

export const EvaluationRuleReadFilterWithKeySchema = EvaluationRuleReadFilterBaseSchema

export type EvaluationRuleReadFilterWithKey = Static<typeof EvaluationRuleReadFilterWithKeySchema>

export const EvaluationRuleReadFilterSchema = Type.Union(
  [EvaluationRuleReadFilterWithKeySchema, EvaluationRuleReadFilterBaseSchema],
  {
    ref: 'EvaluationRuleReadFilter',
    description:
      'Filter returned verbatim by evaluation-rule read endpoints.\n\nFilters with a stored `key` use the keyed shape. All other filters use the base shape. Response filters are intentionally not broken down by their internal `type` value.',
  },
)

export type EvaluationRuleReadFilter = Static<typeof EvaluationRuleReadFilterSchema>

export const PublicApiErrorCodeSchema = Type.Union(
  [
    Type.Literal('authentication_failed'),
    Type.Literal('access_denied'),
    Type.Literal('invalid_request'),
    Type.Literal('invalid_query'),
    Type.Literal('invalid_body'),
    Type.Literal('resource_not_found'),
    Type.Literal('conflict'),
    Type.Literal('rate_limited'),
    Type.Literal('method_not_allowed'),
    Type.Literal('internal_error'),
  ],
  {
    ref: 'PublicApiErrorCode',
    description:
      'Stable machine-readable error code returned by the evaluators and evaluation-rules API.',
  },
)

export type PublicApiErrorCode = Static<typeof PublicApiErrorCodeSchema>

export const PublicApiValidationIssueSchema = Type.Object(
  {
    code: Type.String({ description: 'Validator issue code.' }),
    message: Type.String({ description: 'Human-readable explanation.' }),
    path: Type.Array(Type.Any(), { description: 'Path to the invalid request field.' }),
  },
  { ref: 'PublicApiValidationIssue', description: 'One request validation issue.' },
)

export type PublicApiValidationIssue = Static<typeof PublicApiValidationIssueSchema>

export const PublicApiErrorDetailsSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Union([
        Type.Array(PublicApiValidationIssueSchema, {
          description: 'Validation issues for an invalid request body or query.',
        }),
        Type.Null(),
      ]),
    ),
    retryAfterSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of seconds to wait before retrying a rate-limited request.',
        }),
        Type.Null(),
      ]),
    ),
    limit: Type.Optional(
      Type.Union([Type.Integer({ description: 'Rate-limit request allowance.' }), Type.Null()]),
    ),
    remaining: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Remaining requests in the current rate-limit window.' }),
        Type.Null(),
      ]),
    ),
    resetAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Time when the current rate-limit window resets.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PublicApiErrorDetails',
    description: 'Optional structured context for validation and rate-limit errors.',
  },
)

export type PublicApiErrorDetails = Static<typeof PublicApiErrorDetailsSchema>

export const PublicApiErrorSchema = Type.Object(
  {
    message: Type.String({ description: 'Human-readable description of the failure.' }),
    code: PublicApiErrorCodeSchema,
    details: Type.Optional(Type.Union([PublicApiErrorDetailsSchema, Type.Null()])),
  },
  {
    ref: 'PublicApiError',
    description:
      'Standard error response for the stable evaluators and evaluation-rules API.\n\nUse the HTTP status for the broad failure class and `code` for programmatic handling. `details` is included when field-level validation or retry information is available.',
  },
)

export type PublicApiError = Static<typeof PublicApiErrorSchema>

export const EvaluationRuleEvaluatorAssignmentInputSchema = Type.Object(
  {
    evaluatorId: Type.String({
      description:
        "Stable evaluator identifier. The rule automatically uses that evaluator's latest version.",
    }),
    variableMapping: Type.Optional(
      Type.Union([
        Type.Array(PromptVariableMappingInputSchema, {
          description:
            "Rule-specific prompt-variable mapping.\n\nSet to `null` or omit to inherit the evaluator's latest default mapping. Code evaluators use the fixed runtime mapping and should use `null`.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EvaluationRuleEvaluatorAssignmentInput' },
)

export type EvaluationRuleEvaluatorAssignmentInput = Static<
  typeof EvaluationRuleEvaluatorAssignmentInputSchema
>

export const EvaluatorAssignmentSchema = Type.Object(
  {
    evaluatorId: Type.String({
      description: 'Stable identifier of the evaluator associated with this rule.',
    }),
    variableMapping: Type.Union([
      Type.Array(PromptVariableMappingSchema, {
        description:
          "Stored rule-specific override, or `null` when the evaluator's latest default mapping is inherited. Legacy mappings are returned as an explicit `legacy` variant.",
      }),
      Type.Null(),
    ]),
  },
  { ref: 'EvaluatorAssignment' },
)

export type EvaluatorAssignment = Static<typeof EvaluatorAssignmentSchema>

export const CreatorSchema = Type.Object(
  {
    id: Type.String({ description: 'User identifier.' }),
    name: Type.Union([
      Type.String({ description: 'User name, or `null` when unavailable.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'Creator',
    description: 'User who created the resource, or `null` when no user can be resolved.',
  },
)

export type Creator = Static<typeof CreatorSchema>

export const EvaluationRuleSchema = Type.Object(
  {
    id: Type.String({ description: 'Stable evaluation-rule identifier.' }),
    name: Type.String({
      description:
        'Human-readable rule name. This is independent from evaluator names and does not need to be unique.',
    }),
    createdBy: Type.Union([CreatorSchema, Type.Null()]),
    enabled: Type.Boolean({ description: 'Whether live execution is enabled for this rule.' }),
    sampling: Type.Number({
      description:
        'Fraction of matching observations that should be evaluated.\n\nMust be between `0` and `1`.\n- `1` evaluates every matching observation.\n- `0.25` evaluates approximately 25% of matching observations.',
    }),
    filter: Type.Array(EvaluationRuleReadFilterSchema, {
      description:
        'List of stored filter conditions returned verbatim. Filters with a `key` use the keyed response shape; all others use the base shape. These response shapes are not broken down by internal filter type. An empty list matches every incoming object.',
    }),
    evaluatorAssignments: Type.Array(EvaluatorAssignmentSchema, {
      description: 'Evaluators attached to this rule in deterministic assignment order.',
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the evaluation rule was created.',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the evaluation rule was last updated.',
    }),
  },
  {
    ref: 'EvaluationRule',
    description:
      'Live evaluation rule for incoming observations.\n\nA rule determines which evaluators should be used, which observations should trigger scoring, how often scoring should run, and which observation fields should populate prompt variables.',
  },
)

export type EvaluationRule = Static<typeof EvaluationRuleSchema>

export const CreateEvaluationRuleRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Human-readable rule name. Names are not identifiers and do not need to be unique.',
    }),
    enabled: Type.Boolean({
      description:
        'Whether live execution should start immediately. Enabled rules require at least one evaluator assignment.',
    }),
    sampling: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Fraction of matching observations to evaluate. Omit this field to use the default of `1`, which evaluates every match. `null` is not accepted.',
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([
        Type.Array(EvaluationRuleFilterSchema, {
          description:
            'Conditions used to select observations. Defaults to an empty list, which matches every incoming observation.',
        }),
        Type.Null(),
      ]),
    ),
    evaluatorAssignments: Type.Array(EvaluationRuleEvaluatorAssignmentInputSchema, {
      description:
        'Evaluators to attach to this rule. Disabled rules may use an empty list as a draft.',
    }),
  },
  { ref: 'CreateEvaluationRuleRequest' },
)

export type CreateEvaluationRuleRequest = Static<typeof CreateEvaluationRuleRequestSchema>

export const UpdateEvaluationRuleRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'New human-readable rule name.' }), Type.Null()]),
    ),
    enabled: Type.Optional(
      Type.Union([Type.Boolean({ description: 'New desired live-execution state.' }), Type.Null()]),
    ),
    sampling: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'New fraction of matching observations to evaluate. Omit to keep the current value.',
        }),
        Type.Null(),
      ]),
    ),
    filter: Type.Optional(
      Type.Union([
        Type.Array(EvaluationRuleFilterSchema, {
          description:
            'Complete replacement filter list. An empty list matches every incoming observation.',
        }),
        Type.Null(),
      ]),
    ),
    evaluatorAssignments: Type.Optional(
      Type.Union([
        Type.Array(EvaluationRuleEvaluatorAssignmentInputSchema, {
          description: 'Complete replacement assignment list. An empty list disables the rule.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdateEvaluationRuleRequest', description: 'At least one field must be provided.' },
)

export type UpdateEvaluationRuleRequest = Static<typeof UpdateEvaluationRuleRequestSchema>

export const UtilsCursorMetaResponseSchema = Type.Object(
  {
    cursor: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Opaque cursor for the next page. Omitted when there is no next page.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'utilsCursorMetaResponse', description: 'Metadata for cursor-based pagination.' },
)

export type UtilsCursorMetaResponse = Static<typeof UtilsCursorMetaResponseSchema>

export const CursorMetaSchema = UtilsCursorMetaResponseSchema

export type CursorMeta = Static<typeof CursorMetaSchema>

export const EvaluationRulesPageSchema = Type.Object(
  {
    data: Type.Array(EvaluationRuleSchema, { description: 'Evaluation rules for this page.' }),
    meta: CursorMetaSchema,
  },
  { ref: 'EvaluationRulesPage' },
)

export type EvaluationRulesPage = Static<typeof EvaluationRulesPageSchema>

export const DeletedEvaluationRuleSchema = Type.Object(
  { id: Type.String({ description: 'Identifier of the deleted evaluation rule.' }) },
  {
    ref: 'DeletedEvaluationRule',
    description: 'Confirmation returned after successful evaluation-rule deletion.',
  },
)

export type DeletedEvaluationRule = Static<typeof DeletedEvaluationRuleSchema>

export const EvaluatorModelConfigSchema = Type.Object(
  {
    provider: Type.String({
      description:
        'Provider identifier, for example `openai` or `anthropic`.\n\nTo discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values.',
    }),
    model: Type.String({
      description: 'Model identifier exposed by the provider, for example `gpt-4.1-mini`.',
    }),
  },
  {
    ref: 'EvaluatorModelConfig',
    description:
      "Explicit model configuration for an evaluator.\n\nIf the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model.\nIf provided, the model must be available to the project when the evaluator or evaluation rule is enabled.",
  },
)

export type EvaluatorModelConfig = Static<typeof EvaluatorModelConfigSchema>

export const EvaluatorChatMessageRoleSchema = Type.Union(
  [Type.Literal('system'), Type.Literal('user'), Type.Literal('assistant')],
  { ref: 'EvaluatorChatMessageRole', description: 'Role of an evaluator prompt message.' },
)

export type EvaluatorChatMessageRole = Static<typeof EvaluatorChatMessageRoleSchema>

export const EvaluatorChatMessageSchema = Type.Object(
  {
    role: EvaluatorChatMessageRoleSchema,
    content: Type.String({
      description: 'Message content. Evaluator variables use `{{variable}}` syntax.',
    }),
  },
  { ref: 'EvaluatorChatMessage', description: 'One chat message in an evaluator prompt.' },
)

export type EvaluatorChatMessage = Static<typeof EvaluatorChatMessageSchema>

export const EvaluatorChatPromptSchema = Type.Array(EvaluatorChatMessageSchema, {
  ref: 'EvaluatorChatPrompt',
  description:
    'An ordered list of chat messages. A system message is only allowed as the first message.',
})

export type EvaluatorChatPrompt = Static<typeof EvaluatorChatPromptSchema>

export const EvaluatorChatPromptInputSchema = Type.Union(
  [Type.String(), EvaluatorChatPromptSchema],
  {
    ref: 'EvaluatorChatPromptInput',
    description: 'A user prompt string shortcut, or an ordered list of chat messages.',
  },
)

export type EvaluatorChatPromptInput = Static<typeof EvaluatorChatPromptInputSchema>

export const EvaluatorVersionBaseSchema = Type.Object(
  {
    id: Type.String({ description: 'Stable identifier of this evaluator version.' }),
    version: Type.Integer({ description: 'Monotonically increasing evaluator version number.' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when this evaluator version was created.',
    }),
    createdBy: Type.Union([CreatorSchema, Type.Null()]),
  },
  { ref: 'EvaluatorVersionBase' },
)

export type EvaluatorVersionBase = Static<typeof EvaluatorVersionBaseSchema>

export const LlmAsJudgeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type LlmAsJudgeEvaluatorVersion = Static<typeof LlmAsJudgeEvaluatorVersionSchema>

export const CodeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type CodeEvaluatorVersion = Static<typeof CodeEvaluatorVersionSchema>

export const DecisionModelEntrySchema = Type.Union(
  [Type.String(), Type.Any(), Type.Array(Type.Any()), Type.Number(), Type.Boolean()],
  {
    ref: 'DecisionModelEntry',
    description:
      'Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions.',
  },
)

export type DecisionModelEntry = Static<typeof DecisionModelEntrySchema>

export const DecisionModelChoiceCriterionSchema = Type.Object(
  {
    value: Type.String({
      description:
        'Answer value stored as the categorical score value. Must be unique within the question.',
    }),
    description: Type.Optional(Type.Union([DecisionModelEntrySchema, Type.Null()])),
  },
  {
    ref: 'DecisionModelChoiceCriterion',
    description: 'One allowed answer of a `choice` question.',
  },
)

export type DecisionModelChoiceCriterion = Static<typeof DecisionModelChoiceCriterionSchema>

export const DecisionModelScoreCriterionSchema = Type.Object(
  { description: DecisionModelEntrySchema },
  {
    ref: 'DecisionModelScoreCriterion',
    description: 'One level of a `score` question, ordered from lowest to highest.',
  },
)

export type DecisionModelScoreCriterion = Static<typeof DecisionModelScoreCriterionSchema>

export const DecisionModelBooleanCriterionSchema = Type.Object(
  { description: DecisionModelEntrySchema },
  { ref: 'DecisionModelBooleanCriterion', description: 'One answer of a `boolean` question.' },
)

export type DecisionModelBooleanCriterion = Static<typeof DecisionModelBooleanCriterionSchema>

export const DecisionModelBooleanCriteriaSchema = Type.Object(
  {
    true: Type.Optional(Type.Union([DecisionModelBooleanCriterionSchema, Type.Null()])),
    false: Type.Optional(Type.Union([DecisionModelBooleanCriterionSchema, Type.Null()])),
  },
  {
    ref: 'DecisionModelBooleanCriteria',
    description:
      'Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies.',
  },
)

export type DecisionModelBooleanCriteria = Static<typeof DecisionModelBooleanCriteriaSchema>

export const DecisionModelChoiceQuestionSchema = Type.Object(
  {
    id: Type.String({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: Type.String({
      description: 'Name of the score this question produces. Must be unique within the evaluator.',
    }),
    instructions: DecisionModelEntrySchema,
    criteria: Type.Array(DecisionModelChoiceCriterionSchema, {
      description: 'The allowed answers. Between 2 and 255, with unique values.',
    }),
  },
  {
    ref: 'DecisionModelChoiceQuestion',
    description: 'Pick one of a fixed list of options. Produces a categorical score.',
  },
)

export type DecisionModelChoiceQuestion = Static<typeof DecisionModelChoiceQuestionSchema>

export const DecisionModelScoreQuestionSchema = Type.Object(
  {
    id: Type.String({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: Type.String({
      description: 'Name of the score this question produces. Must be unique within the evaluator.',
    }),
    instructions: DecisionModelEntrySchema,
    criteria: Type.Array(DecisionModelScoreCriterionSchema, {
      description: 'The levels of the scale. Between 2 and 10, ordered from lowest to highest.',
    }),
  },
  {
    ref: 'DecisionModelScoreQuestion',
    description: 'Rate on an ordered scale. Produces a numeric score.',
  },
)

export type DecisionModelScoreQuestion = Static<typeof DecisionModelScoreQuestionSchema>

export const DecisionModelBooleanQuestionSchema = Type.Object(
  {
    id: Type.String({ description: 'Question identifier. Must be unique within the evaluator.' }),
    scoreName: Type.String({
      description: 'Name of the score this question produces. Must be unique within the evaluator.',
    }),
    instructions: DecisionModelEntrySchema,
    criteria: Type.Optional(Type.Union([DecisionModelBooleanCriteriaSchema, Type.Null()])),
  },
  {
    ref: 'DecisionModelBooleanQuestion',
    description:
      'Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true.',
  },
)

export type DecisionModelBooleanQuestion = Static<typeof DecisionModelBooleanQuestionSchema>

export const DecisionModelQuestionSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('choice')) }),
      DecisionModelChoiceQuestionSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('score')) }),
      DecisionModelScoreQuestionSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('boolean')) }),
      DecisionModelBooleanQuestionSchema,
    ]),
  ],
  {
    ref: 'DecisionModelQuestion',
    description:
      'One typed question answered by a decision-model evaluator. Each question produces one score.',
  },
)

export type DecisionModelQuestion = Static<typeof DecisionModelQuestionSchema>

export const DecisionModelEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type DecisionModelEvaluatorVersion = Static<typeof DecisionModelEvaluatorVersionSchema>

export const EvaluatorVersionSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('llm_as_judge')) }),
      LlmAsJudgeEvaluatorVersionSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('code')) }),
      CodeEvaluatorVersionSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('decision_model')) }),
      DecisionModelEvaluatorVersionSchema,
    ]),
  ],
  { ref: 'EvaluatorVersion' },
)

export type EvaluatorVersion = Static<typeof EvaluatorVersionSchema>

export const EvaluationRuleAssignmentSchema = Type.Object(
  {
    evaluationRuleId: Type.String({
      description: 'Stable identifier of the assigned evaluation rule.',
    }),
    variableMappingOverride: Type.Optional(
      Type.Union([
        Type.Array(PromptVariableMappingSchema, {
          description:
            "Rule-specific variable mapping override. Omitted when the evaluator's latest default mapping is inherited. Legacy mappings use the explicit `legacy` variant.",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'EvaluationRuleAssignment',
    description: 'Evaluation-rule assignment associated with this evaluator.',
  },
)

export type EvaluationRuleAssignment = Static<typeof EvaluationRuleAssignmentSchema>

export const EvaluatorStatusSchema = Type.Union([Type.Literal('active'), Type.Literal('paused')], {
  ref: 'EvaluatorStatus',
  description:
    'Effective evaluator runtime status.\n\n- `active`: the evaluator can run.\n- `paused`: Langfuse paused execution until the underlying issue is resolved.',
})

export type EvaluatorStatus = Static<typeof EvaluatorStatusSchema>

export const EvaluatorBaseSchema = Type.Object(
  {
    id: Type.String({ description: 'Stable identifier of this evaluator across all versions.' }),
    name: Type.String({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
    description: Type.Union([
      Type.String({ description: 'Optional human-readable evaluator description.' }),
      Type.Null(),
    ]),
    createdBy: Type.Union([CreatorSchema, Type.Null()]),
    status: EvaluatorStatusSchema,
    pausedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the evaluator was paused, otherwise `null`.',
      }),
      Type.Null(),
    ]),
    pausedReason: Type.Union([
      Type.String({
        description: 'Machine-readable reason when `status=paused`, otherwise `null`.',
      }),
      Type.Null(),
    ]),
    pausedMessage: Type.Union([
      Type.String({
        description: 'Human-readable explanation when `status=paused`, otherwise `null`.',
      }),
      Type.Null(),
    ]),
    evaluationRuleAssignments: Type.Array(EvaluationRuleAssignmentSchema, {
      description:
        'All modern and legacy evaluation-rule assignments in newest-assignment-first order. Rule-specific mappings are exposed as `variableMappingOverride`; inherited defaults are omitted.',
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the evaluator was created.',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the evaluator was last updated.',
    }),
    versionId: Type.String({ description: 'Stable identifier of the latest evaluator version.' }),
    version: Type.Integer({
      description: 'Monotonically increasing latest evaluator version number.',
    }),
    versionCreatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp when the latest evaluator version was created.',
    }),
    versionCreatedBy: Type.Union([CreatorSchema, Type.Null()]),
  },
  { ref: 'EvaluatorBase' },
)

export type EvaluatorBase = Static<typeof EvaluatorBaseSchema>

export const LlmAsJudgeEvaluatorSchema = EvaluatorBaseSchema

export type LlmAsJudgeEvaluator = Static<typeof LlmAsJudgeEvaluatorSchema>

export const CodeEvaluatorSchema = EvaluatorBaseSchema

export type CodeEvaluator = Static<typeof CodeEvaluatorSchema>

export const DecisionModelEvaluatorSchema = EvaluatorBaseSchema

export type DecisionModelEvaluator = Static<typeof DecisionModelEvaluatorSchema>

export const EvaluatorSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('llm_as_judge')) }),
      LlmAsJudgeEvaluatorSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('code')) }),
      CodeEvaluatorSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('decision_model')) }),
      DecisionModelEvaluatorSchema,
    ]),
  ],
  {
    ref: 'Evaluator',
    description:
      'One evaluator that can be used for scoring.\n\nAn evaluator describes **how** to score data. Associated evaluation rules describe **which** live objects should be evaluated.',
  },
)

export type Evaluator = Static<typeof EvaluatorSchema>

export const CreateLlmAsJudgeEvaluatorRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional human-readable evaluator description.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('llm_as_judge', { description: 'Evaluator type.' }),
    prompt: EvaluatorChatPromptInputSchema,
    modelConfig: Type.Optional(Type.Union([EvaluatorModelConfigSchema, Type.Null()])),
    variableMapping: Type.Optional(
      Type.Union([
        Type.Array(PromptVariableMappingInputSchema, {
          description: 'Default prompt-variable mapping, or `null` when no default is configured.',
        }),
        Type.Null(),
      ]),
    ),
    outputDefinition: EvaluatorOutputDefinitionSchema,
  },
  { ref: 'CreateLlmAsJudgeEvaluatorRequest' },
)

export type CreateLlmAsJudgeEvaluatorRequest = Static<typeof CreateLlmAsJudgeEvaluatorRequestSchema>

export const CreateCodeEvaluatorRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional human-readable evaluator description.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('code', { description: 'Evaluator type.' }),
    sourceCode: Type.String({ description: 'Source code executed for each matched observation.' }),
    sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema,
  },
  { ref: 'CreateCodeEvaluatorRequest' },
)

export type CreateCodeEvaluatorRequest = Static<typeof CreateCodeEvaluatorRequestSchema>

export const CreateDecisionModelEvaluatorRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional human-readable evaluator description.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('decision_model', { description: 'Evaluator type.' }),
    questions: Type.Array(DecisionModelQuestionSchema, {
      description: 'Between 1 and 50 typed questions. Question ids and score names must be unique.',
    }),
    modelConfig: EvaluatorModelConfigSchema,
    variableMapping: Type.Array(PromptVariableMappingInputSchema, {
      description:
        'At least one mapping from observation data to a state key. Each `variable` is a state key that starts with a letter or underscore and contains only letters, digits, and underscores.',
    }),
  },
  { ref: 'CreateDecisionModelEvaluatorRequest' },
)

export type CreateDecisionModelEvaluatorRequest = Static<
  typeof CreateDecisionModelEvaluatorRequestSchema
>

export const CreateEvaluatorRequestSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('llm_as_judge')) }),
      CreateLlmAsJudgeEvaluatorRequestSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('code')) }),
      CreateCodeEvaluatorRequestSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('decision_model')) }),
      CreateDecisionModelEvaluatorRequestSchema,
    ]),
  ],
  {
    ref: 'CreateEvaluatorRequest',
    description:
      'Initial evaluator definition with metadata and definition fields at the same level. The returned evaluator starts at version `1`.',
  },
)

export type CreateEvaluatorRequest = Static<typeof CreateEvaluatorRequestSchema>

export const UpdateEvaluatorMetadataRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'New human-readable evaluator name.' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'New description. Set to `null` to clear it.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateEvaluatorMetadataRequest',
    description: 'Metadata-only update. At least one field must be provided.',
  },
)

export type UpdateEvaluatorMetadataRequest = Static<typeof UpdateEvaluatorMetadataRequestSchema>

export const UpdateLlmAsJudgeEvaluatorRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'New human-readable evaluator name.' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'New description. Set to `null` to clear it.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('llm_as_judge', {
      description: 'Evaluator type. The type of an existing evaluator cannot change.',
    }),
    prompt: EvaluatorChatPromptInputSchema,
    modelConfig: Type.Optional(Type.Union([EvaluatorModelConfigSchema, Type.Null()])),
    variableMapping: Type.Optional(
      Type.Union([
        Type.Array(PromptVariableMappingInputSchema, {
          description:
            'Complete replacement default variable mapping, or `null` when no default is configured.',
        }),
        Type.Null(),
      ]),
    ),
    outputDefinition: EvaluatorOutputDefinitionSchema,
  },
  { ref: 'UpdateLlmAsJudgeEvaluatorRequest' },
)

export type UpdateLlmAsJudgeEvaluatorRequest = Static<typeof UpdateLlmAsJudgeEvaluatorRequestSchema>

export const UpdateCodeEvaluatorRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'New human-readable evaluator name.' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'New description. Set to `null` to clear it.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('code', {
      description: 'Evaluator type. The type of an existing evaluator cannot change.',
    }),
    sourceCode: Type.String({ description: 'Complete replacement source code.' }),
    sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema,
  },
  { ref: 'UpdateCodeEvaluatorRequest' },
)

export type UpdateCodeEvaluatorRequest = Static<typeof UpdateCodeEvaluatorRequestSchema>

export const UpdateDecisionModelEvaluatorRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'New human-readable evaluator name.' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'New description. Set to `null` to clear it.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('decision_model', {
      description: 'Evaluator type. The type of an existing evaluator cannot change.',
    }),
    questions: Type.Array(DecisionModelQuestionSchema, {
      description: 'Complete replacement list of typed questions.',
    }),
    modelConfig: EvaluatorModelConfigSchema,
    variableMapping: Type.Array(PromptVariableMappingInputSchema, {
      description: 'Complete replacement mapping from observation data to state keys.',
    }),
  },
  { ref: 'UpdateDecisionModelEvaluatorRequest' },
)

export type UpdateDecisionModelEvaluatorRequest = Static<
  typeof UpdateDecisionModelEvaluatorRequestSchema
>

export const UpdateEvaluatorRequestSchema = Type.Union(
  [
    UpdateEvaluatorMetadataRequestSchema,
    UpdateLlmAsJudgeEvaluatorRequestSchema,
    UpdateCodeEvaluatorRequestSchema,
    UpdateDecisionModelEvaluatorRequestSchema,
  ],
  {
    ref: 'UpdateEvaluatorRequest',
    description:
      'Metadata-only update or complete flattened definition replacement. At least one field must be provided.',
  },
)

export type UpdateEvaluatorRequest = Static<typeof UpdateEvaluatorRequestSchema>

export const EvaluatorsPageSchema = Type.Object(
  {
    data: Type.Array(EvaluatorSchema, { description: 'Evaluators for this page.' }),
    meta: CursorMetaSchema,
  },
  { ref: 'EvaluatorsPage' },
)

export type EvaluatorsPage = Static<typeof EvaluatorsPageSchema>

export const EvaluatorVersionsPageSchema = Type.Object(
  {
    data: Type.Array(EvaluatorVersionSchema, {
      description: 'Evaluator versions for this page in newest-first order.',
    }),
    meta: CursorMetaSchema,
  },
  { ref: 'EvaluatorVersionsPage' },
)

export type EvaluatorVersionsPage = Static<typeof EvaluatorVersionsPageSchema>

export const DeletedEvaluatorSchema = Type.Object(
  { id: Type.String({ description: 'Identifier of the deleted evaluator.' }) },
  {
    ref: 'DeletedEvaluator',
    description: 'Confirmation returned after successful evaluator deletion.',
  },
)

export type DeletedEvaluator = Static<typeof DeletedEvaluatorSchema>

export const ScoreSubjectTraceV3Schema = Type.Object(
  { id: Type.String({ description: 'The trace ID.' }) },
  { ref: 'ScoreSubjectTraceV3' },
)

export type ScoreSubjectTraceV3 = Static<typeof ScoreSubjectTraceV3Schema>

export const ScoreSubjectObservationV3Schema = Type.Object(
  {
    id: Type.String({ description: 'The observation ID.' }),
    traceId: Type.Optional(
      Type.Union([Type.String({ description: 'The parent trace ID, if available.' }), Type.Null()]),
    ),
  },
  { ref: 'ScoreSubjectObservationV3' },
)

export type ScoreSubjectObservationV3 = Static<typeof ScoreSubjectObservationV3Schema>

export const ScoreSubjectSessionV3Schema = Type.Object(
  { id: Type.String({ description: 'The session ID.' }) },
  { ref: 'ScoreSubjectSessionV3' },
)

export type ScoreSubjectSessionV3 = Static<typeof ScoreSubjectSessionV3Schema>

export const ScoreSubjectExperimentV3Schema = Type.Object(
  { id: Type.String({ description: 'The dataset run ID (experiment ID).' }) },
  { ref: 'ScoreSubjectExperimentV3' },
)

export type ScoreSubjectExperimentV3 = Static<typeof ScoreSubjectExperimentV3Schema>

export const ScoreSubjectV3Schema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ kind: Type.Optional(Type.Literal('trace')) }),
      ScoreSubjectTraceV3Schema,
    ]),
    Type.Intersect([
      Type.Object({ kind: Type.Optional(Type.Literal('observation')) }),
      ScoreSubjectObservationV3Schema,
    ]),
    Type.Intersect([
      Type.Object({ kind: Type.Optional(Type.Literal('session')) }),
      ScoreSubjectSessionV3Schema,
    ]),
    Type.Intersect([
      Type.Object({ kind: Type.Optional(Type.Literal('experiment')) }),
      ScoreSubjectExperimentV3Schema,
    ]),
  ],
  {
    ref: 'ScoreSubjectV3',
    description:
      'A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment.',
  },
)

export type ScoreSubjectV3 = Static<typeof ScoreSubjectV3Schema>

export const BaseScoreV3Schema = Type.Object(
  {
    id: Type.String(),
    projectId: Type.String(),
    name: Type.String(),
    source: ScoreSourceSchema,
    timestamp: Type.String({ format: 'date-time' }),
    environment: Type.String({ description: 'The environment from which this score originated.' }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    comment: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optional comment attached to the score. Present when "details" is included in the fields parameter.',
        }),
        Type.Null(),
      ]),
    ),
    configId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter.',
        }),
        Type.Null(),
      ]),
    ),
    authorUserId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user who created this score, if available. Present when "annotation" is included in the fields parameter.',
        }),
        Type.Null(),
      ]),
    ),
    queueId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter.',
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(Type.Union([ScoreSubjectV3Schema, Type.Null()])),
  },
  { ref: 'BaseScoreV3' },
)

export type BaseScoreV3 = Static<typeof BaseScoreV3Schema>

export const NumericScoreV3Schema = BaseScoreV3Schema

export type NumericScoreV3 = Static<typeof NumericScoreV3Schema>

export const BooleanScoreV3Schema = BaseScoreV3Schema

export type BooleanScoreV3 = Static<typeof BooleanScoreV3Schema>

export const CategoricalScoreV3Schema = BaseScoreV3Schema

export type CategoricalScoreV3 = Static<typeof CategoricalScoreV3Schema>

export const TextScoreV3Schema = BaseScoreV3Schema

export type TextScoreV3 = Static<typeof TextScoreV3Schema>

export const CorrectionScoreV3Schema = BaseScoreV3Schema

export type CorrectionScoreV3 = Static<typeof CorrectionScoreV3Schema>

export const ScoreV3Schema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('NUMERIC')) }),
      NumericScoreV3Schema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('BOOLEAN')) }),
      BooleanScoreV3Schema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('CATEGORICAL')) }),
      CategoricalScoreV3Schema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('TEXT')) }),
      TextScoreV3Schema,
    ]),
    Type.Intersect([
      Type.Object({ dataType: Type.Optional(Type.Literal('CORRECTION')) }),
      CorrectionScoreV3Schema,
    ]),
  ],
  { ref: 'ScoreV3' },
)

export type ScoreV3 = Static<typeof ScoreV3Schema>

export const ExperimentSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    startTime: Type.String({
      format: 'date-time',
      description:
        'Start of the experiment, i.e. the earliest event within the\nrequested time range. Clipped to `fromStartTime` when the\nexperiment started before the requested range.',
    }),
    endTime: Type.String({
      format: 'date-time',
      description:
        'End of the experiment, i.e. the latest event end within the\nrequested time range.',
    }),
    itemCount: Type.Integer({
      description: 'Number of experiment items within the requested time range.',
    }),
    datasetId: Type.Union([
      Type.String({ description: 'Null when the experiment is not associated with a dataset.' }),
      Type.Null(),
    ]),
    metadata: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Included only when `fields=metadata` is requested.' }),
        Type.Null(),
      ]),
    ),
    scores: Type.Optional(
      Type.Union([
        Type.Array(ScoreV3Schema, {
          description:
            'Included only when `fields=scores` is requested. Contains scores directly attached to the experiment.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Experiment' },
)

export type Experiment = Static<typeof ExperimentSchema>

export const ExperimentsResponseMetaSchema = UtilsCursorMetaResponseSchema

export type ExperimentsResponseMeta = Static<typeof ExperimentsResponseMetaSchema>

export const ExperimentsResponseSchema = Type.Object(
  { data: Type.Array(ExperimentSchema), meta: ExperimentsResponseMetaSchema },
  { ref: 'ExperimentsResponse' },
)

export type ExperimentsResponse = Static<typeof ExperimentsResponseSchema>

export const ExperimentItemSchema = Type.Object(
  {
    id: Type.String(),
    traceId: Type.String(),
    startTime: Type.String({ format: 'date-time' }),
    endTime: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    level: ObservationLevelSchema,
    environment: Type.String(),
    experimentId: Type.String(),
    experimentName: Type.String(),
    experimentItemId: Type.String(),
    experimentDatasetId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Included when `fields=dataset` is requested.' }),
        Type.Null(),
      ]),
    ),
    experimentItemVersion: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Included when `fields=dataset` is requested.',
        }),
        Type.Null(),
      ]),
    ),
    input: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Included when `fields=io` is requested.' }),
        Type.Null(),
      ]),
    ),
    output: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Included when `fields=io` is requested.' }),
        Type.Null(),
      ]),
    ),
    expectedOutput: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Included when `fields=io` is requested.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Included when `fields=metadata` is requested.' }),
        Type.Null(),
      ]),
    ),
    experimentItemMetadata: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Included when `fields=itemMetadata` is requested.' }),
        Type.Null(),
      ]),
    ),
    experimentMetadata: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Included when `fields=experimentMetadata` is requested.' }),
        Type.Null(),
      ]),
    ),
    experimentDescription: Type.Optional(
      Type.Union([
        Type.String({ description: 'Included when `fields=experimentMetadata` is requested.' }),
        Type.Null(),
      ]),
    ),
    scores: Type.Optional(
      Type.Union([
        Type.Array(ScoreV3Schema, {
          description:
            'Included only when `fields=scores` is requested. Contains item and trace scores only; experiment-level scores are returned by the experiments endpoint.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ExperimentItem' },
)

export type ExperimentItem = Static<typeof ExperimentItemSchema>

export const ExperimentItemsResponseSchema = Type.Object(
  { data: Type.Array(ExperimentItemSchema), meta: ExperimentsResponseMetaSchema },
  { ref: 'ExperimentItemsResponse' },
)

export type ExperimentItemsResponse = Static<typeof ExperimentItemsResponseSchema>

export const FeedbackTargetTypeSchema = Type.Union(
  [
    Type.Literal('skill'),
    Type.Literal('mcp-tool'),
    Type.Literal('cli'),
    Type.Literal('docs'),
    Type.Literal('public-api'),
    Type.Literal('other'),
  ],
  { ref: 'FeedbackTargetType' },
)

export type FeedbackTargetType = Static<typeof FeedbackTargetTypeSchema>

export const SubmitFeedbackRequestSchema = Type.Object(
  {
    targetType: FeedbackTargetTypeSchema,
    target: Type.String({
      description:
        "The specific instance within targetType: the skill name, MCP tool name, CLI command, API endpoint path, or docs page path (e.g. 'queryMetrics', '/docs/mcp'). An identifier, not a sentence. Must be between 1 and 200 characters.",
    }),
    feedback: Type.String({
      description:
        'Concise feedback text approved by the user. Must be between 1 and 3000 characters.',
    }),
    goal: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optional user-approved goal or use case they were trying to achieve. Must be between 1 and 1500 characters when provided. Do not include secrets, customer data, trace payloads, or broad unrelated context.',
        }),
        Type.Null(),
      ]),
    ),
    referenceUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optional HTTP(S) reference URL. Langfuse stores it as text for triage and does not fetch it.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SubmitFeedbackRequest' },
)

export type SubmitFeedbackRequest = Static<typeof SubmitFeedbackRequestSchema>

export const SubmitFeedbackResponseSchema = Type.Object(
  { id: Type.String({ description: 'Correlation ID for the submitted feedback.' }) },
  { ref: 'SubmitFeedbackResponse' },
)

export type SubmitFeedbackResponse = Static<typeof SubmitFeedbackResponseSchema>

export const HealthResponseSchema = Type.Object(
  { version: Type.String({ description: 'Langfuse server version' }), status: Type.String() },
  { ref: 'HealthResponse' },
)

export type HealthResponse = Static<typeof HealthResponseSchema>

export const LlmConnectionSchema = Type.Object(
  {
    id: Type.String(),
    provider: Type.String({
      description:
        "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
    }),
    adapter: Type.String({ description: 'The adapter used to interface with the LLM' }),
    displaySecretKey: Type.String({
      description: 'Masked version of the secret key for display purposes',
    }),
    baseURL: Type.Optional(
      Type.Union([Type.String({ description: 'Custom base URL for the LLM API' }), Type.Null()]),
    ),
    customModels: Type.Array(Type.String(), {
      description: 'List of custom model names available for this connection',
    }),
    withDefaultModels: Type.Boolean({
      description: 'Whether to include default models for this adapter',
    }),
    extraHeaderKeys: Type.Array(Type.String(), {
      description: 'Keys of extra headers sent with requests (values excluded for security)',
    }),
    config: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Adapter-specific configuration. Required for Bedrock (`{"region":"us-east-1"}`, optionally with `"customModelConfig"`), optional for OpenAI (`{"useResponsesApi":true}`), optional for VertexAI (`{"location":"us-central1"}`), not used by other adapters.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'LlmConnection', description: 'LLM API connection configuration (secrets excluded)' },
)

export type LlmConnection = Static<typeof LlmConnectionSchema>

export const PaginatedLlmConnectionsSchema = Type.Object(
  { data: Type.Array(LlmConnectionSchema), meta: UtilsMetaResponseSchema },
  { ref: 'PaginatedLlmConnections' },
)

export type PaginatedLlmConnections = Static<typeof PaginatedLlmConnectionsSchema>

export const LlmAdapterSchema = Type.Union(
  [
    Type.Literal('anthropic'),
    Type.Literal('openai'),
    Type.Literal('azure'),
    Type.Literal('bedrock'),
    Type.Literal('google-vertex-ai'),
    Type.Literal('google-ai-studio'),
  ],
  { ref: 'LlmAdapter' },
)

export type LlmAdapter = Static<typeof LlmAdapterSchema>

export const UpsertLlmConnectionRequestSchema = Type.Object(
  {
    provider: Type.String({
      description:
        "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
    }),
    adapter: LlmAdapterSchema,
    secretKey: Type.String({ description: 'Secret key for the LLM API.' }),
    baseURL: Type.Optional(
      Type.Union([Type.String({ description: 'Custom base URL for the LLM API' }), Type.Null()]),
    ),
    customModels: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'List of custom model names' }),
        Type.Null(),
      ]),
    ),
    withDefaultModels: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether to include default models. Default is true.' }),
        Type.Null(),
      ]),
    ),
    extraHeaders: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Extra headers to send with requests',
        }),
        Type.Null(),
      ]),
    ),
    config: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`)\n  Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile ARNs, whose id does not show that they run an Anthropic model.\n- **OpenAI**: Optional. If provided, must be `{"useResponsesApi": <boolean>}` to control whether Langfuse routes calls through OpenAI\'s Responses API. - **VertexAI**: Optional. If provided, must be `{"location": "<gcp-location>"}` (e.g., `{"location":"us-central1"}`) - **Other adapters**: Not supported. Omit this field or set to null.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpsertLlmConnectionRequest',
    description: 'Request to create or update an LLM connection (upsert)',
  },
)

export type UpsertLlmConnectionRequest = Static<typeof UpsertLlmConnectionRequestSchema>

export const DeleteLlmConnectionResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'DeleteLlmConnectionResponse' },
)

export type DeleteLlmConnectionResponse = Static<typeof DeleteLlmConnectionResponseSchema>

export const GetMediaResponseSchema = Type.Object(
  {
    mediaId: Type.String({ description: 'The unique langfuse identifier of a media record' }),
    contentType: Type.String({ description: 'The MIME type of the media record' }),
    contentLength: Type.Integer({ description: 'The size of the media record in bytes' }),
    uploadedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the media record was uploaded',
    }),
    url: Type.String({ description: 'The download URL of the media record' }),
    urlExpiry: Type.String({
      description: 'The expiry date and time of the media record download URL',
    }),
  },
  { ref: 'GetMediaResponse' },
)

export type GetMediaResponse = Static<typeof GetMediaResponseSchema>

export const PatchMediaBodySchema = Type.Object(
  {
    uploadedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the media record was uploaded',
    }),
    uploadHttpStatus: Type.Integer({ description: 'The HTTP status code of the upload' }),
    uploadHttpError: Type.Optional(
      Type.Union([
        Type.String({ description: 'The HTTP error message of the upload' }),
        Type.Null(),
      ]),
    ),
    uploadTimeMs: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The time in milliseconds it took to upload the media record',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PatchMediaBody' },
)

export type PatchMediaBody = Static<typeof PatchMediaBodySchema>

export const MediaContentTypeSchema = Type.Union(
  [
    Type.Literal('image/png'),
    Type.Literal('image/jpeg'),
    Type.Literal('image/jpg'),
    Type.Literal('image/webp'),
    Type.Literal('image/gif'),
    Type.Literal('image/svg+xml'),
    Type.Literal('image/tiff'),
    Type.Literal('image/bmp'),
    Type.Literal('image/avif'),
    Type.Literal('image/heic'),
    Type.Literal('audio/mpeg'),
    Type.Literal('audio/mp3'),
    Type.Literal('audio/wav'),
    Type.Literal('audio/ogg'),
    Type.Literal('audio/oga'),
    Type.Literal('audio/aac'),
    Type.Literal('audio/mp4'),
    Type.Literal('audio/flac'),
    Type.Literal('audio/opus'),
    Type.Literal('audio/webm'),
    Type.Literal('video/mp4'),
    Type.Literal('video/webm'),
    Type.Literal('video/ogg'),
    Type.Literal('video/mpeg'),
    Type.Literal('video/quicktime'),
    Type.Literal('video/x-msvideo'),
    Type.Literal('video/x-matroska'),
    Type.Literal('text/plain'),
    Type.Literal('text/html'),
    Type.Literal('text/css'),
    Type.Literal('text/csv'),
    Type.Literal('text/markdown'),
    Type.Literal('text/x-python'),
    Type.Literal('application/javascript'),
    Type.Literal('text/x-typescript'),
    Type.Literal('application/x-yaml'),
    Type.Literal('application/pdf'),
    Type.Literal('application/msword'),
    Type.Literal('application/vnd.ms-excel'),
    Type.Literal('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'),
    Type.Literal('application/zip'),
    Type.Literal('application/json'),
    Type.Literal('application/xml'),
    Type.Literal('application/octet-stream'),
    Type.Literal('application/vnd.openxmlformats-officedocument.wordprocessingml.document'),
    Type.Literal('application/vnd.openxmlformats-officedocument.presentationml.presentation'),
    Type.Literal('application/rtf'),
    Type.Literal('application/x-ndjson'),
    Type.Literal('application/vnd.apache.parquet'),
    Type.Literal('application/gzip'),
    Type.Literal('application/x-tar'),
    Type.Literal('application/x-7z-compressed'),
  ],
  { ref: 'MediaContentType', description: 'The MIME type of the media record' },
)

export type MediaContentType = Static<typeof MediaContentTypeSchema>

export const GetMediaUploadUrlRequestSchema = Type.Object(
  {
    traceId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The trace the media is associated with. Null for dataset item media uploads.',
        }),
        Type.Null(),
      ]),
    ),
    observationId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null.',
        }),
        Type.Null(),
      ]),
    ),
    datasetId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The dataset the media belongs to. Null for trace/observation media uploads.',
        }),
        Type.Null(),
      ]),
    ),
    datasetItemId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads.',
        }),
        Type.Null(),
      ]),
    ),
    contentType: MediaContentTypeSchema,
    contentLength: Type.Integer({ description: 'The size of the media record in bytes' }),
    sha256Hash: Type.String({ description: 'The SHA-256 hash of the media record' }),
    field: Type.String({
      description:
        'The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item).',
    }),
  },
  {
    ref: 'GetMediaUploadUrlRequest',
    description:
      'Request a presigned media upload URL. Provide exactly one context: a trace (traceId, optionally observationId) or a dataset item (datasetId + datasetItemId). field is required and must match the chosen context.',
  },
)

export type GetMediaUploadUrlRequest = Static<typeof GetMediaUploadUrlRequestSchema>

export const GetMediaUploadUrlResponseSchema = Type.Object(
  {
    uploadUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The presigned upload URL. If the asset is already uploaded, this will be null',
        }),
        Type.Null(),
      ]),
    ),
    mediaId: Type.String({ description: 'The unique langfuse identifier of a media record' }),
  },
  { ref: 'GetMediaUploadUrlResponse' },
)

export type GetMediaUploadUrlResponse = Static<typeof GetMediaUploadUrlResponseSchema>

export const MetricsV2ResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Any(), {
      description:
        'The metrics data. Each item in the list contains the metric values and dimensions requested in the query.\nFormat varies based on the query parameters.\nHistograms will return an array with [lower, upper, height] tuples.',
    }),
  },
  { ref: 'MetricsV2Response' },
)

export type MetricsV2Response = Static<typeof MetricsV2ResponseSchema>

export const ModelTokenizerIdSchema = Type.Union([Type.Literal('openai'), Type.Literal('claude')], {
  ref: 'ModelTokenizerId',
  description:
    'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
})

export type ModelTokenizerId = Static<typeof ModelTokenizerIdSchema>

export const PaginatedModelsSchema = Type.Object(
  { data: Type.Array(ModelSchema), meta: UtilsMetaResponseSchema },
  { ref: 'PaginatedModels' },
)

export type PaginatedModels = Static<typeof PaginatedModelsSchema>

export const CreateModelRequestSchema = Type.Object(
  {
    modelName: Type.String({
      description:
        'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
    }),
    matchPattern: Type.String({
      description:
        'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
    }),
    startDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Apply only to generations which are newer than this ISO date.',
        }),
        Type.Null(),
      ]),
    ),
    unit: ModelUsageUnitSchema,
    inputPrice: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
        }),
        Type.Null(),
      ]),
    ),
    outputPrice: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
        }),
        Type.Null(),
      ]),
    ),
    totalPrice: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
        }),
        Type.Null(),
      ]),
    ),
    pricingTiers: Type.Optional(
      Type.Union([
        Type.Array(PricingTierInputSchema, {
          description:
            'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
        }),
        Type.Null(),
      ]),
    ),
    tokenizerId: Type.Optional(Type.Union([ModelTokenizerIdSchema, Type.Null()])),
    tokenizerConfig: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateModelRequest' },
)

export type CreateModelRequest = Static<typeof CreateModelRequestSchema>

export const ObservationsV2MetaSchema = UtilsCursorMetaResponseSchema

export type ObservationsV2Meta = Static<typeof ObservationsV2MetaSchema>

export const ObservationsV2ResponseSchema = Type.Object(
  {
    data: Type.Array(ObservationV2Schema, {
      description:
        'Array of observation objects. Fields included depend on the `fields` parameter in the request.',
    }),
    meta: ObservationsV2MetaSchema,
  },
  {
    ref: 'ObservationsV2Response',
    description:
      'Response containing observations with field-group-based filtering and cursor-based pagination.\n\nThe `data` array contains observation objects with only the requested field groups included.\nUse the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer\nthan the requested `limit` items, or be empty, while a cursor is present. Continue until the\ncursor is absent.',
  },
)

export type ObservationsV2Response = Static<typeof ObservationsV2ResponseSchema>

export const OtelAttributeValueSchema = Type.Object(
  {
    stringValue: Type.Optional(
      Type.Union([Type.String({ description: 'String value' }), Type.Null()]),
    ),
    intValue: Type.Optional(
      Type.Union([Type.Integer({ description: 'Integer value' }), Type.Null()]),
    ),
    doubleValue: Type.Optional(
      Type.Union([Type.Number({ description: 'Double value' }), Type.Null()]),
    ),
    boolValue: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Boolean value' }), Type.Null()]),
    ),
  },
  {
    ref: 'OtelAttributeValue',
    description: 'Attribute value wrapper supporting different value types',
  },
)

export type OtelAttributeValue = Static<typeof OtelAttributeValueSchema>

export const OtelAttributeSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Attribute key (e.g., "service.name", "langfuse.observation.type")',
        }),
        Type.Null(),
      ]),
    ),
    value: Type.Optional(Type.Union([OtelAttributeValueSchema, Type.Null()])),
  },
  { ref: 'OtelAttribute', description: 'Key-value attribute pair for resources, scopes, or spans' },
)

export type OtelAttribute = Static<typeof OtelAttributeSchema>

export const OtelResourceSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Union([
        Type.Array(OtelAttributeSchema, {
          description: 'Resource attributes like service.name, service.version, etc.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OtelResource', description: 'Resource attributes identifying the source of telemetry' },
)

export type OtelResource = Static<typeof OtelResourceSchema>

export const OtelScopeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Instrumentation scope name' }), Type.Null()]),
    ),
    version: Type.Optional(
      Type.Union([Type.String({ description: 'Instrumentation scope version' }), Type.Null()]),
    ),
    attributes: Type.Optional(
      Type.Union([
        Type.Array(OtelAttributeSchema, { description: 'Additional scope attributes' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OtelScope', description: 'Instrumentation scope information' },
)

export type OtelScope = Static<typeof OtelScopeSchema>

export const OtelSpanSchema = Type.Object(
  {
    traceId: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Trace ID (16 bytes, hex-encoded string in JSON or Buffer in binary)',
        }),
        Type.Null(),
      ]),
    ),
    spanId: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Span ID (8 bytes, hex-encoded string in JSON or Buffer in binary)',
        }),
        Type.Null(),
      ]),
    ),
    parentSpanId: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Parent span ID if this is a child span' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Span name describing the operation' }), Type.Null()]),
    ),
    kind: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Span kind (1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER)',
        }),
        Type.Null(),
      ]),
    ),
    startTimeUnixNano: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Start time in nanoseconds since Unix epoch' }),
        Type.Null(),
      ]),
    ),
    endTimeUnixNano: Type.Optional(
      Type.Union([
        Type.Any({ description: 'End time in nanoseconds since Unix epoch' }),
        Type.Null(),
      ]),
    ),
    attributes: Type.Optional(
      Type.Union([
        Type.Array(OtelAttributeSchema, {
          description:
            'Span attributes including Langfuse-specific attributes (langfuse.observation.*)',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([Type.Any({ description: 'Span status object' }), Type.Null()]),
    ),
  },
  { ref: 'OtelSpan', description: 'Individual span representing a unit of work or operation' },
)

export type OtelSpan = Static<typeof OtelSpanSchema>

export const OtelScopeSpanSchema = Type.Object(
  {
    scope: Type.Optional(Type.Union([OtelScopeSchema, Type.Null()])),
    spans: Type.Optional(
      Type.Union([Type.Array(OtelSpanSchema, { description: 'Array of spans' }), Type.Null()]),
    ),
  },
  { ref: 'OtelScopeSpan', description: 'Collection of spans from a single instrumentation scope' },
)

export type OtelScopeSpan = Static<typeof OtelScopeSpanSchema>

export const OtelResourceSpanSchema = Type.Object(
  {
    resource: Type.Optional(Type.Union([OtelResourceSchema, Type.Null()])),
    scopeSpans: Type.Optional(
      Type.Union([
        Type.Array(OtelScopeSpanSchema, { description: 'Array of scope spans' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'OtelResourceSpan',
    description:
      'Represents a collection of spans from a single resource as per OTLP specification',
  },
)

export type OtelResourceSpan = Static<typeof OtelResourceSpanSchema>

export const OtelTraceResponseSchema = Type.Object(
  {},
  {
    ref: 'OtelTraceResponse',
    description: 'Response from trace export request. Empty object indicates success.',
  },
)

export type OtelTraceResponse = Static<typeof OtelTraceResponseSchema>

export const OrganizationModelScopeFilterSchema = Type.Union(
  [Type.Literal('ORGANIZATION'), Type.Literal('LANGFUSE'), Type.Literal('ALL')],
  { ref: 'OrganizationModelScopeFilter' },
)

export type OrganizationModelScopeFilter = Static<typeof OrganizationModelScopeFilterSchema>

export const OrganizationModelSchema = Type.Object(
  {
    id: Type.String(),
    scope: ModelScopeSchema,
    modelName: Type.String({ description: 'Name of the model. Unique within the organization.' }),
    matchPattern: Type.String({
      description: 'Postgres regex matched against the `model` of an observation.',
    }),
    pricingTiers: Type.Array(PricingTierSchema, {
      description: 'Pricing tiers, ordered by priority.',
    }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'OrganizationModel',
    description:
      "Model definition used to calculate the USD cost of observations in the organization's projects.",
  },
)

export type OrganizationModel = Static<typeof OrganizationModelSchema>

export const PaginatedOrganizationModelsSchema = Type.Object(
  { data: Type.Array(OrganizationModelSchema), meta: UtilsMetaResponseSchema },
  { ref: 'PaginatedOrganizationModels' },
)

export type PaginatedOrganizationModels = Static<typeof PaginatedOrganizationModelsSchema>

export const UpsertOrganizationModelRequestSchema = Type.Object(
  {
    modelName: Type.String({
      description:
        'Name of the model, at most 255 characters and not blank. Identifies the model to create or replace, matched exactly, including case and surrounding whitespace.',
    }),
    matchPattern: Type.String({
      description:
        'Postgres regex matched against the `model` of an observation, at most 1,000 characters. Anchor it, for example `(?i)^(openai/)?gpt-4o$`.',
    }),
    pricingTiers: Type.Array(PricingTierInputSchema, {
      description:
        'At most 50 tiers. Exactly one tier is the default, with `priority: 0` and no conditions; every other tier has at least one condition. Every tier prices the same usage keys as the default tier, at most 100 keys per tier.\n\nPrices are in USD per single unit of the usage key, for example `{"input": 0.0000027}` is $2.70 per million input tokens. Usage keys must match the usage-detail keys observations are ingested with; usage without a price for its key stays unpriced.',
    }),
  },
  {
    ref: 'UpsertOrganizationModelRequest',
    description:
      'The complete model definition. Unknown fields, including the legacy `inputPrice`, `outputPrice`, `totalPrice`, `unit`, `startDate`, `tokenizerId` and `tokenizerConfig`, are rejected.',
  },
)

export type UpsertOrganizationModelRequest = Static<typeof UpsertOrganizationModelRequestSchema>

export const DeleteOrganizationModelResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'DeleteOrganizationModelResponse' },
)

export type DeleteOrganizationModelResponse = Static<typeof DeleteOrganizationModelResponseSchema>

export const MembershipRoleSchema = Type.Union(
  [Type.Literal('OWNER'), Type.Literal('ADMIN'), Type.Literal('MEMBER'), Type.Literal('VIEWER')],
  { ref: 'MembershipRole' },
)

export type MembershipRole = Static<typeof MembershipRoleSchema>

export const MembershipRequestSchema = Type.Object(
  { userId: Type.String(), role: MembershipRoleSchema },
  { ref: 'MembershipRequest' },
)

export type MembershipRequest = Static<typeof MembershipRequestSchema>

export const DeleteMembershipRequestSchema = Type.Object(
  { userId: Type.String() },
  { ref: 'DeleteMembershipRequest' },
)

export type DeleteMembershipRequest = Static<typeof DeleteMembershipRequestSchema>

export const MembershipResponseSchema = Type.Object(
  { userId: Type.String(), role: MembershipRoleSchema, email: Type.String(), name: Type.String() },
  { ref: 'MembershipResponse' },
)

export type MembershipResponse = Static<typeof MembershipResponseSchema>

export const MembershipDeletionResponseSchema = Type.Object(
  { message: Type.String(), userId: Type.String() },
  { ref: 'MembershipDeletionResponse' },
)

export type MembershipDeletionResponse = Static<typeof MembershipDeletionResponseSchema>

export const MembershipsResponseSchema = Type.Object(
  { memberships: Type.Array(MembershipResponseSchema) },
  { ref: 'MembershipsResponse' },
)

export type MembershipsResponse = Static<typeof MembershipsResponseSchema>

export const OrganizationProjectSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'OrganizationProject' },
)

export type OrganizationProject = Static<typeof OrganizationProjectSchema>

export const OrganizationProjectsResponseSchema = Type.Object(
  { projects: Type.Array(OrganizationProjectSchema) },
  { ref: 'OrganizationProjectsResponse' },
)

export type OrganizationProjectsResponse = Static<typeof OrganizationProjectsResponseSchema>

export const OrganizationApiKeySchema = Type.Object(
  {
    id: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Expiration timestamp. Null if the key does not expire.',
        }),
        Type.Null(),
      ]),
    ),
    lastUsedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of the API key. Contains the same value as note; null if no name was provided.',
        }),
        Type.Null(),
      ]),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Deprecated alias for name. Contains the same value as name.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    publicKey: Type.String(),
    displaySecretKey: Type.String(),
  },
  { ref: 'OrganizationApiKey' },
)

export type OrganizationApiKey = Static<typeof OrganizationApiKeySchema>

export const OrganizationApiKeysResponseSchema = Type.Object(
  { apiKeys: Type.Array(OrganizationApiKeySchema) },
  { ref: 'OrganizationApiKeysResponse' },
)

export type OrganizationApiKeysResponse = Static<typeof OrganizationApiKeysResponseSchema>

export const OrganizationSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the organization' }),
    name: Type.String({ description: 'The name of the organization' }),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    organization: OrganizationSchema,
    metadata: Type.Any({ description: 'Metadata for the project' }),
    retentionDays: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectsSchema = Type.Object({ data: Type.Array(ProjectSchema) }, { ref: 'Projects' })

export type Projects = Static<typeof ProjectsSchema>

export const ProjectDeletionResponseSchema = Type.Object(
  { success: Type.Boolean(), message: Type.String() },
  { ref: 'ProjectDeletionResponse' },
)

export type ProjectDeletionResponse = Static<typeof ProjectDeletionResponseSchema>

export const ApiKeySummarySchema = Type.Object(
  {
    id: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Expiration timestamp. Null if the key does not expire.',
        }),
        Type.Null(),
      ]),
    ),
    lastUsedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of the API key. Contains the same value as note; null if no name was provided.',
        }),
        Type.Null(),
      ]),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Deprecated alias for name. Contains the same value as name.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    publicKey: Type.String(),
    displaySecretKey: Type.String(),
  },
  { ref: 'ApiKeySummary', description: 'Summary of an API key' },
)

export type ApiKeySummary = Static<typeof ApiKeySummarySchema>

export const ApiKeyListSchema = Type.Object(
  { apiKeys: Type.Array(ApiKeySummarySchema) },
  { ref: 'ApiKeyList', description: 'List of API keys for a project' },
)

export type ApiKeyList = Static<typeof ApiKeyListSchema>

export const ApiKeyResponseSchema = Type.Object(
  {
    id: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Expiration timestamp. Null if the key does not expire.',
        }),
        Type.Null(),
      ]),
    ),
    publicKey: Type.String(),
    secretKey: Type.String(),
    displaySecretKey: Type.String(),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of the API key. Contains the same value as note; null if no name was provided.',
        }),
        Type.Null(),
      ]),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Deprecated alias for name. Contains the same value as name.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiKeyResponse', description: 'Response for API key creation' },
)

export type ApiKeyResponse = Static<typeof ApiKeyResponseSchema>

export const ApiKeyDeletionResponseSchema = Type.Object(
  { success: Type.Boolean() },
  { ref: 'ApiKeyDeletionResponse', description: 'Response for API key deletion' },
)

export type ApiKeyDeletionResponse = Static<typeof ApiKeyDeletionResponseSchema>

export const PromptTypeSchema = Type.Union([Type.Literal('chat'), Type.Literal('text')], {
  ref: 'PromptType',
})

export type PromptType = Static<typeof PromptTypeSchema>

export const PromptMetaSchema = Type.Object(
  {
    name: Type.String(),
    type: PromptTypeSchema,
    versions: Type.Array(Type.Integer()),
    labels: Type.Array(Type.String()),
    tags: Type.Array(Type.String()),
    lastUpdatedAt: Type.String({ format: 'date-time' }),
    lastConfig: Type.Any({
      description:
        'Config object of the most recent prompt version that matches the filters (if any are provided)',
    }),
  },
  { ref: 'PromptMeta' },
)

export type PromptMeta = Static<typeof PromptMetaSchema>

export const PromptMetaListResponseSchema = Type.Object(
  { data: Type.Array(PromptMetaSchema), meta: UtilsMetaResponseSchema },
  { ref: 'PromptMetaListResponse' },
)

export type PromptMetaListResponse = Static<typeof PromptMetaListResponseSchema>

export const PromptMetaListV3MetaSchema = UtilsCursorMetaResponseSchema

export type PromptMetaListV3Meta = Static<typeof PromptMetaListV3MetaSchema>

export const PromptMetaV3Schema = Type.Object(
  {
    name: Type.String(),
    type: PromptTypeSchema,
    tags: Type.Array(Type.String(), {
      description: 'Tags of the prompt. Tags are shared across all versions.',
    }),
    latestVersion: Type.Integer(),
    latestVersionCreatedAt: Type.String({ format: 'date-time' }),
    productionVersion: Type.Union([
      Type.Integer({
        description: 'Version assigned the production label, or null when no version is assigned.',
      }),
      Type.Null(),
    ]),
    productionVersionCreatedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'Creation time of the production version, or null when no version is assigned.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'PromptMetaV3',
    description:
      'A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config.',
  },
)

export type PromptMetaV3 = Static<typeof PromptMetaV3Schema>

export const PromptMetaListV3ResponseSchema = Type.Object(
  { data: Type.Array(PromptMetaV3Schema), meta: PromptMetaListV3MetaSchema },
  { ref: 'PromptMetaListV3Response' },
)

export type PromptMetaListV3Response = Static<typeof PromptMetaListV3ResponseSchema>

export const ChatMessageTypeSchema = Type.Literal('chatmessage', { ref: 'ChatMessageType' })

export type ChatMessageType = Static<typeof ChatMessageTypeSchema>

export const ChatMessageSchema = Type.Object(
  {
    role: Type.String(),
    content: Type.String(),
    type: Type.Optional(Type.Union([ChatMessageTypeSchema, Type.Null()])),
  },
  { ref: 'ChatMessage' },
)

export type ChatMessage = Static<typeof ChatMessageSchema>

export const PlaceholderMessageTypeSchema = Type.Literal('placeholder', {
  ref: 'PlaceholderMessageType',
})

export type PlaceholderMessageType = Static<typeof PlaceholderMessageTypeSchema>

export const PlaceholderMessageSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Optional(Type.Union([PlaceholderMessageTypeSchema, Type.Null()])),
  },
  { ref: 'PlaceholderMessage' },
)

export type PlaceholderMessage = Static<typeof PlaceholderMessageSchema>

export const ChatMessageWithPlaceholdersSchema = Type.Union(
  [ChatMessageSchema, PlaceholderMessageSchema],
  { ref: 'ChatMessageWithPlaceholders' },
)

export type ChatMessageWithPlaceholders = Static<typeof ChatMessageWithPlaceholdersSchema>

export const CreateChatPromptTypeSchema = Type.Literal('chat', { ref: 'CreateChatPromptType' })

export type CreateChatPromptType = Static<typeof CreateChatPromptTypeSchema>

export const CreateChatPromptRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The full prompt name, including any folder path, with at most 255 characters.',
    }),
    prompt: Type.Array(ChatMessageWithPlaceholdersSchema),
    config: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: CreateChatPromptTypeSchema,
    labels: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of deployment labels of this prompt version.',
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of tags to apply to all versions of this prompt.',
        }),
        Type.Null(),
      ]),
    ),
    commitMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Commit message for this prompt version.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateChatPromptRequest' },
)

export type CreateChatPromptRequest = Static<typeof CreateChatPromptRequestSchema>

export const CreateTextPromptTypeSchema = Type.Literal('text', { ref: 'CreateTextPromptType' })

export type CreateTextPromptType = Static<typeof CreateTextPromptTypeSchema>

export const CreateTextPromptRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The full prompt name, including any folder path, with at most 255 characters.',
    }),
    prompt: Type.String(),
    config: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Union([CreateTextPromptTypeSchema, Type.Null()])),
    labels: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of deployment labels of this prompt version.',
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List of tags to apply to all versions of this prompt.',
        }),
        Type.Null(),
      ]),
    ),
    commitMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Commit message for this prompt version.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateTextPromptRequest' },
)

export type CreateTextPromptRequest = Static<typeof CreateTextPromptRequestSchema>

export const CreatePromptRequestSchema = Type.Union(
  [CreateChatPromptRequestSchema, CreateTextPromptRequestSchema],
  { ref: 'CreatePromptRequest' },
)

export type CreatePromptRequest = Static<typeof CreatePromptRequestSchema>

export const BasePromptSchema = Type.Object(
  {
    name: Type.String(),
    version: Type.Integer(),
    config: Type.Any(),
    labels: Type.Array(Type.String(), {
      description: 'List of deployment labels of this prompt version.',
    }),
    tags: Type.Array(Type.String(), {
      description:
        'List of tags. Used to filter via UI and API. The same across versions of a prompt.',
    }),
    commitMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Commit message for this prompt version.' }),
        Type.Null(),
      ]),
    ),
    resolutionGraph: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BasePrompt' },
)

export type BasePrompt = Static<typeof BasePromptSchema>

export const ChatPromptSchema = BasePromptSchema

export type ChatPrompt = Static<typeof ChatPromptSchema>

export const TextPromptSchema = BasePromptSchema

export type TextPrompt = Static<typeof TextPromptSchema>

export const PromptSchema = Type.Union(
  [
    Type.Intersect([Type.Object({ type: Type.Optional(Type.Literal('chat')) }), ChatPromptSchema]),
    Type.Intersect([Type.Object({ type: Type.Optional(Type.Literal('text')) }), TextPromptSchema]),
  ],
  { ref: 'Prompt' },
)

export type Prompt = Static<typeof PromptSchema>

export const ScimFeatureSupportSchema = Type.Object(
  { supported: Type.Boolean() },
  { ref: 'ScimFeatureSupport' },
)

export type ScimFeatureSupport = Static<typeof ScimFeatureSupportSchema>

export const BulkConfigSchema = Type.Object(
  { supported: Type.Boolean(), maxOperations: Type.Integer(), maxPayloadSize: Type.Integer() },
  { ref: 'BulkConfig' },
)

export type BulkConfig = Static<typeof BulkConfigSchema>

export const FilterConfigSchema = Type.Object(
  { supported: Type.Boolean(), maxResults: Type.Integer() },
  { ref: 'FilterConfig' },
)

export type FilterConfig = Static<typeof FilterConfigSchema>

export const AuthenticationSchemeSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.String(),
    specUri: Type.String(),
    type: Type.String(),
    primary: Type.Boolean(),
  },
  { ref: 'AuthenticationScheme' },
)

export type AuthenticationScheme = Static<typeof AuthenticationSchemeSchema>

export const ResourceMetaSchema = Type.Object(
  { resourceType: Type.String(), location: Type.String() },
  { ref: 'ResourceMeta' },
)

export type ResourceMeta = Static<typeof ResourceMetaSchema>

export const ServiceProviderConfigSchema = Type.Object(
  {
    schemas: Type.Array(Type.String()),
    documentationUri: Type.String(),
    patch: ScimFeatureSupportSchema,
    bulk: BulkConfigSchema,
    filter: FilterConfigSchema,
    changePassword: ScimFeatureSupportSchema,
    sort: ScimFeatureSupportSchema,
    etag: ScimFeatureSupportSchema,
    authenticationSchemes: Type.Array(AuthenticationSchemeSchema),
    meta: ResourceMetaSchema,
  },
  { ref: 'ServiceProviderConfig' },
)

export type ServiceProviderConfig = Static<typeof ServiceProviderConfigSchema>

export const SchemaExtensionSchema = Type.Object(
  { schema: Type.String(), required: Type.Boolean() },
  { ref: 'SchemaExtension' },
)

export type SchemaExtension = Static<typeof SchemaExtensionSchema>

export const ResourceTypeSchema = Type.Object(
  {
    schemas: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    id: Type.String(),
    name: Type.String(),
    endpoint: Type.String(),
    description: Type.String(),
    schema: Type.String(),
    schemaExtensions: Type.Array(SchemaExtensionSchema),
    meta: ResourceMetaSchema,
  },
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceTypesResponseSchema = Type.Object(
  {
    schemas: Type.Array(Type.String()),
    totalResults: Type.Integer(),
    Resources: Type.Array(ResourceTypeSchema),
  },
  { ref: 'ResourceTypesResponse' },
)

export type ResourceTypesResponse = Static<typeof ResourceTypesResponseSchema>

export const SchemaResourceSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.String(),
    attributes: Type.Array(Type.Any()),
    meta: ResourceMetaSchema,
  },
  { ref: 'SchemaResource' },
)

export type SchemaResource = Static<typeof SchemaResourceSchema>

export const SchemasResponseSchema = Type.Object(
  {
    schemas: Type.Array(Type.String()),
    totalResults: Type.Integer(),
    Resources: Type.Array(SchemaResourceSchema),
  },
  { ref: 'SchemasResponse' },
)

export type SchemasResponse = Static<typeof SchemasResponseSchema>

export const ScimNameSchema = Type.Object(
  { formatted: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'ScimName' },
)

export type ScimName = Static<typeof ScimNameSchema>

export const ScimEmailSchema = Type.Object(
  { primary: Type.Boolean(), value: Type.String(), type: Type.String() },
  { ref: 'ScimEmail' },
)

export type ScimEmail = Static<typeof ScimEmailSchema>

export const UserMetaSchema = Type.Object(
  {
    resourceType: Type.String(),
    created: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModified: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UserMeta' },
)

export type UserMeta = Static<typeof UserMetaSchema>

export const ScimUserSchema = Type.Object(
  {
    schemas: Type.Array(Type.String()),
    id: Type.String(),
    userName: Type.String(),
    name: ScimNameSchema,
    emails: Type.Array(ScimEmailSchema),
    meta: UserMetaSchema,
  },
  { ref: 'ScimUser' },
)

export type ScimUser = Static<typeof ScimUserSchema>

export const ScimUsersListResponseSchema = Type.Object(
  {
    schemas: Type.Array(Type.String()),
    totalResults: Type.Integer(),
    startIndex: Type.Integer(),
    itemsPerPage: Type.Integer(),
    Resources: Type.Array(ScimUserSchema),
  },
  { ref: 'ScimUsersListResponse' },
)

export type ScimUsersListResponse = Static<typeof ScimUsersListResponseSchema>

export const EmptyResponseSchema = Type.Object(
  {},
  { ref: 'EmptyResponse', description: 'Empty response for 204 No Content responses' },
)

export type EmptyResponse = Static<typeof EmptyResponseSchema>

export const ScoreConfigsSchema = Type.Object(
  { data: Type.Array(ScoreConfigSchema), meta: UtilsMetaResponseSchema },
  { ref: 'ScoreConfigs' },
)

export type ScoreConfigs = Static<typeof ScoreConfigsSchema>

export const CreateScoreConfigRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
    }),
    dataType: ScoreConfigDataTypeSchema,
    categories: Type.Optional(
      Type.Union([
        Type.Array(ConfigCategorySchema, {
          description:
            'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
        }),
        Type.Null(),
      ]),
    ),
    minValue: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
        }),
        Type.Null(),
      ]),
    ),
    maxValue: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateScoreConfigRequest' },
)

export type CreateScoreConfigRequest = Static<typeof CreateScoreConfigRequestSchema>

export const UpdateScoreConfigRequestSchema = Type.Object(
  {
    isArchived: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'The status of the score config showing if it is archived or not',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
        }),
        Type.Null(),
      ]),
    ),
    categories: Type.Optional(
      Type.Union([
        Type.Array(ConfigCategorySchema, {
          description:
            'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
        }),
        Type.Null(),
      ]),
    ),
    minValue: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
        }),
        Type.Null(),
      ]),
    ),
    maxValue: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdateScoreConfigRequest' },
)

export type UpdateScoreConfigRequest = Static<typeof UpdateScoreConfigRequestSchema>

export const CreateScoreSourceSchema = Type.Union(
  [Type.Literal('API'), Type.Literal('ANNOTATION')],
  {
    ref: 'CreateScoreSource',
    description:
      'Source values accepted when creating a score via the public REST API.\nEVAL is reserved for internal evaluator outputs and is intentionally not\nexposed here — use commons.ScoreSource when reading scores.',
  },
)

export type CreateScoreSource = Static<typeof CreateScoreSourceSchema>

export const CreateScoreRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    traceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sessionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    observationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    datasetRunId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.String(),
    value: CreateScoreValueSchema,
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    environment: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
        }),
        Type.Null(),
      ]),
    ),
    queueId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
        }),
        Type.Null(),
      ]),
    ),
    dataType: Type.Optional(Type.Union([ScoreDataTypeSchema, Type.Null()])),
    configId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated.',
        }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(Type.Union([CreateScoreSourceSchema, Type.Null()])),
    timestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateScoreRequest' },
)

export type CreateScoreRequest = Static<typeof CreateScoreRequestSchema>

export const CreateScoresRequestSchema = Type.Array(CreateScoreRequestSchema, {
  ref: 'CreateScoresRequest',
})

export type CreateScoresRequest = Static<typeof CreateScoresRequestSchema>

export const CreateScoreBatchErrorSchema = Type.Object(
  { message: Type.String() },
  { ref: 'CreateScoreBatchError' },
)

export type CreateScoreBatchError = Static<typeof CreateScoreBatchErrorSchema>

export const CreateScoreBatchResultsSchema = Type.Object(
  {
    accepted: Type.Integer(),
    rejected: Type.Integer(),
    errors: Type.Array(CreateScoreBatchErrorSchema),
  },
  { ref: 'CreateScoreBatchResults', description: 'Acceptance counts and errors (HTTP 207).' },
)

export type CreateScoreBatchResults = Static<typeof CreateScoreBatchResultsSchema>

export const CreateScoreBatchResponseSchema = Type.Object(
  { message: Type.Literal('Accepted') },
  { ref: 'CreateScoreBatchResponse', description: 'Batch accepted (HTTP 202).' },
)

export type CreateScoreBatchResponse = Static<typeof CreateScoreBatchResponseSchema>

export const CreateScoresResponseSchema = Type.Union(
  [CreateScoreBatchResultsSchema, CreateScoreBatchResponseSchema],
  { ref: 'CreateScoresResponse' },
)

export type CreateScoresResponse = Static<typeof CreateScoresResponseSchema>

export const GetScoresV3MetaSchema = UtilsCursorMetaResponseSchema

export type GetScoresV3Meta = Static<typeof GetScoresV3MetaSchema>

export const GetScoresV3ResponseSchema = Type.Object(
  { data: Type.Array(ScoreV3Schema), meta: GetScoresV3MetaSchema },
  { ref: 'GetScoresV3Response' },
)

export type GetScoresV3Response = Static<typeof GetScoresV3ResponseSchema>

export const ScoreBodySchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    traceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sessionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    observationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    datasetRunId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.String({
      description: 'The name of the score. Always overrides "output" for correction scores.',
    }),
    environment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    queueId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
        }),
        Type.Null(),
      ]),
    ),
    value: CreateScoreValueSchema,
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    dataType: Type.Optional(Type.Union([ScoreDataTypeSchema, Type.Null()])),
    configId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Reference a score config on a score. When set, the score name must equal the config name and scores must comply with the config's range and data type. For categorical scores, the value must map to a config category. Numeric scores might be constrained by the score config's max and min values",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ScoreBody' },
)

export type ScoreBody = Static<typeof ScoreBodySchema>

export const SkillMetaSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.String(),
    tags: Type.Array(Type.String()),
    latestVersion: Type.Integer(),
    latestVersionCreatedAt: Type.String({ format: 'date-time' }),
    latestVersionLastUpdatedAt: Type.String({ format: 'date-time' }),
    productionVersion: Type.Union([
      Type.Integer({
        description: 'Version assigned the production label, or null when no version is assigned.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'SkillMeta' },
)

export type SkillMeta = Static<typeof SkillMetaSchema>

export const SkillListPaginationSchema = UtilsMetaResponseSchema

export type SkillListPagination = Static<typeof SkillListPaginationSchema>

export const SkillMetaListResponseSchema = Type.Object(
  { data: Type.Array(SkillMetaSchema), meta: SkillListPaginationSchema },
  { ref: 'SkillMetaListResponse' },
)

export type SkillMetaListResponse = Static<typeof SkillMetaListResponseSchema>

export const SkillVersionFileInputSchema = Type.Object(
  {
    path: Type.String(),
    content: Type.String({
      description: 'UTF-8 text content. The server computes the hash and byte length.',
    }),
  },
  { ref: 'SkillVersionFileInput' },
)

export type SkillVersionFileInput = Static<typeof SkillVersionFileInputSchema>

export const SkillVersionFileReferenceSchema = Type.Object(
  {
    path: Type.String(),
    sha256Hash: Type.String({
      description:
        'Canonical base64-encoded SHA-256 from a skill file manifest. The content must already exist in this project.',
    }),
  },
  { ref: 'SkillVersionFileReference' },
)

export type SkillVersionFileReference = Static<typeof SkillVersionFileReferenceSchema>

export const SkillVersionFileCreateInputSchema = Type.Union(
  [SkillVersionFileInputSchema, SkillVersionFileReferenceSchema],
  {
    ref: 'SkillVersionFileCreateInput',
    description: 'Provide exactly one of content or sha256Hash for each path.',
  },
)

export type SkillVersionFileCreateInput = Static<typeof SkillVersionFileCreateInputSchema>

export const CreateSkillVersionRequestSchema = Type.Object(
  {
    files: Type.Array(SkillVersionFileCreateInputSchema),
    commitMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CreateSkillVersionRequest' },
)

export type CreateSkillVersionRequest = Static<typeof CreateSkillVersionRequestSchema>

export const SkillFileSchema = Type.Object(
  {
    id: Type.String(),
    path: Type.String(),
    blobId: Type.String(),
    sha256Hash: Type.String(),
    contentType: Type.String(),
    contentLength: Type.Integer(),
    content: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'UTF-8 text content, included when fetching a skill with includeContent enabled.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SkillFile' },
)

export type SkillFile = Static<typeof SkillFileSchema>

export const SkillFileContentSchema = Type.Object(
  { sha256Hash: Type.String(), content: Type.String() },
  { ref: 'SkillFileContent' },
)

export type SkillFileContent = Static<typeof SkillFileContentSchema>

export const SkillFileContentsResponseSchema = Type.Object(
  { data: Type.Array(SkillFileContentSchema) },
  { ref: 'SkillFileContentsResponse' },
)

export type SkillFileContentsResponse = Static<typeof SkillFileContentsResponseSchema>

export const SkillVersionSchema = Type.Object(
  {
    id: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    projectId: Type.String(),
    createdBy: Type.String(),
    name: Type.String(),
    description: Type.String(),
    frontmatter: Type.Any(),
    version: Type.Integer(),
    tags: Type.Array(Type.String()),
    labels: Type.Array(Type.String()),
    commitMessage: Type.Union([Type.String(), Type.Null()]),
    files: Type.Array(SkillFileSchema),
  },
  { ref: 'SkillVersion' },
)

export type SkillVersion = Static<typeof SkillVersionSchema>

export const UpdateSkillRequestSchema = Type.Object(
  {
    tags: Type.Array(Type.String(), {
      description:
        'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
    }),
  },
  { ref: 'UpdateSkillRequest' },
)

export type UpdateSkillRequest = Static<typeof UpdateSkillRequestSchema>

export const UpdateSkillLabelsRequestSchema = Type.Object(
  { labels: Type.Array(Type.String()) },
  { ref: 'UpdateSkillLabelsRequest' },
)

export type UpdateSkillLabelsRequest = Static<typeof UpdateSkillLabelsRequestSchema>

export const DeleteSkillVersionResponseSchema = Type.Object(
  { deleted: Type.Boolean() },
  { ref: 'DeleteSkillVersionResponse' },
)

export type DeleteSkillVersionResponse = Static<typeof DeleteSkillVersionResponseSchema>

export const DeleteTraceResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'DeleteTraceResponse' },
)

export type DeleteTraceResponse = Static<typeof DeleteTraceResponseSchema>

export const UnstableBillableUnitsGranularitySchema = Type.Union(
  [Type.Literal('hour'), Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
  { ref: 'unstableBillableUnitsGranularity' },
)

export type UnstableBillableUnitsGranularity = Static<typeof UnstableBillableUnitsGranularitySchema>

export const UnstableBillableUnitsRowSchema = Type.Object(
  {
    bucket: Type.String({ format: 'date-time', description: 'Start of the UTC bucket.' }),
    projectId: Type.String(),
    count: Type.Integer({ description: 'All billable units, the sum of the per-type counts.' }),
    traces: Type.Integer(),
    observations: Type.Integer(),
    scores: Type.Integer(),
    topicFacetSummaries: Type.Integer(),
  },
  { ref: 'unstableBillableUnitsRow', description: 'Billable units of one project in one bucket.' },
)

export type UnstableBillableUnitsRow = Static<typeof UnstableBillableUnitsRowSchema>

export const UnstableBillableUnitsResponseSchema = Type.Object(
  {
    data: Type.Array(UnstableBillableUnitsRowSchema),
    usageRecordedFrom: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When usage recording started on this deployment. Buckets before it show no usage. Null while nothing has been recorded, and on deployments that count the legacy tables.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'unstableBillableUnitsResponse' },
)

export type UnstableBillableUnitsResponse = Static<typeof UnstableBillableUnitsResponseSchema>

export const UnstableDashboardWidgetViewSchema = Type.Union(
  [
    Type.Literal('observations'),
    Type.Literal('scores-numeric'),
    Type.Literal('scores-boolean'),
    Type.Literal('scores-categorical'),
    Type.Literal('billable-units'),
  ],
  { ref: 'unstableDashboardWidgetView' },
)

export type UnstableDashboardWidgetView = Static<typeof UnstableDashboardWidgetViewSchema>

export const UnstableDashboardWidgetViewWithLegacySchema = Type.Union(
  [
    Type.Literal('observations'),
    Type.Literal('scores-numeric'),
    Type.Literal('scores-boolean'),
    Type.Literal('scores-categorical'),
    Type.Literal('billable-units'),
    Type.Literal('traces'),
  ],
  {
    ref: 'unstableDashboardWidgetViewWithLegacy',
    description:
      'Widget data view. Responses may include the legacy `traces` value for\nwidgets created before this API existed.',
  },
)

export type UnstableDashboardWidgetViewWithLegacy = Static<
  typeof UnstableDashboardWidgetViewWithLegacySchema
>

export const UnstableDashboardWidgetChartTypeSchema = Type.Union(
  [
    Type.Literal('LINE_TIME_SERIES'),
    Type.Literal('AREA_TIME_SERIES'),
    Type.Literal('BAR_TIME_SERIES'),
    Type.Literal('HORIZONTAL_BAR'),
    Type.Literal('VERTICAL_BAR'),
    Type.Literal('PIE'),
    Type.Literal('NUMBER'),
    Type.Literal('HISTOGRAM'),
    Type.Literal('PIVOT_TABLE'),
  ],
  { ref: 'unstableDashboardWidgetChartType' },
)

export type UnstableDashboardWidgetChartType = Static<typeof UnstableDashboardWidgetChartTypeSchema>

export const UnstableDashboardWidgetMetricAggregationSchema = Type.Union(
  [
    Type.Literal('sum'),
    Type.Literal('avg'),
    Type.Literal('count'),
    Type.Literal('max'),
    Type.Literal('min'),
    Type.Literal('p50'),
    Type.Literal('p75'),
    Type.Literal('p90'),
    Type.Literal('p95'),
    Type.Literal('p99'),
    Type.Literal('histogram'),
    Type.Literal('uniq'),
  ],
  { ref: 'unstableDashboardWidgetMetricAggregation' },
)

export type UnstableDashboardWidgetMetricAggregation = Static<
  typeof UnstableDashboardWidgetMetricAggregationSchema
>

export const UnstableDashboardWidgetDimensionSchema = Type.Object(
  { field: Type.String() },
  { ref: 'unstableDashboardWidgetDimension' },
)

export type UnstableDashboardWidgetDimension = Static<typeof UnstableDashboardWidgetDimensionSchema>

export const UnstableDashboardWidgetMetricSchema = Type.Object(
  { measure: Type.String(), agg: UnstableDashboardWidgetMetricAggregationSchema },
  { ref: 'unstableDashboardWidgetMetric' },
)

export type UnstableDashboardWidgetMetric = Static<typeof UnstableDashboardWidgetMetricSchema>

export const UnstableDashboardWidgetFilterSchema = Type.Object(
  {
    column: Type.String(),
    operator: Type.String(),
    type: Type.String(),
    value: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'unstableDashboardWidgetFilter',
    description:
      'A filter in Langfuse filter-state shape. The `value` shape and the\nallowed operators depend on `type`:\n\n| `type` | `value` | operators |\n|---|---|---|\n| `string` | string | `=`, `contains`, `does not contain`, `starts with`, `ends with` |\n| `number` | number | `=`, `>`, `<`, `>=`, `<=` |\n| `datetime` | ISO datetime string | `>`, `<`, `>=`, `<=` |\n| `boolean` | boolean | `=`, `<>` |\n| `null` | `""` (can be omitted on servers newer than v4.78.0) | `is null`, `is not null` |\n| `stringOptions` | list of strings | `any of`, `none of` |\n| `arrayOptions` | list of strings | `any of`, `none of`, `all of` |\n| `categoryOptions` | list of strings (requires `key`) | `any of`, `none of` |\n| `stringObject` | string (requires `key`, e.g. a metadata key) | same as `string` |\n| `numberObject` | number (requires `key`, e.g. a score name) | same as `number` |\n| `booleanObject` | boolean (requires `key`) | `=`, `<>` |',
  },
)

export type UnstableDashboardWidgetFilter = Static<typeof UnstableDashboardWidgetFilterSchema>

export const UnstableDashboardWidgetSortOrderSchema = Type.Union(
  [Type.Literal('ASC'), Type.Literal('DESC')],
  { ref: 'unstableDashboardWidgetSortOrder' },
)

export type UnstableDashboardWidgetSortOrder = Static<typeof UnstableDashboardWidgetSortOrderSchema>

export const UnstableDashboardWidgetDefaultSortSchema = Type.Object(
  { column: Type.String(), order: UnstableDashboardWidgetSortOrderSchema },
  { ref: 'unstableDashboardWidgetDefaultSort' },
)

export type UnstableDashboardWidgetDefaultSort = Static<
  typeof UnstableDashboardWidgetDefaultSortSchema
>

export const UnstableDashboardWidgetChartConfigSchema = Type.Object(
  {
    type: UnstableDashboardWidgetChartTypeSchema,
    row_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    show_value_labels: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    bins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    defaultSort: Type.Optional(Type.Union([UnstableDashboardWidgetDefaultSortSchema, Type.Null()])),
  },
  {
    ref: 'unstableDashboardWidgetChartConfig',
    description:
      'Chart-specific widget configuration.\n\n`type` must match the top-level `chartType`.\n`row_limit` applies to total-value charts and pivot tables.\n`bins` applies to histograms.\n`defaultSort` applies to pivot tables.',
  },
)

export type UnstableDashboardWidgetChartConfig = Static<
  typeof UnstableDashboardWidgetChartConfigSchema
>

export const UnstableDashboardWidgetChartConfigInputSchema = Type.Object(
  {
    type: Type.Optional(Type.Union([UnstableDashboardWidgetChartTypeSchema, Type.Null()])),
    row_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    show_value_labels: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    bins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    defaultSort: Type.Optional(Type.Union([UnstableDashboardWidgetDefaultSortSchema, Type.Null()])),
  },
  {
    ref: 'unstableDashboardWidgetChartConfigInput',
    description:
      "Input-side chart config. `type` is optional and defaults to the\nwidget's `chartType`; when given it must match.",
  },
)

export type UnstableDashboardWidgetChartConfigInput = Static<
  typeof UnstableDashboardWidgetChartConfigInputSchema
>

export const UnstableCreateDashboardWidgetRequestSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Defaults to an empty string.' }), Type.Null()]),
    ),
    view: UnstableDashboardWidgetViewSchema,
    dimensions: Type.Array(UnstableDashboardWidgetDimensionSchema),
    metrics: Type.Array(UnstableDashboardWidgetMetricSchema),
    filters: Type.Array(UnstableDashboardWidgetFilterSchema),
    chartType: UnstableDashboardWidgetChartTypeSchema,
    chartConfig: Type.Optional(
      Type.Union([UnstableDashboardWidgetChartConfigInputSchema, Type.Null()]),
    ),
  },
  { ref: 'unstableCreateDashboardWidgetRequest' },
)

export type UnstableCreateDashboardWidgetRequest = Static<
  typeof UnstableCreateDashboardWidgetRequestSchema
>

export const UnstableUpdateDashboardWidgetRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    view: Type.Optional(Type.Union([UnstableDashboardWidgetViewSchema, Type.Null()])),
    dimensions: Type.Optional(
      Type.Union([Type.Array(UnstableDashboardWidgetDimensionSchema), Type.Null()]),
    ),
    metrics: Type.Optional(
      Type.Union([Type.Array(UnstableDashboardWidgetMetricSchema), Type.Null()]),
    ),
    filters: Type.Optional(
      Type.Union([Type.Array(UnstableDashboardWidgetFilterSchema), Type.Null()]),
    ),
    chartType: Type.Optional(Type.Union([UnstableDashboardWidgetChartTypeSchema, Type.Null()])),
    chartConfig: Type.Optional(
      Type.Union([UnstableDashboardWidgetChartConfigInputSchema, Type.Null()]),
    ),
  },
  { ref: 'unstableUpdateDashboardWidgetRequest' },
)

export type UnstableUpdateDashboardWidgetRequest = Static<
  typeof UnstableUpdateDashboardWidgetRequestSchema
>

export const UnstableDashboardWidgetSchema = Type.Object(
  {
    id: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    name: Type.String(),
    description: Type.String(),
    view: UnstableDashboardWidgetViewWithLegacySchema,
    dimensions: Type.Array(UnstableDashboardWidgetDimensionSchema),
    metrics: Type.Array(UnstableDashboardWidgetMetricSchema),
    filters: Type.Array(UnstableDashboardWidgetFilterSchema),
    chartType: UnstableDashboardWidgetChartTypeSchema,
    chartConfig: UnstableDashboardWidgetChartConfigSchema,
  },
  { ref: 'unstableDashboardWidget' },
)

export type UnstableDashboardWidget = Static<typeof UnstableDashboardWidgetSchema>

export const UnstableDashboardWidgetListSchema = Type.Object(
  { data: Type.Array(UnstableDashboardWidgetSchema), meta: UtilsMetaResponseSchema },
  { ref: 'unstableDashboardWidgetList' },
)

export type UnstableDashboardWidgetList = Static<typeof UnstableDashboardWidgetListSchema>

export const UnstableDeleteDashboardWidgetResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'unstableDeleteDashboardWidgetResponse' },
)

export type UnstableDeleteDashboardWidgetResponse = Static<
  typeof UnstableDeleteDashboardWidgetResponseSchema
>

export const UnstableWidgetPlacementSchema = Type.Object(
  {
    id: Type.String(),
    widgetId: Type.String(),
    x: Type.Integer(),
    y: Type.Integer(),
    width: Type.Integer(),
    height: Type.Integer(),
  },
  { ref: 'unstableWidgetPlacement' },
)

export type UnstableWidgetPlacement = Static<typeof UnstableWidgetPlacementSchema>

export const UnstablePresetPlacementSchema = Type.Object(
  {
    id: Type.String(),
    presetId: Type.String(),
    x: Type.Integer(),
    y: Type.Integer(),
    width: Type.Integer(),
    height: Type.Integer(),
  },
  { ref: 'unstablePresetPlacement' },
)

export type UnstablePresetPlacement = Static<typeof UnstablePresetPlacementSchema>

export const UnstableDashboardPlacementSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('widget')) }),
      UnstableWidgetPlacementSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('preset')) }),
      UnstablePresetPlacementSchema,
    ]),
  ],
  {
    ref: 'unstableDashboardPlacement',
    description:
      "A tile on the dashboard's 12-column grid. `x`/`y` are the tile's\ntop-left cell (0-based; `y` grows downward), `width`/`height` its size\nin cells. The UI default tile is 6x6 (half width). Overlapping tiles\nare not rejected; prefer appending below existing tiles (or omit the\nposition on create to let the server do it).",
  },
)

export type UnstableDashboardPlacement = Static<typeof UnstableDashboardPlacementSchema>

export const UnstableCreateWidgetPlacementSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.String({ description: 'Server-generated when omitted.' }), Type.Null()]),
    ),
    widgetId: Type.String(),
    x: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Grid column (12-column grid). Defaults to `0`.' }),
        Type.Null(),
      ]),
    ),
    y: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Grid row. Defaults to the first row below all existing tiles.',
        }),
        Type.Null(),
      ]),
    ),
    width: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Width in grid columns. Defaults to `6`.' }),
        Type.Null(),
      ]),
    ),
    height: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Height in grid rows. Defaults to `6`.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'unstableCreateWidgetPlacement' },
)

export type UnstableCreateWidgetPlacement = Static<typeof UnstableCreateWidgetPlacementSchema>

export const UnstableCreatePresetPlacementSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.String({ description: 'Server-generated when omitted.' }), Type.Null()]),
    ),
    presetId: Type.String(),
    x: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Grid column (12-column grid). Defaults to `0`.' }),
        Type.Null(),
      ]),
    ),
    y: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Grid row. Defaults to the first row below all existing tiles.',
        }),
        Type.Null(),
      ]),
    ),
    width: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Width in grid columns. Defaults to `6`.' }),
        Type.Null(),
      ]),
    ),
    height: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Height in grid rows. Defaults to `6`.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'unstableCreatePresetPlacement' },
)

export type UnstableCreatePresetPlacement = Static<typeof UnstableCreatePresetPlacementSchema>

export const UnstableCreateDashboardPlacementRequestSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('widget')) }),
      UnstableCreateWidgetPlacementSchema,
    ]),
    Type.Intersect([
      Type.Object({ type: Type.Optional(Type.Literal('preset')) }),
      UnstableCreatePresetPlacementSchema,
    ]),
  ],
  { ref: 'unstableCreateDashboardPlacementRequest' },
)

export type UnstableCreateDashboardPlacementRequest = Static<
  typeof UnstableCreateDashboardPlacementRequestSchema
>

export const UnstableUpdateDashboardPlacementRequestSchema = Type.Object(
  {
    x: Type.Optional(
      Type.Union([Type.Integer({ description: 'Grid column (12-column grid).' }), Type.Null()]),
    ),
    y: Type.Optional(Type.Union([Type.Integer({ description: 'Grid row.' }), Type.Null()])),
    width: Type.Optional(
      Type.Union([Type.Integer({ description: 'Width in grid columns.' }), Type.Null()]),
    ),
    height: Type.Optional(
      Type.Union([Type.Integer({ description: 'Height in grid rows.' }), Type.Null()]),
    ),
  },
  { ref: 'unstableUpdateDashboardPlacementRequest' },
)

export type UnstableUpdateDashboardPlacementRequest = Static<
  typeof UnstableUpdateDashboardPlacementRequestSchema
>

export const UnstableDeleteDashboardPlacementResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'unstableDeleteDashboardPlacementResponse' },
)

export type UnstableDeleteDashboardPlacementResponse = Static<
  typeof UnstableDeleteDashboardPlacementResponseSchema
>

export const UnstableDashboardDefinitionSchema = Type.Object(
  { widgets: Type.Array(UnstableDashboardPlacementSchema) },
  { ref: 'unstableDashboardDefinition' },
)

export type UnstableDashboardDefinition = Static<typeof UnstableDashboardDefinitionSchema>

export const UnstableDashboardSchema = Type.Object(
  {
    id: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    name: Type.String(),
    description: Type.String(),
    definition: UnstableDashboardDefinitionSchema,
    filters: Type.Array(UnstableDashboardWidgetFilterSchema, {
      description: 'Dashboard-level filters applied to all widgets on the dashboard.',
    }),
  },
  { ref: 'unstableDashboard' },
)

export type UnstableDashboard = Static<typeof UnstableDashboardSchema>

export const UnstableDashboardListSchema = Type.Object(
  { data: Type.Array(UnstableDashboardSchema), meta: UtilsMetaResponseSchema },
  { ref: 'unstableDashboardList' },
)

export type UnstableDashboardList = Static<typeof UnstableDashboardListSchema>

export const UnstableCreateDashboardRequestSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    definition: Type.Optional(Type.Union([UnstableDashboardDefinitionSchema, Type.Null()])),
    filters: Type.Optional(
      Type.Union([Type.Array(UnstableDashboardWidgetFilterSchema), Type.Null()]),
    ),
  },
  { ref: 'unstableCreateDashboardRequest' },
)

export type UnstableCreateDashboardRequest = Static<typeof UnstableCreateDashboardRequestSchema>

export const UnstableUpdateDashboardRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    definition: Type.Optional(Type.Union([UnstableDashboardDefinitionSchema, Type.Null()])),
    filters: Type.Optional(
      Type.Union([Type.Array(UnstableDashboardWidgetFilterSchema), Type.Null()]),
    ),
  },
  { ref: 'unstableUpdateDashboardRequest' },
)

export type UnstableUpdateDashboardRequest = Static<typeof UnstableUpdateDashboardRequestSchema>

export const UnstableDeleteDashboardResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'unstableDeleteDashboardResponse' },
)

export type UnstableDeleteDashboardResponse = Static<typeof UnstableDeleteDashboardResponseSchema>

export const UnstablePublicApiErrorCodeSchema = Type.Union(
  [
    Type.Literal('authentication_failed'),
    Type.Literal('access_denied'),
    Type.Literal('invalid_request'),
    Type.Literal('invalid_query'),
    Type.Literal('invalid_body'),
    Type.Literal('resource_not_found'),
    Type.Literal('conflict'),
    Type.Literal('rate_limited'),
    Type.Literal('method_not_allowed'),
    Type.Literal('internal_error'),
  ],
  {
    ref: 'unstablePublicApiErrorCode',
    description: 'Machine-readable error code returned by unstable public API endpoints.',
  },
)

export type UnstablePublicApiErrorCode = Static<typeof UnstablePublicApiErrorCodeSchema>

export const UnstablePublicApiValidationIssueSchema = Type.Object(
  { code: Type.String(), message: Type.String(), path: Type.Array(Type.Any()) },
  {
    ref: 'unstablePublicApiValidationIssue',
    description: 'A validation issue returned for malformed request bodies or query parameters.',
  },
)

export type UnstablePublicApiValidationIssue = Static<typeof UnstablePublicApiValidationIssueSchema>

export const UnstablePublicApiErrorDetailsSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Union([Type.Array(UnstablePublicApiValidationIssueSchema), Type.Null()]),
    ),
    field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    column: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    invalidValues: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    allowedValues: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    retryAfterSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    remaining: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    resetAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'unstablePublicApiErrorDetails',
    description: 'Optional structured context attached to an error.',
  },
)

export type UnstablePublicApiErrorDetails = Static<typeof UnstablePublicApiErrorDetailsSchema>

export const UnstablePublicApiErrorSchema = Type.Object(
  {
    message: Type.String({ description: 'Human-readable description of the failure.' }),
    code: UnstablePublicApiErrorCodeSchema,
    details: Type.Optional(Type.Union([UnstablePublicApiErrorDetailsSchema, Type.Null()])),
  },
  {
    ref: 'unstablePublicApiError',
    description: 'Standard error envelope for unstable public API endpoints.',
  },
)

export type UnstablePublicApiError = Static<typeof UnstablePublicApiErrorSchema>

export const UnstableTopicResultsOrderBySchema = Type.Union(
  [Type.Literal('timestamp.desc'), Type.Literal('timestamp.asc')],
  { ref: 'unstableTopicResultsOrderBy' },
)

export type UnstableTopicResultsOrderBy = Static<typeof UnstableTopicResultsOrderBySchema>

export const UnstableTopicResultListMetaSchema = Type.Object(
  {
    cursor: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Pass as `cursor` to fetch the next page. Null on the last page.',
        }),
        Type.Null(),
      ]),
    ),
    comment: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Set when the page is shorter than `limit` but more rows may follow.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'unstableTopicResultListMeta' },
)

export type UnstableTopicResultListMeta = Static<typeof UnstableTopicResultListMetaSchema>

export const UnstableTopicRuleSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    filter: Type.Array(EvaluationRuleReadFilterSchema, {
      description: "Observation filter that selects the rule's traces, returned verbatim.",
    }),
    sampling: Type.Number({
      description: 'Fraction of matching traces that are processed, between `0` and `1`.',
    }),
    facetIds: Type.Array(Type.String(), { description: 'Facets the rule runs.' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'unstableTopicRule' },
)

export type UnstableTopicRule = Static<typeof UnstableTopicRuleSchema>

export const UnstableTopicRuleListSchema = Type.Object(
  { data: Type.Array(UnstableTopicRuleSchema), meta: UtilsMetaResponseSchema },
  { ref: 'unstableTopicRuleList' },
)

export type UnstableTopicRuleList = Static<typeof UnstableTopicRuleListSchema>

export const UnstableTopicSummaryStateSchema = Type.Union(
  [
    Type.Literal('complete'),
    Type.Literal('not_applicable'),
    Type.Literal('insufficient_input'),
    Type.Literal('empty_input'),
    Type.Literal('input_too_large'),
  ],
  { ref: 'unstableTopicSummaryState' },
)

export type UnstableTopicSummaryState = Static<typeof UnstableTopicSummaryStateSchema>

export const UnstableTopicSummarySchema = Type.Object(
  {
    traceId: Type.String(),
    traceName: Type.String(),
    environment: Type.String(),
    timestamp: Type.String({ format: 'date-time', description: 'Trace start time.' }),
    facetId: Type.String(),
    facetName: Type.String(),
    facetVersion: Type.Integer(),
    state: UnstableTopicSummaryStateSchema,
    summary: Type.Optional(
      Type.Union([Type.String({ description: 'Set when `state` is `complete`.' }), Type.Null()]),
    ),
    summaryTruncated: Type.Boolean(),
    createdAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'unstableTopicSummary' },
)

export type UnstableTopicSummary = Static<typeof UnstableTopicSummarySchema>

export const UnstableTopicWindowSchema = Type.Object(
  { from: Type.String({ format: 'date-time' }), to: Type.String({ format: 'date-time' }) },
  { ref: 'unstableTopicWindow' },
)

export type UnstableTopicWindow = Static<typeof UnstableTopicWindowSchema>

export const UnstableTopicSummaryListSchema = Type.Object(
  {
    window: UnstableTopicWindowSchema,
    data: Type.Array(UnstableTopicSummarySchema),
    meta: UnstableTopicResultListMetaSchema,
  },
  { ref: 'unstableTopicSummaryList' },
)

export type UnstableTopicSummaryList = Static<typeof UnstableTopicSummaryListSchema>

export const UnstableTopicAssignmentStatusSchema = Type.Union(
  [Type.Literal('assigned'), Type.Literal('outlier')],
  { ref: 'unstableTopicAssignmentStatus' },
)

export type UnstableTopicAssignmentStatus = Static<typeof UnstableTopicAssignmentStatusSchema>

export const UnstableTopicAssignmentTopicSchema = Type.Object(
  {
    stableId: Type.String({ description: 'Stable topic id.' }),
    versionId: Type.String({ description: 'Id of this topic version.' }),
    name: Type.String(),
  },
  { ref: 'unstableTopicAssignmentTopic' },
)

export type UnstableTopicAssignmentTopic = Static<typeof UnstableTopicAssignmentTopicSchema>

export const UnstableTopicAssignmentSchema = Type.Object(
  {
    traceId: Type.String(),
    timestamp: Type.String({ format: 'date-time', description: 'Trace start time.' }),
    facetId: Type.String(),
    facetName: Type.String(),
    facetVersion: Type.Integer(),
    ruleId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The rule whose map assigned the trace. Null when the project has no rule.',
        }),
        Type.Null(),
      ]),
    ),
    status: UnstableTopicAssignmentStatusSchema,
    topic: Type.Optional(Type.Union([UnstableTopicAssignmentTopicSchema, Type.Null()])),
    mapId: Type.Optional(
      Type.Union([Type.String({ description: 'The map that assigned the trace.' }), Type.Null()]),
    ),
    createdAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'unstableTopicAssignment' },
)

export type UnstableTopicAssignment = Static<typeof UnstableTopicAssignmentSchema>

export const UnstableTopicAssignmentListSchema = Type.Object(
  {
    window: UnstableTopicWindowSchema,
    data: Type.Array(UnstableTopicAssignmentSchema),
    meta: UnstableTopicResultListMetaSchema,
  },
  { ref: 'unstableTopicAssignmentList' },
)

export type UnstableTopicAssignmentList = Static<typeof UnstableTopicAssignmentListSchema>

export const UnstableTopicsOrderBySchema = Type.Union(
  [
    Type.Literal('traceCount.desc'),
    Type.Literal('traceCount.asc'),
    Type.Literal('name.asc'),
    Type.Literal('name.desc'),
  ],
  { ref: 'unstableTopicsOrderBy' },
)

export type UnstableTopicsOrderBy = Static<typeof UnstableTopicsOrderBySchema>

export const UnstableTopicFacetPublishedMapSchema = Type.Object(
  {
    id: Type.String(),
    completedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    topicCount: Type.Integer(),
  },
  { ref: 'unstableTopicFacetPublishedMap' },
)

export type UnstableTopicFacetPublishedMap = Static<typeof UnstableTopicFacetPublishedMapSchema>

export const UnstableTopicFacetSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.String(),
    isBuiltIn: Type.Boolean(),
    active: Type.Boolean({
      description:
        'Whether a Topics rule runs the facet. True for all facets if the project has no rule.',
    }),
    ruleIds: Type.Array(Type.String(), { description: 'The rules that run the facet.' }),
    version: Type.Integer({ description: 'Latest facet version.' }),
    prompt: Type.String({ description: 'Prompt of the latest facet version.' }),
    publishedMap: Type.Optional(Type.Union([UnstableTopicFacetPublishedMapSchema, Type.Null()])),
  },
  { ref: 'unstableTopicFacet' },
)

export type UnstableTopicFacet = Static<typeof UnstableTopicFacetSchema>

export const UnstableTopicFacetListSchema = Type.Object(
  { data: Type.Array(UnstableTopicFacetSchema), meta: UtilsMetaResponseSchema },
  { ref: 'unstableTopicFacetList' },
)

export type UnstableTopicFacetList = Static<typeof UnstableTopicFacetListSchema>

export const UnstableTopicFacetRefSchema = Type.Object(
  { id: Type.String(), name: Type.String(), version: Type.Integer() },
  { ref: 'unstableTopicFacetRef' },
)

export type UnstableTopicFacetRef = Static<typeof UnstableTopicFacetRefSchema>

export const UnstableTopicSchema = Type.Object(
  {
    stableId: Type.String({ description: 'Stable topic id, kept across map updates.' }),
    versionId: Type.String({ description: 'Id of this topic version.' }),
    name: Type.String(),
    description: Type.String(),
    facet: UnstableTopicFacetRefSchema,
    ruleId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The rule whose live map has the topic. Null when the project has no rule.',
        }),
        Type.Null(),
      ]),
    ),
    mapId: Type.String({ description: 'The map that produced this topic version.' }),
    traceCount: Type.Integer({
      description: 'Traces in the window whose current result for the facet is this topic.',
    }),
  },
  { ref: 'unstableTopic' },
)

export type UnstableTopic = Static<typeof UnstableTopicSchema>

export const UnstableTopicWithStatusSchema = UnstableTopicSchema

export type UnstableTopicWithStatus = Static<typeof UnstableTopicWithStatusSchema>

export const UnstableTopicStatusCountsSchema = Type.Object(
  {
    assigned: Type.Integer(),
    outlier: Type.Integer(),
    awaitingMap: Type.Integer(),
    notApplicable: Type.Integer(),
    insufficientInput: Type.Integer(),
    emptyInput: Type.Integer(),
    inputTooLarge: Type.Integer(),
  },
  {
    ref: 'unstableTopicStatusCounts',
    description: 'Traces in the window by their current result for one facet.',
  },
)

export type UnstableTopicStatusCounts = Static<typeof UnstableTopicStatusCountsSchema>

export const UnstableTopicFacetCountsSchema = Type.Object(
  {
    facet: UnstableTopicFacetRefSchema,
    ruleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    publishedMapId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    counts: UnstableTopicStatusCountsSchema,
  },
  { ref: 'unstableTopicFacetCounts' },
)

export type UnstableTopicFacetCounts = Static<typeof UnstableTopicFacetCountsSchema>

export const UnstableTopicListSchema = Type.Object(
  {
    window: UnstableTopicWindowSchema,
    data: Type.Array(UnstableTopicSchema),
    facets: Type.Array(UnstableTopicFacetCountsSchema),
    meta: UtilsMetaResponseSchema,
  },
  { ref: 'unstableTopicList' },
)

export type UnstableTopicList = Static<typeof UnstableTopicListSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
