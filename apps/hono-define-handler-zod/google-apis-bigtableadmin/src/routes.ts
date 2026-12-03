import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MultiClusterRoutingUseAnySchema = z
  .object({
    clusterIds: z
      .array(z.string())
      .meta({
        description:
          'The set of clusters to route to. The order is ignored; clusters will be tried in order of distance. If left empty, all clusters are eligible.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Read/write requests are routed to the nearest cluster in the instance, and will fail over to the nearest cluster that is available in the event of transient errors or delays. Clusters in a region are considered equidistant. Choosing this option sacrifices read-your-writes consistency to improve availability.',
  })

export type MultiClusterRoutingUseAny = z.infer<typeof MultiClusterRoutingUseAnySchema>

export const SingleClusterRoutingSchema = z
  .object({
    allowTransactionalWrites: z
      .boolean()
      .meta({
        description:
          'Whether or not `CheckAndMutateRow` and `ReadModifyWriteRow` requests are allowed by this app profile. It is unsafe to send these requests to the same table/row/column in multiple clusters.',
      })
      .exactOptional(),
    clusterId: z
      .string()
      .meta({ description: 'The cluster to which read/write requests should be routed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Unconditionally routes all read/write requests to a specific cluster. This option preserves read-your-writes consistency but does not improve availability.',
  })

export type SingleClusterRouting = z.infer<typeof SingleClusterRoutingSchema>

export const AppProfileSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Long form description of the use case for this AppProfile.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Strongly validated etag for optimistic concurrency control. Preserve the value returned from `GetAppProfile` when calling `UpdateAppProfile` to fail the request if there has been a modification in the mean time. The `update_mask` of the request need not include `etag` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.',
      })
      .exactOptional(),
    multiClusterRoutingUseAny: MultiClusterRoutingUseAnySchema.meta({
      description: 'Use a multi-cluster routing policy.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name of the app profile. Values are of the form `projects/{project}/instances/{instance}/appProfiles/_a-zA-Z0-9*`.',
      })
      .exactOptional(),
    singleClusterRouting: SingleClusterRoutingSchema.meta({
      description: 'Use a single-cluster routing policy.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A configuration object describing how Cloud Bigtable should treat traffic from a particular end user application.',
  })

export type AppProfile = z.infer<typeof AppProfileSchema>

export const AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type AuditLogConfig = z.infer<typeof AuditLogConfigSchema>

export const AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type AuditConfig = z.infer<typeof AuditConfigSchema>

export const AutoscalingLimitsSchema = z
  .object({
    maxServeNodes: z
      .int32()
      .meta({ description: 'Required. Maximum number of nodes to scale up to.' })
      .exactOptional(),
    minServeNodes: z
      .int32()
      .meta({ description: 'Required. Minimum number of nodes to scale down to.' })
      .exactOptional(),
  })
  .meta({ description: 'Limits for the number of nodes a Cluster can autoscale up/down to.' })

export type AutoscalingLimits = z.infer<typeof AutoscalingLimitsSchema>

export const AutoscalingTargetsSchema = z
  .object({
    cpuUtilizationPercent: z
      .int32()
      .meta({
        description:
          'The cpu utilization that the Autoscaler should be trying to achieve. This number is on a scale from 0 (no utilization) to 100 (total utilization), and is limited between 10 and 80, otherwise it will return INVALID_ARGUMENT error.',
      })
      .exactOptional(),
    storageUtilizationGibPerNode: z
      .int32()
      .meta({
        description:
          'The storage utilization that the Autoscaler should be trying to achieve. This number is limited between 2560 (2.5TiB) and 5120 (5TiB) for a SSD cluster and between 8192 (8TiB) and 16384 (16TiB) for an HDD cluster, otherwise it will return INVALID_ARGUMENT error. If this value is set to 0, it will be treated as if it were set to the default value: 2560 for SSD, 8192 for HDD.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The Autoscaling targets for a Cluster. These determine the recommended nodes.',
  })

export type AutoscalingTargets = z.infer<typeof AutoscalingTargetsSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const EncryptionInfoSchema = z
  .object({
    encryptionStatus: StatusSchema.meta({
      description:
        'Output only. The status of encrypt/decrypt calls on underlying data for this resource. Regardless of status, the existing data is always encrypted at rest.',
      readOnly: true,
    }).exactOptional(),
    encryptionType: z
      .enum([
        'ENCRYPTION_TYPE_UNSPECIFIED',
        'GOOGLE_DEFAULT_ENCRYPTION',
        'CUSTOMER_MANAGED_ENCRYPTION',
      ])
      .meta({
        description: 'Output only. The type of encryption used to protect this resource.',
        readOnly: true,
      })
      .exactOptional(),
    kmsKeyVersion: z
      .string()
      .meta({
        description:
          'Output only. The version of the Cloud KMS key specified in the parent cluster that is in use for the data underlying this table.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Encryption information for a given resource. If this resource is protected with customer managed encryption, the in-use Cloud Key Management Service (Cloud KMS) key version is specified along with its status.',
  })

export type EncryptionInfo = z.infer<typeof EncryptionInfoSchema>

export const BackupSchema = z
  .object({
    encryptionInfo: EncryptionInfoSchema.meta({
      description: 'Output only. The encryption information for the backup.',
      readOnly: true,
    }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. `end_time` is the time that the backup was finished. The row data in the backup will be no newer than this timestamp.',
        readOnly: true,
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Required. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A globally unique identifier for the backup which cannot be changed. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/ backups/_a-zA-Z0-9*` The final segment of the name must be between 1 and 50 characters in length. The backup is stored in the cluster identified by the prefix of the backup name of the form `projects/{project}/instances/{instance}/clusters/{cluster}`.',
      })
      .exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'Output only. Size of the backup in bytes.', readOnly: true })
      .exactOptional(),
    sourceBackup: z
      .string()
      .meta({
        description:
          'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
        readOnly: true,
      })
      .exactOptional(),
    sourceTable: z
      .string()
      .meta({
        description:
          'Required. Immutable. Name of the table from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects/{project}/instances/{instance}/tables/{source_table}`.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Output only. `start_time` is the time that the backup was started (i.e. approximately the time the CreateBackup request is received). The row data in this backup will be no older than this timestamp.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY'])
      .meta({ description: 'Output only. The current state of the backup.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A backup of a Cloud Bigtable table.' })

export type Backup = z.infer<typeof BackupSchema>

export const BackupInfoSchema = z
  .object({
    backup: z
      .string()
      .meta({ description: 'Output only. Name of the backup.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. This time that the backup was finished. Row data in the backup will be no newer than this timestamp.',
        readOnly: true,
      })
      .exactOptional(),
    sourceBackup: z
      .string()
      .meta({
        description:
          'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
        readOnly: true,
      })
      .exactOptional(),
    sourceTable: z
      .string()
      .meta({
        description: 'Output only. Name of the table the backup was created from.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Output only. The time that the backup was started. Row data in the backup will be no older than this timestamp.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a backup.' })

export type BackupInfo = z.infer<typeof BackupInfoSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const CheckConsistencyRequestSchema = z
  .object({
    consistencyToken: z
      .string()
      .meta({
        description: 'Required. The token created using GenerateConsistencyToken for the Table.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency',
  })

export type CheckConsistencyRequest = z.infer<typeof CheckConsistencyRequestSchema>

export const CheckConsistencyResponseSchema = z
  .object({
    consistent: z
      .boolean()
      .meta({
        description:
          'True only if the token is consistent. A token is consistent if replication has caught up with the restrictions specified in the request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency',
  })

export type CheckConsistencyResponse = z.infer<typeof CheckConsistencyResponseSchema>

export const ClusterAutoscalingConfigSchema = z
  .object({
    autoscalingLimits: AutoscalingLimitsSchema.meta({
      description: 'Required. Autoscaling limits for this cluster.',
    }).exactOptional(),
    autoscalingTargets: AutoscalingTargetsSchema.meta({
      description: 'Required. Autoscaling targets for this cluster.',
    }).exactOptional(),
  })
  .meta({ description: 'Autoscaling config for a cluster.' })

export type ClusterAutoscalingConfig = z.infer<typeof ClusterAutoscalingConfigSchema>

export const ClusterConfigSchema = z
  .object({
    clusterAutoscalingConfig: ClusterAutoscalingConfigSchema.meta({
      description: 'Autoscaling configuration for this cluster.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for a cluster.' })

export type ClusterConfig = z.infer<typeof ClusterConfigSchema>

export const EncryptionConfigSchema = z
  .object({
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Describes the Cloud KMS encryption key that will be used to protect the destination Bigtable cluster. The requirements for this key are: 1) The Cloud Bigtable service account associated with the project that contains this cluster must be granted the `cloudkms.cryptoKeyEncrypterDecrypter` role on the CMEK key. 2) Only regional keys can be used and the region of the CMEK key must match the region of the cluster. Values are of the form `projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}`',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Cloud Key Management Service (Cloud KMS) settings for a CMEK-protected cluster.',
  })

export type EncryptionConfig = z.infer<typeof EncryptionConfigSchema>

export const ClusterSchema = z
  .object({
    clusterConfig: ClusterConfigSchema.meta({
      description: 'Configuration for this cluster.',
    }).exactOptional(),
    defaultStorageType: z
      .enum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'])
      .meta({
        description:
          "Immutable. The type of storage used by this cluster to serve its parent instance's tables, unless explicitly overridden.",
      })
      .exactOptional(),
    encryptionConfig: EncryptionConfigSchema.meta({
      description: 'Immutable. The encryption configuration for CMEK-protected clusters.',
    }).exactOptional(),
    location: z
      .string()
      .meta({
        description:
          "Immutable. The location where this cluster's nodes and storage reside. For best performance, clients should be located as close as possible to this cluster. Currently only zones are supported, so values should be of the form `projects/{project}/locations/{zone}`.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name of the cluster. Values are of the form `projects/{project}/instances/{instance}/clusters/a-z*`.',
      })
      .exactOptional(),
    serveNodes: z
      .int32()
      .meta({
        description:
          'The number of nodes allocated to this cluster. More nodes enable higher throughput and more consistent performance.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_NOT_KNOWN', 'READY', 'CREATING', 'RESIZING', 'DISABLED'])
      .meta({ description: 'Output only. The current state of the cluster.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A resizable group of nodes in a particular cloud location, capable of serving all Tables in the parent Instance.',
  })

export type Cluster = z.infer<typeof ClusterSchema>

export const ClusterStateSchema = z
  .object({
    encryptionInfo: z
      .array(EncryptionInfoSchema)
      .meta({
        description:
          'Output only. The encryption information for the table in this cluster. If the encryption key protecting this resource is customer managed, then its version can be rotated in Cloud Key Management Service (Cloud KMS). The primary version of the key and its status will be reflected here when changes propagate from Cloud KMS.',
        readOnly: true,
      })
      .exactOptional(),
    replicationState: z
      .enum([
        'STATE_NOT_KNOWN',
        'INITIALIZING',
        'PLANNED_MAINTENANCE',
        'UNPLANNED_MAINTENANCE',
        'READY',
        'READY_OPTIMIZING',
      ])
      .meta({
        description: 'Output only. The state of replication for the table in this cluster.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "The state of a table's data in a particular cluster." })

export type ClusterState = z.infer<typeof ClusterStateSchema>

type GcRuleType = {
  intersection?: z.infer<typeof IntersectionSchema>
  maxAge?: string
  maxNumVersions?: number
  union?: z.infer<typeof UnionSchema>
}

export const GcRuleSchema: z.ZodType<GcRuleType> = z
  .object({
    intersection: z
      .lazy(() => IntersectionSchema)
      .meta({ description: 'Delete cells that would be deleted by every nested rule.' })
      .exactOptional(),
    maxAge: z
      .string()
      .meta({
        description:
          'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
      })
      .exactOptional(),
    maxNumVersions: z
      .int32()
      .meta({ description: 'Delete all cells in a column except the most recent N.' })
      .exactOptional(),
    union: z
      .lazy(() => UnionSchema)
      .meta({ description: 'Delete cells that would be deleted by any nested rule.' })
      .exactOptional(),
  })
  .meta({ description: 'Rule for determining which cells to delete during garbage collection.' })

export type GcRule = z.infer<typeof GcRuleSchema>

type IntersectionType = { rules?: z.infer<typeof GcRuleSchema>[] }

export const IntersectionSchema: z.ZodType<IntersectionType> = z
  .object({
    rules: z
      .array(z.lazy(() => GcRuleSchema))
      .meta({
        description: 'Only delete cells which would be deleted by every element of `rules`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A GcRule which deletes cells matching all of the given rules.' })

export type Intersection = z.infer<typeof IntersectionSchema>

type UnionType = { rules?: z.infer<typeof GcRuleSchema>[] }

export const UnionSchema: z.ZodType<UnionType> = z
  .object({
    rules: z
      .array(z.lazy(() => GcRuleSchema))
      .meta({ description: 'Delete cells which would be deleted by any element of `rules`.' })
      .exactOptional(),
  })
  .meta({ description: 'A GcRule which deletes cells matching any of the given rules.' })

export type Union = z.infer<typeof UnionSchema>

export const ColumnFamilyStatsSchema = z
  .object({
    averageCellsPerColumn: z
      .number()
      .meta({
        description:
          'How many cells are present per column qualifier in this column family, averaged over all rows containing any column in the column family. e.g. For column family "family" in a table with 3 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (3 cells / 1 column in "family") * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (8 cells / 2 columns in "family") * A row with 3 cells in "other:col" (0 columns in "family", "family" not present) would report (3 + 8 + 0)/(1 + 2 + 0) = 3.66 in this field.',
      })
      .exactOptional(),
    averageColumnsPerRow: z
      .number()
      .meta({
        description:
          'How many column qualifiers are present in this column family, averaged over all rows in the table. e.g. For column family "family" in a table with 3 rows: * A row with cells in "family:col" and "other:col" (1 column in "family") * A row with cells in "family:col", "family:other_col", and "other:data" (2 columns in "family") * A row with cells in "other:col" (0 columns in "family", "family" not present) would report (1 + 2 + 0)/3 = 1.5 in this field.',
      })
      .exactOptional(),
    logicalDataBytes: z
      .string()
      .meta({
        description:
          'How much space the data in the column family occupies. This is roughly how many bytes would be needed to read the contents of the entire column family (e.g. by streaming all contents out).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Approximate statistics related to a single column family within a table. This information may change rapidly, interpreting these values at a point in time may already preset out-of-date information. Everything below is approximate, unless otherwise specified.',
  })

export type ColumnFamilyStats = z.infer<typeof ColumnFamilyStatsSchema>

export const ColumnFamilySchema = z
  .object({
    gcRule: GcRuleSchema.meta({
      description:
        "Garbage collection rule specified as a protobuf. Must serialize to at most 500 bytes. NOTE: Garbage collection executes opportunistically in the background, and so it's possible for reads to return a cell even if it matches the active GC expression for its family.",
    }).exactOptional(),
    stats: ColumnFamilyStatsSchema.meta({
      description:
        'Only available with STATS_VIEW, this includes summary statistics about column family contents. For statistics over an entire table, see TableStats above.',
    }).exactOptional(),
  })
  .meta({ description: 'A set of columns within a table which share a common configuration.' })

export type ColumnFamily = z.infer<typeof ColumnFamilySchema>

export const OperationProgressSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'If set, the time at which this operation failed or was completed successfully.',
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description: 'Percent completion of the operation. Values are between 0 and 100 inclusive.',
      })
      .exactOptional(),
    startTime: z.string().meta({ description: 'Time the request was received.' }).exactOptional(),
  })
  .meta({
    description:
      'Encapsulates progress related information for a Cloud Bigtable long running operation.',
  })

export type OperationProgress = z.infer<typeof OperationProgressSchema>

export const CopyBackupMetadataSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the backup being created through the copy operation. Values are of the form `projects//instances//clusters//backups/`.',
      })
      .exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'The progress of the CopyBackup operation.',
    }).exactOptional(),
    sourceBackupInfo: BackupInfoSchema.meta({
      description: 'Information about the source backup that is being copied from.',
    }).exactOptional(),
  })
  .meta({
    description: 'Metadata type for the google.longrunning.Operation returned by CopyBackup.',
  })

export type CopyBackupMetadata = z.infer<typeof CopyBackupMetadataSchema>

export const CopyBackupRequestSchema = z
  .object({
    backupId: z
      .string()
      .meta({
        description:
          'Required. The id of the new backup. The `backup_id` along with `parent` are combined as {parent}/backups/{backup_id} to create the full backup name, of the form: `projects/{project}/instances/{instance}/clusters/{cluster}/backups/{backup_id}`. This string must be between 1 and 50 characters in length and match the regex _a-zA-Z0-9*.',
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Required. Required. The expiration time of the copied backup with microsecond granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
      })
      .exactOptional(),
    sourceBackup: z
      .string()
      .meta({
        description:
          'Required. The source backup to be copied from. The source backup needs to be in READY state for it to be copied. Copying a copied backup is not allowed. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//clusters//backups/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for CopyBackup.' })

export type CopyBackupRequest = z.infer<typeof CopyBackupRequestSchema>

export const CreateBackupMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'If set, the time at which this operation finished or was cancelled.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the backup being created.' }).exactOptional(),
    sourceTable: z
      .string()
      .meta({ description: 'The name of the table the backup is created from.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which this operation started.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by CreateBackup.' })

export type CreateBackupMetadata = z.infer<typeof CreateBackupMetadataSchema>

export const CreateClusterRequestSchema = z
  .object({
    cluster: ClusterSchema.meta({
      description:
        'Required. The cluster to be created. Fields marked `OutputOnly` must be left blank.',
    }).exactOptional(),
    clusterId: z
      .string()
      .meta({
        description:
          'Required. The ID to be used when referring to the new cluster within its instance, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Required. The unique name of the instance in which to create the new cluster. Values are of the form `projects/{project}/instances/{instance}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BigtableInstanceAdmin.CreateCluster.' })

export type CreateClusterRequest = z.infer<typeof CreateClusterRequestSchema>

export const TableProgressSchema = z
  .object({
    estimatedCopiedBytes: z
      .string()
      .meta({
        description:
          "Estimate of the number of bytes copied so far for this table. This will eventually reach 'estimated_size_bytes' unless the table copy is CANCELLED.",
      })
      .exactOptional(),
    estimatedSizeBytes: z
      .string()
      .meta({ description: 'Estimate of the size of the table to be copied.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'COPYING', 'COMPLETED', 'CANCELLED'])
      .exactOptional(),
  })
  .meta({ description: "Progress info for copying a table's data to the new cluster." })

export type TableProgress = z.infer<typeof TableProgressSchema>

export const CreateClusterMetadataSchema = z
  .object({
    finishTime: z
      .string()
      .meta({
        description: 'The time at which the operation failed or was completed successfully.',
      })
      .exactOptional(),
    originalRequest: CreateClusterRequestSchema.meta({
      description: 'The request that prompted the initiation of this CreateCluster operation.',
    }).exactOptional(),
    requestTime: z
      .string()
      .meta({ description: 'The time at which the original request was received.' })
      .exactOptional(),
    tables: z
      .record(z.string(), TableProgressSchema)
      .meta({
        description:
          "Keys: the full `name` of each table that existed in the instance when CreateCluster was first called, i.e. `projects//instances//tables/`. Any table added to the instance by a later API call will be created in the new cluster by that API call, not this one. Values: information on how much of a table's data has been copied to the newly-created cluster so far.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The metadata for the Operation returned by CreateCluster.' })

export type CreateClusterMetadata = z.infer<typeof CreateClusterMetadataSchema>

export const InstanceSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. A commit timestamp representing when this Instance was created. For instances created before this field was added (August 2021), this value is `seconds: 0, nanos: 1`.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The descriptive name for this instance as it appears in UIs. Can be changed at any time, but should be kept globally unique to avoid confusion.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. They can be used to filter resources and aggregate metrics. * Label keys must be between 1 and 63 characters long and must conform to the regular expression: `\\p{Ll}\\p{Lo}{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression: `[\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}`. * No more than 64 labels can be associated with a given resource. * Keys and values must both be under 128 bytes.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name of the instance. Values are of the form `projects/{project}/instances/a-z+[a-z0-9]`.',
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_NOT_KNOWN', 'READY', 'CREATING'])
      .meta({ description: 'Output only. The current state of the instance.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'PRODUCTION', 'DEVELOPMENT'])
      .meta({ description: 'The type of the instance. Defaults to `PRODUCTION`.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of Bigtable Tables and the resources that serve them. All tables in an instance are served from all Clusters in the instance.',
  })

export type Instance = z.infer<typeof InstanceSchema>

export const CreateInstanceRequestSchema = z
  .object({
    clusters: z
      .record(z.string(), ClusterSchema)
      .meta({
        description:
          'Required. The clusters to be created within the instance, mapped by desired cluster ID, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`. Fields marked `OutputOnly` must be left blank.',
      })
      .exactOptional(),
    instance: InstanceSchema.meta({
      description:
        'Required. The instance to create. Fields marked `OutputOnly` must be left blank.',
    }).exactOptional(),
    instanceId: z
      .string()
      .meta({
        description:
          'Required. The ID to be used when referring to the new instance within its project, e.g., just `myinstance` rather than `projects/myproject/instances/myinstance`.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'Required. The unique name of the project in which to create the new instance. Values are of the form `projects/{project}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BigtableInstanceAdmin.CreateInstance.' })

export type CreateInstanceRequest = z.infer<typeof CreateInstanceRequestSchema>

export const CreateInstanceMetadataSchema = z
  .object({
    finishTime: z
      .string()
      .meta({
        description: 'The time at which the operation failed or was completed successfully.',
      })
      .exactOptional(),
    originalRequest: CreateInstanceRequestSchema.meta({
      description: 'The request that prompted the initiation of this CreateInstance operation.',
    }).exactOptional(),
    requestTime: z
      .string()
      .meta({ description: 'The time at which the original request was received.' })
      .exactOptional(),
  })
  .meta({ description: 'The metadata for the Operation returned by CreateInstance.' })

export type CreateInstanceMetadata = z.infer<typeof CreateInstanceMetadataSchema>

export const SplitSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'Row key to use as an initial tablet boundary.' })
      .exactOptional(),
  })
  .meta({ description: 'An initial split point for a newly created table.' })

export type Split = z.infer<typeof SplitSchema>

export const RestoreInfoSchema = z
  .object({
    backupInfo: BackupInfoSchema.meta({
      description:
        'Information about the backup used to restore the table. The backup may no longer exist.',
    }).exactOptional(),
    sourceType: z
      .enum(['RESTORE_SOURCE_TYPE_UNSPECIFIED', 'BACKUP'])
      .meta({ description: 'The type of the restore source.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a table restore.' })

export type RestoreInfo = z.infer<typeof RestoreInfoSchema>

export const TableStatsSchema = z
  .object({
    averageCellsPerColumn: z
      .number()
      .meta({
        description:
          'How many cells are present per column (column family, column qualifier) combinations, averaged over all columns in all rows in the table. e.g. A table with 2 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (4 cells / 2 columns) * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (15 cells / 3 columns) would report (4 + 15)/(2 + 3) = 3.8 in this field.',
      })
      .exactOptional(),
    averageColumnsPerRow: z
      .number()
      .meta({
        description:
          'How many (column family, column qualifier) combinations are present per row in the table, averaged over all rows in the table. e.g. A table with 2 rows: * A row with cells in "family:col" and "other:col" (2 distinct columns) * A row with cells in "family:col", "family:other_col", and "other:data" (3 distinct columns) would report (2 + 3)/2 = 2.5 in this field.',
      })
      .exactOptional(),
    logicalDataBytes: z
      .string()
      .meta({
        description:
          'This is roughly how many bytes would be needed to read the entire table (e.g. by streaming all contents out).',
      })
      .exactOptional(),
    rowCount: z.string().meta({ description: 'How many rows are in the table.' }).exactOptional(),
  })
  .meta({
    description:
      'Approximate statistics related to a table. These statistics are calculated infrequently, while simultaneously, data in the table can change rapidly. Thus the values reported here (e.g. row count) are very likely out-of date, even the instant they are received in this API. Thus, only treat these values as approximate. IMPORTANT: Everything below is approximate, unless otherwise specified.',
  })

export type TableStats = z.infer<typeof TableStatsSchema>

export const TableSchema = z
  .object({
    clusterStates: z
      .record(z.string(), ClusterStateSchema)
      .meta({
        description:
          'Output only. Map from cluster ID to per-cluster table state. If it could not be determined whether or not the table has data in a particular cluster (for example, if its zone is unavailable), then there will be an entry for the cluster with UNKNOWN `replication_status`. Views: `REPLICATION_VIEW`, `ENCRYPTION_VIEW`, `FULL`',
        readOnly: true,
      })
      .exactOptional(),
    columnFamilies: z
      .record(z.string(), ColumnFamilySchema)
      .meta({
        description:
          'The column families configured for this table, mapped by column family ID. Views: `SCHEMA_VIEW`, `STATS_VIEW`, `FULL`',
      })
      .exactOptional(),
    deletionProtection: z
      .boolean()
      .meta({
        description:
          'Set to true to make the table protected against data loss. i.e. deleting the following resources through Admin APIs are prohibited: * The table. * The column families in the table. * The instance containing the table. Note one can still delete the data stored in the table through Data APIs.',
      })
      .exactOptional(),
    granularity: z
      .enum(['TIMESTAMP_GRANULARITY_UNSPECIFIED', 'MILLIS'])
      .meta({
        description:
          'Immutable. The granularity (i.e. `MILLIS`) at which timestamps are stored in this table. Timestamps not matching the granularity will be rejected. If unspecified at creation time, the value will be set to `MILLIS`. Views: `SCHEMA_VIEW`, `FULL`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name of the table. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`. Views: `NAME_ONLY`, `SCHEMA_VIEW`, `REPLICATION_VIEW`, `STATS_VIEW`, `FULL`',
      })
      .exactOptional(),
    restoreInfo: RestoreInfoSchema.meta({
      description:
        'Output only. If this table was restored from another data source (e.g. a backup), this field will be populated with information about the restore.',
      readOnly: true,
    }).exactOptional(),
    stats: TableStatsSchema.meta({
      description:
        'Only available with STATS_VIEW, this includes summary statistics about the entire table contents. For statistics about a specific column family, see ColumnFamilyStats in the mapped ColumnFamily collection above.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A collection of user data indexed by row, column, and timestamp. Each table is served using the resources of its parent cluster.',
  })

export type Table = z.infer<typeof TableSchema>

export const CreateTableRequestSchema = z
  .object({
    initialSplits: z
      .array(SplitSchema)
      .meta({
        description:
          'The optional list of row keys that will be used to initially split the table into several tablets (tablets are similar to HBase regions). Given two split keys, `s1` and `s2`, three tablets will be created, spanning the key ranges: `[, s1), [s1, s2), [s2, )`. Example: * Row keys := `["a", "apple", "custom", "customer_1", "customer_2",` `"other", "zz"]` * initial_split_keys := `["apple", "customer_1", "customer_2", "other"]` * Key assignment: - Tablet 1 `[, apple) => {"a"}.` - Tablet 2 `[apple, customer_1) => {"apple", "custom"}.` - Tablet 3 `[customer_1, customer_2) => {"customer_1"}.` - Tablet 4 `[customer_2, other) => {"customer_2"}.` - Tablet 5 `[other, ) => {"other", "zz"}.`',
      })
      .exactOptional(),
    table: TableSchema.meta({ description: 'Required. The Table to create.' }).exactOptional(),
    tableId: z
      .string()
      .meta({
        description:
          'Required. The name by which the new table should be referred to within the parent instance, e.g., `foobar` rather than `{parent}/tables/foobar`. Maximum 50 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.CreateTable',
  })

export type CreateTableRequest = z.infer<typeof CreateTableRequestSchema>

export const DropRowRangeRequestSchema = z
  .object({
    deleteAllDataFromTable: z
      .boolean()
      .meta({ description: 'Delete all rows in the table. Setting this to false is a no-op.' })
      .exactOptional(),
    rowKeyPrefix: z
      .string()
      .meta({
        description:
          'Delete all rows that start with this row key prefix. Prefix cannot be zero length.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.DropRowRange',
  })

export type DropRowRangeRequest = z.infer<typeof DropRowRangeRequestSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GenerateConsistencyTokenRequestSchema = z
  .object({})
  .meta({
    description:
      'Request message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
  })

export type GenerateConsistencyTokenRequest = z.infer<typeof GenerateConsistencyTokenRequestSchema>

export const GenerateConsistencyTokenResponseSchema = z
  .object({
    consistencyToken: z
      .string()
      .meta({ description: 'The generated consistency token.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
  })

export type GenerateConsistencyTokenResponse = z.infer<
  typeof GenerateConsistencyTokenResponseSchema
>

export const GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = z.infer<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = z
  .object({
    options: GetPolicyOptionsSchema.meta({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = z.infer<typeof GetIamPolicyRequestSchema>

export const HotTabletSchema = z
  .object({
    endKey: z.string().meta({ description: 'Tablet End Key (inclusive).' }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. The end time of the hot tablet.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name of the hot tablet. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/hotTablets/[a-zA-Z0-9_-]*`.',
      })
      .exactOptional(),
    nodeCpuUsagePercent: z
      .float32()
      .meta({
        description:
          'Output only. The average CPU usage spent by a node on this tablet over the start_time to end_time time range. The percentage is the amount of CPU used by the node to serve the tablet, from 0% (tablet was not interacted with) to 100% (the node spent all cycles serving the hot tablet).',
        readOnly: true,
      })
      .exactOptional(),
    startKey: z.string().meta({ description: 'Tablet Start Key (inclusive).' }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. The start time of the hot tablet.', readOnly: true })
      .exactOptional(),
    tableName: z
      .string()
      .meta({
        description:
          'Name of the table that contains the tablet. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A tablet is a defined by a start and end key and is explained in https://cloud.google.com/bigtable/docs/overview#architecture and https://cloud.google.com/bigtable/docs/performance#optimization. A Hot tablet is a tablet that exhibits high average cpu usage during the time interval from start time to end time.',
  })

export type HotTablet = z.infer<typeof HotTabletSchema>

export const ListAppProfilesResponseSchema = z
  .object({
    appProfiles: z
      .array(AppProfileSchema)
      .meta({ description: 'The list of requested app profiles.' })
      .exactOptional(),
    failedLocations: z
      .array(z.string())
      .meta({
        description:
          'Locations from which AppProfile information could not be retrieved, due to an outage or some other transient condition. AppProfiles from these locations may be missing from `app_profiles`. Values are of the form `projects//locations/`',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Set if not all app profiles could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BigtableInstanceAdmin.ListAppProfiles.' })

export type ListAppProfilesResponse = z.infer<typeof ListAppProfilesResponseSchema>

export const ListBackupsResponseSchema = z
  .object({
    backups: z
      .array(BackupSchema)
      .meta({ description: 'The list of matching backups.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListBackups call to fetch more of the matching backups.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListBackups.' })

export type ListBackupsResponse = z.infer<typeof ListBackupsResponseSchema>

export const ListClustersResponseSchema = z
  .object({
    clusters: z
      .array(ClusterSchema)
      .meta({ description: 'The list of requested clusters.' })
      .exactOptional(),
    failedLocations: z
      .array(z.string())
      .meta({
        description:
          'Locations from which Cluster information could not be retrieved, due to an outage or some other transient condition. Clusters from these locations may be missing from `clusters`, or may only have partial information returned. Values are of the form `projects//locations/`',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'DEPRECATED: This field is unused and ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BigtableInstanceAdmin.ListClusters.' })

export type ListClustersResponse = z.infer<typeof ListClustersResponseSchema>

export const ListHotTabletsResponseSchema = z
  .object({
    hotTablets: z
      .array(HotTabletSchema)
      .meta({
        description:
          'List of hot tablets in the tables of the requested cluster that fall within the requested time range. Hot tablets are ordered by node cpu usage percent. If there are multiple hot tablets that correspond to the same tablet within a 15-minute interval, only the hot tablet with the highest node cpu usage will be included in the response.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Set if not all hot tablets could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BigtableInstanceAdmin.ListHotTablets.' })

export type ListHotTabletsResponse = z.infer<typeof ListHotTabletsResponseSchema>

export const ListInstancesResponseSchema = z
  .object({
    failedLocations: z
      .array(z.string())
      .meta({
        description:
          'Locations from which Instance information could not be retrieved, due to an outage or some other transient condition. Instances whose Clusters are all in one of the failed locations may be missing from `instances`, and Instances with at least one Cluster in a failed location may only have partial information returned. Values are of the form `projects//locations/`',
      })
      .exactOptional(),
    instances: z
      .array(InstanceSchema)
      .meta({ description: 'The list of requested instances.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'DEPRECATED: This field is unused and ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BigtableInstanceAdmin.ListInstances.' })

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const ListTablesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Set if not all tables could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
      })
      .exactOptional(),
    tables: z
      .array(TableSchema)
      .meta({ description: 'The tables present in the requested instance.' })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for google.bigtable.admin.v2.BigtableTableAdmin.ListTables',
  })

export type ListTablesResponse = z.infer<typeof ListTablesResponseSchema>

export const ModificationSchema = z
  .object({
    create: ColumnFamilySchema.meta({
      description:
        'Create a new column family with the specified schema, or fail if one already exists with the given ID.',
    }).exactOptional(),
    drop: z
      .boolean()
      .meta({
        description:
          'Drop (delete) the column family with the given ID, or fail if no such family exists.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the column family to be modified.' })
      .exactOptional(),
    update: ColumnFamilySchema.meta({
      description:
        'Update an existing column family to the specified schema, or fail if no column family exists with the given ID.',
    }).exactOptional(),
  })
  .meta({ description: 'A create, update, or delete of a particular column family.' })

export type Modification = z.infer<typeof ModificationSchema>

export const ModifyColumnFamiliesRequestSchema = z
  .object({
    modifications: z
      .array(ModificationSchema)
      .meta({
        description:
          "Required. Modifications to be atomically applied to the specified table's families. Entries are applied in order, meaning that earlier modifications can be masked by later ones (in the case of repeated updates to the same family, for example).",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request message for google.bigtable.admin.v2.BigtableTableAdmin.ModifyColumnFamilies',
  })

export type ModifyColumnFamiliesRequest = z.infer<typeof ModifyColumnFamiliesRequestSchema>

export const OptimizeRestoredTableMetadataSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the restored table being optimized.' })
      .exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'The progress of the post-restore optimizations.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Metadata type for the long-running operation used to track the progress of optimizations performed on a newly restored table. This long-running operation is automatically created by the system after the successful completion of a table restore, and cannot be cancelled.',
  })

export type OptimizeRestoredTableMetadata = z.infer<typeof OptimizeRestoredTableMetadataSchema>

export const PartialUpdateClusterRequestSchema = z
  .object({
    cluster: ClusterSchema.meta({
      description:
        'Required. The Cluster which contains the partial updates to be applied, subject to the update_mask.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Required. The subset of Cluster fields which should be replaced.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BigtableInstanceAdmin.PartialUpdateCluster.' })

export type PartialUpdateClusterRequest = z.infer<typeof PartialUpdateClusterRequestSchema>

export const PartialUpdateClusterMetadataSchema = z
  .object({
    finishTime: z
      .string()
      .meta({
        description: 'The time at which the operation failed or was completed successfully.',
      })
      .exactOptional(),
    originalRequest: PartialUpdateClusterRequestSchema.meta({
      description: 'The original request for PartialUpdateCluster.',
    }).exactOptional(),
    requestTime: z
      .string()
      .meta({ description: 'The time at which the original request was received.' })
      .exactOptional(),
  })
  .meta({ description: 'The metadata for the Operation returned by PartialUpdateCluster.' })

export type PartialUpdateClusterMetadata = z.infer<typeof PartialUpdateClusterMetadataSchema>

export const PartialUpdateInstanceRequestSchema = z
  .object({
    instance: InstanceSchema.meta({
      description: 'Required. The Instance which will (partially) replace the current value.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. The subset of Instance fields which should be replaced. Must be explicitly set.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for BigtableInstanceAdmin.PartialUpdateInstance.' })

export type PartialUpdateInstanceRequest = z.infer<typeof PartialUpdateInstanceRequestSchema>

export const PolicySchema = z
  .object({
    auditConfigs: z
      .array(AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const RestoreTableMetadataSchema = z
  .object({
    backupInfo: BackupInfoSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the table being created and restored to.' })
      .exactOptional(),
    optimizeTableOperationName: z
      .string()
      .meta({
        description:
          'If exists, the name of the long-running operation that will be used to track the post-restore optimization process to optimize the performance of the restored table. The metadata type of the long-running operation is OptimizeRestoreTableMetadata. The response type is Empty. This long-running operation may be automatically created by the system if applicable after the RestoreTable long-running operation completes successfully. This operation may not be created if the table is already optimized or the restore was not successful.',
      })
      .exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'The progress of the RestoreTable operation.',
    }).exactOptional(),
    sourceType: z
      .enum(['RESTORE_SOURCE_TYPE_UNSPECIFIED', 'BACKUP'])
      .meta({ description: 'The type of the restore source.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata type for the long-running operation returned by RestoreTable.' })

export type RestoreTableMetadata = z.infer<typeof RestoreTableMetadataSchema>

export const RestoreTableRequestSchema = z
  .object({
    backup: z
      .string()
      .meta({
        description:
          'Name of the backup from which to restore. Values are of the form `projects//instances//clusters//backups/`.',
      })
      .exactOptional(),
    tableId: z
      .string()
      .meta({
        description:
          'Required. The id of the table to create and restore to. This table must not already exist. The `table_id` appended to `parent` forms the full table name of the form `projects//instances//tables/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for RestoreTable.' })

export type RestoreTableRequest = z.infer<typeof RestoreTableRequestSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const UndeleteTableMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'If set, the time at which this operation finished or was cancelled.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the table being restored.' }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which this operation started.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata type for the operation returned by google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable.',
  })

export type UndeleteTableMetadata = z.infer<typeof UndeleteTableMetadataSchema>

export const UndeleteTableRequestSchema = z
  .object({})
  .meta({
    description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable',
  })

export type UndeleteTableRequest = z.infer<typeof UndeleteTableRequestSchema>

export const UpdateAppProfileMetadataSchema = z
  .object({})
  .meta({ description: 'The metadata for the Operation returned by UpdateAppProfile.' })

export type UpdateAppProfileMetadata = z.infer<typeof UpdateAppProfileMetadataSchema>

export const UpdateClusterMetadataSchema = z
  .object({
    finishTime: z
      .string()
      .meta({
        description: 'The time at which the operation failed or was completed successfully.',
      })
      .exactOptional(),
    originalRequest: ClusterSchema.meta({
      description: 'The request that prompted the initiation of this UpdateCluster operation.',
    }).exactOptional(),
    requestTime: z
      .string()
      .meta({ description: 'The time at which the original request was received.' })
      .exactOptional(),
  })
  .meta({ description: 'The metadata for the Operation returned by UpdateCluster.' })

export type UpdateClusterMetadata = z.infer<typeof UpdateClusterMetadataSchema>

export const UpdateInstanceMetadataSchema = z
  .object({
    finishTime: z
      .string()
      .meta({
        description: 'The time at which the operation failed or was completed successfully.',
      })
      .exactOptional(),
    originalRequest: PartialUpdateInstanceRequestSchema.meta({
      description: 'The request that prompted the initiation of this UpdateInstance operation.',
    }).exactOptional(),
    requestTime: z
      .string()
      .meta({ description: 'The time at which the original request was received.' })
      .exactOptional(),
  })
  .meta({ description: 'The metadata for the Operation returned by UpdateInstance.' })

export type UpdateInstanceMetadata = z.infer<typeof UpdateInstanceMetadataSchema>

export const UpdateTableMetadataSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'If set, the time at which this operation finished or was canceled.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the table being updated.' }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which this operation started.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by UpdateTable.' })

export type UpdateTableMetadata = z.infer<typeof UpdateTableMetadataSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z
      .enum([
        'VIEW_UNSPECIFIED',
        'NAME_ONLY',
        'SCHEMA_VIEW',
        'REPLICATION_VIEW',
        'ENCRYPTION_VIEW',
        'STATS_VIEW',
        'FULL',
      ])
      .exactOptional(),
  }),
  response: LocationSchema,
})

export const putV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ClusterSchema,
  response: OperationSchema,
})

export const deleteV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ignoreWarnings: z.stringbool().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: TableSchema,
  response: OperationSchema,
})

export const getV2NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV2NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV2NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV2NameCheckConsistencyHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CheckConsistencyRequestSchema,
  response: CheckConsistencyResponseSchema,
})

export const postV2NameDropRowRangeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DropRowRangeRequestSchema,
  response: EmptySchema,
})

export const postV2NameGenerateConsistencyTokenHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GenerateConsistencyTokenRequestSchema,
  response: GenerateConsistencyTokenResponseSchema,
})

export const postV2NameModifyColumnFamiliesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ModifyColumnFamiliesRequestSchema,
  response: TableSchema,
})

export const postV2NameUndeleteHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UndeleteTableRequestSchema,
  response: OperationSchema,
})

export const getV2ParentAppProfilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAppProfilesResponseSchema,
})

export const postV2ParentAppProfilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    appProfileId: z.string().exactOptional(),
    ignoreWarnings: z.stringbool().exactOptional(),
  }),
  json: AppProfileSchema,
  response: AppProfileSchema,
})

export const getV2ParentBackupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListBackupsResponseSchema,
})

export const postV2ParentBackupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    backupId: z.string().exactOptional(),
  }),
  json: BackupSchema,
  response: OperationSchema,
})

export const postV2ParentBackupsCopyHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CopyBackupRequestSchema,
  response: OperationSchema,
})

export const getV2ParentClustersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListClustersResponseSchema,
})

export const postV2ParentClustersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clusterId: z.string().exactOptional(),
  }),
  json: ClusterSchema,
  response: OperationSchema,
})

export const getV2ParentHotTabletsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    endTime: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    startTime: z.string().exactOptional(),
  }),
  response: ListHotTabletsResponseSchema,
})

export const getV2ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListInstancesResponseSchema,
})

export const postV2ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateInstanceRequestSchema,
  response: OperationSchema,
})

export const getV2ParentTablesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum([
        'VIEW_UNSPECIFIED',
        'NAME_ONLY',
        'SCHEMA_VIEW',
        'REPLICATION_VIEW',
        'ENCRYPTION_VIEW',
        'STATS_VIEW',
        'FULL',
      ])
      .exactOptional(),
  }),
  response: ListTablesResponseSchema,
})

export const postV2ParentTablesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateTableRequestSchema,
  response: TableSchema,
})

export const postV2ParentTablesRestoreHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RestoreTableRequestSchema,
  response: OperationSchema,
})

export const postV2ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
