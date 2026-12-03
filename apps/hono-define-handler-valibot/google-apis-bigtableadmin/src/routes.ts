import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MultiClusterRoutingUseAnySchema = v.pipe(
  v.partial(
    v.object({
      clusterIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of clusters to route to. The order is ignored; clusters will be tried in order of distance. If left empty, all clusters are eligible.',
        ),
      ),
    }),
  ),
  v.description(
    'Read/write requests are routed to the nearest cluster in the instance, and will fail over to the nearest cluster that is available in the event of transient errors or delays. Clusters in a region are considered equidistant. Choosing this option sacrifices read-your-writes consistency to improve availability.',
  ),
)

export type MultiClusterRoutingUseAny = v.InferOutput<typeof MultiClusterRoutingUseAnySchema>

export const SingleClusterRoutingSchema = v.pipe(
  v.partial(
    v.object({
      allowTransactionalWrites: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not `CheckAndMutateRow` and `ReadModifyWriteRow` requests are allowed by this app profile. It is unsafe to send these requests to the same table/row/column in multiple clusters.',
        ),
      ),
      clusterId: v.pipe(
        v.string(),
        v.description('The cluster to which read/write requests should be routed.'),
      ),
    }),
  ),
  v.description(
    'Unconditionally routes all read/write requests to a specific cluster. This option preserves read-your-writes consistency but does not improve availability.',
  ),
)

export type SingleClusterRouting = v.InferOutput<typeof SingleClusterRoutingSchema>

export const AppProfileSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Long form description of the use case for this AppProfile.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Strongly validated etag for optimistic concurrency control. Preserve the value returned from `GetAppProfile` when calling `UpdateAppProfile` to fail the request if there has been a modification in the mean time. The `update_mask` of the request need not include `etag` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.',
        ),
      ),
      multiClusterRoutingUseAny: v.pipe(
        MultiClusterRoutingUseAnySchema,
        v.description('Use a multi-cluster routing policy.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name of the app profile. Values are of the form `projects/{project}/instances/{instance}/appProfiles/_a-zA-Z0-9*`.',
        ),
      ),
      singleClusterRouting: v.pipe(
        SingleClusterRoutingSchema,
        v.description('Use a single-cluster routing policy.'),
      ),
    }),
  ),
  v.description(
    'A configuration object describing how Cloud Bigtable should treat traffic from a particular end user application.',
  ),
)

export type AppProfile = v.InferOutput<typeof AppProfileSchema>

export const AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type AuditLogConfig = v.InferOutput<typeof AuditLogConfigSchema>

export const AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

export const AutoscalingLimitsSchema = v.pipe(
  v.partial(
    v.object({
      maxServeNodes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Maximum number of nodes to scale up to.'),
      ),
      minServeNodes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Minimum number of nodes to scale down to.'),
      ),
    }),
  ),
  v.description('Limits for the number of nodes a Cluster can autoscale up/down to.'),
)

export type AutoscalingLimits = v.InferOutput<typeof AutoscalingLimitsSchema>

export const AutoscalingTargetsSchema = v.pipe(
  v.partial(
    v.object({
      cpuUtilizationPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The cpu utilization that the Autoscaler should be trying to achieve. This number is on a scale from 0 (no utilization) to 100 (total utilization), and is limited between 10 and 80, otherwise it will return INVALID_ARGUMENT error.',
        ),
      ),
      storageUtilizationGibPerNode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The storage utilization that the Autoscaler should be trying to achieve. This number is limited between 2560 (2.5TiB) and 5120 (5TiB) for a SSD cluster and between 8192 (8TiB) and 16384 (16TiB) for an HDD cluster, otherwise it will return INVALID_ARGUMENT error. If this value is set to 0, it will be treated as if it were set to the default value: 2560 for SSD, 8192 for HDD.',
        ),
      ),
    }),
  ),
  v.description('The Autoscaling targets for a Cluster. These determine the recommended nodes.'),
)

export type AutoscalingTargets = v.InferOutput<typeof AutoscalingTargetsSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const EncryptionInfoSchema = v.pipe(
  v.partial(
    v.object({
      encryptionStatus: v.pipe(
        StatusSchema,
        v.description(
          'Output only. The status of encrypt/decrypt calls on underlying data for this resource. Regardless of status, the existing data is always encrypted at rest.',
        ),
        v.metadata({ readOnly: true }),
      ),
      encryptionType: v.pipe(
        v.picklist([
          'ENCRYPTION_TYPE_UNSPECIFIED',
          'GOOGLE_DEFAULT_ENCRYPTION',
          'CUSTOMER_MANAGED_ENCRYPTION',
        ]),
        v.description('Output only. The type of encryption used to protect this resource.'),
        v.metadata({ readOnly: true }),
      ),
      kmsKeyVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. The version of the Cloud KMS key specified in the parent cluster that is in use for the data underlying this table.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Encryption information for a given resource. If this resource is protected with customer managed encryption, the in-use Cloud Key Management Service (Cloud KMS) key version is specified along with its status.',
  ),
)

export type EncryptionInfo = v.InferOutput<typeof EncryptionInfoSchema>

export const BackupSchema = v.pipe(
  v.partial(
    v.object({
      encryptionInfo: v.pipe(
        EncryptionInfoSchema,
        v.description('Output only. The encryption information for the backup.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. `end_time` is the time that the backup was finished. The row data in the backup will be no newer than this timestamp.',
        ),
        v.metadata({ readOnly: true }),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Required. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A globally unique identifier for the backup which cannot be changed. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/ backups/_a-zA-Z0-9*` The final segment of the name must be between 1 and 50 characters in length. The backup is stored in the cluster identified by the prefix of the backup name of the form `projects/{project}/instances/{instance}/clusters/{cluster}`.',
        ),
      ),
      sizeBytes: v.pipe(
        v.string(),
        v.description('Output only. Size of the backup in bytes.'),
        v.metadata({ readOnly: true }),
      ),
      sourceBackup: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceTable: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Name of the table from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects/{project}/instances/{instance}/tables/{source_table}`.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Output only. `start_time` is the time that the backup was started (i.e. approximately the time the CreateBackup request is received). The row data in this backup will be no older than this timestamp.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY']),
        v.description('Output only. The current state of the backup.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A backup of a Cloud Bigtable table.'),
)

export type Backup = v.InferOutput<typeof BackupSchema>

export const BackupInfoSchema = v.pipe(
  v.partial(
    v.object({
      backup: v.pipe(
        v.string(),
        v.description('Output only. Name of the backup.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. This time that the backup was finished. Row data in the backup will be no newer than this timestamp.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceBackup: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceTable: v.pipe(
        v.string(),
        v.description('Output only. Name of the table the backup was created from.'),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time that the backup was started. Row data in the backup will be no older than this timestamp.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information about a backup.'),
)

export type BackupInfo = v.InferOutput<typeof BackupInfoSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const CheckConsistencyRequestSchema = v.pipe(
  v.partial(
    v.object({
      consistencyToken: v.pipe(
        v.string(),
        v.description('Required. The token created using GenerateConsistencyToken for the Table.'),
      ),
    }),
  ),
  v.description('Request message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency'),
)

export type CheckConsistencyRequest = v.InferOutput<typeof CheckConsistencyRequestSchema>

export const CheckConsistencyResponseSchema = v.pipe(
  v.partial(
    v.object({
      consistent: v.pipe(
        v.boolean(),
        v.description(
          'True only if the token is consistent. A token is consistent if replication has caught up with the restrictions specified in the request.',
        ),
      ),
    }),
  ),
  v.description(
    'Response message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency',
  ),
)

export type CheckConsistencyResponse = v.InferOutput<typeof CheckConsistencyResponseSchema>

export const ClusterAutoscalingConfigSchema = v.pipe(
  v.partial(
    v.object({
      autoscalingLimits: v.pipe(
        AutoscalingLimitsSchema,
        v.description('Required. Autoscaling limits for this cluster.'),
      ),
      autoscalingTargets: v.pipe(
        AutoscalingTargetsSchema,
        v.description('Required. Autoscaling targets for this cluster.'),
      ),
    }),
  ),
  v.description('Autoscaling config for a cluster.'),
)

export type ClusterAutoscalingConfig = v.InferOutput<typeof ClusterAutoscalingConfigSchema>

export const ClusterConfigSchema = v.pipe(
  v.partial(
    v.object({
      clusterAutoscalingConfig: v.pipe(
        ClusterAutoscalingConfigSchema,
        v.description('Autoscaling configuration for this cluster.'),
      ),
    }),
  ),
  v.description('Configuration for a cluster.'),
)

export type ClusterConfig = v.InferOutput<typeof ClusterConfigSchema>

export const EncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          'Describes the Cloud KMS encryption key that will be used to protect the destination Bigtable cluster. The requirements for this key are: 1) The Cloud Bigtable service account associated with the project that contains this cluster must be granted the `cloudkms.cryptoKeyEncrypterDecrypter` role on the CMEK key. 2) Only regional keys can be used and the region of the CMEK key must match the region of the cluster. Values are of the form `projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}`',
        ),
      ),
    }),
  ),
  v.description('Cloud Key Management Service (Cloud KMS) settings for a CMEK-protected cluster.'),
)

export type EncryptionConfig = v.InferOutput<typeof EncryptionConfigSchema>

export const ClusterSchema = v.pipe(
  v.partial(
    v.object({
      clusterConfig: v.pipe(ClusterConfigSchema, v.description('Configuration for this cluster.')),
      defaultStorageType: v.pipe(
        v.picklist(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']),
        v.description(
          "Immutable. The type of storage used by this cluster to serve its parent instance's tables, unless explicitly overridden.",
        ),
      ),
      encryptionConfig: v.pipe(
        EncryptionConfigSchema,
        v.description('Immutable. The encryption configuration for CMEK-protected clusters.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          "Immutable. The location where this cluster's nodes and storage reside. For best performance, clients should be located as close as possible to this cluster. Currently only zones are supported, so values should be of the form `projects/{project}/locations/{zone}`.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name of the cluster. Values are of the form `projects/{project}/instances/{instance}/clusters/a-z*`.',
        ),
      ),
      serveNodes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of nodes allocated to this cluster. More nodes enable higher throughput and more consistent performance.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_NOT_KNOWN', 'READY', 'CREATING', 'RESIZING', 'DISABLED']),
        v.description('Output only. The current state of the cluster.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A resizable group of nodes in a particular cloud location, capable of serving all Tables in the parent Instance.',
  ),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const ClusterStateSchema = v.pipe(
  v.partial(
    v.object({
      encryptionInfo: v.pipe(
        v.array(EncryptionInfoSchema),
        v.description(
          'Output only. The encryption information for the table in this cluster. If the encryption key protecting this resource is customer managed, then its version can be rotated in Cloud Key Management Service (Cloud KMS). The primary version of the key and its status will be reflected here when changes propagate from Cloud KMS.',
        ),
        v.metadata({ readOnly: true }),
      ),
      replicationState: v.pipe(
        v.picklist([
          'STATE_NOT_KNOWN',
          'INITIALIZING',
          'PLANNED_MAINTENANCE',
          'UNPLANNED_MAINTENANCE',
          'READY',
          'READY_OPTIMIZING',
        ]),
        v.description('Output only. The state of replication for the table in this cluster.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("The state of a table's data in a particular cluster."),
)

export type ClusterState = v.InferOutput<typeof ClusterStateSchema>

type GcRuleType = {
  intersection?: v.InferOutput<typeof IntersectionSchema> | undefined
  maxAge?: string | undefined
  maxNumVersions?: number | undefined
  union?: v.InferOutput<typeof UnionSchema> | undefined
}

export const GcRuleSchema: v.GenericSchema<GcRuleType> = v.pipe(
  v.partial(
    v.object({
      intersection: v.pipe(
        v.lazy(() => IntersectionSchema),
        v.description('Delete cells that would be deleted by every nested rule.'),
      ),
      maxAge: v.pipe(
        v.string(),
        v.description(
          'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
        ),
      ),
      maxNumVersions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Delete all cells in a column except the most recent N.'),
      ),
      union: v.pipe(
        v.lazy(() => UnionSchema),
        v.description('Delete cells that would be deleted by any nested rule.'),
      ),
    }),
  ),
  v.description('Rule for determining which cells to delete during garbage collection.'),
)

export type GcRule = v.InferOutput<typeof GcRuleSchema>

type IntersectionType = { rules?: v.InferOutput<typeof GcRuleSchema>[] | undefined }

export const IntersectionSchema: v.GenericSchema<IntersectionType> = v.pipe(
  v.partial(
    v.object({
      rules: v.pipe(
        v.array(v.lazy(() => GcRuleSchema)),
        v.description('Only delete cells which would be deleted by every element of `rules`.'),
      ),
    }),
  ),
  v.description('A GcRule which deletes cells matching all of the given rules.'),
)

export type Intersection = v.InferOutput<typeof IntersectionSchema>

type UnionType = { rules?: v.InferOutput<typeof GcRuleSchema>[] | undefined }

export const UnionSchema: v.GenericSchema<UnionType> = v.pipe(
  v.partial(
    v.object({
      rules: v.pipe(
        v.array(v.lazy(() => GcRuleSchema)),
        v.description('Delete cells which would be deleted by any element of `rules`.'),
      ),
    }),
  ),
  v.description('A GcRule which deletes cells matching any of the given rules.'),
)

export type Union = v.InferOutput<typeof UnionSchema>

export const ColumnFamilyStatsSchema = v.pipe(
  v.partial(
    v.object({
      averageCellsPerColumn: v.pipe(
        v.number(),
        v.description(
          'How many cells are present per column qualifier in this column family, averaged over all rows containing any column in the column family. e.g. For column family "family" in a table with 3 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (3 cells / 1 column in "family") * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (8 cells / 2 columns in "family") * A row with 3 cells in "other:col" (0 columns in "family", "family" not present) would report (3 + 8 + 0)/(1 + 2 + 0) = 3.66 in this field.',
        ),
      ),
      averageColumnsPerRow: v.pipe(
        v.number(),
        v.description(
          'How many column qualifiers are present in this column family, averaged over all rows in the table. e.g. For column family "family" in a table with 3 rows: * A row with cells in "family:col" and "other:col" (1 column in "family") * A row with cells in "family:col", "family:other_col", and "other:data" (2 columns in "family") * A row with cells in "other:col" (0 columns in "family", "family" not present) would report (1 + 2 + 0)/3 = 1.5 in this field.',
        ),
      ),
      logicalDataBytes: v.pipe(
        v.string(),
        v.description(
          'How much space the data in the column family occupies. This is roughly how many bytes would be needed to read the contents of the entire column family (e.g. by streaming all contents out).',
        ),
      ),
    }),
  ),
  v.description(
    'Approximate statistics related to a single column family within a table. This information may change rapidly, interpreting these values at a point in time may already preset out-of-date information. Everything below is approximate, unless otherwise specified.',
  ),
)

export type ColumnFamilyStats = v.InferOutput<typeof ColumnFamilyStatsSchema>

export const ColumnFamilySchema = v.pipe(
  v.partial(
    v.object({
      gcRule: v.pipe(
        GcRuleSchema,
        v.description(
          "Garbage collection rule specified as a protobuf. Must serialize to at most 500 bytes. NOTE: Garbage collection executes opportunistically in the background, and so it's possible for reads to return a cell even if it matches the active GC expression for its family.",
        ),
      ),
      stats: v.pipe(
        ColumnFamilyStatsSchema,
        v.description(
          'Only available with STATS_VIEW, this includes summary statistics about column family contents. For statistics over an entire table, see TableStats above.',
        ),
      ),
    }),
  ),
  v.description('A set of columns within a table which share a common configuration.'),
)

export type ColumnFamily = v.InferOutput<typeof ColumnFamilySchema>

export const OperationProgressSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'If set, the time at which this operation failed or was completed successfully.',
        ),
      ),
      progressPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Percent completion of the operation. Values are between 0 and 100 inclusive.',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('Time the request was received.')),
    }),
  ),
  v.description(
    'Encapsulates progress related information for a Cloud Bigtable long running operation.',
  ),
)

export type OperationProgress = v.InferOutput<typeof OperationProgressSchema>

export const CopyBackupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the backup being created through the copy operation. Values are of the form `projects//instances//clusters//backups/`.',
        ),
      ),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('The progress of the CopyBackup operation.'),
      ),
      sourceBackupInfo: v.pipe(
        BackupInfoSchema,
        v.description('Information about the source backup that is being copied from.'),
      ),
    }),
  ),
  v.description('Metadata type for the google.longrunning.Operation returned by CopyBackup.'),
)

export type CopyBackupMetadata = v.InferOutput<typeof CopyBackupMetadataSchema>

export const CopyBackupRequestSchema = v.pipe(
  v.partial(
    v.object({
      backupId: v.pipe(
        v.string(),
        v.description(
          'Required. The id of the new backup. The `backup_id` along with `parent` are combined as {parent}/backups/{backup_id} to create the full backup name, of the form: `projects/{project}/instances/{instance}/clusters/{cluster}/backups/{backup_id}`. This string must be between 1 and 50 characters in length and match the regex _a-zA-Z0-9*.',
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Required. Required. The expiration time of the copied backup with microsecond granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
        ),
      ),
      sourceBackup: v.pipe(
        v.string(),
        v.description(
          'Required. The source backup to be copied from. The source backup needs to be in READY state for it to be copied. Copying a copied backup is not allowed. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//clusters//backups/`.',
        ),
      ),
    }),
  ),
  v.description('The request for CopyBackup.'),
)

export type CopyBackupRequest = v.InferOutput<typeof CopyBackupRequestSchema>

export const CreateBackupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('If set, the time at which this operation finished or was cancelled.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the backup being created.')),
      sourceTable: v.pipe(
        v.string(),
        v.description('The name of the table the backup is created from.'),
      ),
      startTime: v.pipe(v.string(), v.description('The time at which this operation started.')),
    }),
  ),
  v.description('Metadata type for the operation returned by CreateBackup.'),
)

export type CreateBackupMetadata = v.InferOutput<typeof CreateBackupMetadataSchema>

export const CreateClusterRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.pipe(
        ClusterSchema,
        v.description(
          'Required. The cluster to be created. Fields marked `OutputOnly` must be left blank.',
        ),
      ),
      clusterId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID to be used when referring to the new cluster within its instance, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`.',
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Required. The unique name of the instance in which to create the new cluster. Values are of the form `projects/{project}/instances/{instance}`.',
        ),
      ),
    }),
  ),
  v.description('Request message for BigtableInstanceAdmin.CreateCluster.'),
)

export type CreateClusterRequest = v.InferOutput<typeof CreateClusterRequestSchema>

export const TableProgressSchema = v.pipe(
  v.partial(
    v.object({
      estimatedCopiedBytes: v.pipe(
        v.string(),
        v.description(
          "Estimate of the number of bytes copied so far for this table. This will eventually reach 'estimated_size_bytes' unless the table copy is CANCELLED.",
        ),
      ),
      estimatedSizeBytes: v.pipe(
        v.string(),
        v.description('Estimate of the size of the table to be copied.'),
      ),
      state: v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'COPYING', 'COMPLETED', 'CANCELLED']),
    }),
  ),
  v.description("Progress info for copying a table's data to the new cluster."),
)

export type TableProgress = v.InferOutput<typeof TableProgressSchema>

export const CreateClusterMetadataSchema = v.pipe(
  v.partial(
    v.object({
      finishTime: v.pipe(
        v.string(),
        v.description('The time at which the operation failed or was completed successfully.'),
      ),
      originalRequest: v.pipe(
        CreateClusterRequestSchema,
        v.description('The request that prompted the initiation of this CreateCluster operation.'),
      ),
      requestTime: v.pipe(
        v.string(),
        v.description('The time at which the original request was received.'),
      ),
      tables: v.pipe(
        v.record(v.string(), TableProgressSchema),
        v.description(
          "Keys: the full `name` of each table that existed in the instance when CreateCluster was first called, i.e. `projects//instances//tables/`. Any table added to the instance by a later API call will be created in the new cluster by that API call, not this one. Values: information on how much of a table's data has been copied to the newly-created cluster so far.",
        ),
      ),
    }),
  ),
  v.description('The metadata for the Operation returned by CreateCluster.'),
)

export type CreateClusterMetadata = v.InferOutput<typeof CreateClusterMetadataSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. A commit timestamp representing when this Instance was created. For instances created before this field was added (August 2021), this value is `seconds: 0, nanos: 1`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The descriptive name for this instance as it appears in UIs. Can be changed at any time, but should be kept globally unique to avoid confusion.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. They can be used to filter resources and aggregate metrics. * Label keys must be between 1 and 63 characters long and must conform to the regular expression: `\\p{Ll}\\p{Lo}{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression: `[\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}`. * No more than 64 labels can be associated with a given resource. * Keys and values must both be under 128 bytes.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name of the instance. Values are of the form `projects/{project}/instances/a-z+[a-z0-9]`.',
        ),
      ),
      satisfiesPzs: v.pipe(
        v.boolean(),
        v.description('Output only. Reserved for future use.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_NOT_KNOWN', 'READY', 'CREATING']),
        v.description('Output only. The current state of the instance.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'PRODUCTION', 'DEVELOPMENT']),
        v.description('The type of the instance. Defaults to `PRODUCTION`.'),
      ),
    }),
  ),
  v.description(
    'A collection of Bigtable Tables and the resources that serve them. All tables in an instance are served from all Clusters in the instance.',
  ),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const CreateInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      clusters: v.pipe(
        v.record(v.string(), ClusterSchema),
        v.description(
          'Required. The clusters to be created within the instance, mapped by desired cluster ID, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`. Fields marked `OutputOnly` must be left blank.',
        ),
      ),
      instance: v.pipe(
        InstanceSchema,
        v.description(
          'Required. The instance to create. Fields marked `OutputOnly` must be left blank.',
        ),
      ),
      instanceId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID to be used when referring to the new instance within its project, e.g., just `myinstance` rather than `projects/myproject/instances/myinstance`.',
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Required. The unique name of the project in which to create the new instance. Values are of the form `projects/{project}`.',
        ),
      ),
    }),
  ),
  v.description('Request message for BigtableInstanceAdmin.CreateInstance.'),
)

export type CreateInstanceRequest = v.InferOutput<typeof CreateInstanceRequestSchema>

export const CreateInstanceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      finishTime: v.pipe(
        v.string(),
        v.description('The time at which the operation failed or was completed successfully.'),
      ),
      originalRequest: v.pipe(
        CreateInstanceRequestSchema,
        v.description('The request that prompted the initiation of this CreateInstance operation.'),
      ),
      requestTime: v.pipe(
        v.string(),
        v.description('The time at which the original request was received.'),
      ),
    }),
  ),
  v.description('The metadata for the Operation returned by CreateInstance.'),
)

export type CreateInstanceMetadata = v.InferOutput<typeof CreateInstanceMetadataSchema>

export const SplitSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Row key to use as an initial tablet boundary.')),
    }),
  ),
  v.description('An initial split point for a newly created table.'),
)

export type Split = v.InferOutput<typeof SplitSchema>

export const RestoreInfoSchema = v.pipe(
  v.partial(
    v.object({
      backupInfo: v.pipe(
        BackupInfoSchema,
        v.description(
          'Information about the backup used to restore the table. The backup may no longer exist.',
        ),
      ),
      sourceType: v.pipe(
        v.picklist(['RESTORE_SOURCE_TYPE_UNSPECIFIED', 'BACKUP']),
        v.description('The type of the restore source.'),
      ),
    }),
  ),
  v.description('Information about a table restore.'),
)

export type RestoreInfo = v.InferOutput<typeof RestoreInfoSchema>

export const TableStatsSchema = v.pipe(
  v.partial(
    v.object({
      averageCellsPerColumn: v.pipe(
        v.number(),
        v.description(
          'How many cells are present per column (column family, column qualifier) combinations, averaged over all columns in all rows in the table. e.g. A table with 2 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (4 cells / 2 columns) * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (15 cells / 3 columns) would report (4 + 15)/(2 + 3) = 3.8 in this field.',
        ),
      ),
      averageColumnsPerRow: v.pipe(
        v.number(),
        v.description(
          'How many (column family, column qualifier) combinations are present per row in the table, averaged over all rows in the table. e.g. A table with 2 rows: * A row with cells in "family:col" and "other:col" (2 distinct columns) * A row with cells in "family:col", "family:other_col", and "other:data" (3 distinct columns) would report (2 + 3)/2 = 2.5 in this field.',
        ),
      ),
      logicalDataBytes: v.pipe(
        v.string(),
        v.description(
          'This is roughly how many bytes would be needed to read the entire table (e.g. by streaming all contents out).',
        ),
      ),
      rowCount: v.pipe(v.string(), v.description('How many rows are in the table.')),
    }),
  ),
  v.description(
    'Approximate statistics related to a table. These statistics are calculated infrequently, while simultaneously, data in the table can change rapidly. Thus the values reported here (e.g. row count) are very likely out-of date, even the instant they are received in this API. Thus, only treat these values as approximate. IMPORTANT: Everything below is approximate, unless otherwise specified.',
  ),
)

export type TableStats = v.InferOutput<typeof TableStatsSchema>

export const TableSchema = v.pipe(
  v.partial(
    v.object({
      clusterStates: v.pipe(
        v.record(v.string(), ClusterStateSchema),
        v.description(
          'Output only. Map from cluster ID to per-cluster table state. If it could not be determined whether or not the table has data in a particular cluster (for example, if its zone is unavailable), then there will be an entry for the cluster with UNKNOWN `replication_status`. Views: `REPLICATION_VIEW`, `ENCRYPTION_VIEW`, `FULL`',
        ),
        v.metadata({ readOnly: true }),
      ),
      columnFamilies: v.pipe(
        v.record(v.string(), ColumnFamilySchema),
        v.description(
          'The column families configured for this table, mapped by column family ID. Views: `SCHEMA_VIEW`, `STATS_VIEW`, `FULL`',
        ),
      ),
      deletionProtection: v.pipe(
        v.boolean(),
        v.description(
          'Set to true to make the table protected against data loss. i.e. deleting the following resources through Admin APIs are prohibited: * The table. * The column families in the table. * The instance containing the table. Note one can still delete the data stored in the table through Data APIs.',
        ),
      ),
      granularity: v.pipe(
        v.picklist(['TIMESTAMP_GRANULARITY_UNSPECIFIED', 'MILLIS']),
        v.description(
          'Immutable. The granularity (i.e. `MILLIS`) at which timestamps are stored in this table. Timestamps not matching the granularity will be rejected. If unspecified at creation time, the value will be set to `MILLIS`. Views: `SCHEMA_VIEW`, `FULL`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name of the table. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`. Views: `NAME_ONLY`, `SCHEMA_VIEW`, `REPLICATION_VIEW`, `STATS_VIEW`, `FULL`',
        ),
      ),
      restoreInfo: v.pipe(
        RestoreInfoSchema,
        v.description(
          'Output only. If this table was restored from another data source (e.g. a backup), this field will be populated with information about the restore.',
        ),
        v.metadata({ readOnly: true }),
      ),
      stats: v.pipe(
        TableStatsSchema,
        v.description(
          'Only available with STATS_VIEW, this includes summary statistics about the entire table contents. For statistics about a specific column family, see ColumnFamilyStats in the mapped ColumnFamily collection above.',
        ),
      ),
    }),
  ),
  v.description(
    'A collection of user data indexed by row, column, and timestamp. Each table is served using the resources of its parent cluster.',
  ),
)

export type Table = v.InferOutput<typeof TableSchema>

export const CreateTableRequestSchema = v.pipe(
  v.partial(
    v.object({
      initialSplits: v.pipe(
        v.array(SplitSchema),
        v.description(
          'The optional list of row keys that will be used to initially split the table into several tablets (tablets are similar to HBase regions). Given two split keys, `s1` and `s2`, three tablets will be created, spanning the key ranges: `[, s1), [s1, s2), [s2, )`. Example: * Row keys := `["a", "apple", "custom", "customer_1", "customer_2",` `"other", "zz"]` * initial_split_keys := `["apple", "customer_1", "customer_2", "other"]` * Key assignment: - Tablet 1 `[, apple) => {"a"}.` - Tablet 2 `[apple, customer_1) => {"apple", "custom"}.` - Tablet 3 `[customer_1, customer_2) => {"customer_1"}.` - Tablet 4 `[customer_2, other) => {"customer_2"}.` - Tablet 5 `[other, ) => {"other", "zz"}.`',
        ),
      ),
      table: v.pipe(TableSchema, v.description('Required. The Table to create.')),
      tableId: v.pipe(
        v.string(),
        v.description(
          'Required. The name by which the new table should be referred to within the parent instance, e.g., `foobar` rather than `{parent}/tables/foobar`. Maximum 50 characters.',
        ),
      ),
    }),
  ),
  v.description('Request message for google.bigtable.admin.v2.BigtableTableAdmin.CreateTable'),
)

export type CreateTableRequest = v.InferOutput<typeof CreateTableRequestSchema>

export const DropRowRangeRequestSchema = v.pipe(
  v.partial(
    v.object({
      deleteAllDataFromTable: v.pipe(
        v.boolean(),
        v.description('Delete all rows in the table. Setting this to false is a no-op.'),
      ),
      rowKeyPrefix: v.pipe(
        v.string(),
        v.description(
          'Delete all rows that start with this row key prefix. Prefix cannot be zero length.',
        ),
      ),
    }),
  ),
  v.description('Request message for google.bigtable.admin.v2.BigtableTableAdmin.DropRowRange'),
)

export type DropRowRangeRequest = v.InferOutput<typeof DropRowRangeRequestSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GenerateConsistencyTokenRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Request message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
  ),
)

export type GenerateConsistencyTokenRequest = v.InferOutput<
  typeof GenerateConsistencyTokenRequestSchema
>

export const GenerateConsistencyTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      consistencyToken: v.pipe(v.string(), v.description('The generated consistency token.')),
    }),
  ),
  v.description(
    'Response message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
  ),
)

export type GenerateConsistencyTokenResponse = v.InferOutput<
  typeof GenerateConsistencyTokenResponseSchema
>

export const GetPolicyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      requestedPolicyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description('Encapsulates settings provided to GetIamPolicy.'),
)

export type GetPolicyOptions = v.InferOutput<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        GetPolicyOptionsSchema,
        v.description(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      ),
    }),
  ),
  v.description('Request message for `GetIamPolicy` method.'),
)

export type GetIamPolicyRequest = v.InferOutput<typeof GetIamPolicyRequestSchema>

export const HotTabletSchema = v.pipe(
  v.partial(
    v.object({
      endKey: v.pipe(v.string(), v.description('Tablet End Key (inclusive).')),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The end time of the hot tablet.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name of the hot tablet. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/hotTablets/[a-zA-Z0-9_-]*`.',
        ),
      ),
      nodeCpuUsagePercent: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Output only. The average CPU usage spent by a node on this tablet over the start_time to end_time time range. The percentage is the amount of CPU used by the node to serve the tablet, from 0% (tablet was not interacted with) to 100% (the node spent all cycles serving the hot tablet).',
        ),
        v.metadata({ readOnly: true }),
      ),
      startKey: v.pipe(v.string(), v.description('Tablet Start Key (inclusive).')),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. The start time of the hot tablet.'),
        v.metadata({ readOnly: true }),
      ),
      tableName: v.pipe(
        v.string(),
        v.description(
          'Name of the table that contains the tablet. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`.',
        ),
      ),
    }),
  ),
  v.description(
    'A tablet is a defined by a start and end key and is explained in https://cloud.google.com/bigtable/docs/overview#architecture and https://cloud.google.com/bigtable/docs/performance#optimization. A Hot tablet is a tablet that exhibits high average cpu usage during the time interval from start time to end time.',
  ),
)

export type HotTablet = v.InferOutput<typeof HotTabletSchema>

export const ListAppProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      appProfiles: v.pipe(
        v.array(AppProfileSchema),
        v.description('The list of requested app profiles.'),
      ),
      failedLocations: v.pipe(
        v.array(v.string()),
        v.description(
          'Locations from which AppProfile information could not be retrieved, due to an outage or some other transient condition. AppProfiles from these locations may be missing from `app_profiles`. Values are of the form `projects//locations/`',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Set if not all app profiles could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for BigtableInstanceAdmin.ListAppProfiles.'),
)

export type ListAppProfilesResponse = v.InferOutput<typeof ListAppProfilesResponseSchema>

export const ListBackupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      backups: v.pipe(v.array(BackupSchema), v.description('The list of matching backups.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListBackups call to fetch more of the matching backups.',
        ),
      ),
    }),
  ),
  v.description('The response for ListBackups.'),
)

export type ListBackupsResponse = v.InferOutput<typeof ListBackupsResponseSchema>

export const ListClustersResponseSchema = v.pipe(
  v.partial(
    v.object({
      clusters: v.pipe(v.array(ClusterSchema), v.description('The list of requested clusters.')),
      failedLocations: v.pipe(
        v.array(v.string()),
        v.description(
          'Locations from which Cluster information could not be retrieved, due to an outage or some other transient condition. Clusters from these locations may be missing from `clusters`, or may only have partial information returned. Values are of the form `projects//locations/`',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('DEPRECATED: This field is unused and ignored.'),
      ),
    }),
  ),
  v.description('Response message for BigtableInstanceAdmin.ListClusters.'),
)

export type ListClustersResponse = v.InferOutput<typeof ListClustersResponseSchema>

export const ListHotTabletsResponseSchema = v.pipe(
  v.partial(
    v.object({
      hotTablets: v.pipe(
        v.array(HotTabletSchema),
        v.description(
          'List of hot tablets in the tables of the requested cluster that fall within the requested time range. Hot tablets are ordered by node cpu usage percent. If there are multiple hot tablets that correspond to the same tablet within a 15-minute interval, only the hot tablet with the highest node cpu usage will be included in the response.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Set if not all hot tablets could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for BigtableInstanceAdmin.ListHotTablets.'),
)

export type ListHotTabletsResponse = v.InferOutput<typeof ListHotTabletsResponseSchema>

export const ListInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      failedLocations: v.pipe(
        v.array(v.string()),
        v.description(
          'Locations from which Instance information could not be retrieved, due to an outage or some other transient condition. Instances whose Clusters are all in one of the failed locations may be missing from `instances`, and Instances with at least one Cluster in a failed location may only have partial information returned. Values are of the form `projects//locations/`',
        ),
      ),
      instances: v.pipe(v.array(InstanceSchema), v.description('The list of requested instances.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('DEPRECATED: This field is unused and ignored.'),
      ),
    }),
  ),
  v.description('Response message for BigtableInstanceAdmin.ListInstances.'),
)

export type ListInstancesResponse = v.InferOutput<typeof ListInstancesResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const ListTablesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Set if not all tables could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
        ),
      ),
      tables: v.pipe(
        v.array(TableSchema),
        v.description('The tables present in the requested instance.'),
      ),
    }),
  ),
  v.description('Response message for google.bigtable.admin.v2.BigtableTableAdmin.ListTables'),
)

export type ListTablesResponse = v.InferOutput<typeof ListTablesResponseSchema>

export const ModificationSchema = v.pipe(
  v.partial(
    v.object({
      create: v.pipe(
        ColumnFamilySchema,
        v.description(
          'Create a new column family with the specified schema, or fail if one already exists with the given ID.',
        ),
      ),
      drop: v.pipe(
        v.boolean(),
        v.description(
          'Drop (delete) the column family with the given ID, or fail if no such family exists.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The ID of the column family to be modified.')),
      update: v.pipe(
        ColumnFamilySchema,
        v.description(
          'Update an existing column family to the specified schema, or fail if no column family exists with the given ID.',
        ),
      ),
    }),
  ),
  v.description('A create, update, or delete of a particular column family.'),
)

export type Modification = v.InferOutput<typeof ModificationSchema>

export const ModifyColumnFamiliesRequestSchema = v.pipe(
  v.partial(
    v.object({
      modifications: v.pipe(
        v.array(ModificationSchema),
        v.description(
          "Required. Modifications to be atomically applied to the specified table's families. Entries are applied in order, meaning that earlier modifications can be masked by later ones (in the case of repeated updates to the same family, for example).",
        ),
      ),
    }),
  ),
  v.description(
    'Request message for google.bigtable.admin.v2.BigtableTableAdmin.ModifyColumnFamilies',
  ),
)

export type ModifyColumnFamiliesRequest = v.InferOutput<typeof ModifyColumnFamiliesRequestSchema>

export const OptimizeRestoredTableMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the restored table being optimized.')),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('The progress of the post-restore optimizations.'),
      ),
    }),
  ),
  v.description(
    'Metadata type for the long-running operation used to track the progress of optimizations performed on a newly restored table. This long-running operation is automatically created by the system after the successful completion of a table restore, and cannot be cancelled.',
  ),
)

export type OptimizeRestoredTableMetadata = v.InferOutput<
  typeof OptimizeRestoredTableMetadataSchema
>

export const PartialUpdateClusterRequestSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.pipe(
        ClusterSchema,
        v.description(
          'Required. The Cluster which contains the partial updates to be applied, subject to the update_mask.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description('Required. The subset of Cluster fields which should be replaced.'),
      ),
    }),
  ),
  v.description('Request message for BigtableInstanceAdmin.PartialUpdateCluster.'),
)

export type PartialUpdateClusterRequest = v.InferOutput<typeof PartialUpdateClusterRequestSchema>

export const PartialUpdateClusterMetadataSchema = v.pipe(
  v.partial(
    v.object({
      finishTime: v.pipe(
        v.string(),
        v.description('The time at which the operation failed or was completed successfully.'),
      ),
      originalRequest: v.pipe(
        PartialUpdateClusterRequestSchema,
        v.description('The original request for PartialUpdateCluster.'),
      ),
      requestTime: v.pipe(
        v.string(),
        v.description('The time at which the original request was received.'),
      ),
    }),
  ),
  v.description('The metadata for the Operation returned by PartialUpdateCluster.'),
)

export type PartialUpdateClusterMetadata = v.InferOutput<typeof PartialUpdateClusterMetadataSchema>

export const PartialUpdateInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      instance: v.pipe(
        InstanceSchema,
        v.description('Required. The Instance which will (partially) replace the current value.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. The subset of Instance fields which should be replaced. Must be explicitly set.',
        ),
      ),
    }),
  ),
  v.description('Request message for BigtableInstanceAdmin.PartialUpdateInstance.'),
)

export type PartialUpdateInstanceRequest = v.InferOutput<typeof PartialUpdateInstanceRequestSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const RestoreTableMetadataSchema = v.pipe(
  v.partial(
    v.object({
      backupInfo: BackupInfoSchema,
      name: v.pipe(v.string(), v.description('Name of the table being created and restored to.')),
      optimizeTableOperationName: v.pipe(
        v.string(),
        v.description(
          'If exists, the name of the long-running operation that will be used to track the post-restore optimization process to optimize the performance of the restored table. The metadata type of the long-running operation is OptimizeRestoreTableMetadata. The response type is Empty. This long-running operation may be automatically created by the system if applicable after the RestoreTable long-running operation completes successfully. This operation may not be created if the table is already optimized or the restore was not successful.',
        ),
      ),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('The progress of the RestoreTable operation.'),
      ),
      sourceType: v.pipe(
        v.picklist(['RESTORE_SOURCE_TYPE_UNSPECIFIED', 'BACKUP']),
        v.description('The type of the restore source.'),
      ),
    }),
  ),
  v.description('Metadata type for the long-running operation returned by RestoreTable.'),
)

export type RestoreTableMetadata = v.InferOutput<typeof RestoreTableMetadataSchema>

export const RestoreTableRequestSchema = v.pipe(
  v.partial(
    v.object({
      backup: v.pipe(
        v.string(),
        v.description(
          'Name of the backup from which to restore. Values are of the form `projects//instances//clusters//backups/`.',
        ),
      ),
      tableId: v.pipe(
        v.string(),
        v.description(
          'Required. The id of the table to create and restore to. This table must not already exist. The `table_id` appended to `parent` forms the full table name of the form `projects//instances//tables/`.',
        ),
      ),
    }),
  ),
  v.description('The request for RestoreTable.'),
)

export type RestoreTableRequest = v.InferOutput<typeof RestoreTableRequestSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const UndeleteTableMetadataSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('If set, the time at which this operation finished or was cancelled.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the table being restored.')),
      startTime: v.pipe(v.string(), v.description('The time at which this operation started.')),
    }),
  ),
  v.description(
    'Metadata type for the operation returned by google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable.',
  ),
)

export type UndeleteTableMetadata = v.InferOutput<typeof UndeleteTableMetadataSchema>

export const UndeleteTableRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable'),
)

export type UndeleteTableRequest = v.InferOutput<typeof UndeleteTableRequestSchema>

export const UpdateAppProfileMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The metadata for the Operation returned by UpdateAppProfile.'),
)

export type UpdateAppProfileMetadata = v.InferOutput<typeof UpdateAppProfileMetadataSchema>

export const UpdateClusterMetadataSchema = v.pipe(
  v.partial(
    v.object({
      finishTime: v.pipe(
        v.string(),
        v.description('The time at which the operation failed or was completed successfully.'),
      ),
      originalRequest: v.pipe(
        ClusterSchema,
        v.description('The request that prompted the initiation of this UpdateCluster operation.'),
      ),
      requestTime: v.pipe(
        v.string(),
        v.description('The time at which the original request was received.'),
      ),
    }),
  ),
  v.description('The metadata for the Operation returned by UpdateCluster.'),
)

export type UpdateClusterMetadata = v.InferOutput<typeof UpdateClusterMetadataSchema>

export const UpdateInstanceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      finishTime: v.pipe(
        v.string(),
        v.description('The time at which the operation failed or was completed successfully.'),
      ),
      originalRequest: v.pipe(
        PartialUpdateInstanceRequestSchema,
        v.description('The request that prompted the initiation of this UpdateInstance operation.'),
      ),
      requestTime: v.pipe(
        v.string(),
        v.description('The time at which the original request was received.'),
      ),
    }),
  ),
  v.description('The metadata for the Operation returned by UpdateInstance.'),
)

export type UpdateInstanceMetadata = v.InferOutput<typeof UpdateInstanceMetadataSchema>

export const UpdateTableMetadataSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('If set, the time at which this operation finished or was canceled.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the table being updated.')),
      startTime: v.pipe(v.string(), v.description('The time at which this operation started.')),
    }),
  ),
  v.description('Metadata type for the operation returned by UpdateTable.'),
)

export type UpdateTableMetadata = v.InferOutput<typeof UpdateTableMetadataSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist([
        'VIEW_UNSPECIFIED',
        'NAME_ONLY',
        'SCHEMA_VIEW',
        'REPLICATION_VIEW',
        'ENCRYPTION_VIEW',
        'STATS_VIEW',
        'FULL',
      ]),
    }),
  ),
  response: LocationSchema,
})

export const putV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ClusterSchema,
  response: OperationSchema,
})

export const deleteV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ignoreWarnings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmptySchema,
})

export const patchV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: TableSchema,
  response: OperationSchema,
})

export const getV2NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const getV2NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV2NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV2NameCheckConsistencyHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CheckConsistencyRequestSchema,
  response: CheckConsistencyResponseSchema,
})

export const postV2NameDropRowRangeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DropRowRangeRequestSchema,
  response: EmptySchema,
})

export const postV2NameGenerateConsistencyTokenHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenerateConsistencyTokenRequestSchema,
  response: GenerateConsistencyTokenResponseSchema,
})

export const postV2NameModifyColumnFamiliesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ModifyColumnFamiliesRequestSchema,
  response: TableSchema,
})

export const postV2NameUndeleteHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UndeleteTableRequestSchema,
  response: OperationSchema,
})

export const getV2ParentAppProfilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAppProfilesResponseSchema,
})

export const postV2ParentAppProfilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      appProfileId: v.string(),
      ignoreWarnings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AppProfileSchema,
  response: AppProfileSchema,
})

export const getV2ParentBackupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListBackupsResponseSchema,
})

export const postV2ParentBackupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      backupId: v.string(),
    }),
  ),
  json: BackupSchema,
  response: OperationSchema,
})

export const postV2ParentBackupsCopyHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CopyBackupRequestSchema,
  response: OperationSchema,
})

export const getV2ParentClustersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListClustersResponseSchema,
})

export const postV2ParentClustersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clusterId: v.string(),
    }),
  ),
  json: ClusterSchema,
  response: OperationSchema,
})

export const getV2ParentHotTabletsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      endTime: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      startTime: v.string(),
    }),
  ),
  response: ListHotTabletsResponseSchema,
})

export const getV2ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListInstancesResponseSchema,
})

export const postV2ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateInstanceRequestSchema,
  response: OperationSchema,
})

export const getV2ParentTablesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist([
        'VIEW_UNSPECIFIED',
        'NAME_ONLY',
        'SCHEMA_VIEW',
        'REPLICATION_VIEW',
        'ENCRYPTION_VIEW',
        'STATS_VIEW',
        'FULL',
      ]),
    }),
  ),
  response: ListTablesResponseSchema,
})

export const postV2ParentTablesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateTableRequestSchema,
  response: TableSchema,
})

export const postV2ParentTablesRestoreHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RestoreTableRequestSchema,
  response: OperationSchema,
})

export const postV2ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
