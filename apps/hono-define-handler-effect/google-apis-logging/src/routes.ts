import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BigQueryDatasetSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The full resource name of the BigQuery dataset. The DATASET_ID will match the ID of the link, so the link must match the naming restrictions of BigQuery datasets (alphanumeric characters and underscores only).The dataset will have a resource path of "bigquery.googleapis.com/projects/PROJECT_ID/datasets/DATASET_ID"',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a BigQuery dataset that was created by a link.' })

export type BigQueryDataset = Schema.Schema.Type<typeof BigQueryDatasetSchema>

export const BigQueryOptionsSchema = Schema.Struct({
  usePartitionedTables: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Whether to use BigQuery's partition tables (https://cloud.google.com/bigquery/docs/partitioned-tables). By default, Cloud Logging creates dated tables based on the log entries' timestamps, e.g. syslog_20170523. With partitioned tables the date suffix is no longer present and special query syntax (https://cloud.google.com/bigquery/docs/querying-partitioned-tables) has to be used instead. In both cases, tables are sharded based on UTC timezone.",
    }),
  ),
  usesTimestampColumnPartitioning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. True if new timestamp column based partitioning is in use, false if legacy ingress-time partitioning is in use.All new sinks will have this field set true and will use timestamp column based partitioning. If use_partitioned_tables is false, this value has no meaning and will be false. Legacy sinks using partitioned tables will have this field set to false.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Options that change functionality of a sink exporting data to BigQuery.',
})

export type BigQueryOptions = Schema.Schema.Type<typeof BigQueryOptionsSchema>

export const CmekSettingsSchema = Schema.Struct({
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The resource name for the configured Cloud KMS key.KMS key name format: "projects/[PROJECT_ID]/locations/[LOCATION]/keyRings/[KEYRING]/cryptoKeys/[KEY]" For example:"projects/my-project/locations/us-central1/keyRings/my-ring/cryptoKeys/my-key"To enable CMEK for the Log Router, set this field to a valid kms_key_name for which the associated service account has the needed cloudkms.cryptoKeyEncrypterDecrypter roles assigned for the key.The Cloud KMS key used by the Log Router can be updated by changing the kms_key_name to a new valid key name or disabled by setting the key name to an empty string. Encryption operations that are in progress will be completed with the key that was in use when they started. Decryption operations will be completed using the key that was used at the time of encryption unless access to that key has been revoked.To disable CMEK for the Log Router, set this field to an empty string.See Enabling CMEK for Log Router (https://cloud.google.com/logging/docs/routing/managed-encryption) for more information.',
    }),
  ),
  kmsKeyVersionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The CryptoKeyVersion resource name for the configured Cloud KMS key.KMS key name format: "projects/[PROJECT_ID]/locations/[LOCATION]/keyRings/[KEYRING]/cryptoKeys/[KEY]/cryptoKeyVersions/[VERSION]" For example:"projects/my-project/locations/us-central1/keyRings/my-ring/cryptoKeys/my-key/cryptoKeyVersions/1"This is a read-only field used to convey the specific configured CryptoKeyVersion of kms_key that has been configured. It will be populated in cases where the CMEK settings are bound to a single key version.If this field is populated, the kms_key is tied to a specific CryptoKeyVersion.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the CMEK settings.',
      readOnly: true,
    }),
  ),
  serviceAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The service account that will be used by the Log Router to access your Cloud KMS key.Before enabling CMEK for Log Router, you must first assign the cloudkms.cryptoKeyEncrypterDecrypter role to the service account that the Log Router will use to access your Cloud KMS key. Use GetCmekSettings to obtain the service account ID.See Enabling CMEK for Log Router (https://cloud.google.com/logging/docs/routing/managed-encryption) for more information.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Describes the customer-managed encryption key (CMEK) settings associated with a project, folder, organization, billing account, or flexible resource.Note: CMEK for the Log Router can currently only be configured for Google Cloud organizations. Once configured, it applies to all projects and folders in the Google Cloud organization.See Enabling CMEK for Log Router (https://cloud.google.com/logging/docs/routing/managed-encryption) for more information.',
})

export type CmekSettings = Schema.Schema.Type<typeof CmekSettingsSchema>

export const IndexConfigSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the index was last modified.This is used to return the timestamp, and will be ignored if supplied during update.',
      readOnly: true,
    }),
  ),
  fieldPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The LogEntry field path to index.Note that some paths are automatically indexed, and other paths are not eligible for indexing. See indexing documentation( https://cloud.google.com/logging/docs/view/advanced-queries#indexed-fields) for details.For example: jsonPayload.request.status',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['INDEX_TYPE_UNSPECIFIED', 'INDEX_TYPE_STRING', 'INDEX_TYPE_INTEGER']).annotate(
      { description: 'Required. The type of data in this index.' },
    ),
  ),
}).annotate({ description: 'Configuration for an indexed field.' })

export type IndexConfig = Schema.Schema.Type<typeof IndexConfigSchema>

export const LogBucketSchema = Schema.Struct({
  analyticsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.',
    }),
  ),
  cmekSettings: Schema.optionalKey(
    CmekSettingsSchema.annotate({
      description:
        'Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Describes this bucket.' }),
  ),
  indexConfigs: Schema.optionalKey(
    Schema.Array(IndexConfigSchema).annotate({
      description: 'Optional. A list of indexed fields and related configuration data.',
    }),
  ),
  lifecycleState: Schema.optionalKey(
    Schema.Literals([
      'LIFECYCLE_STATE_UNSPECIFIED',
      'ACTIVE',
      'DELETE_REQUESTED',
      'UPDATING',
      'CREATING',
      'FAILED',
    ]).annotate({ description: 'Output only. The bucket lifecycle state.', readOnly: true }),
  ),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.',
      readOnly: true,
    }),
  ),
  restrictedFields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)',
    }),
  ),
  retentionDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of the bucket.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a repository in which log entries are stored.' })

export type LogBucket = Schema.Schema.Type<typeof LogBucketSchema>

export const CreateBucketRequestSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    LogBucketSchema.annotate({
      description:
        'Required. The new bucket. The region specified in the new bucket must be compliant with any Location Restriction Org Policy. The name field in the bucket is ignored.',
    }),
  ),
  bucketId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A client-assigned identifier such as "my-bucket". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource in which to create the log bucket: "projects/[PROJECT_ID]/locations/[LOCATION_ID]" For example:"projects/my-project/locations/global"',
    }),
  ),
}).annotate({ description: 'The parameters to CreateBucket.' })

export type CreateBucketRequest = Schema.Schema.Type<typeof CreateBucketRequestSchema>

export const UpdateBucketRequestSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    LogBucketSchema.annotate({ description: 'Required. The updated bucket.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The full resource name of the bucket to update. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" For example:"projects/my-project/locations/global/buckets/my-bucket"',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Field mask that specifies the fields in bucket that need an update. A bucket field will be overwritten if, and only if, it is in the update mask. name and output only fields cannot be updated.For a detailed FieldMask definition, see: https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#google.protobuf.FieldMaskFor example: updateMask=retention_days',
    }),
  ),
}).annotate({ description: 'The parameters to UpdateBucket.' })

export type UpdateBucketRequest = Schema.Schema.Type<typeof UpdateBucketRequestSchema>

export const BucketMetadataSchema = Schema.Struct({
  createBucketRequest: Schema.optionalKey(
    CreateBucketRequestSchema.annotate({ description: 'LongRunningCreateBucket RPC request.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end time of an operation.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The create time of an operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_STATE_UNSPECIFIED',
      'OPERATION_STATE_SCHEDULED',
      'OPERATION_STATE_WAITING_FOR_PERMISSIONS',
      'OPERATION_STATE_RUNNING',
      'OPERATION_STATE_SUCCEEDED',
      'OPERATION_STATE_FAILED',
      'OPERATION_STATE_CANCELLED',
      'OPERATION_STATE_PENDING',
    ]).annotate({ description: 'Output only. State of an operation.', readOnly: true }),
  ),
  updateBucketRequest: Schema.optionalKey(
    UpdateBucketRequestSchema.annotate({ description: 'LongRunningUpdateBucket RPC request.' }),
  ),
}).annotate({ description: 'Metadata for LongRunningUpdateBucket Operations.' })

export type BucketMetadata = Schema.Schema.Type<typeof BucketMetadataSchema>

export const ExplicitSchema = Schema.Struct({
  bounds: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'The values must be monotonically increasing.',
    }),
  ),
}).annotate({
  description:
    'Specifies a set of buckets with arbitrary widths.There are size(bounds) + 1 (= N) buckets. Bucket i has the following boundaries:Upper bound (0 <= i < N-1): boundsi Lower bound (1 <= i < N); boundsi - 1The bounds field must contain at least one element. If bounds has only one element, then there are no finite buckets, and that single element is the common boundary of the overflow and underflow buckets.',
})

export type Explicit = Schema.Schema.Type<typeof ExplicitSchema>

export const ExponentialSchema = Schema.Struct({
  growthFactor: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Must be greater than 1.' }),
  ),
  numFiniteBuckets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Must be greater than 0.' }),
  ),
  scale: Schema.optionalKey(Schema.Number.annotate({ description: 'Must be greater than 0.' })),
}).annotate({
  description:
    'Specifies an exponential sequence of buckets that have a width that is proportional to the value of the lower bound. Each bucket represents a constant relative uncertainty on a specific value in the bucket.There are num_finite_buckets + 2 (= N) buckets. Bucket i has the following boundaries:Upper bound (0 <= i < N-1): scale * (growth_factor ^ i).Lower bound (1 <= i < N): scale * (growth_factor ^ (i - 1)).',
})

export type Exponential = Schema.Schema.Type<typeof ExponentialSchema>

export const LinearSchema = Schema.Struct({
  numFiniteBuckets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Must be greater than 0.' }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Lower bound of the first bucket.' }),
  ),
  width: Schema.optionalKey(Schema.Number.annotate({ description: 'Must be greater than 0.' })),
}).annotate({
  description:
    'Specifies a linear sequence of buckets that all have the same width (except overflow and underflow). Each bucket represents a constant absolute uncertainty on the specific value in the bucket.There are num_finite_buckets + 2 (= N) buckets. Bucket i has the following boundaries:Upper bound (0 <= i < N-1): offset + (width * i).Lower bound (1 <= i < N): offset + (width * (i - 1)).',
})

export type Linear = Schema.Schema.Type<typeof LinearSchema>

export const BucketOptionsSchema = Schema.Struct({
  explicitBuckets: Schema.optionalKey(
    ExplicitSchema.annotate({ description: 'The explicit buckets.' }),
  ),
  exponentialBuckets: Schema.optionalKey(
    ExponentialSchema.annotate({ description: 'The exponential buckets.' }),
  ),
  linearBuckets: Schema.optionalKey(LinearSchema.annotate({ description: 'The linear bucket.' })),
}).annotate({
  description:
    'BucketOptions describes the bucket boundaries used to create a histogram for the distribution. The buckets can be in a linear sequence, an exponential sequence, or each bucket can be specified explicitly. BucketOptions does not include the number of values in each bucket.A bucket has an inclusive lower bound and exclusive upper bound for the values that are counted for that bucket. The upper bound of a bucket must be strictly greater than the lower bound. The sequence of N buckets for a distribution consists of an underflow bucket (number 0), zero or more finite buckets (number 1 through N - 2) and an overflow bucket (number N - 1). The buckets are contiguous: the lower bound of bucket i (i > 0) is the same as the upper bound of bucket i - 1. The buckets span the whole range of finite values: lower bound of the underflow bucket is -infinity and the upper bound of the overflow bucket is +infinity. The finite buckets are so-called because both bounds are finite.',
})

export type BucketOptions = Schema.Schema.Type<typeof BucketOptionsSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CopyLogEntriesRequestSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Destination to which to copy log entries.' }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A filter specifying which log entries to copy. The filter must be no more than 20k characters. An empty filter matches all log entries.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Log bucket from which to copy log entries.For example:"projects/my-project/locations/global/buckets/my-source-bucket"',
    }),
  ),
}).annotate({ description: 'The parameters to CopyLogEntries.' })

export type CopyLogEntriesRequest = Schema.Schema.Type<typeof CopyLogEntriesRequestSchema>

export const CopyLogEntriesMetadataSchema = Schema.Struct({
  cancellationRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Identifies whether the user has requested cancellation of the operation.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Destination to which to copy log entries.For example, a Cloud Storage bucket:"storage.googleapis.com/my-cloud-storage-bucket"',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end time of an operation.' }),
  ),
  progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Estimated progress of the operation (0 - 100%).',
    }),
  ),
  request: Schema.optionalKey(
    CopyLogEntriesRequestSchema.annotate({
      description: 'CopyLogEntries RPC request. This field is deprecated and not used.',
      jsonSchemaDeprecated: true,
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source from which to copy log entries.For example, a log bucket:"projects/my-project/locations/global/buckets/my-source-bucket"',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The create time of an operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_STATE_UNSPECIFIED',
      'OPERATION_STATE_SCHEDULED',
      'OPERATION_STATE_WAITING_FOR_PERMISSIONS',
      'OPERATION_STATE_RUNNING',
      'OPERATION_STATE_SUCCEEDED',
      'OPERATION_STATE_FAILED',
      'OPERATION_STATE_CANCELLED',
      'OPERATION_STATE_PENDING',
    ]).annotate({ description: 'Output only. State of an operation.', readOnly: true }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the verb executed by the operation.For example,"copy"',
    }),
  ),
  writerIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IAM identity of a service account that must be granted access to the destination.If the service account is not granted permission to the destination within an hour, the operation will be cancelled.For example: "serviceAccount:foo@bar.com"',
    }),
  ),
}).annotate({ description: 'Metadata for CopyLogEntries long running operations.' })

export type CopyLogEntriesMetadata = Schema.Schema.Type<typeof CopyLogEntriesMetadataSchema>

export const CopyLogEntriesResponseSchema = Schema.Struct({
  logEntriesCopiedCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of log entries copied.' }),
  ),
}).annotate({ description: 'Response type for CopyLogEntries long running operations.' })

export type CopyLogEntriesResponse = Schema.Schema.Type<typeof CopyLogEntriesResponseSchema>

export const LinkSchema = Schema.Struct({
  bigqueryDataset: Schema.optionalKey(
    BigQueryDatasetSchema.annotate({
      description:
        "Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket.",
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of the link.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Describes this link.The maximum length of the description is 8000 characters.',
    }),
  ),
  lifecycleState: Schema.optionalKey(
    Schema.Literals([
      'LIFECYCLE_STATE_UNSPECIFIED',
      'ACTIVE',
      'DELETE_REQUESTED',
      'UPDATING',
      'CREATING',
      'FAILED',
    ]).annotate({ description: 'Output only. The resource lifecycle state.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a link connected to an analytics enabled bucket.' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const CreateLinkRequestSchema = Schema.Struct({
  link: Schema.optionalKey(LinkSchema.annotate({ description: 'Required. The new link.' })),
  linkId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID to use for the link. The link_id can have up to 100 characters. A valid link_id must only have alphanumeric characters and underscores within it.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The full resource name of the bucket to create a link for. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" ',
    }),
  ),
}).annotate({ description: 'The parameters to CreateLink.' })

export type CreateLinkRequest = Schema.Schema.Type<typeof CreateLinkRequestSchema>

export const LogExclusionSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A description of this exclusion.' }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. An advanced logs filter (https://cloud.google.com/logging/docs/view/advanced-queries) that matches the log entries to be excluded. By using the sample function (https://cloud.google.com/logging/docs/view/advanced-queries#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity<ERROR sample(insertId, 0.99)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "Specifies a set of log entries that are filtered out by a sink. If your Google Cloud resource receives a large volume of log entries, you can use exclusions to reduce your chargeable logs. Note that exclusions on organization-level and folder-level sinks don't apply to child resources. Note also that you cannot modify the _Required sink or exclude logs from it.",
})

export type LogExclusion = Schema.Schema.Type<typeof LogExclusionSchema>

export const DefaultSinkConfigSchema = Schema.Struct({
  exclusions: Schema.optionalKey(
    Schema.Array(LogExclusionSchema).annotate({
      description:
        'Optional. Specifies the set of exclusions to be added to the _Default sink in newly created resource containers.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An advanced logs filter (https://cloud.google.com/logging/docs/view/advanced-queries). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity>=ERRORTo match all logs, don\'t add exclusions and use the following line as the value of filter:logName:*Cannot be empty or unset when the value of mode is OVERWRITE.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['FILTER_WRITE_MODE_UNSPECIFIED', 'APPEND', 'OVERWRITE']).annotate({
      description:
        'Required. Determines the behavior to apply to the built-in _Default sink inclusion filter.Exclusions are always appended, as built-in _Default sinks have no exclusions.',
    }),
  ),
}).annotate({
  description:
    'Describes the custom _Default sink configuration that is used to override the built-in _Default sink configuration in newly created resource containers, such as projects or folders.',
})

export type DefaultSinkConfig = Schema.Schema.Type<typeof DefaultSinkConfigSchema>

export const DeleteLinkRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The full resource name of the link to delete. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" ',
    }),
  ),
}).annotate({ description: 'The parameters to DeleteLink.' })

export type DeleteLinkRequest = Schema.Schema.Type<typeof DeleteLinkRequestSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const HttpRequestSchema = Schema.Struct({
  cacheFillBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of HTTP response bytes inserted into cache. Set only when a cache fill was attempted.',
    }),
  ),
  cacheHit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not an entity was served from cache (with or without validation).',
    }),
  ),
  cacheLookup: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not a cache lookup was attempted.' }),
  ),
  cacheValidatedWithOriginServer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the response was validated with the origin server before being served from cache. This field is only meaningful if cache_hit is True.',
    }),
  ),
  latency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The request processing latency on the server, from the time the request was received until the response was sent.',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Protocol used for the request. Examples: "HTTP/1.1", "HTTP/2", "websocket"',
    }),
  ),
  referer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The referer URL of the request, as defined in HTTP/1.1 Header Field Definitions (https://datatracker.ietf.org/doc/html/rfc2616#section-14.36).',
    }),
  ),
  remoteIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address (IPv4 or IPv6) of the client that issued the HTTP request. This field can include port information. Examples: "192.168.1.1", "10.0.0.1:80", "FE80::0202:B3FF:FE1E:8329".',
    }),
  ),
  requestMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The request method. Examples: "GET", "HEAD", "PUT", "POST".',
    }),
  ),
  requestSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size of the HTTP request message in bytes, including the request headers and the request body.',
    }),
  ),
  requestUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scheme (http, https), the host name, the path and the query portion of the URL that was requested. Example: "http://example.com/some/info?color=red".',
    }),
  ),
  responseSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size of the HTTP response message sent back to the client, in bytes, including the response headers and the response body.',
    }),
  ),
  serverIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address (IPv4 or IPv6) of the origin server that the request was sent to. This field can include port information. Examples: "192.168.1.1", "10.0.0.1:80", "FE80::0202:B3FF:FE1E:8329".',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The response code indicating the status of response. Examples: 200, 404.',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user agent sent by the client. Example: "Mozilla/4.0 (compatible; MSIE 6.0; Windows 98; Q312461; .NET CLR 1.0.3705)".',
    }),
  ),
}).annotate({
  description:
    'A common proto for logging HTTP requests. Only contains semantics defined by the HTTP specification. Product-specific logging information MUST be defined in a separate message.',
})

export type HttpRequest = Schema.Schema.Type<typeof HttpRequestSchema>

export const LabelDescriptorSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable description for the label.' }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'The label key.' })),
  valueType: Schema.optionalKey(
    Schema.Literals(['STRING', 'BOOL', 'INT64']).annotate({
      description: 'The type of data that can be assigned to the label.',
    }),
  ),
}).annotate({ description: 'A description of a label.' })

export type LabelDescriptor = Schema.Schema.Type<typeof LabelDescriptorSchema>

export const LinkMetadataSchema = Schema.Struct({
  createLinkRequest: Schema.optionalKey(
    CreateLinkRequestSchema.annotate({ description: 'CreateLink RPC request.' }),
  ),
  deleteLinkRequest: Schema.optionalKey(
    DeleteLinkRequestSchema.annotate({ description: 'DeleteLink RPC request.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end time of an operation.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The start time of an operation.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_STATE_UNSPECIFIED',
      'OPERATION_STATE_SCHEDULED',
      'OPERATION_STATE_WAITING_FOR_PERMISSIONS',
      'OPERATION_STATE_RUNNING',
      'OPERATION_STATE_SUCCEEDED',
      'OPERATION_STATE_FAILED',
      'OPERATION_STATE_CANCELLED',
      'OPERATION_STATE_PENDING',
    ]).annotate({ description: 'Output only. State of an operation.', readOnly: true }),
  ),
}).annotate({ description: 'Metadata for long running Link operations.' })

export type LinkMetadata = Schema.Schema.Type<typeof LinkMetadataSchema>

export const ListBucketsResponseSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Array(LogBucketSchema).annotate({ description: 'A list of buckets.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than appear in this response, then nextPageToken is included. To get the next set of results, call the same method again using the value of nextPageToken as pageToken.',
    }),
  ),
}).annotate({ description: 'The response from ListBuckets.' })

export type ListBucketsResponse = Schema.Schema.Type<typeof ListBucketsResponseSchema>

export const ListExclusionsResponseSchema = Schema.Struct({
  exclusions: Schema.optionalKey(
    Schema.Array(LogExclusionSchema).annotate({ description: 'A list of exclusions.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than appear in this response, then nextPageToken is included. To get the next set of results, call the same method again using the value of nextPageToken as pageToken.',
    }),
  ),
}).annotate({ description: 'Result returned from ListExclusions.' })

export type ListExclusionsResponse = Schema.Schema.Type<typeof ListExclusionsResponseSchema>

export const ListLinksResponseSchema = Schema.Struct({
  links: Schema.optionalKey(Schema.Array(LinkSchema).annotate({ description: 'A list of links.' })),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then nextPageToken is included. To get the next set of results, call the same method again using the value of nextPageToken as pageToken.',
    }),
  ),
}).annotate({ description: 'The response from ListLinks.' })

export type ListLinksResponse = Schema.Schema.Type<typeof ListLinksResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"} ',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: "us-east1".',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"',
    }),
  ),
}).annotate({ description: 'A resource that represents a Google Cloud location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const ListLogEntriesRequestSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A filter that chooses which log entries to return. For more information, see Logging query language (https://cloud.google.com/logging/docs/view/logging-query-language).Only log entries that match the filter are returned. An empty filter matches all log entries in the resources listed in resource_names. Referencing a parent resource that is not listed in resource_names will cause the filter to return no results. The maximum length of a filter is 20,000 characters.',
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. How the results should be sorted. Presently, the only permitted values are "timestamp asc" (default) and "timestamp desc". The first option returns entries in order of increasing values of LogEntry.timestamp (oldest first), and the second option returns entries in order of decreasing timestamps (newest first). Entries with equal timestamps are returned in order of their insert_id values.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum number of results to return from this request. Default is 50. If the value is negative, the request is rejected.The presence of next_page_token in the response indicates that more results might be available.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If present, then retrieve the next batch of results from the preceding call to this method. page_token must be the value of next_page_token from the previous response. The values of other method parameters should be identical to those in the previous call.',
    }),
  ),
  projectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Deprecated. Use resource_names instead. One or more project identifiers or project numbers from which to retrieve log entries. Example: "my-project-1A".',
      jsonSchemaDeprecated: true,
    }),
  ),
  resourceNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Names of one or more parent resources from which to retrieve log entries: projects/[PROJECT_ID] organizations/[ORGANIZATION_ID] billingAccounts/[BILLING_ACCOUNT_ID] folders/[FOLDER_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID] organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID] billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID] folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]Projects listed in the project_ids field are added to this list. A maximum of 100 resources may be specified in a single request.',
    }),
  ),
}).annotate({ description: 'The parameters to ListLogEntries.' })

export type ListLogEntriesRequest = Schema.Schema.Type<typeof ListLogEntriesRequestSchema>

export const LogErrorGroupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id is a unique identifier for a particular error group; it is the last part of the error group resource name: /project/[PROJECT_ID]/errors/[ERROR_GROUP_ID]. Example: COShysOX0r_51QE. The id is derived from key parts of the error-log content and is treated as Service Data. For information about how Service Data is handled, see Google Cloud Privacy Notice (https://cloud.google.com/terms/cloud-privacy-notice).',
    }),
  ),
}).annotate({
  description: 'Contains metadata that associates the LogEntry to Error Reporting error groups.',
})

export type LogErrorGroup = Schema.Schema.Type<typeof LogErrorGroupSchema>

export const MonitoredResourceMetadataSchema = Schema.Struct({
  systemLabels: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Output only. Values for predefined system metadata labels. System labels are a kind of metadata extracted by Google, including "machine_image", "vpc", "subnet_id", "security_group", "name", etc. System label values can be only strings, Boolean values, or a list of strings. For example: { "name": "my-test-instance", "security_group": ["a", "b", "c"], "spot_instance": false } ',
    }),
  ),
  userLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Output only. A map of user-defined metadata labels.',
    }),
  ),
}).annotate({
  description:
    'Auxiliary metadata for a MonitoredResource object. MonitoredResource objects contain the minimum set of information to uniquely identify a monitored resource instance. There is some other useful auxiliary metadata. Monitoring and Logging use an ingestion pipeline to extract metadata for cloud resources of all types, and store the metadata in this message.',
})

export type MonitoredResourceMetadata = Schema.Schema.Type<typeof MonitoredResourceMetadataSchema>

export const LogEntryOperationSchema = Schema.Struct({
  first: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Set this to True if this is the first log entry in the operation.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An arbitrary operation identifier. Log entries with the same identifier are assumed to be part of the same operation.',
    }),
  ),
  last: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Set this to True if this is the last log entry in the operation.',
    }),
  ),
  producer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An arbitrary producer identifier. The combination of id and producer must be globally unique. Examples for producer: "MyDivision.MyBigCompany.com", "github.com/MyProject/MyApplication".',
    }),
  ),
}).annotate({
  description:
    'Additional information about a potentially long-running operation with which a log entry is associated.',
})

export type LogEntryOperation = Schema.Schema.Type<typeof LogEntryOperationSchema>

export const MonitoredResourceSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Required. Values for all of the labels listed in the associated monitored resource descriptor. For example, Compute Engine VM instances use the labels "project_id", "instance_id", and "zone".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The monitored resource type. This field must match the type field of a MonitoredResourceDescriptor object. For example, the type of a Compute Engine VM instance is gce_instance. Some descriptors include the service name in the type; for example, the type of a Datastream stream is datastream.googleapis.com/Stream.',
    }),
  ),
}).annotate({
  description:
    'An object representing a resource that can be used for monitoring, logging, billing, or other purposes. Examples include virtual machine instances, databases, and storage devices such as disks. The type field identifies a MonitoredResourceDescriptor object that describes the resource\'s schema. Information in the labels field identifies the actual resource and its attributes according to the schema. For example, a particular Compute Engine VM instance could be represented by the following object, because the MonitoredResourceDescriptor for "gce_instance" has labels "project_id", "instance_id" and "zone": { "type": "gce_instance", "labels": { "project_id": "my-project", "instance_id": "12345678901234", "zone": "us-central1-a" }} ',
})

export type MonitoredResource = Schema.Schema.Type<typeof MonitoredResourceSchema>

export const LogEntrySourceLocationSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Source file name. Depending on the runtime environment, this might be a simple name or a fully-qualified name.',
    }),
  ),
  function: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Human-readable name of the function or method being invoked, with optional context such as the class or package name. This information may be used in contexts such as the logs viewer, where a file and line number are less meaningful. The format can vary by language. For example: qual.if.ied.Class.method (Java), dir/package.func (Go), function (Python).',
    }),
  ),
  line: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Line within the source file. 1-based; 0 indicates no line number available.',
    }),
  ),
}).annotate({
  description: 'Additional information about the source code location that produced the log entry.',
})

export type LogEntrySourceLocation = Schema.Schema.Type<typeof LogEntrySourceLocationSchema>

export const LogSplitSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of this LogEntry in the sequence of split log entries. Log entries are given |index| values 0, 1, ..., n-1 for a sequence of n log entries.',
    }),
  ),
  totalSplits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of log entries that the original LogEntry was split into.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A globally unique identifier for all log entries in a sequence of split log entries. All log entries with the same |LogSplit.uid| are assumed to be part of the same sequence of split log entries.',
    }),
  ),
}).annotate({
  description:
    'Additional information used to correlate multiple log entries. Used when a single LogEntry would exceed the Google Cloud Logging size limit and is split across multiple log entries.',
})

export type LogSplit = Schema.Schema.Type<typeof LogSplitSchema>

export const LogEntrySchema = Schema.Struct({
  errorGroups: Schema.optionalKey(
    Schema.Array(LogErrorGroupSchema).annotate({
      description:
        "Output only. The Error Reporting (https://cloud.google.com/error-reporting) error groups associated with this LogEntry. Error Reporting sets the values for this field during error group creation.For more information, see View error details( https://cloud.google.com/error-reporting/docs/viewing-errors#view_error_details)This field isn't available during log routing (https://cloud.google.com/logging/docs/routing/overview)",
      readOnly: true,
    }),
  ),
  httpRequest: Schema.optionalKey(
    HttpRequestSchema.annotate({
      description:
        'Optional. Information about the HTTP request associated with this log entry, if applicable.',
    }),
  ),
  insertId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A unique identifier for the log entry. If you provide a value, then Logging considers other log entries in the same project, with the same timestamp, and with the same insert_id to be duplicates which are removed in a single query result. However, there are no guarantees of de-duplication in the export of logs.If the insert_id is omitted when writing a log entry, the Logging API assigns its own unique identifier in this field.In queries, the insert_id is also used to order log entries that have the same log_name and timestamp values.',
    }),
  ),
  jsonPayload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The log entry payload, represented as a structure that is expressed as a JSON object.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A map of key, value pairs that provides additional information about the log entry. The labels can be user-defined or system-defined.User-defined labels are arbitrary key, value pairs that you can use to classify logs.System-defined labels are defined by GCP services for platform logs. They have two components - a service namespace component and the attribute name. For example: compute.googleapis.com/resource_name.Cloud Logging truncates label keys that exceed 512 B and label values that exceed 64 KB upon their associated log entry being written. The truncation is indicated by an ellipsis at the end of the character string.',
    }),
  ),
  logName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the log to which this log entry belongs: "projects/[PROJECT_ID]/logs/[LOG_ID]" "organizations/[ORGANIZATION_ID]/logs/[LOG_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/logs/[LOG_ID]" "folders/[FOLDER_ID]/logs/[LOG_ID]" A project number may be used in place of PROJECT_ID. The project number is translated to its corresponding PROJECT_ID internally and the log_name field will contain PROJECT_ID in queries and exports.[LOG_ID] must be URL-encoded within log_name. Example: "organizations/1234567890/logs/cloudresourcemanager.googleapis.com%2Factivity".[LOG_ID] must be less than 512 characters long and can only include the following characters: upper and lower case alphanumeric characters, forward-slash, underscore, hyphen, and period.For backward compatibility, if log_name begins with a forward-slash, such as /projects/..., then the log entry is processed as usual, but the forward-slash is removed. Listing the log entry will not show the leading slash and filtering for a log name with a leading slash will never return any results.',
    }),
  ),
  metadata: Schema.optionalKey(
    MonitoredResourceMetadataSchema.annotate({
      description:
        'Output only. Deprecated. This field is not used by Logging. Any value written to it is cleared.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  operation: Schema.optionalKey(
    LogEntryOperationSchema.annotate({
      description:
        'Optional. Information about an operation associated with the log entry, if applicable.',
    }),
  ),
  protoPayload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The log entry payload, represented as a protocol buffer. Some Google Cloud Platform services use this field for their log entry payloads.The following protocol buffer types are supported; user-defined types are not supported:"type.googleapis.com/google.cloud.audit.AuditLog" "type.googleapis.com/google.appengine.logging.v1.RequestLog"',
    }),
  ),
  receiveTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the log entry was received by Logging.',
      readOnly: true,
    }),
  ),
  resource: Schema.optionalKey(
    MonitoredResourceSchema.annotate({
      description:
        'Required. The monitored resource that produced this log entry.Example: a log entry that reports a database error would be associated with the monitored resource designating the particular database that reported the error.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals([
      'DEFAULT',
      'DEBUG',
      'INFO',
      'NOTICE',
      'WARNING',
      'ERROR',
      'CRITICAL',
      'ALERT',
      'EMERGENCY',
    ]).annotate({
      description:
        'Optional. The severity of the log entry. The default value is LogSeverity.DEFAULT.',
    }),
  ),
  sourceLocation: Schema.optionalKey(
    LogEntrySourceLocationSchema.annotate({
      description:
        'Optional. Source code location information associated with the log entry, if any.',
    }),
  ),
  spanId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID of the Cloud Trace (https://cloud.google.com/trace) span associated with the current operation in which the log is being written. For example, if a span has the REST resource name of "projects/some-project/traces/some-trace/spans/some-span-id", then the span_id field is "some-span-id".A Span (https://cloud.google.com/trace/docs/reference/v2/rest/v2/projects.traces/batchWrite#Span) represents a single operation within a trace. Whereas a trace may involve multiple different microservices running on multiple different machines, a span generally corresponds to a single logical operation being performed in a single instance of a microservice on one specific machine. Spans are the nodes within the tree that is a trace.Applications that are instrumented for tracing (https://cloud.google.com/trace/docs/setup) will generally assign a new, unique span ID on each incoming request. It is also common to create and record additional spans corresponding to internal processing elements as well as issuing requests to dependencies.The span ID is expected to be a 16-character, hexadecimal encoding of an 8-byte array and should not be zero. It should be unique within the trace and should, ideally, be generated in a manner that is uniformly random.Example values: 000000000000004a 7a2190356c3fc94b 0000f00300090021 d39223e101960076',
    }),
  ),
  split: Schema.optionalKey(
    LogSplitSchema.annotate({
      description:
        'Optional. Information indicating this LogEntry is part of a sequence of multiple log entries split from a single LogEntry.',
    }),
  ),
  textPayload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The log entry payload, represented as a Unicode string (UTF-8).',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The time the event described by the log entry occurred. This time is used to compute the log entry's age and to enforce the logs retention period. If this field is omitted in a new log entry, then Logging assigns it the current time. Timestamps have nanosecond accuracy, but trailing zeros in the fractional seconds might be omitted when the timestamp is displayed.Incoming log entries must have timestamps that don't exceed the logs retention period (https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, and that don't exceed 24 hours in the future. Log entries outside those time boundaries are rejected by Logging.",
    }),
  ),
  trace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The REST resource name of the trace being written to Cloud Trace (https://cloud.google.com/trace) in association with this log entry. For example, if your trace data is stored in the Cloud project "my-trace-project" and if the service that is creating the log entry receives a trace header that includes the trace ID "12345", then the service should use "projects/my-trace-project/traces/12345".The trace field provides the link between logs and traces. By using this field, you can navigate from a log entry to a trace.',
    }),
  ),
  traceSampled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. The sampling decision of the span associated with the log entry at the time the log entry was created. This field corresponds to the sampled flag in the W3C trace-context specification (https://www.w3.org/TR/trace-context/#sampled-flag). A non-sampled trace value is still useful as a request correlation identifier. The default is False.',
    }),
  ),
}).annotate({ description: 'An individual entry in a log.' })

export type LogEntry = Schema.Schema.Type<typeof LogEntrySchema>

export const ListLogEntriesResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(LogEntrySchema).annotate({
      description:
        'A list of log entries. If entries is empty, nextPageToken may still be returned, indicating that more entries may exist. See nextPageToken for more information.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then nextPageToken is included. To get the next set of results, call this method again using the value of nextPageToken as pageToken.If a value for next_page_token appears and the entries field is empty, it means that the search found no log entries so far but it did not have time to search all the possible log entries. Retry the method with this value for page_token to continue the search. Alternatively, consider speeding up the search by changing your filter to specify a single log name or resource type, or to narrow the time range of the search.',
    }),
  ),
}).annotate({ description: 'Result returned from ListLogEntries.' })

export type ListLogEntriesResponse = Schema.Schema.Type<typeof ListLogEntriesResponseSchema>

export const MetricDescriptorMetadataSchema = Schema.Struct({
  ingestDelay: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The delay of data points caused by ingestion. Data points older than this age are guaranteed to be ingested and available to be read, excluding data loss due to errors.',
    }),
  ),
  launchStage: Schema.optionalKey(
    Schema.Literals([
      'LAUNCH_STAGE_UNSPECIFIED',
      'UNIMPLEMENTED',
      'PRELAUNCH',
      'EARLY_ACCESS',
      'ALPHA',
      'BETA',
      'GA',
      'DEPRECATED',
    ]).annotate({
      description: 'Deprecated. Must use the MetricDescriptor.launch_stage instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  samplePeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sampling period of metric data points. For metrics which are written periodically, consecutive data points are stored at this time interval, excluding data loss due to errors. Metrics with a higher granularity have a smaller sampling period.',
    }),
  ),
}).annotate({
  description: 'Additional annotations that can be used to guide the usage of a metric.',
})

export type MetricDescriptorMetadata = Schema.Schema.Type<typeof MetricDescriptorMetadataSchema>

export const MetricDescriptorSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A detailed description of the metric, which can be used in documentation.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A concise name for the metric, which can be displayed in user interfaces. Use sentence case without an ending period, for example "Request count". This field is optional but it is recommended to be set for any metrics associated with user-visible concepts, such as Quota.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelDescriptorSchema).annotate({
      description:
        'The set of labels that can be used to describe a specific instance of this metric type. For example, the appengine.googleapis.com/http/server/response_latencies metric type has a label for the HTTP response code, response_code, so you can look at latencies for successful responses or just for responses that failed.',
    }),
  ),
  launchStage: Schema.optionalKey(
    Schema.Literals([
      'LAUNCH_STAGE_UNSPECIFIED',
      'UNIMPLEMENTED',
      'PRELAUNCH',
      'EARLY_ACCESS',
      'ALPHA',
      'BETA',
      'GA',
      'DEPRECATED',
    ]).annotate({ description: 'Optional. The launch stage of the metric definition.' }),
  ),
  metadata: Schema.optionalKey(
    MetricDescriptorMetadataSchema.annotate({
      description: 'Optional. Metadata which can be used to guide usage of the metric.',
    }),
  ),
  metricKind: Schema.optionalKey(
    Schema.Literals(['METRIC_KIND_UNSPECIFIED', 'GAUGE', 'DELTA', 'CUMULATIVE']).annotate({
      description:
        'Whether the metric records instantaneous values, changes to a value, etc. Some combinations of metric_kind and value_type might not be supported.',
    }),
  ),
  monitoredResourceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Read-only. If present, then a time series, which is identified partially by a metric type and a MonitoredResourceDescriptor, that is associated with this metric type can only be associated with one of the monitored resource types listed here.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name of the metric descriptor.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The metric type, including its DNS name prefix. The type is not URL-encoded. All user-defined metric types have the DNS name custom.googleapis.com or external.googleapis.com. Metric types should use a natural hierarchical grouping. For example: "custom.googleapis.com/invoice/paid/amount" "external.googleapis.com/prometheus/up" "appengine.googleapis.com/http/server/response_latencies" ',
    }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The units in which the metric value is reported. It is only applicable if the value_type is INT64, DOUBLE, or DISTRIBUTION. The unit defines the representation of the stored metric values.Different systems might scale the values to be more easily displayed (so a value of 0.02kBy might be displayed as 20By, and a value of 3523kBy might be displayed as 3.5MBy). However, if the unit is kBy, then the value of the metric is always in thousands of bytes, no matter how it might be displayed.If you want a custom metric to record the exact number of CPU-seconds used by a job, you can create an INT64 CUMULATIVE metric whose unit is s{CPU} (or equivalently 1s{CPU} or just s). If the job uses 12,005 CPU-seconds, then the value is written as 12005.Alternatively, if you want a custom metric to record data in a more granular way, you can create a DOUBLE CUMULATIVE metric whose unit is ks{CPU}, and then write the value 12.005 (which is 12005/1000), or use Kis{CPU} and write 11.723 (which is 12005/1024).The supported units are a subset of The Unified Code for Units of Measure (https://unitsofmeasure.org/ucum.html) standard:Basic units (UNIT) bit bit By byte s second min minute h hour d day 1 dimensionlessPrefixes (PREFIX) k kilo (10^3) M mega (10^6) G giga (10^9) T tera (10^12) P peta (10^15) E exa (10^18) Z zetta (10^21) Y yotta (10^24) m milli (10^-3) u micro (10^-6) n nano (10^-9) p pico (10^-12) f femto (10^-15) a atto (10^-18) z zepto (10^-21) y yocto (10^-24) Ki kibi (2^10) Mi mebi (2^20) Gi gibi (2^30) Ti tebi (2^40) Pi pebi (2^50)GrammarThe grammar also includes these connectors: / division or ratio (as an infix operator). For examples, kBy/{email} or MiBy/10ms (although you should almost never have /s in a metric unit; rates should always be computed at query time from the underlying cumulative or delta value). . multiplication or composition (as an infix operator). For examples, GBy.d or k{watt}.h.The grammar for a unit is as follows: Expression = Component { "." Component } { "/" Component } ; Component = ( [ PREFIX ] UNIT | "%" ) [ Annotation ] | Annotation | "1" ; Annotation = "{" NAME "}" ; Notes: Annotation is just a comment if it follows a UNIT. If the annotation is used alone, then the unit is equivalent to 1. For examples, {request}/s == 1/s, By{transmitted}/s == By/s. NAME is a sequence of non-blank printable ASCII characters not containing { or }. 1 represents a unitary dimensionless unit (https://en.wikipedia.org/wiki/Dimensionless_quantity) of 1, such as in 1/s. It is typically used when none of the basic units are appropriate. For example, "new users per day" can be represented as 1/d or {new-users}/d (and a metric value 5 would mean "5 new users). Alternatively, "thousands of page views per day" would be represented as 1000/d or k1/d or k{page_views}/d (and a metric value of 5.3 would mean "5300 page views per day"). % represents dimensionless value of 1/100, and annotates values giving a percentage (so the metric values are typically in the range of 0..100, and a metric value 3 means "3 percent"). 10^2.% indicates a metric contains a ratio, typically in the range 0..1, that will be multiplied by 100 and displayed as a percentage (so a metric value 0.03 means "3 percent").',
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals([
      'VALUE_TYPE_UNSPECIFIED',
      'BOOL',
      'INT64',
      'DOUBLE',
      'STRING',
      'DISTRIBUTION',
      'MONEY',
    ]).annotate({
      description:
        'Whether the measurement is an integer, a floating-point number, etc. Some combinations of metric_kind and value_type might not be supported.',
    }),
  ),
}).annotate({
  description:
    "Defines a metric type and its schema. Once a metric descriptor is created, deleting or altering it stops data collection and makes the metric type's existing data unusable.",
})

export type MetricDescriptor = Schema.Schema.Type<typeof MetricDescriptorSchema>

export const LogMetricSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The resource name of the Log Bucket that owns the Log Metric. Only Log Buckets in projects are supported. The bucket has to be in the same project as the metric.For example:projects/my-project/locations/global/buckets/my-bucketIf empty, then the Log Metric is considered a non-Bucket Log Metric.',
    }),
  ),
  bucketOptions: Schema.optionalKey(
    BucketOptionsSchema.annotate({
      description:
        'Optional. The bucket_options are required when the logs-based metric is using a DISTRIBUTION value type and it describes the bucket boundaries used to create a histogram of the extracted values.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The creation timestamp of the metric.This field may not be present for older metrics.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A description of this metric, which is used in documentation. The maximum length of the description is 8000 characters.',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If set to True, then this metric is disabled and it does not generate any points.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. An advanced logs filter (https://cloud.google.com/logging/docs/view/advanced_filters) which is used to match log entries. Example: "resource.type=gae_app AND severity>=ERROR" The maximum length of the filter is 20000 characters.',
    }),
  ),
  labelExtractors: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. A map from a label key string to an extractor expression which is used to extract data from a log entry field and assign as the label value. Each label key specified in the LabelDescriptor must have an associated extractor expression in this map. The syntax of the extractor expression is the same as for the value_extractor field.The extracted value is converted to the type defined in the label descriptor. If either the extraction or the type conversion fails, the label will have a default value. The default value for a string label is an empty string, for an integer label its 0, and for a boolean label its false.Note that there are upper bounds on the maximum number of labels and the number of active time series that are allowed in a project.',
    }),
  ),
  metricDescriptor: Schema.optionalKey(
    MetricDescriptorSchema.annotate({
      description:
        'Optional. The metric descriptor associated with the logs-based metric. If unspecified, it uses a default metric descriptor with a DELTA metric kind, INT64 value type, with no labels and a unit of "1". Such a metric counts the number of log entries matching the filter expression.The name, type, and description fields in the metric_descriptor are output only, and is constructed using the name and description field in the LogMetric.To create a logs-based metric that records a distribution of log values, a DELTA metric kind with a DISTRIBUTION value type must be used along with a value_extractor expression in the LogMetric.Each label in the metric descriptor must have a matching label name as the key and an extractor expression as the value in the label_extractors map.The metric_kind and value_type fields in the metric_descriptor cannot be updated once initially configured. New labels can be added in the metric_descriptor, but existing labels cannot be modified except for their description.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The client-assigned metric identifier. Examples: "error_count", "nginx/requests".Metric identifiers are limited to 100 characters and can include only the following characters: A-Z, a-z, 0-9, and the special characters _-.,+!*\',()%/. The forward-slash character (/) denotes a hierarchy of name pieces, and it cannot be the first character of the name.This field is the [METRIC_ID] part of a metric resource name in the format "projects/PROJECT_ID/metrics/METRIC_ID". Example: If the resource name of a metric is "projects/my-project/metrics/nginx%2Frequests", this field\'s value is "nginx/requests".',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The last update timestamp of the metric.This field may not be present for older metrics.',
      readOnly: true,
    }),
  ),
  valueExtractor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A value_extractor is required when using a distribution logs-based metric to extract the values to record from a log entry. Two functions are supported for value extraction: EXTRACT(field) or REGEXP_EXTRACT(field, regex). The arguments are: field: The name of the log entry field from which the value is to be extracted. regex: A regular expression using the Google RE2 syntax (https://github.com/google/re2/wiki/Syntax) with a single capture group to extract data from the specified log entry field. The value of the field is converted to a string before applying the regex. It is an error to specify a regex that does not include exactly one capture group.The result of the extraction must be convertible to a double type, as the distribution always records double values. If either the extraction or the conversion to double fails, then those values are not recorded in the distribution.Example: REGEXP_EXTRACT(jsonPayload.request, ".*quantity=(\\d+).*")',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Literals(['V2', 'V1']).annotate({
      description:
        'Deprecated. The API version that created or updated this metric. The v2 format is used by default and cannot be changed.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'Describes a logs-based metric. The value of the metric is the number of log entries that match a logs filter in a given time interval.Logs-based metrics can also be used to extract values from logs and create a distribution of the values. The distribution records the statistics of the extracted values along with an optional histogram of the values as specified by the bucket options.',
})

export type LogMetric = Schema.Schema.Type<typeof LogMetricSchema>

export const ListLogMetricsResponseSchema = Schema.Struct({
  metrics: Schema.optionalKey(
    Schema.Array(LogMetricSchema).annotate({ description: 'A list of logs-based metrics.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than appear in this response, then nextPageToken is included. To get the next set of results, call this method again using the value of nextPageToken as pageToken.',
    }),
  ),
}).annotate({ description: 'Result returned from ListLogMetrics.' })

export type ListLogMetricsResponse = Schema.Schema.Type<typeof ListLogMetricsResponseSchema>

export const ListLogsResponseSchema = Schema.Struct({
  logNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of log names. For example, "projects/my-project/logs/syslog" or "organizations/123/logs/cloudresourcemanager.googleapis.com%2Factivity".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then nextPageToken is included. To get the next set of results, call this method again using the value of nextPageToken as pageToken.',
    }),
  ),
}).annotate({ description: 'Result returned from ListLogs.' })

export type ListLogsResponse = Schema.Schema.Type<typeof ListLogsResponseSchema>

export const MonitoredResourceDescriptorSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A detailed description of the monitored resource type that might be used in documentation.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A concise name for the monitored resource type that might be displayed in user interfaces. It should be a Title Cased Noun Phrase, without any article or other determiners. For example, "Google Cloud SQL Database".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelDescriptorSchema).annotate({
      description:
        'Required. A set of labels used to describe instances of this monitored resource type. For example, an individual Google Cloud SQL database is identified by values for the labels "database_id" and "zone".',
    }),
  ),
  launchStage: Schema.optionalKey(
    Schema.Literals([
      'LAUNCH_STAGE_UNSPECIFIED',
      'UNIMPLEMENTED',
      'PRELAUNCH',
      'EARLY_ACCESS',
      'ALPHA',
      'BETA',
      'GA',
      'DEPRECATED',
    ]).annotate({
      description: 'Optional. The launch stage of the monitored resource definition.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The resource name of the monitored resource descriptor: "projects/{project_id}/monitoredResourceDescriptors/{type}" where {type} is the value of the type field in this object and {project_id} is a project ID that provides API-specific context for accessing the type. APIs that do not use project information can use the resource name format "monitoredResourceDescriptors/{type}".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The monitored resource type. For example, the type "cloudsql_database" represents databases in Google Cloud SQL. For a list of types, see Monitored resource types (https://cloud.google.com/monitoring/api/resources) and Logging resource types (https://cloud.google.com/logging/docs/api/v2/resource-list).',
    }),
  ),
}).annotate({
  description:
    'An object that describes the schema of a MonitoredResource object using a type name and a set of labels. For example, the monitored resource descriptor for Google Compute Engine VM instances has a type of "gce_instance" and specifies the use of the labels "instance_id" and "zone" to identify particular VM instances.Different APIs can support different monitored resource types. APIs generally provide a list method that returns the monitored resource descriptors used by the API.',
})

export type MonitoredResourceDescriptor = Schema.Schema.Type<
  typeof MonitoredResourceDescriptorSchema
>

export const ListMonitoredResourceDescriptorsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then nextPageToken is included. To get the next set of results, call this method again using the value of nextPageToken as pageToken.',
    }),
  ),
  resourceDescriptors: Schema.optionalKey(
    Schema.Array(MonitoredResourceDescriptorSchema).annotate({
      description: 'A list of resource descriptors.',
    }),
  ),
}).annotate({ description: 'Result returned from ListMonitoredResourceDescriptors.' })

export type ListMonitoredResourceDescriptorsResponse = Schema.Schema.Type<
  typeof ListMonitoredResourceDescriptorsResponseSchema
>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal, successful response of the operation. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const SummaryFieldSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The field from the LogEntry to include in the summary line, for example resource.type or jsonPayload.name.',
    }),
  ),
}).annotate({
  description:
    'A field from the LogEntry that is added to the summary line (https://cloud.google.com/logging/docs/view/logs-explorer-interface#add-summary-fields) for a query in the Logs Explorer.',
})

export type SummaryField = Schema.Schema.Type<typeof SummaryFieldSchema>

export const LoggingQuerySchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. An advanced query using the Logging Query Language (https://cloud.google.com/logging/docs/view/logging-query-language). The maximum length of the filter is 20000 characters.',
    }),
  ),
  summaryFieldEnd: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Characters will be counted from the end of the string.',
    }),
  ),
  summaryFieldStart: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Characters will be counted from the start of the string.',
    }),
  ),
  summaryFields: Schema.optionalKey(
    Schema.Array(SummaryFieldSchema).annotate({
      description: 'Optional. The set of summary fields to display for this saved query.',
    }),
  ),
}).annotate({
  description:
    'Describes a Cloud Logging query that can be run in Logs Explorer UI or via the logging API.In addition to the query itself, additional information may be stored to capture the display configuration and other UI state used in association with analysis of query results.',
})

export type LoggingQuery = Schema.Schema.Type<typeof LoggingQuerySchema>

export const OpsAnalyticsQuerySchema = Schema.Struct({
  sqlQueryText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. A logs analytics SQL query, which generally follows BigQuery format.This is the SQL query that appears in the Log Analytics UI's query editor.",
    }),
  ),
}).annotate({
  description:
    'Describes an analytics query that can be run in the Log Analytics page of Google Cloud console.Preview: This is a preview feature and may be subject to change before final release.',
})

export type OpsAnalyticsQuery = Schema.Schema.Type<typeof OpsAnalyticsQuerySchema>

export const RecentQuerySchema = Schema.Struct({
  lastRunTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when this query was last run.',
      readOnly: true,
    }),
  ),
  loggingQuery: Schema.optionalKey(
    LoggingQuerySchema.annotate({
      description: 'Logging query that can be executed in Logs Explorer or via Logging API.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the recent query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/recentQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://cloud.google.com/logging/docs/region-support)The QUERY_ID is a system generated alphanumeric ID.',
      readOnly: true,
    }),
  ),
  opsAnalyticsQuery: Schema.optionalKey(
    OpsAnalyticsQuerySchema.annotate({
      description: 'Analytics query that can be executed in Log Analytics.',
    }),
  ),
}).annotate({
  description:
    'Describes a recent query executed on the Logs Explorer or Log Analytics page within the last ~ 30 days.',
})

export type RecentQuery = Schema.Schema.Type<typeof RecentQuerySchema>

export const ListRecentQueriesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than appear in this response, then nextPageToken is included. To get the next set of results, call the same method again using the value of nextPageToken as pageToken.',
    }),
  ),
  recentQueries: Schema.optionalKey(
    Schema.Array(RecentQuerySchema).annotate({ description: 'A list of recent queries.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The unreachable resources. Each resource can be either 1) a saved query if a specific query is unreachable or 2) a location if a specific location is unreachable. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/recentQueries/[QUERY_ID]" "projects/[PROJECT_ID]/locations/[LOCATION_ID]" For example:"projects/my-project/locations/global/recentQueries/12345678" "projects/my-project/locations/global"If there are unreachable resources, the response will first return pages that contain recent queries, and then return pages that contain the unreachable resources.',
    }),
  ),
}).annotate({ description: 'The response from ListRecentQueries.' })

export type ListRecentQueriesResponse = Schema.Schema.Type<typeof ListRecentQueriesResponseSchema>

export const SavedQuerySchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the saved query was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A human readable description of the saved query.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The user specified title for the SavedQuery.',
    }),
  ),
  loggingQuery: Schema.optionalKey(
    LoggingQuerySchema.annotate({
      description: 'Logging query that can be executed in Logs Explorer or via Logging API.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the saved query.In the format: "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" For a list of supported locations, see Supported Regions (https://cloud.google.com/logging/docs/region-support#bucket-regions)After the saved query is created, the location cannot be changed.If the user doesn\'t provide a QUERY_ID, the system will generate an alphanumeric ID.',
      readOnly: true,
    }),
  ),
  opsAnalyticsQuery: Schema.optionalKey(
    OpsAnalyticsQuerySchema.annotate({
      description: 'Analytics query that can be executed in Log Analytics.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the saved query was last updated.',
      readOnly: true,
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'SHARED']).annotate({
      description: 'Required. The visibility status of this query, which determines its ownership.',
    }),
  ),
}).annotate({ description: 'Describes a query that has been saved by a user.' })

export type SavedQuery = Schema.Schema.Type<typeof SavedQuerySchema>

export const ListSavedQueriesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than appear in this response, then nextPageToken is included. To get the next set of results, call the same method again using the value of nextPageToken as pageToken.',
    }),
  ),
  savedQueries: Schema.optionalKey(
    Schema.Array(SavedQuerySchema).annotate({ description: 'A list of saved queries.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The unreachable resources. It can be either 1) a saved query if a specific query is unreachable or 2) a location if a specific location is unreachabe. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/savedQueries/[QUERY_ID]" "projects/[PROJECT_ID]/locations/[LOCATION_ID]" For example: "projects/my-project/locations/global/savedQueries/12345678" "projects/my-project/locations/global" If there are unreachable resources, the response will first return pages that contain saved queries, and then return pages that contain the unreachable resources.',
    }),
  ),
}).annotate({ description: 'The response from ListSavedQueries.' })

export type ListSavedQueriesResponse = Schema.Schema.Type<typeof ListSavedQueriesResponseSchema>

export const LogSinkSchema = Schema.Struct({
  bigqueryOptions: Schema.optionalKey(
    BigQueryOptionsSchema.annotate({
      description: 'Optional. Options that affect sinks exporting data to BigQuery.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The creation timestamp of the sink.This field may not be present for older sinks.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A description of this sink.The maximum length of the description is 8000 characters.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink\'s writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Exporting Logs with Sinks (https://cloud.google.com/logging/docs/api/tasks/exporting-logs).',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If set to true, then this sink is disabled and it does not export any log entries.',
    }),
  ),
  exclusions: Schema.optionalKey(
    Schema.Array(LogExclusionSchema).annotate({
      description:
        'Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusion_filters it will not be exported.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An advanced logs filter (https://cloud.google.com/logging/docs/view/advanced-queries). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity>=ERROR',
    }),
  ),
  includeChildren: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink\'s parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink\'s parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink\'s filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink\'s parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.',
      readOnly: true,
    }),
  ),
  outputVersionFormat: Schema.optionalKey(
    Schema.Literals(['VERSION_FORMAT_UNSPECIFIED', 'V2', 'V1']).annotate({
      description: 'Deprecated. This field is unused.',
      jsonSchemaDeprecated: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The last update timestamp of the sink.This field may not be present for older sinks.',
      readOnly: true,
    }),
  ),
  writerIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Granting Access for a Resource (https://cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Describes a sink used to export log entries to one of the following destinations: a Cloud Logging log bucket, a Cloud Storage bucket, a BigQuery dataset, a Pub/Sub topic, a Cloud project.A logs filter controls which log entries are exported. The sink must be created within a project, organization, billing account, or folder.',
})

export type LogSink = Schema.Schema.Type<typeof LogSinkSchema>

export const ListSinksResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than appear in this response, then nextPageToken is included. To get the next set of results, call the same method again using the value of nextPageToken as pageToken.',
    }),
  ),
  sinks: Schema.optionalKey(
    Schema.Array(LogSinkSchema).annotate({ description: 'A list of sinks.' }),
  ),
}).annotate({ description: 'Result returned from ListSinks.' })

export type ListSinksResponse = Schema.Schema.Type<typeof ListSinksResponseSchema>

export const LogViewSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of the view.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Describes this view.' }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of the view.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a view over log entries in a bucket.' })

export type LogView = Schema.Schema.Type<typeof LogViewSchema>

export const ListViewsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than appear in this response, then nextPageToken is included. To get the next set of results, call the same method again using the value of nextPageToken as pageToken.',
    }),
  ),
  views: Schema.optionalKey(
    Schema.Array(LogViewSchema).annotate({ description: 'A list of views.' }),
  ),
}).annotate({ description: 'The response from ListViews.' })

export type ListViewsResponse = Schema.Schema.Type<typeof ListViewsResponseSchema>

export const LocationMetadataSchema = Schema.Struct({
  logAnalyticsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether or not Log Analytics features are supported in the given location.',
    }),
  ),
}).annotate({ description: 'Cloud Logging specific location metadata.' })

export type LocationMetadata = Schema.Schema.Type<typeof LocationMetadataSchema>

export const SourceLocationSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source file name. Depending on the runtime environment, this might be a simple name or a fully-qualified name.',
    }),
  ),
  functionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable name of the function or method being invoked, with optional context such as the class or package name. This information is used in contexts such as the logs viewer, where a file and line number are less meaningful. The format can vary by language. For example: qual.if.ied.Class.method (Java), dir/package.func (Go), function (Python).',
    }),
  ),
  line: Schema.optionalKey(Schema.String.annotate({ description: 'Line within the source file.' })),
}).annotate({ description: 'Specifies a location in a source code file.' })

export type SourceLocation = Schema.Schema.Type<typeof SourceLocationSchema>

export const LogLineSchema = Schema.Struct({
  logMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'App-provided log message.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals([
      'DEFAULT',
      'DEBUG',
      'INFO',
      'NOTICE',
      'WARNING',
      'ERROR',
      'CRITICAL',
      'ALERT',
      'EMERGENCY',
    ]).annotate({ description: 'Severity of this log entry.' }),
  ),
  sourceLocation: Schema.optionalKey(
    SourceLocationSchema.annotate({
      description: 'Where in the source code this log message was written.',
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({ description: 'Approximate time when this log entry was made.' }),
  ),
}).annotate({ description: 'Application log line emitted while processing a request.' })

export type LogLine = Schema.Schema.Type<typeof LogLineSchema>

export const SourceReferenceSchema = Schema.Struct({
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A URI string identifying the repository. Example: "https://github.com/GoogleCloudPlatform/kubernetes.git"',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The canonical and persistent identifier of the deployed revision. Example (git): "0035781c50ec7aa23385dc841529ce8a4b70db1b"',
    }),
  ),
}).annotate({
  description:
    'A reference to a particular snapshot of the source tree used to build and deploy an application.',
})

export type SourceReference = Schema.Schema.Type<typeof SourceReferenceSchema>

export const RequestLogSchema = Schema.Struct({
  appEngineRelease: Schema.optionalKey(
    Schema.String.annotate({ description: 'App Engine release version.' }),
  ),
  appId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Application that handled this request.' }),
  ),
  cost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An indication of the relative cost of serving this request.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request finished.' }),
  ),
  finished: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this request is finished or active.' }),
  ),
  first: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this is the first RequestLog entry for this request. If an active request has several RequestLog entries written to Stackdriver Logging, then this field will be set for one of them.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internet host and port number of the resource being requested.',
    }),
  ),
  httpVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP version of request. Example: "HTTP/1.1".' }),
  ),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the instance that handled the request.',
    }),
  ),
  instanceIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the instance processing this request belongs to a manually scaled module, then this is the 0-based index of the instance. Otherwise, this value is -1.',
    }),
  ),
  ip: Schema.optionalKey(Schema.String.annotate({ description: 'Origin IP address.' })),
  latency: Schema.optionalKey(Schema.String.annotate({ description: 'Latency of the request.' })),
  line: Schema.optionalKey(
    Schema.Array(LogLineSchema).annotate({
      description: 'A list of log lines emitted by the application while serving this request.',
    }),
  ),
  megaCycles: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of CPU megacycles used to process request.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Request method. Example: "GET", "HEAD", "PUT", "POST", "DELETE".',
    }),
  ),
  moduleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Module of the application that handled this request.' }),
  ),
  nickname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The logged-in user who made the request.Most likely, this is the part of the user's email before the @ sign. The field value is the same for different requests from the same user, but different users can have similar names. This information is also available to the application via the App Engine Users API.This field will be populated starting with App Engine 1.9.21.",
    }),
  ),
  pendingTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time this request spent in the pending request queue.',
    }),
  ),
  referrer: Schema.optionalKey(Schema.String.annotate({ description: 'Referrer URL of request.' })),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Globally unique identifier for a request, which is based on the request start time. Request IDs for requests which started later will compare greater as strings than those for requests which started earlier.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains the path and query portion of the URL that was requested. For example, if the URL was "http://example.com/app?name=val", the resource would be "/app?name=val". The fragment identifier, which is identified by the # character, is not included.',
    }),
  ),
  responseSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Size in bytes sent back to client by request.' }),
  ),
  sourceReference: Schema.optionalKey(
    Schema.Array(SourceReferenceSchema).annotate({
      description:
        'Source code for the application that handled this request. There can be more than one source reference per deployed application if source code is distributed among multiple repositories.',
    }),
  ),
  spanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stackdriver Trace span identifier for this request.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request started.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'HTTP response status code. Example: 200, 404.',
    }),
  ),
  taskName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Task name of the request, in the case of an offline request.',
    }),
  ),
  taskQueueName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Queue name of the request, in the case of an offline request.',
    }),
  ),
  traceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stackdriver Trace identifier for this request.' }),
  ),
  traceSampled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the value in the 'trace_id' field was sampled for storage in a trace backend.",
    }),
  ),
  urlMapEntry: Schema.optionalKey(
    Schema.String.annotate({ description: 'File or class that handled the request.' }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({ description: 'User agent that made the request.' }),
  ),
  versionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version of the application that handled this request.',
    }),
  ),
  wasLoadingRequest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this was a loading request for the instance.',
    }),
  ),
}).annotate({
  description: 'Complete log information about a single HTTP request to an App Engine application.',
})

export type RequestLog = Schema.Schema.Type<typeof RequestLogSchema>

export const SettingsSchema = Schema.Struct({
  defaultSinkConfig: Schema.optionalKey(
    DefaultSinkConfigSchema.annotate({
      description: 'Optional. Overrides the built-in configuration for _Default sink.',
    }),
  ),
  disableDefaultSink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If set to true, the _Default sink in newly created projects and folders will created in a disabled state. This can be used to automatically disable log storage if there is already an aggregated sink configured in the hierarchy. The _Default sink can be re-enabled manually if needed.',
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The resource name for the configured Cloud KMS key.KMS key name format: "projects/[PROJECT_ID]/locations/[LOCATION]/keyRings/[KEYRING]/cryptoKeys/[KEY]" For example:"projects/my-project/locations/us-central1/keyRings/my-ring/cryptoKeys/my-key"To enable CMEK, set this field to a valid kms_key_name for which the associated service account has the required roles/cloudkms.cryptoKeyEncrypterDecrypter role assigned for the key.The Cloud KMS key used by the Log Router can be updated by changing the kms_key_name to a new valid key name.To disable CMEK for the Log Router, set this field to an empty string.See Enabling CMEK for Log Router (https://cloud.google.com/logging/docs/routing/managed-encryption) for more information.',
    }),
  ),
  kmsServiceAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The service account that will be used by the Log Router to access your Cloud KMS key.Before enabling CMEK, you must first assign the role roles/cloudkms.cryptoKeyEncrypterDecrypter to the service account that will be used to access your Cloud KMS key. Use GetSettings to obtain the service account ID.See Enabling CMEK for Log Router (https://cloud.google.com/logging/docs/routing/managed-encryption) for more information.',
      readOnly: true,
    }),
  ),
  loggingServiceAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The service account for the given resource container, such as project or folder. Log sinks use this service account as their writer_identity if no custom service account is provided in the request when calling the create sink method.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the settings.',
      readOnly: true,
    }),
  ),
  storageLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The storage location for the _Default and _Required log buckets of newly created projects and folders, unless the storage location is explicitly provided.Example value: europe-west1.Note: this setting does not affect the location of resources where a location is explicitly provided when created, such as custom log buckets.',
    }),
  ),
}).annotate({
  description:
    'Describes the settings associated with a project, folder, organization, or billing account.',
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const SuppressionInfoSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals(['REASON_UNSPECIFIED', 'RATE_LIMIT', 'NOT_CONSUMED']).annotate({
      description: 'The reason that entries were omitted from the session.',
    }),
  ),
  suppressedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'A lower bound on the count of entries omitted due to reason.',
    }),
  ),
}).annotate({ description: 'Information about entries that were omitted from the session.' })

export type SuppressionInfo = Schema.Schema.Type<typeof SuppressionInfoSchema>

export const TailLogEntriesRequestSchema = Schema.Struct({
  bufferWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The amount of time to buffer log entries at the server before being returned to prevent out of order results due to late arriving log entries. Valid values are between 0-60000 milliseconds. Defaults to 2000 milliseconds.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Only log entries that match the filter are returned. An empty filter matches all log entries in the resources listed in resource_names. Referencing a parent resource that is not listed in resource_names will cause the filter to return no results. The maximum length of a filter is 20,000 characters.',
    }),
  ),
  resourceNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Name of a parent resource from which to retrieve log entries: projects/[PROJECT_ID] organizations/[ORGANIZATION_ID] billingAccounts/[BILLING_ACCOUNT_ID] folders/[FOLDER_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID] organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID] billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID] folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]',
    }),
  ),
}).annotate({ description: 'The parameters to TailLogEntries.' })

export type TailLogEntriesRequest = Schema.Schema.Type<typeof TailLogEntriesRequestSchema>

export const TailLogEntriesResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(LogEntrySchema).annotate({
      description:
        'A list of log entries. Each response in the stream will order entries with increasing values of LogEntry.timestamp. Ordering is not guaranteed between separate responses.',
    }),
  ),
  suppressionInfo: Schema.optionalKey(
    Schema.Array(SuppressionInfoSchema).annotate({
      description:
        'If entries that otherwise would have been included in the session were not sent back to the client, counts of relevant entries omitted from the session with the reason that they were not included. There will be at most one of each reason per response. The counts represent the number of suppressed entries since the last streamed response.',
    }),
  ),
}).annotate({ description: 'Result returned from TailLogEntries.' })

export type TailLogEntriesResponse = Schema.Schema.Type<typeof TailLogEntriesResponseSchema>

export const UndeleteBucketRequestSchema = Schema.Struct({}).annotate({
  description: 'The parameters to UndeleteBucket.',
})

export type UndeleteBucketRequest = Schema.Schema.Type<typeof UndeleteBucketRequestSchema>

export const WriteLogEntriesRequestSchema = Schema.Struct({
  dryRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If true, the request should expect normal response, but the entries won't be persisted nor exported. Useful for checking whether the logging API endpoints are working properly before sending valuable data.",
    }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(LogEntrySchema).annotate({
      description:
        "Required. The log entries to send to Logging. The order of log entries in this list does not matter. Values supplied in this method's log_name, resource, and labels fields are copied into those log entries in this list that do not include values for their corresponding fields. For more information, see the LogEntry type.If the timestamp or insert_id fields are missing in log entries, then this method supplies the current time or a unique identifier, respectively. The supplied values are chosen so that, among the log entries that did not supply their own values, the entries earlier in the list will sort before the entries later in the list. See the entries.list method.Log entries with timestamps that are more than the logs retention period (https://cloud.google.com/logging/quotas) in the past or more than 24 hours in the future will not be available when calling entries.list. However, those log entries can still be exported with LogSinks (https://cloud.google.com/logging/docs/api/tasks/exporting-logs).To improve throughput and to avoid exceeding the quota limit (https://cloud.google.com/logging/quotas) for calls to entries.write, you should try to include several log entries in this list, rather than calling this method for each individual log entry.",
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Optional. Default labels that are added to the labels field of all log entries in entries. If a log entry already has a label with the same key as a label in this parameter, then the log entry's label is not changed. See LogEntry.",
    }),
  ),
  logName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A default log resource name that is assigned to all log entries in entries that do not specify a value for log_name: projects/[PROJECT_ID]/logs/[LOG_ID] organizations/[ORGANIZATION_ID]/logs/[LOG_ID] billingAccounts/[BILLING_ACCOUNT_ID]/logs/[LOG_ID] folders/[FOLDER_ID]/logs/[LOG_ID][LOG_ID] must be URL-encoded. For example: "projects/my-project-id/logs/syslog" "organizations/123/logs/cloudaudit.googleapis.com%2Factivity" The permission logging.logEntries.create is needed on each project, organization, billing account, or folder that is receiving new log entries, whether the resource is specified in logName or in an individual log entry.',
    }),
  ),
  partialSuccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Whether a batch's valid entries should be written even if some other entry failed due to a permanent error such as INVALID_ARGUMENT or PERMISSION_DENIED. If any entry failed, then the response status is the response status of one of the failed entries. The response will include error details in WriteLogEntriesPartialErrors.log_entry_errors keyed by the entries' zero-based index in the entries. Failed requests for which no entries are written will not include per-entry errors.",
    }),
  ),
  resource: Schema.optionalKey(
    MonitoredResourceSchema.annotate({
      description:
        'Optional. A default monitored resource object that is assigned to all log entries in entries that do not specify a value for resource. Example: { "type": "gce_instance", "labels": { "zone": "us-central1-a", "instance_id": "00000000000000000000" }} See LogEntry.',
    }),
  ),
}).annotate({ description: 'The parameters to WriteLogEntries.' })

export type WriteLogEntriesRequest = Schema.Schema.Type<typeof WriteLogEntriesRequestSchema>

export const WriteLogEntriesResponseSchema = Schema.Struct({}).annotate({
  description: 'Result returned from WriteLogEntries.',
})

export type WriteLogEntriesResponse = Schema.Schema.Type<typeof WriteLogEntriesResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/logging.admin': 'Administrate log data for your projects',
        'https://www.googleapis.com/auth/logging.read': 'View log data for your projects',
        'https://www.googleapis.com/auth/logging.write': 'Submit log data for your projects',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/logging.admin': 'Administrate log data for your projects',
        'https://www.googleapis.com/auth/logging.read': 'View log data for your projects',
        'https://www.googleapis.com/auth/logging.write': 'Submit log data for your projects',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV2EntriesCopyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CopyLogEntriesRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2EntriesListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ListLogEntriesRequestSchema),
  response: Schema.toStandardSchemaV1(ListLogEntriesResponseSchema),
})

export const postV2EntriesTailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TailLogEntriesRequestSchema),
  response: Schema.toStandardSchemaV1(TailLogEntriesResponseSchema),
})

export const postV2EntriesWriteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WriteLogEntriesRequestSchema),
  response: Schema.toStandardSchemaV1(WriteLogEntriesResponseSchema),
})

export const getV2MonitoredResourceDescriptorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMonitoredResourceDescriptorsResponseSchema),
})

export const deleteV2LogNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ logName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV2MetricNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ metricName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogMetricSchema),
})

export const putV2MetricNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ metricName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogMetricSchema),
  response: Schema.toStandardSchemaV1(LogMetricSchema),
})

export const deleteV2MetricNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ metricName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogViewSchema),
  response: Schema.toStandardSchemaV1(LogViewSchema),
})

export const getV2NameCmekSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CmekSettingsSchema),
})

export const patchV2NameCmekSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CmekSettingsSchema),
  response: Schema.toStandardSchemaV1(CmekSettingsSchema),
})

export const getV2NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV2NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const getV2NameSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})

export const patchV2NameSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettingsSchema),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})

export const postV2NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2NameUndeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UndeleteBucketRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2NameUpdateAsyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogBucketSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentBucketsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBucketsResponseSchema),
})

export const postV2ParentBucketsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      bucketId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogBucketSchema),
  response: Schema.toStandardSchemaV1(LogBucketSchema),
})

export const postV2ParentBucketsCreateAsyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      bucketId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogBucketSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentExclusionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExclusionsResponseSchema),
})

export const postV2ParentExclusionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogExclusionSchema),
  response: Schema.toStandardSchemaV1(LogExclusionSchema),
})

export const getV2ParentLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLinksResponseSchema),
})

export const postV2ParentLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      linkId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LinkSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      resourceNames: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLogsResponseSchema),
})

export const getV2ParentMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLogMetricsResponseSchema),
})

export const postV2ParentMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogMetricSchema),
  response: Schema.toStandardSchemaV1(LogMetricSchema),
})

export const getV2ParentRecentQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRecentQueriesResponseSchema),
})

export const getV2ParentSavedQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSavedQueriesResponseSchema),
})

export const postV2ParentSavedQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      savedQueryId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SavedQuerySchema),
  response: Schema.toStandardSchemaV1(SavedQuerySchema),
})

export const getV2ParentSinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSinksResponseSchema),
})

export const postV2ParentSinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      customWriterIdentity: Schema.optionalKey(Schema.String),
      uniqueWriterIdentity: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogSinkSchema),
  response: Schema.toStandardSchemaV1(LogSinkSchema),
})

export const getV2ParentViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListViewsResponseSchema),
})

export const postV2ParentViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      viewId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogViewSchema),
  response: Schema.toStandardSchemaV1(LogViewSchema),
})

export const getV2SinkNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sinkName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogSinkSchema),
})

export const putV2SinkNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sinkName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      customWriterIdentity: Schema.optionalKey(Schema.String),
      uniqueWriterIdentity: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogSinkSchema),
  response: Schema.toStandardSchemaV1(LogSinkSchema),
})

export const deleteV2SinkNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sinkName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2SinkNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sinkName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      customWriterIdentity: Schema.optionalKey(Schema.String),
      uniqueWriterIdentity: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LogSinkSchema),
  response: Schema.toStandardSchemaV1(LogSinkSchema),
})
