import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AnnotationQueueStatusSchema = type("'PENDING' | 'COMPLETED'").configure({
  ref: 'AnnotationQueueStatus',
})

export type AnnotationQueueStatus = typeof AnnotationQueueStatusSchema.infer

export const AnnotationQueueObjectTypeSchema = type(
  "'TRACE' | 'OBSERVATION' | 'SESSION'",
).configure({ ref: 'AnnotationQueueObjectType' })

export type AnnotationQueueObjectType = typeof AnnotationQueueObjectTypeSchema.infer

export const AnnotationQueueSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  scoreConfigIds: 'string[]',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AnnotationQueue' })

export type AnnotationQueue = typeof AnnotationQueueSchema.infer

export const AnnotationQueueItemSchema = type({
  id: 'string',
  queueId: 'string',
  objectId: 'string',
  objectType: AnnotationQueueObjectTypeSchema,
  status: AnnotationQueueStatusSchema,
  'completedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AnnotationQueueItem' })

export type AnnotationQueueItem = typeof AnnotationQueueItemSchema.infer

export const UtilsMetaResponseSchema = type({
  page: type('number.integer').describe('current page number'),
  limit: type('number.integer').describe('number of items per page'),
  totalItems: type('number.integer').describe(
    'number of total items given the current filters/selection (if any)',
  ),
  totalPages: type('number.integer').describe('number of total pages given the current limit'),
}).configure({ ref: 'utilsMetaResponse' })

export type UtilsMetaResponse = typeof UtilsMetaResponseSchema.infer

export const PaginatedAnnotationQueuesSchema = type({
  data: type(AnnotationQueueSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'PaginatedAnnotationQueues' })

export type PaginatedAnnotationQueues = typeof PaginatedAnnotationQueuesSchema.infer

export const PaginatedAnnotationQueueItemsSchema = type({
  data: type(AnnotationQueueItemSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'PaginatedAnnotationQueueItems' })

export type PaginatedAnnotationQueueItems = typeof PaginatedAnnotationQueueItemsSchema.infer

export const CreateAnnotationQueueRequestSchema = type({
  name: 'string',
  'description?': 'string | null',
  scoreConfigIds: 'string[]',
}).configure({ ref: 'CreateAnnotationQueueRequest' })

export type CreateAnnotationQueueRequest = typeof CreateAnnotationQueueRequestSchema.infer

export const CreateAnnotationQueueItemRequestSchema = type({
  objectId: 'string',
  objectType: AnnotationQueueObjectTypeSchema,
  'status?': type(AnnotationQueueStatusSchema)
    .or('null')
    .describe('Defaults to PENDING for new queue items'),
}).configure({ ref: 'CreateAnnotationQueueItemRequest' })

export type CreateAnnotationQueueItemRequest = typeof CreateAnnotationQueueItemRequestSchema.infer

export const UpdateAnnotationQueueItemRequestSchema = type({
  'status?': type(AnnotationQueueStatusSchema).or('null'),
}).configure({ ref: 'UpdateAnnotationQueueItemRequest' })

export type UpdateAnnotationQueueItemRequest = typeof UpdateAnnotationQueueItemRequestSchema.infer

export const DeleteAnnotationQueueItemResponseSchema = type({
  success: 'boolean',
  message: 'string',
}).configure({ ref: 'DeleteAnnotationQueueItemResponse' })

export type DeleteAnnotationQueueItemResponse = typeof DeleteAnnotationQueueItemResponseSchema.infer

export const AnnotationQueueAssignmentRequestSchema = type({ userId: 'string' }).configure({
  ref: 'AnnotationQueueAssignmentRequest',
})

export type AnnotationQueueAssignmentRequest = typeof AnnotationQueueAssignmentRequestSchema.infer

export const DeleteAnnotationQueueAssignmentResponseSchema = type({ success: 'boolean' }).configure(
  { ref: 'DeleteAnnotationQueueAssignmentResponse' },
)

export type DeleteAnnotationQueueAssignmentResponse =
  typeof DeleteAnnotationQueueAssignmentResponseSchema.infer

export const CreateAnnotationQueueAssignmentResponseSchema = type({
  userId: 'string',
  queueId: 'string',
  projectId: 'string',
}).configure({ ref: 'CreateAnnotationQueueAssignmentResponse' })

export type CreateAnnotationQueueAssignmentResponse =
  typeof CreateAnnotationQueueAssignmentResponseSchema.infer

export const BlobStorageIntegrationTypeSchema = type(
  "'S3' | 'S3_COMPATIBLE' | 'AZURE_BLOB_STORAGE' | 'GOOGLE_CLOUD_STORAGE'",
).configure({ ref: 'BlobStorageIntegrationType' })

export type BlobStorageIntegrationType = typeof BlobStorageIntegrationTypeSchema.infer

export const BlobStorageIntegrationAuthTypeSchema = type("'ACCESS_KEYS' | 'ROLE_ARN'")
  .describe(
    "How Langfuse authenticates to the bucket.\n- `ACCESS_KEYS`: stored access key ID and secret access key.\n- `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`, using a session limited to writing under the configured prefix. Requires an Enterprise plan and a deployment that configures a cross-account role; `crossAccountRoleArn` is not null when both apply.",
  )
  .configure({ ref: 'BlobStorageIntegrationAuthType' })

export type BlobStorageIntegrationAuthType = typeof BlobStorageIntegrationAuthTypeSchema.infer

export const BlobStorageIntegrationFileTypeSchema = type("'JSON' | 'CSV' | 'JSONL' | 'PARQUET'")
  .describe(
    'File format for exported data. `PARQUET` is a columnar binary format encoded and compressed by the storage engine; gzip compression does not apply to it. Note that the model-price columns (`input_price`, `output_price`, `total_price`) are not included in Parquet observation exports.',
  )
  .configure({ ref: 'BlobStorageIntegrationFileType' })

export type BlobStorageIntegrationFileType = typeof BlobStorageIntegrationFileTypeSchema.infer

export const BlobStorageIntegrationFileTypeResponseSchema = type(
  "'JSON' | 'CSV' | 'JSONL' | 'PARQUET'",
)
  .describe('File type reported for an existing integration.')
  .configure({ ref: 'BlobStorageIntegrationFileTypeResponse' })

export type BlobStorageIntegrationFileTypeResponse =
  typeof BlobStorageIntegrationFileTypeResponseSchema.infer

export const BlobStorageExportModeSchema = type(
  "'FULL_HISTORY' | 'FROM_TODAY' | 'FROM_CUSTOM_DATE'",
).configure({ ref: 'BlobStorageExportMode' })

export type BlobStorageExportMode = typeof BlobStorageExportModeSchema.infer

export const BlobStorageExportFrequencySchema = type(
  "'every_20_minutes' | 'hourly' | 'daily' | 'weekly'",
).configure({ ref: 'BlobStorageExportFrequency' })

export type BlobStorageExportFrequency = typeof BlobStorageExportFrequencySchema.infer

export const BlobStorageExportSourceSchema = type(
  "'LEGACY_TRACES_OBSERVATIONS' | 'OBSERVATIONS_V2' | 'LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS'",
)
  .describe(
    'What data the integration exports.\n- `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted.\n- `OBSERVATIONS_V2`: same data model as the `/api/public/v2/observations` endpoint, plus scores. Columns are controlled by `exportFieldGroups`.\n- `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS`: both sets. Observation columns of both portions are controlled by `exportFieldGroups`.\n\n**Note:** which sources a deployment accepts depends on how far it has moved to the v4 data model. `OBSERVATIONS_V2` and the enriched-observations portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the enriched observations table, so they require a deployment that already populates it. `LEGACY_TRACES_OBSERVATIONS` and the legacy portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the legacy traces and observations tables, so they require a deployment that still populates those. A deployment part-way through the migration populates both and accepts every source. Selecting a source the deployment cannot serve is rejected with `400`, rather than exporting an empty result. See https://langfuse.com/docs/v4.',
  )
  .configure({ ref: 'BlobStorageExportSource' })

export type BlobStorageExportSource = typeof BlobStorageExportSourceSchema.infer

export const BlobStorageExportFieldGroupSchema = type(
  "'core' | 'basic' | 'time' | 'io' | 'metadata' | 'model' | 'usage' | 'prompt' | 'metrics' | 'tools' | 'trace_context' | 'score_metadata' | 'score_provenance'",
)
  .describe(
    'Field group selecting which columns are included in the export. Applies to all export sources.\n- Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations export.\n- Score groups (`score_` prefix) add optional columns to the scores export. The core score columns (`id`, `timestamp`, `trace_id`, `name`, `value`, …) are always exported and are not a selectable group; score groups add columns on top of them. `score_metadata` adds the score `metadata` column. `score_provenance` adds the references to where a score came from: `author_user_id`, `config_id`, `queue_id`, `evaluator_id`, `evaluation_rule_id`, `execution_trace_id`. Score groups are never selected by default.',
  )
  .configure({ ref: 'BlobStorageExportFieldGroup' })

export type BlobStorageExportFieldGroup = typeof BlobStorageExportFieldGroupSchema.infer

export const CreateBlobStorageIntegrationRequestSchema = type({
  projectId: type('string').describe(
    'ID of the project in which to configure the blob storage integration',
  ),
  type: BlobStorageIntegrationTypeSchema,
  bucketName: type('string').describe(
    'Name of the storage bucket. For AZURE_BLOB_STORAGE, must be a valid Azure container name (3-63 chars, lowercase letters, numbers, and hyphens only, must start and end with a letter or number, no consecutive hyphens). For GOOGLE_CLOUD_STORAGE with default credentials, the bucket must be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`.',
  ),
  'endpoint?': type('string | null').describe(
    'Custom endpoint URL (required for S3_COMPATIBLE type). Ignored for GOOGLE_CLOUD_STORAGE.',
  ),
  region: type('string').describe(
    'Storage region used by S3-compatible clients (AWS, GCS, Cloudflare R2, MinIO, Azure location IDs such as eastus, OCI). Leading and trailing whitespace is removed. The remaining value must be 1-63 letters, numbers, or hyphens, and cannot start or end with a hyphen. Examples: us-east-1, europe-west1, eastus, auto. Not used by GOOGLE_CLOUD_STORAGE; pass auto.',
  ),
  'authType?': type(BlobStorageIntegrationAuthTypeSchema)
    .or('null')
    .describe(
      'Authentication method. `ROLE_ARN` requires type `S3`, a concrete AWS region (not `auto`), and `roleArn`; `accessKeyId` and `secretAccessKey` must then be omitted, and `endpoint` and `forcePathStyle` are ignored. When omitted, `ROLE_ARN` applies to type `S3` if the request sends `roleArn` or the integration already uses `ROLE_ARN`, unless the request sends `accessKeyId` or `secretAccessKey`; otherwise `ACCESS_KEYS` applies.\n\nThe external ID is generated on the first save that uses `ROLE_ARN` and stays the same afterwards. That save stores the integration with `enabled: false`, because the trust policy cannot reference the new ID yet. Add the trust policy for `crossAccountRoleArn` with the returned `externalId` to your role, then update the integration with `enabled: true`.',
    ),
  'roleArn?': type('string | null').describe(
    'ARN of the IAM role in your AWS account that Langfuse assumes when `authType` is `ROLE_ARN`, e.g. `arn:aws:iam::123456789012:role/langfuse-export`. When omitted on update, the stored role ARN is kept.',
  ),
  'accessKeyId?': type('string | null').describe(
    'Access key ID for authentication. Not used for GOOGLE_CLOUD_STORAGE or when `authType` is `ROLE_ARN`.',
  ),
  'secretAccessKey?': type('string | null').describe(
    "Secret access key for authentication (will be encrypted when stored). When omitted on update, the stored secret is kept, unless the type changes between GOOGLE_CLOUD_STORAGE and another type.\n\nFor GOOGLE_CLOUD_STORAGE, a GCP service account JSON key. On self-hosted deployments, pass `__GCS_DEFAULT_CREDENTIALS__` instead to use the deployment's Application Default Credentials; the bucket must then be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`. Default credentials are not available on Langfuse Cloud.",
  ),
  'prefix?': type('string | null').describe(
    'Path prefix for exported files (must end with forward slash if provided)',
  ),
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: type('boolean').describe('Whether the integration is active'),
  forcePathStyle: type('boolean').describe('Use path-style URLs for S3 requests'),
  fileType: BlobStorageIntegrationFileTypeSchema,
  exportMode: BlobStorageExportModeSchema,
  'exportStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Custom start date for exports (required when exportMode is FROM_CUSTOM_DATE). Must not be in the future (27 h tolerance for timezone differences).',
    ),
  'compressed?': type('boolean | null').describe(
    'Enable gzip compression for exported files (.csv.gz, .json.gz, .jsonl.gz). Defaults to true.',
  ),
  'exportSource?': type(BlobStorageExportSourceSchema)
    .or('null')
    .describe(
      'Data to export. When omitted on update, the existing value is preserved. When omitted on create, the default is `OBSERVATIONS_V2` on Langfuse Cloud, and on self-hosted deployments `LEGACY_TRACES_OBSERVATIONS` — or `OBSERVATIONS_V2` where the deployment no longer populates the legacy tables. The default is never a source the deployment cannot serve. Required when `exportFieldGroups` is provided.\n\n**Cloud-only project deprecation gate (effective 2026-05-20):** For projects created on or after 2026-05-20 on Langfuse Cloud, `LEGACY_TRACES_OBSERVATIONS` and `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` for all new integrations. Self-hosted deployments are unaffected.\n\n**Cloud-only integration deprecation gate (effective 2026-06-22):** On Langfuse Cloud, legacy export sources are only accepted for blob storage integrations created before 2026-06-22, regardless of project age. Requests that would create a new integration with `LEGACY_TRACES_OBSERVATIONS` or `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` instead. Self-hosted deployments are unaffected.',
    ),
  'exportFieldGroups?': type(type(BlobStorageExportFieldGroupSchema).array())
    .or('null')
    .describe(
      'Field groups to include in each exported observation and score row. Applies to all export sources; must include the observation `core` group if provided. Core score columns are always exported; score groups add columns on top. When omitted on create, all observation groups are selected and no score groups. When omitted on update, the existing value is preserved.\n\n`exportFieldGroups` requires `exportSource` to be provided in the same request.',
    ),
}).configure({ ref: 'CreateBlobStorageIntegrationRequest' })

export type CreateBlobStorageIntegrationRequest =
  typeof CreateBlobStorageIntegrationRequestSchema.infer

export const BlobStorageIntegrationResponseSchema = type({
  id: 'string',
  projectId: 'string',
  type: BlobStorageIntegrationTypeSchema,
  bucketName: 'string',
  endpoint: 'string | null',
  region: 'string',
  authType: BlobStorageIntegrationAuthTypeSchema,
  accessKeyId: 'string | null',
  roleArn: type('string | null').describe(
    'IAM role Langfuse assumes. May be set while `authType` is `ACCESS_KEYS` if the integration used `ROLE_ARN` before.',
  ),
  externalId: type('string | null').describe(
    "External ID Langfuse passes when assuming `roleArn`. Require it in the role's trust policy with an `sts:ExternalId` condition. Null until the integration first uses `ROLE_ARN`.",
  ),
  crossAccountRoleArn: type('string | null').describe(
    'Langfuse role that must be trusted by `roleArn`. Null when the deployment does not support IAM role auth or the organization is not on an Enterprise plan.',
  ),
  prefix: 'string',
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: 'boolean',
  forcePathStyle: 'boolean',
  fileType: BlobStorageIntegrationFileTypeResponseSchema,
  exportMode: BlobStorageExportModeSchema,
  exportStartDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  compressed: 'boolean',
  exportSource: BlobStorageExportSourceSchema,
  exportFieldGroups: type(type(BlobStorageExportFieldGroupSchema).array())
    .or('null')
    .describe(
      'Field groups included in each exported observation and score row. An empty list is treated as all observation groups and no score groups during export. Core score columns are always exported.',
    ),
  nextSyncAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  lastSyncAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  lastError: 'string | null',
  lastErrorAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'BlobStorageIntegrationResponse' })

export type BlobStorageIntegrationResponse = typeof BlobStorageIntegrationResponseSchema.infer

export const BlobStorageIntegrationsResponseSchema = type({
  data: type(BlobStorageIntegrationResponseSchema).array(),
}).configure({ ref: 'BlobStorageIntegrationsResponse' })

export type BlobStorageIntegrationsResponse = typeof BlobStorageIntegrationsResponseSchema.infer

export const BlobStorageSyncStatusSchema = type(
  "'idle' | 'running' | 'queued' | 'up_to_date' | 'disabled' | 'error'",
)
  .describe(
    'Sync status of the blob storage integration:\n- `disabled` — integration is not enabled\n- `error` — last export failed (see `lastError` for details)\n- `running` — an export job is currently being processed\n- `queued` — next export is overdue (`nextSyncAt` is in the past) and waiting to be picked up by the worker\n- `idle` — enabled but has never exported yet and no export is queued\n- `up_to_date` — all available data has been exported; next export is scheduled for the future\n\n**ETL usage**: poll this endpoint and check for `up_to_date` status. Compare `lastSyncAt` against your\nETL bookmark to determine if new data is available. Note that exports run with a 20-minute lag buffer,\nso `lastSyncAt` will always be at least 20 minutes behind real-time.',
  )
  .configure({ ref: 'BlobStorageSyncStatus' })

export type BlobStorageSyncStatus = typeof BlobStorageSyncStatusSchema.infer

export const BlobStorageIntegrationStatusResponseSchema = type({
  id: 'string',
  projectId: 'string',
  syncStatus: BlobStorageSyncStatusSchema,
  enabled: 'boolean',
  lastSyncAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'End of the last successfully exported time window. Compare against your ETL bookmark to determine if new data is available. Null if the integration has never synced.',
    ),
  nextSyncAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the next export is scheduled. Null if no sync has occurred yet.'),
  lastError: type('string | null').describe(
    'Raw error message from the storage provider (S3/Azure/GCS) if the last export failed. Cleared on successful export.',
  ),
  lastErrorAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the last error occurred. Cleared on successful export.'),
}).configure({ ref: 'BlobStorageIntegrationStatusResponse' })

export type BlobStorageIntegrationStatusResponse =
  typeof BlobStorageIntegrationStatusResponseSchema.infer

export const BlobStorageIntegrationDeletionResponseSchema = type({ message: 'string' }).configure({
  ref: 'BlobStorageIntegrationDeletionResponse',
})

export type BlobStorageIntegrationDeletionResponse =
  typeof BlobStorageIntegrationDeletionResponseSchema.infer

export const CreateCommentRequestSchema = type({
  projectId: type('string').describe('The id of the project to attach the comment to.'),
  objectType: type('string').describe(
    'The type of the object to attach the comment to (trace, observation, session, prompt).',
  ),
  objectId: type('string').describe(
    'The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown.',
  ),
  content: type('string').describe(
    'The content of the comment. May include markdown. Currently limited to 5000 characters.',
  ),
  'authorUserId?': type('string | null').describe(
    'The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown.',
  ),
}).configure({ ref: 'CreateCommentRequest' })

export type CreateCommentRequest = typeof CreateCommentRequestSchema.infer

export const CreateCommentResponseSchema = type({
  id: type('string').describe('The id of the created object in Langfuse'),
}).configure({ ref: 'CreateCommentResponse' })

export type CreateCommentResponse = typeof CreateCommentResponseSchema.infer

export const CommentObjectTypeSchema = type(
  "'TRACE' | 'OBSERVATION' | 'SESSION' | 'PROMPT'",
).configure({ ref: 'CommentObjectType' })

export type CommentObjectType = typeof CommentObjectTypeSchema.infer

export const CommentSchema = type({
  id: 'string',
  projectId: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  objectType: CommentObjectTypeSchema,
  objectId: 'string',
  content: 'string',
  'authorUserId?': type('string | null').describe('The user ID of the comment author'),
}).configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const GetCommentsResponseSchema = type({
  data: type(CommentSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'GetCommentsResponse' })

export type GetCommentsResponse = typeof GetCommentsResponseSchema.infer

export const DeprecationSchema = type({
  message: type('string').describe(
    'Human- and agent-readable summary of the deprecation and its replacement.',
  ),
  'replacement?': type('string | null').describe(
    'The replacement endpoint, e.g. "GET /api/public/v2/observations". Omitted when the endpoint is being removed without a direct replacement.',
  ),
  'docsUrl?': type('string | null').describe(
    'Link to the migration documentation (markdown), when available.',
  ),
  'sunsetAt?': type('string | null').describe(
    'ISO date after which the endpoint may stop working, when a removal date is committed.',
  ),
})
  .describe(
    'Migration signal returned by deprecated endpoints. Optional fields are omitted when they have no value.',
  )
  .configure({ ref: 'Deprecation' })

export type Deprecation = typeof DeprecationSchema.infer

export const ObservationLevelSchema = type("'DEBUG' | 'DEFAULT' | 'WARNING' | 'ERROR'").configure({
  ref: 'ObservationLevel',
})

export type ObservationLevel = typeof ObservationLevelSchema.infer

export const ObservationV2Schema = type({
  id: type('string').describe('The unique identifier of the observation'),
  traceId: type('string | null').describe('The trace ID associated with the observation'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the observation'),
  endTime: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end time of the observation'),
  projectId: type('string').describe('The project ID this observation belongs to'),
  parentObservationId: type('string | null').describe(
    'The physical parent observation ID, if present.\nObservations marked as app roots by the SDK may retain a non-null parent ID.',
  ),
  type: type('string').describe('The type of the observation (e.g. GENERATION, SPAN, EVENT)'),
  'isRootObservation?': type('boolean | null').describe(
    'Whether this observation is a logical root.\nThis is true for observations without a physical parent and observations marked as app roots by the SDK.',
  ),
  'name?': type('string | null').describe('The name of the observation'),
  'level?': type(ObservationLevelSchema).or('null').describe('The level of the observation'),
  'statusMessage?': type('string | null').describe('The status message of the observation'),
  'version?': type('string | null').describe('The version of the observation'),
  'environment?': type('string | null').describe(
    'The environment from which this observation originated',
  ),
  'bookmarked?': type('boolean | null').describe('Whether the observation is bookmarked'),
  'public?': type('boolean | null').describe('Whether the observation is public'),
  'userId?': type('string | null').describe('The user ID associated with the observation'),
  'sessionId?': type('string | null').describe('The session ID associated with the observation'),
  'completionStartTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The completion start time of the observation'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The creation timestamp of the observation'),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last update timestamp of the observation'),
  'input?': type('unknown | null').describe('The input data of the observation'),
  'output?': type('unknown | null').describe('The output data of the observation'),
  'metadata?': type('unknown | null').describe('Additional metadata of the observation'),
  'model?': type('string | null').describe('The model name as provided by the user'),
  'internalModelId?': type('string | null').describe('The internal model ID matched by Langfuse'),
  'modelParameters?': type('unknown | null').describe(
    'The parameters of the model used for the observation',
  ),
  'usageDetails?': type(type({ '[string]': 'number.integer' }))
    .or('null')
    .describe(
      'The usage details of the observation. Key is the usage metric name, value is the number of units consumed.',
    ),
  'costDetails?': type(type({ '[string]': 'number' }))
    .or('null')
    .describe(
      'The cost details of the observation. Key is the cost metric name, value is the cost in USD.',
    ),
  'totalCost?': type('number | null').describe('The total cost of the observation in USD'),
  'usagePricingTierName?': type('string | null').describe(
    "The name of the pricing tier applied to this observation's usage costs",
  ),
  'promptId?': type('string | null').describe('The prompt ID associated with the observation'),
  'promptName?': type('string | null').describe('The prompt name associated with the observation'),
  'promptVersion?': type('number.integer | null').describe(
    'The prompt version associated with the observation',
  ),
  'latency?': type('number | null').describe('The latency in seconds'),
  'timeToFirstToken?': type('number | null').describe('The time to first token in seconds'),
  modelId: type('string | null').describe(
    'The matched model ID. Null when the `model` field group is not requested.',
  ),
  inputPrice: type('string | null').describe(
    'The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  ),
  outputPrice: type('string | null').describe(
    'The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  ),
  totalPrice: type('string | null').describe(
    'The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  ),
  'traceName?': type('string | null').describe('The name of the parent trace'),
  'tags?': type('string[] | null').describe(
    'Tags from the parent trace (denormalized onto the observation)',
  ),
  'release?': type('string | null').describe('The release version of the parent trace'),
})
  .describe(
    'An observation from the v2 API with field-group-based selection.\nCore fields are always present. Other fields are included only when their field group is requested.',
  )
  .configure({ ref: 'ObservationV2' })

export type ObservationV2 = typeof ObservationV2Schema.infer

export const UsageSchema = type({
  input: type('number.integer').describe('Number of input units (e.g. tokens)'),
  output: type('number.integer').describe('Number of output units (e.g. tokens)'),
  total: type('number.integer').describe('Defaults to input+output if not set'),
  unit: type('string | null').describe('Unit of measurement'),
  'inputCost?': type('number | null').describe('USD input cost'),
  'outputCost?': type('number | null').describe('USD output cost'),
  'totalCost?': type('number | null').describe('USD total cost, defaults to input+output'),
})
  .describe(
    '(Deprecated. Use usageDetails and costDetails instead.) Standard interface for usage and cost',
  )
  .configure({ ref: 'Usage' })

export type Usage = typeof UsageSchema.infer

export const ScoreConfigDataTypeSchema = type(
  "'NUMERIC' | 'BOOLEAN' | 'CATEGORICAL' | 'TEXT'",
).configure({ ref: 'ScoreConfigDataType' })

export type ScoreConfigDataType = typeof ScoreConfigDataTypeSchema.infer

export const ConfigCategorySchema = type({ value: 'number', label: 'string' }).configure({
  ref: 'ConfigCategory',
})

export type ConfigCategory = typeof ConfigCategorySchema.infer

export const ScoreConfigSchema = type({
  id: 'string',
  name: type('string').describe('Score config name. Maximum 80 characters.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  projectId: 'string',
  dataType: ScoreConfigDataTypeSchema,
  isArchived: type('boolean').describe('Whether the score config is archived. Defaults to false'),
  'minValue?': type('number | null').describe(
    'Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞',
  ),
  'maxValue?': type('number | null').describe(
    'Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞',
  ),
  'categories?': type(type(ConfigCategorySchema).array())
    .or('null')
    .describe('Configures custom categories for categorical scores'),
  'description?': type('string | null').describe('Description of the score config'),
})
  .describe('Configuration for a score')
  .configure({ ref: 'ScoreConfig' })

export type ScoreConfig = typeof ScoreConfigSchema.infer

export const ScoreSourceSchema = type("'ANNOTATION' | 'API' | 'EVAL'").configure({
  ref: 'ScoreSource',
})

export type ScoreSource = typeof ScoreSourceSchema.infer

export const BaseScoreSchema = type({
  id: 'string',
  'traceId?': type('string | null').describe('The trace ID associated with the score'),
  'sessionId?': type('string | null').describe('The session ID associated with the score'),
  'observationId?': type('string | null').describe('The observation ID associated with the score'),
  'datasetRunId?': type('string | null').describe('The dataset run ID associated with the score'),
  name: 'string',
  source: ScoreSourceSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  authorUserId: type('string | null').describe('The user ID of the author'),
  comment: type('string | null').describe('Comment on the score'),
  'metadata?': type('unknown | null').describe('Metadata associated with the score'),
  configId: type('string | null').describe(
    'Reference a score config on a score. When set, config and score name must be equal and value must comply to optionally defined numerical range',
  ),
  queueId: type('string | null').describe(
    'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
  ),
  environment: type('string').describe(
    "The environment from which this score originated. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
  ),
}).configure({ ref: 'BaseScore' })

export type BaseScore = typeof BaseScoreSchema.infer

export const NumericScoreSchema = BaseScoreSchema

export type NumericScore = typeof NumericScoreSchema.infer

export const BooleanScoreSchema = BaseScoreSchema

export type BooleanScore = typeof BooleanScoreSchema.infer

export const CategoricalScoreSchema = BaseScoreSchema

export type CategoricalScore = typeof CategoricalScoreSchema.infer

export const CorrectionScoreSchema = BaseScoreSchema

export type CorrectionScore = typeof CorrectionScoreSchema.infer

export const TextScoreSchema = BaseScoreSchema

export type TextScore = typeof TextScoreSchema.infer

export const ScoreSchema = type(
  type(
    type(
      type(type(type({ 'dataType?': "'NUMERIC'" })).and(NumericScoreSchema)).or(
        type(type({ 'dataType?': "'CATEGORICAL'" })).and(CategoricalScoreSchema),
      ),
    ).or(type(type({ 'dataType?': "'BOOLEAN'" })).and(BooleanScoreSchema)),
  ).or(type(type({ 'dataType?': "'CORRECTION'" })).and(CorrectionScoreSchema)),
)
  .or(type(type({ 'dataType?': "'TEXT'" })).and(TextScoreSchema))
  .configure({ ref: 'Score' })

export type Score = typeof ScoreSchema.infer

export const CreateScoreValueSchema = type('number | string')
  .describe(
    'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores',
  )
  .configure({ ref: 'CreateScoreValue' })

export type CreateScoreValue = typeof CreateScoreValueSchema.infer

export const DatasetSchema = type({
  id: 'string',
  name: 'string',
  description: type('string | null').describe('Description of the dataset'),
  metadata: type('unknown').describe('Metadata associated with the dataset'),
  inputSchema: type('unknown | null').describe('JSON Schema for validating dataset item inputs'),
  expectedOutputSchema: type('unknown | null').describe(
    'JSON Schema for validating dataset item expected outputs',
  ),
  projectId: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Dataset' })

export type Dataset = typeof DatasetSchema.infer

export const DatasetStatusSchema = type("'ACTIVE' | 'ARCHIVED'").configure({ ref: 'DatasetStatus' })

export type DatasetStatus = typeof DatasetStatusSchema.infer

export const DatasetItemMediaReferenceFieldSchema = type(
  "'input' | 'expectedOutput' | 'metadata'",
).configure({ ref: 'DatasetItemMediaReferenceField' })

export type DatasetItemMediaReferenceField = typeof DatasetItemMediaReferenceFieldSchema.infer

export const DatasetItemMediaReferenceMediaSchema = type({
  mediaId: type('string').describe('The unique langfuse identifier of the media record'),
  contentType: type('string').describe('The MIME type of the media record'),
  contentLength: type('number.integer').describe('The size of the media record in bytes'),
  url: type('string').describe('The signed download URL of the media record'),
  urlExpiry: type('string').describe('The expiry date and time of the download URL'),
}).configure({ ref: 'DatasetItemMediaReferenceMedia' })

export type DatasetItemMediaReferenceMedia = typeof DatasetItemMediaReferenceMediaSchema.infer

export const DatasetItemMediaReferenceSchema = type({
  field: DatasetItemMediaReferenceFieldSchema.describe(
    'The dataset item field containing the reference',
  ),
  referenceString: type('string').describe(
    'The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@`',
  ),
  jsonPath: type('string').describe(
    "JSONPath of the string holding the reference within the field, e.g. `$['image']`",
  ),
  media: DatasetItemMediaReferenceMediaSchema.describe('The resolved media record.'),
}).configure({ ref: 'DatasetItemMediaReference' })

export type DatasetItemMediaReference = typeof DatasetItemMediaReferenceSchema.infer

export const DatasetItemSchema = type({
  id: 'string',
  status: DatasetStatusSchema,
  input: type('unknown').describe('Input data for the dataset item'),
  expectedOutput: type('unknown').describe('Expected output for the dataset item'),
  metadata: type('unknown').describe('Metadata associated with the dataset item'),
  sourceTraceId: type('string | null').describe('The trace ID that sourced this dataset item'),
  sourceObservationId: type('string | null').describe(
    'The observation ID that sourced this dataset item',
  ),
  datasetId: 'string',
  datasetName: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'version?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in place, so there it stays at the item's first write.",
    ),
  mediaReferences: type(DatasetItemMediaReferenceSchema)
    .array()
    .describe('Resolved Langfuse media references found in input, expectedOutput, and metadata.'),
}).configure({ ref: 'DatasetItem' })

export type DatasetItem = typeof DatasetItemSchema.infer

export const ModelUsageUnitSchema = type(
  "'CHARACTERS' | 'TOKENS' | 'MILLISECONDS' | 'SECONDS' | 'IMAGES' | 'REQUESTS'",
)
  .describe('Unit of usage in Langfuse')
  .configure({ ref: 'ModelUsageUnit' })

export type ModelUsageUnit = typeof ModelUsageUnitSchema.infer

export const ModelScopeSchema = type("'PROJECT' | 'ORGANIZATION' | 'LANGFUSE'")
  .describe(
    'Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions.',
  )
  .configure({ ref: 'ModelScope' })

export type ModelScope = typeof ModelScopeSchema.infer

export const ModelPriceSchema = type({ price: 'number' }).configure({ ref: 'ModelPrice' })

export type ModelPrice = typeof ModelPriceSchema.infer

export const PricingTierOperatorSchema = type("'gt' | 'gte' | 'lt' | 'lte' | 'eq' | 'neq'")
  .describe('Comparison operators for pricing tier conditions')
  .configure({ ref: 'PricingTierOperator' })

export type PricingTierOperator = typeof PricingTierOperatorSchema.infer

export const PricingTierUsageConditionSchema = type({
  usageDetailPattern: type('string').describe('Regex pattern matched against usage detail keys.'),
  operator: PricingTierOperatorSchema,
  value: type('number').describe('Numeric threshold for the summed matching usage values.'),
  caseSensitive: type('boolean').describe('Whether the usage-detail regex is case-sensitive.'),
})
  .describe('Condition that sums usage details whose keys match a regex.')
  .configure({ ref: 'PricingTierUsageCondition' })

export type PricingTierUsageCondition = typeof PricingTierUsageConditionSchema.infer

export const PricingTierAttributeSourceSchema = type("'model_parameters' | 'metadata'").configure({
  ref: 'PricingTierAttributeSource',
})

export type PricingTierAttributeSource = typeof PricingTierAttributeSourceSchema.infer

export const PricingTierAttributeConditionSchema = type({
  source: PricingTierAttributeSourceSchema.describe(
    'Observation attribute object evaluated by this condition.',
  ),
  key: type('string').describe('Exact top-level attribute key.'),
  operator: type("'in'").describe('Membership operator.'),
  values: type('string[]').describe(
    'Accepted string attribute values. At least one value is required.',
  ),
})
  .describe('Condition that matches any configured value for a top-level observation attribute.')
  .configure({ ref: 'PricingTierAttributeCondition' })

export type PricingTierAttributeCondition = typeof PricingTierAttributeConditionSchema.infer

export const PricingTierConditionSchema = type(PricingTierUsageConditionSchema)
  .or(PricingTierAttributeConditionSchema)
  .describe(
    'Condition for matching a pricing tier against usage details or observation attributes.\n\nUsage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key against one or more string values.',
  )
  .configure({ ref: 'PricingTierCondition' })

export type PricingTierCondition = typeof PricingTierConditionSchema.infer

export const PricingTierSchema = type({
  id: type('string').describe('Unique identifier for the pricing tier'),
  name: type('string').describe(
    'Name of the pricing tier for display and identification purposes.\n\nExamples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier"',
  ),
  isDefault: type('boolean').describe(
    'Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions.\n\nThe default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds.\nIt typically represents the base pricing for standard usage patterns.',
  ),
  priority: type('number.integer').describe(
    'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nThe default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc.\n\nExample ordering:\n- Priority 0: Default tier (no conditions, always matches as fallback)\n- Priority 1: High usage tier (e.g., >200K tokens)\n- Priority 2: Medium usage tier (e.g., >100K tokens)\n\nThis ensures more specific conditions are checked before general ones.',
  ),
  conditions: type(PricingTierConditionSchema)
    .array()
    .describe(
      'Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty conditions array. Conditional tiers should have one or more conditions\nthat define when this tier\'s pricing applies.\n\nMultiple conditions enable complex matching scenarios (e.g., "high input tokens AND low output tokens").',
    ),
  prices: type({ '[string]': 'number' }).describe(
    'Prices (USD) by usage type for this tier.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are specified in USD per unit (e.g., per token, per request, per second).\n\nExample: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million output tokens.',
  ),
})
  .describe(
    'Pricing tier definition with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes.\nFor example, some providers charge higher rates when context size exceeds certain thresholds or when an accelerated service tier is selected.\n\nHow tier matching works:\n1. Tiers are evaluated in ascending priority order (priority 1 before priority 2, etc.)\n2. The first tier where ALL conditions match is selected\n3. If no conditional tiers match, the default tier is used as a fallback\n4. The default tier has priority 0 and no conditions\n\nWhy priorities matter:\n- Lower priority numbers are evaluated first, allowing you to define specific cases before general ones\n- Example: Priority 1 for "high usage" (>200K tokens), Priority 2 for "medium usage" (>100K tokens), Priority 0 for default\n- Without proper ordering, a less specific condition might match before a more specific one\n\nEvery model must have exactly one default tier to ensure cost calculation always succeeds.',
  )
  .configure({ ref: 'PricingTier' })

export type PricingTier = typeof PricingTierSchema.infer

export const ModelSchema = type({
  id: 'string',
  modelName: type('string').describe(
    'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
  ),
  matchPattern: type('string').describe(
    'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
  ),
  startDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Apply only to generations which are newer than this ISO date.'),
  'unit?': type(ModelUsageUnitSchema).or('null').describe('Unit used by this model.'),
  inputPrice: type('number | null').describe(
    "Deprecated. See 'prices' instead. Price (USD) per input unit",
  ),
  outputPrice: type('number | null').describe(
    "Deprecated. See 'prices' instead. Price (USD) per output unit",
  ),
  totalPrice: type('number | null').describe(
    "Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set.",
  ),
  tokenizerId: type('string | null').describe(
    'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  ),
  tokenizerConfig: type('unknown').describe(
    'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  ),
  scope: ModelScopeSchema.describe(
    'Owner of the model definition. Only `PROJECT` models can be changed through the project models API.',
  ),
  isLangfuseManaged: type('boolean').describe(
    "Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`.",
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the model was created'),
  prices: type({ '[string]': ModelPriceSchema }).describe(
    "Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations.\n\nThis field shows prices by usage type from the default pricing tier. Maintained for backward compatibility.\nIf the model uses tiered pricing, this field will be populated from the default tier's prices.",
  ),
  pricingTiers: type(PricingTierSchema)
    .array()
    .describe(
      'Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns\nor request attributes (e.g., high-volume usage, large context windows, cached tokens, or service tiers).\n\nEach model must have exactly one default tier (isDefault=true, priority=0) that serves as a fallback.\nAdditional conditional tiers can be defined with specific matching criteria.\n\nIf this array is empty, the model uses legacy flat pricing from the inputPrice/outputPrice/totalPrice fields.',
    ),
})
  .describe(
    'Model definition used for calculating USD cost from usage submitted with observations.\n\nModels can have either simple flat pricing or tiered pricing:\n- Flat pricing: Single price per usage type (legacy, but still supported)\n- Tiered pricing: Multiple pricing tiers with conditional matching based on usage patterns or observation attributes\n\nThe pricing tiers approach is recommended for models with usage-based pricing variations.\nWhen using tiered pricing, the flat price fields (inputPrice, outputPrice, prices) are populated\nfrom the default tier for backward compatibility.',
  )
  .configure({ ref: 'Model' })

export type Model = typeof ModelSchema.infer

export const PricingTierUsageConditionInputSchema = type({
  usageDetailPattern: type('string').describe('Regex pattern matched against usage detail keys.'),
  operator: PricingTierOperatorSchema,
  value: type('number').describe('Numeric threshold for the summed matching usage values.'),
  'caseSensitive?': type('boolean | null').describe(
    'Whether the usage-detail regex is case-sensitive. Defaults to false.',
  ),
})
  .describe('Input condition that sums usage details whose keys match a regex.')
  .configure({ ref: 'PricingTierUsageConditionInput' })

export type PricingTierUsageConditionInput = typeof PricingTierUsageConditionInputSchema.infer

export const PricingTierConditionInputSchema = type(PricingTierUsageConditionInputSchema)
  .or(PricingTierAttributeConditionSchema)
  .describe('Condition input for matching a pricing tier.')
  .configure({ ref: 'PricingTierConditionInput' })

export type PricingTierConditionInput = typeof PricingTierConditionInputSchema.infer

export const PricingTierInputSchema = type({
  name: type('string').describe(
    'Name of the pricing tier for display and identification purposes.\n\nMust be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context"',
  ),
  'isDefault?': type('boolean | null').describe(
    'Whether this is the default tier. Exactly one tier per model must be marked as default.\n\nRequirements for default tier:\n- Must have isDefault=true\n- Must have priority=0\n- Must have empty conditions array (conditions=[])\n\nThe default tier acts as a fallback when no conditional tiers match. Defaults to false when omitted.',
  ),
  priority: type('number.integer').describe(
    'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nMust be unique within the model. The default tier must have priority=0.\nConditional tiers should use priority 1, 2, 3, etc. based on their specificity.',
  ),
  conditions: type(PricingTierConditionInputSchema)
    .array()
    .describe(
      "Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty array (conditions=[]).\nConditional tiers should define one or more conditions that specify when this tier's pricing applies.\n\nConditions can compare summed matching usage details to a numeric threshold, or exactly match a top-level model parameter or metadata value.",
    ),
  prices: type({ '[string]': 'number' }).describe(
    'Prices (USD) by usage type for this tier. At least one price must be defined.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are in USD per unit (e.g., per token).\n\nExample: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per million output tokens.',
  ),
})
  .describe(
    "Input schema for creating a pricing tier. The tier ID will be automatically generated server-side.\n\nWhen creating a model with pricing tiers:\n- Exactly one tier must have isDefault=true (the fallback tier)\n- The default tier must have priority=0 and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nSee PricingTier for detailed information about how tiers work and why they're useful.",
  )
  .configure({ ref: 'PricingTierInput' })

export type PricingTierInput = typeof PricingTierInputSchema.infer

export const MapValueSchema = type(
  type(
    type(type('string | null').or('number.integer | null')).or(
      type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or('null'),
    ),
  ).or('boolean | null'),
)
  .or('string[] | null')
  .configure({ ref: 'MapValue' })

export type MapValue = typeof MapValueSchema.infer

export const ScoreDataTypeSchema = type(
  "'NUMERIC' | 'BOOLEAN' | 'CATEGORICAL' | 'CORRECTION' | 'TEXT'",
).configure({ ref: 'ScoreDataType' })

export type ScoreDataType = typeof ScoreDataTypeSchema.infer

export const OpenAIUsageSchema = type({
  'promptTokens?': 'number.integer | null',
  'completionTokens?': 'number.integer | null',
  'totalTokens?': 'number.integer | null',
})
  .describe('Usage interface of OpenAI for improved compatibility.')
  .configure({ ref: 'OpenAIUsage' })

export type OpenAIUsage = typeof OpenAIUsageSchema.infer

export const DeleteDatasetItemResponseSchema = type({
  message: type('string').describe('Success message after deletion'),
}).configure({ ref: 'DeleteDatasetItemResponse' })

export type DeleteDatasetItemResponse = typeof DeleteDatasetItemResponseSchema.infer

export const CreateDatasetItemRequestSchema = type({
  datasetName: 'string',
  'input?': 'unknown | null',
  'expectedOutput?': 'unknown | null',
  'metadata?': 'unknown | null',
  'sourceTraceId?': 'string | null',
  'sourceObservationId?': 'string | null',
  'id?': type('string | null').describe(
    'Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters.',
  ),
  'status?': type(DatasetStatusSchema)
    .or('null')
    .describe('Defaults to ACTIVE for newly created items'),
}).configure({ ref: 'CreateDatasetItemRequest' })

export type CreateDatasetItemRequest = typeof CreateDatasetItemRequestSchema.infer

export const PaginatedDatasetItemsSchema = type({
  data: type(DatasetItemSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'PaginatedDatasetItems' })

export type PaginatedDatasetItems = typeof PaginatedDatasetItemsSchema.infer

export const PaginatedDatasetsSchema = type({
  data: type(DatasetSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'PaginatedDatasets' })

export type PaginatedDatasets = typeof PaginatedDatasetsSchema.infer

export const CreateDatasetRequestSchema = type({
  name: 'string',
  'description?': 'string | null',
  'metadata?': 'unknown | null',
  'inputSchema?': type('unknown | null').describe(
    'JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema.',
  ),
  'expectedOutputSchema?': type('unknown | null').describe(
    'JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema.',
  ),
}).configure({ ref: 'CreateDatasetRequest' })

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const EvaluatorTypeSchema = type("'llm_as_judge' | 'code' | 'decision_model'")
  .describe(
    'The evaluator type.\n\nThe public API supports LLM-as-a-judge, code, and decision-model evaluators.',
  )
  .configure({ ref: 'EvaluatorType' })

export type EvaluatorType = typeof EvaluatorTypeSchema.infer

export const CodeEvaluatorSourceCodeLanguageSchema = type("'PYTHON' | 'TYPESCRIPT'")
  .describe('Code evaluator runtime language.')
  .configure({ ref: 'CodeEvaluatorSourceCodeLanguage' })

export type CodeEvaluatorSourceCodeLanguage = typeof CodeEvaluatorSourceCodeLanguageSchema.infer

export const PromptVariableMappingSourceSchema = type(
  "'input' | 'output' | 'metadata' | 'tool_calls' | 'expected_output' | 'experiment_item_metadata'",
)
  .describe(
    "Source field used to populate a prompt variable.\n\nUse these values when mapping evaluator prompt variables to live data.\n\nSource semantics:\n- `input`: the observation input payload\n- `output`: the observation output payload\n- `metadata`: the observation metadata object. Combine with `jsonPath` when you need one nested field instead of the whole object.\n- `tool_calls`: the tool calls recorded on the observation, as an array of `{id, name, arguments, type, index}` objects in the order the model emitted them. Combine with `jsonPath` (for example `$[*].name`) to select parts of each call.\n- `expected_output`: the experiment item's expected output when the observation belongs to an experiment.\n- `experiment_item_metadata`: the experiment item's metadata when the observation belongs to an experiment.",
  )
  .configure({ ref: 'PromptVariableMappingSource' })

export type PromptVariableMappingSource = typeof PromptVariableMappingSourceSchema.infer

export const EvaluatorOutputScoreTypeSchema = type("'NUMERIC' | 'BOOLEAN' | 'CATEGORICAL'")
  .describe(
    'Structured score type returned by an evaluator.\n\nThis controls the type of score value Langfuse stores for evaluation results:\n- `NUMERIC`: a numeric score such as `0.82`\n- `BOOLEAN`: a boolean score such as `true`\n- `CATEGORICAL`: one or more category labels from a fixed list',
  )
  .configure({ ref: 'EvaluatorOutputScoreType' })

export type EvaluatorOutputScoreType = typeof EvaluatorOutputScoreTypeSchema.infer

export const EvaluatorOutputDefinitionBaseSchema = type({
  'scoreReasoningInstructions?': type('string | null').describe(
    'Optional instructions for deriving the reasoning returned with the score.',
  ),
  'scoreValueInstructions?': type('string | null').describe(
    'Optional instructions for deriving the score value.',
  ),
}).configure({ ref: 'EvaluatorOutputDefinitionBase' })

export type EvaluatorOutputDefinitionBase = typeof EvaluatorOutputDefinitionBaseSchema.infer

export const PublicEvaluatorNumericScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorNumericScore = typeof PublicEvaluatorNumericScoreSchema.infer

export const PublicEvaluatorBooleanScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorBooleanScore = typeof PublicEvaluatorBooleanScoreSchema.infer

export const PublicEvaluatorCategoricalScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorCategoricalScore = typeof PublicEvaluatorCategoricalScoreSchema.infer

export const EvaluatorOutputDefinitionSchema = type(
  type(type(type({ 'dataType?': "'NUMERIC'" })).and(PublicEvaluatorNumericScoreSchema)).or(
    type(type({ 'dataType?': "'BOOLEAN'" })).and(PublicEvaluatorBooleanScoreSchema),
  ),
)
  .or(type(type({ 'dataType?': "'CATEGORICAL'" })).and(PublicEvaluatorCategoricalScoreSchema))
  .describe(
    'Flat structured output definition used when creating or updating an evaluator.\n\n- `dataType` is required.\n- `scoreReasoningInstructions` and `scoreValueInstructions` are optional instructions.\n- `minValue` and `maxValue` apply only to `NUMERIC` outputs. If both are set, `minValue` must not exceed `maxValue`.\n- `categories` and `shouldAllowMultipleMatches` apply only to `CATEGORICAL` outputs.\n- Do not send `version`; that is an internal storage detail.',
  )
  .configure({ ref: 'EvaluatorOutputDefinition' })

export type EvaluatorOutputDefinition = typeof EvaluatorOutputDefinitionSchema.infer

export const PublicEvaluatorOutputDefinitionSchema = type(
  type(type(type({ 'dataType?': "'NUMERIC'" })).and(PublicEvaluatorNumericScoreSchema)).or(
    type(type({ 'dataType?': "'BOOLEAN'" })).and(PublicEvaluatorBooleanScoreSchema),
  ),
)
  .or(type(type({ 'dataType?': "'CATEGORICAL'" })).and(PublicEvaluatorCategoricalScoreSchema))
  .describe(
    'Flat evaluator output definition returned by the public API.\n\nThis response always includes `dataType` and never includes an internal output-definition `version`.\nOptional empty descriptions from legacy definitions are omitted.',
  )
  .configure({ ref: 'PublicEvaluatorOutputDefinition' })

export type PublicEvaluatorOutputDefinition = typeof PublicEvaluatorOutputDefinitionSchema.infer

export const EvaluationRuleStringFilterOperatorSchema = type(
  "'=' | 'contains' | 'does not contain' | 'starts with' | 'ends with'",
).configure({ ref: 'EvaluationRuleStringFilterOperator' })

export type EvaluationRuleStringFilterOperator =
  typeof EvaluationRuleStringFilterOperatorSchema.infer

export const EvaluationRuleStringObjectFilterOperatorSchema = type(
  "'=' | 'contains' | 'does not contain' | 'starts with' | 'ends with' | 'is set' | 'is not set'",
).configure({ ref: 'EvaluationRuleStringObjectFilterOperator' })

export type EvaluationRuleStringObjectFilterOperator =
  typeof EvaluationRuleStringObjectFilterOperatorSchema.infer

export const EvaluationRuleNumberFilterOperatorSchema = type(
  "'=' | '>' | '<' | '>=' | '<='",
).configure({ ref: 'EvaluationRuleNumberFilterOperator' })

export type EvaluationRuleNumberFilterOperator =
  typeof EvaluationRuleNumberFilterOperatorSchema.infer

export const EvaluationRuleOptionsFilterOperatorSchema = type("'any of' | 'none of'").configure({
  ref: 'EvaluationRuleOptionsFilterOperator',
})

export type EvaluationRuleOptionsFilterOperator =
  typeof EvaluationRuleOptionsFilterOperatorSchema.infer

export const EvaluationRuleArrayOptionsFilterOperatorSchema = type(
  "'any of' | 'none of' | 'all of'",
).configure({ ref: 'EvaluationRuleArrayOptionsFilterOperator' })

export type EvaluationRuleArrayOptionsFilterOperator =
  typeof EvaluationRuleArrayOptionsFilterOperatorSchema.infer

export const EvaluationRuleBooleanFilterOperatorSchema = type("'=' | '<>'").configure({
  ref: 'EvaluationRuleBooleanFilterOperator',
})

export type EvaluationRuleBooleanFilterOperator =
  typeof EvaluationRuleBooleanFilterOperatorSchema.infer

export const EvaluationRuleNullFilterOperatorSchema = type("'is null' | 'is not null'").configure({
  ref: 'EvaluationRuleNullFilterOperator',
})

export type EvaluationRuleNullFilterOperator = typeof EvaluationRuleNullFilterOperatorSchema.infer

export const DateTimeEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleNumberFilterOperatorSchema.describe(
    'Comparison operator for datetime values.',
  ),
  value: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime value to compare against.'),
}).configure({ ref: 'DateTimeEvaluationRuleFilter' })

export type DateTimeEvaluationRuleFilter = typeof DateTimeEvaluationRuleFilterSchema.infer

export const StringEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleStringFilterOperatorSchema,
  value: 'string',
}).configure({ ref: 'StringEvaluationRuleFilter' })

export type StringEvaluationRuleFilter = typeof StringEvaluationRuleFilterSchema.infer

export const NumberEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: 'number',
}).configure({ ref: 'NumberEvaluationRuleFilter' })

export type NumberEvaluationRuleFilter = typeof NumberEvaluationRuleFilterSchema.infer

export const StringOptionsEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: type('string[]').describe('One or more allowed string values.'),
}).configure({ ref: 'StringOptionsEvaluationRuleFilter' })

export type StringOptionsEvaluationRuleFilter = typeof StringOptionsEvaluationRuleFilterSchema.infer

export const ArrayOptionsEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleArrayOptionsFilterOperatorSchema,
  value: type('string[]').describe('One or more array elements to match.'),
}).configure({ ref: 'ArrayOptionsEvaluationRuleFilter' })

export type ArrayOptionsEvaluationRuleFilter = typeof ArrayOptionsEvaluationRuleFilterSchema.infer

export const StringObjectEvaluationRuleFilterSchema = type({
  column: type('string').describe(
    'Object-valued column to filter on. Currently only `metadata` is supported.',
  ),
  key: type('string').describe('Top-level key inside the object-valued column to filter on.'),
  operator: EvaluationRuleStringObjectFilterOperatorSchema.describe(
    'Use `is set` / `is not set` to filter on key presence.',
  ),
  value: type('string').describe(
    'Value to compare against. Ignored for `is set` / `is not set`; send `""`.',
  ),
}).configure({ ref: 'StringObjectEvaluationRuleFilter' })

export type StringObjectEvaluationRuleFilter = typeof StringObjectEvaluationRuleFilterSchema.infer

export const NumberObjectEvaluationRuleFilterSchema = type({
  column: type('string').describe('Object-valued column to filter on.'),
  key: type('string').describe('Key inside the object-valued column to filter on.'),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: 'number',
}).configure({ ref: 'NumberObjectEvaluationRuleFilter' })

export type NumberObjectEvaluationRuleFilter = typeof NumberObjectEvaluationRuleFilterSchema.infer

export const CategoryOptionsEvaluationRuleFilterSchema = type({
  column: type('string').describe('Object-valued column to filter on.'),
  key: type('string').describe('Key inside the object-valued column to filter on.'),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: 'string[]',
}).configure({ ref: 'CategoryOptionsEvaluationRuleFilter' })

export type CategoryOptionsEvaluationRuleFilter =
  typeof CategoryOptionsEvaluationRuleFilterSchema.infer

export const BooleanEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleBooleanFilterOperatorSchema,
  value: 'boolean',
}).configure({ ref: 'BooleanEvaluationRuleFilter' })

export type BooleanEvaluationRuleFilter = typeof BooleanEvaluationRuleFilterSchema.infer

export const NullEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on, for example `parentObservationId`.'),
  operator: EvaluationRuleNullFilterOperatorSchema,
  value: type("''").describe(
    'Empty-string placeholder. Can be omitted on servers newer than v4.78.0.',
  ),
}).configure({ ref: 'NullEvaluationRuleFilter' })

export type NullEvaluationRuleFilter = typeof NullEvaluationRuleFilterSchema.infer

export const PromptVariableMappingInputSchema = type({
  variable: type('string').describe(
    'Prompt variable name without braces.\n\nExample: for the prompt `Judge {{input}} against {{output}}`, use `input` and `output`.',
  ),
  source: PromptVariableMappingSourceSchema.describe(
    'Source field that should populate the prompt variable.\n\nAvailable sources are `input`, `output`, `metadata`, `tool_calls`, `expected_output`, and `experiment_item_metadata`.',
  ),
  'jsonPath?': type('string | null').describe(
    'Optional JSONPath selector applied to the selected source before it is passed to the evaluator prompt.\n\nRequirements:\n- Must start with `$`\n- Must be a syntactically valid JSONPath expression\n- Most useful with `source=metadata`',
  ),
})
  .describe(
    'Connects one prompt variable to data from an observation or experiment.\n\nManual mappings are used for `llm_as_judge` evaluators. `code` evaluators use a fixed runtime mapping managed by Langfuse.\n\nHow to build a valid mapping list:\n1. Create the evaluator or fetch it with `GET /evaluators/{id}`.\n2. Read the evaluator `variables` array.\n3. Add exactly one mapping object for each variable in that array.\n4. Use the variable name exactly as returned, without braces such as `{{` or `}}`.\n5. Choose the source field that should populate the variable.\n\n`jsonPath` is optional. Use it only when the selected source is a JSON object and you want to extract one nested field before inserting it into the evaluator prompt.\n\nInvalid, missing, or duplicate mappings return a validation error. Malformed JSONPath expressions are also rejected.',
  )
  .configure({ ref: 'PromptVariableMappingInput' })

export type PromptVariableMappingInput = typeof PromptVariableMappingInputSchema.infer

export const PromptVariableMappingReadSchema = type({
  variable: type('string').describe('Prompt variable name without braces.'),
  source: type('string | null').describe(
    'Stored source field populating the variable, or `null` when the mapping is incomplete.',
  ),
  'jsonPath?': type('string | null').describe(
    'Optional JSONPath selector applied to the selected source.',
  ),
})
  .describe(
    'Connects one prompt variable to source data.\n\n`source` is `null` when the mapping is incomplete.',
  )
  .configure({ ref: 'PromptVariableMappingRead' })

export type PromptVariableMappingRead = typeof PromptVariableMappingReadSchema.infer

export const LegacyEvaluationObjectSchema = type(
  "'trace' | 'span' | 'generation' | 'event' | 'agent' | 'tool' | 'chain' | 'retriever' | 'evaluator' | 'embedding' | 'guardrail' | 'dataset_item'",
)
  .describe(
    '**Deprecated:** Legacy Langfuse object kind used by trace and dataset evaluation rules.',
  )
  .configure({ ref: 'LegacyEvaluationObject' })

export type LegacyEvaluationObject = typeof LegacyEvaluationObjectSchema.infer

export const LegacyPromptVariableMappingSchema = type({
  mappingType: type("'legacy'").describe('Explicitly marks this as a legacy mapping.'),
  variable: type('string').describe('Prompt variable name without braces.'),
  langfuseObject: LegacyEvaluationObjectSchema.describe(
    'Legacy object kind selected as the mapping source.',
  ),
  objectName: type('string | null').describe(
    'Observation name to match, or `null` when `langfuseObject` is `trace` or `dataset_item`.',
  ),
  source: type('string').describe('Field selected from the legacy object.'),
  'jsonPath?': type('string | null').describe(
    'Optional JSONPath selector applied to the selected field.',
  ),
})
  .describe(
    '**Deprecated:** Connects one prompt variable to data from a legacy trace or dataset evaluation rule.\n\n`langfuseObject` selects the object kind. `objectName` separately selects a named observation and is `null` for trace and dataset-item mappings.',
  )
  .configure({ ref: 'LegacyPromptVariableMapping' })

export type LegacyPromptVariableMapping = typeof LegacyPromptVariableMappingSchema.infer

export const PromptVariableMappingSchema = type(PromptVariableMappingReadSchema)
  .or(LegacyPromptVariableMappingSchema)
  .describe('Connects one prompt variable to source data.')
  .configure({ ref: 'PromptVariableMapping' })

export type PromptVariableMapping = typeof PromptVariableMappingSchema.infer

export const EvaluationRuleFilterSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type({ 'type?': "'datetime'" })).and(DateTimeEvaluationRuleFilterSchema),
                ).or(type(type({ 'type?': "'string'" })).and(StringEvaluationRuleFilterSchema)),
              ).or(type(type({ 'type?': "'number'" })).and(NumberEvaluationRuleFilterSchema)),
            ).or(
              type(type({ 'type?': "'stringOptions'" })).and(
                StringOptionsEvaluationRuleFilterSchema,
              ),
            ),
          ).or(
            type(type({ 'type?': "'categoryOptions'" })).and(
              CategoryOptionsEvaluationRuleFilterSchema,
            ),
          ),
        ).or(type(type({ 'type?': "'arrayOptions'" })).and(ArrayOptionsEvaluationRuleFilterSchema)),
      ).or(type(type({ 'type?': "'stringObject'" })).and(StringObjectEvaluationRuleFilterSchema)),
    ).or(type(type({ 'type?': "'numberObject'" })).and(NumberObjectEvaluationRuleFilterSchema)),
  ).or(type(type({ 'type?': "'boolean'" })).and(BooleanEvaluationRuleFilterSchema)),
)
  .or(type(type({ 'type?': "'null'" })).and(NullEvaluationRuleFilterSchema))
  .describe(
    'One filter condition used to decide whether a live-ingested observation should be evaluated.\n\nAll filters must be satisfied for the rule to run. Experiment scope is expressed with filters rather than a separate target field:\n- `isExperimentItemRootSpan = true` limits execution to experiment item roots.\n- `datasetId` limits execution to experiments for the selected datasets. Use dataset IDs from `GET /api/public/v2/datasets`.\n\nPick the filter `type` first, as it determines the required fields and value shape. Use `key` only for object filters such as `metadata`.\n\nOperator quick reference by filter `type`:\n- `string`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`\n- `number`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `datetime`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `stringOptions`: `any of`, `none of`\n- `arrayOptions`: `any of`, `none of`, `all of`\n- `stringObject`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set` (use `is set` / `is not set` for key presence; an empty value for `contains`, `starts with`, or `ends with` is treated as `is set`)\n- `boolean`: `"="`, `"<>"`\n- `null`: `is null`, `is not null`\n\nSupported columns. Each column accepts exactly one filter `type`; sending a column with a different `type` is rejected with `400`.\n- `type`: `stringOptions`, values `SPAN`, `EVENT`, `GENERATION`, `AGENT`, `TOOL`, `CHAIN`, `RETRIEVER`, `EVALUATOR`, `EMBEDDING`, `GUARDRAIL`\n- `name`: `stringOptions`\n- `environment`: `stringOptions`\n- `level`: `stringOptions`, values `DEBUG`, `DEFAULT`, `WARNING`, `ERROR`\n- `version`: `string`\n- `traceName`: `stringOptions`\n- `userId`: `string`\n- `sessionId`: `string`\n- `tags`: `arrayOptions`\n- `metadata`: `stringObject`, requires `key`\n- `isRootObservation`: `boolean`; true when the observation has no parent or is explicitly marked as an application root\n- `parentObservationId`: `null`\n- `experimentId`: `stringOptions`\n- `isExperimentItemRootSpan`: `boolean`\n- `calledToolNames`: `arrayOptions`\n- `toolCalls`: `number`, the number of tool calls on the observation\n- `datasetId`: `stringOptions`. Use dataset `id` values from `GET /api/public/v2/datasets`, not dataset names.',
  )
  .configure({ ref: 'EvaluationRuleFilter' })

export type EvaluationRuleFilter = typeof EvaluationRuleFilterSchema.infer

export const EvaluationRuleReadFilterBaseSchema = type({
  type: type('string').describe(
    'Stored filter type. This is not broken down into separate public response types.',
  ),
  column: 'string',
  operator: 'string',
  'value?': type('unknown | null').describe(
    'Stored filter value. Its shape depends on the filter type.',
  ),
})
  .describe('Stored filter returned verbatim by evaluation-rule read endpoints.')
  .configure({ ref: 'EvaluationRuleReadFilterBase' })

export type EvaluationRuleReadFilterBase = typeof EvaluationRuleReadFilterBaseSchema.infer

export const EvaluationRuleReadFilterWithKeySchema = EvaluationRuleReadFilterBaseSchema

export type EvaluationRuleReadFilterWithKey = typeof EvaluationRuleReadFilterWithKeySchema.infer

export const EvaluationRuleReadFilterSchema = type(EvaluationRuleReadFilterWithKeySchema)
  .or(EvaluationRuleReadFilterBaseSchema)
  .describe(
    'Filter returned verbatim by evaluation-rule read endpoints.\n\nFilters with a stored `key` use the keyed shape. All other filters use the base shape. Response filters are intentionally not broken down by their internal `type` value.',
  )
  .configure({ ref: 'EvaluationRuleReadFilter' })

export type EvaluationRuleReadFilter = typeof EvaluationRuleReadFilterSchema.infer

export const PublicApiErrorCodeSchema = type(
  "'authentication_failed' | 'access_denied' | 'invalid_request' | 'invalid_query' | 'invalid_body' | 'resource_not_found' | 'conflict' | 'rate_limited' | 'method_not_allowed' | 'internal_error'",
)
  .describe(
    'Stable machine-readable error code returned by the evaluators and evaluation-rules API.',
  )
  .configure({ ref: 'PublicApiErrorCode' })

export type PublicApiErrorCode = typeof PublicApiErrorCodeSchema.infer

export const PublicApiValidationIssueSchema = type({
  code: type('string').describe('Validator issue code.'),
  message: type('string').describe('Human-readable explanation.'),
  path: type('unknown[]').describe('Path to the invalid request field.'),
})
  .describe('One request validation issue.')
  .configure({ ref: 'PublicApiValidationIssue' })

export type PublicApiValidationIssue = typeof PublicApiValidationIssueSchema.infer

export const PublicApiErrorDetailsSchema = type({
  'issues?': type(type(PublicApiValidationIssueSchema).array())
    .or('null')
    .describe('Validation issues for an invalid request body or query.'),
  'retryAfterSeconds?': type('number.integer | null').describe(
    'Number of seconds to wait before retrying a rate-limited request.',
  ),
  'limit?': type('number.integer | null').describe('Rate-limit request allowance.'),
  'remaining?': type('number.integer | null').describe(
    'Remaining requests in the current rate-limit window.',
  ),
  'resetAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the current rate-limit window resets.'),
})
  .describe('Optional structured context for validation and rate-limit errors.')
  .configure({ ref: 'PublicApiErrorDetails' })

export type PublicApiErrorDetails = typeof PublicApiErrorDetailsSchema.infer

export const PublicApiErrorSchema = type({
  message: type('string').describe('Human-readable description of the failure.'),
  code: PublicApiErrorCodeSchema.describe('Stable machine-readable error code.'),
  'details?': type(PublicApiErrorDetailsSchema)
    .or('null')
    .describe('Optional structured validation or rate-limit context.'),
})
  .describe(
    'Standard error response for the stable evaluators and evaluation-rules API.\n\nUse the HTTP status for the broad failure class and `code` for programmatic handling. `details` is included when field-level validation or retry information is available.',
  )
  .configure({ ref: 'PublicApiError' })

export type PublicApiError = typeof PublicApiErrorSchema.infer

export const EvaluationRuleEvaluatorAssignmentInputSchema = type({
  evaluatorId: type('string').describe(
    "Stable evaluator identifier. The rule automatically uses that evaluator's latest version.",
  ),
  'variableMapping?': type(type(PromptVariableMappingInputSchema).array())
    .or('null')
    .describe(
      "Rule-specific prompt-variable mapping.\n\nSet to `null` or omit to inherit the evaluator's latest default mapping. Code evaluators use the fixed runtime mapping and should use `null`.",
    ),
}).configure({ ref: 'EvaluationRuleEvaluatorAssignmentInput' })

export type EvaluationRuleEvaluatorAssignmentInput =
  typeof EvaluationRuleEvaluatorAssignmentInputSchema.infer

export const EvaluatorAssignmentSchema = type({
  evaluatorId: type('string').describe(
    'Stable identifier of the evaluator associated with this rule.',
  ),
  variableMapping: type(type(PromptVariableMappingSchema).array())
    .or('null')
    .describe(
      "Stored rule-specific override, or `null` when the evaluator's latest default mapping is inherited. Legacy mappings are returned as an explicit `legacy` variant.",
    ),
}).configure({ ref: 'EvaluatorAssignment' })

export type EvaluatorAssignment = typeof EvaluatorAssignmentSchema.infer

export const CreatorSchema = type({
  id: type('string').describe('User identifier.'),
  name: type('string | null').describe('User name, or `null` when unavailable.'),
})
  .describe('User who created the resource, or `null` when no user can be resolved.')
  .configure({ ref: 'Creator' })

export type Creator = typeof CreatorSchema.infer

export const EvaluationRuleSchema = type({
  id: type('string').describe('Stable evaluation-rule identifier.'),
  name: type('string').describe(
    'Human-readable rule name. This is independent from evaluator names and does not need to be unique.',
  ),
  createdBy: type(CreatorSchema)
    .or('null')
    .describe('User who created this rule, or `null` when no user can be resolved.'),
  enabled: type('boolean').describe('Whether live execution is enabled for this rule.'),
  sampling: type('number').describe(
    'Fraction of matching observations that should be evaluated.\n\nMust be between `0` and `1`.\n- `1` evaluates every matching observation.\n- `0.25` evaluates approximately 25% of matching observations.',
  ),
  filter: type(EvaluationRuleReadFilterSchema)
    .array()
    .describe(
      'List of stored filter conditions returned verbatim. Filters with a `key` use the keyed response shape; all others use the base shape. These response shapes are not broken down by internal filter type. An empty list matches every incoming object.',
    ),
  evaluatorAssignments: type(EvaluatorAssignmentSchema)
    .array()
    .describe('Evaluators attached to this rule in deterministic assignment order.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the evaluation rule was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the evaluation rule was last updated.'),
})
  .describe(
    'Live evaluation rule for incoming observations.\n\nA rule determines which evaluators should be used, which observations should trigger scoring, how often scoring should run, and which observation fields should populate prompt variables.',
  )
  .configure({ ref: 'EvaluationRule' })

export type EvaluationRule = typeof EvaluationRuleSchema.infer

export const CreateEvaluationRuleRequestSchema = type({
  name: type('string').describe(
    'Human-readable rule name. Names are not identifiers and do not need to be unique.',
  ),
  enabled: type('boolean').describe(
    'Whether live execution should start immediately. Enabled rules require at least one evaluator assignment.',
  ),
  'sampling?': type('number | null').describe(
    'Fraction of matching observations to evaluate. Omit this field to use the default of `1`, which evaluates every match. `null` is not accepted.',
  ),
  'filter?': type(type(EvaluationRuleFilterSchema).array())
    .or('null')
    .describe(
      'Conditions used to select observations. Defaults to an empty list, which matches every incoming observation.',
    ),
  evaluatorAssignments: type(EvaluationRuleEvaluatorAssignmentInputSchema)
    .array()
    .describe(
      'Evaluators to attach to this rule. Disabled rules may use an empty list as a draft.',
    ),
}).configure({ ref: 'CreateEvaluationRuleRequest' })

export type CreateEvaluationRuleRequest = typeof CreateEvaluationRuleRequestSchema.infer

export const UpdateEvaluationRuleRequestSchema = type({
  'name?': type('string | null').describe('New human-readable rule name.'),
  'enabled?': type('boolean | null').describe('New desired live-execution state.'),
  'sampling?': type('number | null').describe(
    'New fraction of matching observations to evaluate. Omit to keep the current value.',
  ),
  'filter?': type(type(EvaluationRuleFilterSchema).array())
    .or('null')
    .describe(
      'Complete replacement filter list. An empty list matches every incoming observation.',
    ),
  'evaluatorAssignments?': type(type(EvaluationRuleEvaluatorAssignmentInputSchema).array())
    .or('null')
    .describe('Complete replacement assignment list. An empty list disables the rule.'),
})
  .describe('At least one field must be provided.')
  .configure({ ref: 'UpdateEvaluationRuleRequest' })

export type UpdateEvaluationRuleRequest = typeof UpdateEvaluationRuleRequestSchema.infer

export const UtilsCursorMetaResponseSchema = type({
  'cursor?': type('string | null').describe(
    'Opaque cursor for the next page. Omitted when there is no next page.',
  ),
})
  .describe('Metadata for cursor-based pagination.')
  .configure({ ref: 'utilsCursorMetaResponse' })

export type UtilsCursorMetaResponse = typeof UtilsCursorMetaResponseSchema.infer

export const CursorMetaSchema = UtilsCursorMetaResponseSchema.describe(
  'Cursor pagination metadata.',
).configure({ ref: 'CursorMeta' })

export type CursorMeta = typeof CursorMetaSchema.infer

export const EvaluationRulesPageSchema = type({
  data: type(EvaluationRuleSchema).array().describe('Evaluation rules for this page.'),
  meta: CursorMetaSchema.describe('Cursor pagination metadata.'),
}).configure({ ref: 'EvaluationRulesPage' })

export type EvaluationRulesPage = typeof EvaluationRulesPageSchema.infer

export const DeletedEvaluationRuleSchema = type({
  id: type('string').describe('Identifier of the deleted evaluation rule.'),
})
  .describe('Confirmation returned after successful evaluation-rule deletion.')
  .configure({ ref: 'DeletedEvaluationRule' })

export type DeletedEvaluationRule = typeof DeletedEvaluationRuleSchema.infer

export const EvaluatorModelConfigSchema = type({
  provider: type('string').describe(
    'Provider identifier, for example `openai` or `anthropic`.\n\nTo discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values.',
  ),
  model: type('string').describe(
    'Model identifier exposed by the provider, for example `gpt-4.1-mini`.',
  ),
})
  .describe(
    "Explicit model configuration for an evaluator.\n\nIf the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model.\nIf provided, the model must be available to the project when the evaluator or evaluation rule is enabled.",
  )
  .configure({ ref: 'EvaluatorModelConfig' })

export type EvaluatorModelConfig = typeof EvaluatorModelConfigSchema.infer

export const EvaluatorChatMessageRoleSchema = type("'system' | 'user' | 'assistant'")
  .describe('Role of an evaluator prompt message.')
  .configure({ ref: 'EvaluatorChatMessageRole' })

export type EvaluatorChatMessageRole = typeof EvaluatorChatMessageRoleSchema.infer

export const EvaluatorChatMessageSchema = type({
  role: EvaluatorChatMessageRoleSchema,
  content: type('string').describe(
    'Message content. Evaluator variables use `{{variable}}` syntax.',
  ),
})
  .describe('One chat message in an evaluator prompt.')
  .configure({ ref: 'EvaluatorChatMessage' })

export type EvaluatorChatMessage = typeof EvaluatorChatMessageSchema.infer

export const EvaluatorChatPromptSchema = type(EvaluatorChatMessageSchema)
  .array()
  .describe(
    'An ordered list of chat messages. A system message is only allowed as the first message.',
  )
  .configure({ ref: 'EvaluatorChatPrompt' })

export type EvaluatorChatPrompt = typeof EvaluatorChatPromptSchema.infer

export const EvaluatorChatPromptInputSchema = type('string')
  .or(EvaluatorChatPromptSchema)
  .describe('A user prompt string shortcut, or an ordered list of chat messages.')
  .configure({ ref: 'EvaluatorChatPromptInput' })

export type EvaluatorChatPromptInput = typeof EvaluatorChatPromptInputSchema.infer

export const EvaluatorVersionBaseSchema = type({
  id: type('string').describe('Stable identifier of this evaluator version.'),
  version: type('number.integer').describe('Monotonically increasing evaluator version number.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when this evaluator version was created.'),
  createdBy: type(CreatorSchema)
    .or('null')
    .describe('User who created this version, or `null` when no user can be resolved.'),
}).configure({ ref: 'EvaluatorVersionBase' })

export type EvaluatorVersionBase = typeof EvaluatorVersionBaseSchema.infer

export const LlmAsJudgeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type LlmAsJudgeEvaluatorVersion = typeof LlmAsJudgeEvaluatorVersionSchema.infer

export const CodeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type CodeEvaluatorVersion = typeof CodeEvaluatorVersionSchema.infer

export const DecisionModelEntrySchema = type('string | unknown | unknown[] | number | boolean')
  .describe(
    'Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions.',
  )
  .configure({ ref: 'DecisionModelEntry' })

export type DecisionModelEntry = typeof DecisionModelEntrySchema.infer

export const DecisionModelChoiceCriterionSchema = type({
  value: type('string').describe(
    'Answer value stored as the categorical score value. Must be unique within the question.',
  ),
  'description?': type(DecisionModelEntrySchema)
    .or('null')
    .describe('Optional description of when this answer applies.'),
})
  .describe('One allowed answer of a `choice` question.')
  .configure({ ref: 'DecisionModelChoiceCriterion' })

export type DecisionModelChoiceCriterion = typeof DecisionModelChoiceCriterionSchema.infer

export const DecisionModelScoreCriterionSchema = type({
  description: DecisionModelEntrySchema.describe('Description of this level.'),
})
  .describe('One level of a `score` question, ordered from lowest to highest.')
  .configure({ ref: 'DecisionModelScoreCriterion' })

export type DecisionModelScoreCriterion = typeof DecisionModelScoreCriterionSchema.infer

export const DecisionModelBooleanCriterionSchema = type({
  description: DecisionModelEntrySchema.describe('Description of when this answer applies.'),
})
  .describe('One answer of a `boolean` question.')
  .configure({ ref: 'DecisionModelBooleanCriterion' })

export type DecisionModelBooleanCriterion = typeof DecisionModelBooleanCriterionSchema.infer

export const DecisionModelBooleanCriteriaSchema = type({
  'true?': type(DecisionModelBooleanCriterionSchema)
    .or('null')
    .describe('When the statement is true.'),
  'false?': type(DecisionModelBooleanCriterionSchema)
    .or('null')
    .describe('When the statement is false.'),
})
  .describe(
    'Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies.',
  )
  .configure({ ref: 'DecisionModelBooleanCriteria' })

export type DecisionModelBooleanCriteria = typeof DecisionModelBooleanCriteriaSchema.infer

export const DecisionModelChoiceQuestionSchema = type({
  id: type('string').describe('Question identifier. Must be unique within the evaluator.'),
  scoreName: type('string').describe(
    'Name of the score this question produces. Must be unique within the evaluator.',
  ),
  instructions: DecisionModelEntrySchema.describe(
    'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  ),
  criteria: type(DecisionModelChoiceCriterionSchema)
    .array()
    .describe('The allowed answers. Between 2 and 255, with unique values.'),
})
  .describe('Pick one of a fixed list of options. Produces a categorical score.')
  .configure({ ref: 'DecisionModelChoiceQuestion' })

export type DecisionModelChoiceQuestion = typeof DecisionModelChoiceQuestionSchema.infer

export const DecisionModelScoreQuestionSchema = type({
  id: type('string').describe('Question identifier. Must be unique within the evaluator.'),
  scoreName: type('string').describe(
    'Name of the score this question produces. Must be unique within the evaluator.',
  ),
  instructions: DecisionModelEntrySchema.describe(
    'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  ),
  criteria: type(DecisionModelScoreCriterionSchema)
    .array()
    .describe('The levels of the scale. Between 2 and 10, ordered from lowest to highest.'),
})
  .describe('Rate on an ordered scale. Produces a numeric score.')
  .configure({ ref: 'DecisionModelScoreQuestion' })

export type DecisionModelScoreQuestion = typeof DecisionModelScoreQuestionSchema.infer

export const DecisionModelBooleanQuestionSchema = type({
  id: type('string').describe('Question identifier. Must be unique within the evaluator.'),
  scoreName: type('string').describe(
    'Name of the score this question produces. Must be unique within the evaluator.',
  ),
  instructions: DecisionModelEntrySchema.describe(
    'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  ),
  'criteria?': type(DecisionModelBooleanCriteriaSchema)
    .or('null')
    .describe('Optional descriptions of when the statement is true and when it is false.'),
})
  .describe(
    'Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true.',
  )
  .configure({ ref: 'DecisionModelBooleanQuestion' })

export type DecisionModelBooleanQuestion = typeof DecisionModelBooleanQuestionSchema.infer

export const DecisionModelQuestionSchema = type(
  type(type(type({ 'type?': "'choice'" })).and(DecisionModelChoiceQuestionSchema)).or(
    type(type({ 'type?': "'score'" })).and(DecisionModelScoreQuestionSchema),
  ),
)
  .or(type(type({ 'type?': "'boolean'" })).and(DecisionModelBooleanQuestionSchema))
  .describe(
    'One typed question answered by a decision-model evaluator. Each question produces one score.',
  )
  .configure({ ref: 'DecisionModelQuestion' })

export type DecisionModelQuestion = typeof DecisionModelQuestionSchema.infer

export const DecisionModelEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type DecisionModelEvaluatorVersion = typeof DecisionModelEvaluatorVersionSchema.infer

export const EvaluatorVersionSchema = type(
  type(type(type({ 'type?': "'llm_as_judge'" })).and(LlmAsJudgeEvaluatorVersionSchema)).or(
    type(type({ 'type?': "'code'" })).and(CodeEvaluatorVersionSchema),
  ),
)
  .or(type(type({ 'type?': "'decision_model'" })).and(DecisionModelEvaluatorVersionSchema))
  .configure({ ref: 'EvaluatorVersion' })

export type EvaluatorVersion = typeof EvaluatorVersionSchema.infer

export const EvaluationRuleAssignmentSchema = type({
  evaluationRuleId: type('string').describe('Stable identifier of the assigned evaluation rule.'),
  'variableMappingOverride?': type(type(PromptVariableMappingSchema).array())
    .or('null')
    .describe(
      "Rule-specific variable mapping override. Omitted when the evaluator's latest default mapping is inherited. Legacy mappings use the explicit `legacy` variant.",
    ),
})
  .describe('Evaluation-rule assignment associated with this evaluator.')
  .configure({ ref: 'EvaluationRuleAssignment' })

export type EvaluationRuleAssignment = typeof EvaluationRuleAssignmentSchema.infer

export const EvaluatorStatusSchema = type("'active' | 'paused'")
  .describe(
    'Effective evaluator runtime status.\n\n- `active`: the evaluator can run.\n- `paused`: Langfuse paused execution until the underlying issue is resolved.',
  )
  .configure({ ref: 'EvaluatorStatus' })

export type EvaluatorStatus = typeof EvaluatorStatusSchema.infer

export const EvaluatorBaseSchema = type({
  id: type('string').describe('Stable identifier of this evaluator across all versions.'),
  name: type('string').describe(
    'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  ),
  description: type('string | null').describe('Optional human-readable evaluator description.'),
  createdBy: type(CreatorSchema)
    .or('null')
    .describe('User who created this evaluator, or `null` when no user can be resolved.'),
  status: EvaluatorStatusSchema.describe(
    'Effective evaluator status after Langfuse validates its runtime configuration.',
  ),
  pausedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the evaluator was paused, otherwise `null`.'),
  pausedReason: type('string | null').describe(
    'Machine-readable reason when `status=paused`, otherwise `null`.',
  ),
  pausedMessage: type('string | null').describe(
    'Human-readable explanation when `status=paused`, otherwise `null`.',
  ),
  evaluationRuleAssignments: type(EvaluationRuleAssignmentSchema)
    .array()
    .describe(
      'All modern and legacy evaluation-rule assignments in newest-assignment-first order. Rule-specific mappings are exposed as `variableMappingOverride`; inherited defaults are omitted.',
    ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the evaluator was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the evaluator was last updated.'),
  versionId: type('string').describe('Stable identifier of the latest evaluator version.'),
  version: type('number.integer').describe(
    'Monotonically increasing latest evaluator version number.',
  ),
  versionCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the latest evaluator version was created.'),
  versionCreatedBy: type(CreatorSchema)
    .or('null')
    .describe(
      'User who created the latest evaluator version, or `null` when no user can be resolved.',
    ),
}).configure({ ref: 'EvaluatorBase' })

export type EvaluatorBase = typeof EvaluatorBaseSchema.infer

export const LlmAsJudgeEvaluatorSchema = EvaluatorBaseSchema

export type LlmAsJudgeEvaluator = typeof LlmAsJudgeEvaluatorSchema.infer

export const CodeEvaluatorSchema = EvaluatorBaseSchema

export type CodeEvaluator = typeof CodeEvaluatorSchema.infer

export const DecisionModelEvaluatorSchema = EvaluatorBaseSchema

export type DecisionModelEvaluator = typeof DecisionModelEvaluatorSchema.infer

export const EvaluatorSchema = type(
  type(type(type({ 'type?': "'llm_as_judge'" })).and(LlmAsJudgeEvaluatorSchema)).or(
    type(type({ 'type?': "'code'" })).and(CodeEvaluatorSchema),
  ),
)
  .or(type(type({ 'type?': "'decision_model'" })).and(DecisionModelEvaluatorSchema))
  .describe(
    'One evaluator that can be used for scoring.\n\nAn evaluator describes **how** to score data. Associated evaluation rules describe **which** live objects should be evaluated.',
  )
  .configure({ ref: 'Evaluator' })

export type Evaluator = typeof EvaluatorSchema.infer

export const CreateLlmAsJudgeEvaluatorRequestSchema = type({
  name: type('string').describe(
    'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  ),
  'description?': type('string | null').describe('Optional human-readable evaluator description.'),
  type: type("'llm_as_judge'").describe('Evaluator type.'),
  prompt: EvaluatorChatPromptInputSchema.describe(
    'User prompt string shortcut or an ordered list of chat messages.',
  ),
  'modelConfig?': type(EvaluatorModelConfigSchema)
    .or('null')
    .describe(
      "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
    ),
  'variableMapping?': type(type(PromptVariableMappingInputSchema).array())
    .or('null')
    .describe('Default prompt-variable mapping, or `null` when no default is configured.'),
  outputDefinition: EvaluatorOutputDefinitionSchema.describe(
    'Structured output schema returned by this evaluator. Do not include an internal persistence version.',
  ),
}).configure({ ref: 'CreateLlmAsJudgeEvaluatorRequest' })

export type CreateLlmAsJudgeEvaluatorRequest = typeof CreateLlmAsJudgeEvaluatorRequestSchema.infer

export const CreateCodeEvaluatorRequestSchema = type({
  name: type('string').describe(
    'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  ),
  'description?': type('string | null').describe('Optional human-readable evaluator description.'),
  type: type("'code'").describe('Evaluator type.'),
  sourceCode: type('string').describe('Source code executed for each matched observation.'),
  sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema.describe(
    'Runtime language used to execute the source code.',
  ),
}).configure({ ref: 'CreateCodeEvaluatorRequest' })

export type CreateCodeEvaluatorRequest = typeof CreateCodeEvaluatorRequestSchema.infer

export const CreateDecisionModelEvaluatorRequestSchema = type({
  name: type('string').describe(
    'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  ),
  'description?': type('string | null').describe('Optional human-readable evaluator description.'),
  type: type("'decision_model'").describe('Evaluator type.'),
  questions: type(DecisionModelQuestionSchema)
    .array()
    .describe('Between 1 and 50 typed questions. Question ids and score names must be unique.'),
  modelConfig: EvaluatorModelConfigSchema.describe(
    'Decision-model connection and model. Required.\n\nThe provider must be a decision-model connection of the project. Call `GET /api/public/llm-connections` to discover available providers.',
  ),
  variableMapping: type(PromptVariableMappingInputSchema)
    .array()
    .describe(
      'At least one mapping from observation data to a state key. Each `variable` is a state key that starts with a letter or underscore and contains only letters, digits, and underscores.',
    ),
}).configure({ ref: 'CreateDecisionModelEvaluatorRequest' })

export type CreateDecisionModelEvaluatorRequest =
  typeof CreateDecisionModelEvaluatorRequestSchema.infer

export const CreateEvaluatorRequestSchema = type(
  type(type(type({ 'type?': "'llm_as_judge'" })).and(CreateLlmAsJudgeEvaluatorRequestSchema)).or(
    type(type({ 'type?': "'code'" })).and(CreateCodeEvaluatorRequestSchema),
  ),
)
  .or(type(type({ 'type?': "'decision_model'" })).and(CreateDecisionModelEvaluatorRequestSchema))
  .describe(
    'Initial evaluator definition with metadata and definition fields at the same level. The returned evaluator starts at version `1`.',
  )
  .configure({ ref: 'CreateEvaluatorRequest' })

export type CreateEvaluatorRequest = typeof CreateEvaluatorRequestSchema.infer

export const UpdateEvaluatorMetadataRequestSchema = type({
  'name?': type('string | null').describe('New human-readable evaluator name.'),
  'description?': type('string | null').describe('New description. Set to `null` to clear it.'),
})
  .describe('Metadata-only update. At least one field must be provided.')
  .configure({ ref: 'UpdateEvaluatorMetadataRequest' })

export type UpdateEvaluatorMetadataRequest = typeof UpdateEvaluatorMetadataRequestSchema.infer

export const UpdateLlmAsJudgeEvaluatorRequestSchema = type({
  'name?': type('string | null').describe('New human-readable evaluator name.'),
  'description?': type('string | null').describe('New description. Set to `null` to clear it.'),
  type: type("'llm_as_judge'").describe(
    'Evaluator type. The type of an existing evaluator cannot change.',
  ),
  prompt: EvaluatorChatPromptInputSchema.describe(
    'Complete replacement user prompt string or an ordered list of chat messages.',
  ),
  'modelConfig?': type(EvaluatorModelConfigSchema)
    .or('null')
    .describe(
      "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
    ),
  'variableMapping?': type(type(PromptVariableMappingInputSchema).array())
    .or('null')
    .describe(
      'Complete replacement default variable mapping, or `null` when no default is configured.',
    ),
  outputDefinition: EvaluatorOutputDefinitionSchema.describe(
    'Complete replacement output schema. Do not include an internal persistence version.',
  ),
}).configure({ ref: 'UpdateLlmAsJudgeEvaluatorRequest' })

export type UpdateLlmAsJudgeEvaluatorRequest = typeof UpdateLlmAsJudgeEvaluatorRequestSchema.infer

export const UpdateCodeEvaluatorRequestSchema = type({
  'name?': type('string | null').describe('New human-readable evaluator name.'),
  'description?': type('string | null').describe('New description. Set to `null` to clear it.'),
  type: type("'code'").describe('Evaluator type. The type of an existing evaluator cannot change.'),
  sourceCode: type('string').describe('Complete replacement source code.'),
  sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema.describe(
    'Runtime language used to execute the source code.',
  ),
}).configure({ ref: 'UpdateCodeEvaluatorRequest' })

export type UpdateCodeEvaluatorRequest = typeof UpdateCodeEvaluatorRequestSchema.infer

export const UpdateDecisionModelEvaluatorRequestSchema = type({
  'name?': type('string | null').describe('New human-readable evaluator name.'),
  'description?': type('string | null').describe('New description. Set to `null` to clear it.'),
  type: type("'decision_model'").describe(
    'Evaluator type. The type of an existing evaluator cannot change.',
  ),
  questions: type(DecisionModelQuestionSchema)
    .array()
    .describe('Complete replacement list of typed questions.'),
  modelConfig: EvaluatorModelConfigSchema.describe(
    'Decision-model connection and model. Required.',
  ),
  variableMapping: type(PromptVariableMappingInputSchema)
    .array()
    .describe('Complete replacement mapping from observation data to state keys.'),
}).configure({ ref: 'UpdateDecisionModelEvaluatorRequest' })

export type UpdateDecisionModelEvaluatorRequest =
  typeof UpdateDecisionModelEvaluatorRequestSchema.infer

export const UpdateEvaluatorRequestSchema = type(
  type(type(UpdateEvaluatorMetadataRequestSchema).or(UpdateLlmAsJudgeEvaluatorRequestSchema)).or(
    UpdateCodeEvaluatorRequestSchema,
  ),
)
  .or(UpdateDecisionModelEvaluatorRequestSchema)
  .describe(
    'Metadata-only update or complete flattened definition replacement. At least one field must be provided.',
  )
  .configure({ ref: 'UpdateEvaluatorRequest' })

export type UpdateEvaluatorRequest = typeof UpdateEvaluatorRequestSchema.infer

export const EvaluatorsPageSchema = type({
  data: type(EvaluatorSchema).array().describe('Evaluators for this page.'),
  meta: CursorMetaSchema.describe('Cursor pagination metadata.'),
}).configure({ ref: 'EvaluatorsPage' })

export type EvaluatorsPage = typeof EvaluatorsPageSchema.infer

export const EvaluatorVersionsPageSchema = type({
  data: type(EvaluatorVersionSchema)
    .array()
    .describe('Evaluator versions for this page in newest-first order.'),
  meta: CursorMetaSchema.describe('Cursor pagination metadata.'),
}).configure({ ref: 'EvaluatorVersionsPage' })

export type EvaluatorVersionsPage = typeof EvaluatorVersionsPageSchema.infer

export const DeletedEvaluatorSchema = type({
  id: type('string').describe('Identifier of the deleted evaluator.'),
})
  .describe('Confirmation returned after successful evaluator deletion.')
  .configure({ ref: 'DeletedEvaluator' })

export type DeletedEvaluator = typeof DeletedEvaluatorSchema.infer

export const ScoreSubjectTraceV3Schema = type({
  id: type('string').describe('The trace ID.'),
}).configure({ ref: 'ScoreSubjectTraceV3' })

export type ScoreSubjectTraceV3 = typeof ScoreSubjectTraceV3Schema.infer

export const ScoreSubjectObservationV3Schema = type({
  id: type('string').describe('The observation ID.'),
  'traceId?': type('string | null').describe('The parent trace ID, if available.'),
}).configure({ ref: 'ScoreSubjectObservationV3' })

export type ScoreSubjectObservationV3 = typeof ScoreSubjectObservationV3Schema.infer

export const ScoreSubjectSessionV3Schema = type({
  id: type('string').describe('The session ID.'),
}).configure({ ref: 'ScoreSubjectSessionV3' })

export type ScoreSubjectSessionV3 = typeof ScoreSubjectSessionV3Schema.infer

export const ScoreSubjectExperimentV3Schema = type({
  id: type('string').describe('The dataset run ID (experiment ID).'),
}).configure({ ref: 'ScoreSubjectExperimentV3' })

export type ScoreSubjectExperimentV3 = typeof ScoreSubjectExperimentV3Schema.infer

export const ScoreSubjectV3Schema = type(
  type(
    type(type(type({ 'kind?': "'trace'" })).and(ScoreSubjectTraceV3Schema)).or(
      type(type({ 'kind?': "'observation'" })).and(ScoreSubjectObservationV3Schema),
    ),
  ).or(type(type({ 'kind?': "'session'" })).and(ScoreSubjectSessionV3Schema)),
)
  .or(type(type({ 'kind?': "'experiment'" })).and(ScoreSubjectExperimentV3Schema))
  .describe(
    'A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment.',
  )
  .configure({ ref: 'ScoreSubjectV3' })

export type ScoreSubjectV3 = typeof ScoreSubjectV3Schema.infer

export const BaseScoreV3Schema = type({
  id: 'string',
  projectId: 'string',
  name: 'string',
  source: ScoreSourceSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  environment: type('string').describe('The environment from which this score originated.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'comment?': type('string | null').describe(
    'Optional comment attached to the score. Present when "details" is included in the fields parameter.',
  ),
  'configId?': type('string | null').describe(
    'The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter.',
  ),
  'metadata?': type('unknown | null').describe(
    'Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter.',
  ),
  'authorUserId?': type('string | null').describe(
    'The user who created this score, if available. Present when "annotation" is included in the fields parameter.',
  ),
  'queueId?': type('string | null').describe(
    'The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter.',
  ),
  'subject?': type(ScoreSubjectV3Schema)
    .or('null')
    .describe(
      'The entity this score is attached to (trace, observation, session, or experiment). Present when "subject" is included in the fields parameter.',
    ),
}).configure({ ref: 'BaseScoreV3' })

export type BaseScoreV3 = typeof BaseScoreV3Schema.infer

export const NumericScoreV3Schema = BaseScoreV3Schema

export type NumericScoreV3 = typeof NumericScoreV3Schema.infer

export const BooleanScoreV3Schema = BaseScoreV3Schema

export type BooleanScoreV3 = typeof BooleanScoreV3Schema.infer

export const CategoricalScoreV3Schema = BaseScoreV3Schema

export type CategoricalScoreV3 = typeof CategoricalScoreV3Schema.infer

export const TextScoreV3Schema = BaseScoreV3Schema

export type TextScoreV3 = typeof TextScoreV3Schema.infer

export const CorrectionScoreV3Schema = BaseScoreV3Schema

export type CorrectionScoreV3 = typeof CorrectionScoreV3Schema.infer

export const ScoreV3Schema = type(
  type(
    type(
      type(type(type({ 'dataType?': "'NUMERIC'" })).and(NumericScoreV3Schema)).or(
        type(type({ 'dataType?': "'BOOLEAN'" })).and(BooleanScoreV3Schema),
      ),
    ).or(type(type({ 'dataType?': "'CATEGORICAL'" })).and(CategoricalScoreV3Schema)),
  ).or(type(type({ 'dataType?': "'TEXT'" })).and(TextScoreV3Schema)),
)
  .or(type(type({ 'dataType?': "'CORRECTION'" })).and(CorrectionScoreV3Schema))
  .configure({ ref: 'ScoreV3' })

export type ScoreV3 = typeof ScoreV3Schema.infer

export const ExperimentSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Start of the experiment, i.e. the earliest event within the\nrequested time range. Clipped to `fromStartTime` when the\nexperiment started before the requested range.',
  ),
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End of the experiment, i.e. the latest event end within the\nrequested time range.'),
  itemCount: type('number.integer').describe(
    'Number of experiment items within the requested time range.',
  ),
  datasetId: type('string | null').describe(
    'Null when the experiment is not associated with a dataset.',
  ),
  'metadata?': type('unknown | null').describe(
    'Included only when `fields=metadata` is requested.',
  ),
  'scores?': type(type(ScoreV3Schema).array())
    .or('null')
    .describe(
      'Included only when `fields=scores` is requested. Contains scores directly attached to the experiment.',
    ),
}).configure({ ref: 'Experiment' })

export type Experiment = typeof ExperimentSchema.infer

export const ExperimentsResponseMetaSchema = UtilsCursorMetaResponseSchema.describe(
  'Metadata for cursor-based pagination.',
).configure({ ref: 'ExperimentsResponseMeta' })

export type ExperimentsResponseMeta = typeof ExperimentsResponseMetaSchema.infer

export const ExperimentsResponseSchema = type({
  data: type(ExperimentSchema).array(),
  meta: ExperimentsResponseMetaSchema,
}).configure({ ref: 'ExperimentsResponse' })

export type ExperimentsResponse = typeof ExperimentsResponseSchema.infer

export const ExperimentItemSchema = type({
  id: 'string',
  traceId: 'string',
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  endTime: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  level: ObservationLevelSchema,
  environment: 'string',
  experimentId: 'string',
  experimentName: 'string',
  experimentItemId: 'string',
  'experimentDatasetId?': type('string | null').describe(
    'Included when `fields=dataset` is requested.',
  ),
  'experimentItemVersion?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Included when `fields=dataset` is requested.'),
  'input?': type('unknown | null').describe('Included when `fields=io` is requested.'),
  'output?': type('unknown | null').describe('Included when `fields=io` is requested.'),
  'expectedOutput?': type('unknown | null').describe('Included when `fields=io` is requested.'),
  'metadata?': type('unknown | null').describe('Included when `fields=metadata` is requested.'),
  'experimentItemMetadata?': type('unknown | null').describe(
    'Included when `fields=itemMetadata` is requested.',
  ),
  'experimentMetadata?': type('unknown | null').describe(
    'Included when `fields=experimentMetadata` is requested.',
  ),
  'experimentDescription?': type('string | null').describe(
    'Included when `fields=experimentMetadata` is requested.',
  ),
  'scores?': type(type(ScoreV3Schema).array())
    .or('null')
    .describe(
      'Included only when `fields=scores` is requested. Contains item and trace scores only; experiment-level scores are returned by the experiments endpoint.',
    ),
}).configure({ ref: 'ExperimentItem' })

export type ExperimentItem = typeof ExperimentItemSchema.infer

export const ExperimentItemsResponseSchema = type({
  data: type(ExperimentItemSchema).array(),
  meta: ExperimentsResponseMetaSchema,
}).configure({ ref: 'ExperimentItemsResponse' })

export type ExperimentItemsResponse = typeof ExperimentItemsResponseSchema.infer

export const FeedbackTargetTypeSchema = type(
  "'skill' | 'mcp-tool' | 'cli' | 'docs' | 'public-api' | 'other'",
).configure({ ref: 'FeedbackTargetType' })

export type FeedbackTargetType = typeof FeedbackTargetTypeSchema.infer

export const SubmitFeedbackRequestSchema = type({
  targetType: FeedbackTargetTypeSchema.describe('Category of the thing the feedback is about.'),
  target: type('string').describe(
    "The specific instance within targetType: the skill name, MCP tool name, CLI command, API endpoint path, or docs page path (e.g. 'queryMetrics', '/docs/mcp'). An identifier, not a sentence. Must be between 1 and 200 characters.",
  ),
  feedback: type('string').describe(
    'Concise feedback text approved by the user. Must be between 1 and 3000 characters.',
  ),
  'goal?': type('string | null').describe(
    'Optional user-approved goal or use case they were trying to achieve. Must be between 1 and 1500 characters when provided. Do not include secrets, customer data, trace payloads, or broad unrelated context.',
  ),
  'referenceUrl?': type('string | null').describe(
    'Optional HTTP(S) reference URL. Langfuse stores it as text for triage and does not fetch it.',
  ),
}).configure({ ref: 'SubmitFeedbackRequest' })

export type SubmitFeedbackRequest = typeof SubmitFeedbackRequestSchema.infer

export const SubmitFeedbackResponseSchema = type({
  id: type('string').describe('Correlation ID for the submitted feedback.'),
}).configure({ ref: 'SubmitFeedbackResponse' })

export type SubmitFeedbackResponse = typeof SubmitFeedbackResponseSchema.infer

export const HealthResponseSchema = type({
  version: type('string').describe('Langfuse server version'),
  status: 'string',
}).configure({ ref: 'HealthResponse' })

export type HealthResponse = typeof HealthResponseSchema.infer

export const LlmConnectionSchema = type({
  id: 'string',
  provider: type('string').describe(
    "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
  ),
  adapter: type('string').describe('The adapter used to interface with the LLM'),
  displaySecretKey: type('string').describe(
    'Masked version of the secret key for display purposes',
  ),
  'baseURL?': type('string | null').describe('Custom base URL for the LLM API'),
  customModels: type('string[]').describe(
    'List of custom model names available for this connection',
  ),
  withDefaultModels: type('boolean').describe('Whether to include default models for this adapter'),
  extraHeaderKeys: type('string[]').describe(
    'Keys of extra headers sent with requests (values excluded for security)',
  ),
  'config?': type('unknown | null').describe(
    'Adapter-specific configuration. Required for Bedrock (`{"region":"us-east-1"}`, optionally with `"customModelConfig"`), optional for OpenAI (`{"useResponsesApi":true}`), optional for VertexAI (`{"location":"us-central1"}`), not used by other adapters.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('LLM API connection configuration (secrets excluded)')
  .configure({ ref: 'LlmConnection' })

export type LlmConnection = typeof LlmConnectionSchema.infer

export const PaginatedLlmConnectionsSchema = type({
  data: type(LlmConnectionSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'PaginatedLlmConnections' })

export type PaginatedLlmConnections = typeof PaginatedLlmConnectionsSchema.infer

export const LlmAdapterSchema = type(
  "'anthropic' | 'openai' | 'azure' | 'bedrock' | 'google-vertex-ai' | 'google-ai-studio'",
).configure({ ref: 'LlmAdapter' })

export type LlmAdapter = typeof LlmAdapterSchema.infer

export const UpsertLlmConnectionRequestSchema = type({
  provider: type('string').describe(
    "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
  ),
  adapter: LlmAdapterSchema.describe('The adapter used to interface with the LLM'),
  secretKey: type('string').describe('Secret key for the LLM API.'),
  'baseURL?': type('string | null').describe('Custom base URL for the LLM API'),
  'customModels?': type('string[] | null').describe('List of custom model names'),
  'withDefaultModels?': type('boolean | null').describe(
    'Whether to include default models. Default is true.',
  ),
  'extraHeaders?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Extra headers to send with requests'),
  'config?': type('unknown | null').describe(
    'Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`)\n  Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile ARNs, whose id does not show that they run an Anthropic model.\n- **OpenAI**: Optional. If provided, must be `{"useResponsesApi": <boolean>}` to control whether Langfuse routes calls through OpenAI\'s Responses API. - **VertexAI**: Optional. If provided, must be `{"location": "<gcp-location>"}` (e.g., `{"location":"us-central1"}`) - **Other adapters**: Not supported. Omit this field or set to null.',
  ),
})
  .describe('Request to create or update an LLM connection (upsert)')
  .configure({ ref: 'UpsertLlmConnectionRequest' })

export type UpsertLlmConnectionRequest = typeof UpsertLlmConnectionRequestSchema.infer

export const DeleteLlmConnectionResponseSchema = type({ message: 'string' }).configure({
  ref: 'DeleteLlmConnectionResponse',
})

export type DeleteLlmConnectionResponse = typeof DeleteLlmConnectionResponseSchema.infer

export const GetMediaResponseSchema = type({
  mediaId: type('string').describe('The unique langfuse identifier of a media record'),
  contentType: type('string').describe('The MIME type of the media record'),
  contentLength: type('number.integer').describe('The size of the media record in bytes'),
  uploadedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the media record was uploaded'),
  url: type('string').describe('The download URL of the media record'),
  urlExpiry: type('string').describe('The expiry date and time of the media record download URL'),
}).configure({ ref: 'GetMediaResponse' })

export type GetMediaResponse = typeof GetMediaResponseSchema.infer

export const PatchMediaBodySchema = type({
  uploadedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the media record was uploaded'),
  uploadHttpStatus: type('number.integer').describe('The HTTP status code of the upload'),
  'uploadHttpError?': type('string | null').describe('The HTTP error message of the upload'),
  'uploadTimeMs?': type('number.integer | null').describe(
    'The time in milliseconds it took to upload the media record',
  ),
}).configure({ ref: 'PatchMediaBody' })

export type PatchMediaBody = typeof PatchMediaBodySchema.infer

export const MediaContentTypeSchema = type
  .enumerated(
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
  )
  .describe('The MIME type of the media record')
  .configure({ ref: 'MediaContentType' })

export type MediaContentType = typeof MediaContentTypeSchema.infer

export const GetMediaUploadUrlRequestSchema = type({
  'traceId?': type('string | null').describe(
    'The trace the media is associated with. Null for dataset item media uploads.',
  ),
  'observationId?': type('string | null').describe(
    'The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null.',
  ),
  'datasetId?': type('string | null').describe(
    'The dataset the media belongs to. Null for trace/observation media uploads.',
  ),
  'datasetItemId?': type('string | null').describe(
    'The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads.',
  ),
  contentType: MediaContentTypeSchema,
  contentLength: type('number.integer').describe('The size of the media record in bytes'),
  sha256Hash: type('string').describe('The SHA-256 hash of the media record'),
  field: type('string').describe(
    'The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item).',
  ),
})
  .describe(
    'Request a presigned media upload URL. Provide exactly one context: a trace (traceId, optionally observationId) or a dataset item (datasetId + datasetItemId). field is required and must match the chosen context.',
  )
  .configure({ ref: 'GetMediaUploadUrlRequest' })

export type GetMediaUploadUrlRequest = typeof GetMediaUploadUrlRequestSchema.infer

export const GetMediaUploadUrlResponseSchema = type({
  'uploadUrl?': type('string | null').describe(
    'The presigned upload URL. If the asset is already uploaded, this will be null',
  ),
  mediaId: type('string').describe('The unique langfuse identifier of a media record'),
}).configure({ ref: 'GetMediaUploadUrlResponse' })

export type GetMediaUploadUrlResponse = typeof GetMediaUploadUrlResponseSchema.infer

export const MetricsV2ResponseSchema = type({
  data: type('unknown[]').describe(
    'The metrics data. Each item in the list contains the metric values and dimensions requested in the query.\nFormat varies based on the query parameters.\nHistograms will return an array with [lower, upper, height] tuples.',
  ),
}).configure({ ref: 'MetricsV2Response' })

export type MetricsV2Response = typeof MetricsV2ResponseSchema.infer

export const ModelTokenizerIdSchema = type("'openai' | 'claude'")
  .describe(
    'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  )
  .configure({ ref: 'ModelTokenizerId' })

export type ModelTokenizerId = typeof ModelTokenizerIdSchema.infer

export const PaginatedModelsSchema = type({
  data: type(ModelSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'PaginatedModels' })

export type PaginatedModels = typeof PaginatedModelsSchema.infer

export const CreateModelRequestSchema = type({
  modelName: type('string').describe(
    'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
  ),
  matchPattern: type('string').describe(
    'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
  ),
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Apply only to generations which are newer than this ISO date.'),
  unit: ModelUsageUnitSchema.describe('Unit used by this model.'),
  'inputPrice?': type('number | null').describe(
    "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
  ),
  'outputPrice?': type('number | null').describe(
    "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
  ),
  'totalPrice?': type('number | null').describe(
    "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
  ),
  'pricingTiers?': type(type(PricingTierInputSchema).array())
    .or('null')
    .describe(
      'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
    ),
  'tokenizerId?': type(ModelTokenizerIdSchema)
    .or('null')
    .describe(
      'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
    ),
  'tokenizerConfig?': type('unknown | null').describe(
    'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  ),
}).configure({ ref: 'CreateModelRequest' })

export type CreateModelRequest = typeof CreateModelRequestSchema.infer

export const ObservationsV2MetaSchema = UtilsCursorMetaResponseSchema.describe(
  'Metadata for cursor-based pagination.',
).configure({ ref: 'ObservationsV2Meta' })

export type ObservationsV2Meta = typeof ObservationsV2MetaSchema.infer

export const ObservationsV2ResponseSchema = type({
  data: type(ObservationV2Schema)
    .array()
    .describe(
      'Array of observation objects. Fields included depend on the `fields` parameter in the request.',
    ),
  meta: ObservationsV2MetaSchema,
})
  .describe(
    'Response containing observations with field-group-based filtering and cursor-based pagination.\n\nThe `data` array contains observation objects with only the requested field groups included.\nUse the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer\nthan the requested `limit` items, or be empty, while a cursor is present. Continue until the\ncursor is absent.',
  )
  .configure({ ref: 'ObservationsV2Response' })

export type ObservationsV2Response = typeof ObservationsV2ResponseSchema.infer

export const OtelAttributeValueSchema = type({
  'stringValue?': type('string | null').describe('String value'),
  'intValue?': type('number.integer | null').describe('Integer value'),
  'doubleValue?': type('number | null').describe('Double value'),
  'boolValue?': type('boolean | null').describe('Boolean value'),
})
  .describe('Attribute value wrapper supporting different value types')
  .configure({ ref: 'OtelAttributeValue' })

export type OtelAttributeValue = typeof OtelAttributeValueSchema.infer

export const OtelAttributeSchema = type({
  'key?': type('string | null').describe(
    'Attribute key (e.g., "service.name", "langfuse.observation.type")',
  ),
  'value?': type(OtelAttributeValueSchema).or('null').describe('Attribute value'),
})
  .describe('Key-value attribute pair for resources, scopes, or spans')
  .configure({ ref: 'OtelAttribute' })

export type OtelAttribute = typeof OtelAttributeSchema.infer

export const OtelResourceSchema = type({
  'attributes?': type(type(OtelAttributeSchema).array())
    .or('null')
    .describe('Resource attributes like service.name, service.version, etc.'),
})
  .describe('Resource attributes identifying the source of telemetry')
  .configure({ ref: 'OtelResource' })

export type OtelResource = typeof OtelResourceSchema.infer

export const OtelScopeSchema = type({
  'name?': type('string | null').describe('Instrumentation scope name'),
  'version?': type('string | null').describe('Instrumentation scope version'),
  'attributes?': type(type(OtelAttributeSchema).array())
    .or('null')
    .describe('Additional scope attributes'),
})
  .describe('Instrumentation scope information')
  .configure({ ref: 'OtelScope' })

export type OtelScope = typeof OtelScopeSchema.infer

export const OtelSpanSchema = type({
  'traceId?': type('unknown | null').describe(
    'Trace ID (16 bytes, hex-encoded string in JSON or Buffer in binary)',
  ),
  'spanId?': type('unknown | null').describe(
    'Span ID (8 bytes, hex-encoded string in JSON or Buffer in binary)',
  ),
  'parentSpanId?': type('unknown | null').describe('Parent span ID if this is a child span'),
  'name?': type('string | null').describe('Span name describing the operation'),
  'kind?': type('number.integer | null').describe(
    'Span kind (1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER)',
  ),
  'startTimeUnixNano?': type('unknown | null').describe(
    'Start time in nanoseconds since Unix epoch',
  ),
  'endTimeUnixNano?': type('unknown | null').describe('End time in nanoseconds since Unix epoch'),
  'attributes?': type(type(OtelAttributeSchema).array())
    .or('null')
    .describe('Span attributes including Langfuse-specific attributes (langfuse.observation.*)'),
  'status?': type('unknown | null').describe('Span status object'),
})
  .describe('Individual span representing a unit of work or operation')
  .configure({ ref: 'OtelSpan' })

export type OtelSpan = typeof OtelSpanSchema.infer

export const OtelScopeSpanSchema = type({
  'scope?': type(OtelScopeSchema).or('null').describe('Instrumentation scope information'),
  'spans?': type(type(OtelSpanSchema).array()).or('null').describe('Array of spans'),
})
  .describe('Collection of spans from a single instrumentation scope')
  .configure({ ref: 'OtelScopeSpan' })

export type OtelScopeSpan = typeof OtelScopeSpanSchema.infer

export const OtelResourceSpanSchema = type({
  'resource?': type(OtelResourceSchema).or('null').describe('Resource information'),
  'scopeSpans?': type(type(OtelScopeSpanSchema).array())
    .or('null')
    .describe('Array of scope spans'),
})
  .describe('Represents a collection of spans from a single resource as per OTLP specification')
  .configure({ ref: 'OtelResourceSpan' })

export type OtelResourceSpan = typeof OtelResourceSpanSchema.infer

export const OtelTraceResponseSchema = type({})
  .describe('Response from trace export request. Empty object indicates success.')
  .configure({ ref: 'OtelTraceResponse' })

export type OtelTraceResponse = typeof OtelTraceResponseSchema.infer

export const OrganizationModelScopeFilterSchema = type(
  "'ORGANIZATION' | 'LANGFUSE' | 'ALL'",
).configure({ ref: 'OrganizationModelScopeFilter' })

export type OrganizationModelScopeFilter = typeof OrganizationModelScopeFilterSchema.infer

export const OrganizationModelSchema = type({
  id: 'string',
  scope: ModelScopeSchema.describe(
    "`ORGANIZATION` for the organization's own models, `LANGFUSE` for the read-only models Langfuse maintains. Never `PROJECT`.",
  ),
  modelName: type('string').describe('Name of the model. Unique within the organization.'),
  matchPattern: type('string').describe(
    'Postgres regex matched against the `model` of an observation.',
  ),
  pricingTiers: type(PricingTierSchema).array().describe('Pricing tiers, ordered by priority.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe(
    "Model definition used to calculate the USD cost of observations in the organization's projects.",
  )
  .configure({ ref: 'OrganizationModel' })

export type OrganizationModel = typeof OrganizationModelSchema.infer

export const PaginatedOrganizationModelsSchema = type({
  data: type(OrganizationModelSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'PaginatedOrganizationModels' })

export type PaginatedOrganizationModels = typeof PaginatedOrganizationModelsSchema.infer

export const UpsertOrganizationModelRequestSchema = type({
  modelName: type('string').describe(
    'Name of the model, at most 255 characters and not blank. Identifies the model to create or replace, matched exactly, including case and surrounding whitespace.',
  ),
  matchPattern: type('string').describe(
    'Postgres regex matched against the `model` of an observation, at most 1,000 characters. Anchor it, for example `(?i)^(openai/)?gpt-4o$`.',
  ),
  pricingTiers: type(PricingTierInputSchema)
    .array()
    .describe(
      'At most 50 tiers. Exactly one tier is the default, with `priority: 0` and no conditions; every other tier has at least one condition. Every tier prices the same usage keys as the default tier, at most 100 keys per tier.\n\nPrices are in USD per single unit of the usage key, for example `{"input": 0.0000027}` is $2.70 per million input tokens. Usage keys must match the usage-detail keys observations are ingested with; usage without a price for its key stays unpriced.',
    ),
})
  .describe(
    'The complete model definition. Unknown fields, including the legacy `inputPrice`, `outputPrice`, `totalPrice`, `unit`, `startDate`, `tokenizerId` and `tokenizerConfig`, are rejected.',
  )
  .configure({ ref: 'UpsertOrganizationModelRequest' })

export type UpsertOrganizationModelRequest = typeof UpsertOrganizationModelRequestSchema.infer

export const DeleteOrganizationModelResponseSchema = type({ message: 'string' }).configure({
  ref: 'DeleteOrganizationModelResponse',
})

export type DeleteOrganizationModelResponse = typeof DeleteOrganizationModelResponseSchema.infer

export const MembershipRoleSchema = type("'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER'").configure({
  ref: 'MembershipRole',
})

export type MembershipRole = typeof MembershipRoleSchema.infer

export const MembershipRequestSchema = type({
  userId: 'string',
  role: MembershipRoleSchema,
}).configure({ ref: 'MembershipRequest' })

export type MembershipRequest = typeof MembershipRequestSchema.infer

export const DeleteMembershipRequestSchema = type({ userId: 'string' }).configure({
  ref: 'DeleteMembershipRequest',
})

export type DeleteMembershipRequest = typeof DeleteMembershipRequestSchema.infer

export const MembershipResponseSchema = type({
  userId: 'string',
  role: MembershipRoleSchema,
  email: 'string',
  name: 'string',
}).configure({ ref: 'MembershipResponse' })

export type MembershipResponse = typeof MembershipResponseSchema.infer

export const MembershipDeletionResponseSchema = type({
  message: 'string',
  userId: 'string',
}).configure({ ref: 'MembershipDeletionResponse' })

export type MembershipDeletionResponse = typeof MembershipDeletionResponseSchema.infer

export const MembershipsResponseSchema = type({
  memberships: type(MembershipResponseSchema).array(),
}).configure({ ref: 'MembershipsResponse' })

export type MembershipsResponse = typeof MembershipsResponseSchema.infer

export const OrganizationProjectSchema = type({
  id: 'string',
  name: 'string',
  'metadata?': 'unknown | null',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'OrganizationProject' })

export type OrganizationProject = typeof OrganizationProjectSchema.infer

export const OrganizationProjectsResponseSchema = type({
  projects: type(OrganizationProjectSchema).array(),
}).configure({ ref: 'OrganizationProjectsResponse' })

export type OrganizationProjectsResponse = typeof OrganizationProjectsResponseSchema.infer

export const OrganizationApiKeySchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration timestamp. Null if the key does not expire.'),
  'lastUsedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': type('string | null').describe(
    'Name of the API key. Contains the same value as note; null if no name was provided.',
  ),
  'note?': type('string | null').describe(
    'Deprecated alias for name. Contains the same value as name.',
  ),
  publicKey: 'string',
  displaySecretKey: 'string',
}).configure({ ref: 'OrganizationApiKey' })

export type OrganizationApiKey = typeof OrganizationApiKeySchema.infer

export const OrganizationApiKeysResponseSchema = type({
  apiKeys: type(OrganizationApiKeySchema).array(),
}).configure({ ref: 'OrganizationApiKeysResponse' })

export type OrganizationApiKeysResponse = typeof OrganizationApiKeysResponseSchema.infer

export const OrganizationSchema = type({
  id: type('string').describe('The unique identifier of the organization'),
  name: type('string').describe('The name of the organization'),
}).configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const ProjectSchema = type({
  id: 'string',
  name: 'string',
  organization: OrganizationSchema.describe('The organization this project belongs to'),
  metadata: type('unknown').describe('Metadata for the project'),
  'retentionDays?': type('number.integer | null').describe(
    'Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured.',
  ),
}).configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const ProjectsSchema = type({ data: type(ProjectSchema).array() }).configure({
  ref: 'Projects',
})

export type Projects = typeof ProjectsSchema.infer

export const ProjectDeletionResponseSchema = type({
  success: 'boolean',
  message: 'string',
}).configure({ ref: 'ProjectDeletionResponse' })

export type ProjectDeletionResponse = typeof ProjectDeletionResponseSchema.infer

export const ApiKeySummarySchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration timestamp. Null if the key does not expire.'),
  'lastUsedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': type('string | null').describe(
    'Name of the API key. Contains the same value as note; null if no name was provided.',
  ),
  'note?': type('string | null').describe(
    'Deprecated alias for name. Contains the same value as name.',
  ),
  publicKey: 'string',
  displaySecretKey: 'string',
})
  .describe('Summary of an API key')
  .configure({ ref: 'ApiKeySummary' })

export type ApiKeySummary = typeof ApiKeySummarySchema.infer

export const ApiKeyListSchema = type({ apiKeys: type(ApiKeySummarySchema).array() })
  .describe('List of API keys for a project')
  .configure({ ref: 'ApiKeyList' })

export type ApiKeyList = typeof ApiKeyListSchema.infer

export const ApiKeyResponseSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration timestamp. Null if the key does not expire.'),
  publicKey: 'string',
  secretKey: 'string',
  displaySecretKey: 'string',
  'name?': type('string | null').describe(
    'Name of the API key. Contains the same value as note; null if no name was provided.',
  ),
  'note?': type('string | null').describe(
    'Deprecated alias for name. Contains the same value as name.',
  ),
})
  .describe('Response for API key creation')
  .configure({ ref: 'ApiKeyResponse' })

export type ApiKeyResponse = typeof ApiKeyResponseSchema.infer

export const ApiKeyDeletionResponseSchema = type({ success: 'boolean' })
  .describe('Response for API key deletion')
  .configure({ ref: 'ApiKeyDeletionResponse' })

export type ApiKeyDeletionResponse = typeof ApiKeyDeletionResponseSchema.infer

export const PromptTypeSchema = type("'chat' | 'text'").configure({ ref: 'PromptType' })

export type PromptType = typeof PromptTypeSchema.infer

export const PromptMetaSchema = type({
  name: 'string',
  type: PromptTypeSchema.describe('Indicates whether the prompt is a text or chat prompt.'),
  versions: 'number.integer[]',
  labels: 'string[]',
  tags: 'string[]',
  lastUpdatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastConfig: type('unknown').describe(
    'Config object of the most recent prompt version that matches the filters (if any are provided)',
  ),
}).configure({ ref: 'PromptMeta' })

export type PromptMeta = typeof PromptMetaSchema.infer

export const PromptMetaListResponseSchema = type({
  data: type(PromptMetaSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'PromptMetaListResponse' })

export type PromptMetaListResponse = typeof PromptMetaListResponseSchema.infer

export const PromptMetaListV3MetaSchema = UtilsCursorMetaResponseSchema

export type PromptMetaListV3Meta = typeof PromptMetaListV3MetaSchema.infer

export const PromptMetaV3Schema = type({
  name: 'string',
  type: PromptTypeSchema.describe('Indicates whether the latest version is a text or chat prompt.'),
  tags: type('string[]').describe('Tags of the prompt. Tags are shared across all versions.'),
  latestVersion: 'number.integer',
  latestVersionCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  productionVersion: type('number.integer | null').describe(
    'Version assigned the production label, or null when no version is assigned.',
  ),
  productionVersionCreatedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Creation time of the production version, or null when no version is assigned.'),
})
  .describe(
    'A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config.',
  )
  .configure({ ref: 'PromptMetaV3' })

export type PromptMetaV3 = typeof PromptMetaV3Schema.infer

export const PromptMetaListV3ResponseSchema = type({
  data: type(PromptMetaV3Schema).array(),
  meta: PromptMetaListV3MetaSchema,
}).configure({ ref: 'PromptMetaListV3Response' })

export type PromptMetaListV3Response = typeof PromptMetaListV3ResponseSchema.infer

export const ChatMessageTypeSchema = type("'chatmessage'").configure({ ref: 'ChatMessageType' })

export type ChatMessageType = typeof ChatMessageTypeSchema.infer

export const ChatMessageSchema = type({
  role: 'string',
  content: 'string',
  'type?': type(ChatMessageTypeSchema).or('null'),
}).configure({ ref: 'ChatMessage' })

export type ChatMessage = typeof ChatMessageSchema.infer

export const PlaceholderMessageTypeSchema = type("'placeholder'").configure({
  ref: 'PlaceholderMessageType',
})

export type PlaceholderMessageType = typeof PlaceholderMessageTypeSchema.infer

export const PlaceholderMessageSchema = type({
  name: 'string',
  'type?': type(PlaceholderMessageTypeSchema).or('null'),
}).configure({ ref: 'PlaceholderMessage' })

export type PlaceholderMessage = typeof PlaceholderMessageSchema.infer

export const ChatMessageWithPlaceholdersSchema = type(ChatMessageSchema)
  .or(PlaceholderMessageSchema)
  .configure({ ref: 'ChatMessageWithPlaceholders' })

export type ChatMessageWithPlaceholders = typeof ChatMessageWithPlaceholdersSchema.infer

export const CreateChatPromptTypeSchema = type("'chat'").configure({ ref: 'CreateChatPromptType' })

export type CreateChatPromptType = typeof CreateChatPromptTypeSchema.infer

export const CreateChatPromptRequestSchema = type({
  name: type('string').describe(
    'The full prompt name, including any folder path, with at most 255 characters.',
  ),
  prompt: type(ChatMessageWithPlaceholdersSchema).array(),
  'config?': 'unknown | null',
  type: CreateChatPromptTypeSchema,
  'labels?': type('string[] | null').describe('List of deployment labels of this prompt version.'),
  'tags?': type('string[] | null').describe(
    'List of tags to apply to all versions of this prompt.',
  ),
  'commitMessage?': type('string | null').describe('Commit message for this prompt version.'),
}).configure({ ref: 'CreateChatPromptRequest' })

export type CreateChatPromptRequest = typeof CreateChatPromptRequestSchema.infer

export const CreateTextPromptTypeSchema = type("'text'").configure({ ref: 'CreateTextPromptType' })

export type CreateTextPromptType = typeof CreateTextPromptTypeSchema.infer

export const CreateTextPromptRequestSchema = type({
  name: type('string').describe(
    'The full prompt name, including any folder path, with at most 255 characters.',
  ),
  prompt: 'string',
  'config?': 'unknown | null',
  'type?': type(CreateTextPromptTypeSchema).or('null'),
  'labels?': type('string[] | null').describe('List of deployment labels of this prompt version.'),
  'tags?': type('string[] | null').describe(
    'List of tags to apply to all versions of this prompt.',
  ),
  'commitMessage?': type('string | null').describe('Commit message for this prompt version.'),
}).configure({ ref: 'CreateTextPromptRequest' })

export type CreateTextPromptRequest = typeof CreateTextPromptRequestSchema.infer

export const CreatePromptRequestSchema = type(CreateChatPromptRequestSchema)
  .or(CreateTextPromptRequestSchema)
  .configure({ ref: 'CreatePromptRequest' })

export type CreatePromptRequest = typeof CreatePromptRequestSchema.infer

export const BasePromptSchema = type({
  name: 'string',
  version: 'number.integer',
  config: 'unknown',
  labels: type('string[]').describe('List of deployment labels of this prompt version.'),
  tags: type('string[]').describe(
    'List of tags. Used to filter via UI and API. The same across versions of a prompt.',
  ),
  'commitMessage?': type('string | null').describe('Commit message for this prompt version.'),
  'resolutionGraph?': type('unknown | null').describe(
    'The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used.',
  ),
}).configure({ ref: 'BasePrompt' })

export type BasePrompt = typeof BasePromptSchema.infer

export const ChatPromptSchema = BasePromptSchema

export type ChatPrompt = typeof ChatPromptSchema.infer

export const TextPromptSchema = BasePromptSchema

export type TextPrompt = typeof TextPromptSchema.infer

export const PromptSchema = type(type(type({ 'type?': "'chat'" })).and(ChatPromptSchema))
  .or(type(type({ 'type?': "'text'" })).and(TextPromptSchema))
  .configure({ ref: 'Prompt' })

export type Prompt = typeof PromptSchema.infer

export const ScimFeatureSupportSchema = type({ supported: 'boolean' }).configure({
  ref: 'ScimFeatureSupport',
})

export type ScimFeatureSupport = typeof ScimFeatureSupportSchema.infer

export const BulkConfigSchema = type({
  supported: 'boolean',
  maxOperations: 'number.integer',
  maxPayloadSize: 'number.integer',
}).configure({ ref: 'BulkConfig' })

export type BulkConfig = typeof BulkConfigSchema.infer

export const FilterConfigSchema = type({
  supported: 'boolean',
  maxResults: 'number.integer',
}).configure({ ref: 'FilterConfig' })

export type FilterConfig = typeof FilterConfigSchema.infer

export const AuthenticationSchemeSchema = type({
  name: 'string',
  description: 'string',
  specUri: 'string',
  type: 'string',
  primary: 'boolean',
}).configure({ ref: 'AuthenticationScheme' })

export type AuthenticationScheme = typeof AuthenticationSchemeSchema.infer

export const ResourceMetaSchema = type({ resourceType: 'string', location: 'string' }).configure({
  ref: 'ResourceMeta',
})

export type ResourceMeta = typeof ResourceMetaSchema.infer

export const ServiceProviderConfigSchema = type({
  schemas: 'string[]',
  documentationUri: 'string',
  patch: ScimFeatureSupportSchema,
  bulk: BulkConfigSchema,
  filter: FilterConfigSchema,
  changePassword: ScimFeatureSupportSchema,
  sort: ScimFeatureSupportSchema,
  etag: ScimFeatureSupportSchema,
  authenticationSchemes: type(AuthenticationSchemeSchema).array(),
  meta: ResourceMetaSchema,
}).configure({ ref: 'ServiceProviderConfig' })

export type ServiceProviderConfig = typeof ServiceProviderConfigSchema.infer

export const SchemaExtensionSchema = type({ schema: 'string', required: 'boolean' }).configure({
  ref: 'SchemaExtension',
})

export type SchemaExtension = typeof SchemaExtensionSchema.infer

export const ResourceTypeSchema = type({
  'schemas?': 'string[] | null',
  id: 'string',
  name: 'string',
  endpoint: 'string',
  description: 'string',
  schema: 'string',
  schemaExtensions: type(SchemaExtensionSchema).array(),
  meta: ResourceMetaSchema,
}).configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceTypesResponseSchema = type({
  schemas: 'string[]',
  totalResults: 'number.integer',
  Resources: type(ResourceTypeSchema).array(),
}).configure({ ref: 'ResourceTypesResponse' })

export type ResourceTypesResponse = typeof ResourceTypesResponseSchema.infer

export const SchemaResourceSchema = type({
  id: 'string',
  name: 'string',
  description: 'string',
  attributes: 'unknown[]',
  meta: ResourceMetaSchema,
}).configure({ ref: 'SchemaResource' })

export type SchemaResource = typeof SchemaResourceSchema.infer

export const SchemasResponseSchema = type({
  schemas: 'string[]',
  totalResults: 'number.integer',
  Resources: type(SchemaResourceSchema).array(),
}).configure({ ref: 'SchemasResponse' })

export type SchemasResponse = typeof SchemasResponseSchema.infer

export const ScimNameSchema = type({ 'formatted?': 'string | null' }).configure({ ref: 'ScimName' })

export type ScimName = typeof ScimNameSchema.infer

export const ScimEmailSchema = type({
  primary: 'boolean',
  value: 'string',
  type: 'string',
}).configure({ ref: 'ScimEmail' })

export type ScimEmail = typeof ScimEmailSchema.infer

export const UserMetaSchema = type({
  resourceType: 'string',
  'created?': 'string | null',
  'lastModified?': 'string | null',
}).configure({ ref: 'UserMeta' })

export type UserMeta = typeof UserMetaSchema.infer

export const ScimUserSchema = type({
  schemas: 'string[]',
  id: 'string',
  userName: 'string',
  name: ScimNameSchema,
  emails: type(ScimEmailSchema).array(),
  meta: UserMetaSchema,
}).configure({ ref: 'ScimUser' })

export type ScimUser = typeof ScimUserSchema.infer

export const ScimUsersListResponseSchema = type({
  schemas: 'string[]',
  totalResults: 'number.integer',
  startIndex: 'number.integer',
  itemsPerPage: 'number.integer',
  Resources: type(ScimUserSchema).array(),
}).configure({ ref: 'ScimUsersListResponse' })

export type ScimUsersListResponse = typeof ScimUsersListResponseSchema.infer

export const EmptyResponseSchema = type({})
  .describe('Empty response for 204 No Content responses')
  .configure({ ref: 'EmptyResponse' })

export type EmptyResponse = typeof EmptyResponseSchema.infer

export const ScoreConfigsSchema = type({
  data: type(ScoreConfigSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'ScoreConfigs' })

export type ScoreConfigs = typeof ScoreConfigsSchema.infer

export const CreateScoreConfigRequestSchema = type({
  name: type('string').describe(
    'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
  ),
  dataType: ScoreConfigDataTypeSchema,
  'categories?': type(type(ConfigCategorySchema).array())
    .or('null')
    .describe(
      'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
    ),
  'minValue?': type('number | null').describe(
    'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
  ),
  'maxValue?': type('number | null').describe(
    'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
  ),
  'description?': type('string | null').describe(
    'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
  ),
}).configure({ ref: 'CreateScoreConfigRequest' })

export type CreateScoreConfigRequest = typeof CreateScoreConfigRequestSchema.infer

export const UpdateScoreConfigRequestSchema = type({
  'isArchived?': type('boolean | null').describe(
    'The status of the score config showing if it is archived or not',
  ),
  'name?': type('string | null').describe(
    'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
  ),
  'categories?': type(type(ConfigCategorySchema).array())
    .or('null')
    .describe(
      'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
    ),
  'minValue?': type('number | null').describe(
    'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
  ),
  'maxValue?': type('number | null').describe(
    'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
  ),
  'description?': type('string | null').describe(
    'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
  ),
}).configure({ ref: 'UpdateScoreConfigRequest' })

export type UpdateScoreConfigRequest = typeof UpdateScoreConfigRequestSchema.infer

export const CreateScoreSourceSchema = type("'API' | 'ANNOTATION'")
  .describe(
    'Source values accepted when creating a score via the public REST API.\nEVAL is reserved for internal evaluator outputs and is intentionally not\nexposed here — use commons.ScoreSource when reading scores.',
  )
  .configure({ ref: 'CreateScoreSource' })

export type CreateScoreSource = typeof CreateScoreSourceSchema.infer

export const CreateScoreRequestSchema = type({
  'id?': 'string | null',
  'traceId?': 'string | null',
  'sessionId?': 'string | null',
  'observationId?': 'string | null',
  'datasetRunId?': 'string | null',
  name: 'string',
  value: CreateScoreValueSchema.describe(
    'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
  ),
  'comment?': 'string | null',
  'metadata?': 'unknown | null',
  'environment?': type('string | null').describe(
    "The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
  ),
  'queueId?': type('string | null').describe(
    'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
  ),
  'dataType?': type(ScoreDataTypeSchema)
    .or('null')
    .describe(
      'The data type of the score. When passing a configId this field is inferred. Otherwise, this field must be passed or will default to numeric.',
    ),
  'configId?': type('string | null').describe(
    'Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated.',
  ),
  'source?': type(CreateScoreSourceSchema)
    .or('null')
    .describe(
      'The source of the score. Defaults to API. Set to ANNOTATION to prefill scores (e.g. from an LLM) for a human reviewer to verify in an annotation queue. When source is ANNOTATION, a configId is required unless dataType is CORRECTION. EVAL is reserved for internal evaluator outputs and is not accepted on this endpoint.',
    ),
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp.',
    ),
}).configure({ ref: 'CreateScoreRequest' })

export type CreateScoreRequest = typeof CreateScoreRequestSchema.infer

export const CreateScoresRequestSchema = type(CreateScoreRequestSchema)
  .array()
  .configure({ ref: 'CreateScoresRequest' })

export type CreateScoresRequest = typeof CreateScoresRequestSchema.infer

export const CreateScoreBatchErrorSchema = type({ message: 'string' }).configure({
  ref: 'CreateScoreBatchError',
})

export type CreateScoreBatchError = typeof CreateScoreBatchErrorSchema.infer

export const CreateScoreBatchResultsSchema = type({
  accepted: 'number.integer',
  rejected: 'number.integer',
  errors: type(CreateScoreBatchErrorSchema).array(),
})
  .describe('Acceptance counts and errors (HTTP 207).')
  .configure({ ref: 'CreateScoreBatchResults' })

export type CreateScoreBatchResults = typeof CreateScoreBatchResultsSchema.infer

export const CreateScoreBatchResponseSchema = type({ message: "'Accepted'" })
  .describe('Batch accepted (HTTP 202).')
  .configure({ ref: 'CreateScoreBatchResponse' })

export type CreateScoreBatchResponse = typeof CreateScoreBatchResponseSchema.infer

export const CreateScoresResponseSchema = type(CreateScoreBatchResultsSchema)
  .or(CreateScoreBatchResponseSchema)
  .configure({ ref: 'CreateScoresResponse' })

export type CreateScoresResponse = typeof CreateScoresResponseSchema.infer

export const GetScoresV3MetaSchema = UtilsCursorMetaResponseSchema

export type GetScoresV3Meta = typeof GetScoresV3MetaSchema.infer

export const GetScoresV3ResponseSchema = type({
  data: type(ScoreV3Schema).array(),
  meta: GetScoresV3MetaSchema,
}).configure({ ref: 'GetScoresV3Response' })

export type GetScoresV3Response = typeof GetScoresV3ResponseSchema.infer

export const ScoreBodySchema = type({
  'id?': 'string | null',
  'traceId?': 'string | null',
  'sessionId?': 'string | null',
  'observationId?': 'string | null',
  'datasetRunId?': 'string | null',
  name: type('string').describe(
    'The name of the score. Always overrides "output" for correction scores.',
  ),
  'environment?': 'string | null',
  'queueId?': type('string | null').describe(
    'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
  ),
  value: CreateScoreValueSchema.describe(
    'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
  ),
  'comment?': 'string | null',
  'metadata?': 'unknown | null',
  'dataType?': type(ScoreDataTypeSchema)
    .or('null')
    .describe(
      "When set, must match the score value's type. If not set, will be inferred from the score value or config",
    ),
  'configId?': type('string | null').describe(
    "Reference a score config on a score. When set, the score name must equal the config name and scores must comply with the config's range and data type. For categorical scores, the value must map to a config category. Numeric scores might be constrained by the score config's max and min values",
  ),
}).configure({ ref: 'ScoreBody' })

export type ScoreBody = typeof ScoreBodySchema.infer

export const SkillMetaSchema = type({
  name: 'string',
  description: 'string',
  tags: 'string[]',
  latestVersion: 'number.integer',
  latestVersionCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  latestVersionLastUpdatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  productionVersion: type('number.integer | null').describe(
    'Version assigned the production label, or null when no version is assigned.',
  ),
}).configure({ ref: 'SkillMeta' })

export type SkillMeta = typeof SkillMetaSchema.infer

export const SkillListPaginationSchema = UtilsMetaResponseSchema

export type SkillListPagination = typeof SkillListPaginationSchema.infer

export const SkillMetaListResponseSchema = type({
  data: type(SkillMetaSchema).array(),
  meta: SkillListPaginationSchema,
}).configure({ ref: 'SkillMetaListResponse' })

export type SkillMetaListResponse = typeof SkillMetaListResponseSchema.infer

export const SkillVersionFileInputSchema = type({
  path: 'string',
  content: type('string').describe(
    'UTF-8 text content. The server computes the hash and byte length.',
  ),
}).configure({ ref: 'SkillVersionFileInput' })

export type SkillVersionFileInput = typeof SkillVersionFileInputSchema.infer

export const SkillVersionFileReferenceSchema = type({
  path: 'string',
  sha256Hash: type('string').describe(
    'Canonical base64-encoded SHA-256 from a skill file manifest. The content must already exist in this project.',
  ),
}).configure({ ref: 'SkillVersionFileReference' })

export type SkillVersionFileReference = typeof SkillVersionFileReferenceSchema.infer

export const SkillVersionFileCreateInputSchema = type(SkillVersionFileInputSchema)
  .or(SkillVersionFileReferenceSchema)
  .describe('Provide exactly one of content or sha256Hash for each path.')
  .configure({ ref: 'SkillVersionFileCreateInput' })

export type SkillVersionFileCreateInput = typeof SkillVersionFileCreateInputSchema.infer

export const CreateSkillVersionRequestSchema = type({
  files: type(SkillVersionFileCreateInputSchema).array(),
  'commitMessage?': 'string | null',
}).configure({ ref: 'CreateSkillVersionRequest' })

export type CreateSkillVersionRequest = typeof CreateSkillVersionRequestSchema.infer

export const SkillFileSchema = type({
  id: 'string',
  path: 'string',
  blobId: 'string',
  sha256Hash: 'string',
  contentType: 'string',
  contentLength: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type('string | null').describe(
    'UTF-8 text content, included when fetching a skill with includeContent enabled.',
  ),
}).configure({ ref: 'SkillFile' })

export type SkillFile = typeof SkillFileSchema.infer

export const SkillFileContentSchema = type({ sha256Hash: 'string', content: 'string' }).configure({
  ref: 'SkillFileContent',
})

export type SkillFileContent = typeof SkillFileContentSchema.infer

export const SkillFileContentsResponseSchema = type({
  data: type(SkillFileContentSchema).array(),
}).configure({ ref: 'SkillFileContentsResponse' })

export type SkillFileContentsResponse = typeof SkillFileContentsResponseSchema.infer

export const SkillVersionSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  projectId: 'string',
  createdBy: 'string',
  name: 'string',
  description: 'string',
  frontmatter: 'unknown',
  version: 'number.integer',
  tags: 'string[]',
  labels: 'string[]',
  commitMessage: 'string | null',
  files: type(SkillFileSchema).array(),
}).configure({ ref: 'SkillVersion' })

export type SkillVersion = typeof SkillVersionSchema.infer

export const UpdateSkillRequestSchema = type({
  tags: type('string[]').describe(
    'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
  ),
}).configure({ ref: 'UpdateSkillRequest' })

export type UpdateSkillRequest = typeof UpdateSkillRequestSchema.infer

export const UpdateSkillLabelsRequestSchema = type({ labels: 'string[]' }).configure({
  ref: 'UpdateSkillLabelsRequest',
})

export type UpdateSkillLabelsRequest = typeof UpdateSkillLabelsRequestSchema.infer

export const DeleteSkillVersionResponseSchema = type({ deleted: 'boolean' }).configure({
  ref: 'DeleteSkillVersionResponse',
})

export type DeleteSkillVersionResponse = typeof DeleteSkillVersionResponseSchema.infer

export const DeleteTraceResponseSchema = type({ message: 'string' }).configure({
  ref: 'DeleteTraceResponse',
})

export type DeleteTraceResponse = typeof DeleteTraceResponseSchema.infer

export const UnstableBillableUnitsGranularitySchema = type(
  "'hour' | 'day' | 'week' | 'month'",
).configure({ ref: 'unstableBillableUnitsGranularity' })

export type UnstableBillableUnitsGranularity = typeof UnstableBillableUnitsGranularitySchema.infer

export const UnstableBillableUnitsRowSchema = type({
  bucket: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of the UTC bucket.'),
  projectId: 'string',
  count: type('number.integer').describe('All billable units, the sum of the per-type counts.'),
  traces: 'number.integer',
  observations: 'number.integer',
  scores: 'number.integer',
  topicFacetSummaries: 'number.integer',
})
  .describe('Billable units of one project in one bucket.')
  .configure({ ref: 'unstableBillableUnitsRow' })

export type UnstableBillableUnitsRow = typeof UnstableBillableUnitsRowSchema.infer

export const UnstableBillableUnitsResponseSchema = type({
  data: type(UnstableBillableUnitsRowSchema).array(),
  'usageRecordedFrom?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When usage recording started on this deployment. Buckets before it show no usage. Null while nothing has been recorded, and on deployments that count the legacy tables.',
    ),
}).configure({ ref: 'unstableBillableUnitsResponse' })

export type UnstableBillableUnitsResponse = typeof UnstableBillableUnitsResponseSchema.infer

export const UnstableDashboardWidgetViewSchema = type(
  "'observations' | 'scores-numeric' | 'scores-boolean' | 'scores-categorical' | 'billable-units'",
).configure({ ref: 'unstableDashboardWidgetView' })

export type UnstableDashboardWidgetView = typeof UnstableDashboardWidgetViewSchema.infer

export const UnstableDashboardWidgetViewWithLegacySchema = type(
  "'observations' | 'scores-numeric' | 'scores-boolean' | 'scores-categorical' | 'billable-units' | 'traces'",
)
  .describe(
    'Widget data view. Responses may include the legacy `traces` value for\nwidgets created before this API existed.',
  )
  .configure({ ref: 'unstableDashboardWidgetViewWithLegacy' })

export type UnstableDashboardWidgetViewWithLegacy =
  typeof UnstableDashboardWidgetViewWithLegacySchema.infer

export const UnstableDashboardWidgetChartTypeSchema = type(
  "'LINE_TIME_SERIES' | 'AREA_TIME_SERIES' | 'BAR_TIME_SERIES' | 'HORIZONTAL_BAR' | 'VERTICAL_BAR' | 'PIE' | 'NUMBER' | 'HISTOGRAM' | 'PIVOT_TABLE'",
).configure({ ref: 'unstableDashboardWidgetChartType' })

export type UnstableDashboardWidgetChartType = typeof UnstableDashboardWidgetChartTypeSchema.infer

export const UnstableDashboardWidgetMetricAggregationSchema = type(
  "'sum' | 'avg' | 'count' | 'max' | 'min' | 'p50' | 'p75' | 'p90' | 'p95' | 'p99' | 'histogram' | 'uniq'",
).configure({ ref: 'unstableDashboardWidgetMetricAggregation' })

export type UnstableDashboardWidgetMetricAggregation =
  typeof UnstableDashboardWidgetMetricAggregationSchema.infer

export const UnstableDashboardWidgetDimensionSchema = type({ field: 'string' }).configure({
  ref: 'unstableDashboardWidgetDimension',
})

export type UnstableDashboardWidgetDimension = typeof UnstableDashboardWidgetDimensionSchema.infer

export const UnstableDashboardWidgetMetricSchema = type({
  measure: 'string',
  agg: UnstableDashboardWidgetMetricAggregationSchema,
}).configure({ ref: 'unstableDashboardWidgetMetric' })

export type UnstableDashboardWidgetMetric = typeof UnstableDashboardWidgetMetricSchema.infer

export const UnstableDashboardWidgetFilterSchema = type({
  column: 'string',
  operator: 'string',
  type: 'string',
  'value?': 'unknown | null',
  'key?': 'string | null',
})
  .describe(
    'A filter in Langfuse filter-state shape. The `value` shape and the\nallowed operators depend on `type`:\n\n| `type` | `value` | operators |\n|---|---|---|\n| `string` | string | `=`, `contains`, `does not contain`, `starts with`, `ends with` |\n| `number` | number | `=`, `>`, `<`, `>=`, `<=` |\n| `datetime` | ISO datetime string | `>`, `<`, `>=`, `<=` |\n| `boolean` | boolean | `=`, `<>` |\n| `null` | `""` (can be omitted on servers newer than v4.78.0) | `is null`, `is not null` |\n| `stringOptions` | list of strings | `any of`, `none of` |\n| `arrayOptions` | list of strings | `any of`, `none of`, `all of` |\n| `categoryOptions` | list of strings (requires `key`) | `any of`, `none of` |\n| `stringObject` | string (requires `key`, e.g. a metadata key) | same as `string` |\n| `numberObject` | number (requires `key`, e.g. a score name) | same as `number` |\n| `booleanObject` | boolean (requires `key`) | `=`, `<>` |',
  )
  .configure({ ref: 'unstableDashboardWidgetFilter' })

export type UnstableDashboardWidgetFilter = typeof UnstableDashboardWidgetFilterSchema.infer

export const UnstableDashboardWidgetSortOrderSchema = type("'ASC' | 'DESC'").configure({
  ref: 'unstableDashboardWidgetSortOrder',
})

export type UnstableDashboardWidgetSortOrder = typeof UnstableDashboardWidgetSortOrderSchema.infer

export const UnstableDashboardWidgetDefaultSortSchema = type({
  column: 'string',
  order: UnstableDashboardWidgetSortOrderSchema,
}).configure({ ref: 'unstableDashboardWidgetDefaultSort' })

export type UnstableDashboardWidgetDefaultSort =
  typeof UnstableDashboardWidgetDefaultSortSchema.infer

export const UnstableDashboardWidgetChartConfigSchema = type({
  type: UnstableDashboardWidgetChartTypeSchema,
  'row_limit?': 'number.integer | null',
  'show_value_labels?': 'boolean | null',
  'bins?': 'number.integer | null',
  'defaultSort?': type(UnstableDashboardWidgetDefaultSortSchema).or('null'),
})
  .describe(
    'Chart-specific widget configuration.\n\n`type` must match the top-level `chartType`.\n`row_limit` applies to total-value charts and pivot tables.\n`bins` applies to histograms.\n`defaultSort` applies to pivot tables.',
  )
  .configure({ ref: 'unstableDashboardWidgetChartConfig' })

export type UnstableDashboardWidgetChartConfig =
  typeof UnstableDashboardWidgetChartConfigSchema.infer

export const UnstableDashboardWidgetChartConfigInputSchema = type({
  'type?': type(UnstableDashboardWidgetChartTypeSchema).or('null'),
  'row_limit?': 'number.integer | null',
  'show_value_labels?': 'boolean | null',
  'bins?': 'number.integer | null',
  'defaultSort?': type(UnstableDashboardWidgetDefaultSortSchema).or('null'),
})
  .describe(
    "Input-side chart config. `type` is optional and defaults to the\nwidget's `chartType`; when given it must match.",
  )
  .configure({ ref: 'unstableDashboardWidgetChartConfigInput' })

export type UnstableDashboardWidgetChartConfigInput =
  typeof UnstableDashboardWidgetChartConfigInputSchema.infer

export const UnstableCreateDashboardWidgetRequestSchema = type({
  name: 'string',
  'description?': type('string | null').describe('Defaults to an empty string.'),
  view: UnstableDashboardWidgetViewSchema,
  dimensions: type(UnstableDashboardWidgetDimensionSchema).array(),
  metrics: type(UnstableDashboardWidgetMetricSchema).array(),
  filters: type(UnstableDashboardWidgetFilterSchema).array(),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  'chartConfig?': type(UnstableDashboardWidgetChartConfigInputSchema)
    .or('null')
    .describe('Defaults to the plain config for `chartType`.'),
}).configure({ ref: 'unstableCreateDashboardWidgetRequest' })

export type UnstableCreateDashboardWidgetRequest =
  typeof UnstableCreateDashboardWidgetRequestSchema.infer

export const UnstableUpdateDashboardWidgetRequestSchema = type({
  'name?': 'string | null',
  'description?': 'string | null',
  'view?': type(UnstableDashboardWidgetViewSchema).or('null'),
  'dimensions?': type(type(UnstableDashboardWidgetDimensionSchema).array()).or('null'),
  'metrics?': type(type(UnstableDashboardWidgetMetricSchema).array()).or('null'),
  'filters?': type(type(UnstableDashboardWidgetFilterSchema).array()).or('null'),
  'chartType?': type(UnstableDashboardWidgetChartTypeSchema).or('null'),
  'chartConfig?': type(UnstableDashboardWidgetChartConfigInputSchema).or('null'),
}).configure({ ref: 'unstableUpdateDashboardWidgetRequest' })

export type UnstableUpdateDashboardWidgetRequest =
  typeof UnstableUpdateDashboardWidgetRequestSchema.infer

export const UnstableDashboardWidgetSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  description: 'string',
  view: UnstableDashboardWidgetViewWithLegacySchema,
  dimensions: type(UnstableDashboardWidgetDimensionSchema).array(),
  metrics: type(UnstableDashboardWidgetMetricSchema).array(),
  filters: type(UnstableDashboardWidgetFilterSchema).array(),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  chartConfig: UnstableDashboardWidgetChartConfigSchema,
}).configure({ ref: 'unstableDashboardWidget' })

export type UnstableDashboardWidget = typeof UnstableDashboardWidgetSchema.infer

export const UnstableDashboardWidgetListSchema = type({
  data: type(UnstableDashboardWidgetSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'unstableDashboardWidgetList' })

export type UnstableDashboardWidgetList = typeof UnstableDashboardWidgetListSchema.infer

export const UnstableDeleteDashboardWidgetResponseSchema = type({ message: 'string' }).configure({
  ref: 'unstableDeleteDashboardWidgetResponse',
})

export type UnstableDeleteDashboardWidgetResponse =
  typeof UnstableDeleteDashboardWidgetResponseSchema.infer

export const UnstableWidgetPlacementSchema = type({
  id: 'string',
  widgetId: 'string',
  x: 'number.integer',
  y: 'number.integer',
  width: 'number.integer',
  height: 'number.integer',
}).configure({ ref: 'unstableWidgetPlacement' })

export type UnstableWidgetPlacement = typeof UnstableWidgetPlacementSchema.infer

export const UnstablePresetPlacementSchema = type({
  id: 'string',
  presetId: 'string',
  x: 'number.integer',
  y: 'number.integer',
  width: 'number.integer',
  height: 'number.integer',
}).configure({ ref: 'unstablePresetPlacement' })

export type UnstablePresetPlacement = typeof UnstablePresetPlacementSchema.infer

export const UnstableDashboardPlacementSchema = type(
  type(type({ 'type?': "'widget'" })).and(UnstableWidgetPlacementSchema),
)
  .or(type(type({ 'type?': "'preset'" })).and(UnstablePresetPlacementSchema))
  .describe(
    "A tile on the dashboard's 12-column grid. `x`/`y` are the tile's\ntop-left cell (0-based; `y` grows downward), `width`/`height` its size\nin cells. The UI default tile is 6x6 (half width). Overlapping tiles\nare not rejected; prefer appending below existing tiles (or omit the\nposition on create to let the server do it).",
  )
  .configure({ ref: 'unstableDashboardPlacement' })

export type UnstableDashboardPlacement = typeof UnstableDashboardPlacementSchema.infer

export const UnstableCreateWidgetPlacementSchema = type({
  'id?': type('string | null').describe('Server-generated when omitted.'),
  widgetId: 'string',
  'x?': type('number.integer | null').describe('Grid column (12-column grid). Defaults to `0`.'),
  'y?': type('number.integer | null').describe(
    'Grid row. Defaults to the first row below all existing tiles.',
  ),
  'width?': type('number.integer | null').describe('Width in grid columns. Defaults to `6`.'),
  'height?': type('number.integer | null').describe('Height in grid rows. Defaults to `6`.'),
}).configure({ ref: 'unstableCreateWidgetPlacement' })

export type UnstableCreateWidgetPlacement = typeof UnstableCreateWidgetPlacementSchema.infer

export const UnstableCreatePresetPlacementSchema = type({
  'id?': type('string | null').describe('Server-generated when omitted.'),
  presetId: 'string',
  'x?': type('number.integer | null').describe('Grid column (12-column grid). Defaults to `0`.'),
  'y?': type('number.integer | null').describe(
    'Grid row. Defaults to the first row below all existing tiles.',
  ),
  'width?': type('number.integer | null').describe('Width in grid columns. Defaults to `6`.'),
  'height?': type('number.integer | null').describe('Height in grid rows. Defaults to `6`.'),
}).configure({ ref: 'unstableCreatePresetPlacement' })

export type UnstableCreatePresetPlacement = typeof UnstableCreatePresetPlacementSchema.infer

export const UnstableCreateDashboardPlacementRequestSchema = type(
  type(type({ 'type?': "'widget'" })).and(UnstableCreateWidgetPlacementSchema),
)
  .or(type(type({ 'type?': "'preset'" })).and(UnstableCreatePresetPlacementSchema))
  .configure({ ref: 'unstableCreateDashboardPlacementRequest' })

export type UnstableCreateDashboardPlacementRequest =
  typeof UnstableCreateDashboardPlacementRequestSchema.infer

export const UnstableUpdateDashboardPlacementRequestSchema = type({
  'x?': type('number.integer | null').describe('Grid column (12-column grid).'),
  'y?': type('number.integer | null').describe('Grid row.'),
  'width?': type('number.integer | null').describe('Width in grid columns.'),
  'height?': type('number.integer | null').describe('Height in grid rows.'),
}).configure({ ref: 'unstableUpdateDashboardPlacementRequest' })

export type UnstableUpdateDashboardPlacementRequest =
  typeof UnstableUpdateDashboardPlacementRequestSchema.infer

export const UnstableDeleteDashboardPlacementResponseSchema = type({ message: 'string' }).configure(
  { ref: 'unstableDeleteDashboardPlacementResponse' },
)

export type UnstableDeleteDashboardPlacementResponse =
  typeof UnstableDeleteDashboardPlacementResponseSchema.infer

export const UnstableDashboardDefinitionSchema = type({
  widgets: type(UnstableDashboardPlacementSchema).array(),
}).configure({ ref: 'unstableDashboardDefinition' })

export type UnstableDashboardDefinition = typeof UnstableDashboardDefinitionSchema.infer

export const UnstableDashboardSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  description: 'string',
  definition: UnstableDashboardDefinitionSchema,
  filters: type(UnstableDashboardWidgetFilterSchema)
    .array()
    .describe('Dashboard-level filters applied to all widgets on the dashboard.'),
}).configure({ ref: 'unstableDashboard' })

export type UnstableDashboard = typeof UnstableDashboardSchema.infer

export const UnstableDashboardListSchema = type({
  data: type(UnstableDashboardSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'unstableDashboardList' })

export type UnstableDashboardList = typeof UnstableDashboardListSchema.infer

export const UnstableCreateDashboardRequestSchema = type({
  name: 'string',
  'description?': 'string | null',
  'definition?': type(UnstableDashboardDefinitionSchema).or('null'),
  'filters?': type(type(UnstableDashboardWidgetFilterSchema).array()).or('null'),
}).configure({ ref: 'unstableCreateDashboardRequest' })

export type UnstableCreateDashboardRequest = typeof UnstableCreateDashboardRequestSchema.infer

export const UnstableUpdateDashboardRequestSchema = type({
  'name?': 'string | null',
  'description?': 'string | null',
  'definition?': type(UnstableDashboardDefinitionSchema).or('null'),
  'filters?': type(type(UnstableDashboardWidgetFilterSchema).array()).or('null'),
}).configure({ ref: 'unstableUpdateDashboardRequest' })

export type UnstableUpdateDashboardRequest = typeof UnstableUpdateDashboardRequestSchema.infer

export const UnstableDeleteDashboardResponseSchema = type({ message: 'string' }).configure({
  ref: 'unstableDeleteDashboardResponse',
})

export type UnstableDeleteDashboardResponse = typeof UnstableDeleteDashboardResponseSchema.infer

export const UnstablePublicApiErrorCodeSchema = type(
  "'authentication_failed' | 'access_denied' | 'invalid_request' | 'invalid_query' | 'invalid_body' | 'resource_not_found' | 'conflict' | 'rate_limited' | 'method_not_allowed' | 'internal_error'",
)
  .describe('Machine-readable error code returned by unstable public API endpoints.')
  .configure({ ref: 'unstablePublicApiErrorCode' })

export type UnstablePublicApiErrorCode = typeof UnstablePublicApiErrorCodeSchema.infer

export const UnstablePublicApiValidationIssueSchema = type({
  code: 'string',
  message: 'string',
  path: 'unknown[]',
})
  .describe('A validation issue returned for malformed request bodies or query parameters.')
  .configure({ ref: 'unstablePublicApiValidationIssue' })

export type UnstablePublicApiValidationIssue = typeof UnstablePublicApiValidationIssueSchema.infer

export const UnstablePublicApiErrorDetailsSchema = type({
  'issues?': type(type(UnstablePublicApiValidationIssueSchema).array()).or('null'),
  'field?': 'string | null',
  'column?': 'string | null',
  'invalidValues?': 'string[] | null',
  'allowedValues?': 'string[] | null',
  'value?': 'string | null',
  'retryAfterSeconds?': 'number.integer | null',
  'limit?': 'number.integer | null',
  'remaining?': 'number.integer | null',
  'resetAt?': 'string | null',
})
  .describe('Optional structured context attached to an error.')
  .configure({ ref: 'unstablePublicApiErrorDetails' })

export type UnstablePublicApiErrorDetails = typeof UnstablePublicApiErrorDetailsSchema.infer

export const UnstablePublicApiErrorSchema = type({
  message: type('string').describe('Human-readable description of the failure.'),
  code: UnstablePublicApiErrorCodeSchema.describe('Machine-readable error code.'),
  'details?': type(UnstablePublicApiErrorDetailsSchema)
    .or('null')
    .describe('Optional structured error context.'),
})
  .describe('Standard error envelope for unstable public API endpoints.')
  .configure({ ref: 'unstablePublicApiError' })

export type UnstablePublicApiError = typeof UnstablePublicApiErrorSchema.infer

export const UnstableTopicResultsOrderBySchema = type(
  "'timestamp.desc' | 'timestamp.asc'",
).configure({ ref: 'unstableTopicResultsOrderBy' })

export type UnstableTopicResultsOrderBy = typeof UnstableTopicResultsOrderBySchema.infer

export const UnstableTopicResultListMetaSchema = type({
  'cursor?': type('string | null').describe(
    'Pass as `cursor` to fetch the next page. Null on the last page.',
  ),
  'comment?': type('string | null').describe(
    'Set when the page is shorter than `limit` but more rows may follow.',
  ),
}).configure({ ref: 'unstableTopicResultListMeta' })

export type UnstableTopicResultListMeta = typeof UnstableTopicResultListMetaSchema.infer

export const UnstableTopicRuleSchema = type({
  id: 'string',
  name: 'string',
  filter: type(EvaluationRuleReadFilterSchema)
    .array()
    .describe("Observation filter that selects the rule's traces, returned verbatim."),
  sampling: type('number').describe(
    'Fraction of matching traces that are processed, between `0` and `1`.',
  ),
  facetIds: type('string[]').describe('Facets the rule runs.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'unstableTopicRule' })

export type UnstableTopicRule = typeof UnstableTopicRuleSchema.infer

export const UnstableTopicRuleListSchema = type({
  data: type(UnstableTopicRuleSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'unstableTopicRuleList' })

export type UnstableTopicRuleList = typeof UnstableTopicRuleListSchema.infer

export const UnstableTopicSummaryStateSchema = type(
  "'complete' | 'not_applicable' | 'insufficient_input' | 'empty_input' | 'input_too_large'",
).configure({ ref: 'unstableTopicSummaryState' })

export type UnstableTopicSummaryState = typeof UnstableTopicSummaryStateSchema.infer

export const UnstableTopicSummarySchema = type({
  traceId: 'string',
  traceName: 'string',
  environment: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Trace start time.'),
  facetId: 'string',
  facetName: 'string',
  facetVersion: 'number.integer',
  state: UnstableTopicSummaryStateSchema,
  'summary?': type('string | null').describe('Set when `state` is `complete`.'),
  summaryTruncated: 'boolean',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'unstableTopicSummary' })

export type UnstableTopicSummary = typeof UnstableTopicSummarySchema.infer

export const UnstableTopicWindowSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'unstableTopicWindow' })

export type UnstableTopicWindow = typeof UnstableTopicWindowSchema.infer

export const UnstableTopicSummaryListSchema = type({
  window: UnstableTopicWindowSchema,
  data: type(UnstableTopicSummarySchema).array(),
  meta: UnstableTopicResultListMetaSchema,
}).configure({ ref: 'unstableTopicSummaryList' })

export type UnstableTopicSummaryList = typeof UnstableTopicSummaryListSchema.infer

export const UnstableTopicAssignmentStatusSchema = type("'assigned' | 'outlier'").configure({
  ref: 'unstableTopicAssignmentStatus',
})

export type UnstableTopicAssignmentStatus = typeof UnstableTopicAssignmentStatusSchema.infer

export const UnstableTopicAssignmentTopicSchema = type({
  stableId: type('string').describe('Stable topic id.'),
  versionId: type('string').describe('Id of this topic version.'),
  name: 'string',
}).configure({ ref: 'unstableTopicAssignmentTopic' })

export type UnstableTopicAssignmentTopic = typeof UnstableTopicAssignmentTopicSchema.infer

export const UnstableTopicAssignmentSchema = type({
  traceId: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Trace start time.'),
  facetId: 'string',
  facetName: 'string',
  facetVersion: 'number.integer',
  'ruleId?': type('string | null').describe(
    'The rule whose map assigned the trace. Null when the project has no rule.',
  ),
  status: UnstableTopicAssignmentStatusSchema,
  'topic?': type(UnstableTopicAssignmentTopicSchema)
    .or('null')
    .describe('Set when `status` is `assigned`.'),
  'mapId?': type('string | null').describe('The map that assigned the trace.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'unstableTopicAssignment' })

export type UnstableTopicAssignment = typeof UnstableTopicAssignmentSchema.infer

export const UnstableTopicAssignmentListSchema = type({
  window: UnstableTopicWindowSchema,
  data: type(UnstableTopicAssignmentSchema).array(),
  meta: UnstableTopicResultListMetaSchema,
}).configure({ ref: 'unstableTopicAssignmentList' })

export type UnstableTopicAssignmentList = typeof UnstableTopicAssignmentListSchema.infer

export const UnstableTopicsOrderBySchema = type(
  "'traceCount.desc' | 'traceCount.asc' | 'name.asc' | 'name.desc'",
).configure({ ref: 'unstableTopicsOrderBy' })

export type UnstableTopicsOrderBy = typeof UnstableTopicsOrderBySchema.infer

export const UnstableTopicFacetPublishedMapSchema = type({
  id: 'string',
  'completedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  topicCount: 'number.integer',
}).configure({ ref: 'unstableTopicFacetPublishedMap' })

export type UnstableTopicFacetPublishedMap = typeof UnstableTopicFacetPublishedMapSchema.infer

export const UnstableTopicFacetSchema = type({
  id: 'string',
  name: 'string',
  description: 'string',
  isBuiltIn: 'boolean',
  active: type('boolean').describe(
    'Whether a Topics rule runs the facet. True for all facets if the project has no rule.',
  ),
  ruleIds: type('string[]').describe('The rules that run the facet.'),
  version: type('number.integer').describe('Latest facet version.'),
  prompt: type('string').describe('Prompt of the latest facet version.'),
  'publishedMap?': type(UnstableTopicFacetPublishedMapSchema)
    .or('null')
    .describe("The facet's current published topic map. Null before the first map."),
}).configure({ ref: 'unstableTopicFacet' })

export type UnstableTopicFacet = typeof UnstableTopicFacetSchema.infer

export const UnstableTopicFacetListSchema = type({
  data: type(UnstableTopicFacetSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'unstableTopicFacetList' })

export type UnstableTopicFacetList = typeof UnstableTopicFacetListSchema.infer

export const UnstableTopicFacetRefSchema = type({
  id: 'string',
  name: 'string',
  version: 'number.integer',
}).configure({ ref: 'unstableTopicFacetRef' })

export type UnstableTopicFacetRef = typeof UnstableTopicFacetRefSchema.infer

export const UnstableTopicSchema = type({
  stableId: type('string').describe('Stable topic id, kept across map updates.'),
  versionId: type('string').describe('Id of this topic version.'),
  name: 'string',
  description: 'string',
  facet: UnstableTopicFacetRefSchema,
  'ruleId?': type('string | null').describe(
    'The rule whose live map has the topic. Null when the project has no rule.',
  ),
  mapId: type('string').describe('The map that produced this topic version.'),
  traceCount: type('number.integer').describe(
    'Traces in the window whose current result for the facet is this topic.',
  ),
}).configure({ ref: 'unstableTopic' })

export type UnstableTopic = typeof UnstableTopicSchema.infer

export const UnstableTopicWithStatusSchema = UnstableTopicSchema

export type UnstableTopicWithStatus = typeof UnstableTopicWithStatusSchema.infer

export const UnstableTopicStatusCountsSchema = type({
  assigned: 'number.integer',
  outlier: 'number.integer',
  awaitingMap: 'number.integer',
  notApplicable: 'number.integer',
  insufficientInput: 'number.integer',
  emptyInput: 'number.integer',
  inputTooLarge: 'number.integer',
})
  .describe('Traces in the window by their current result for one facet.')
  .configure({ ref: 'unstableTopicStatusCounts' })

export type UnstableTopicStatusCounts = typeof UnstableTopicStatusCountsSchema.infer

export const UnstableTopicFacetCountsSchema = type({
  facet: UnstableTopicFacetRefSchema,
  'ruleId?': 'string | null',
  'publishedMapId?': 'string | null',
  counts: UnstableTopicStatusCountsSchema,
}).configure({ ref: 'unstableTopicFacetCounts' })

export type UnstableTopicFacetCounts = typeof UnstableTopicFacetCountsSchema.infer

export const UnstableTopicListSchema = type({
  window: UnstableTopicWindowSchema,
  data: type(UnstableTopicSchema).array(),
  facets: type(UnstableTopicFacetCountsSchema).array(),
  meta: UtilsMetaResponseSchema,
}).configure({ ref: 'unstableTopicList' })

export type UnstableTopicList = typeof UnstableTopicListSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
