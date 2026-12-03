import { Effect, Schema, SchemaTransformation } from 'effect'

export const AnnotationQueueStatusSchema = Schema.Literals(['PENDING', 'COMPLETED']).annotate({
  identifier: 'AnnotationQueueStatus',
})

export type AnnotationQueueStatus = Schema.Schema.Type<typeof AnnotationQueueStatusSchema>

export const AnnotationQueueObjectTypeSchema = Schema.Literals([
  'TRACE',
  'OBSERVATION',
  'SESSION',
]).annotate({ identifier: 'AnnotationQueueObjectType' })

export type AnnotationQueueObjectType = Schema.Schema.Type<typeof AnnotationQueueObjectTypeSchema>

export const AnnotationQueueSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.NullOr(Schema.String),
  scoreConfigIds: Schema.Array(Schema.String),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'AnnotationQueue' })

export type AnnotationQueue = Schema.Schema.Type<typeof AnnotationQueueSchema>

export const AnnotationQueueItemSchema = Schema.Struct({
  id: Schema.String,
  queueId: Schema.String,
  objectId: Schema.String,
  objectType: AnnotationQueueObjectTypeSchema,
  status: AnnotationQueueStatusSchema,
  completedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'AnnotationQueueItem' })

export type AnnotationQueueItem = Schema.Schema.Type<typeof AnnotationQueueItemSchema>

export const UtilsMetaResponseSchema = Schema.Struct({
  page: Schema.Number.check(Schema.isInt()).annotate({ description: 'current page number' }),
  limit: Schema.Number.check(Schema.isInt()).annotate({ description: 'number of items per page' }),
  totalItems: Schema.Number.check(Schema.isInt()).annotate({
    description: 'number of total items given the current filters/selection (if any)',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'number of total pages given the current limit',
  }),
}).annotate({ identifier: 'utilsMetaResponse' })

export type UtilsMetaResponse = Schema.Schema.Type<typeof UtilsMetaResponseSchema>

export const PaginatedAnnotationQueuesSchema = Schema.Struct({
  data: Schema.Array(AnnotationQueueSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'PaginatedAnnotationQueues' })

export type PaginatedAnnotationQueues = Schema.Schema.Type<typeof PaginatedAnnotationQueuesSchema>

export const PaginatedAnnotationQueueItemsSchema = Schema.Struct({
  data: Schema.Array(AnnotationQueueItemSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'PaginatedAnnotationQueueItems' })

export type PaginatedAnnotationQueueItems = Schema.Schema.Type<
  typeof PaginatedAnnotationQueueItemsSchema
>

export const CreateAnnotationQueueRequestSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  scoreConfigIds: Schema.Array(Schema.String),
}).annotate({ identifier: 'CreateAnnotationQueueRequest' })

export type CreateAnnotationQueueRequest = Schema.Schema.Type<
  typeof CreateAnnotationQueueRequestSchema
>

export const CreateAnnotationQueueItemRequestSchema = Schema.Struct({
  objectId: Schema.String,
  objectType: AnnotationQueueObjectTypeSchema,
  status: Schema.optionalKey(
    Schema.NullOr(AnnotationQueueStatusSchema).annotate({
      description: 'Defaults to PENDING for new queue items',
    }),
  ),
}).annotate({ identifier: 'CreateAnnotationQueueItemRequest' })

export type CreateAnnotationQueueItemRequest = Schema.Schema.Type<
  typeof CreateAnnotationQueueItemRequestSchema
>

export const UpdateAnnotationQueueItemRequestSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.NullOr(AnnotationQueueStatusSchema)),
}).annotate({ identifier: 'UpdateAnnotationQueueItemRequest' })

export type UpdateAnnotationQueueItemRequest = Schema.Schema.Type<
  typeof UpdateAnnotationQueueItemRequestSchema
>

export const DeleteAnnotationQueueItemResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
}).annotate({ identifier: 'DeleteAnnotationQueueItemResponse' })

export type DeleteAnnotationQueueItemResponse = Schema.Schema.Type<
  typeof DeleteAnnotationQueueItemResponseSchema
>

export const AnnotationQueueAssignmentRequestSchema = Schema.Struct({
  userId: Schema.String,
}).annotate({ identifier: 'AnnotationQueueAssignmentRequest' })

export type AnnotationQueueAssignmentRequest = Schema.Schema.Type<
  typeof AnnotationQueueAssignmentRequestSchema
>

export const DeleteAnnotationQueueAssignmentResponseSchema = Schema.Struct({
  success: Schema.Boolean,
}).annotate({ identifier: 'DeleteAnnotationQueueAssignmentResponse' })

export type DeleteAnnotationQueueAssignmentResponse = Schema.Schema.Type<
  typeof DeleteAnnotationQueueAssignmentResponseSchema
>

export const CreateAnnotationQueueAssignmentResponseSchema = Schema.Struct({
  userId: Schema.String,
  queueId: Schema.String,
  projectId: Schema.String,
}).annotate({ identifier: 'CreateAnnotationQueueAssignmentResponse' })

export type CreateAnnotationQueueAssignmentResponse = Schema.Schema.Type<
  typeof CreateAnnotationQueueAssignmentResponseSchema
>

export const BlobStorageIntegrationTypeSchema = Schema.Literals([
  'S3',
  'S3_COMPATIBLE',
  'AZURE_BLOB_STORAGE',
  'GOOGLE_CLOUD_STORAGE',
]).annotate({ identifier: 'BlobStorageIntegrationType' })

export type BlobStorageIntegrationType = Schema.Schema.Type<typeof BlobStorageIntegrationTypeSchema>

export const BlobStorageIntegrationAuthTypeSchema = Schema.Literals(['ACCESS_KEYS', 'ROLE_ARN'])
  .annotate({
    description:
      "How Langfuse authenticates to the bucket.\n- `ACCESS_KEYS`: stored access key ID and secret access key.\n- `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`, using a session limited to writing under the configured prefix. Requires an Enterprise plan and a deployment that configures a cross-account role; `crossAccountRoleArn` is not null when both apply.",
  })
  .annotate({ identifier: 'BlobStorageIntegrationAuthType' })

export type BlobStorageIntegrationAuthType = Schema.Schema.Type<
  typeof BlobStorageIntegrationAuthTypeSchema
>

export const BlobStorageIntegrationFileTypeSchema = Schema.Literals([
  'JSON',
  'CSV',
  'JSONL',
  'PARQUET',
])
  .annotate({
    description:
      'File format for exported data. `PARQUET` is a columnar binary format encoded and compressed by the storage engine; gzip compression does not apply to it. Note that the model-price columns (`input_price`, `output_price`, `total_price`) are not included in Parquet observation exports.',
  })
  .annotate({ identifier: 'BlobStorageIntegrationFileType' })

export type BlobStorageIntegrationFileType = Schema.Schema.Type<
  typeof BlobStorageIntegrationFileTypeSchema
>

export const BlobStorageIntegrationFileTypeResponseSchema = Schema.Literals([
  'JSON',
  'CSV',
  'JSONL',
  'PARQUET',
])
  .annotate({ description: 'File type reported for an existing integration.' })
  .annotate({ identifier: 'BlobStorageIntegrationFileTypeResponse' })

export type BlobStorageIntegrationFileTypeResponse = Schema.Schema.Type<
  typeof BlobStorageIntegrationFileTypeResponseSchema
>

export const BlobStorageExportModeSchema = Schema.Literals([
  'FULL_HISTORY',
  'FROM_TODAY',
  'FROM_CUSTOM_DATE',
]).annotate({ identifier: 'BlobStorageExportMode' })

export type BlobStorageExportMode = Schema.Schema.Type<typeof BlobStorageExportModeSchema>

export const BlobStorageExportFrequencySchema = Schema.Literals([
  'every_20_minutes',
  'hourly',
  'daily',
  'weekly',
]).annotate({ identifier: 'BlobStorageExportFrequency' })

export type BlobStorageExportFrequency = Schema.Schema.Type<typeof BlobStorageExportFrequencySchema>

export const BlobStorageExportSourceSchema = Schema.Literals([
  'LEGACY_TRACES_OBSERVATIONS',
  'OBSERVATIONS_V2',
  'LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS',
])
  .annotate({
    description:
      'What data the integration exports.\n- `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted.\n- `OBSERVATIONS_V2`: same data model as the `/api/public/v2/observations` endpoint, plus scores. Columns are controlled by `exportFieldGroups`.\n- `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS`: both sets. Observation columns of both portions are controlled by `exportFieldGroups`.\n\n**Note:** which sources a deployment accepts depends on how far it has moved to the v4 data model. `OBSERVATIONS_V2` and the enriched-observations portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the enriched observations table, so they require a deployment that already populates it. `LEGACY_TRACES_OBSERVATIONS` and the legacy portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the legacy traces and observations tables, so they require a deployment that still populates those. A deployment part-way through the migration populates both and accepts every source. Selecting a source the deployment cannot serve is rejected with `400`, rather than exporting an empty result. See https://langfuse.com/docs/v4.',
  })
  .annotate({ identifier: 'BlobStorageExportSource' })

export type BlobStorageExportSource = Schema.Schema.Type<typeof BlobStorageExportSourceSchema>

export const BlobStorageExportFieldGroupSchema = Schema.Literals([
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
  .annotate({
    description:
      'Field group selecting which columns are included in the export. Applies to all export sources.\n- Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations export.\n- Score groups (`score_` prefix) add optional columns to the scores export. The core score columns (`id`, `timestamp`, `trace_id`, `name`, `value`, …) are always exported and are not a selectable group; score groups add columns on top of them. `score_metadata` adds the score `metadata` column. `score_provenance` adds the references to where a score came from: `author_user_id`, `config_id`, `queue_id`, `evaluator_id`, `evaluation_rule_id`, `execution_trace_id`. Score groups are never selected by default.',
  })
  .annotate({ identifier: 'BlobStorageExportFieldGroup' })

export type BlobStorageExportFieldGroup = Schema.Schema.Type<
  typeof BlobStorageExportFieldGroupSchema
>

export const CreateBlobStorageIntegrationRequestSchema = Schema.Struct({
  projectId: Schema.String.annotate({
    description: 'ID of the project in which to configure the blob storage integration',
  }),
  type: BlobStorageIntegrationTypeSchema,
  bucketName: Schema.String.annotate({
    description:
      'Name of the storage bucket. For AZURE_BLOB_STORAGE, must be a valid Azure container name (3-63 chars, lowercase letters, numbers, and hyphens only, must start and end with a letter or number, no consecutive hyphens). For GOOGLE_CLOUD_STORAGE with default credentials, the bucket must be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`.',
  }),
  endpoint: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Custom endpoint URL (required for S3_COMPATIBLE type). Ignored for GOOGLE_CLOUD_STORAGE.',
    }),
  ),
  region: Schema.String.annotate({
    description:
      'Storage region used by S3-compatible clients (AWS, GCS, Cloudflare R2, MinIO, Azure location IDs such as eastus, OCI). Leading and trailing whitespace is removed. The remaining value must be 1-63 letters, numbers, or hyphens, and cannot start or end with a hyphen. Examples: us-east-1, europe-west1, eastus, auto. Not used by GOOGLE_CLOUD_STORAGE; pass auto.',
  }),
  authType: Schema.optionalKey(
    Schema.NullOr(BlobStorageIntegrationAuthTypeSchema).annotate({
      description:
        'Authentication method. `ROLE_ARN` requires type `S3`, a concrete AWS region (not `auto`), and `roleArn`; `accessKeyId` and `secretAccessKey` must then be omitted, and `endpoint` and `forcePathStyle` are ignored. When omitted, `ROLE_ARN` applies to type `S3` if the request sends `roleArn` or the integration already uses `ROLE_ARN`, unless the request sends `accessKeyId` or `secretAccessKey`; otherwise `ACCESS_KEYS` applies.\n\nThe external ID is generated on the first save that uses `ROLE_ARN` and stays the same afterwards. That save stores the integration with `enabled: false`, because the trust policy cannot reference the new ID yet. Add the trust policy for `crossAccountRoleArn` with the returned `externalId` to your role, then update the integration with `enabled: true`.',
    }),
  ),
  roleArn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ARN of the IAM role in your AWS account that Langfuse assumes when `authType` is `ROLE_ARN`, e.g. `arn:aws:iam::123456789012:role/langfuse-export`. When omitted on update, the stored role ARN is kept.',
    }),
  ),
  accessKeyId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Access key ID for authentication. Not used for GOOGLE_CLOUD_STORAGE or when `authType` is `ROLE_ARN`.',
    }),
  ),
  secretAccessKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Secret access key for authentication (will be encrypted when stored). When omitted on update, the stored secret is kept, unless the type changes between GOOGLE_CLOUD_STORAGE and another type.\n\nFor GOOGLE_CLOUD_STORAGE, a GCP service account JSON key. On self-hosted deployments, pass `__GCS_DEFAULT_CREDENTIALS__` instead to use the deployment's Application Default Credentials; the bucket must then be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`. Default credentials are not available on Langfuse Cloud.",
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path prefix for exported files (must end with forward slash if provided)',
    }),
  ),
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: Schema.Boolean.annotate({ description: 'Whether the integration is active' }),
  forcePathStyle: Schema.Boolean.annotate({ description: 'Use path-style URLs for S3 requests' }),
  fileType: BlobStorageIntegrationFileTypeSchema,
  exportMode: BlobStorageExportModeSchema,
  exportStartDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Custom start date for exports (required when exportMode is FROM_CUSTOM_DATE). Must not be in the future (27 h tolerance for timezone differences).',
    }),
  ),
  compressed: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Enable gzip compression for exported files (.csv.gz, .json.gz, .jsonl.gz). Defaults to true.',
    }),
  ),
  exportSource: Schema.optionalKey(
    Schema.NullOr(BlobStorageExportSourceSchema).annotate({
      description:
        'Data to export. When omitted on update, the existing value is preserved. When omitted on create, the default is `OBSERVATIONS_V2` on Langfuse Cloud, and on self-hosted deployments `LEGACY_TRACES_OBSERVATIONS` — or `OBSERVATIONS_V2` where the deployment no longer populates the legacy tables. The default is never a source the deployment cannot serve. Required when `exportFieldGroups` is provided.\n\n**Cloud-only project deprecation gate (effective 2026-05-20):** For projects created on or after 2026-05-20 on Langfuse Cloud, `LEGACY_TRACES_OBSERVATIONS` and `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` for all new integrations. Self-hosted deployments are unaffected.\n\n**Cloud-only integration deprecation gate (effective 2026-06-22):** On Langfuse Cloud, legacy export sources are only accepted for blob storage integrations created before 2026-06-22, regardless of project age. Requests that would create a new integration with `LEGACY_TRACES_OBSERVATIONS` or `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` instead. Self-hosted deployments are unaffected.',
    }),
  ),
  exportFieldGroups: Schema.optionalKey(
    Schema.NullOr(Schema.Array(BlobStorageExportFieldGroupSchema)).annotate({
      description:
        'Field groups to include in each exported observation and score row. Applies to all export sources; must include the observation `core` group if provided. Core score columns are always exported; score groups add columns on top. When omitted on create, all observation groups are selected and no score groups. When omitted on update, the existing value is preserved.\n\n`exportFieldGroups` requires `exportSource` to be provided in the same request.',
    }),
  ),
}).annotate({ identifier: 'CreateBlobStorageIntegrationRequest' })

export type CreateBlobStorageIntegrationRequest = Schema.Schema.Type<
  typeof CreateBlobStorageIntegrationRequestSchema
>

export const BlobStorageIntegrationResponseSchema = Schema.Struct({
  id: Schema.String,
  projectId: Schema.String,
  type: BlobStorageIntegrationTypeSchema,
  bucketName: Schema.String,
  endpoint: Schema.NullOr(Schema.String),
  region: Schema.String,
  authType: BlobStorageIntegrationAuthTypeSchema,
  accessKeyId: Schema.NullOr(Schema.String),
  roleArn: Schema.NullOr(Schema.String).annotate({
    description:
      'IAM role Langfuse assumes. May be set while `authType` is `ACCESS_KEYS` if the integration used `ROLE_ARN` before.',
  }),
  externalId: Schema.NullOr(Schema.String).annotate({
    description:
      "External ID Langfuse passes when assuming `roleArn`. Require it in the role's trust policy with an `sts:ExternalId` condition. Null until the integration first uses `ROLE_ARN`.",
  }),
  crossAccountRoleArn: Schema.NullOr(Schema.String).annotate({
    description:
      'Langfuse role that must be trusted by `roleArn`. Null when the deployment does not support IAM role auth or the organization is not on an Enterprise plan.',
  }),
  prefix: Schema.String,
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: Schema.Boolean,
  forcePathStyle: Schema.Boolean,
  fileType: BlobStorageIntegrationFileTypeResponseSchema,
  exportMode: BlobStorageExportModeSchema,
  exportStartDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  compressed: Schema.Boolean,
  exportSource: BlobStorageExportSourceSchema,
  exportFieldGroups: Schema.NullOr(Schema.Array(BlobStorageExportFieldGroupSchema)).annotate({
    description:
      'Field groups included in each exported observation and score row. An empty list is treated as all observation groups and no score groups during export. Core score columns are always exported.',
  }),
  nextSyncAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastSyncAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastError: Schema.NullOr(Schema.String),
  lastErrorAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'BlobStorageIntegrationResponse' })

export type BlobStorageIntegrationResponse = Schema.Schema.Type<
  typeof BlobStorageIntegrationResponseSchema
>

export const BlobStorageIntegrationsResponseSchema = Schema.Struct({
  data: Schema.Array(BlobStorageIntegrationResponseSchema),
}).annotate({ identifier: 'BlobStorageIntegrationsResponse' })

export type BlobStorageIntegrationsResponse = Schema.Schema.Type<
  typeof BlobStorageIntegrationsResponseSchema
>

export const BlobStorageSyncStatusSchema = Schema.Literals([
  'idle',
  'running',
  'queued',
  'up_to_date',
  'disabled',
  'error',
])
  .annotate({
    description:
      'Sync status of the blob storage integration:\n- `disabled` — integration is not enabled\n- `error` — last export failed (see `lastError` for details)\n- `running` — an export job is currently being processed\n- `queued` — next export is overdue (`nextSyncAt` is in the past) and waiting to be picked up by the worker\n- `idle` — enabled but has never exported yet and no export is queued\n- `up_to_date` — all available data has been exported; next export is scheduled for the future\n\n**ETL usage**: poll this endpoint and check for `up_to_date` status. Compare `lastSyncAt` against your\nETL bookmark to determine if new data is available. Note that exports run with a 20-minute lag buffer,\nso `lastSyncAt` will always be at least 20 minutes behind real-time.',
  })
  .annotate({ identifier: 'BlobStorageSyncStatus' })

export type BlobStorageSyncStatus = Schema.Schema.Type<typeof BlobStorageSyncStatusSchema>

export const BlobStorageIntegrationStatusResponseSchema = Schema.Struct({
  id: Schema.String,
  projectId: Schema.String,
  syncStatus: BlobStorageSyncStatusSchema,
  enabled: Schema.Boolean,
  lastSyncAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'End of the last successfully exported time window. Compare against your ETL bookmark to determine if new data is available. Null if the integration has never synced.',
  }),
  nextSyncAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'When the next export is scheduled. Null if no sync has occurred yet.',
  }),
  lastError: Schema.NullOr(Schema.String).annotate({
    description:
      'Raw error message from the storage provider (S3/Azure/GCS) if the last export failed. Cleared on successful export.',
  }),
  lastErrorAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the last error occurred. Cleared on successful export.' }),
}).annotate({ identifier: 'BlobStorageIntegrationStatusResponse' })

export type BlobStorageIntegrationStatusResponse = Schema.Schema.Type<
  typeof BlobStorageIntegrationStatusResponseSchema
>

export const BlobStorageIntegrationDeletionResponseSchema = Schema.Struct({
  message: Schema.String,
}).annotate({ identifier: 'BlobStorageIntegrationDeletionResponse' })

export type BlobStorageIntegrationDeletionResponse = Schema.Schema.Type<
  typeof BlobStorageIntegrationDeletionResponseSchema
>

export const CreateCommentRequestSchema = Schema.Struct({
  projectId: Schema.String.annotate({
    description: 'The id of the project to attach the comment to.',
  }),
  objectType: Schema.String.annotate({
    description:
      'The type of the object to attach the comment to (trace, observation, session, prompt).',
  }),
  objectId: Schema.String.annotate({
    description:
      'The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown.',
  }),
  content: Schema.String.annotate({
    description:
      'The content of the comment. May include markdown. Currently limited to 5000 characters.',
  }),
  authorUserId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown.',
    }),
  ),
}).annotate({ identifier: 'CreateCommentRequest' })

export type CreateCommentRequest = Schema.Schema.Type<typeof CreateCommentRequestSchema>

export const CreateCommentResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The id of the created object in Langfuse' }),
}).annotate({ identifier: 'CreateCommentResponse' })

export type CreateCommentResponse = Schema.Schema.Type<typeof CreateCommentResponseSchema>

export const CommentObjectTypeSchema = Schema.Literals([
  'TRACE',
  'OBSERVATION',
  'SESSION',
  'PROMPT',
]).annotate({ identifier: 'CommentObjectType' })

export type CommentObjectType = Schema.Schema.Type<typeof CommentObjectTypeSchema>

export const CommentSchema = Schema.Struct({
  id: Schema.String,
  projectId: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  objectType: CommentObjectTypeSchema,
  objectId: Schema.String,
  content: Schema.String,
  authorUserId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The user ID of the comment author' }),
  ),
}).annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const GetCommentsResponseSchema = Schema.Struct({
  data: Schema.Array(CommentSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'GetCommentsResponse' })

export type GetCommentsResponse = Schema.Schema.Type<typeof GetCommentsResponseSchema>

export const DeprecationSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'Human- and agent-readable summary of the deprecation and its replacement.',
  }),
  replacement: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The replacement endpoint, e.g. "GET /api/public/v2/observations". Omitted when the endpoint is being removed without a direct replacement.',
    }),
  ),
  docsUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to the migration documentation (markdown), when available.',
    }),
  ),
  sunsetAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ISO date after which the endpoint may stop working, when a removal date is committed.',
    }),
  ),
})
  .annotate({
    description:
      'Migration signal returned by deprecated endpoints. Optional fields are omitted when they have no value.',
  })
  .annotate({ identifier: 'Deprecation' })

export type Deprecation = Schema.Schema.Type<typeof DeprecationSchema>

export const ObservationLevelSchema = Schema.Literals([
  'DEBUG',
  'DEFAULT',
  'WARNING',
  'ERROR',
]).annotate({ identifier: 'ObservationLevel' })

export type ObservationLevel = Schema.Schema.Type<typeof ObservationLevelSchema>

export const ObservationV2Schema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of the observation' }),
  traceId: Schema.NullOr(Schema.String).annotate({
    description: 'The trace ID associated with the observation',
  }),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start time of the observation' }),
  endTime: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'The end time of the observation' }),
  projectId: Schema.String.annotate({ description: 'The project ID this observation belongs to' }),
  parentObservationId: Schema.NullOr(Schema.String).annotate({
    description:
      'The physical parent observation ID, if present.\nObservations marked as app roots by the SDK may retain a non-null parent ID.',
  }),
  type: Schema.String.annotate({
    description: 'The type of the observation (e.g. GENERATION, SPAN, EVENT)',
  }),
  isRootObservation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this observation is a logical root.\nThis is true for observations without a physical parent and observations marked as app roots by the SDK.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The name of the observation' }),
  ),
  level: Schema.optionalKey(
    Schema.NullOr(ObservationLevelSchema).annotate({ description: 'The level of the observation' }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The status message of the observation' }),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The version of the observation' }),
  ),
  environment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The environment from which this observation originated',
    }),
  ),
  bookmarked: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the observation is bookmarked',
    }),
  ),
  public: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether the observation is public' }),
  ),
  userId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The user ID associated with the observation',
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The session ID associated with the observation',
    }),
  ),
  completionStartTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The completion start time of the observation' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The creation timestamp of the observation' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The last update timestamp of the observation' }),
  ),
  input: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({ description: 'The input data of the observation' }),
  ),
  output: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({ description: 'The output data of the observation' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Additional metadata of the observation',
    }),
  ),
  model: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The model name as provided by the user',
    }),
  ),
  internalModelId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The internal model ID matched by Langfuse',
    }),
  ),
  modelParameters: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The parameters of the model used for the observation',
    }),
  ),
  usageDetails: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'The usage details of the observation. Key is the usage metric name, value is the number of units consumed.',
    }),
  ),
  costDetails: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Number)).annotate({
      description:
        'The cost details of the observation. Key is the cost metric name, value is the cost in USD.',
    }),
  ),
  totalCost: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The total cost of the observation in USD',
    }),
  ),
  usagePricingTierName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The name of the pricing tier applied to this observation's usage costs",
    }),
  ),
  promptId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The prompt ID associated with the observation',
    }),
  ),
  promptName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The prompt name associated with the observation',
    }),
  ),
  promptVersion: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The prompt version associated with the observation',
    }),
  ),
  latency: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'The latency in seconds' }),
  ),
  timeToFirstToken: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'The time to first token in seconds' }),
  ),
  modelId: Schema.NullOr(Schema.String).annotate({
    description: 'The matched model ID. Null when the `model` field group is not requested.',
  }),
  inputPrice: Schema.NullOr(Schema.String).annotate({
    description:
      'The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  }),
  outputPrice: Schema.NullOr(Schema.String).annotate({
    description:
      'The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  }),
  totalPrice: Schema.NullOr(Schema.String).annotate({
    description:
      'The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  }),
  traceName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The name of the parent trace' }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Tags from the parent trace (denormalized onto the observation)',
    }),
  ),
  release: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The release version of the parent trace',
    }),
  ),
})
  .annotate({
    description:
      'An observation from the v2 API with field-group-based selection.\nCore fields are always present. Other fields are included only when their field group is requested.',
  })
  .annotate({ identifier: 'ObservationV2' })

export type ObservationV2 = Schema.Schema.Type<typeof ObservationV2Schema>

export const UsageSchema = Schema.Struct({
  input: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of input units (e.g. tokens)',
  }),
  output: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of output units (e.g. tokens)',
  }),
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Defaults to input+output if not set',
  }),
  unit: Schema.NullOr(Schema.String).annotate({ description: 'Unit of measurement' }),
  inputCost: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'USD input cost' }),
  ),
  outputCost: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'USD output cost' }),
  ),
  totalCost: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'USD total cost, defaults to input+output',
    }),
  ),
})
  .annotate({
    description:
      '(Deprecated. Use usageDetails and costDetails instead.) Standard interface for usage and cost',
  })
  .annotate({ identifier: 'Usage' })

export type Usage = Schema.Schema.Type<typeof UsageSchema>

export const ScoreConfigDataTypeSchema = Schema.Literals([
  'NUMERIC',
  'BOOLEAN',
  'CATEGORICAL',
  'TEXT',
]).annotate({ identifier: 'ScoreConfigDataType' })

export type ScoreConfigDataType = Schema.Schema.Type<typeof ScoreConfigDataTypeSchema>

export const ConfigCategorySchema = Schema.Struct({
  value: Schema.Number,
  label: Schema.String,
}).annotate({ identifier: 'ConfigCategory' })

export type ConfigCategory = Schema.Schema.Type<typeof ConfigCategorySchema>

export const ScoreConfigSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String.annotate({ description: 'Score config name. Maximum 80 characters.' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  projectId: Schema.String,
  dataType: ScoreConfigDataTypeSchema,
  isArchived: Schema.Boolean.annotate({
    description: 'Whether the score config is archived. Defaults to false',
  }),
  minValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞',
    }),
  ),
  maxValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞',
    }),
  ),
  categories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ConfigCategorySchema)).annotate({
      description: 'Configures custom categories for categorical scores',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Description of the score config' }),
  ),
})
  .annotate({ description: 'Configuration for a score' })
  .annotate({ identifier: 'ScoreConfig' })

export type ScoreConfig = Schema.Schema.Type<typeof ScoreConfigSchema>

export const ScoreSourceSchema = Schema.Literals(['ANNOTATION', 'API', 'EVAL']).annotate({
  identifier: 'ScoreSource',
})

export type ScoreSource = Schema.Schema.Type<typeof ScoreSourceSchema>

export const BaseScoreSchema = Schema.Struct({
  id: Schema.String,
  traceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The trace ID associated with the score',
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The session ID associated with the score',
    }),
  ),
  observationId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The observation ID associated with the score',
    }),
  ),
  datasetRunId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The dataset run ID associated with the score',
    }),
  ),
  name: Schema.String,
  source: ScoreSourceSchema,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  authorUserId: Schema.NullOr(Schema.String).annotate({ description: 'The user ID of the author' }),
  comment: Schema.NullOr(Schema.String).annotate({ description: 'Comment on the score' }),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({ description: 'Metadata associated with the score' }),
  ),
  configId: Schema.NullOr(Schema.String).annotate({
    description:
      'Reference a score config on a score. When set, config and score name must be equal and value must comply to optionally defined numerical range',
  }),
  queueId: Schema.NullOr(Schema.String).annotate({
    description:
      'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
  }),
  environment: Schema.String.annotate({
    description:
      "The environment from which this score originated. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
  }),
}).annotate({ identifier: 'BaseScore' })

export type BaseScore = Schema.Schema.Type<typeof BaseScoreSchema>

export const NumericScoreSchema = BaseScoreSchema

export type NumericScore = Schema.Schema.Type<typeof NumericScoreSchema>

export const BooleanScoreSchema = BaseScoreSchema

export type BooleanScore = Schema.Schema.Type<typeof BooleanScoreSchema>

export const CategoricalScoreSchema = BaseScoreSchema

export type CategoricalScore = Schema.Schema.Type<typeof CategoricalScoreSchema>

export const CorrectionScoreSchema = BaseScoreSchema

export type CorrectionScore = Schema.Schema.Type<typeof CorrectionScoreSchema>

export const TextScoreSchema = BaseScoreSchema

export type TextScore = Schema.Schema.Type<typeof TextScoreSchema>

export const ScoreSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('NUMERIC')) })
    const M1 = NumericScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('CATEGORICAL')) })
    const M1 = CategoricalScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('BOOLEAN')) })
    const M1 = BooleanScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('CORRECTION')) })
    const M1 = CorrectionScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('TEXT')) })
    const M1 = TextScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'Score' })

export type Score = Schema.Schema.Type<typeof ScoreSchema>

export const CreateScoreValueSchema = Schema.Union([Schema.Number, Schema.String])
  .annotate({
    description:
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores',
  })
  .annotate({ identifier: 'CreateScoreValue' })

export type CreateScoreValue = Schema.Schema.Type<typeof CreateScoreValueSchema>

export const DatasetSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.NullOr(Schema.String).annotate({ description: 'Description of the dataset' }),
  metadata: Schema.Unknown.annotate({ description: 'Metadata associated with the dataset' }),
  inputSchema: Schema.NullOr(Schema.Unknown).annotate({
    description: 'JSON Schema for validating dataset item inputs',
  }),
  expectedOutputSchema: Schema.NullOr(Schema.Unknown).annotate({
    description: 'JSON Schema for validating dataset item expected outputs',
  }),
  projectId: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'Dataset' })

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetStatusSchema = Schema.Literals(['ACTIVE', 'ARCHIVED']).annotate({
  identifier: 'DatasetStatus',
})

export type DatasetStatus = Schema.Schema.Type<typeof DatasetStatusSchema>

export const DatasetItemMediaReferenceFieldSchema = Schema.Literals([
  'input',
  'expectedOutput',
  'metadata',
]).annotate({ identifier: 'DatasetItemMediaReferenceField' })

export type DatasetItemMediaReferenceField = Schema.Schema.Type<
  typeof DatasetItemMediaReferenceFieldSchema
>

export const DatasetItemMediaReferenceMediaSchema = Schema.Struct({
  mediaId: Schema.String.annotate({
    description: 'The unique langfuse identifier of the media record',
  }),
  contentType: Schema.String.annotate({ description: 'The MIME type of the media record' }),
  contentLength: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The size of the media record in bytes',
  }),
  url: Schema.String.annotate({ description: 'The signed download URL of the media record' }),
  urlExpiry: Schema.String.annotate({
    description: 'The expiry date and time of the download URL',
  }),
}).annotate({ identifier: 'DatasetItemMediaReferenceMedia' })

export type DatasetItemMediaReferenceMedia = Schema.Schema.Type<
  typeof DatasetItemMediaReferenceMediaSchema
>

export const DatasetItemMediaReferenceSchema = Schema.Struct({
  field: DatasetItemMediaReferenceFieldSchema.annotate({
    description: 'The dataset item field containing the reference',
  }),
  referenceString: Schema.String.annotate({
    description:
      'The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@`',
  }),
  jsonPath: Schema.String.annotate({
    description: "JSONPath of the string holding the reference within the field, e.g. `$['image']`",
  }),
  media: DatasetItemMediaReferenceMediaSchema.annotate({
    description: 'The resolved media record.',
  }),
}).annotate({ identifier: 'DatasetItemMediaReference' })

export type DatasetItemMediaReference = Schema.Schema.Type<typeof DatasetItemMediaReferenceSchema>

export const DatasetItemSchema = Schema.Struct({
  id: Schema.String,
  status: DatasetStatusSchema,
  input: Schema.Unknown.annotate({ description: 'Input data for the dataset item' }),
  expectedOutput: Schema.Unknown.annotate({ description: 'Expected output for the dataset item' }),
  metadata: Schema.Unknown.annotate({ description: 'Metadata associated with the dataset item' }),
  sourceTraceId: Schema.NullOr(Schema.String).annotate({
    description: 'The trace ID that sourced this dataset item',
  }),
  sourceObservationId: Schema.NullOr(Schema.String).annotate({
    description: 'The observation ID that sourced this dataset item',
  }),
  datasetId: Schema.String,
  datasetName: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in place, so there it stays at the item's first write.",
    }),
  ),
  mediaReferences: Schema.Array(DatasetItemMediaReferenceSchema).annotate({
    description: 'Resolved Langfuse media references found in input, expectedOutput, and metadata.',
  }),
}).annotate({ identifier: 'DatasetItem' })

export type DatasetItem = Schema.Schema.Type<typeof DatasetItemSchema>

export const ModelUsageUnitSchema = Schema.Literals([
  'CHARACTERS',
  'TOKENS',
  'MILLISECONDS',
  'SECONDS',
  'IMAGES',
  'REQUESTS',
])
  .annotate({ description: 'Unit of usage in Langfuse' })
  .annotate({ identifier: 'ModelUsageUnit' })

export type ModelUsageUnit = Schema.Schema.Type<typeof ModelUsageUnitSchema>

export const ModelScopeSchema = Schema.Literals(['PROJECT', 'ORGANIZATION', 'LANGFUSE'])
  .annotate({
    description:
      'Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions.',
  })
  .annotate({ identifier: 'ModelScope' })

export type ModelScope = Schema.Schema.Type<typeof ModelScopeSchema>

export const ModelPriceSchema = Schema.Struct({ price: Schema.Number }).annotate({
  identifier: 'ModelPrice',
})

export type ModelPrice = Schema.Schema.Type<typeof ModelPriceSchema>

export const PricingTierOperatorSchema = Schema.Literals(['gt', 'gte', 'lt', 'lte', 'eq', 'neq'])
  .annotate({ description: 'Comparison operators for pricing tier conditions' })
  .annotate({ identifier: 'PricingTierOperator' })

export type PricingTierOperator = Schema.Schema.Type<typeof PricingTierOperatorSchema>

export const PricingTierUsageConditionSchema = Schema.Struct({
  usageDetailPattern: Schema.String.annotate({
    description: 'Regex pattern matched against usage detail keys.',
  }),
  operator: PricingTierOperatorSchema,
  value: Schema.Number.annotate({
    description: 'Numeric threshold for the summed matching usage values.',
  }),
  caseSensitive: Schema.Boolean.annotate({
    description: 'Whether the usage-detail regex is case-sensitive.',
  }),
})
  .annotate({ description: 'Condition that sums usage details whose keys match a regex.' })
  .annotate({ identifier: 'PricingTierUsageCondition' })

export type PricingTierUsageCondition = Schema.Schema.Type<typeof PricingTierUsageConditionSchema>

export const PricingTierAttributeSourceSchema = Schema.Literals([
  'model_parameters',
  'metadata',
]).annotate({ identifier: 'PricingTierAttributeSource' })

export type PricingTierAttributeSource = Schema.Schema.Type<typeof PricingTierAttributeSourceSchema>

export const PricingTierAttributeConditionSchema = Schema.Struct({
  source: PricingTierAttributeSourceSchema.annotate({
    description: 'Observation attribute object evaluated by this condition.',
  }),
  key: Schema.String.annotate({ description: 'Exact top-level attribute key.' }),
  operator: Schema.Literal('in').annotate({ description: 'Membership operator.' }),
  values: Schema.Array(Schema.String).annotate({
    description: 'Accepted string attribute values. At least one value is required.',
  }),
})
  .annotate({
    description:
      'Condition that matches any configured value for a top-level observation attribute.',
  })
  .annotate({ identifier: 'PricingTierAttributeCondition' })

export type PricingTierAttributeCondition = Schema.Schema.Type<
  typeof PricingTierAttributeConditionSchema
>

export const PricingTierConditionSchema = Schema.Union([
  PricingTierUsageConditionSchema,
  PricingTierAttributeConditionSchema,
])
  .annotate({
    description:
      'Condition for matching a pricing tier against usage details or observation attributes.\n\nUsage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key against one or more string values.',
  })
  .annotate({ identifier: 'PricingTierCondition' })

export type PricingTierCondition = Schema.Schema.Type<typeof PricingTierConditionSchema>

export const PricingTierSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the pricing tier' }),
  name: Schema.String.annotate({
    description:
      'Name of the pricing tier for display and identification purposes.\n\nExamples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier"',
  }),
  isDefault: Schema.Boolean.annotate({
    description:
      'Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions.\n\nThe default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds.\nIt typically represents the base pricing for standard usage patterns.',
  }),
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nThe default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc.\n\nExample ordering:\n- Priority 0: Default tier (no conditions, always matches as fallback)\n- Priority 1: High usage tier (e.g., >200K tokens)\n- Priority 2: Medium usage tier (e.g., >100K tokens)\n\nThis ensures more specific conditions are checked before general ones.',
  }),
  conditions: Schema.Array(PricingTierConditionSchema).annotate({
    description:
      'Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty conditions array. Conditional tiers should have one or more conditions\nthat define when this tier\'s pricing applies.\n\nMultiple conditions enable complex matching scenarios (e.g., "high input tokens AND low output tokens").',
  }),
  prices: Schema.Record(Schema.String, Schema.Number).annotate({
    description:
      'Prices (USD) by usage type for this tier.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are specified in USD per unit (e.g., per token, per request, per second).\n\nExample: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million output tokens.',
  }),
})
  .annotate({
    description:
      'Pricing tier definition with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes.\nFor example, some providers charge higher rates when context size exceeds certain thresholds or when an accelerated service tier is selected.\n\nHow tier matching works:\n1. Tiers are evaluated in ascending priority order (priority 1 before priority 2, etc.)\n2. The first tier where ALL conditions match is selected\n3. If no conditional tiers match, the default tier is used as a fallback\n4. The default tier has priority 0 and no conditions\n\nWhy priorities matter:\n- Lower priority numbers are evaluated first, allowing you to define specific cases before general ones\n- Example: Priority 1 for "high usage" (>200K tokens), Priority 2 for "medium usage" (>100K tokens), Priority 0 for default\n- Without proper ordering, a less specific condition might match before a more specific one\n\nEvery model must have exactly one default tier to ensure cost calculation always succeeds.',
  })
  .annotate({ identifier: 'PricingTier' })

export type PricingTier = Schema.Schema.Type<typeof PricingTierSchema>

export const ModelSchema = Schema.Struct({
  id: Schema.String,
  modelName: Schema.String.annotate({
    description:
      'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
  }),
  matchPattern: Schema.String.annotate({
    description:
      'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
  }),
  startDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Apply only to generations which are newer than this ISO date.' }),
  unit: Schema.optionalKey(
    Schema.NullOr(ModelUsageUnitSchema).annotate({ description: 'Unit used by this model.' }),
  ),
  inputPrice: Schema.NullOr(Schema.Number).annotate({
    description: "Deprecated. See 'prices' instead. Price (USD) per input unit",
  }),
  outputPrice: Schema.NullOr(Schema.Number).annotate({
    description: "Deprecated. See 'prices' instead. Price (USD) per output unit",
  }),
  totalPrice: Schema.NullOr(Schema.Number).annotate({
    description:
      "Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set.",
  }),
  tokenizerId: Schema.NullOr(Schema.String).annotate({
    description:
      'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  }),
  tokenizerConfig: Schema.Unknown.annotate({
    description:
      'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  }),
  scope: ModelScopeSchema.annotate({
    description:
      'Owner of the model definition. Only `PROJECT` models can be changed through the project models API.',
  }),
  isLangfuseManaged: Schema.Boolean.annotate({
    description:
      "Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`.",
    jsonSchemaDeprecated: true,
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the model was created' }),
  prices: Schema.Record(Schema.String, ModelPriceSchema).annotate({
    description:
      "Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations.\n\nThis field shows prices by usage type from the default pricing tier. Maintained for backward compatibility.\nIf the model uses tiered pricing, this field will be populated from the default tier's prices.",
  }),
  pricingTiers: Schema.Array(PricingTierSchema).annotate({
    description:
      'Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns\nor request attributes (e.g., high-volume usage, large context windows, cached tokens, or service tiers).\n\nEach model must have exactly one default tier (isDefault=true, priority=0) that serves as a fallback.\nAdditional conditional tiers can be defined with specific matching criteria.\n\nIf this array is empty, the model uses legacy flat pricing from the inputPrice/outputPrice/totalPrice fields.',
  }),
})
  .annotate({
    description:
      'Model definition used for calculating USD cost from usage submitted with observations.\n\nModels can have either simple flat pricing or tiered pricing:\n- Flat pricing: Single price per usage type (legacy, but still supported)\n- Tiered pricing: Multiple pricing tiers with conditional matching based on usage patterns or observation attributes\n\nThe pricing tiers approach is recommended for models with usage-based pricing variations.\nWhen using tiered pricing, the flat price fields (inputPrice, outputPrice, prices) are populated\nfrom the default tier for backward compatibility.',
  })
  .annotate({ identifier: 'Model' })

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const PricingTierUsageConditionInputSchema = Schema.Struct({
  usageDetailPattern: Schema.String.annotate({
    description: 'Regex pattern matched against usage detail keys.',
  }),
  operator: PricingTierOperatorSchema,
  value: Schema.Number.annotate({
    description: 'Numeric threshold for the summed matching usage values.',
  }),
  caseSensitive: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the usage-detail regex is case-sensitive. Defaults to false.',
    }),
  ),
})
  .annotate({ description: 'Input condition that sums usage details whose keys match a regex.' })
  .annotate({ identifier: 'PricingTierUsageConditionInput' })

export type PricingTierUsageConditionInput = Schema.Schema.Type<
  typeof PricingTierUsageConditionInputSchema
>

export const PricingTierConditionInputSchema = Schema.Union([
  PricingTierUsageConditionInputSchema,
  PricingTierAttributeConditionSchema,
])
  .annotate({ description: 'Condition input for matching a pricing tier.' })
  .annotate({ identifier: 'PricingTierConditionInput' })

export type PricingTierConditionInput = Schema.Schema.Type<typeof PricingTierConditionInputSchema>

export const PricingTierInputSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Name of the pricing tier for display and identification purposes.\n\nMust be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context"',
  }),
  isDefault: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this is the default tier. Exactly one tier per model must be marked as default.\n\nRequirements for default tier:\n- Must have isDefault=true\n- Must have priority=0\n- Must have empty conditions array (conditions=[])\n\nThe default tier acts as a fallback when no conditional tiers match. Defaults to false when omitted.',
    }),
  ),
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nMust be unique within the model. The default tier must have priority=0.\nConditional tiers should use priority 1, 2, 3, etc. based on their specificity.',
  }),
  conditions: Schema.Array(PricingTierConditionInputSchema).annotate({
    description:
      "Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty array (conditions=[]).\nConditional tiers should define one or more conditions that specify when this tier's pricing applies.\n\nConditions can compare summed matching usage details to a numeric threshold, or exactly match a top-level model parameter or metadata value.",
  }),
  prices: Schema.Record(Schema.String, Schema.Number).annotate({
    description:
      'Prices (USD) by usage type for this tier. At least one price must be defined.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are in USD per unit (e.g., per token).\n\nExample: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per million output tokens.',
  }),
})
  .annotate({
    description:
      "Input schema for creating a pricing tier. The tier ID will be automatically generated server-side.\n\nWhen creating a model with pricing tiers:\n- Exactly one tier must have isDefault=true (the fallback tier)\n- The default tier must have priority=0 and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nSee PricingTier for detailed information about how tiers work and why they're useful.",
  })
  .annotate({ identifier: 'PricingTierInput' })

export type PricingTierInput = Schema.Schema.Type<typeof PricingTierInputSchema>

export const MapValueSchema = Schema.Union([
  Schema.NullOr(Schema.String),
  Schema.NullOr(Schema.Number.check(Schema.isInt())),
  Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  Schema.NullOr(Schema.Boolean),
  Schema.NullOr(Schema.Array(Schema.String)),
]).annotate({ identifier: 'MapValue' })

export type MapValue = Schema.Schema.Type<typeof MapValueSchema>

export const ScoreDataTypeSchema = Schema.Literals([
  'NUMERIC',
  'BOOLEAN',
  'CATEGORICAL',
  'CORRECTION',
  'TEXT',
]).annotate({ identifier: 'ScoreDataType' })

export type ScoreDataType = Schema.Schema.Type<typeof ScoreDataTypeSchema>

export const OpenAIUsageSchema = Schema.Struct({
  promptTokens: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  completionTokens: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  totalTokens: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})
  .annotate({ description: 'Usage interface of OpenAI for improved compatibility.' })
  .annotate({ identifier: 'OpenAIUsage' })

export type OpenAIUsage = Schema.Schema.Type<typeof OpenAIUsageSchema>

export const DeleteDatasetItemResponseSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Success message after deletion' }),
}).annotate({ identifier: 'DeleteDatasetItemResponse' })

export type DeleteDatasetItemResponse = Schema.Schema.Type<typeof DeleteDatasetItemResponseSchema>

export const CreateDatasetItemRequestSchema = Schema.Struct({
  datasetName: Schema.String,
  input: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  expectedOutput: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  sourceTraceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sourceObservationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(DatasetStatusSchema).annotate({
      description: 'Defaults to ACTIVE for newly created items',
    }),
  ),
}).annotate({ identifier: 'CreateDatasetItemRequest' })

export type CreateDatasetItemRequest = Schema.Schema.Type<typeof CreateDatasetItemRequestSchema>

export const PaginatedDatasetItemsSchema = Schema.Struct({
  data: Schema.Array(DatasetItemSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'PaginatedDatasetItems' })

export type PaginatedDatasetItems = Schema.Schema.Type<typeof PaginatedDatasetItemsSchema>

export const PaginatedDatasetsSchema = Schema.Struct({
  data: Schema.Array(DatasetSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'PaginatedDatasets' })

export type PaginatedDatasets = Schema.Schema.Type<typeof PaginatedDatasetsSchema>

export const CreateDatasetRequestSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  inputSchema: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema.',
    }),
  ),
  expectedOutputSchema: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema.',
    }),
  ),
}).annotate({ identifier: 'CreateDatasetRequest' })

export type CreateDatasetRequest = Schema.Schema.Type<typeof CreateDatasetRequestSchema>

export const EvaluatorTypeSchema = Schema.Literals(['llm_as_judge', 'code', 'decision_model'])
  .annotate({
    description:
      'The evaluator type.\n\nThe public API supports LLM-as-a-judge, code, and decision-model evaluators.',
  })
  .annotate({ identifier: 'EvaluatorType' })

export type EvaluatorType = Schema.Schema.Type<typeof EvaluatorTypeSchema>

export const CodeEvaluatorSourceCodeLanguageSchema = Schema.Literals(['PYTHON', 'TYPESCRIPT'])
  .annotate({ description: 'Code evaluator runtime language.' })
  .annotate({ identifier: 'CodeEvaluatorSourceCodeLanguage' })

export type CodeEvaluatorSourceCodeLanguage = Schema.Schema.Type<
  typeof CodeEvaluatorSourceCodeLanguageSchema
>

export const PromptVariableMappingSourceSchema = Schema.Literals([
  'input',
  'output',
  'metadata',
  'tool_calls',
  'expected_output',
  'experiment_item_metadata',
])
  .annotate({
    description:
      "Source field used to populate a prompt variable.\n\nUse these values when mapping evaluator prompt variables to live data.\n\nSource semantics:\n- `input`: the observation input payload\n- `output`: the observation output payload\n- `metadata`: the observation metadata object. Combine with `jsonPath` when you need one nested field instead of the whole object.\n- `tool_calls`: the tool calls recorded on the observation, as an array of `{id, name, arguments, type, index}` objects in the order the model emitted them. Combine with `jsonPath` (for example `$[*].name`) to select parts of each call.\n- `expected_output`: the experiment item's expected output when the observation belongs to an experiment.\n- `experiment_item_metadata`: the experiment item's metadata when the observation belongs to an experiment.",
  })
  .annotate({ identifier: 'PromptVariableMappingSource' })

export type PromptVariableMappingSource = Schema.Schema.Type<
  typeof PromptVariableMappingSourceSchema
>

export const EvaluatorOutputScoreTypeSchema = Schema.Literals(['NUMERIC', 'BOOLEAN', 'CATEGORICAL'])
  .annotate({
    description:
      'Structured score type returned by an evaluator.\n\nThis controls the type of score value Langfuse stores for evaluation results:\n- `NUMERIC`: a numeric score such as `0.82`\n- `BOOLEAN`: a boolean score such as `true`\n- `CATEGORICAL`: one or more category labels from a fixed list',
  })
  .annotate({ identifier: 'EvaluatorOutputScoreType' })

export type EvaluatorOutputScoreType = Schema.Schema.Type<typeof EvaluatorOutputScoreTypeSchema>

export const EvaluatorOutputDefinitionBaseSchema = Schema.Struct({
  scoreReasoningInstructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional instructions for deriving the reasoning returned with the score.',
    }),
  ),
  scoreValueInstructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional instructions for deriving the score value.',
    }),
  ),
}).annotate({ identifier: 'EvaluatorOutputDefinitionBase' })

export type EvaluatorOutputDefinitionBase = Schema.Schema.Type<
  typeof EvaluatorOutputDefinitionBaseSchema
>

export const PublicEvaluatorNumericScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorNumericScore = Schema.Schema.Type<
  typeof PublicEvaluatorNumericScoreSchema
>

export const PublicEvaluatorBooleanScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorBooleanScore = Schema.Schema.Type<
  typeof PublicEvaluatorBooleanScoreSchema
>

export const PublicEvaluatorCategoricalScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorCategoricalScore = Schema.Schema.Type<
  typeof PublicEvaluatorCategoricalScoreSchema
>

export const EvaluatorOutputDefinitionSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('NUMERIC')) })
    const M1 = PublicEvaluatorNumericScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('BOOLEAN')) })
    const M1 = PublicEvaluatorBooleanScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('CATEGORICAL')) })
    const M1 = PublicEvaluatorCategoricalScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'Flat structured output definition used when creating or updating an evaluator.\n\n- `dataType` is required.\n- `scoreReasoningInstructions` and `scoreValueInstructions` are optional instructions.\n- `minValue` and `maxValue` apply only to `NUMERIC` outputs. If both are set, `minValue` must not exceed `maxValue`.\n- `categories` and `shouldAllowMultipleMatches` apply only to `CATEGORICAL` outputs.\n- Do not send `version`; that is an internal storage detail.',
  })
  .annotate({ identifier: 'EvaluatorOutputDefinition' })

export type EvaluatorOutputDefinition = Schema.Schema.Type<typeof EvaluatorOutputDefinitionSchema>

export const PublicEvaluatorOutputDefinitionSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('NUMERIC')) })
    const M1 = PublicEvaluatorNumericScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('BOOLEAN')) })
    const M1 = PublicEvaluatorBooleanScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('CATEGORICAL')) })
    const M1 = PublicEvaluatorCategoricalScoreSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'Flat evaluator output definition returned by the public API.\n\nThis response always includes `dataType` and never includes an internal output-definition `version`.\nOptional empty descriptions from legacy definitions are omitted.',
  })
  .annotate({ identifier: 'PublicEvaluatorOutputDefinition' })

export type PublicEvaluatorOutputDefinition = Schema.Schema.Type<
  typeof PublicEvaluatorOutputDefinitionSchema
>

export const EvaluationRuleStringFilterOperatorSchema = Schema.Literals([
  '=',
  'contains',
  'does not contain',
  'starts with',
  'ends with',
]).annotate({ identifier: 'EvaluationRuleStringFilterOperator' })

export type EvaluationRuleStringFilterOperator = Schema.Schema.Type<
  typeof EvaluationRuleStringFilterOperatorSchema
>

export const EvaluationRuleStringObjectFilterOperatorSchema = Schema.Literals([
  '=',
  'contains',
  'does not contain',
  'starts with',
  'ends with',
  'is set',
  'is not set',
]).annotate({ identifier: 'EvaluationRuleStringObjectFilterOperator' })

export type EvaluationRuleStringObjectFilterOperator = Schema.Schema.Type<
  typeof EvaluationRuleStringObjectFilterOperatorSchema
>

export const EvaluationRuleNumberFilterOperatorSchema = Schema.Literals([
  '=',
  '>',
  '<',
  '>=',
  '<=',
]).annotate({ identifier: 'EvaluationRuleNumberFilterOperator' })

export type EvaluationRuleNumberFilterOperator = Schema.Schema.Type<
  typeof EvaluationRuleNumberFilterOperatorSchema
>

export const EvaluationRuleOptionsFilterOperatorSchema = Schema.Literals([
  'any of',
  'none of',
]).annotate({ identifier: 'EvaluationRuleOptionsFilterOperator' })

export type EvaluationRuleOptionsFilterOperator = Schema.Schema.Type<
  typeof EvaluationRuleOptionsFilterOperatorSchema
>

export const EvaluationRuleArrayOptionsFilterOperatorSchema = Schema.Literals([
  'any of',
  'none of',
  'all of',
]).annotate({ identifier: 'EvaluationRuleArrayOptionsFilterOperator' })

export type EvaluationRuleArrayOptionsFilterOperator = Schema.Schema.Type<
  typeof EvaluationRuleArrayOptionsFilterOperatorSchema
>

export const EvaluationRuleBooleanFilterOperatorSchema = Schema.Literals(['=', '<>']).annotate({
  identifier: 'EvaluationRuleBooleanFilterOperator',
})

export type EvaluationRuleBooleanFilterOperator = Schema.Schema.Type<
  typeof EvaluationRuleBooleanFilterOperatorSchema
>

export const EvaluationRuleNullFilterOperatorSchema = Schema.Literals([
  'is null',
  'is not null',
]).annotate({ identifier: 'EvaluationRuleNullFilterOperator' })

export type EvaluationRuleNullFilterOperator = Schema.Schema.Type<
  typeof EvaluationRuleNullFilterOperatorSchema
>

export const DateTimeEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Column to filter on.' }),
  operator: EvaluationRuleNumberFilterOperatorSchema.annotate({
    description: 'Comparison operator for datetime values.',
  }),
  value: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Datetime value to compare against.' }),
}).annotate({ identifier: 'DateTimeEvaluationRuleFilter' })

export type DateTimeEvaluationRuleFilter = Schema.Schema.Type<
  typeof DateTimeEvaluationRuleFilterSchema
>

export const StringEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Column to filter on.' }),
  operator: EvaluationRuleStringFilterOperatorSchema,
  value: Schema.String,
}).annotate({ identifier: 'StringEvaluationRuleFilter' })

export type StringEvaluationRuleFilter = Schema.Schema.Type<typeof StringEvaluationRuleFilterSchema>

export const NumberEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Column to filter on.' }),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: Schema.Number,
}).annotate({ identifier: 'NumberEvaluationRuleFilter' })

export type NumberEvaluationRuleFilter = Schema.Schema.Type<typeof NumberEvaluationRuleFilterSchema>

export const StringOptionsEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Column to filter on.' }),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: Schema.Array(Schema.String).annotate({
    description: 'One or more allowed string values.',
  }),
}).annotate({ identifier: 'StringOptionsEvaluationRuleFilter' })

export type StringOptionsEvaluationRuleFilter = Schema.Schema.Type<
  typeof StringOptionsEvaluationRuleFilterSchema
>

export const ArrayOptionsEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Column to filter on.' }),
  operator: EvaluationRuleArrayOptionsFilterOperatorSchema,
  value: Schema.Array(Schema.String).annotate({
    description: 'One or more array elements to match.',
  }),
}).annotate({ identifier: 'ArrayOptionsEvaluationRuleFilter' })

export type ArrayOptionsEvaluationRuleFilter = Schema.Schema.Type<
  typeof ArrayOptionsEvaluationRuleFilterSchema
>

export const StringObjectEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({
    description: 'Object-valued column to filter on. Currently only `metadata` is supported.',
  }),
  key: Schema.String.annotate({
    description: 'Top-level key inside the object-valued column to filter on.',
  }),
  operator: EvaluationRuleStringObjectFilterOperatorSchema.annotate({
    description: 'Use `is set` / `is not set` to filter on key presence.',
  }),
  value: Schema.String.annotate({
    description: 'Value to compare against. Ignored for `is set` / `is not set`; send `""`.',
  }),
}).annotate({ identifier: 'StringObjectEvaluationRuleFilter' })

export type StringObjectEvaluationRuleFilter = Schema.Schema.Type<
  typeof StringObjectEvaluationRuleFilterSchema
>

export const NumberObjectEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Object-valued column to filter on.' }),
  key: Schema.String.annotate({ description: 'Key inside the object-valued column to filter on.' }),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: Schema.Number,
}).annotate({ identifier: 'NumberObjectEvaluationRuleFilter' })

export type NumberObjectEvaluationRuleFilter = Schema.Schema.Type<
  typeof NumberObjectEvaluationRuleFilterSchema
>

export const CategoryOptionsEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Object-valued column to filter on.' }),
  key: Schema.String.annotate({ description: 'Key inside the object-valued column to filter on.' }),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: Schema.Array(Schema.String),
}).annotate({ identifier: 'CategoryOptionsEvaluationRuleFilter' })

export type CategoryOptionsEvaluationRuleFilter = Schema.Schema.Type<
  typeof CategoryOptionsEvaluationRuleFilterSchema
>

export const BooleanEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({ description: 'Column to filter on.' }),
  operator: EvaluationRuleBooleanFilterOperatorSchema,
  value: Schema.Boolean,
}).annotate({ identifier: 'BooleanEvaluationRuleFilter' })

export type BooleanEvaluationRuleFilter = Schema.Schema.Type<
  typeof BooleanEvaluationRuleFilterSchema
>

export const NullEvaluationRuleFilterSchema = Schema.Struct({
  column: Schema.String.annotate({
    description: 'Column to filter on, for example `parentObservationId`.',
  }),
  operator: EvaluationRuleNullFilterOperatorSchema,
  value: Schema.Literal('').annotate({
    description: 'Empty-string placeholder. Can be omitted on servers newer than v4.78.0.',
  }),
}).annotate({ identifier: 'NullEvaluationRuleFilter' })

export type NullEvaluationRuleFilter = Schema.Schema.Type<typeof NullEvaluationRuleFilterSchema>

export const PromptVariableMappingInputSchema = Schema.Struct({
  variable: Schema.String.annotate({
    description:
      'Prompt variable name without braces.\n\nExample: for the prompt `Judge {{input}} against {{output}}`, use `input` and `output`.',
  }),
  source: PromptVariableMappingSourceSchema.annotate({
    description:
      'Source field that should populate the prompt variable.\n\nAvailable sources are `input`, `output`, `metadata`, `tool_calls`, `expected_output`, and `experiment_item_metadata`.',
  }),
  jsonPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optional JSONPath selector applied to the selected source before it is passed to the evaluator prompt.\n\nRequirements:\n- Must start with `$`\n- Must be a syntactically valid JSONPath expression\n- Most useful with `source=metadata`',
    }),
  ),
})
  .annotate({
    description:
      'Connects one prompt variable to data from an observation or experiment.\n\nManual mappings are used for `llm_as_judge` evaluators. `code` evaluators use a fixed runtime mapping managed by Langfuse.\n\nHow to build a valid mapping list:\n1. Create the evaluator or fetch it with `GET /evaluators/{id}`.\n2. Read the evaluator `variables` array.\n3. Add exactly one mapping object for each variable in that array.\n4. Use the variable name exactly as returned, without braces such as `{{` or `}}`.\n5. Choose the source field that should populate the variable.\n\n`jsonPath` is optional. Use it only when the selected source is a JSON object and you want to extract one nested field before inserting it into the evaluator prompt.\n\nInvalid, missing, or duplicate mappings return a validation error. Malformed JSONPath expressions are also rejected.',
  })
  .annotate({ identifier: 'PromptVariableMappingInput' })

export type PromptVariableMappingInput = Schema.Schema.Type<typeof PromptVariableMappingInputSchema>

export const PromptVariableMappingReadSchema = Schema.Struct({
  variable: Schema.String.annotate({ description: 'Prompt variable name without braces.' }),
  source: Schema.NullOr(Schema.String).annotate({
    description:
      'Stored source field populating the variable, or `null` when the mapping is incomplete.',
  }),
  jsonPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional JSONPath selector applied to the selected source.',
    }),
  ),
})
  .annotate({
    description:
      'Connects one prompt variable to source data.\n\n`source` is `null` when the mapping is incomplete.',
  })
  .annotate({ identifier: 'PromptVariableMappingRead' })

export type PromptVariableMappingRead = Schema.Schema.Type<typeof PromptVariableMappingReadSchema>

export const LegacyEvaluationObjectSchema = Schema.Literals([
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
  .annotate({
    description:
      '**Deprecated:** Legacy Langfuse object kind used by trace and dataset evaluation rules.',
  })
  .annotate({ identifier: 'LegacyEvaluationObject' })

export type LegacyEvaluationObject = Schema.Schema.Type<typeof LegacyEvaluationObjectSchema>

export const LegacyPromptVariableMappingSchema = Schema.Struct({
  mappingType: Schema.Literal('legacy').annotate({
    description: 'Explicitly marks this as a legacy mapping.',
  }),
  variable: Schema.String.annotate({ description: 'Prompt variable name without braces.' }),
  langfuseObject: LegacyEvaluationObjectSchema.annotate({
    description: 'Legacy object kind selected as the mapping source.',
  }),
  objectName: Schema.NullOr(Schema.String).annotate({
    description:
      'Observation name to match, or `null` when `langfuseObject` is `trace` or `dataset_item`.',
  }),
  source: Schema.String.annotate({ description: 'Field selected from the legacy object.' }),
  jsonPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional JSONPath selector applied to the selected field.',
    }),
  ),
})
  .annotate({
    description:
      '**Deprecated:** Connects one prompt variable to data from a legacy trace or dataset evaluation rule.\n\n`langfuseObject` selects the object kind. `objectName` separately selects a named observation and is `null` for trace and dataset-item mappings.',
  })
  .annotate({ identifier: 'LegacyPromptVariableMapping' })

export type LegacyPromptVariableMapping = Schema.Schema.Type<
  typeof LegacyPromptVariableMappingSchema
>

export const PromptVariableMappingSchema = Schema.Union([
  PromptVariableMappingReadSchema,
  LegacyPromptVariableMappingSchema,
])
  .annotate({ description: 'Connects one prompt variable to source data.' })
  .annotate({ identifier: 'PromptVariableMapping' })

export type PromptVariableMapping = Schema.Schema.Type<typeof PromptVariableMappingSchema>

export const EvaluationRuleFilterSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('datetime')) })
    const M1 = DateTimeEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('string')) })
    const M1 = StringEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('number')) })
    const M1 = NumberEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('stringOptions')) })
    const M1 = StringOptionsEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('categoryOptions')) })
    const M1 = CategoryOptionsEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('arrayOptions')) })
    const M1 = ArrayOptionsEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('stringObject')) })
    const M1 = StringObjectEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('numberObject')) })
    const M1 = NumberObjectEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('boolean')) })
    const M1 = BooleanEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('null')) })
    const M1 = NullEvaluationRuleFilterSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'One filter condition used to decide whether a live-ingested observation should be evaluated.\n\nAll filters must be satisfied for the rule to run. Experiment scope is expressed with filters rather than a separate target field:\n- `isExperimentItemRootSpan = true` limits execution to experiment item roots.\n- `datasetId` limits execution to experiments for the selected datasets. Use dataset IDs from `GET /api/public/v2/datasets`.\n\nPick the filter `type` first, as it determines the required fields and value shape. Use `key` only for object filters such as `metadata`.\n\nOperator quick reference by filter `type`:\n- `string`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`\n- `number`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `datetime`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `stringOptions`: `any of`, `none of`\n- `arrayOptions`: `any of`, `none of`, `all of`\n- `stringObject`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set` (use `is set` / `is not set` for key presence; an empty value for `contains`, `starts with`, or `ends with` is treated as `is set`)\n- `boolean`: `"="`, `"<>"`\n- `null`: `is null`, `is not null`\n\nSupported columns. Each column accepts exactly one filter `type`; sending a column with a different `type` is rejected with `400`.\n- `type`: `stringOptions`, values `SPAN`, `EVENT`, `GENERATION`, `AGENT`, `TOOL`, `CHAIN`, `RETRIEVER`, `EVALUATOR`, `EMBEDDING`, `GUARDRAIL`\n- `name`: `stringOptions`\n- `environment`: `stringOptions`\n- `level`: `stringOptions`, values `DEBUG`, `DEFAULT`, `WARNING`, `ERROR`\n- `version`: `string`\n- `traceName`: `stringOptions`\n- `userId`: `string`\n- `sessionId`: `string`\n- `tags`: `arrayOptions`\n- `metadata`: `stringObject`, requires `key`\n- `isRootObservation`: `boolean`; true when the observation has no parent or is explicitly marked as an application root\n- `parentObservationId`: `null`\n- `experimentId`: `stringOptions`\n- `isExperimentItemRootSpan`: `boolean`\n- `calledToolNames`: `arrayOptions`\n- `toolCalls`: `number`, the number of tool calls on the observation\n- `datasetId`: `stringOptions`. Use dataset `id` values from `GET /api/public/v2/datasets`, not dataset names.',
  })
  .annotate({ identifier: 'EvaluationRuleFilter' })

export type EvaluationRuleFilter = Schema.Schema.Type<typeof EvaluationRuleFilterSchema>

export const EvaluationRuleReadFilterBaseSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'Stored filter type. This is not broken down into separate public response types.',
  }),
  column: Schema.String,
  operator: Schema.String,
  value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Stored filter value. Its shape depends on the filter type.',
    }),
  ),
})
  .annotate({ description: 'Stored filter returned verbatim by evaluation-rule read endpoints.' })
  .annotate({ identifier: 'EvaluationRuleReadFilterBase' })

export type EvaluationRuleReadFilterBase = Schema.Schema.Type<
  typeof EvaluationRuleReadFilterBaseSchema
>

export const EvaluationRuleReadFilterWithKeySchema = EvaluationRuleReadFilterBaseSchema

export type EvaluationRuleReadFilterWithKey = Schema.Schema.Type<
  typeof EvaluationRuleReadFilterWithKeySchema
>

export const EvaluationRuleReadFilterSchema = Schema.Union([
  EvaluationRuleReadFilterWithKeySchema,
  EvaluationRuleReadFilterBaseSchema,
])
  .annotate({
    description:
      'Filter returned verbatim by evaluation-rule read endpoints.\n\nFilters with a stored `key` use the keyed shape. All other filters use the base shape. Response filters are intentionally not broken down by their internal `type` value.',
  })
  .annotate({ identifier: 'EvaluationRuleReadFilter' })

export type EvaluationRuleReadFilter = Schema.Schema.Type<typeof EvaluationRuleReadFilterSchema>

export const PublicApiErrorCodeSchema = Schema.Literals([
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
  .annotate({
    description:
      'Stable machine-readable error code returned by the evaluators and evaluation-rules API.',
  })
  .annotate({ identifier: 'PublicApiErrorCode' })

export type PublicApiErrorCode = Schema.Schema.Type<typeof PublicApiErrorCodeSchema>

export const PublicApiValidationIssueSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Validator issue code.' }),
  message: Schema.String.annotate({ description: 'Human-readable explanation.' }),
  path: Schema.Array(Schema.Unknown).annotate({
    description: 'Path to the invalid request field.',
  }),
})
  .annotate({ description: 'One request validation issue.' })
  .annotate({ identifier: 'PublicApiValidationIssue' })

export type PublicApiValidationIssue = Schema.Schema.Type<typeof PublicApiValidationIssueSchema>

export const PublicApiErrorDetailsSchema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PublicApiValidationIssueSchema)).annotate({
      description: 'Validation issues for an invalid request body or query.',
    }),
  ),
  retryAfterSeconds: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of seconds to wait before retrying a rate-limited request.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Rate-limit request allowance.',
    }),
  ),
  remaining: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Remaining requests in the current rate-limit window.',
    }),
  ),
  resetAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Time when the current rate-limit window resets.' }),
  ),
})
  .annotate({ description: 'Optional structured context for validation and rate-limit errors.' })
  .annotate({ identifier: 'PublicApiErrorDetails' })

export type PublicApiErrorDetails = Schema.Schema.Type<typeof PublicApiErrorDetailsSchema>

export const PublicApiErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Human-readable description of the failure.' }),
  code: PublicApiErrorCodeSchema.annotate({ description: 'Stable machine-readable error code.' }),
  details: Schema.optionalKey(
    Schema.NullOr(PublicApiErrorDetailsSchema).annotate({
      description: 'Optional structured validation or rate-limit context.',
    }),
  ),
})
  .annotate({
    description:
      'Standard error response for the stable evaluators and evaluation-rules API.\n\nUse the HTTP status for the broad failure class and `code` for programmatic handling. `details` is included when field-level validation or retry information is available.',
  })
  .annotate({ identifier: 'PublicApiError' })

export type PublicApiError = Schema.Schema.Type<typeof PublicApiErrorSchema>

export const EvaluationRuleEvaluatorAssignmentInputSchema = Schema.Struct({
  evaluatorId: Schema.String.annotate({
    description:
      "Stable evaluator identifier. The rule automatically uses that evaluator's latest version.",
  }),
  variableMapping: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PromptVariableMappingInputSchema)).annotate({
      description:
        "Rule-specific prompt-variable mapping.\n\nSet to `null` or omit to inherit the evaluator's latest default mapping. Code evaluators use the fixed runtime mapping and should use `null`.",
    }),
  ),
}).annotate({ identifier: 'EvaluationRuleEvaluatorAssignmentInput' })

export type EvaluationRuleEvaluatorAssignmentInput = Schema.Schema.Type<
  typeof EvaluationRuleEvaluatorAssignmentInputSchema
>

export const EvaluatorAssignmentSchema = Schema.Struct({
  evaluatorId: Schema.String.annotate({
    description: 'Stable identifier of the evaluator associated with this rule.',
  }),
  variableMapping: Schema.NullOr(Schema.Array(PromptVariableMappingSchema)).annotate({
    description:
      "Stored rule-specific override, or `null` when the evaluator's latest default mapping is inherited. Legacy mappings are returned as an explicit `legacy` variant.",
  }),
}).annotate({ identifier: 'EvaluatorAssignment' })

export type EvaluatorAssignment = Schema.Schema.Type<typeof EvaluatorAssignmentSchema>

export const CreatorSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'User identifier.' }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'User name, or `null` when unavailable.',
  }),
})
  .annotate({
    description: 'User who created the resource, or `null` when no user can be resolved.',
  })
  .annotate({ identifier: 'Creator' })

export type Creator = Schema.Schema.Type<typeof CreatorSchema>

export const EvaluationRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Stable evaluation-rule identifier.' }),
  name: Schema.String.annotate({
    description:
      'Human-readable rule name. This is independent from evaluator names and does not need to be unique.',
  }),
  createdBy: Schema.NullOr(CreatorSchema).annotate({
    description: 'User who created this rule, or `null` when no user can be resolved.',
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether live execution is enabled for this rule.',
  }),
  sampling: Schema.Number.annotate({
    description:
      'Fraction of matching observations that should be evaluated.\n\nMust be between `0` and `1`.\n- `1` evaluates every matching observation.\n- `0.25` evaluates approximately 25% of matching observations.',
  }),
  filter: Schema.Array(EvaluationRuleReadFilterSchema).annotate({
    description:
      'List of stored filter conditions returned verbatim. Filters with a `key` use the keyed response shape; all others use the base shape. These response shapes are not broken down by internal filter type. An empty list matches every incoming object.',
  }),
  evaluatorAssignments: Schema.Array(EvaluatorAssignmentSchema).annotate({
    description: 'Evaluators attached to this rule in deterministic assignment order.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the evaluation rule was created.' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the evaluation rule was last updated.' }),
})
  .annotate({
    description:
      'Live evaluation rule for incoming observations.\n\nA rule determines which evaluators should be used, which observations should trigger scoring, how often scoring should run, and which observation fields should populate prompt variables.',
  })
  .annotate({ identifier: 'EvaluationRule' })

export type EvaluationRule = Schema.Schema.Type<typeof EvaluationRuleSchema>

export const CreateEvaluationRuleRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Human-readable rule name. Names are not identifiers and do not need to be unique.',
  }),
  enabled: Schema.Boolean.annotate({
    description:
      'Whether live execution should start immediately. Enabled rules require at least one evaluator assignment.',
  }),
  sampling: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Fraction of matching observations to evaluate. Omit this field to use the default of `1`, which evaluates every match. `null` is not accepted.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.NullOr(Schema.Array(EvaluationRuleFilterSchema)).annotate({
      description:
        'Conditions used to select observations. Defaults to an empty list, which matches every incoming observation.',
    }),
  ),
  evaluatorAssignments: Schema.Array(EvaluationRuleEvaluatorAssignmentInputSchema).annotate({
    description:
      'Evaluators to attach to this rule. Disabled rules may use an empty list as a draft.',
  }),
}).annotate({ identifier: 'CreateEvaluationRuleRequest' })

export type CreateEvaluationRuleRequest = Schema.Schema.Type<
  typeof CreateEvaluationRuleRequestSchema
>

export const UpdateEvaluationRuleRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'New human-readable rule name.' }),
  ),
  enabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'New desired live-execution state.' }),
  ),
  sampling: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'New fraction of matching observations to evaluate. Omit to keep the current value.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.NullOr(Schema.Array(EvaluationRuleFilterSchema)).annotate({
      description:
        'Complete replacement filter list. An empty list matches every incoming observation.',
    }),
  ),
  evaluatorAssignments: Schema.optionalKey(
    Schema.NullOr(Schema.Array(EvaluationRuleEvaluatorAssignmentInputSchema)).annotate({
      description: 'Complete replacement assignment list. An empty list disables the rule.',
    }),
  ),
})
  .annotate({ description: 'At least one field must be provided.' })
  .annotate({ identifier: 'UpdateEvaluationRuleRequest' })

export type UpdateEvaluationRuleRequest = Schema.Schema.Type<
  typeof UpdateEvaluationRuleRequestSchema
>

export const UtilsCursorMetaResponseSchema = Schema.Struct({
  cursor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Opaque cursor for the next page. Omitted when there is no next page.',
    }),
  ),
})
  .annotate({ description: 'Metadata for cursor-based pagination.' })
  .annotate({ identifier: 'utilsCursorMetaResponse' })

export type UtilsCursorMetaResponse = Schema.Schema.Type<typeof UtilsCursorMetaResponseSchema>

export const CursorMetaSchema = UtilsCursorMetaResponseSchema.annotate({
  description: 'Cursor pagination metadata.',
}).annotate({ identifier: 'CursorMeta' })

export type CursorMeta = Schema.Schema.Type<typeof CursorMetaSchema>

export const EvaluationRulesPageSchema = Schema.Struct({
  data: Schema.Array(EvaluationRuleSchema).annotate({
    description: 'Evaluation rules for this page.',
  }),
  meta: CursorMetaSchema.annotate({ description: 'Cursor pagination metadata.' }),
}).annotate({ identifier: 'EvaluationRulesPage' })

export type EvaluationRulesPage = Schema.Schema.Type<typeof EvaluationRulesPageSchema>

export const DeletedEvaluationRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Identifier of the deleted evaluation rule.' }),
})
  .annotate({ description: 'Confirmation returned after successful evaluation-rule deletion.' })
  .annotate({ identifier: 'DeletedEvaluationRule' })

export type DeletedEvaluationRule = Schema.Schema.Type<typeof DeletedEvaluationRuleSchema>

export const EvaluatorModelConfigSchema = Schema.Struct({
  provider: Schema.String.annotate({
    description:
      'Provider identifier, for example `openai` or `anthropic`.\n\nTo discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values.',
  }),
  model: Schema.String.annotate({
    description: 'Model identifier exposed by the provider, for example `gpt-4.1-mini`.',
  }),
})
  .annotate({
    description:
      "Explicit model configuration for an evaluator.\n\nIf the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model.\nIf provided, the model must be available to the project when the evaluator or evaluation rule is enabled.",
  })
  .annotate({ identifier: 'EvaluatorModelConfig' })

export type EvaluatorModelConfig = Schema.Schema.Type<typeof EvaluatorModelConfigSchema>

export const EvaluatorChatMessageRoleSchema = Schema.Literals(['system', 'user', 'assistant'])
  .annotate({ description: 'Role of an evaluator prompt message.' })
  .annotate({ identifier: 'EvaluatorChatMessageRole' })

export type EvaluatorChatMessageRole = Schema.Schema.Type<typeof EvaluatorChatMessageRoleSchema>

export const EvaluatorChatMessageSchema = Schema.Struct({
  role: EvaluatorChatMessageRoleSchema,
  content: Schema.String.annotate({
    description: 'Message content. Evaluator variables use `{{variable}}` syntax.',
  }),
})
  .annotate({ description: 'One chat message in an evaluator prompt.' })
  .annotate({ identifier: 'EvaluatorChatMessage' })

export type EvaluatorChatMessage = Schema.Schema.Type<typeof EvaluatorChatMessageSchema>

export const EvaluatorChatPromptSchema = Schema.Array(EvaluatorChatMessageSchema)
  .annotate({
    description:
      'An ordered list of chat messages. A system message is only allowed as the first message.',
  })
  .annotate({ identifier: 'EvaluatorChatPrompt' })

export type EvaluatorChatPrompt = Schema.Schema.Type<typeof EvaluatorChatPromptSchema>

export const EvaluatorChatPromptInputSchema = Schema.Union([
  Schema.String,
  EvaluatorChatPromptSchema,
])
  .annotate({ description: 'A user prompt string shortcut, or an ordered list of chat messages.' })
  .annotate({ identifier: 'EvaluatorChatPromptInput' })

export type EvaluatorChatPromptInput = Schema.Schema.Type<typeof EvaluatorChatPromptInputSchema>

export const EvaluatorVersionBaseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Stable identifier of this evaluator version.' }),
  version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Monotonically increasing evaluator version number.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when this evaluator version was created.' }),
  createdBy: Schema.NullOr(CreatorSchema).annotate({
    description: 'User who created this version, or `null` when no user can be resolved.',
  }),
}).annotate({ identifier: 'EvaluatorVersionBase' })

export type EvaluatorVersionBase = Schema.Schema.Type<typeof EvaluatorVersionBaseSchema>

export const LlmAsJudgeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type LlmAsJudgeEvaluatorVersion = Schema.Schema.Type<typeof LlmAsJudgeEvaluatorVersionSchema>

export const CodeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type CodeEvaluatorVersion = Schema.Schema.Type<typeof CodeEvaluatorVersionSchema>

export const DecisionModelEntrySchema = Schema.Union([
  Schema.String,
  Schema.Unknown,
  Schema.Array(Schema.Unknown),
  Schema.Number,
  Schema.Boolean,
])
  .annotate({
    description:
      'Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions.',
  })
  .annotate({ identifier: 'DecisionModelEntry' })

export type DecisionModelEntry = Schema.Schema.Type<typeof DecisionModelEntrySchema>

export const DecisionModelChoiceCriterionSchema = Schema.Struct({
  value: Schema.String.annotate({
    description:
      'Answer value stored as the categorical score value. Must be unique within the question.',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(DecisionModelEntrySchema).annotate({
      description: 'Optional description of when this answer applies.',
    }),
  ),
})
  .annotate({ description: 'One allowed answer of a `choice` question.' })
  .annotate({ identifier: 'DecisionModelChoiceCriterion' })

export type DecisionModelChoiceCriterion = Schema.Schema.Type<
  typeof DecisionModelChoiceCriterionSchema
>

export const DecisionModelScoreCriterionSchema = Schema.Struct({
  description: DecisionModelEntrySchema.annotate({ description: 'Description of this level.' }),
})
  .annotate({ description: 'One level of a `score` question, ordered from lowest to highest.' })
  .annotate({ identifier: 'DecisionModelScoreCriterion' })

export type DecisionModelScoreCriterion = Schema.Schema.Type<
  typeof DecisionModelScoreCriterionSchema
>

export const DecisionModelBooleanCriterionSchema = Schema.Struct({
  description: DecisionModelEntrySchema.annotate({
    description: 'Description of when this answer applies.',
  }),
})
  .annotate({ description: 'One answer of a `boolean` question.' })
  .annotate({ identifier: 'DecisionModelBooleanCriterion' })

export type DecisionModelBooleanCriterion = Schema.Schema.Type<
  typeof DecisionModelBooleanCriterionSchema
>

export const DecisionModelBooleanCriteriaSchema = Schema.Struct({
  true: Schema.optionalKey(
    Schema.NullOr(DecisionModelBooleanCriterionSchema).annotate({
      description: 'When the statement is true.',
    }),
  ),
  false: Schema.optionalKey(
    Schema.NullOr(DecisionModelBooleanCriterionSchema).annotate({
      description: 'When the statement is false.',
    }),
  ),
})
  .annotate({
    description:
      'Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies.',
  })
  .annotate({ identifier: 'DecisionModelBooleanCriteria' })

export type DecisionModelBooleanCriteria = Schema.Schema.Type<
  typeof DecisionModelBooleanCriteriaSchema
>

export const DecisionModelChoiceQuestionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Question identifier. Must be unique within the evaluator.',
  }),
  scoreName: Schema.String.annotate({
    description: 'Name of the score this question produces. Must be unique within the evaluator.',
  }),
  instructions: DecisionModelEntrySchema.annotate({
    description:
      'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  }),
  criteria: Schema.Array(DecisionModelChoiceCriterionSchema).annotate({
    description: 'The allowed answers. Between 2 and 255, with unique values.',
  }),
})
  .annotate({ description: 'Pick one of a fixed list of options. Produces a categorical score.' })
  .annotate({ identifier: 'DecisionModelChoiceQuestion' })

export type DecisionModelChoiceQuestion = Schema.Schema.Type<
  typeof DecisionModelChoiceQuestionSchema
>

export const DecisionModelScoreQuestionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Question identifier. Must be unique within the evaluator.',
  }),
  scoreName: Schema.String.annotate({
    description: 'Name of the score this question produces. Must be unique within the evaluator.',
  }),
  instructions: DecisionModelEntrySchema.annotate({
    description:
      'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  }),
  criteria: Schema.Array(DecisionModelScoreCriterionSchema).annotate({
    description: 'The levels of the scale. Between 2 and 10, ordered from lowest to highest.',
  }),
})
  .annotate({ description: 'Rate on an ordered scale. Produces a numeric score.' })
  .annotate({ identifier: 'DecisionModelScoreQuestion' })

export type DecisionModelScoreQuestion = Schema.Schema.Type<typeof DecisionModelScoreQuestionSchema>

export const DecisionModelBooleanQuestionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Question identifier. Must be unique within the evaluator.',
  }),
  scoreName: Schema.String.annotate({
    description: 'Name of the score this question produces. Must be unique within the evaluator.',
  }),
  instructions: DecisionModelEntrySchema.annotate({
    description:
      'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  }),
  criteria: Schema.optionalKey(
    Schema.NullOr(DecisionModelBooleanCriteriaSchema).annotate({
      description: 'Optional descriptions of when the statement is true and when it is false.',
    }),
  ),
})
  .annotate({
    description:
      'Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true.',
  })
  .annotate({ identifier: 'DecisionModelBooleanQuestion' })

export type DecisionModelBooleanQuestion = Schema.Schema.Type<
  typeof DecisionModelBooleanQuestionSchema
>

export const DecisionModelQuestionSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('choice')) })
    const M1 = DecisionModelChoiceQuestionSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('score')) })
    const M1 = DecisionModelScoreQuestionSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('boolean')) })
    const M1 = DecisionModelBooleanQuestionSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'One typed question answered by a decision-model evaluator. Each question produces one score.',
  })
  .annotate({ identifier: 'DecisionModelQuestion' })

export type DecisionModelQuestion = Schema.Schema.Type<typeof DecisionModelQuestionSchema>

export const DecisionModelEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type DecisionModelEvaluatorVersion = Schema.Schema.Type<
  typeof DecisionModelEvaluatorVersionSchema
>

export const EvaluatorVersionSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('llm_as_judge')) })
    const M1 = LlmAsJudgeEvaluatorVersionSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('code')) })
    const M1 = CodeEvaluatorVersionSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('decision_model')) })
    const M1 = DecisionModelEvaluatorVersionSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'EvaluatorVersion' })

export type EvaluatorVersion = Schema.Schema.Type<typeof EvaluatorVersionSchema>

export const EvaluationRuleAssignmentSchema = Schema.Struct({
  evaluationRuleId: Schema.String.annotate({
    description: 'Stable identifier of the assigned evaluation rule.',
  }),
  variableMappingOverride: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PromptVariableMappingSchema)).annotate({
      description:
        "Rule-specific variable mapping override. Omitted when the evaluator's latest default mapping is inherited. Legacy mappings use the explicit `legacy` variant.",
    }),
  ),
})
  .annotate({ description: 'Evaluation-rule assignment associated with this evaluator.' })
  .annotate({ identifier: 'EvaluationRuleAssignment' })

export type EvaluationRuleAssignment = Schema.Schema.Type<typeof EvaluationRuleAssignmentSchema>

export const EvaluatorStatusSchema = Schema.Literals(['active', 'paused'])
  .annotate({
    description:
      'Effective evaluator runtime status.\n\n- `active`: the evaluator can run.\n- `paused`: Langfuse paused execution until the underlying issue is resolved.',
  })
  .annotate({ identifier: 'EvaluatorStatus' })

export type EvaluatorStatus = Schema.Schema.Type<typeof EvaluatorStatusSchema>

export const EvaluatorBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Stable identifier of this evaluator across all versions.',
  }),
  name: Schema.String.annotate({
    description:
      'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Optional human-readable evaluator description.',
  }),
  createdBy: Schema.NullOr(CreatorSchema).annotate({
    description: 'User who created this evaluator, or `null` when no user can be resolved.',
  }),
  status: EvaluatorStatusSchema.annotate({
    description: 'Effective evaluator status after Langfuse validates its runtime configuration.',
  }),
  pausedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Timestamp when the evaluator was paused, otherwise `null`.' }),
  pausedReason: Schema.NullOr(Schema.String).annotate({
    description: 'Machine-readable reason when `status=paused`, otherwise `null`.',
  }),
  pausedMessage: Schema.NullOr(Schema.String).annotate({
    description: 'Human-readable explanation when `status=paused`, otherwise `null`.',
  }),
  evaluationRuleAssignments: Schema.Array(EvaluationRuleAssignmentSchema).annotate({
    description:
      'All modern and legacy evaluation-rule assignments in newest-assignment-first order. Rule-specific mappings are exposed as `variableMappingOverride`; inherited defaults are omitted.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the evaluator was created.' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the evaluator was last updated.' }),
  versionId: Schema.String.annotate({
    description: 'Stable identifier of the latest evaluator version.',
  }),
  version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Monotonically increasing latest evaluator version number.',
  }),
  versionCreatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the latest evaluator version was created.' }),
  versionCreatedBy: Schema.NullOr(CreatorSchema).annotate({
    description:
      'User who created the latest evaluator version, or `null` when no user can be resolved.',
  }),
}).annotate({ identifier: 'EvaluatorBase' })

export type EvaluatorBase = Schema.Schema.Type<typeof EvaluatorBaseSchema>

export const LlmAsJudgeEvaluatorSchema = EvaluatorBaseSchema

export type LlmAsJudgeEvaluator = Schema.Schema.Type<typeof LlmAsJudgeEvaluatorSchema>

export const CodeEvaluatorSchema = EvaluatorBaseSchema

export type CodeEvaluator = Schema.Schema.Type<typeof CodeEvaluatorSchema>

export const DecisionModelEvaluatorSchema = EvaluatorBaseSchema

export type DecisionModelEvaluator = Schema.Schema.Type<typeof DecisionModelEvaluatorSchema>

export const EvaluatorSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('llm_as_judge')) })
    const M1 = LlmAsJudgeEvaluatorSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('code')) })
    const M1 = CodeEvaluatorSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('decision_model')) })
    const M1 = DecisionModelEvaluatorSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'One evaluator that can be used for scoring.\n\nAn evaluator describes **how** to score data. Associated evaluation rules describe **which** live objects should be evaluated.',
  })
  .annotate({ identifier: 'Evaluator' })

export type Evaluator = Schema.Schema.Type<typeof EvaluatorSchema>

export const CreateLlmAsJudgeEvaluatorRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional human-readable evaluator description.',
    }),
  ),
  type: Schema.Literal('llm_as_judge').annotate({ description: 'Evaluator type.' }),
  prompt: EvaluatorChatPromptInputSchema.annotate({
    description: 'User prompt string shortcut or an ordered list of chat messages.',
  }),
  modelConfig: Schema.optionalKey(
    Schema.NullOr(EvaluatorModelConfigSchema).annotate({
      description:
        "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
    }),
  ),
  variableMapping: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PromptVariableMappingInputSchema)).annotate({
      description: 'Default prompt-variable mapping, or `null` when no default is configured.',
    }),
  ),
  outputDefinition: EvaluatorOutputDefinitionSchema.annotate({
    description:
      'Structured output schema returned by this evaluator. Do not include an internal persistence version.',
  }),
}).annotate({ identifier: 'CreateLlmAsJudgeEvaluatorRequest' })

export type CreateLlmAsJudgeEvaluatorRequest = Schema.Schema.Type<
  typeof CreateLlmAsJudgeEvaluatorRequestSchema
>

export const CreateCodeEvaluatorRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional human-readable evaluator description.',
    }),
  ),
  type: Schema.Literal('code').annotate({ description: 'Evaluator type.' }),
  sourceCode: Schema.String.annotate({
    description: 'Source code executed for each matched observation.',
  }),
  sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema.annotate({
    description: 'Runtime language used to execute the source code.',
  }),
}).annotate({ identifier: 'CreateCodeEvaluatorRequest' })

export type CreateCodeEvaluatorRequest = Schema.Schema.Type<typeof CreateCodeEvaluatorRequestSchema>

export const CreateDecisionModelEvaluatorRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional human-readable evaluator description.',
    }),
  ),
  type: Schema.Literal('decision_model').annotate({ description: 'Evaluator type.' }),
  questions: Schema.Array(DecisionModelQuestionSchema).annotate({
    description: 'Between 1 and 50 typed questions. Question ids and score names must be unique.',
  }),
  modelConfig: EvaluatorModelConfigSchema.annotate({
    description:
      'Decision-model connection and model. Required.\n\nThe provider must be a decision-model connection of the project. Call `GET /api/public/llm-connections` to discover available providers.',
  }),
  variableMapping: Schema.Array(PromptVariableMappingInputSchema).annotate({
    description:
      'At least one mapping from observation data to a state key. Each `variable` is a state key that starts with a letter or underscore and contains only letters, digits, and underscores.',
  }),
}).annotate({ identifier: 'CreateDecisionModelEvaluatorRequest' })

export type CreateDecisionModelEvaluatorRequest = Schema.Schema.Type<
  typeof CreateDecisionModelEvaluatorRequestSchema
>

export const CreateEvaluatorRequestSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('llm_as_judge')) })
    const M1 = CreateLlmAsJudgeEvaluatorRequestSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('code')) })
    const M1 = CreateCodeEvaluatorRequestSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('decision_model')) })
    const M1 = CreateDecisionModelEvaluatorRequestSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'Initial evaluator definition with metadata and definition fields at the same level. The returned evaluator starts at version `1`.',
  })
  .annotate({ identifier: 'CreateEvaluatorRequest' })

export type CreateEvaluatorRequest = Schema.Schema.Type<typeof CreateEvaluatorRequestSchema>

export const UpdateEvaluatorMetadataRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'New human-readable evaluator name.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'New description. Set to `null` to clear it.',
    }),
  ),
})
  .annotate({ description: 'Metadata-only update. At least one field must be provided.' })
  .annotate({ identifier: 'UpdateEvaluatorMetadataRequest' })

export type UpdateEvaluatorMetadataRequest = Schema.Schema.Type<
  typeof UpdateEvaluatorMetadataRequestSchema
>

export const UpdateLlmAsJudgeEvaluatorRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'New human-readable evaluator name.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'New description. Set to `null` to clear it.',
    }),
  ),
  type: Schema.Literal('llm_as_judge').annotate({
    description: 'Evaluator type. The type of an existing evaluator cannot change.',
  }),
  prompt: EvaluatorChatPromptInputSchema.annotate({
    description: 'Complete replacement user prompt string or an ordered list of chat messages.',
  }),
  modelConfig: Schema.optionalKey(
    Schema.NullOr(EvaluatorModelConfigSchema).annotate({
      description:
        "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
    }),
  ),
  variableMapping: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PromptVariableMappingInputSchema)).annotate({
      description:
        'Complete replacement default variable mapping, or `null` when no default is configured.',
    }),
  ),
  outputDefinition: EvaluatorOutputDefinitionSchema.annotate({
    description:
      'Complete replacement output schema. Do not include an internal persistence version.',
  }),
}).annotate({ identifier: 'UpdateLlmAsJudgeEvaluatorRequest' })

export type UpdateLlmAsJudgeEvaluatorRequest = Schema.Schema.Type<
  typeof UpdateLlmAsJudgeEvaluatorRequestSchema
>

export const UpdateCodeEvaluatorRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'New human-readable evaluator name.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'New description. Set to `null` to clear it.',
    }),
  ),
  type: Schema.Literal('code').annotate({
    description: 'Evaluator type. The type of an existing evaluator cannot change.',
  }),
  sourceCode: Schema.String.annotate({ description: 'Complete replacement source code.' }),
  sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema.annotate({
    description: 'Runtime language used to execute the source code.',
  }),
}).annotate({ identifier: 'UpdateCodeEvaluatorRequest' })

export type UpdateCodeEvaluatorRequest = Schema.Schema.Type<typeof UpdateCodeEvaluatorRequestSchema>

export const UpdateDecisionModelEvaluatorRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'New human-readable evaluator name.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'New description. Set to `null` to clear it.',
    }),
  ),
  type: Schema.Literal('decision_model').annotate({
    description: 'Evaluator type. The type of an existing evaluator cannot change.',
  }),
  questions: Schema.Array(DecisionModelQuestionSchema).annotate({
    description: 'Complete replacement list of typed questions.',
  }),
  modelConfig: EvaluatorModelConfigSchema.annotate({
    description: 'Decision-model connection and model. Required.',
  }),
  variableMapping: Schema.Array(PromptVariableMappingInputSchema).annotate({
    description: 'Complete replacement mapping from observation data to state keys.',
  }),
}).annotate({ identifier: 'UpdateDecisionModelEvaluatorRequest' })

export type UpdateDecisionModelEvaluatorRequest = Schema.Schema.Type<
  typeof UpdateDecisionModelEvaluatorRequestSchema
>

export const UpdateEvaluatorRequestSchema = Schema.Union([
  UpdateEvaluatorMetadataRequestSchema,
  UpdateLlmAsJudgeEvaluatorRequestSchema,
  UpdateCodeEvaluatorRequestSchema,
  UpdateDecisionModelEvaluatorRequestSchema,
])
  .annotate({
    description:
      'Metadata-only update or complete flattened definition replacement. At least one field must be provided.',
  })
  .annotate({ identifier: 'UpdateEvaluatorRequest' })

export type UpdateEvaluatorRequest = Schema.Schema.Type<typeof UpdateEvaluatorRequestSchema>

export const EvaluatorsPageSchema = Schema.Struct({
  data: Schema.Array(EvaluatorSchema).annotate({ description: 'Evaluators for this page.' }),
  meta: CursorMetaSchema.annotate({ description: 'Cursor pagination metadata.' }),
}).annotate({ identifier: 'EvaluatorsPage' })

export type EvaluatorsPage = Schema.Schema.Type<typeof EvaluatorsPageSchema>

export const EvaluatorVersionsPageSchema = Schema.Struct({
  data: Schema.Array(EvaluatorVersionSchema).annotate({
    description: 'Evaluator versions for this page in newest-first order.',
  }),
  meta: CursorMetaSchema.annotate({ description: 'Cursor pagination metadata.' }),
}).annotate({ identifier: 'EvaluatorVersionsPage' })

export type EvaluatorVersionsPage = Schema.Schema.Type<typeof EvaluatorVersionsPageSchema>

export const DeletedEvaluatorSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Identifier of the deleted evaluator.' }),
})
  .annotate({ description: 'Confirmation returned after successful evaluator deletion.' })
  .annotate({ identifier: 'DeletedEvaluator' })

export type DeletedEvaluator = Schema.Schema.Type<typeof DeletedEvaluatorSchema>

export const ScoreSubjectTraceV3Schema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The trace ID.' }),
}).annotate({ identifier: 'ScoreSubjectTraceV3' })

export type ScoreSubjectTraceV3 = Schema.Schema.Type<typeof ScoreSubjectTraceV3Schema>

export const ScoreSubjectObservationV3Schema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The observation ID.' }),
  traceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The parent trace ID, if available.' }),
  ),
}).annotate({ identifier: 'ScoreSubjectObservationV3' })

export type ScoreSubjectObservationV3 = Schema.Schema.Type<typeof ScoreSubjectObservationV3Schema>

export const ScoreSubjectSessionV3Schema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The session ID.' }),
}).annotate({ identifier: 'ScoreSubjectSessionV3' })

export type ScoreSubjectSessionV3 = Schema.Schema.Type<typeof ScoreSubjectSessionV3Schema>

export const ScoreSubjectExperimentV3Schema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The dataset run ID (experiment ID).' }),
}).annotate({ identifier: 'ScoreSubjectExperimentV3' })

export type ScoreSubjectExperimentV3 = Schema.Schema.Type<typeof ScoreSubjectExperimentV3Schema>

export const ScoreSubjectV3Schema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ kind: Schema.optionalKey(Schema.Literal('trace')) })
    const M1 = ScoreSubjectTraceV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ kind: Schema.optionalKey(Schema.Literal('observation')) })
    const M1 = ScoreSubjectObservationV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ kind: Schema.optionalKey(Schema.Literal('session')) })
    const M1 = ScoreSubjectSessionV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ kind: Schema.optionalKey(Schema.Literal('experiment')) })
    const M1 = ScoreSubjectExperimentV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment.',
  })
  .annotate({ identifier: 'ScoreSubjectV3' })

export type ScoreSubjectV3 = Schema.Schema.Type<typeof ScoreSubjectV3Schema>

export const BaseScoreV3Schema = Schema.Struct({
  id: Schema.String,
  projectId: Schema.String,
  name: Schema.String,
  source: ScoreSourceSchema,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  environment: Schema.String.annotate({
    description: 'The environment from which this score originated.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  comment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optional comment attached to the score. Present when "details" is included in the fields parameter.',
    }),
  ),
  configId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter.',
    }),
  ),
  authorUserId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The user who created this score, if available. Present when "annotation" is included in the fields parameter.',
    }),
  ),
  queueId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.NullOr(ScoreSubjectV3Schema).annotate({
      description:
        'The entity this score is attached to (trace, observation, session, or experiment). Present when "subject" is included in the fields parameter.',
    }),
  ),
}).annotate({ identifier: 'BaseScoreV3' })

export type BaseScoreV3 = Schema.Schema.Type<typeof BaseScoreV3Schema>

export const NumericScoreV3Schema = BaseScoreV3Schema

export type NumericScoreV3 = Schema.Schema.Type<typeof NumericScoreV3Schema>

export const BooleanScoreV3Schema = BaseScoreV3Schema

export type BooleanScoreV3 = Schema.Schema.Type<typeof BooleanScoreV3Schema>

export const CategoricalScoreV3Schema = BaseScoreV3Schema

export type CategoricalScoreV3 = Schema.Schema.Type<typeof CategoricalScoreV3Schema>

export const TextScoreV3Schema = BaseScoreV3Schema

export type TextScoreV3 = Schema.Schema.Type<typeof TextScoreV3Schema>

export const CorrectionScoreV3Schema = BaseScoreV3Schema

export type CorrectionScoreV3 = Schema.Schema.Type<typeof CorrectionScoreV3Schema>

export const ScoreV3Schema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('NUMERIC')) })
    const M1 = NumericScoreV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('BOOLEAN')) })
    const M1 = BooleanScoreV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('CATEGORICAL')) })
    const M1 = CategoricalScoreV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('TEXT')) })
    const M1 = TextScoreV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ dataType: Schema.optionalKey(Schema.Literal('CORRECTION')) })
    const M1 = CorrectionScoreV3Schema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'ScoreV3' })

export type ScoreV3 = Schema.Schema.Type<typeof ScoreV3Schema>

export const ExperimentSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.NullOr(Schema.String),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Start of the experiment, i.e. the earliest event within the\nrequested time range. Clipped to `fromStartTime` when the\nexperiment started before the requested range.',
  }),
  endTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'End of the experiment, i.e. the latest event end within the\nrequested time range.',
  }),
  itemCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of experiment items within the requested time range.',
  }),
  datasetId: Schema.NullOr(Schema.String).annotate({
    description: 'Null when the experiment is not associated with a dataset.',
  }),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Included only when `fields=metadata` is requested.',
    }),
  ),
  scores: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ScoreV3Schema)).annotate({
      description:
        'Included only when `fields=scores` is requested. Contains scores directly attached to the experiment.',
    }),
  ),
}).annotate({ identifier: 'Experiment' })

export type Experiment = Schema.Schema.Type<typeof ExperimentSchema>

export const ExperimentsResponseMetaSchema = UtilsCursorMetaResponseSchema.annotate({
  description: 'Metadata for cursor-based pagination.',
}).annotate({ identifier: 'ExperimentsResponseMeta' })

export type ExperimentsResponseMeta = Schema.Schema.Type<typeof ExperimentsResponseMetaSchema>

export const ExperimentsResponseSchema = Schema.Struct({
  data: Schema.Array(ExperimentSchema),
  meta: ExperimentsResponseMetaSchema,
}).annotate({ identifier: 'ExperimentsResponse' })

export type ExperimentsResponse = Schema.Schema.Type<typeof ExperimentsResponseSchema>

export const ExperimentItemSchema = Schema.Struct({
  id: Schema.String,
  traceId: Schema.String,
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  endTime: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  level: ObservationLevelSchema,
  environment: Schema.String,
  experimentId: Schema.String,
  experimentName: Schema.String,
  experimentItemId: Schema.String,
  experimentDatasetId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Included when `fields=dataset` is requested.',
    }),
  ),
  experimentItemVersion: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Included when `fields=dataset` is requested.' }),
  ),
  input: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Included when `fields=io` is requested.',
    }),
  ),
  output: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Included when `fields=io` is requested.',
    }),
  ),
  expectedOutput: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Included when `fields=io` is requested.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Included when `fields=metadata` is requested.',
    }),
  ),
  experimentItemMetadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Included when `fields=itemMetadata` is requested.',
    }),
  ),
  experimentMetadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Included when `fields=experimentMetadata` is requested.',
    }),
  ),
  experimentDescription: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Included when `fields=experimentMetadata` is requested.',
    }),
  ),
  scores: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ScoreV3Schema)).annotate({
      description:
        'Included only when `fields=scores` is requested. Contains item and trace scores only; experiment-level scores are returned by the experiments endpoint.',
    }),
  ),
}).annotate({ identifier: 'ExperimentItem' })

export type ExperimentItem = Schema.Schema.Type<typeof ExperimentItemSchema>

export const ExperimentItemsResponseSchema = Schema.Struct({
  data: Schema.Array(ExperimentItemSchema),
  meta: ExperimentsResponseMetaSchema,
}).annotate({ identifier: 'ExperimentItemsResponse' })

export type ExperimentItemsResponse = Schema.Schema.Type<typeof ExperimentItemsResponseSchema>

export const FeedbackTargetTypeSchema = Schema.Literals([
  'skill',
  'mcp-tool',
  'cli',
  'docs',
  'public-api',
  'other',
]).annotate({ identifier: 'FeedbackTargetType' })

export type FeedbackTargetType = Schema.Schema.Type<typeof FeedbackTargetTypeSchema>

export const SubmitFeedbackRequestSchema = Schema.Struct({
  targetType: FeedbackTargetTypeSchema.annotate({
    description: 'Category of the thing the feedback is about.',
  }),
  target: Schema.String.annotate({
    description:
      "The specific instance within targetType: the skill name, MCP tool name, CLI command, API endpoint path, or docs page path (e.g. 'queryMetrics', '/docs/mcp'). An identifier, not a sentence. Must be between 1 and 200 characters.",
  }),
  feedback: Schema.String.annotate({
    description:
      'Concise feedback text approved by the user. Must be between 1 and 3000 characters.',
  }),
  goal: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optional user-approved goal or use case they were trying to achieve. Must be between 1 and 1500 characters when provided. Do not include secrets, customer data, trace payloads, or broad unrelated context.',
    }),
  ),
  referenceUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optional HTTP(S) reference URL. Langfuse stores it as text for triage and does not fetch it.',
    }),
  ),
}).annotate({ identifier: 'SubmitFeedbackRequest' })

export type SubmitFeedbackRequest = Schema.Schema.Type<typeof SubmitFeedbackRequestSchema>

export const SubmitFeedbackResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Correlation ID for the submitted feedback.' }),
}).annotate({ identifier: 'SubmitFeedbackResponse' })

export type SubmitFeedbackResponse = Schema.Schema.Type<typeof SubmitFeedbackResponseSchema>

export const HealthResponseSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Langfuse server version' }),
  status: Schema.String,
}).annotate({ identifier: 'HealthResponse' })

export type HealthResponse = Schema.Schema.Type<typeof HealthResponseSchema>

export const LlmConnectionSchema = Schema.Struct({
  id: Schema.String,
  provider: Schema.String.annotate({
    description:
      "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
  }),
  adapter: Schema.String.annotate({ description: 'The adapter used to interface with the LLM' }),
  displaySecretKey: Schema.String.annotate({
    description: 'Masked version of the secret key for display purposes',
  }),
  baseURL: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom base URL for the LLM API' }),
  ),
  customModels: Schema.Array(Schema.String).annotate({
    description: 'List of custom model names available for this connection',
  }),
  withDefaultModels: Schema.Boolean.annotate({
    description: 'Whether to include default models for this adapter',
  }),
  extraHeaderKeys: Schema.Array(Schema.String).annotate({
    description: 'Keys of extra headers sent with requests (values excluded for security)',
  }),
  config: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Adapter-specific configuration. Required for Bedrock (`{"region":"us-east-1"}`, optionally with `"customModelConfig"`), optional for OpenAI (`{"useResponsesApi":true}`), optional for VertexAI (`{"location":"us-central1"}`), not used by other adapters.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ description: 'LLM API connection configuration (secrets excluded)' })
  .annotate({ identifier: 'LlmConnection' })

export type LlmConnection = Schema.Schema.Type<typeof LlmConnectionSchema>

export const PaginatedLlmConnectionsSchema = Schema.Struct({
  data: Schema.Array(LlmConnectionSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'PaginatedLlmConnections' })

export type PaginatedLlmConnections = Schema.Schema.Type<typeof PaginatedLlmConnectionsSchema>

export const LlmAdapterSchema = Schema.Literals([
  'anthropic',
  'openai',
  'azure',
  'bedrock',
  'google-vertex-ai',
  'google-ai-studio',
]).annotate({ identifier: 'LlmAdapter' })

export type LlmAdapter = Schema.Schema.Type<typeof LlmAdapterSchema>

export const UpsertLlmConnectionRequestSchema = Schema.Struct({
  provider: Schema.String.annotate({
    description:
      "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
  }),
  adapter: LlmAdapterSchema.annotate({ description: 'The adapter used to interface with the LLM' }),
  secretKey: Schema.String.annotate({ description: 'Secret key for the LLM API.' }),
  baseURL: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom base URL for the LLM API' }),
  ),
  customModels: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'List of custom model names',
    }),
  ),
  withDefaultModels: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether to include default models. Default is true.',
    }),
  ),
  extraHeaders: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description: 'Extra headers to send with requests',
    }),
  ),
  config: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`)\n  Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile ARNs, whose id does not show that they run an Anthropic model.\n- **OpenAI**: Optional. If provided, must be `{"useResponsesApi": <boolean>}` to control whether Langfuse routes calls through OpenAI\'s Responses API. - **VertexAI**: Optional. If provided, must be `{"location": "<gcp-location>"}` (e.g., `{"location":"us-central1"}`) - **Other adapters**: Not supported. Omit this field or set to null.',
    }),
  ),
})
  .annotate({ description: 'Request to create or update an LLM connection (upsert)' })
  .annotate({ identifier: 'UpsertLlmConnectionRequest' })

export type UpsertLlmConnectionRequest = Schema.Schema.Type<typeof UpsertLlmConnectionRequestSchema>

export const DeleteLlmConnectionResponseSchema = Schema.Struct({ message: Schema.String }).annotate(
  { identifier: 'DeleteLlmConnectionResponse' },
)

export type DeleteLlmConnectionResponse = Schema.Schema.Type<
  typeof DeleteLlmConnectionResponseSchema
>

export const GetMediaResponseSchema = Schema.Struct({
  mediaId: Schema.String.annotate({
    description: 'The unique langfuse identifier of a media record',
  }),
  contentType: Schema.String.annotate({ description: 'The MIME type of the media record' }),
  contentLength: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The size of the media record in bytes',
  }),
  uploadedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time when the media record was uploaded' }),
  url: Schema.String.annotate({ description: 'The download URL of the media record' }),
  urlExpiry: Schema.String.annotate({
    description: 'The expiry date and time of the media record download URL',
  }),
}).annotate({ identifier: 'GetMediaResponse' })

export type GetMediaResponse = Schema.Schema.Type<typeof GetMediaResponseSchema>

export const PatchMediaBodySchema = Schema.Struct({
  uploadedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time when the media record was uploaded' }),
  uploadHttpStatus: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The HTTP status code of the upload',
  }),
  uploadHttpError: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The HTTP error message of the upload' }),
  ),
  uploadTimeMs: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The time in milliseconds it took to upload the media record',
    }),
  ),
}).annotate({ identifier: 'PatchMediaBody' })

export type PatchMediaBody = Schema.Schema.Type<typeof PatchMediaBodySchema>

export const MediaContentTypeSchema = Schema.Literals([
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
  .annotate({ description: 'The MIME type of the media record' })
  .annotate({ identifier: 'MediaContentType' })

export type MediaContentType = Schema.Schema.Type<typeof MediaContentTypeSchema>

export const GetMediaUploadUrlRequestSchema = Schema.Struct({
  traceId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The trace the media is associated with. Null for dataset item media uploads.',
    }),
  ),
  observationId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null.',
    }),
  ),
  datasetId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The dataset the media belongs to. Null for trace/observation media uploads.',
    }),
  ),
  datasetItemId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads.',
    }),
  ),
  contentType: MediaContentTypeSchema,
  contentLength: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The size of the media record in bytes',
  }),
  sha256Hash: Schema.String.annotate({ description: 'The SHA-256 hash of the media record' }),
  field: Schema.String.annotate({
    description:
      'The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item).',
  }),
})
  .annotate({
    description:
      'Request a presigned media upload URL. Provide exactly one context: a trace (traceId, optionally observationId) or a dataset item (datasetId + datasetItemId). field is required and must match the chosen context.',
  })
  .annotate({ identifier: 'GetMediaUploadUrlRequest' })

export type GetMediaUploadUrlRequest = Schema.Schema.Type<typeof GetMediaUploadUrlRequestSchema>

export const GetMediaUploadUrlResponseSchema = Schema.Struct({
  uploadUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The presigned upload URL. If the asset is already uploaded, this will be null',
    }),
  ),
  mediaId: Schema.String.annotate({
    description: 'The unique langfuse identifier of a media record',
  }),
}).annotate({ identifier: 'GetMediaUploadUrlResponse' })

export type GetMediaUploadUrlResponse = Schema.Schema.Type<typeof GetMediaUploadUrlResponseSchema>

export const MetricsV2ResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Unknown).annotate({
    description:
      'The metrics data. Each item in the list contains the metric values and dimensions requested in the query.\nFormat varies based on the query parameters.\nHistograms will return an array with [lower, upper, height] tuples.',
  }),
}).annotate({ identifier: 'MetricsV2Response' })

export type MetricsV2Response = Schema.Schema.Type<typeof MetricsV2ResponseSchema>

export const ModelTokenizerIdSchema = Schema.Literals(['openai', 'claude'])
  .annotate({
    description:
      'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  })
  .annotate({ identifier: 'ModelTokenizerId' })

export type ModelTokenizerId = Schema.Schema.Type<typeof ModelTokenizerIdSchema>

export const PaginatedModelsSchema = Schema.Struct({
  data: Schema.Array(ModelSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'PaginatedModels' })

export type PaginatedModels = Schema.Schema.Type<typeof PaginatedModelsSchema>

export const CreateModelRequestSchema = Schema.Struct({
  modelName: Schema.String.annotate({
    description:
      'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
  }),
  matchPattern: Schema.String.annotate({
    description:
      'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
  }),
  startDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Apply only to generations which are newer than this ISO date.' }),
  ),
  unit: ModelUsageUnitSchema.annotate({ description: 'Unit used by this model.' }),
  inputPrice: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
    }),
  ),
  outputPrice: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
    }),
  ),
  totalPrice: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
    }),
  ),
  pricingTiers: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PricingTierInputSchema)).annotate({
      description:
        'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
    }),
  ),
  tokenizerId: Schema.optionalKey(
    Schema.NullOr(ModelTokenizerIdSchema).annotate({
      description:
        'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
    }),
  ),
  tokenizerConfig: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
    }),
  ),
}).annotate({ identifier: 'CreateModelRequest' })

export type CreateModelRequest = Schema.Schema.Type<typeof CreateModelRequestSchema>

export const ObservationsV2MetaSchema = UtilsCursorMetaResponseSchema.annotate({
  description: 'Metadata for cursor-based pagination.',
}).annotate({ identifier: 'ObservationsV2Meta' })

export type ObservationsV2Meta = Schema.Schema.Type<typeof ObservationsV2MetaSchema>

export const ObservationsV2ResponseSchema = Schema.Struct({
  data: Schema.Array(ObservationV2Schema).annotate({
    description:
      'Array of observation objects. Fields included depend on the `fields` parameter in the request.',
  }),
  meta: ObservationsV2MetaSchema,
})
  .annotate({
    description:
      'Response containing observations with field-group-based filtering and cursor-based pagination.\n\nThe `data` array contains observation objects with only the requested field groups included.\nUse the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer\nthan the requested `limit` items, or be empty, while a cursor is present. Continue until the\ncursor is absent.',
  })
  .annotate({ identifier: 'ObservationsV2Response' })

export type ObservationsV2Response = Schema.Schema.Type<typeof ObservationsV2ResponseSchema>

export const OtelAttributeValueSchema = Schema.Struct({
  stringValue: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'String value' }),
  ),
  intValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Integer value' }),
  ),
  doubleValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Double value' }),
  ),
  boolValue: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Boolean value' }),
  ),
})
  .annotate({ description: 'Attribute value wrapper supporting different value types' })
  .annotate({ identifier: 'OtelAttributeValue' })

export type OtelAttributeValue = Schema.Schema.Type<typeof OtelAttributeValueSchema>

export const OtelAttributeSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Attribute key (e.g., "service.name", "langfuse.observation.type")',
    }),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(OtelAttributeValueSchema).annotate({ description: 'Attribute value' }),
  ),
})
  .annotate({ description: 'Key-value attribute pair for resources, scopes, or spans' })
  .annotate({ identifier: 'OtelAttribute' })

export type OtelAttribute = Schema.Schema.Type<typeof OtelAttributeSchema>

export const OtelResourceSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OtelAttributeSchema)).annotate({
      description: 'Resource attributes like service.name, service.version, etc.',
    }),
  ),
})
  .annotate({ description: 'Resource attributes identifying the source of telemetry' })
  .annotate({ identifier: 'OtelResource' })

export type OtelResource = Schema.Schema.Type<typeof OtelResourceSchema>

export const OtelScopeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Instrumentation scope name' }),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Instrumentation scope version' }),
  ),
  attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OtelAttributeSchema)).annotate({
      description: 'Additional scope attributes',
    }),
  ),
})
  .annotate({ description: 'Instrumentation scope information' })
  .annotate({ identifier: 'OtelScope' })

export type OtelScope = Schema.Schema.Type<typeof OtelScopeSchema>

export const OtelSpanSchema = Schema.Struct({
  traceId: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Trace ID (16 bytes, hex-encoded string in JSON or Buffer in binary)',
    }),
  ),
  spanId: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Span ID (8 bytes, hex-encoded string in JSON or Buffer in binary)',
    }),
  ),
  parentSpanId: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Parent span ID if this is a child span',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Span name describing the operation' }),
  ),
  kind: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Span kind (1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER)',
    }),
  ),
  startTimeUnixNano: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Start time in nanoseconds since Unix epoch',
    }),
  ),
  endTimeUnixNano: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'End time in nanoseconds since Unix epoch',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OtelAttributeSchema)).annotate({
      description:
        'Span attributes including Langfuse-specific attributes (langfuse.observation.*)',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({ description: 'Span status object' }),
  ),
})
  .annotate({ description: 'Individual span representing a unit of work or operation' })
  .annotate({ identifier: 'OtelSpan' })

export type OtelSpan = Schema.Schema.Type<typeof OtelSpanSchema>

export const OtelScopeSpanSchema = Schema.Struct({
  scope: Schema.optionalKey(
    Schema.NullOr(OtelScopeSchema).annotate({ description: 'Instrumentation scope information' }),
  ),
  spans: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OtelSpanSchema)).annotate({ description: 'Array of spans' }),
  ),
})
  .annotate({ description: 'Collection of spans from a single instrumentation scope' })
  .annotate({ identifier: 'OtelScopeSpan' })

export type OtelScopeSpan = Schema.Schema.Type<typeof OtelScopeSpanSchema>

export const OtelResourceSpanSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.NullOr(OtelResourceSchema).annotate({ description: 'Resource information' }),
  ),
  scopeSpans: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OtelScopeSpanSchema)).annotate({
      description: 'Array of scope spans',
    }),
  ),
})
  .annotate({
    description:
      'Represents a collection of spans from a single resource as per OTLP specification',
  })
  .annotate({ identifier: 'OtelResourceSpan' })

export type OtelResourceSpan = Schema.Schema.Type<typeof OtelResourceSpanSchema>

export const OtelTraceResponseSchema = Schema.Struct({})
  .annotate({ description: 'Response from trace export request. Empty object indicates success.' })
  .annotate({ identifier: 'OtelTraceResponse' })

export type OtelTraceResponse = Schema.Schema.Type<typeof OtelTraceResponseSchema>

export const OrganizationModelScopeFilterSchema = Schema.Literals([
  'ORGANIZATION',
  'LANGFUSE',
  'ALL',
]).annotate({ identifier: 'OrganizationModelScopeFilter' })

export type OrganizationModelScopeFilter = Schema.Schema.Type<
  typeof OrganizationModelScopeFilterSchema
>

export const OrganizationModelSchema = Schema.Struct({
  id: Schema.String,
  scope: ModelScopeSchema.annotate({
    description:
      "`ORGANIZATION` for the organization's own models, `LANGFUSE` for the read-only models Langfuse maintains. Never `PROJECT`.",
  }),
  modelName: Schema.String.annotate({
    description: 'Name of the model. Unique within the organization.',
  }),
  matchPattern: Schema.String.annotate({
    description: 'Postgres regex matched against the `model` of an observation.',
  }),
  pricingTiers: Schema.Array(PricingTierSchema).annotate({
    description: 'Pricing tiers, ordered by priority.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({
    description:
      "Model definition used to calculate the USD cost of observations in the organization's projects.",
  })
  .annotate({ identifier: 'OrganizationModel' })

export type OrganizationModel = Schema.Schema.Type<typeof OrganizationModelSchema>

export const PaginatedOrganizationModelsSchema = Schema.Struct({
  data: Schema.Array(OrganizationModelSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'PaginatedOrganizationModels' })

export type PaginatedOrganizationModels = Schema.Schema.Type<
  typeof PaginatedOrganizationModelsSchema
>

export const UpsertOrganizationModelRequestSchema = Schema.Struct({
  modelName: Schema.String.annotate({
    description:
      'Name of the model, at most 255 characters and not blank. Identifies the model to create or replace, matched exactly, including case and surrounding whitespace.',
  }),
  matchPattern: Schema.String.annotate({
    description:
      'Postgres regex matched against the `model` of an observation, at most 1,000 characters. Anchor it, for example `(?i)^(openai/)?gpt-4o$`.',
  }),
  pricingTiers: Schema.Array(PricingTierInputSchema).annotate({
    description:
      'At most 50 tiers. Exactly one tier is the default, with `priority: 0` and no conditions; every other tier has at least one condition. Every tier prices the same usage keys as the default tier, at most 100 keys per tier.\n\nPrices are in USD per single unit of the usage key, for example `{"input": 0.0000027}` is $2.70 per million input tokens. Usage keys must match the usage-detail keys observations are ingested with; usage without a price for its key stays unpriced.',
  }),
})
  .annotate({
    description:
      'The complete model definition. Unknown fields, including the legacy `inputPrice`, `outputPrice`, `totalPrice`, `unit`, `startDate`, `tokenizerId` and `tokenizerConfig`, are rejected.',
  })
  .annotate({ identifier: 'UpsertOrganizationModelRequest' })

export type UpsertOrganizationModelRequest = Schema.Schema.Type<
  typeof UpsertOrganizationModelRequestSchema
>

export const DeleteOrganizationModelResponseSchema = Schema.Struct({
  message: Schema.String,
}).annotate({ identifier: 'DeleteOrganizationModelResponse' })

export type DeleteOrganizationModelResponse = Schema.Schema.Type<
  typeof DeleteOrganizationModelResponseSchema
>

export const MembershipRoleSchema = Schema.Literals([
  'OWNER',
  'ADMIN',
  'MEMBER',
  'VIEWER',
]).annotate({ identifier: 'MembershipRole' })

export type MembershipRole = Schema.Schema.Type<typeof MembershipRoleSchema>

export const MembershipRequestSchema = Schema.Struct({
  userId: Schema.String,
  role: MembershipRoleSchema,
}).annotate({ identifier: 'MembershipRequest' })

export type MembershipRequest = Schema.Schema.Type<typeof MembershipRequestSchema>

export const DeleteMembershipRequestSchema = Schema.Struct({ userId: Schema.String }).annotate({
  identifier: 'DeleteMembershipRequest',
})

export type DeleteMembershipRequest = Schema.Schema.Type<typeof DeleteMembershipRequestSchema>

export const MembershipResponseSchema = Schema.Struct({
  userId: Schema.String,
  role: MembershipRoleSchema,
  email: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'MembershipResponse' })

export type MembershipResponse = Schema.Schema.Type<typeof MembershipResponseSchema>

export const MembershipDeletionResponseSchema = Schema.Struct({
  message: Schema.String,
  userId: Schema.String,
}).annotate({ identifier: 'MembershipDeletionResponse' })

export type MembershipDeletionResponse = Schema.Schema.Type<typeof MembershipDeletionResponseSchema>

export const MembershipsResponseSchema = Schema.Struct({
  memberships: Schema.Array(MembershipResponseSchema),
}).annotate({ identifier: 'MembershipsResponse' })

export type MembershipsResponse = Schema.Schema.Type<typeof MembershipsResponseSchema>

export const OrganizationProjectSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'OrganizationProject' })

export type OrganizationProject = Schema.Schema.Type<typeof OrganizationProjectSchema>

export const OrganizationProjectsResponseSchema = Schema.Struct({
  projects: Schema.Array(OrganizationProjectSchema),
}).annotate({ identifier: 'OrganizationProjectsResponse' })

export type OrganizationProjectsResponse = Schema.Schema.Type<
  typeof OrganizationProjectsResponseSchema
>

export const OrganizationApiKeySchema = Schema.Struct({
  id: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Expiration timestamp. Null if the key does not expire.' }),
  ),
  lastUsedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of the API key. Contains the same value as note; null if no name was provided.',
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Deprecated alias for name. Contains the same value as name.',
      jsonSchemaDeprecated: true,
    }),
  ),
  publicKey: Schema.String,
  displaySecretKey: Schema.String,
}).annotate({ identifier: 'OrganizationApiKey' })

export type OrganizationApiKey = Schema.Schema.Type<typeof OrganizationApiKeySchema>

export const OrganizationApiKeysResponseSchema = Schema.Struct({
  apiKeys: Schema.Array(OrganizationApiKeySchema),
}).annotate({ identifier: 'OrganizationApiKeysResponse' })

export type OrganizationApiKeysResponse = Schema.Schema.Type<
  typeof OrganizationApiKeysResponseSchema
>

export const OrganizationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of the organization' }),
  name: Schema.String.annotate({ description: 'The name of the organization' }),
}).annotate({ identifier: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  organization: OrganizationSchema.annotate({
    description: 'The organization this project belongs to',
  }),
  metadata: Schema.Unknown.annotate({ description: 'Metadata for the project' }),
  retentionDays: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured.',
    }),
  ),
}).annotate({ identifier: 'Project' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectsSchema = Schema.Struct({ data: Schema.Array(ProjectSchema) }).annotate({
  identifier: 'Projects',
})

export type Projects = Schema.Schema.Type<typeof ProjectsSchema>

export const ProjectDeletionResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  message: Schema.String,
}).annotate({ identifier: 'ProjectDeletionResponse' })

export type ProjectDeletionResponse = Schema.Schema.Type<typeof ProjectDeletionResponseSchema>

export const ApiKeySummarySchema = Schema.Struct({
  id: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Expiration timestamp. Null if the key does not expire.' }),
  ),
  lastUsedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of the API key. Contains the same value as note; null if no name was provided.',
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Deprecated alias for name. Contains the same value as name.',
      jsonSchemaDeprecated: true,
    }),
  ),
  publicKey: Schema.String,
  displaySecretKey: Schema.String,
})
  .annotate({ description: 'Summary of an API key' })
  .annotate({ identifier: 'ApiKeySummary' })

export type ApiKeySummary = Schema.Schema.Type<typeof ApiKeySummarySchema>

export const ApiKeyListSchema = Schema.Struct({ apiKeys: Schema.Array(ApiKeySummarySchema) })
  .annotate({ description: 'List of API keys for a project' })
  .annotate({ identifier: 'ApiKeyList' })

export type ApiKeyList = Schema.Schema.Type<typeof ApiKeyListSchema>

export const ApiKeyResponseSchema = Schema.Struct({
  id: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Expiration timestamp. Null if the key does not expire.' }),
  ),
  publicKey: Schema.String,
  secretKey: Schema.String,
  displaySecretKey: Schema.String,
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of the API key. Contains the same value as note; null if no name was provided.',
    }),
  ),
  note: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Deprecated alias for name. Contains the same value as name.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'Response for API key creation' })
  .annotate({ identifier: 'ApiKeyResponse' })

export type ApiKeyResponse = Schema.Schema.Type<typeof ApiKeyResponseSchema>

export const ApiKeyDeletionResponseSchema = Schema.Struct({ success: Schema.Boolean })
  .annotate({ description: 'Response for API key deletion' })
  .annotate({ identifier: 'ApiKeyDeletionResponse' })

export type ApiKeyDeletionResponse = Schema.Schema.Type<typeof ApiKeyDeletionResponseSchema>

export const PromptTypeSchema = Schema.Literals(['chat', 'text']).annotate({
  identifier: 'PromptType',
})

export type PromptType = Schema.Schema.Type<typeof PromptTypeSchema>

export const PromptMetaSchema = Schema.Struct({
  name: Schema.String,
  type: PromptTypeSchema.annotate({
    description: 'Indicates whether the prompt is a text or chat prompt.',
  }),
  versions: Schema.Array(Schema.Number.check(Schema.isInt())),
  labels: Schema.Array(Schema.String),
  tags: Schema.Array(Schema.String),
  lastUpdatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastConfig: Schema.Unknown.annotate({
    description:
      'Config object of the most recent prompt version that matches the filters (if any are provided)',
  }),
}).annotate({ identifier: 'PromptMeta' })

export type PromptMeta = Schema.Schema.Type<typeof PromptMetaSchema>

export const PromptMetaListResponseSchema = Schema.Struct({
  data: Schema.Array(PromptMetaSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'PromptMetaListResponse' })

export type PromptMetaListResponse = Schema.Schema.Type<typeof PromptMetaListResponseSchema>

export const PromptMetaListV3MetaSchema = UtilsCursorMetaResponseSchema

export type PromptMetaListV3Meta = Schema.Schema.Type<typeof PromptMetaListV3MetaSchema>

export const PromptMetaV3Schema = Schema.Struct({
  name: Schema.String,
  type: PromptTypeSchema.annotate({
    description: 'Indicates whether the latest version is a text or chat prompt.',
  }),
  tags: Schema.Array(Schema.String).annotate({
    description: 'Tags of the prompt. Tags are shared across all versions.',
  }),
  latestVersion: Schema.Number.check(Schema.isInt()),
  latestVersionCreatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  productionVersion: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Version assigned the production label, or null when no version is assigned.',
  }),
  productionVersionCreatedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Creation time of the production version, or null when no version is assigned.',
  }),
})
  .annotate({
    description:
      'A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config.',
  })
  .annotate({ identifier: 'PromptMetaV3' })

export type PromptMetaV3 = Schema.Schema.Type<typeof PromptMetaV3Schema>

export const PromptMetaListV3ResponseSchema = Schema.Struct({
  data: Schema.Array(PromptMetaV3Schema),
  meta: PromptMetaListV3MetaSchema,
}).annotate({ identifier: 'PromptMetaListV3Response' })

export type PromptMetaListV3Response = Schema.Schema.Type<typeof PromptMetaListV3ResponseSchema>

export const ChatMessageTypeSchema = Schema.Literal('chatmessage').annotate({
  identifier: 'ChatMessageType',
})

export type ChatMessageType = Schema.Schema.Type<typeof ChatMessageTypeSchema>

export const ChatMessageSchema = Schema.Struct({
  role: Schema.String,
  content: Schema.String,
  type: Schema.optionalKey(Schema.NullOr(ChatMessageTypeSchema)),
}).annotate({ identifier: 'ChatMessage' })

export type ChatMessage = Schema.Schema.Type<typeof ChatMessageSchema>

export const PlaceholderMessageTypeSchema = Schema.Literal('placeholder').annotate({
  identifier: 'PlaceholderMessageType',
})

export type PlaceholderMessageType = Schema.Schema.Type<typeof PlaceholderMessageTypeSchema>

export const PlaceholderMessageSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.optionalKey(Schema.NullOr(PlaceholderMessageTypeSchema)),
}).annotate({ identifier: 'PlaceholderMessage' })

export type PlaceholderMessage = Schema.Schema.Type<typeof PlaceholderMessageSchema>

export const ChatMessageWithPlaceholdersSchema = Schema.Union([
  ChatMessageSchema,
  PlaceholderMessageSchema,
]).annotate({ identifier: 'ChatMessageWithPlaceholders' })

export type ChatMessageWithPlaceholders = Schema.Schema.Type<
  typeof ChatMessageWithPlaceholdersSchema
>

export const CreateChatPromptTypeSchema = Schema.Literal('chat').annotate({
  identifier: 'CreateChatPromptType',
})

export type CreateChatPromptType = Schema.Schema.Type<typeof CreateChatPromptTypeSchema>

export const CreateChatPromptRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The full prompt name, including any folder path, with at most 255 characters.',
  }),
  prompt: Schema.Array(ChatMessageWithPlaceholdersSchema),
  config: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  type: CreateChatPromptTypeSchema,
  labels: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'List of deployment labels of this prompt version.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'List of tags to apply to all versions of this prompt.',
    }),
  ),
  commitMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Commit message for this prompt version.',
    }),
  ),
}).annotate({ identifier: 'CreateChatPromptRequest' })

export type CreateChatPromptRequest = Schema.Schema.Type<typeof CreateChatPromptRequestSchema>

export const CreateTextPromptTypeSchema = Schema.Literal('text').annotate({
  identifier: 'CreateTextPromptType',
})

export type CreateTextPromptType = Schema.Schema.Type<typeof CreateTextPromptTypeSchema>

export const CreateTextPromptRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The full prompt name, including any folder path, with at most 255 characters.',
  }),
  prompt: Schema.String,
  config: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  type: Schema.optionalKey(Schema.NullOr(CreateTextPromptTypeSchema)),
  labels: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'List of deployment labels of this prompt version.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'List of tags to apply to all versions of this prompt.',
    }),
  ),
  commitMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Commit message for this prompt version.',
    }),
  ),
}).annotate({ identifier: 'CreateTextPromptRequest' })

export type CreateTextPromptRequest = Schema.Schema.Type<typeof CreateTextPromptRequestSchema>

export const CreatePromptRequestSchema = Schema.Union([
  CreateChatPromptRequestSchema,
  CreateTextPromptRequestSchema,
]).annotate({ identifier: 'CreatePromptRequest' })

export type CreatePromptRequest = Schema.Schema.Type<typeof CreatePromptRequestSchema>

export const BasePromptSchema = Schema.Struct({
  name: Schema.String,
  version: Schema.Number.check(Schema.isInt()),
  config: Schema.Unknown,
  labels: Schema.Array(Schema.String).annotate({
    description: 'List of deployment labels of this prompt version.',
  }),
  tags: Schema.Array(Schema.String).annotate({
    description:
      'List of tags. Used to filter via UI and API. The same across versions of a prompt.',
  }),
  commitMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Commit message for this prompt version.',
    }),
  ),
  resolutionGraph: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used.',
    }),
  ),
}).annotate({ identifier: 'BasePrompt' })

export type BasePrompt = Schema.Schema.Type<typeof BasePromptSchema>

export const ChatPromptSchema = BasePromptSchema

export type ChatPrompt = Schema.Schema.Type<typeof ChatPromptSchema>

export const TextPromptSchema = BasePromptSchema

export type TextPrompt = Schema.Schema.Type<typeof TextPromptSchema>

export const PromptSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('chat')) })
    const M1 = ChatPromptSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('text')) })
    const M1 = TextPromptSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'Prompt' })

export type Prompt = Schema.Schema.Type<typeof PromptSchema>

export const ScimFeatureSupportSchema = Schema.Struct({ supported: Schema.Boolean }).annotate({
  identifier: 'ScimFeatureSupport',
})

export type ScimFeatureSupport = Schema.Schema.Type<typeof ScimFeatureSupportSchema>

export const BulkConfigSchema = Schema.Struct({
  supported: Schema.Boolean,
  maxOperations: Schema.Number.check(Schema.isInt()),
  maxPayloadSize: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'BulkConfig' })

export type BulkConfig = Schema.Schema.Type<typeof BulkConfigSchema>

export const FilterConfigSchema = Schema.Struct({
  supported: Schema.Boolean,
  maxResults: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'FilterConfig' })

export type FilterConfig = Schema.Schema.Type<typeof FilterConfigSchema>

export const AuthenticationSchemeSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.String,
  specUri: Schema.String,
  type: Schema.String,
  primary: Schema.Boolean,
}).annotate({ identifier: 'AuthenticationScheme' })

export type AuthenticationScheme = Schema.Schema.Type<typeof AuthenticationSchemeSchema>

export const ResourceMetaSchema = Schema.Struct({
  resourceType: Schema.String,
  location: Schema.String,
}).annotate({ identifier: 'ResourceMeta' })

export type ResourceMeta = Schema.Schema.Type<typeof ResourceMetaSchema>

export const ServiceProviderConfigSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String),
  documentationUri: Schema.String,
  patch: ScimFeatureSupportSchema,
  bulk: BulkConfigSchema,
  filter: FilterConfigSchema,
  changePassword: ScimFeatureSupportSchema,
  sort: ScimFeatureSupportSchema,
  etag: ScimFeatureSupportSchema,
  authenticationSchemes: Schema.Array(AuthenticationSchemeSchema),
  meta: ResourceMetaSchema,
}).annotate({ identifier: 'ServiceProviderConfig' })

export type ServiceProviderConfig = Schema.Schema.Type<typeof ServiceProviderConfigSchema>

export const SchemaExtensionSchema = Schema.Struct({
  schema: Schema.String,
  required: Schema.Boolean,
}).annotate({ identifier: 'SchemaExtension' })

export type SchemaExtension = Schema.Schema.Type<typeof SchemaExtensionSchema>

export const ResourceTypeSchema = Schema.Struct({
  schemas: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  id: Schema.String,
  name: Schema.String,
  endpoint: Schema.String,
  description: Schema.String,
  schema: Schema.String,
  schemaExtensions: Schema.Array(SchemaExtensionSchema),
  meta: ResourceMetaSchema,
}).annotate({ identifier: 'ResourceType' })

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const ResourceTypesResponseSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String),
  totalResults: Schema.Number.check(Schema.isInt()),
  Resources: Schema.Array(ResourceTypeSchema),
}).annotate({ identifier: 'ResourceTypesResponse' })

export type ResourceTypesResponse = Schema.Schema.Type<typeof ResourceTypesResponseSchema>

export const SchemaResourceSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.String,
  attributes: Schema.Array(Schema.Unknown),
  meta: ResourceMetaSchema,
}).annotate({ identifier: 'SchemaResource' })

export type SchemaResource = Schema.Schema.Type<typeof SchemaResourceSchema>

export const SchemasResponseSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String),
  totalResults: Schema.Number.check(Schema.isInt()),
  Resources: Schema.Array(SchemaResourceSchema),
}).annotate({ identifier: 'SchemasResponse' })

export type SchemasResponse = Schema.Schema.Type<typeof SchemasResponseSchema>

export const ScimNameSchema = Schema.Struct({
  formatted: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ScimName' })

export type ScimName = Schema.Schema.Type<typeof ScimNameSchema>

export const ScimEmailSchema = Schema.Struct({
  primary: Schema.Boolean,
  value: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ScimEmail' })

export type ScimEmail = Schema.Schema.Type<typeof ScimEmailSchema>

export const UserMetaSchema = Schema.Struct({
  resourceType: Schema.String,
  created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastModified: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'UserMeta' })

export type UserMeta = Schema.Schema.Type<typeof UserMetaSchema>

export const ScimUserSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String),
  id: Schema.String,
  userName: Schema.String,
  name: ScimNameSchema,
  emails: Schema.Array(ScimEmailSchema),
  meta: UserMetaSchema,
}).annotate({ identifier: 'ScimUser' })

export type ScimUser = Schema.Schema.Type<typeof ScimUserSchema>

export const ScimUsersListResponseSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String),
  totalResults: Schema.Number.check(Schema.isInt()),
  startIndex: Schema.Number.check(Schema.isInt()),
  itemsPerPage: Schema.Number.check(Schema.isInt()),
  Resources: Schema.Array(ScimUserSchema),
}).annotate({ identifier: 'ScimUsersListResponse' })

export type ScimUsersListResponse = Schema.Schema.Type<typeof ScimUsersListResponseSchema>

export const EmptyResponseSchema = Schema.Struct({})
  .annotate({ description: 'Empty response for 204 No Content responses' })
  .annotate({ identifier: 'EmptyResponse' })

export type EmptyResponse = Schema.Schema.Type<typeof EmptyResponseSchema>

export const ScoreConfigsSchema = Schema.Struct({
  data: Schema.Array(ScoreConfigSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'ScoreConfigs' })

export type ScoreConfigs = Schema.Schema.Type<typeof ScoreConfigsSchema>

export const CreateScoreConfigRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
  }),
  dataType: ScoreConfigDataTypeSchema,
  categories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ConfigCategorySchema)).annotate({
      description:
        'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
    }),
  ),
  maxValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
    }),
  ),
}).annotate({ identifier: 'CreateScoreConfigRequest' })

export type CreateScoreConfigRequest = Schema.Schema.Type<typeof CreateScoreConfigRequestSchema>

export const UpdateScoreConfigRequestSchema = Schema.Struct({
  isArchived: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'The status of the score config showing if it is archived or not',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
    }),
  ),
  categories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ConfigCategorySchema)).annotate({
      description:
        'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
    }),
  ),
  maxValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
    }),
  ),
}).annotate({ identifier: 'UpdateScoreConfigRequest' })

export type UpdateScoreConfigRequest = Schema.Schema.Type<typeof UpdateScoreConfigRequestSchema>

export const CreateScoreSourceSchema = Schema.Literals(['API', 'ANNOTATION'])
  .annotate({
    description:
      'Source values accepted when creating a score via the public REST API.\nEVAL is reserved for internal evaluator outputs and is intentionally not\nexposed here — use commons.ScoreSource when reading scores.',
  })
  .annotate({ identifier: 'CreateScoreSource' })

export type CreateScoreSource = Schema.Schema.Type<typeof CreateScoreSourceSchema>

export const CreateScoreRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  traceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  observationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  datasetRunId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.String,
  value: CreateScoreValueSchema.annotate({
    description:
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
  }),
  comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  environment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
    }),
  ),
  queueId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
    }),
  ),
  dataType: Schema.optionalKey(
    Schema.NullOr(ScoreDataTypeSchema).annotate({
      description:
        'The data type of the score. When passing a configId this field is inferred. Otherwise, this field must be passed or will default to numeric.',
    }),
  ),
  configId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.NullOr(CreateScoreSourceSchema).annotate({
      description:
        'The source of the score. Defaults to API. Set to ANNOTATION to prefill scores (e.g. from an LLM) for a human reviewer to verify in an annotation queue. When source is ANNOTATION, a configId is required unless dataType is CORRECTION. EVAL is reserved for internal evaluator outputs and is not accepted on this endpoint.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp.',
    }),
  ),
}).annotate({ identifier: 'CreateScoreRequest' })

export type CreateScoreRequest = Schema.Schema.Type<typeof CreateScoreRequestSchema>

export const CreateScoresRequestSchema = Schema.Array(CreateScoreRequestSchema).annotate({
  identifier: 'CreateScoresRequest',
})

export type CreateScoresRequest = Schema.Schema.Type<typeof CreateScoresRequestSchema>

export const CreateScoreBatchErrorSchema = Schema.Struct({ message: Schema.String }).annotate({
  identifier: 'CreateScoreBatchError',
})

export type CreateScoreBatchError = Schema.Schema.Type<typeof CreateScoreBatchErrorSchema>

export const CreateScoreBatchResultsSchema = Schema.Struct({
  accepted: Schema.Number.check(Schema.isInt()),
  rejected: Schema.Number.check(Schema.isInt()),
  errors: Schema.Array(CreateScoreBatchErrorSchema),
})
  .annotate({ description: 'Acceptance counts and errors (HTTP 207).' })
  .annotate({ identifier: 'CreateScoreBatchResults' })

export type CreateScoreBatchResults = Schema.Schema.Type<typeof CreateScoreBatchResultsSchema>

export const CreateScoreBatchResponseSchema = Schema.Struct({ message: Schema.Literal('Accepted') })
  .annotate({ description: 'Batch accepted (HTTP 202).' })
  .annotate({ identifier: 'CreateScoreBatchResponse' })

export type CreateScoreBatchResponse = Schema.Schema.Type<typeof CreateScoreBatchResponseSchema>

export const CreateScoresResponseSchema = Schema.Union([
  CreateScoreBatchResultsSchema,
  CreateScoreBatchResponseSchema,
]).annotate({ identifier: 'CreateScoresResponse' })

export type CreateScoresResponse = Schema.Schema.Type<typeof CreateScoresResponseSchema>

export const GetScoresV3MetaSchema = UtilsCursorMetaResponseSchema

export type GetScoresV3Meta = Schema.Schema.Type<typeof GetScoresV3MetaSchema>

export const GetScoresV3ResponseSchema = Schema.Struct({
  data: Schema.Array(ScoreV3Schema),
  meta: GetScoresV3MetaSchema,
}).annotate({ identifier: 'GetScoresV3Response' })

export type GetScoresV3Response = Schema.Schema.Type<typeof GetScoresV3ResponseSchema>

export const ScoreBodySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  traceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  observationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  datasetRunId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.String.annotate({
    description: 'The name of the score. Always overrides "output" for correction scores.',
  }),
  environment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  queueId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
    }),
  ),
  value: CreateScoreValueSchema.annotate({
    description:
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
  }),
  comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  dataType: Schema.optionalKey(
    Schema.NullOr(ScoreDataTypeSchema).annotate({
      description:
        "When set, must match the score value's type. If not set, will be inferred from the score value or config",
    }),
  ),
  configId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Reference a score config on a score. When set, the score name must equal the config name and scores must comply with the config's range and data type. For categorical scores, the value must map to a config category. Numeric scores might be constrained by the score config's max and min values",
    }),
  ),
}).annotate({ identifier: 'ScoreBody' })

export type ScoreBody = Schema.Schema.Type<typeof ScoreBodySchema>

export const SkillMetaSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.String,
  tags: Schema.Array(Schema.String),
  latestVersion: Schema.Number.check(Schema.isInt()),
  latestVersionCreatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  latestVersionLastUpdatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  productionVersion: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Version assigned the production label, or null when no version is assigned.',
  }),
}).annotate({ identifier: 'SkillMeta' })

export type SkillMeta = Schema.Schema.Type<typeof SkillMetaSchema>

export const SkillListPaginationSchema = UtilsMetaResponseSchema

export type SkillListPagination = Schema.Schema.Type<typeof SkillListPaginationSchema>

export const SkillMetaListResponseSchema = Schema.Struct({
  data: Schema.Array(SkillMetaSchema),
  meta: SkillListPaginationSchema,
}).annotate({ identifier: 'SkillMetaListResponse' })

export type SkillMetaListResponse = Schema.Schema.Type<typeof SkillMetaListResponseSchema>

export const SkillVersionFileInputSchema = Schema.Struct({
  path: Schema.String,
  content: Schema.String.annotate({
    description: 'UTF-8 text content. The server computes the hash and byte length.',
  }),
}).annotate({ identifier: 'SkillVersionFileInput' })

export type SkillVersionFileInput = Schema.Schema.Type<typeof SkillVersionFileInputSchema>

export const SkillVersionFileReferenceSchema = Schema.Struct({
  path: Schema.String,
  sha256Hash: Schema.String.annotate({
    description:
      'Canonical base64-encoded SHA-256 from a skill file manifest. The content must already exist in this project.',
  }),
}).annotate({ identifier: 'SkillVersionFileReference' })

export type SkillVersionFileReference = Schema.Schema.Type<typeof SkillVersionFileReferenceSchema>

export const SkillVersionFileCreateInputSchema = Schema.Union([
  SkillVersionFileInputSchema,
  SkillVersionFileReferenceSchema,
])
  .annotate({ description: 'Provide exactly one of content or sha256Hash for each path.' })
  .annotate({ identifier: 'SkillVersionFileCreateInput' })

export type SkillVersionFileCreateInput = Schema.Schema.Type<
  typeof SkillVersionFileCreateInputSchema
>

export const CreateSkillVersionRequestSchema = Schema.Struct({
  files: Schema.Array(SkillVersionFileCreateInputSchema),
  commitMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'CreateSkillVersionRequest' })

export type CreateSkillVersionRequest = Schema.Schema.Type<typeof CreateSkillVersionRequestSchema>

export const SkillFileSchema = Schema.Struct({
  id: Schema.String,
  path: Schema.String,
  blobId: Schema.String,
  sha256Hash: Schema.String,
  contentType: Schema.String,
  contentLength: Schema.Union([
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
    ),
  content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'UTF-8 text content, included when fetching a skill with includeContent enabled.',
    }),
  ),
}).annotate({ identifier: 'SkillFile' })

export type SkillFile = Schema.Schema.Type<typeof SkillFileSchema>

export const SkillFileContentSchema = Schema.Struct({
  sha256Hash: Schema.String,
  content: Schema.String,
}).annotate({ identifier: 'SkillFileContent' })

export type SkillFileContent = Schema.Schema.Type<typeof SkillFileContentSchema>

export const SkillFileContentsResponseSchema = Schema.Struct({
  data: Schema.Array(SkillFileContentSchema),
}).annotate({ identifier: 'SkillFileContentsResponse' })

export type SkillFileContentsResponse = Schema.Schema.Type<typeof SkillFileContentsResponseSchema>

export const SkillVersionSchema = Schema.Struct({
  id: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  projectId: Schema.String,
  createdBy: Schema.String,
  name: Schema.String,
  description: Schema.String,
  frontmatter: Schema.Unknown,
  version: Schema.Number.check(Schema.isInt()),
  tags: Schema.Array(Schema.String),
  labels: Schema.Array(Schema.String),
  commitMessage: Schema.NullOr(Schema.String),
  files: Schema.Array(SkillFileSchema),
}).annotate({ identifier: 'SkillVersion' })

export type SkillVersion = Schema.Schema.Type<typeof SkillVersionSchema>

export const UpdateSkillRequestSchema = Schema.Struct({
  tags: Schema.Array(Schema.String).annotate({
    description:
      'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
  }),
}).annotate({ identifier: 'UpdateSkillRequest' })

export type UpdateSkillRequest = Schema.Schema.Type<typeof UpdateSkillRequestSchema>

export const UpdateSkillLabelsRequestSchema = Schema.Struct({
  labels: Schema.Array(Schema.String),
}).annotate({ identifier: 'UpdateSkillLabelsRequest' })

export type UpdateSkillLabelsRequest = Schema.Schema.Type<typeof UpdateSkillLabelsRequestSchema>

export const DeleteSkillVersionResponseSchema = Schema.Struct({ deleted: Schema.Boolean }).annotate(
  { identifier: 'DeleteSkillVersionResponse' },
)

export type DeleteSkillVersionResponse = Schema.Schema.Type<typeof DeleteSkillVersionResponseSchema>

export const DeleteTraceResponseSchema = Schema.Struct({ message: Schema.String }).annotate({
  identifier: 'DeleteTraceResponse',
})

export type DeleteTraceResponse = Schema.Schema.Type<typeof DeleteTraceResponseSchema>

export const UnstableBillableUnitsGranularitySchema = Schema.Literals([
  'hour',
  'day',
  'week',
  'month',
]).annotate({ identifier: 'unstableBillableUnitsGranularity' })

export type UnstableBillableUnitsGranularity = Schema.Schema.Type<
  typeof UnstableBillableUnitsGranularitySchema
>

export const UnstableBillableUnitsRowSchema = Schema.Struct({
  bucket: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Start of the UTC bucket.' }),
  projectId: Schema.String,
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'All billable units, the sum of the per-type counts.',
  }),
  traces: Schema.Number.check(Schema.isInt()),
  observations: Schema.Number.check(Schema.isInt()),
  scores: Schema.Number.check(Schema.isInt()),
  topicFacetSummaries: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Billable units of one project in one bucket.' })
  .annotate({ identifier: 'unstableBillableUnitsRow' })

export type UnstableBillableUnitsRow = Schema.Schema.Type<typeof UnstableBillableUnitsRowSchema>

export const UnstableBillableUnitsResponseSchema = Schema.Struct({
  data: Schema.Array(UnstableBillableUnitsRowSchema),
  usageRecordedFrom: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When usage recording started on this deployment. Buckets before it show no usage. Null while nothing has been recorded, and on deployments that count the legacy tables.',
    }),
  ),
}).annotate({ identifier: 'unstableBillableUnitsResponse' })

export type UnstableBillableUnitsResponse = Schema.Schema.Type<
  typeof UnstableBillableUnitsResponseSchema
>

export const UnstableDashboardWidgetViewSchema = Schema.Literals([
  'observations',
  'scores-numeric',
  'scores-boolean',
  'scores-categorical',
  'billable-units',
]).annotate({ identifier: 'unstableDashboardWidgetView' })

export type UnstableDashboardWidgetView = Schema.Schema.Type<
  typeof UnstableDashboardWidgetViewSchema
>

export const UnstableDashboardWidgetViewWithLegacySchema = Schema.Literals([
  'observations',
  'scores-numeric',
  'scores-boolean',
  'scores-categorical',
  'billable-units',
  'traces',
])
  .annotate({
    description:
      'Widget data view. Responses may include the legacy `traces` value for\nwidgets created before this API existed.',
  })
  .annotate({ identifier: 'unstableDashboardWidgetViewWithLegacy' })

export type UnstableDashboardWidgetViewWithLegacy = Schema.Schema.Type<
  typeof UnstableDashboardWidgetViewWithLegacySchema
>

export const UnstableDashboardWidgetChartTypeSchema = Schema.Literals([
  'LINE_TIME_SERIES',
  'AREA_TIME_SERIES',
  'BAR_TIME_SERIES',
  'HORIZONTAL_BAR',
  'VERTICAL_BAR',
  'PIE',
  'NUMBER',
  'HISTOGRAM',
  'PIVOT_TABLE',
]).annotate({ identifier: 'unstableDashboardWidgetChartType' })

export type UnstableDashboardWidgetChartType = Schema.Schema.Type<
  typeof UnstableDashboardWidgetChartTypeSchema
>

export const UnstableDashboardWidgetMetricAggregationSchema = Schema.Literals([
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
]).annotate({ identifier: 'unstableDashboardWidgetMetricAggregation' })

export type UnstableDashboardWidgetMetricAggregation = Schema.Schema.Type<
  typeof UnstableDashboardWidgetMetricAggregationSchema
>

export const UnstableDashboardWidgetDimensionSchema = Schema.Struct({
  field: Schema.String,
}).annotate({ identifier: 'unstableDashboardWidgetDimension' })

export type UnstableDashboardWidgetDimension = Schema.Schema.Type<
  typeof UnstableDashboardWidgetDimensionSchema
>

export const UnstableDashboardWidgetMetricSchema = Schema.Struct({
  measure: Schema.String,
  agg: UnstableDashboardWidgetMetricAggregationSchema,
}).annotate({ identifier: 'unstableDashboardWidgetMetric' })

export type UnstableDashboardWidgetMetric = Schema.Schema.Type<
  typeof UnstableDashboardWidgetMetricSchema
>

export const UnstableDashboardWidgetFilterSchema = Schema.Struct({
  column: Schema.String,
  operator: Schema.String,
  type: Schema.String,
  value: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  key: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
  .annotate({
    description:
      'A filter in Langfuse filter-state shape. The `value` shape and the\nallowed operators depend on `type`:\n\n| `type` | `value` | operators |\n|---|---|---|\n| `string` | string | `=`, `contains`, `does not contain`, `starts with`, `ends with` |\n| `number` | number | `=`, `>`, `<`, `>=`, `<=` |\n| `datetime` | ISO datetime string | `>`, `<`, `>=`, `<=` |\n| `boolean` | boolean | `=`, `<>` |\n| `null` | `""` (can be omitted on servers newer than v4.78.0) | `is null`, `is not null` |\n| `stringOptions` | list of strings | `any of`, `none of` |\n| `arrayOptions` | list of strings | `any of`, `none of`, `all of` |\n| `categoryOptions` | list of strings (requires `key`) | `any of`, `none of` |\n| `stringObject` | string (requires `key`, e.g. a metadata key) | same as `string` |\n| `numberObject` | number (requires `key`, e.g. a score name) | same as `number` |\n| `booleanObject` | boolean (requires `key`) | `=`, `<>` |',
  })
  .annotate({ identifier: 'unstableDashboardWidgetFilter' })

export type UnstableDashboardWidgetFilter = Schema.Schema.Type<
  typeof UnstableDashboardWidgetFilterSchema
>

export const UnstableDashboardWidgetSortOrderSchema = Schema.Literals(['ASC', 'DESC']).annotate({
  identifier: 'unstableDashboardWidgetSortOrder',
})

export type UnstableDashboardWidgetSortOrder = Schema.Schema.Type<
  typeof UnstableDashboardWidgetSortOrderSchema
>

export const UnstableDashboardWidgetDefaultSortSchema = Schema.Struct({
  column: Schema.String,
  order: UnstableDashboardWidgetSortOrderSchema,
}).annotate({ identifier: 'unstableDashboardWidgetDefaultSort' })

export type UnstableDashboardWidgetDefaultSort = Schema.Schema.Type<
  typeof UnstableDashboardWidgetDefaultSortSchema
>

export const UnstableDashboardWidgetChartConfigSchema = Schema.Struct({
  type: UnstableDashboardWidgetChartTypeSchema,
  row_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  show_value_labels: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  bins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  defaultSort: Schema.optionalKey(Schema.NullOr(UnstableDashboardWidgetDefaultSortSchema)),
})
  .annotate({
    description:
      'Chart-specific widget configuration.\n\n`type` must match the top-level `chartType`.\n`row_limit` applies to total-value charts and pivot tables.\n`bins` applies to histograms.\n`defaultSort` applies to pivot tables.',
  })
  .annotate({ identifier: 'unstableDashboardWidgetChartConfig' })

export type UnstableDashboardWidgetChartConfig = Schema.Schema.Type<
  typeof UnstableDashboardWidgetChartConfigSchema
>

export const UnstableDashboardWidgetChartConfigInputSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.NullOr(UnstableDashboardWidgetChartTypeSchema)),
  row_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  show_value_labels: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  bins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  defaultSort: Schema.optionalKey(Schema.NullOr(UnstableDashboardWidgetDefaultSortSchema)),
})
  .annotate({
    description:
      "Input-side chart config. `type` is optional and defaults to the\nwidget's `chartType`; when given it must match.",
  })
  .annotate({ identifier: 'unstableDashboardWidgetChartConfigInput' })

export type UnstableDashboardWidgetChartConfigInput = Schema.Schema.Type<
  typeof UnstableDashboardWidgetChartConfigInputSchema
>

export const UnstableCreateDashboardWidgetRequestSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Defaults to an empty string.' }),
  ),
  view: UnstableDashboardWidgetViewSchema,
  dimensions: Schema.Array(UnstableDashboardWidgetDimensionSchema),
  metrics: Schema.Array(UnstableDashboardWidgetMetricSchema),
  filters: Schema.Array(UnstableDashboardWidgetFilterSchema),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  chartConfig: Schema.optionalKey(
    Schema.NullOr(UnstableDashboardWidgetChartConfigInputSchema).annotate({
      description: 'Defaults to the plain config for `chartType`.',
    }),
  ),
}).annotate({ identifier: 'unstableCreateDashboardWidgetRequest' })

export type UnstableCreateDashboardWidgetRequest = Schema.Schema.Type<
  typeof UnstableCreateDashboardWidgetRequestSchema
>

export const UnstableUpdateDashboardWidgetRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  view: Schema.optionalKey(Schema.NullOr(UnstableDashboardWidgetViewSchema)),
  dimensions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(UnstableDashboardWidgetDimensionSchema)),
  ),
  metrics: Schema.optionalKey(Schema.NullOr(Schema.Array(UnstableDashboardWidgetMetricSchema))),
  filters: Schema.optionalKey(Schema.NullOr(Schema.Array(UnstableDashboardWidgetFilterSchema))),
  chartType: Schema.optionalKey(Schema.NullOr(UnstableDashboardWidgetChartTypeSchema)),
  chartConfig: Schema.optionalKey(Schema.NullOr(UnstableDashboardWidgetChartConfigInputSchema)),
}).annotate({ identifier: 'unstableUpdateDashboardWidgetRequest' })

export type UnstableUpdateDashboardWidgetRequest = Schema.Schema.Type<
  typeof UnstableUpdateDashboardWidgetRequestSchema
>

export const UnstableDashboardWidgetSchema = Schema.Struct({
  id: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: Schema.String,
  description: Schema.String,
  view: UnstableDashboardWidgetViewWithLegacySchema,
  dimensions: Schema.Array(UnstableDashboardWidgetDimensionSchema),
  metrics: Schema.Array(UnstableDashboardWidgetMetricSchema),
  filters: Schema.Array(UnstableDashboardWidgetFilterSchema),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  chartConfig: UnstableDashboardWidgetChartConfigSchema,
}).annotate({ identifier: 'unstableDashboardWidget' })

export type UnstableDashboardWidget = Schema.Schema.Type<typeof UnstableDashboardWidgetSchema>

export const UnstableDashboardWidgetListSchema = Schema.Struct({
  data: Schema.Array(UnstableDashboardWidgetSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'unstableDashboardWidgetList' })

export type UnstableDashboardWidgetList = Schema.Schema.Type<
  typeof UnstableDashboardWidgetListSchema
>

export const UnstableDeleteDashboardWidgetResponseSchema = Schema.Struct({
  message: Schema.String,
}).annotate({ identifier: 'unstableDeleteDashboardWidgetResponse' })

export type UnstableDeleteDashboardWidgetResponse = Schema.Schema.Type<
  typeof UnstableDeleteDashboardWidgetResponseSchema
>

export const UnstableWidgetPlacementSchema = Schema.Struct({
  id: Schema.String,
  widgetId: Schema.String,
  x: Schema.Number.check(Schema.isInt()),
  y: Schema.Number.check(Schema.isInt()),
  width: Schema.Number.check(Schema.isInt()),
  height: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'unstableWidgetPlacement' })

export type UnstableWidgetPlacement = Schema.Schema.Type<typeof UnstableWidgetPlacementSchema>

export const UnstablePresetPlacementSchema = Schema.Struct({
  id: Schema.String,
  presetId: Schema.String,
  x: Schema.Number.check(Schema.isInt()),
  y: Schema.Number.check(Schema.isInt()),
  width: Schema.Number.check(Schema.isInt()),
  height: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'unstablePresetPlacement' })

export type UnstablePresetPlacement = Schema.Schema.Type<typeof UnstablePresetPlacementSchema>

export const UnstableDashboardPlacementSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('widget')) })
    const M1 = UnstableWidgetPlacementSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('preset')) })
    const M1 = UnstablePresetPlacementSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      "A tile on the dashboard's 12-column grid. `x`/`y` are the tile's\ntop-left cell (0-based; `y` grows downward), `width`/`height` its size\nin cells. The UI default tile is 6x6 (half width). Overlapping tiles\nare not rejected; prefer appending below existing tiles (or omit the\nposition on create to let the server do it).",
  })
  .annotate({ identifier: 'unstableDashboardPlacement' })

export type UnstableDashboardPlacement = Schema.Schema.Type<typeof UnstableDashboardPlacementSchema>

export const UnstableCreateWidgetPlacementSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Server-generated when omitted.' }),
  ),
  widgetId: Schema.String,
  x: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Grid column (12-column grid). Defaults to `0`.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Grid row. Defaults to the first row below all existing tiles.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Width in grid columns. Defaults to `6`.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Height in grid rows. Defaults to `6`.',
    }),
  ),
}).annotate({ identifier: 'unstableCreateWidgetPlacement' })

export type UnstableCreateWidgetPlacement = Schema.Schema.Type<
  typeof UnstableCreateWidgetPlacementSchema
>

export const UnstableCreatePresetPlacementSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Server-generated when omitted.' }),
  ),
  presetId: Schema.String,
  x: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Grid column (12-column grid). Defaults to `0`.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Grid row. Defaults to the first row below all existing tiles.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Width in grid columns. Defaults to `6`.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Height in grid rows. Defaults to `6`.',
    }),
  ),
}).annotate({ identifier: 'unstableCreatePresetPlacement' })

export type UnstableCreatePresetPlacement = Schema.Schema.Type<
  typeof UnstableCreatePresetPlacementSchema
>

export const UnstableCreateDashboardPlacementRequestSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('widget')) })
    const M1 = UnstableCreateWidgetPlacementSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('preset')) })
    const M1 = UnstableCreatePresetPlacementSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'unstableCreateDashboardPlacementRequest' })

export type UnstableCreateDashboardPlacementRequest = Schema.Schema.Type<
  typeof UnstableCreateDashboardPlacementRequestSchema
>

export const UnstableUpdateDashboardPlacementRequestSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Grid column (12-column grid).',
    }),
  ),
  y: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Grid row.' }),
  ),
  width: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Width in grid columns.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Height in grid rows.',
    }),
  ),
}).annotate({ identifier: 'unstableUpdateDashboardPlacementRequest' })

export type UnstableUpdateDashboardPlacementRequest = Schema.Schema.Type<
  typeof UnstableUpdateDashboardPlacementRequestSchema
>

export const UnstableDeleteDashboardPlacementResponseSchema = Schema.Struct({
  message: Schema.String,
}).annotate({ identifier: 'unstableDeleteDashboardPlacementResponse' })

export type UnstableDeleteDashboardPlacementResponse = Schema.Schema.Type<
  typeof UnstableDeleteDashboardPlacementResponseSchema
>

export const UnstableDashboardDefinitionSchema = Schema.Struct({
  widgets: Schema.Array(UnstableDashboardPlacementSchema),
}).annotate({ identifier: 'unstableDashboardDefinition' })

export type UnstableDashboardDefinition = Schema.Schema.Type<
  typeof UnstableDashboardDefinitionSchema
>

export const UnstableDashboardSchema = Schema.Struct({
  id: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: Schema.String,
  description: Schema.String,
  definition: UnstableDashboardDefinitionSchema,
  filters: Schema.Array(UnstableDashboardWidgetFilterSchema).annotate({
    description: 'Dashboard-level filters applied to all widgets on the dashboard.',
  }),
}).annotate({ identifier: 'unstableDashboard' })

export type UnstableDashboard = Schema.Schema.Type<typeof UnstableDashboardSchema>

export const UnstableDashboardListSchema = Schema.Struct({
  data: Schema.Array(UnstableDashboardSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'unstableDashboardList' })

export type UnstableDashboardList = Schema.Schema.Type<typeof UnstableDashboardListSchema>

export const UnstableCreateDashboardRequestSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  definition: Schema.optionalKey(Schema.NullOr(UnstableDashboardDefinitionSchema)),
  filters: Schema.optionalKey(Schema.NullOr(Schema.Array(UnstableDashboardWidgetFilterSchema))),
}).annotate({ identifier: 'unstableCreateDashboardRequest' })

export type UnstableCreateDashboardRequest = Schema.Schema.Type<
  typeof UnstableCreateDashboardRequestSchema
>

export const UnstableUpdateDashboardRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  definition: Schema.optionalKey(Schema.NullOr(UnstableDashboardDefinitionSchema)),
  filters: Schema.optionalKey(Schema.NullOr(Schema.Array(UnstableDashboardWidgetFilterSchema))),
}).annotate({ identifier: 'unstableUpdateDashboardRequest' })

export type UnstableUpdateDashboardRequest = Schema.Schema.Type<
  typeof UnstableUpdateDashboardRequestSchema
>

export const UnstableDeleteDashboardResponseSchema = Schema.Struct({
  message: Schema.String,
}).annotate({ identifier: 'unstableDeleteDashboardResponse' })

export type UnstableDeleteDashboardResponse = Schema.Schema.Type<
  typeof UnstableDeleteDashboardResponseSchema
>

export const UnstablePublicApiErrorCodeSchema = Schema.Literals([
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
  .annotate({
    description: 'Machine-readable error code returned by unstable public API endpoints.',
  })
  .annotate({ identifier: 'unstablePublicApiErrorCode' })

export type UnstablePublicApiErrorCode = Schema.Schema.Type<typeof UnstablePublicApiErrorCodeSchema>

export const UnstablePublicApiValidationIssueSchema = Schema.Struct({
  code: Schema.String,
  message: Schema.String,
  path: Schema.Array(Schema.Unknown),
})
  .annotate({
    description: 'A validation issue returned for malformed request bodies or query parameters.',
  })
  .annotate({ identifier: 'unstablePublicApiValidationIssue' })

export type UnstablePublicApiValidationIssue = Schema.Schema.Type<
  typeof UnstablePublicApiValidationIssueSchema
>

export const UnstablePublicApiErrorDetailsSchema = Schema.Struct({
  issues: Schema.optionalKey(Schema.NullOr(Schema.Array(UnstablePublicApiValidationIssueSchema))),
  field: Schema.optionalKey(Schema.NullOr(Schema.String)),
  column: Schema.optionalKey(Schema.NullOr(Schema.String)),
  invalidValues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  allowedValues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  retryAfterSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  resetAt: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
  .annotate({ description: 'Optional structured context attached to an error.' })
  .annotate({ identifier: 'unstablePublicApiErrorDetails' })

export type UnstablePublicApiErrorDetails = Schema.Schema.Type<
  typeof UnstablePublicApiErrorDetailsSchema
>

export const UnstablePublicApiErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Human-readable description of the failure.' }),
  code: UnstablePublicApiErrorCodeSchema.annotate({ description: 'Machine-readable error code.' }),
  details: Schema.optionalKey(
    Schema.NullOr(UnstablePublicApiErrorDetailsSchema).annotate({
      description: 'Optional structured error context.',
    }),
  ),
})
  .annotate({ description: 'Standard error envelope for unstable public API endpoints.' })
  .annotate({ identifier: 'unstablePublicApiError' })

export type UnstablePublicApiError = Schema.Schema.Type<typeof UnstablePublicApiErrorSchema>

export const UnstableTopicResultsOrderBySchema = Schema.Literals([
  'timestamp.desc',
  'timestamp.asc',
]).annotate({ identifier: 'unstableTopicResultsOrderBy' })

export type UnstableTopicResultsOrderBy = Schema.Schema.Type<
  typeof UnstableTopicResultsOrderBySchema
>

export const UnstableTopicResultListMetaSchema = Schema.Struct({
  cursor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Pass as `cursor` to fetch the next page. Null on the last page.',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Set when the page is shorter than `limit` but more rows may follow.',
    }),
  ),
}).annotate({ identifier: 'unstableTopicResultListMeta' })

export type UnstableTopicResultListMeta = Schema.Schema.Type<
  typeof UnstableTopicResultListMetaSchema
>

export const UnstableTopicRuleSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  filter: Schema.Array(EvaluationRuleReadFilterSchema).annotate({
    description: "Observation filter that selects the rule's traces, returned verbatim.",
  }),
  sampling: Schema.Number.annotate({
    description: 'Fraction of matching traces that are processed, between `0` and `1`.',
  }),
  facetIds: Schema.Array(Schema.String).annotate({ description: 'Facets the rule runs.' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'unstableTopicRule' })

export type UnstableTopicRule = Schema.Schema.Type<typeof UnstableTopicRuleSchema>

export const UnstableTopicRuleListSchema = Schema.Struct({
  data: Schema.Array(UnstableTopicRuleSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'unstableTopicRuleList' })

export type UnstableTopicRuleList = Schema.Schema.Type<typeof UnstableTopicRuleListSchema>

export const UnstableTopicSummaryStateSchema = Schema.Literals([
  'complete',
  'not_applicable',
  'insufficient_input',
  'empty_input',
  'input_too_large',
]).annotate({ identifier: 'unstableTopicSummaryState' })

export type UnstableTopicSummaryState = Schema.Schema.Type<typeof UnstableTopicSummaryStateSchema>

export const UnstableTopicSummarySchema = Schema.Struct({
  traceId: Schema.String,
  traceName: Schema.String,
  environment: Schema.String,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Trace start time.' }),
  facetId: Schema.String,
  facetName: Schema.String,
  facetVersion: Schema.Number.check(Schema.isInt()),
  state: UnstableTopicSummaryStateSchema,
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Set when `state` is `complete`.' }),
  ),
  summaryTruncated: Schema.Boolean,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'unstableTopicSummary' })

export type UnstableTopicSummary = Schema.Schema.Type<typeof UnstableTopicSummarySchema>

export const UnstableTopicWindowSchema = Schema.Struct({
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'unstableTopicWindow' })

export type UnstableTopicWindow = Schema.Schema.Type<typeof UnstableTopicWindowSchema>

export const UnstableTopicSummaryListSchema = Schema.Struct({
  window: UnstableTopicWindowSchema,
  data: Schema.Array(UnstableTopicSummarySchema),
  meta: UnstableTopicResultListMetaSchema,
}).annotate({ identifier: 'unstableTopicSummaryList' })

export type UnstableTopicSummaryList = Schema.Schema.Type<typeof UnstableTopicSummaryListSchema>

export const UnstableTopicAssignmentStatusSchema = Schema.Literals([
  'assigned',
  'outlier',
]).annotate({ identifier: 'unstableTopicAssignmentStatus' })

export type UnstableTopicAssignmentStatus = Schema.Schema.Type<
  typeof UnstableTopicAssignmentStatusSchema
>

export const UnstableTopicAssignmentTopicSchema = Schema.Struct({
  stableId: Schema.String.annotate({ description: 'Stable topic id.' }),
  versionId: Schema.String.annotate({ description: 'Id of this topic version.' }),
  name: Schema.String,
}).annotate({ identifier: 'unstableTopicAssignmentTopic' })

export type UnstableTopicAssignmentTopic = Schema.Schema.Type<
  typeof UnstableTopicAssignmentTopicSchema
>

export const UnstableTopicAssignmentSchema = Schema.Struct({
  traceId: Schema.String,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Trace start time.' }),
  facetId: Schema.String,
  facetName: Schema.String,
  facetVersion: Schema.Number.check(Schema.isInt()),
  ruleId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The rule whose map assigned the trace. Null when the project has no rule.',
    }),
  ),
  status: UnstableTopicAssignmentStatusSchema,
  topic: Schema.optionalKey(
    Schema.NullOr(UnstableTopicAssignmentTopicSchema).annotate({
      description: 'Set when `status` is `assigned`.',
    }),
  ),
  mapId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The map that assigned the trace.' }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'unstableTopicAssignment' })

export type UnstableTopicAssignment = Schema.Schema.Type<typeof UnstableTopicAssignmentSchema>

export const UnstableTopicAssignmentListSchema = Schema.Struct({
  window: UnstableTopicWindowSchema,
  data: Schema.Array(UnstableTopicAssignmentSchema),
  meta: UnstableTopicResultListMetaSchema,
}).annotate({ identifier: 'unstableTopicAssignmentList' })

export type UnstableTopicAssignmentList = Schema.Schema.Type<
  typeof UnstableTopicAssignmentListSchema
>

export const UnstableTopicsOrderBySchema = Schema.Literals([
  'traceCount.desc',
  'traceCount.asc',
  'name.asc',
  'name.desc',
]).annotate({ identifier: 'unstableTopicsOrderBy' })

export type UnstableTopicsOrderBy = Schema.Schema.Type<typeof UnstableTopicsOrderBySchema>

export const UnstableTopicFacetPublishedMapSchema = Schema.Struct({
  id: Schema.String,
  completedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  topicCount: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'unstableTopicFacetPublishedMap' })

export type UnstableTopicFacetPublishedMap = Schema.Schema.Type<
  typeof UnstableTopicFacetPublishedMapSchema
>

export const UnstableTopicFacetSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.String,
  isBuiltIn: Schema.Boolean,
  active: Schema.Boolean.annotate({
    description:
      'Whether a Topics rule runs the facet. True for all facets if the project has no rule.',
  }),
  ruleIds: Schema.Array(Schema.String).annotate({ description: 'The rules that run the facet.' }),
  version: Schema.Number.check(Schema.isInt()).annotate({ description: 'Latest facet version.' }),
  prompt: Schema.String.annotate({ description: 'Prompt of the latest facet version.' }),
  publishedMap: Schema.optionalKey(
    Schema.NullOr(UnstableTopicFacetPublishedMapSchema).annotate({
      description: "The facet's current published topic map. Null before the first map.",
    }),
  ),
}).annotate({ identifier: 'unstableTopicFacet' })

export type UnstableTopicFacet = Schema.Schema.Type<typeof UnstableTopicFacetSchema>

export const UnstableTopicFacetListSchema = Schema.Struct({
  data: Schema.Array(UnstableTopicFacetSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'unstableTopicFacetList' })

export type UnstableTopicFacetList = Schema.Schema.Type<typeof UnstableTopicFacetListSchema>

export const UnstableTopicFacetRefSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  version: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'unstableTopicFacetRef' })

export type UnstableTopicFacetRef = Schema.Schema.Type<typeof UnstableTopicFacetRefSchema>

export const UnstableTopicSchema = Schema.Struct({
  stableId: Schema.String.annotate({ description: 'Stable topic id, kept across map updates.' }),
  versionId: Schema.String.annotate({ description: 'Id of this topic version.' }),
  name: Schema.String,
  description: Schema.String,
  facet: UnstableTopicFacetRefSchema,
  ruleId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The rule whose live map has the topic. Null when the project has no rule.',
    }),
  ),
  mapId: Schema.String.annotate({ description: 'The map that produced this topic version.' }),
  traceCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Traces in the window whose current result for the facet is this topic.',
  }),
}).annotate({ identifier: 'unstableTopic' })

export type UnstableTopic = Schema.Schema.Type<typeof UnstableTopicSchema>

export const UnstableTopicWithStatusSchema = UnstableTopicSchema

export type UnstableTopicWithStatus = Schema.Schema.Type<typeof UnstableTopicWithStatusSchema>

export const UnstableTopicStatusCountsSchema = Schema.Struct({
  assigned: Schema.Number.check(Schema.isInt()),
  outlier: Schema.Number.check(Schema.isInt()),
  awaitingMap: Schema.Number.check(Schema.isInt()),
  notApplicable: Schema.Number.check(Schema.isInt()),
  insufficientInput: Schema.Number.check(Schema.isInt()),
  emptyInput: Schema.Number.check(Schema.isInt()),
  inputTooLarge: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Traces in the window by their current result for one facet.' })
  .annotate({ identifier: 'unstableTopicStatusCounts' })

export type UnstableTopicStatusCounts = Schema.Schema.Type<typeof UnstableTopicStatusCountsSchema>

export const UnstableTopicFacetCountsSchema = Schema.Struct({
  facet: UnstableTopicFacetRefSchema,
  ruleId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  publishedMapId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  counts: UnstableTopicStatusCountsSchema,
}).annotate({ identifier: 'unstableTopicFacetCounts' })

export type UnstableTopicFacetCounts = Schema.Schema.Type<typeof UnstableTopicFacetCountsSchema>

export const UnstableTopicListSchema = Schema.Struct({
  window: UnstableTopicWindowSchema,
  data: Schema.Array(UnstableTopicSchema),
  facets: Schema.Array(UnstableTopicFacetCountsSchema),
  meta: UtilsMetaResponseSchema,
}).annotate({ identifier: 'unstableTopicList' })

export type UnstableTopicList = Schema.Schema.Type<typeof UnstableTopicListSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
