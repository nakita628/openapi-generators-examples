import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const MultiClusterRoutingUseAnySchema = Schema.Struct({
  clusterIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of clusters to route to. The order is ignored; clusters will be tried in order of distance. If left empty, all clusters are eligible.',
    }),
  ),
}).annotate({
  description:
    'Read/write requests are routed to the nearest cluster in the instance, and will fail over to the nearest cluster that is available in the event of transient errors or delays. Clusters in a region are considered equidistant. Choosing this option sacrifices read-your-writes consistency to improve availability.',
})

export type MultiClusterRoutingUseAny = Schema.Schema.Type<typeof MultiClusterRoutingUseAnySchema>

export const SingleClusterRoutingSchema = Schema.Struct({
  allowTransactionalWrites: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not `CheckAndMutateRow` and `ReadModifyWriteRow` requests are allowed by this app profile. It is unsafe to send these requests to the same table/row/column in multiple clusters.',
    }),
  ),
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cluster to which read/write requests should be routed.',
    }),
  ),
}).annotate({
  description:
    'Unconditionally routes all read/write requests to a specific cluster. This option preserves read-your-writes consistency but does not improve availability.',
})

export type SingleClusterRouting = Schema.Schema.Type<typeof SingleClusterRoutingSchema>

export const AppProfileSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Long form description of the use case for this AppProfile.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Strongly validated etag for optimistic concurrency control. Preserve the value returned from `GetAppProfile` when calling `UpdateAppProfile` to fail the request if there has been a modification in the mean time. The `update_mask` of the request need not include `etag` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.',
    }),
  ),
  multiClusterRoutingUseAny: Schema.optionalKey(
    MultiClusterRoutingUseAnySchema.annotate({
      description: 'Use a multi-cluster routing policy.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique name of the app profile. Values are of the form `projects/{project}/instances/{instance}/appProfiles/_a-zA-Z0-9*`.',
    }),
  ),
  singleClusterRouting: Schema.optionalKey(
    SingleClusterRoutingSchema.annotate({ description: 'Use a single-cluster routing policy.' }),
  ),
}).annotate({
  description:
    'A configuration object describing how Cloud Bigtable should treat traffic from a particular end user application.',
})

export type AppProfile = Schema.Schema.Type<typeof AppProfileSchema>

export const AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type AuditLogConfig = Schema.Schema.Type<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type AuditConfig = Schema.Schema.Type<typeof AuditConfigSchema>

export const AutoscalingLimitsSchema = Schema.Struct({
  maxServeNodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Maximum number of nodes to scale up to.',
    }),
  ),
  minServeNodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Minimum number of nodes to scale down to.',
    }),
  ),
}).annotate({ description: 'Limits for the number of nodes a Cluster can autoscale up/down to.' })

export type AutoscalingLimits = Schema.Schema.Type<typeof AutoscalingLimitsSchema>

export const AutoscalingTargetsSchema = Schema.Struct({
  cpuUtilizationPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The cpu utilization that the Autoscaler should be trying to achieve. This number is on a scale from 0 (no utilization) to 100 (total utilization), and is limited between 10 and 80, otherwise it will return INVALID_ARGUMENT error.',
    }),
  ),
  storageUtilizationGibPerNode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The storage utilization that the Autoscaler should be trying to achieve. This number is limited between 2560 (2.5TiB) and 5120 (5TiB) for a SSD cluster and between 8192 (8TiB) and 16384 (16TiB) for an HDD cluster, otherwise it will return INVALID_ARGUMENT error. If this value is set to 0, it will be treated as if it were set to the default value: 2560 for SSD, 8192 for HDD.',
    }),
  ),
}).annotate({
  description: 'The Autoscaling targets for a Cluster. These determine the recommended nodes.',
})

export type AutoscalingTargets = Schema.Schema.Type<typeof AutoscalingTargetsSchema>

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
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const EncryptionInfoSchema = Schema.Struct({
  encryptionStatus: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'Output only. The status of encrypt/decrypt calls on underlying data for this resource. Regardless of status, the existing data is always encrypted at rest.',
      readOnly: true,
    }),
  ),
  encryptionType: Schema.optionalKey(
    Schema.Literals([
      'ENCRYPTION_TYPE_UNSPECIFIED',
      'GOOGLE_DEFAULT_ENCRYPTION',
      'CUSTOMER_MANAGED_ENCRYPTION',
    ]).annotate({
      description: 'Output only. The type of encryption used to protect this resource.',
      readOnly: true,
    }),
  ),
  kmsKeyVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The version of the Cloud KMS key specified in the parent cluster that is in use for the data underlying this table.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Encryption information for a given resource. If this resource is protected with customer managed encryption, the in-use Cloud Key Management Service (Cloud KMS) key version is specified along with its status.',
})

export type EncryptionInfo = Schema.Schema.Type<typeof EncryptionInfoSchema>

export const BackupSchema = Schema.Struct({
  encryptionInfo: Schema.optionalKey(
    EncryptionInfoSchema.annotate({
      description: 'Output only. The encryption information for the backup.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. `end_time` is the time that the backup was finished. The row data in the backup will be no newer than this timestamp.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A globally unique identifier for the backup which cannot be changed. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/ backups/_a-zA-Z0-9*` The final segment of the name must be between 1 and 50 characters in length. The backup is stored in the cluster identified by the prefix of the backup name of the form `projects/{project}/instances/{instance}/clusters/{cluster}`.',
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Size of the backup in bytes.',
      readOnly: true,
    }),
  ),
  sourceBackup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
      readOnly: true,
    }),
  ),
  sourceTable: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. Name of the table from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects/{project}/instances/{instance}/tables/{source_table}`.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. `start_time` is the time that the backup was started (i.e. approximately the time the CreateBackup request is received). The row data in this backup will be no older than this timestamp.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'READY']).annotate({
      description: 'Output only. The current state of the backup.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A backup of a Cloud Bigtable table.' })

export type Backup = Schema.Schema.Type<typeof BackupSchema>

export const BackupInfoSchema = Schema.Struct({
  backup: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Name of the backup.', readOnly: true }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This time that the backup was finished. Row data in the backup will be no newer than this timestamp.',
      readOnly: true,
    }),
  ),
  sourceBackup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
      readOnly: true,
    }),
  ),
  sourceTable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the table the backup was created from.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time that the backup was started. Row data in the backup will be no older than this timestamp.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information about a backup.' })

export type BackupInfo = Schema.Schema.Type<typeof BackupInfoSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const CheckConsistencyRequestSchema = Schema.Struct({
  consistencyToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The token created using GenerateConsistencyToken for the Table.',
    }),
  ),
}).annotate({
  description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency',
})

export type CheckConsistencyRequest = Schema.Schema.Type<typeof CheckConsistencyRequestSchema>

export const CheckConsistencyResponseSchema = Schema.Struct({
  consistent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True only if the token is consistent. A token is consistent if replication has caught up with the restrictions specified in the request.',
    }),
  ),
}).annotate({
  description: 'Response message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency',
})

export type CheckConsistencyResponse = Schema.Schema.Type<typeof CheckConsistencyResponseSchema>

export const ClusterAutoscalingConfigSchema = Schema.Struct({
  autoscalingLimits: Schema.optionalKey(
    AutoscalingLimitsSchema.annotate({
      description: 'Required. Autoscaling limits for this cluster.',
    }),
  ),
  autoscalingTargets: Schema.optionalKey(
    AutoscalingTargetsSchema.annotate({
      description: 'Required. Autoscaling targets for this cluster.',
    }),
  ),
}).annotate({ description: 'Autoscaling config for a cluster.' })

export type ClusterAutoscalingConfig = Schema.Schema.Type<typeof ClusterAutoscalingConfigSchema>

export const ClusterConfigSchema = Schema.Struct({
  clusterAutoscalingConfig: Schema.optionalKey(
    ClusterAutoscalingConfigSchema.annotate({
      description: 'Autoscaling configuration for this cluster.',
    }),
  ),
}).annotate({ description: 'Configuration for a cluster.' })

export type ClusterConfig = Schema.Schema.Type<typeof ClusterConfigSchema>

export const EncryptionConfigSchema = Schema.Struct({
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes the Cloud KMS encryption key that will be used to protect the destination Bigtable cluster. The requirements for this key are: 1) The Cloud Bigtable service account associated with the project that contains this cluster must be granted the `cloudkms.cryptoKeyEncrypterDecrypter` role on the CMEK key. 2) Only regional keys can be used and the region of the CMEK key must match the region of the cluster. Values are of the form `projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}`',
    }),
  ),
}).annotate({
  description: 'Cloud Key Management Service (Cloud KMS) settings for a CMEK-protected cluster.',
})

export type EncryptionConfig = Schema.Schema.Type<typeof EncryptionConfigSchema>

export const ClusterSchema = Schema.Struct({
  clusterConfig: Schema.optionalKey(
    ClusterConfigSchema.annotate({ description: 'Configuration for this cluster.' }),
  ),
  defaultStorageType: Schema.optionalKey(
    Schema.Literals(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']).annotate({
      description:
        "Immutable. The type of storage used by this cluster to serve its parent instance's tables, unless explicitly overridden.",
    }),
  ),
  encryptionConfig: Schema.optionalKey(
    EncryptionConfigSchema.annotate({
      description: 'Immutable. The encryption configuration for CMEK-protected clusters.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Immutable. The location where this cluster's nodes and storage reside. For best performance, clients should be located as close as possible to this cluster. Currently only zones are supported, so values should be of the form `projects/{project}/locations/{zone}`.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique name of the cluster. Values are of the form `projects/{project}/instances/{instance}/clusters/a-z*`.',
    }),
  ),
  serveNodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of nodes allocated to this cluster. More nodes enable higher throughput and more consistent performance.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_NOT_KNOWN', 'READY', 'CREATING', 'RESIZING', 'DISABLED']).annotate({
      description: 'Output only. The current state of the cluster.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A resizable group of nodes in a particular cloud location, capable of serving all Tables in the parent Instance.',
})

export type Cluster = Schema.Schema.Type<typeof ClusterSchema>

export const ClusterStateSchema = Schema.Struct({
  encryptionInfo: Schema.optionalKey(
    Schema.Array(EncryptionInfoSchema).annotate({
      description:
        'Output only. The encryption information for the table in this cluster. If the encryption key protecting this resource is customer managed, then its version can be rotated in Cloud Key Management Service (Cloud KMS). The primary version of the key and its status will be reflected here when changes propagate from Cloud KMS.',
      readOnly: true,
    }),
  ),
  replicationState: Schema.optionalKey(
    Schema.Literals([
      'STATE_NOT_KNOWN',
      'INITIALIZING',
      'PLANNED_MAINTENANCE',
      'UNPLANNED_MAINTENANCE',
      'READY',
      'READY_OPTIMIZING',
    ]).annotate({
      description: 'Output only. The state of replication for the table in this cluster.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "The state of a table's data in a particular cluster." })

export type ClusterState = Schema.Schema.Type<typeof ClusterStateSchema>

type GcRuleType = {
  intersection?: Schema.Schema.Type<typeof IntersectionSchema>
  maxAge?: string
  maxNumVersions?: number
  union?: Schema.Schema.Type<typeof UnionSchema>
}

export const GcRuleSchema: Schema.Codec<GcRuleType, unknown> = Schema.Struct({
  intersection: Schema.optionalKey(
    Schema.suspend(() => IntersectionSchema).annotate({
      description: 'Delete cells that would be deleted by every nested rule.',
    }),
  ),
  maxAge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
    }),
  ),
  maxNumVersions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Delete all cells in a column except the most recent N.',
    }),
  ),
  union: Schema.optionalKey(
    Schema.suspend(() => UnionSchema).annotate({
      description: 'Delete cells that would be deleted by any nested rule.',
    }),
  ),
}).annotate({
  description: 'Rule for determining which cells to delete during garbage collection.',
})

export type GcRule = Schema.Schema.Type<typeof GcRuleSchema>

type IntersectionType = { rules?: readonly Schema.Schema.Type<typeof GcRuleSchema>[] }

export const IntersectionSchema: Schema.Codec<IntersectionType, unknown> = Schema.Struct({
  rules: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GcRuleSchema)).annotate({
      description: 'Only delete cells which would be deleted by every element of `rules`.',
    }),
  ),
}).annotate({ description: 'A GcRule which deletes cells matching all of the given rules.' })

export type Intersection = Schema.Schema.Type<typeof IntersectionSchema>

type UnionType = { rules?: readonly Schema.Schema.Type<typeof GcRuleSchema>[] }

export const UnionSchema: Schema.Codec<UnionType, unknown> = Schema.Struct({
  rules: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GcRuleSchema)).annotate({
      description: 'Delete cells which would be deleted by any element of `rules`.',
    }),
  ),
}).annotate({ description: 'A GcRule which deletes cells matching any of the given rules.' })

export type Union = Schema.Schema.Type<typeof UnionSchema>

export const ColumnFamilyStatsSchema = Schema.Struct({
  averageCellsPerColumn: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'How many cells are present per column qualifier in this column family, averaged over all rows containing any column in the column family. e.g. For column family "family" in a table with 3 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (3 cells / 1 column in "family") * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (8 cells / 2 columns in "family") * A row with 3 cells in "other:col" (0 columns in "family", "family" not present) would report (3 + 8 + 0)/(1 + 2 + 0) = 3.66 in this field.',
    }),
  ),
  averageColumnsPerRow: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'How many column qualifiers are present in this column family, averaged over all rows in the table. e.g. For column family "family" in a table with 3 rows: * A row with cells in "family:col" and "other:col" (1 column in "family") * A row with cells in "family:col", "family:other_col", and "other:data" (2 columns in "family") * A row with cells in "other:col" (0 columns in "family", "family" not present) would report (1 + 2 + 0)/3 = 1.5 in this field.',
    }),
  ),
  logicalDataBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How much space the data in the column family occupies. This is roughly how many bytes would be needed to read the contents of the entire column family (e.g. by streaming all contents out).',
    }),
  ),
}).annotate({
  description:
    'Approximate statistics related to a single column family within a table. This information may change rapidly, interpreting these values at a point in time may already preset out-of-date information. Everything below is approximate, unless otherwise specified.',
})

export type ColumnFamilyStats = Schema.Schema.Type<typeof ColumnFamilyStatsSchema>

export const ColumnFamilySchema = Schema.Struct({
  gcRule: Schema.optionalKey(
    GcRuleSchema.annotate({
      description:
        "Garbage collection rule specified as a protobuf. Must serialize to at most 500 bytes. NOTE: Garbage collection executes opportunistically in the background, and so it's possible for reads to return a cell even if it matches the active GC expression for its family.",
    }),
  ),
  stats: Schema.optionalKey(
    ColumnFamilyStatsSchema.annotate({
      description:
        'Only available with STATS_VIEW, this includes summary statistics about column family contents. For statistics over an entire table, see TableStats above.',
    }),
  ),
}).annotate({ description: 'A set of columns within a table which share a common configuration.' })

export type ColumnFamily = Schema.Schema.Type<typeof ColumnFamilySchema>

export const OperationProgressSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, the time at which this operation failed or was completed successfully.',
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Percent completion of the operation. Values are between 0 and 100 inclusive.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the request was received.' }),
  ),
}).annotate({
  description:
    'Encapsulates progress related information for a Cloud Bigtable long running operation.',
})

export type OperationProgress = Schema.Schema.Type<typeof OperationProgressSchema>

export const CopyBackupMetadataSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the backup being created through the copy operation. Values are of the form `projects//instances//clusters//backups/`.',
    }),
  ),
  progress: Schema.optionalKey(
    OperationProgressSchema.annotate({ description: 'The progress of the CopyBackup operation.' }),
  ),
  sourceBackupInfo: Schema.optionalKey(
    BackupInfoSchema.annotate({
      description: 'Information about the source backup that is being copied from.',
    }),
  ),
}).annotate({
  description: 'Metadata type for the google.longrunning.Operation returned by CopyBackup.',
})

export type CopyBackupMetadata = Schema.Schema.Type<typeof CopyBackupMetadataSchema>

export const CopyBackupRequestSchema = Schema.Struct({
  backupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The id of the new backup. The `backup_id` along with `parent` are combined as {parent}/backups/{backup_id} to create the full backup name, of the form: `projects/{project}/instances/{instance}/clusters/{cluster}/backups/{backup_id}`. This string must be between 1 and 50 characters in length and match the regex _a-zA-Z0-9*.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Required. The expiration time of the copied backup with microsecond granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
    }),
  ),
  sourceBackup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The source backup to be copied from. The source backup needs to be in READY state for it to be copied. Copying a copied backup is not allowed. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//clusters//backups/`.',
    }),
  ),
}).annotate({ description: 'The request for CopyBackup.' })

export type CopyBackupRequest = Schema.Schema.Type<typeof CopyBackupRequestSchema>

export const CreateBackupMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, the time at which this operation finished or was cancelled.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the backup being created.' }),
  ),
  sourceTable: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the table the backup is created from.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which this operation started.' }),
  ),
}).annotate({ description: 'Metadata type for the operation returned by CreateBackup.' })

export type CreateBackupMetadata = Schema.Schema.Type<typeof CreateBackupMetadataSchema>

export const CreateClusterRequestSchema = Schema.Struct({
  cluster: Schema.optionalKey(
    ClusterSchema.annotate({
      description:
        'Required. The cluster to be created. Fields marked `OutputOnly` must be left blank.',
    }),
  ),
  clusterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID to be used when referring to the new cluster within its instance, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique name of the instance in which to create the new cluster. Values are of the form `projects/{project}/instances/{instance}`.',
    }),
  ),
}).annotate({ description: 'Request message for BigtableInstanceAdmin.CreateCluster.' })

export type CreateClusterRequest = Schema.Schema.Type<typeof CreateClusterRequestSchema>

export const TableProgressSchema = Schema.Struct({
  estimatedCopiedBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Estimate of the number of bytes copied so far for this table. This will eventually reach 'estimated_size_bytes' unless the table copy is CANCELLED.",
    }),
  ),
  estimatedSizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimate of the size of the table to be copied.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'COPYING', 'COMPLETED', 'CANCELLED']),
  ),
}).annotate({ description: "Progress info for copying a table's data to the new cluster." })

export type TableProgress = Schema.Schema.Type<typeof TableProgressSchema>

export const CreateClusterMetadataSchema = Schema.Struct({
  finishTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the operation failed or was completed successfully.',
    }),
  ),
  originalRequest: Schema.optionalKey(
    CreateClusterRequestSchema.annotate({
      description: 'The request that prompted the initiation of this CreateCluster operation.',
    }),
  ),
  requestTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the original request was received.' }),
  ),
  tables: Schema.optionalKey(
    Schema.Record(Schema.String, TableProgressSchema).annotate({
      description:
        "Keys: the full `name` of each table that existed in the instance when CreateCluster was first called, i.e. `projects//instances//tables/`. Any table added to the instance by a later API call will be created in the new cluster by that API call, not this one. Values: information on how much of a table's data has been copied to the newly-created cluster so far.",
    }),
  ),
}).annotate({ description: 'The metadata for the Operation returned by CreateCluster.' })

export type CreateClusterMetadata = Schema.Schema.Type<typeof CreateClusterMetadataSchema>

export const InstanceSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A commit timestamp representing when this Instance was created. For instances created before this field was added (August 2021), this value is `seconds: 0, nanos: 1`.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The descriptive name for this instance as it appears in UIs. Can be changed at any time, but should be kept globally unique to avoid confusion.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. They can be used to filter resources and aggregate metrics. * Label keys must be between 1 and 63 characters long and must conform to the regular expression: `\\p{Ll}\\p{Lo}{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression: `[\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}`. * No more than 64 labels can be associated with a given resource. * Keys and values must both be under 128 bytes.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique name of the instance. Values are of the form `projects/{project}/instances/a-z+[a-z0-9]`.',
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_NOT_KNOWN', 'READY', 'CREATING']).annotate({
      description: 'Output only. The current state of the instance.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'PRODUCTION', 'DEVELOPMENT']).annotate({
      description: 'The type of the instance. Defaults to `PRODUCTION`.',
    }),
  ),
}).annotate({
  description:
    'A collection of Bigtable Tables and the resources that serve them. All tables in an instance are served from all Clusters in the instance.',
})

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const CreateInstanceRequestSchema = Schema.Struct({
  clusters: Schema.optionalKey(
    Schema.Record(Schema.String, ClusterSchema).annotate({
      description:
        'Required. The clusters to be created within the instance, mapped by desired cluster ID, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`. Fields marked `OutputOnly` must be left blank.',
    }),
  ),
  instance: Schema.optionalKey(
    InstanceSchema.annotate({
      description:
        'Required. The instance to create. Fields marked `OutputOnly` must be left blank.',
    }),
  ),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID to be used when referring to the new instance within its project, e.g., just `myinstance` rather than `projects/myproject/instances/myinstance`.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique name of the project in which to create the new instance. Values are of the form `projects/{project}`.',
    }),
  ),
}).annotate({ description: 'Request message for BigtableInstanceAdmin.CreateInstance.' })

export type CreateInstanceRequest = Schema.Schema.Type<typeof CreateInstanceRequestSchema>

export const CreateInstanceMetadataSchema = Schema.Struct({
  finishTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the operation failed or was completed successfully.',
    }),
  ),
  originalRequest: Schema.optionalKey(
    CreateInstanceRequestSchema.annotate({
      description: 'The request that prompted the initiation of this CreateInstance operation.',
    }),
  ),
  requestTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the original request was received.' }),
  ),
}).annotate({ description: 'The metadata for the Operation returned by CreateInstance.' })

export type CreateInstanceMetadata = Schema.Schema.Type<typeof CreateInstanceMetadataSchema>

export const SplitSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Row key to use as an initial tablet boundary.' }),
  ),
}).annotate({ description: 'An initial split point for a newly created table.' })

export type Split = Schema.Schema.Type<typeof SplitSchema>

export const RestoreInfoSchema = Schema.Struct({
  backupInfo: Schema.optionalKey(
    BackupInfoSchema.annotate({
      description:
        'Information about the backup used to restore the table. The backup may no longer exist.',
    }),
  ),
  sourceType: Schema.optionalKey(
    Schema.Literals(['RESTORE_SOURCE_TYPE_UNSPECIFIED', 'BACKUP']).annotate({
      description: 'The type of the restore source.',
    }),
  ),
}).annotate({ description: 'Information about a table restore.' })

export type RestoreInfo = Schema.Schema.Type<typeof RestoreInfoSchema>

export const TableStatsSchema = Schema.Struct({
  averageCellsPerColumn: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'How many cells are present per column (column family, column qualifier) combinations, averaged over all columns in all rows in the table. e.g. A table with 2 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (4 cells / 2 columns) * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (15 cells / 3 columns) would report (4 + 15)/(2 + 3) = 3.8 in this field.',
    }),
  ),
  averageColumnsPerRow: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'How many (column family, column qualifier) combinations are present per row in the table, averaged over all rows in the table. e.g. A table with 2 rows: * A row with cells in "family:col" and "other:col" (2 distinct columns) * A row with cells in "family:col", "family:other_col", and "other:data" (3 distinct columns) would report (2 + 3)/2 = 2.5 in this field.',
    }),
  ),
  logicalDataBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is roughly how many bytes would be needed to read the entire table (e.g. by streaming all contents out).',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'How many rows are in the table.' }),
  ),
}).annotate({
  description:
    'Approximate statistics related to a table. These statistics are calculated infrequently, while simultaneously, data in the table can change rapidly. Thus the values reported here (e.g. row count) are very likely out-of date, even the instant they are received in this API. Thus, only treat these values as approximate. IMPORTANT: Everything below is approximate, unless otherwise specified.',
})

export type TableStats = Schema.Schema.Type<typeof TableStatsSchema>

export const TableSchema = Schema.Struct({
  clusterStates: Schema.optionalKey(
    Schema.Record(Schema.String, ClusterStateSchema).annotate({
      description:
        'Output only. Map from cluster ID to per-cluster table state. If it could not be determined whether or not the table has data in a particular cluster (for example, if its zone is unavailable), then there will be an entry for the cluster with UNKNOWN `replication_status`. Views: `REPLICATION_VIEW`, `ENCRYPTION_VIEW`, `FULL`',
      readOnly: true,
    }),
  ),
  columnFamilies: Schema.optionalKey(
    Schema.Record(Schema.String, ColumnFamilySchema).annotate({
      description:
        'The column families configured for this table, mapped by column family ID. Views: `SCHEMA_VIEW`, `STATS_VIEW`, `FULL`',
    }),
  ),
  deletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to true to make the table protected against data loss. i.e. deleting the following resources through Admin APIs are prohibited: * The table. * The column families in the table. * The instance containing the table. Note one can still delete the data stored in the table through Data APIs.',
    }),
  ),
  granularity: Schema.optionalKey(
    Schema.Literals(['TIMESTAMP_GRANULARITY_UNSPECIFIED', 'MILLIS']).annotate({
      description:
        'Immutable. The granularity (i.e. `MILLIS`) at which timestamps are stored in this table. Timestamps not matching the granularity will be rejected. If unspecified at creation time, the value will be set to `MILLIS`. Views: `SCHEMA_VIEW`, `FULL`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique name of the table. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`. Views: `NAME_ONLY`, `SCHEMA_VIEW`, `REPLICATION_VIEW`, `STATS_VIEW`, `FULL`',
    }),
  ),
  restoreInfo: Schema.optionalKey(
    RestoreInfoSchema.annotate({
      description:
        'Output only. If this table was restored from another data source (e.g. a backup), this field will be populated with information about the restore.',
      readOnly: true,
    }),
  ),
  stats: Schema.optionalKey(
    TableStatsSchema.annotate({
      description:
        'Only available with STATS_VIEW, this includes summary statistics about the entire table contents. For statistics about a specific column family, see ColumnFamilyStats in the mapped ColumnFamily collection above.',
    }),
  ),
}).annotate({
  description:
    'A collection of user data indexed by row, column, and timestamp. Each table is served using the resources of its parent cluster.',
})

export type Table = Schema.Schema.Type<typeof TableSchema>

export const CreateTableRequestSchema = Schema.Struct({
  initialSplits: Schema.optionalKey(
    Schema.Array(SplitSchema).annotate({
      description:
        'The optional list of row keys that will be used to initially split the table into several tablets (tablets are similar to HBase regions). Given two split keys, `s1` and `s2`, three tablets will be created, spanning the key ranges: `[, s1), [s1, s2), [s2, )`. Example: * Row keys := `["a", "apple", "custom", "customer_1", "customer_2",` `"other", "zz"]` * initial_split_keys := `["apple", "customer_1", "customer_2", "other"]` * Key assignment: - Tablet 1 `[, apple) => {"a"}.` - Tablet 2 `[apple, customer_1) => {"apple", "custom"}.` - Tablet 3 `[customer_1, customer_2) => {"customer_1"}.` - Tablet 4 `[customer_2, other) => {"customer_2"}.` - Tablet 5 `[other, ) => {"other", "zz"}.`',
    }),
  ),
  table: Schema.optionalKey(
    TableSchema.annotate({ description: 'Required. The Table to create.' }),
  ),
  tableId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name by which the new table should be referred to within the parent instance, e.g., `foobar` rather than `{parent}/tables/foobar`. Maximum 50 characters.',
    }),
  ),
}).annotate({
  description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.CreateTable',
})

export type CreateTableRequest = Schema.Schema.Type<typeof CreateTableRequestSchema>

export const DropRowRangeRequestSchema = Schema.Struct({
  deleteAllDataFromTable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Delete all rows in the table. Setting this to false is a no-op.',
    }),
  ),
  rowKeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Delete all rows that start with this row key prefix. Prefix cannot be zero length.',
    }),
  ),
}).annotate({
  description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.DropRowRange',
})

export type DropRowRangeRequest = Schema.Schema.Type<typeof DropRowRangeRequestSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GenerateConsistencyTokenRequestSchema = Schema.Struct({}).annotate({
  description:
    'Request message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
})

export type GenerateConsistencyTokenRequest = Schema.Schema.Type<
  typeof GenerateConsistencyTokenRequestSchema
>

export const GenerateConsistencyTokenResponseSchema = Schema.Struct({
  consistencyToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The generated consistency token.' }),
  ),
}).annotate({
  description:
    'Response message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
})

export type GenerateConsistencyTokenResponse = Schema.Schema.Type<
  typeof GenerateConsistencyTokenResponseSchema
>

export const GetPolicyOptionsSchema = Schema.Struct({
  requestedPolicyVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = Schema.Schema.Type<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Schema.Struct({
  options: Schema.optionalKey(
    GetPolicyOptionsSchema.annotate({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }),
  ),
}).annotate({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = Schema.Schema.Type<typeof GetIamPolicyRequestSchema>

export const HotTabletSchema = Schema.Struct({
  endKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tablet End Key (inclusive).' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The end time of the hot tablet.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique name of the hot tablet. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/hotTablets/[a-zA-Z0-9_-]*`.',
    }),
  ),
  nodeCpuUsagePercent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The average CPU usage spent by a node on this tablet over the start_time to end_time time range. The percentage is the amount of CPU used by the node to serve the tablet, from 0% (tablet was not interacted with) to 100% (the node spent all cycles serving the hot tablet).',
      readOnly: true,
    }),
  ),
  startKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tablet Start Key (inclusive).' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The start time of the hot tablet.',
      readOnly: true,
    }),
  ),
  tableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the table that contains the tablet. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`.',
    }),
  ),
}).annotate({
  description:
    'A tablet is a defined by a start and end key and is explained in https://cloud.google.com/bigtable/docs/overview#architecture and https://cloud.google.com/bigtable/docs/performance#optimization. A Hot tablet is a tablet that exhibits high average cpu usage during the time interval from start time to end time.',
})

export type HotTablet = Schema.Schema.Type<typeof HotTabletSchema>

export const ListAppProfilesResponseSchema = Schema.Struct({
  appProfiles: Schema.optionalKey(
    Schema.Array(AppProfileSchema).annotate({ description: 'The list of requested app profiles.' }),
  ),
  failedLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Locations from which AppProfile information could not be retrieved, due to an outage or some other transient condition. AppProfiles from these locations may be missing from `app_profiles`. Values are of the form `projects//locations/`',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set if not all app profiles could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for BigtableInstanceAdmin.ListAppProfiles.' })

export type ListAppProfilesResponse = Schema.Schema.Type<typeof ListAppProfilesResponseSchema>

export const ListBackupsResponseSchema = Schema.Struct({
  backups: Schema.optionalKey(
    Schema.Array(BackupSchema).annotate({ description: 'The list of matching backups.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`next_page_token` can be sent in a subsequent ListBackups call to fetch more of the matching backups.',
    }),
  ),
}).annotate({ description: 'The response for ListBackups.' })

export type ListBackupsResponse = Schema.Schema.Type<typeof ListBackupsResponseSchema>

export const ListClustersResponseSchema = Schema.Struct({
  clusters: Schema.optionalKey(
    Schema.Array(ClusterSchema).annotate({ description: 'The list of requested clusters.' }),
  ),
  failedLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Locations from which Cluster information could not be retrieved, due to an outage or some other transient condition. Clusters from these locations may be missing from `clusters`, or may only have partial information returned. Values are of the form `projects//locations/`',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'DEPRECATED: This field is unused and ignored.' }),
  ),
}).annotate({ description: 'Response message for BigtableInstanceAdmin.ListClusters.' })

export type ListClustersResponse = Schema.Schema.Type<typeof ListClustersResponseSchema>

export const ListHotTabletsResponseSchema = Schema.Struct({
  hotTablets: Schema.optionalKey(
    Schema.Array(HotTabletSchema).annotate({
      description:
        'List of hot tablets in the tables of the requested cluster that fall within the requested time range. Hot tablets are ordered by node cpu usage percent. If there are multiple hot tablets that correspond to the same tablet within a 15-minute interval, only the hot tablet with the highest node cpu usage will be included in the response.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set if not all hot tablets could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for BigtableInstanceAdmin.ListHotTablets.' })

export type ListHotTabletsResponse = Schema.Schema.Type<typeof ListHotTabletsResponseSchema>

export const ListInstancesResponseSchema = Schema.Struct({
  failedLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Locations from which Instance information could not be retrieved, due to an outage or some other transient condition. Instances whose Clusters are all in one of the failed locations may be missing from `instances`, and Instances with at least one Cluster in a failed location may only have partial information returned. Values are of the form `projects//locations/`',
    }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(InstanceSchema).annotate({ description: 'The list of requested instances.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'DEPRECATED: This field is unused and ignored.' }),
  ),
}).annotate({ description: 'Response message for BigtableInstanceAdmin.ListInstances.' })

export type ListInstancesResponse = Schema.Schema.Type<typeof ListInstancesResponseSchema>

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
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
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
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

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

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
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
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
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
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const ListTablesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set if not all tables could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
    }),
  ),
  tables: Schema.optionalKey(
    Schema.Array(TableSchema).annotate({
      description: 'The tables present in the requested instance.',
    }),
  ),
}).annotate({
  description: 'Response message for google.bigtable.admin.v2.BigtableTableAdmin.ListTables',
})

export type ListTablesResponse = Schema.Schema.Type<typeof ListTablesResponseSchema>

export const ModificationSchema = Schema.Struct({
  create: Schema.optionalKey(
    ColumnFamilySchema.annotate({
      description:
        'Create a new column family with the specified schema, or fail if one already exists with the given ID.',
    }),
  ),
  drop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Drop (delete) the column family with the given ID, or fail if no such family exists.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the column family to be modified.' }),
  ),
  update: Schema.optionalKey(
    ColumnFamilySchema.annotate({
      description:
        'Update an existing column family to the specified schema, or fail if no column family exists with the given ID.',
    }),
  ),
}).annotate({ description: 'A create, update, or delete of a particular column family.' })

export type Modification = Schema.Schema.Type<typeof ModificationSchema>

export const ModifyColumnFamiliesRequestSchema = Schema.Struct({
  modifications: Schema.optionalKey(
    Schema.Array(ModificationSchema).annotate({
      description:
        "Required. Modifications to be atomically applied to the specified table's families. Entries are applied in order, meaning that earlier modifications can be masked by later ones (in the case of repeated updates to the same family, for example).",
    }),
  ),
}).annotate({
  description:
    'Request message for google.bigtable.admin.v2.BigtableTableAdmin.ModifyColumnFamilies',
})

export type ModifyColumnFamiliesRequest = Schema.Schema.Type<
  typeof ModifyColumnFamiliesRequestSchema
>

export const OptimizeRestoredTableMetadataSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the restored table being optimized.' }),
  ),
  progress: Schema.optionalKey(
    OperationProgressSchema.annotate({
      description: 'The progress of the post-restore optimizations.',
    }),
  ),
}).annotate({
  description:
    'Metadata type for the long-running operation used to track the progress of optimizations performed on a newly restored table. This long-running operation is automatically created by the system after the successful completion of a table restore, and cannot be cancelled.',
})

export type OptimizeRestoredTableMetadata = Schema.Schema.Type<
  typeof OptimizeRestoredTableMetadataSchema
>

export const PartialUpdateClusterRequestSchema = Schema.Struct({
  cluster: Schema.optionalKey(
    ClusterSchema.annotate({
      description:
        'Required. The Cluster which contains the partial updates to be applied, subject to the update_mask.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The subset of Cluster fields which should be replaced.',
    }),
  ),
}).annotate({ description: 'Request message for BigtableInstanceAdmin.PartialUpdateCluster.' })

export type PartialUpdateClusterRequest = Schema.Schema.Type<
  typeof PartialUpdateClusterRequestSchema
>

export const PartialUpdateClusterMetadataSchema = Schema.Struct({
  finishTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the operation failed or was completed successfully.',
    }),
  ),
  originalRequest: Schema.optionalKey(
    PartialUpdateClusterRequestSchema.annotate({
      description: 'The original request for PartialUpdateCluster.',
    }),
  ),
  requestTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the original request was received.' }),
  ),
}).annotate({ description: 'The metadata for the Operation returned by PartialUpdateCluster.' })

export type PartialUpdateClusterMetadata = Schema.Schema.Type<
  typeof PartialUpdateClusterMetadataSchema
>

export const PartialUpdateInstanceRequestSchema = Schema.Struct({
  instance: Schema.optionalKey(
    InstanceSchema.annotate({
      description: 'Required. The Instance which will (partially) replace the current value.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The subset of Instance fields which should be replaced. Must be explicitly set.',
    }),
  ),
}).annotate({ description: 'Request message for BigtableInstanceAdmin.PartialUpdateInstance.' })

export type PartialUpdateInstanceRequest = Schema.Schema.Type<
  typeof PartialUpdateInstanceRequestSchema
>

export const PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const RestoreTableMetadataSchema = Schema.Struct({
  backupInfo: Schema.optionalKey(BackupInfoSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the table being created and restored to.' }),
  ),
  optimizeTableOperationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If exists, the name of the long-running operation that will be used to track the post-restore optimization process to optimize the performance of the restored table. The metadata type of the long-running operation is OptimizeRestoreTableMetadata. The response type is Empty. This long-running operation may be automatically created by the system if applicable after the RestoreTable long-running operation completes successfully. This operation may not be created if the table is already optimized or the restore was not successful.',
    }),
  ),
  progress: Schema.optionalKey(
    OperationProgressSchema.annotate({
      description: 'The progress of the RestoreTable operation.',
    }),
  ),
  sourceType: Schema.optionalKey(
    Schema.Literals(['RESTORE_SOURCE_TYPE_UNSPECIFIED', 'BACKUP']).annotate({
      description: 'The type of the restore source.',
    }),
  ),
}).annotate({
  description: 'Metadata type for the long-running operation returned by RestoreTable.',
})

export type RestoreTableMetadata = Schema.Schema.Type<typeof RestoreTableMetadataSchema>

export const RestoreTableRequestSchema = Schema.Struct({
  backup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the backup from which to restore. Values are of the form `projects//instances//clusters//backups/`.',
    }),
  ),
  tableId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The id of the table to create and restore to. This table must not already exist. The `table_id` appended to `parent` forms the full table name of the form `projects//instances//tables/`.',
    }),
  ),
}).annotate({ description: 'The request for RestoreTable.' })

export type RestoreTableRequest = Schema.Schema.Type<typeof RestoreTableRequestSchema>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const UndeleteTableMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, the time at which this operation finished or was cancelled.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the table being restored.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which this operation started.' }),
  ),
}).annotate({
  description:
    'Metadata type for the operation returned by google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable.',
})

export type UndeleteTableMetadata = Schema.Schema.Type<typeof UndeleteTableMetadataSchema>

export const UndeleteTableRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable',
})

export type UndeleteTableRequest = Schema.Schema.Type<typeof UndeleteTableRequestSchema>

export const UpdateAppProfileMetadataSchema = Schema.Struct({}).annotate({
  description: 'The metadata for the Operation returned by UpdateAppProfile.',
})

export type UpdateAppProfileMetadata = Schema.Schema.Type<typeof UpdateAppProfileMetadataSchema>

export const UpdateClusterMetadataSchema = Schema.Struct({
  finishTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the operation failed or was completed successfully.',
    }),
  ),
  originalRequest: Schema.optionalKey(
    ClusterSchema.annotate({
      description: 'The request that prompted the initiation of this UpdateCluster operation.',
    }),
  ),
  requestTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the original request was received.' }),
  ),
}).annotate({ description: 'The metadata for the Operation returned by UpdateCluster.' })

export type UpdateClusterMetadata = Schema.Schema.Type<typeof UpdateClusterMetadataSchema>

export const UpdateInstanceMetadataSchema = Schema.Struct({
  finishTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the operation failed or was completed successfully.',
    }),
  ),
  originalRequest: Schema.optionalKey(
    PartialUpdateInstanceRequestSchema.annotate({
      description: 'The request that prompted the initiation of this UpdateInstance operation.',
    }),
  ),
  requestTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the original request was received.' }),
  ),
}).annotate({ description: 'The metadata for the Operation returned by UpdateInstance.' })

export type UpdateInstanceMetadata = Schema.Schema.Type<typeof UpdateInstanceMetadataSchema>

export const UpdateTableMetadataSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, the time at which this operation finished or was canceled.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the table being updated.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which this operation started.' }),
  ),
}).annotate({ description: 'Metadata type for the operation returned by UpdateTable.' })

export type UpdateTableMetadata = Schema.Schema.Type<typeof UpdateTableMetadataSchema>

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
      view: Schema.optionalKey(
        Schema.Literals([
          'VIEW_UNSPECIFIED',
          'NAME_ONLY',
          'SCHEMA_VIEW',
          'REPLICATION_VIEW',
          'ENCRYPTION_VIEW',
          'STATS_VIEW',
          'FULL',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const putV2NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ClusterSchema),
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
      ignoreWarnings: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(TableSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2NameCheckConsistencyHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CheckConsistencyRequestSchema),
  response: Schema.toStandardSchemaV1(CheckConsistencyResponseSchema),
})

export const postV2NameDropRowRangeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(DropRowRangeRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2NameGenerateConsistencyTokenHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GenerateConsistencyTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateConsistencyTokenResponseSchema),
})

export const postV2NameModifyColumnFamiliesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ModifyColumnFamiliesRequestSchema),
  response: Schema.toStandardSchemaV1(TableSchema),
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
  json: Schema.toStandardSchemaV1(UndeleteTableRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentAppProfilesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListAppProfilesResponseSchema),
})

export const postV2ParentAppProfilesHandler = defineHandler({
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
      appProfileId: Schema.optionalKey(Schema.String),
      ignoreWarnings: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(AppProfileSchema),
  response: Schema.toStandardSchemaV1(AppProfileSchema),
})

export const getV2ParentBackupsHandler = defineHandler({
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListBackupsResponseSchema),
})

export const postV2ParentBackupsHandler = defineHandler({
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
      backupId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BackupSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2ParentBackupsCopyHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CopyBackupRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentClustersHandler = defineHandler({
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListClustersResponseSchema),
})

export const postV2ParentClustersHandler = defineHandler({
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
      clusterId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClusterSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentHotTabletsHandler = defineHandler({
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
      endTime: Schema.optionalKey(Schema.String),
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
      startTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListHotTabletsResponseSchema),
})

export const getV2ParentInstancesHandler = defineHandler({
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInstancesResponseSchema),
})

export const postV2ParentInstancesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentTablesHandler = defineHandler({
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
      view: Schema.optionalKey(
        Schema.Literals([
          'VIEW_UNSPECIFIED',
          'NAME_ONLY',
          'SCHEMA_VIEW',
          'REPLICATION_VIEW',
          'ENCRYPTION_VIEW',
          'STATS_VIEW',
          'FULL',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTablesResponseSchema),
})

export const postV2ParentTablesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateTableRequestSchema),
  response: Schema.toStandardSchemaV1(TableSchema),
})

export const postV2ParentTablesRestoreHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(RestoreTableRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})
