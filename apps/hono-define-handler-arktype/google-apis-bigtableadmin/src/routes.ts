import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const MultiClusterRoutingUseAnySchema = type({
  'clusterIds?': type('string[]').describe(
    'The set of clusters to route to. The order is ignored; clusters will be tried in order of distance. If left empty, all clusters are eligible.',
  ),
}).describe(
  'Read/write requests are routed to the nearest cluster in the instance, and will fail over to the nearest cluster that is available in the event of transient errors or delays. Clusters in a region are considered equidistant. Choosing this option sacrifices read-your-writes consistency to improve availability.',
)

export type MultiClusterRoutingUseAny = typeof MultiClusterRoutingUseAnySchema.infer

export const SingleClusterRoutingSchema = type({
  'allowTransactionalWrites?': type('boolean').describe(
    'Whether or not `CheckAndMutateRow` and `ReadModifyWriteRow` requests are allowed by this app profile. It is unsafe to send these requests to the same table/row/column in multiple clusters.',
  ),
  'clusterId?': type('string').describe(
    'The cluster to which read/write requests should be routed.',
  ),
}).describe(
  'Unconditionally routes all read/write requests to a specific cluster. This option preserves read-your-writes consistency but does not improve availability.',
)

export type SingleClusterRouting = typeof SingleClusterRoutingSchema.infer

export const AppProfileSchema = type({
  'description?': type('string').describe(
    'Long form description of the use case for this AppProfile.',
  ),
  'etag?': type('string').describe(
    'Strongly validated etag for optimistic concurrency control. Preserve the value returned from `GetAppProfile` when calling `UpdateAppProfile` to fail the request if there has been a modification in the mean time. The `update_mask` of the request need not include `etag` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.',
  ),
  'multiClusterRoutingUseAny?': MultiClusterRoutingUseAnySchema.describe(
    'Use a multi-cluster routing policy.',
  ),
  'name?': type('string').describe(
    'The unique name of the app profile. Values are of the form `projects/{project}/instances/{instance}/appProfiles/_a-zA-Z0-9*`.',
  ),
  'singleClusterRouting?': SingleClusterRoutingSchema.describe(
    'Use a single-cluster routing policy.',
  ),
}).describe(
  'A configuration object describing how Cloud Bigtable should treat traffic from a particular end user application.',
)

export type AppProfile = typeof AppProfileSchema.infer

export const AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type AuditLogConfig = typeof AuditLogConfigSchema.infer

export const AuditConfigSchema = type({
  'auditLogConfigs?': type(AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

export const AutoscalingLimitsSchema = type({
  'maxServeNodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Maximum number of nodes to scale up to.',
  ),
  'minServeNodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Minimum number of nodes to scale down to.',
  ),
}).describe('Limits for the number of nodes a Cluster can autoscale up/down to.')

export type AutoscalingLimits = typeof AutoscalingLimitsSchema.infer

export const AutoscalingTargetsSchema = type({
  'cpuUtilizationPercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The cpu utilization that the Autoscaler should be trying to achieve. This number is on a scale from 0 (no utilization) to 100 (total utilization), and is limited between 10 and 80, otherwise it will return INVALID_ARGUMENT error.',
  ),
  'storageUtilizationGibPerNode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The storage utilization that the Autoscaler should be trying to achieve. This number is limited between 2560 (2.5TiB) and 5120 (5TiB) for a SSD cluster and between 8192 (8TiB) and 16384 (16TiB) for an HDD cluster, otherwise it will return INVALID_ARGUMENT error. If this value is set to 0, it will be treated as if it were set to the default value: 2560 for SSD, 8192 for HDD.',
  ),
}).describe('The Autoscaling targets for a Cluster. These determine the recommended nodes.')

export type AutoscalingTargets = typeof AutoscalingTargetsSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const EncryptionInfoSchema = type({
  'encryptionStatus?': StatusSchema.describe(
    'Output only. The status of encrypt/decrypt calls on underlying data for this resource. Regardless of status, the existing data is always encrypted at rest.',
  ),
  'encryptionType?': type(
    "'ENCRYPTION_TYPE_UNSPECIFIED' | 'GOOGLE_DEFAULT_ENCRYPTION' | 'CUSTOMER_MANAGED_ENCRYPTION'",
  ).describe('Output only. The type of encryption used to protect this resource.'),
  'kmsKeyVersion?': type('string').describe(
    'Output only. The version of the Cloud KMS key specified in the parent cluster that is in use for the data underlying this table.',
  ),
}).describe(
  'Encryption information for a given resource. If this resource is protected with customer managed encryption, the in-use Cloud Key Management Service (Cloud KMS) key version is specified along with its status.',
)

export type EncryptionInfo = typeof EncryptionInfoSchema.infer

export const BackupSchema = type({
  'encryptionInfo?': EncryptionInfoSchema.describe(
    'Output only. The encryption information for the backup.',
  ),
  'endTime?': type('string').describe(
    'Output only. `end_time` is the time that the backup was finished. The row data in the backup will be no newer than this timestamp.',
  ),
  'expireTime?': type('string').describe(
    'Required. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
  ),
  'name?': type('string').describe(
    'A globally unique identifier for the backup which cannot be changed. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/ backups/_a-zA-Z0-9*` The final segment of the name must be between 1 and 50 characters in length. The backup is stored in the cluster identified by the prefix of the backup name of the form `projects/{project}/instances/{instance}/clusters/{cluster}`.',
  ),
  'sizeBytes?': type('string').describe('Output only. Size of the backup in bytes.'),
  'sourceBackup?': type('string').describe(
    'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
  ),
  'sourceTable?': type('string').describe(
    'Required. Immutable. Name of the table from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects/{project}/instances/{instance}/tables/{source_table}`.',
  ),
  'startTime?': type('string').describe(
    'Output only. `start_time` is the time that the backup was started (i.e. approximately the time the CreateBackup request is received). The row data in this backup will be no older than this timestamp.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'READY'").describe(
    'Output only. The current state of the backup.',
  ),
}).describe('A backup of a Cloud Bigtable table.')

export type Backup = typeof BackupSchema.infer

export const BackupInfoSchema = type({
  'backup?': type('string').describe('Output only. Name of the backup.'),
  'endTime?': type('string').describe(
    'Output only. This time that the backup was finished. Row data in the backup will be no newer than this timestamp.',
  ),
  'sourceBackup?': type('string').describe(
    'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
  ),
  'sourceTable?': type('string').describe(
    'Output only. Name of the table the backup was created from.',
  ),
  'startTime?': type('string').describe(
    'Output only. The time that the backup was started. Row data in the backup will be no older than this timestamp.',
  ),
}).describe('Information about a backup.')

export type BackupInfo = typeof BackupInfoSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const CheckConsistencyRequestSchema = type({
  'consistencyToken?': type('string').describe(
    'Required. The token created using GenerateConsistencyToken for the Table.',
  ),
}).describe('Request message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency')

export type CheckConsistencyRequest = typeof CheckConsistencyRequestSchema.infer

export const CheckConsistencyResponseSchema = type({
  'consistent?': type('boolean').describe(
    'True only if the token is consistent. A token is consistent if replication has caught up with the restrictions specified in the request.',
  ),
}).describe('Response message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency')

export type CheckConsistencyResponse = typeof CheckConsistencyResponseSchema.infer

export const ClusterAutoscalingConfigSchema = type({
  'autoscalingLimits?': AutoscalingLimitsSchema.describe(
    'Required. Autoscaling limits for this cluster.',
  ),
  'autoscalingTargets?': AutoscalingTargetsSchema.describe(
    'Required. Autoscaling targets for this cluster.',
  ),
}).describe('Autoscaling config for a cluster.')

export type ClusterAutoscalingConfig = typeof ClusterAutoscalingConfigSchema.infer

export const ClusterConfigSchema = type({
  'clusterAutoscalingConfig?': ClusterAutoscalingConfigSchema.describe(
    'Autoscaling configuration for this cluster.',
  ),
}).describe('Configuration for a cluster.')

export type ClusterConfig = typeof ClusterConfigSchema.infer

export const EncryptionConfigSchema = type({
  'kmsKeyName?': type('string').describe(
    'Describes the Cloud KMS encryption key that will be used to protect the destination Bigtable cluster. The requirements for this key are: 1) The Cloud Bigtable service account associated with the project that contains this cluster must be granted the `cloudkms.cryptoKeyEncrypterDecrypter` role on the CMEK key. 2) Only regional keys can be used and the region of the CMEK key must match the region of the cluster. Values are of the form `projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}`',
  ),
}).describe('Cloud Key Management Service (Cloud KMS) settings for a CMEK-protected cluster.')

export type EncryptionConfig = typeof EncryptionConfigSchema.infer

export const ClusterSchema = type({
  'clusterConfig?': ClusterConfigSchema.describe('Configuration for this cluster.'),
  'defaultStorageType?': type("'STORAGE_TYPE_UNSPECIFIED' | 'SSD' | 'HDD'").describe(
    "Immutable. The type of storage used by this cluster to serve its parent instance's tables, unless explicitly overridden.",
  ),
  'encryptionConfig?': EncryptionConfigSchema.describe(
    'Immutable. The encryption configuration for CMEK-protected clusters.',
  ),
  'location?': type('string').describe(
    "Immutable. The location where this cluster's nodes and storage reside. For best performance, clients should be located as close as possible to this cluster. Currently only zones are supported, so values should be of the form `projects/{project}/locations/{zone}`.",
  ),
  'name?': type('string').describe(
    'The unique name of the cluster. Values are of the form `projects/{project}/instances/{instance}/clusters/a-z*`.',
  ),
  'serveNodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of nodes allocated to this cluster. More nodes enable higher throughput and more consistent performance.',
  ),
  'state?': type("'STATE_NOT_KNOWN' | 'READY' | 'CREATING' | 'RESIZING' | 'DISABLED'").describe(
    'Output only. The current state of the cluster.',
  ),
}).describe(
  'A resizable group of nodes in a particular cloud location, capable of serving all Tables in the parent Instance.',
)

export type Cluster = typeof ClusterSchema.infer

export const ClusterStateSchema = type({
  'encryptionInfo?': type(EncryptionInfoSchema)
    .array()
    .describe(
      'Output only. The encryption information for the table in this cluster. If the encryption key protecting this resource is customer managed, then its version can be rotated in Cloud Key Management Service (Cloud KMS). The primary version of the key and its status will be reflected here when changes propagate from Cloud KMS.',
    ),
  'replicationState?': type(
    "'STATE_NOT_KNOWN' | 'INITIALIZING' | 'PLANNED_MAINTENANCE' | 'UNPLANNED_MAINTENANCE' | 'READY' | 'READY_OPTIMIZING'",
  ).describe('Output only. The state of replication for the table in this cluster.'),
}).describe("The state of a table's data in a particular cluster.")

export type ClusterState = typeof ClusterStateSchema.infer

export const GcRuleSchema = scope({
  IntersectionSchema: [
    {
      'rules?': [
        'GcRuleSchema[]',
        '@',
        'Only delete cells which would be deleted by every element of `rules`.',
      ],
    },
    '@',
    'A GcRule which deletes cells matching all of the given rules.',
  ],
  UnionSchema: [
    {
      'rules?': [
        'GcRuleSchema[]',
        '@',
        'Delete cells which would be deleted by any element of `rules`.',
      ],
    },
    '@',
    'A GcRule which deletes cells matching any of the given rules.',
  ],
  GcRuleSchema: [
    {
      'intersection?': [
        'IntersectionSchema',
        '@',
        'Delete cells that would be deleted by every nested rule.',
      ],
      'maxAge?': [
        'string',
        '@',
        'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
      ],
      'maxNumVersions?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Delete all cells in a column except the most recent N.',
      ],
      'union?': ['UnionSchema', '@', 'Delete cells that would be deleted by any nested rule.'],
    },
    '@',
    'Rule for determining which cells to delete during garbage collection.',
  ],
}).export().GcRuleSchema

export type GcRule = typeof GcRuleSchema.infer

export const IntersectionSchema = scope({
  IntersectionSchema: [
    {
      'rules?': [
        'GcRuleSchema[]',
        '@',
        'Only delete cells which would be deleted by every element of `rules`.',
      ],
    },
    '@',
    'A GcRule which deletes cells matching all of the given rules.',
  ],
  UnionSchema: [
    {
      'rules?': [
        'GcRuleSchema[]',
        '@',
        'Delete cells which would be deleted by any element of `rules`.',
      ],
    },
    '@',
    'A GcRule which deletes cells matching any of the given rules.',
  ],
  GcRuleSchema: [
    {
      'intersection?': [
        'IntersectionSchema',
        '@',
        'Delete cells that would be deleted by every nested rule.',
      ],
      'maxAge?': [
        'string',
        '@',
        'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
      ],
      'maxNumVersions?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Delete all cells in a column except the most recent N.',
      ],
      'union?': ['UnionSchema', '@', 'Delete cells that would be deleted by any nested rule.'],
    },
    '@',
    'Rule for determining which cells to delete during garbage collection.',
  ],
}).export().IntersectionSchema

export type Intersection = typeof IntersectionSchema.infer

export const UnionSchema = scope({
  IntersectionSchema: [
    {
      'rules?': [
        'GcRuleSchema[]',
        '@',
        'Only delete cells which would be deleted by every element of `rules`.',
      ],
    },
    '@',
    'A GcRule which deletes cells matching all of the given rules.',
  ],
  UnionSchema: [
    {
      'rules?': [
        'GcRuleSchema[]',
        '@',
        'Delete cells which would be deleted by any element of `rules`.',
      ],
    },
    '@',
    'A GcRule which deletes cells matching any of the given rules.',
  ],
  GcRuleSchema: [
    {
      'intersection?': [
        'IntersectionSchema',
        '@',
        'Delete cells that would be deleted by every nested rule.',
      ],
      'maxAge?': [
        'string',
        '@',
        'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
      ],
      'maxNumVersions?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Delete all cells in a column except the most recent N.',
      ],
      'union?': ['UnionSchema', '@', 'Delete cells that would be deleted by any nested rule.'],
    },
    '@',
    'Rule for determining which cells to delete during garbage collection.',
  ],
}).export().UnionSchema

export type Union = typeof UnionSchema.infer

export const ColumnFamilyStatsSchema = type({
  'averageCellsPerColumn?': type('number').describe(
    'How many cells are present per column qualifier in this column family, averaged over all rows containing any column in the column family. e.g. For column family "family" in a table with 3 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (3 cells / 1 column in "family") * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (8 cells / 2 columns in "family") * A row with 3 cells in "other:col" (0 columns in "family", "family" not present) would report (3 + 8 + 0)/(1 + 2 + 0) = 3.66 in this field.',
  ),
  'averageColumnsPerRow?': type('number').describe(
    'How many column qualifiers are present in this column family, averaged over all rows in the table. e.g. For column family "family" in a table with 3 rows: * A row with cells in "family:col" and "other:col" (1 column in "family") * A row with cells in "family:col", "family:other_col", and "other:data" (2 columns in "family") * A row with cells in "other:col" (0 columns in "family", "family" not present) would report (1 + 2 + 0)/3 = 1.5 in this field.',
  ),
  'logicalDataBytes?': type('string').describe(
    'How much space the data in the column family occupies. This is roughly how many bytes would be needed to read the contents of the entire column family (e.g. by streaming all contents out).',
  ),
}).describe(
  'Approximate statistics related to a single column family within a table. This information may change rapidly, interpreting these values at a point in time may already preset out-of-date information. Everything below is approximate, unless otherwise specified.',
)

export type ColumnFamilyStats = typeof ColumnFamilyStatsSchema.infer

export const ColumnFamilySchema = type({
  'gcRule?': GcRuleSchema.describe(
    "Garbage collection rule specified as a protobuf. Must serialize to at most 500 bytes. NOTE: Garbage collection executes opportunistically in the background, and so it's possible for reads to return a cell even if it matches the active GC expression for its family.",
  ),
  'stats?': ColumnFamilyStatsSchema.describe(
    'Only available with STATS_VIEW, this includes summary statistics about column family contents. For statistics over an entire table, see TableStats above.',
  ),
}).describe('A set of columns within a table which share a common configuration.')

export type ColumnFamily = typeof ColumnFamilySchema.infer

export const OperationProgressSchema = type({
  'endTime?': type('string').describe(
    'If set, the time at which this operation failed or was completed successfully.',
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Percent completion of the operation. Values are between 0 and 100 inclusive.',
  ),
  'startTime?': type('string').describe('Time the request was received.'),
}).describe(
  'Encapsulates progress related information for a Cloud Bigtable long running operation.',
)

export type OperationProgress = typeof OperationProgressSchema.infer

export const CopyBackupMetadataSchema = type({
  'name?': type('string').describe(
    'The name of the backup being created through the copy operation. Values are of the form `projects//instances//clusters//backups/`.',
  ),
  'progress?': OperationProgressSchema.describe('The progress of the CopyBackup operation.'),
  'sourceBackupInfo?': BackupInfoSchema.describe(
    'Information about the source backup that is being copied from.',
  ),
}).describe('Metadata type for the google.longrunning.Operation returned by CopyBackup.')

export type CopyBackupMetadata = typeof CopyBackupMetadataSchema.infer

export const CopyBackupRequestSchema = type({
  'backupId?': type('string').describe(
    'Required. The id of the new backup. The `backup_id` along with `parent` are combined as {parent}/backups/{backup_id} to create the full backup name, of the form: `projects/{project}/instances/{instance}/clusters/{cluster}/backups/{backup_id}`. This string must be between 1 and 50 characters in length and match the regex _a-zA-Z0-9*.',
  ),
  'expireTime?': type('string').describe(
    'Required. Required. The expiration time of the copied backup with microsecond granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
  ),
  'sourceBackup?': type('string').describe(
    'Required. The source backup to be copied from. The source backup needs to be in READY state for it to be copied. Copying a copied backup is not allowed. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//clusters//backups/`.',
  ),
}).describe('The request for CopyBackup.')

export type CopyBackupRequest = typeof CopyBackupRequestSchema.infer

export const CreateBackupMetadataSchema = type({
  'endTime?': type('string').describe(
    'If set, the time at which this operation finished or was cancelled.',
  ),
  'name?': type('string').describe('The name of the backup being created.'),
  'sourceTable?': type('string').describe('The name of the table the backup is created from.'),
  'startTime?': type('string').describe('The time at which this operation started.'),
}).describe('Metadata type for the operation returned by CreateBackup.')

export type CreateBackupMetadata = typeof CreateBackupMetadataSchema.infer

export const CreateClusterRequestSchema = type({
  'cluster?': ClusterSchema.describe(
    'Required. The cluster to be created. Fields marked `OutputOnly` must be left blank.',
  ),
  'clusterId?': type('string').describe(
    'Required. The ID to be used when referring to the new cluster within its instance, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`.',
  ),
  'parent?': type('string').describe(
    'Required. The unique name of the instance in which to create the new cluster. Values are of the form `projects/{project}/instances/{instance}`.',
  ),
}).describe('Request message for BigtableInstanceAdmin.CreateCluster.')

export type CreateClusterRequest = typeof CreateClusterRequestSchema.infer

export const TableProgressSchema = type({
  'estimatedCopiedBytes?': type('string').describe(
    "Estimate of the number of bytes copied so far for this table. This will eventually reach 'estimated_size_bytes' unless the table copy is CANCELLED.",
  ),
  'estimatedSizeBytes?': type('string').describe('Estimate of the size of the table to be copied.'),
  'state?': "'STATE_UNSPECIFIED' | 'PENDING' | 'COPYING' | 'COMPLETED' | 'CANCELLED'",
}).describe("Progress info for copying a table's data to the new cluster.")

export type TableProgress = typeof TableProgressSchema.infer

export const CreateClusterMetadataSchema = type({
  'finishTime?': type('string').describe(
    'The time at which the operation failed or was completed successfully.',
  ),
  'originalRequest?': CreateClusterRequestSchema.describe(
    'The request that prompted the initiation of this CreateCluster operation.',
  ),
  'requestTime?': type('string').describe('The time at which the original request was received.'),
  'tables?': type({ '[string]': TableProgressSchema }).describe(
    "Keys: the full `name` of each table that existed in the instance when CreateCluster was first called, i.e. `projects//instances//tables/`. Any table added to the instance by a later API call will be created in the new cluster by that API call, not this one. Values: information on how much of a table's data has been copied to the newly-created cluster so far.",
  ),
}).describe('The metadata for the Operation returned by CreateCluster.')

export type CreateClusterMetadata = typeof CreateClusterMetadataSchema.infer

export const InstanceSchema = type({
  'createTime?': type('string').describe(
    'Output only. A commit timestamp representing when this Instance was created. For instances created before this field was added (August 2021), this value is `seconds: 0, nanos: 1`.',
  ),
  'displayName?': type('string').describe(
    'Required. The descriptive name for this instance as it appears in UIs. Can be changed at any time, but should be kept globally unique to avoid confusion.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    "Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. They can be used to filter resources and aggregate metrics. * Label keys must be between 1 and 63 characters long and must conform to the regular expression: `\\p{Ll}\\p{Lo}{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression: `[\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}`. * No more than 64 labels can be associated with a given resource. * Keys and values must both be under 128 bytes.",
  ),
  'name?': type('string').describe(
    'The unique name of the instance. Values are of the form `projects/{project}/instances/a-z+[a-z0-9]`.',
  ),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'state?': type("'STATE_NOT_KNOWN' | 'READY' | 'CREATING'").describe(
    'Output only. The current state of the instance.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'PRODUCTION' | 'DEVELOPMENT'").describe(
    'The type of the instance. Defaults to `PRODUCTION`.',
  ),
}).describe(
  'A collection of Bigtable Tables and the resources that serve them. All tables in an instance are served from all Clusters in the instance.',
)

export type Instance = typeof InstanceSchema.infer

export const CreateInstanceRequestSchema = type({
  'clusters?': type({ '[string]': ClusterSchema }).describe(
    'Required. The clusters to be created within the instance, mapped by desired cluster ID, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`. Fields marked `OutputOnly` must be left blank.',
  ),
  'instance?': InstanceSchema.describe(
    'Required. The instance to create. Fields marked `OutputOnly` must be left blank.',
  ),
  'instanceId?': type('string').describe(
    'Required. The ID to be used when referring to the new instance within its project, e.g., just `myinstance` rather than `projects/myproject/instances/myinstance`.',
  ),
  'parent?': type('string').describe(
    'Required. The unique name of the project in which to create the new instance. Values are of the form `projects/{project}`.',
  ),
}).describe('Request message for BigtableInstanceAdmin.CreateInstance.')

export type CreateInstanceRequest = typeof CreateInstanceRequestSchema.infer

export const CreateInstanceMetadataSchema = type({
  'finishTime?': type('string').describe(
    'The time at which the operation failed or was completed successfully.',
  ),
  'originalRequest?': CreateInstanceRequestSchema.describe(
    'The request that prompted the initiation of this CreateInstance operation.',
  ),
  'requestTime?': type('string').describe('The time at which the original request was received.'),
}).describe('The metadata for the Operation returned by CreateInstance.')

export type CreateInstanceMetadata = typeof CreateInstanceMetadataSchema.infer

export const SplitSchema = type({
  'key?': type('string').describe('Row key to use as an initial tablet boundary.'),
}).describe('An initial split point for a newly created table.')

export type Split = typeof SplitSchema.infer

export const RestoreInfoSchema = type({
  'backupInfo?': BackupInfoSchema.describe(
    'Information about the backup used to restore the table. The backup may no longer exist.',
  ),
  'sourceType?': type("'RESTORE_SOURCE_TYPE_UNSPECIFIED' | 'BACKUP'").describe(
    'The type of the restore source.',
  ),
}).describe('Information about a table restore.')

export type RestoreInfo = typeof RestoreInfoSchema.infer

export const TableStatsSchema = type({
  'averageCellsPerColumn?': type('number').describe(
    'How many cells are present per column (column family, column qualifier) combinations, averaged over all columns in all rows in the table. e.g. A table with 2 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (4 cells / 2 columns) * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (15 cells / 3 columns) would report (4 + 15)/(2 + 3) = 3.8 in this field.',
  ),
  'averageColumnsPerRow?': type('number').describe(
    'How many (column family, column qualifier) combinations are present per row in the table, averaged over all rows in the table. e.g. A table with 2 rows: * A row with cells in "family:col" and "other:col" (2 distinct columns) * A row with cells in "family:col", "family:other_col", and "other:data" (3 distinct columns) would report (2 + 3)/2 = 2.5 in this field.',
  ),
  'logicalDataBytes?': type('string').describe(
    'This is roughly how many bytes would be needed to read the entire table (e.g. by streaming all contents out).',
  ),
  'rowCount?': type('string').describe('How many rows are in the table.'),
}).describe(
  'Approximate statistics related to a table. These statistics are calculated infrequently, while simultaneously, data in the table can change rapidly. Thus the values reported here (e.g. row count) are very likely out-of date, even the instant they are received in this API. Thus, only treat these values as approximate. IMPORTANT: Everything below is approximate, unless otherwise specified.',
)

export type TableStats = typeof TableStatsSchema.infer

export const TableSchema = type({
  'clusterStates?': type({ '[string]': ClusterStateSchema }).describe(
    'Output only. Map from cluster ID to per-cluster table state. If it could not be determined whether or not the table has data in a particular cluster (for example, if its zone is unavailable), then there will be an entry for the cluster with UNKNOWN `replication_status`. Views: `REPLICATION_VIEW`, `ENCRYPTION_VIEW`, `FULL`',
  ),
  'columnFamilies?': type({ '[string]': ColumnFamilySchema }).describe(
    'The column families configured for this table, mapped by column family ID. Views: `SCHEMA_VIEW`, `STATS_VIEW`, `FULL`',
  ),
  'deletionProtection?': type('boolean').describe(
    'Set to true to make the table protected against data loss. i.e. deleting the following resources through Admin APIs are prohibited: * The table. * The column families in the table. * The instance containing the table. Note one can still delete the data stored in the table through Data APIs.',
  ),
  'granularity?': type("'TIMESTAMP_GRANULARITY_UNSPECIFIED' | 'MILLIS'").describe(
    'Immutable. The granularity (i.e. `MILLIS`) at which timestamps are stored in this table. Timestamps not matching the granularity will be rejected. If unspecified at creation time, the value will be set to `MILLIS`. Views: `SCHEMA_VIEW`, `FULL`.',
  ),
  'name?': type('string').describe(
    'The unique name of the table. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`. Views: `NAME_ONLY`, `SCHEMA_VIEW`, `REPLICATION_VIEW`, `STATS_VIEW`, `FULL`',
  ),
  'restoreInfo?': RestoreInfoSchema.describe(
    'Output only. If this table was restored from another data source (e.g. a backup), this field will be populated with information about the restore.',
  ),
  'stats?': TableStatsSchema.describe(
    'Only available with STATS_VIEW, this includes summary statistics about the entire table contents. For statistics about a specific column family, see ColumnFamilyStats in the mapped ColumnFamily collection above.',
  ),
}).describe(
  'A collection of user data indexed by row, column, and timestamp. Each table is served using the resources of its parent cluster.',
)

export type Table = typeof TableSchema.infer

export const CreateTableRequestSchema = type({
  'initialSplits?': type(SplitSchema)
    .array()
    .describe(
      'The optional list of row keys that will be used to initially split the table into several tablets (tablets are similar to HBase regions). Given two split keys, `s1` and `s2`, three tablets will be created, spanning the key ranges: `[, s1), [s1, s2), [s2, )`. Example: * Row keys := `["a", "apple", "custom", "customer_1", "customer_2",` `"other", "zz"]` * initial_split_keys := `["apple", "customer_1", "customer_2", "other"]` * Key assignment: - Tablet 1 `[, apple) => {"a"}.` - Tablet 2 `[apple, customer_1) => {"apple", "custom"}.` - Tablet 3 `[customer_1, customer_2) => {"customer_1"}.` - Tablet 4 `[customer_2, other) => {"customer_2"}.` - Tablet 5 `[other, ) => {"other", "zz"}.`',
    ),
  'table?': TableSchema.describe('Required. The Table to create.'),
  'tableId?': type('string').describe(
    'Required. The name by which the new table should be referred to within the parent instance, e.g., `foobar` rather than `{parent}/tables/foobar`. Maximum 50 characters.',
  ),
}).describe('Request message for google.bigtable.admin.v2.BigtableTableAdmin.CreateTable')

export type CreateTableRequest = typeof CreateTableRequestSchema.infer

export const DropRowRangeRequestSchema = type({
  'deleteAllDataFromTable?': type('boolean').describe(
    'Delete all rows in the table. Setting this to false is a no-op.',
  ),
  'rowKeyPrefix?': type('string').describe(
    'Delete all rows that start with this row key prefix. Prefix cannot be zero length.',
  ),
}).describe('Request message for google.bigtable.admin.v2.BigtableTableAdmin.DropRowRange')

export type DropRowRangeRequest = typeof DropRowRangeRequestSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GenerateConsistencyTokenRequestSchema = type({}).describe(
  'Request message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
)

export type GenerateConsistencyTokenRequest = typeof GenerateConsistencyTokenRequestSchema.infer

export const GenerateConsistencyTokenResponseSchema = type({
  'consistencyToken?': type('string').describe('The generated consistency token.'),
}).describe(
  'Response message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
)

export type GenerateConsistencyTokenResponse = typeof GenerateConsistencyTokenResponseSchema.infer

export const GetPolicyOptionsSchema = type({
  'requestedPolicyVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe('Encapsulates settings provided to GetIamPolicy.')

export type GetPolicyOptions = typeof GetPolicyOptionsSchema.infer

export const GetIamPolicyRequestSchema = type({
  'options?': GetPolicyOptionsSchema.describe(
    'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
  ),
}).describe('Request message for `GetIamPolicy` method.')

export type GetIamPolicyRequest = typeof GetIamPolicyRequestSchema.infer

export const HotTabletSchema = type({
  'endKey?': type('string').describe('Tablet End Key (inclusive).'),
  'endTime?': type('string').describe('Output only. The end time of the hot tablet.'),
  'name?': type('string').describe(
    'The unique name of the hot tablet. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/hotTablets/[a-zA-Z0-9_-]*`.',
  ),
  'nodeCpuUsagePercent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The average CPU usage spent by a node on this tablet over the start_time to end_time time range. The percentage is the amount of CPU used by the node to serve the tablet, from 0% (tablet was not interacted with) to 100% (the node spent all cycles serving the hot tablet).',
    ),
  'startKey?': type('string').describe('Tablet Start Key (inclusive).'),
  'startTime?': type('string').describe('Output only. The start time of the hot tablet.'),
  'tableName?': type('string').describe(
    'Name of the table that contains the tablet. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`.',
  ),
}).describe(
  'A tablet is a defined by a start and end key and is explained in https://cloud.google.com/bigtable/docs/overview#architecture and https://cloud.google.com/bigtable/docs/performance#optimization. A Hot tablet is a tablet that exhibits high average cpu usage during the time interval from start time to end time.',
)

export type HotTablet = typeof HotTabletSchema.infer

export const ListAppProfilesResponseSchema = type({
  'appProfiles?': type(AppProfileSchema).array().describe('The list of requested app profiles.'),
  'failedLocations?': type('string[]').describe(
    'Locations from which AppProfile information could not be retrieved, due to an outage or some other transient condition. AppProfiles from these locations may be missing from `app_profiles`. Values are of the form `projects//locations/`',
  ),
  'nextPageToken?': type('string').describe(
    'Set if not all app profiles could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
  ),
}).describe('Response message for BigtableInstanceAdmin.ListAppProfiles.')

export type ListAppProfilesResponse = typeof ListAppProfilesResponseSchema.infer

export const ListBackupsResponseSchema = type({
  'backups?': type(BackupSchema).array().describe('The list of matching backups.'),
  'nextPageToken?': type('string').describe(
    '`next_page_token` can be sent in a subsequent ListBackups call to fetch more of the matching backups.',
  ),
}).describe('The response for ListBackups.')

export type ListBackupsResponse = typeof ListBackupsResponseSchema.infer

export const ListClustersResponseSchema = type({
  'clusters?': type(ClusterSchema).array().describe('The list of requested clusters.'),
  'failedLocations?': type('string[]').describe(
    'Locations from which Cluster information could not be retrieved, due to an outage or some other transient condition. Clusters from these locations may be missing from `clusters`, or may only have partial information returned. Values are of the form `projects//locations/`',
  ),
  'nextPageToken?': type('string').describe('DEPRECATED: This field is unused and ignored.'),
}).describe('Response message for BigtableInstanceAdmin.ListClusters.')

export type ListClustersResponse = typeof ListClustersResponseSchema.infer

export const ListHotTabletsResponseSchema = type({
  'hotTablets?': type(HotTabletSchema)
    .array()
    .describe(
      'List of hot tablets in the tables of the requested cluster that fall within the requested time range. Hot tablets are ordered by node cpu usage percent. If there are multiple hot tablets that correspond to the same tablet within a 15-minute interval, only the hot tablet with the highest node cpu usage will be included in the response.',
    ),
  'nextPageToken?': type('string').describe(
    'Set if not all hot tablets could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
  ),
}).describe('Response message for BigtableInstanceAdmin.ListHotTablets.')

export type ListHotTabletsResponse = typeof ListHotTabletsResponseSchema.infer

export const ListInstancesResponseSchema = type({
  'failedLocations?': type('string[]').describe(
    'Locations from which Instance information could not be retrieved, due to an outage or some other transient condition. Instances whose Clusters are all in one of the failed locations may be missing from `instances`, and Instances with at least one Cluster in a failed location may only have partial information returned. Values are of the form `projects//locations/`',
  ),
  'instances?': type(InstanceSchema).array().describe('The list of requested instances.'),
  'nextPageToken?': type('string').describe('DEPRECATED: This field is unused and ignored.'),
}).describe('Response message for BigtableInstanceAdmin.ListInstances.')

export type ListInstancesResponse = typeof ListInstancesResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const ListTablesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Set if not all tables could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
  ),
  'tables?': type(TableSchema).array().describe('The tables present in the requested instance.'),
}).describe('Response message for google.bigtable.admin.v2.BigtableTableAdmin.ListTables')

export type ListTablesResponse = typeof ListTablesResponseSchema.infer

export const ModificationSchema = type({
  'create?': ColumnFamilySchema.describe(
    'Create a new column family with the specified schema, or fail if one already exists with the given ID.',
  ),
  'drop?': type('boolean').describe(
    'Drop (delete) the column family with the given ID, or fail if no such family exists.',
  ),
  'id?': type('string').describe('The ID of the column family to be modified.'),
  'update?': ColumnFamilySchema.describe(
    'Update an existing column family to the specified schema, or fail if no column family exists with the given ID.',
  ),
}).describe('A create, update, or delete of a particular column family.')

export type Modification = typeof ModificationSchema.infer

export const ModifyColumnFamiliesRequestSchema = type({
  'modifications?': type(ModificationSchema)
    .array()
    .describe(
      "Required. Modifications to be atomically applied to the specified table's families. Entries are applied in order, meaning that earlier modifications can be masked by later ones (in the case of repeated updates to the same family, for example).",
    ),
}).describe('Request message for google.bigtable.admin.v2.BigtableTableAdmin.ModifyColumnFamilies')

export type ModifyColumnFamiliesRequest = typeof ModifyColumnFamiliesRequestSchema.infer

export const OptimizeRestoredTableMetadataSchema = type({
  'name?': type('string').describe('Name of the restored table being optimized.'),
  'progress?': OperationProgressSchema.describe('The progress of the post-restore optimizations.'),
}).describe(
  'Metadata type for the long-running operation used to track the progress of optimizations performed on a newly restored table. This long-running operation is automatically created by the system after the successful completion of a table restore, and cannot be cancelled.',
)

export type OptimizeRestoredTableMetadata = typeof OptimizeRestoredTableMetadataSchema.infer

export const PartialUpdateClusterRequestSchema = type({
  'cluster?': ClusterSchema.describe(
    'Required. The Cluster which contains the partial updates to be applied, subject to the update_mask.',
  ),
  'updateMask?': type('string').describe(
    'Required. The subset of Cluster fields which should be replaced.',
  ),
}).describe('Request message for BigtableInstanceAdmin.PartialUpdateCluster.')

export type PartialUpdateClusterRequest = typeof PartialUpdateClusterRequestSchema.infer

export const PartialUpdateClusterMetadataSchema = type({
  'finishTime?': type('string').describe(
    'The time at which the operation failed or was completed successfully.',
  ),
  'originalRequest?': PartialUpdateClusterRequestSchema.describe(
    'The original request for PartialUpdateCluster.',
  ),
  'requestTime?': type('string').describe('The time at which the original request was received.'),
}).describe('The metadata for the Operation returned by PartialUpdateCluster.')

export type PartialUpdateClusterMetadata = typeof PartialUpdateClusterMetadataSchema.infer

export const PartialUpdateInstanceRequestSchema = type({
  'instance?': InstanceSchema.describe(
    'Required. The Instance which will (partially) replace the current value.',
  ),
  'updateMask?': type('string').describe(
    'Required. The subset of Instance fields which should be replaced. Must be explicitly set.',
  ),
}).describe('Request message for BigtableInstanceAdmin.PartialUpdateInstance.')

export type PartialUpdateInstanceRequest = typeof PartialUpdateInstanceRequestSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const RestoreTableMetadataSchema = type({
  'backupInfo?': BackupInfoSchema,
  'name?': type('string').describe('Name of the table being created and restored to.'),
  'optimizeTableOperationName?': type('string').describe(
    'If exists, the name of the long-running operation that will be used to track the post-restore optimization process to optimize the performance of the restored table. The metadata type of the long-running operation is OptimizeRestoreTableMetadata. The response type is Empty. This long-running operation may be automatically created by the system if applicable after the RestoreTable long-running operation completes successfully. This operation may not be created if the table is already optimized or the restore was not successful.',
  ),
  'progress?': OperationProgressSchema.describe('The progress of the RestoreTable operation.'),
  'sourceType?': type("'RESTORE_SOURCE_TYPE_UNSPECIFIED' | 'BACKUP'").describe(
    'The type of the restore source.',
  ),
}).describe('Metadata type for the long-running operation returned by RestoreTable.')

export type RestoreTableMetadata = typeof RestoreTableMetadataSchema.infer

export const RestoreTableRequestSchema = type({
  'backup?': type('string').describe(
    'Name of the backup from which to restore. Values are of the form `projects//instances//clusters//backups/`.',
  ),
  'tableId?': type('string').describe(
    'Required. The id of the table to create and restore to. This table must not already exist. The `table_id` appended to `parent` forms the full table name of the form `projects//instances//tables/`.',
  ),
}).describe('The request for RestoreTable.')

export type RestoreTableRequest = typeof RestoreTableRequestSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const UndeleteTableMetadataSchema = type({
  'endTime?': type('string').describe(
    'If set, the time at which this operation finished or was cancelled.',
  ),
  'name?': type('string').describe('The name of the table being restored.'),
  'startTime?': type('string').describe('The time at which this operation started.'),
}).describe(
  'Metadata type for the operation returned by google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable.',
)

export type UndeleteTableMetadata = typeof UndeleteTableMetadataSchema.infer

export const UndeleteTableRequestSchema = type({}).describe(
  'Request message for google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable',
)

export type UndeleteTableRequest = typeof UndeleteTableRequestSchema.infer

export const UpdateAppProfileMetadataSchema = type({}).describe(
  'The metadata for the Operation returned by UpdateAppProfile.',
)

export type UpdateAppProfileMetadata = typeof UpdateAppProfileMetadataSchema.infer

export const UpdateClusterMetadataSchema = type({
  'finishTime?': type('string').describe(
    'The time at which the operation failed or was completed successfully.',
  ),
  'originalRequest?': ClusterSchema.describe(
    'The request that prompted the initiation of this UpdateCluster operation.',
  ),
  'requestTime?': type('string').describe('The time at which the original request was received.'),
}).describe('The metadata for the Operation returned by UpdateCluster.')

export type UpdateClusterMetadata = typeof UpdateClusterMetadataSchema.infer

export const UpdateInstanceMetadataSchema = type({
  'finishTime?': type('string').describe(
    'The time at which the operation failed or was completed successfully.',
  ),
  'originalRequest?': PartialUpdateInstanceRequestSchema.describe(
    'The request that prompted the initiation of this UpdateInstance operation.',
  ),
  'requestTime?': type('string').describe('The time at which the original request was received.'),
}).describe('The metadata for the Operation returned by UpdateInstance.')

export type UpdateInstanceMetadata = typeof UpdateInstanceMetadataSchema.infer

export const UpdateTableMetadataSchema = type({
  'endTime?': type('string').describe(
    'If set, the time at which this operation finished or was canceled.',
  ),
  'name?': type('string').describe('The name of the table being updated.'),
  'startTime?': type('string').describe('The time at which this operation started.'),
}).describe('Metadata type for the operation returned by UpdateTable.')

export type UpdateTableMetadata = typeof UpdateTableMetadataSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/bigtable.admin':
          'Administer your Cloud Bigtable tables and clusters',
        'https://www.googleapis.com/auth/bigtable.admin.cluster':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/bigtable.admin.instance':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/bigtable.admin.table':
          'Administer your Cloud Bigtable tables',
        'https://www.googleapis.com/auth/cloud-bigtable.admin':
          'Administer your Cloud Bigtable tables and clusters',
        'https://www.googleapis.com/auth/cloud-bigtable.admin.cluster':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/cloud-bigtable.admin.table':
          'Administer your Cloud Bigtable tables',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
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
        'https://www.googleapis.com/auth/bigtable.admin':
          'Administer your Cloud Bigtable tables and clusters',
        'https://www.googleapis.com/auth/bigtable.admin.cluster':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/bigtable.admin.instance':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/bigtable.admin.table':
          'Administer your Cloud Bigtable tables',
        'https://www.googleapis.com/auth/cloud-bigtable.admin':
          'Administer your Cloud Bigtable tables and clusters',
        'https://www.googleapis.com/auth/cloud-bigtable.admin.cluster':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/cloud-bigtable.admin.table':
          'Administer your Cloud Bigtable tables',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'view?':
        "'VIEW_UNSPECIFIED' | 'NAME_ONLY' | 'SCHEMA_VIEW' | 'REPLICATION_VIEW' | 'ENCRYPTION_VIEW' | 'STATS_VIEW' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': LocationSchema['~standard'] },
})

export const putV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClusterSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ignoreWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': TableSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV2NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV2NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV2NameCheckConsistencyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CheckConsistencyRequestSchema['~standard'] },
  response: { '~standard': CheckConsistencyResponseSchema['~standard'] },
})

export const postV2NameDropRowRangeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DropRowRangeRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV2NameGenerateConsistencyTokenHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenerateConsistencyTokenRequestSchema['~standard'] },
  response: { '~standard': GenerateConsistencyTokenResponseSchema['~standard'] },
})

export const postV2NameModifyColumnFamiliesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ModifyColumnFamiliesRequestSchema['~standard'] },
  response: { '~standard': TableSchema['~standard'] },
})

export const postV2NameUndeleteHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UndeleteTableRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2ParentAppProfilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAppProfilesResponseSchema['~standard'] },
})

export const postV2ParentAppProfilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'appProfileId?': 'string',
      'ignoreWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': AppProfileSchema['~standard'] },
  response: { '~standard': AppProfileSchema['~standard'] },
})

export const getV2ParentBackupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBackupsResponseSchema['~standard'] },
})

export const postV2ParentBackupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'backupId?': 'string',
    })['~standard'],
  },
  json: { '~standard': BackupSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2ParentBackupsCopyHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CopyBackupRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2ParentClustersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClustersResponseSchema['~standard'] },
})

export const postV2ParentClustersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clusterId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClusterSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2ParentHotTabletsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'endTime?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'startTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListHotTabletsResponseSchema['~standard'] },
})

export const getV2ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInstancesResponseSchema['~standard'] },
})

export const postV2ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2ParentTablesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?':
        "'VIEW_UNSPECIFIED' | 'NAME_ONLY' | 'SCHEMA_VIEW' | 'REPLICATION_VIEW' | 'ENCRYPTION_VIEW' | 'STATS_VIEW' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ListTablesResponseSchema['~standard'] },
})

export const postV2ParentTablesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateTableRequestSchema['~standard'] },
  response: { '~standard': TableSchema['~standard'] },
})

export const postV2ParentTablesRestoreHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RestoreTableRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
