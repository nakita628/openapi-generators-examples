import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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

export const ClusterMetadataSchema = type({
  'anthosVersion?': type('string').describe('Anthos version'),
  'backupCrdVersions?': type({ '[string]': 'string' }).describe(
    'A list of the Backup for GKE CRD versions found in the cluster.',
  ),
  'cluster?': type('string').describe(
    "The source cluster from which this Backup was created. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` This is inherited from the parent BackupPlan's cluster field.",
  ),
  'gkeVersion?': type('string').describe('GKE version'),
  'k8sVersion?': type('string').describe('The Kubernetes server version of the source cluster.'),
}).describe('Information about the GKE cluster from which this Backup was created.')

export type ClusterMetadata = typeof ClusterMetadataSchema.infer

export const EncryptionKeySchema = type({
  'gcpKmsEncryptionKey?': type('string').describe(
    'Google Cloud KMS encryption key. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
  ),
}).describe(
  'Defined a customer managed encryption key that will be used to encrypt Backup artifacts.',
)

export type EncryptionKey = typeof EncryptionKeySchema.infer

export const NamespacedNameSchema = type({
  'name?': type('string').describe('The name of the Kubernetes resource.'),
  'namespace?': type('string').describe('The Namespace of the Kubernetes resource.'),
}).describe('A reference to a namespaced resource in Kubernetes.')

export type NamespacedName = typeof NamespacedNameSchema.infer

export const NamespacedNamesSchema = type({
  'namespacedNames?': type(NamespacedNameSchema)
    .array()
    .describe('A list of namespaced Kubernetes resources.'),
}).describe('A list of namespaced Kubernetes resources.')

export type NamespacedNames = typeof NamespacedNamesSchema.infer

export const NamespacesSchema = type({
  'namespaces?': type('string[]').describe('A list of Kubernetes Namespaces'),
}).describe('A list of Kubernetes Namespaces')

export type Namespaces = typeof NamespacesSchema.infer

export const BackupSchema = type({
  'allNamespaces?': type('boolean').describe(
    'Output only. If True, all namespaces were included in the Backup.',
  ),
  'clusterMetadata?': ClusterMetadataSchema.describe(
    'Output only. Information about the GKE cluster from which this Backup was created.',
  ),
  'completeTime?': type('string').describe('Output only. Completion time of the Backup'),
  'configBackupSizeBytes?': type('string').describe(
    'Output only. The size of the config backup in bytes.',
  ),
  'containsSecrets?': type('boolean').describe(
    "Output only. Whether or not the Backup contains Kubernetes Secrets. Controlled by the parent BackupPlan's include_secrets value.",
  ),
  'containsVolumeData?': type('boolean').describe(
    "Output only. Whether or not the Backup contains volume data. Controlled by the parent BackupPlan's include_volume_data value.",
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp when this Backup resource was created.',
  ),
  'deleteLockDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum age for this Backup (in days). If this field is set to a non-zero value, the Backup will be "locked" against deletion (either manual or automatic deletion) for the number of days provided (measured from the creation time of the Backup). MUST be an integer value between 0-90 (inclusive). Defaults to parent BackupPlan\'s backup_delete_lock_days setting and may only be increased (either at creation time or in a subsequent update).',
  ),
  'deleteLockExpireTime?': type('string').describe(
    'Output only. The time at which an existing delete lock will expire for this backup (calculated from create_time + delete_lock_days).',
  ),
  'description?': type('string').describe('User specified descriptive string for this Backup.'),
  'encryptionKey?': EncryptionKeySchema.describe(
    "Output only. The customer managed encryption key that was used to encrypt the Backup's artifacts. Inherited from the parent BackupPlan's encryption_key value.",
  ),
  'etag?': type('string').describe(
    'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform backup updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackup`, and systems are expected to put that etag in the request to `UpdateBackup` or `DeleteBackup` to ensure that their change will be applied to the same version of the resource.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('A set of custom labels supplied by user.'),
  'manual?': type('boolean').describe(
    'Output only. This flag indicates whether this Backup resource was created manually by a user or via a schedule in the BackupPlan. A value of True means that the Backup was created manually.',
  ),
  'name?': type('string').describe(
    'Output only. The fully qualified name of the Backup. `projects/*/locations/*/backupPlans/*/backups/*`',
  ),
  'podCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The total number of Kubernetes Pods contained in the Backup.',
  ),
  'resourceCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The total number of Kubernetes resources included in the Backup.',
  ),
  'retainDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The age (in days) after which this Backup will be automatically deleted. Must be an integer value >= 0: - If 0, no automatic deletion will occur for this Backup. - If not 0, this must be >= delete_lock_days and <= 365. Once a Backup is created, this value may only be increased. Defaults to the parent BackupPlan's backup_retain_days value.",
  ),
  'retainExpireTime?': type('string').describe(
    'Output only. The time at which this Backup will be automatically deleted (calculated from create_time + retain_days).',
  ),
  'selectedApplications?': NamespacedNamesSchema.describe(
    'Output only. If set, the list of ProtectedApplications whose resources were included in the Backup.',
  ),
  'selectedNamespaces?': NamespacesSchema.describe(
    'Output only. If set, the list of namespaces that were included in the Backup.',
  ),
  'sizeBytes?': type('string').describe(
    'Output only. The total size of the Backup in bytes = config backup size + sum(volume backup sizes)',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'DELETING'",
  ).describe('Output only. Current state of the Backup'),
  'stateReason?': type('string').describe(
    'Output only. Human-readable description of why the backup is in the current `state`.',
  ),
  'uid?': type('string').describe(
    'Output only. Server generated global unique identifier of [UUID4](https://en.wikipedia.org/wiki/Universally_unique_identifier)',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when this Backup resource was last updated.',
  ),
  'volumeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The total number of volume backups contained in the Backup.',
  ),
}).describe(
  'Represents a request to perform a single point-in-time capture of some portion of the state of a GKE cluster, the record of the backup operation itself, and an anchor for the underlying artifacts that comprise the Backup (the config backup and VolumeBackups). Next id: 28',
)

export type Backup = typeof BackupSchema.infer

export const BackupConfigSchema = type({
  'allNamespaces?': type('boolean').describe('If True, include all namespaced resources'),
  'encryptionKey?': EncryptionKeySchema.describe(
    'This defines a customer managed encryption key that will be used to encrypt the "config" portion (the Kubernetes resources) of Backups created via this plan. Default (empty): Config backup artifacts will not be encrypted.',
  ),
  'includeSecrets?': type('boolean').describe(
    'This flag specifies whether Kubernetes Secret resources should be included when they fall into the scope of Backups. Default: False',
  ),
  'includeVolumeData?': type('boolean').describe(
    'This flag specifies whether volume data should be backed up when PVCs are included in the scope of a Backup. Default: False',
  ),
  'selectedApplications?': NamespacedNamesSchema.describe(
    'If set, include just the resources referenced by the listed ProtectedApplications.',
  ),
  'selectedNamespaces?': NamespacesSchema.describe(
    'If set, include just the resources in the listed namespaces.',
  ),
}).describe('BackupConfig defines the configuration of Backups created via this BackupPlan.')

export type BackupConfig = typeof BackupConfigSchema.infer

export const ScheduleSchema = type({
  'cronSchedule?': type('string').describe(
    'A standard [cron](https://wikipedia.com/wiki/cron) string that defines a repeating schedule for creating Backups via this BackupPlan. If this is defined, then backup_retain_days must also be defined. Default (empty): no automatic backup creation will occur.',
  ),
  'paused?': type('boolean').describe(
    'This flag denotes whether automatic Backup creation is paused for this BackupPlan. Default: False',
  ),
}).describe(
  'Schedule defines scheduling parameters for automatically creating Backups via this BackupPlan.',
)

export type Schedule = typeof ScheduleSchema.infer

export const RetentionPolicySchema = type({
  'backupDeleteLockDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Minimum age for Backups created via this BackupPlan (in days). This field MUST be an integer value between 0-90 (inclusive). A Backup created under this BackupPlan will NOT be deletable until it reaches Backup's (create_time + backup_delete_lock_days). Updating this field of a BackupPlan does NOT affect existing Backups under it. Backups created AFTER a successful update will inherit the new value. Default: 0 (no delete blocking)",
  ),
  'backupRetainDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The default maximum age of a Backup created via this BackupPlan. This field MUST be an integer value >= 0 and <= 365. If specified, a Backup created under this BackupPlan will be automatically deleted after its age reaches (create_time + backup_retain_days). If not specified, Backups created under this BackupPlan will NOT be subject to automatic deletion. Updating this field does NOT affect existing Backups under it. Backups created AFTER a successful update will automatically pick up the new value. NOTE: backup_retain_days must be >= backup_delete_lock_days. If cron_schedule is defined, then this must be <= 360 * the creation interval. Default: 0 (no automatic deletion)',
  ),
  'locked?': type('boolean').describe(
    'This flag denotes whether the retention policy of this BackupPlan is locked. If set to True, no further update is allowed on this policy, including the `locked` field itself. Default: False',
  ),
}).describe('RetentionPolicy defines a Backup retention policy for a BackupPlan.')

export type RetentionPolicy = typeof RetentionPolicySchema.infer

export const BackupPlanSchema = type({
  'backupConfig?': BackupConfigSchema.describe(
    'Defines the configuration of Backups created via this BackupPlan.',
  ),
  'backupSchedule?': ScheduleSchema.describe(
    'Defines a schedule for automatic Backup creation via this BackupPlan.',
  ),
  'cluster?': type('string').describe(
    'Required. Immutable. The source cluster from which Backups will be created via this BackupPlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`',
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp when this BackupPlan resource was created.',
  ),
  'deactivated?': type('boolean').describe(
    'This flag indicates whether this BackupPlan has been deactivated. Setting this field to True locks the BackupPlan such that no further updates will be allowed (except deletes), including the deactivated field itself. It also prevents any new Backups from being created via this BackupPlan (including scheduled Backups). Default: False',
  ),
  'description?': type('string').describe('User specified descriptive string for this BackupPlan.'),
  'etag?': type('string').describe(
    "Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup plan from overwriting each other. It is strongly suggested that systems make use of the 'etag' in the read-modify-write cycle to perform BackupPlan updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackupPlan`, and systems are expected to put that etag in the request to `UpdateBackupPlan` or `DeleteBackupPlan` to ensure that their change will be applied to the same version of the resource.",
  ),
  'labels?': type({ '[string]': 'string' }).describe('A set of custom labels supplied by user.'),
  'name?': type('string').describe(
    'Output only. The full name of the BackupPlan resource. Format: `projects/*/locations/*/backupPlans/*`',
  ),
  'protectedPodCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Output only. The number of Kubernetes Pods backed up in the last successful Backup created via this BackupPlan.',
  ),
  'retentionPolicy?': RetentionPolicySchema.describe(
    'RetentionPolicy governs lifecycle of Backups created under this plan.',
  ),
  'uid?': type('string').describe(
    'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when this BackupPlan resource was last updated.',
  ),
}).describe('Defines the configuration and scheduling for a "line" of Backups.')

export type BackupPlan = typeof BackupPlanSchema.infer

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

export const GroupKindSchema = type({
  'resourceGroup?': type('string').describe(
    'API group string of a Kubernetes resource, e.g. "apiextensions.k8s.io", "storage.k8s.io", etc. Note: use empty string for core API group',
  ),
  'resourceKind?': type('string').describe(
    'Kind of a Kubernetes resource, e.g. "CustomResourceDefinition", "StorageClass", etc.',
  ),
}).describe(
  'This is a direct map to the Kubernetes GroupKind type [GroupKind](https://godoc.org/k8s.io/apimachinery/pkg/runtime/schema#GroupKind) and is used for identifying specific "types" of resources to restore.',
)

export type GroupKind = typeof GroupKindSchema.infer

export const ClusterResourceRestoreScopeSchema = type({
  'selectedGroupKinds?': type(GroupKindSchema)
    .array()
    .describe(
      'A list of cluster-scoped resource group kinds to restore from the backup. If specified, only the selected resources will be restored. Mutually exclusive to any other field in the message.',
    ),
}).describe(
  'Defines the scope of cluster-scoped resources to restore. Some group kinds are not reasonable choices for a restore, and will cause an error if selected here. Any scope selection that would restore "all valid" resources automatically excludes these group kinds. - gkebackup.gke.io/BackupJob - gkebackup.gke.io/RestoreJob - metrics.k8s.io/NodeMetrics - migration.k8s.io/StorageState - migration.k8s.io/StorageVersionMigration - Node - snapshot.storage.k8s.io/VolumeSnapshotContent - storage.k8s.io/CSINode Some group kinds are driven by restore configuration elsewhere, and will cause an error if selected here. - Namespace - PersistentVolume',
)

export type ClusterResourceRestoreScope = typeof ClusterResourceRestoreScopeSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GoogleLongrunningCancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type GoogleLongrunningCancelOperationRequest =
  typeof GoogleLongrunningCancelOperationRequestSchema.infer

export const GoogleRpcStatusSchema = type({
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

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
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

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const ListBackupPlansResponseSchema = type({
  'backupPlans?': type(BackupPlanSchema)
    .array()
    .describe('The list of BackupPlans matching the given criteria.'),
  'nextPageToken?': type('string').describe(
    'A token which may be sent as page_token in a subsequent `ListBackupPlans` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for ListBackupPlans.')

export type ListBackupPlansResponse = typeof ListBackupPlansResponseSchema.infer

export const ListBackupsResponseSchema = type({
  'backups?': type(BackupSchema)
    .array()
    .describe('The list of Backups matching the given criteria.'),
  'nextPageToken?': type('string').describe(
    'A token which may be sent as page_token in a subsequent `ListBackups` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
  ),
}).describe('Response message for ListBackups.')

export type ListBackupsResponse = typeof ListBackupsResponseSchema.infer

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

export const SubstitutionRuleSchema = type({
  'newValue?': type('string').describe(
    'This is the new value to set for any fields that pass the filtering and selection criteria. To remove a value from a Kubernetes resource, either leave this field unspecified, or set it to the empty string ("").',
  ),
  'originalValuePattern?': type('string').describe(
    '(Filtering parameter) This is a [regular expression] (https://en.wikipedia.org/wiki/Regular_expression) that is compared against the fields matched by the target_json_path expression (and must also have passed the previous filters). Substitution will not be performed against fields whose value does not match this expression. If this field is NOT specified, then ALL fields matched by the target_json_path expression will undergo substitution. Note that an empty (e.g., "", rather than unspecified) value for this field will only match empty fields.',
  ),
  'targetGroupKinds?': type(GroupKindSchema)
    .array()
    .describe(
      '(Filtering parameter) Any resource subject to substitution must belong to one of the listed "types". If this field is not provided, no type filtering will be performed (all resources of all types matching previous filtering parameters will be candidates for substitution).',
    ),
  'targetJsonPath?': type('string').describe(
    'Required. This is a [JSONPath] (https://kubernetes.io/docs/reference/kubectl/jsonpath/) expression that matches specific fields of candidate resources and it operates as both a filtering parameter (resources that are not matched with this expression will not be candidates for substitution) as well as a field identifier (identifies exactly which fields out of the candidate resources will be modified).',
  ),
  'targetNamespaces?': type('string[]').describe(
    '(Filtering parameter) Any resource subject to substitution must be contained within one of the listed Kubernetes Namespace in the Backup. If this field is not provided, no namespace filtering will be performed (all resources in all Namespaces, including all cluster-scoped resources, will be candidates for substitution). To mix cluster-scoped and namespaced resources in the same rule, use an empty string ("") as one of the target namespaces.',
  ),
}).describe(
  'A transformation rule to be applied against Kubernetes resources as they are selected for restoration from a Backup. A rule contains both filtering logic (which resources are subject to substitution) and substitution logic.',
)

export type SubstitutionRule = typeof SubstitutionRuleSchema.infer

export const RestoreConfigSchema = type({
  'allNamespaces?': type('boolean').describe(
    'Restore all namespaced resources in the Backup if set to "True". Specifying this field to "False" is an error.',
  ),
  'clusterResourceConflictPolicy?': type(
    "'CLUSTER_RESOURCE_CONFLICT_POLICY_UNSPECIFIED' | 'USE_EXISTING_VERSION' | 'USE_BACKUP_VERSION'",
  ).describe(
    'Defines the behavior for handling the situation where cluster-scoped resources being restored already exist in the target cluster. This MUST be set to a value other than CLUSTER_RESOURCE_CONFLICT_POLICY_UNSPECIFIED if cluster_resource_restore_scope is not empty.',
  ),
  'clusterResourceRestoreScope?': ClusterResourceRestoreScopeSchema.describe(
    'Identifies the cluster-scoped resources to restore from the Backup. Not specifying it means NO cluster resource will be restored.',
  ),
  'namespacedResourceRestoreMode?': type(
    "'NAMESPACED_RESOURCE_RESTORE_MODE_UNSPECIFIED' | 'DELETE_AND_RESTORE' | 'FAIL_ON_CONFLICT'",
  ).describe(
    'Defines the behavior for handling the situation where sets of namespaced resources being restored already exist in the target cluster. This MUST be set to a value other than NAMESPACED_RESOURCE_RESTORE_MODE_UNSPECIFIED.',
  ),
  'selectedApplications?': NamespacedNamesSchema.describe(
    'A list of selected ProtectedApplications to restore. The listed ProtectedApplications and all the resources to which they refer will be restored.',
  ),
  'selectedNamespaces?': NamespacesSchema.describe(
    'A list of selected Namespaces to restore from the Backup. The listed Namespaces and all resources contained in them will be restored.',
  ),
  'substitutionRules?': type(SubstitutionRuleSchema)
    .array()
    .describe(
      'A list of transformation rules to be applied against Kubernetes resources as they are selected for restoration from a Backup. Rules are executed in order defined - this order matters, as changes made by a rule may impact the filtering logic of subsequent rules. An empty list means no substitution will occur.',
    ),
  'volumeDataRestorePolicy?': type(
    "'VOLUME_DATA_RESTORE_POLICY_UNSPECIFIED' | 'RESTORE_VOLUME_DATA_FROM_BACKUP' | 'REUSE_VOLUME_HANDLE_FROM_BACKUP' | 'NO_VOLUME_DATA_RESTORATION'",
  ).describe(
    'Specifies the mechanism to be used to restore volume data. Default: VOLUME_DATA_RESTORE_POLICY_UNSPECIFIED (will be treated as NO_VOLUME_DATA_RESTORATION).',
  ),
}).describe('Configuration of a restore. Next id: 12')

export type RestoreConfig = typeof RestoreConfigSchema.infer

export const RestorePlanSchema = type({
  'backupPlan?': type('string').describe(
    'Required. Immutable. A reference to the BackupPlan from which Backups may be used as the source for Restores created via this RestorePlan. Format: `projects/*/locations/*/backupPlans/*`.',
  ),
  'cluster?': type('string').describe(
    "Required. Immutable. The target cluster into which Restores created via this RestorePlan will restore data. NOTE: the cluster's region must be the same as the RestorePlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`",
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp when this RestorePlan resource was created.',
  ),
  'description?': type('string').describe(
    'User specified descriptive string for this RestorePlan.',
  ),
  'etag?': type('string').describe(
    'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestorePlan`, and systems are expected to put that etag in the request to `UpdateRestorePlan` or `DeleteRestorePlan` to ensure that their change will be applied to the same version of the resource.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('A set of custom labels supplied by user.'),
  'name?': type('string').describe(
    'Output only. The full name of the RestorePlan resource. Format: `projects/*/locations/*/restorePlans/*`.',
  ),
  'restoreConfig?': RestoreConfigSchema.describe(
    'Required. Configuration of Restores created via this RestorePlan.',
  ),
  'uid?': type('string').describe(
    'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when this RestorePlan resource was last updated.',
  ),
}).describe(
  'The configuration of a potential series of Restore operations to be performed against Backups belong to a particular BackupPlan. Next id: 13',
)

export type RestorePlan = typeof RestorePlanSchema.infer

export const ListRestorePlansResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token which may be sent as page_token in a subsequent `ListRestorePlans` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
  ),
  'restorePlans?': type(RestorePlanSchema)
    .array()
    .describe('The list of RestorePlans matching the given criteria.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for ListRestorePlans.')

export type ListRestorePlansResponse = typeof ListRestorePlansResponseSchema.infer

export const RestoreSchema = type({
  'backup?': type('string').describe(
    "Required. Immutable. A reference to the Backup used as the source from which this Restore will restore. Note that this Backup must be a sub-resource of the RestorePlan's backup_plan. Format: `projects/*/locations/*/backupPlans/*/backups/*`.",
  ),
  'cluster?': type('string').describe(
    "Output only. The target cluster into which this Restore will restore data. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` Inherited from parent RestorePlan's cluster value.",
  ),
  'completeTime?': type('string').describe(
    'Output only. Timestamp of when the restore operation completed.',
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp when this Restore resource was created.',
  ),
  'description?': type('string').describe('User specified descriptive string for this Restore.'),
  'etag?': type('string').describe(
    'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestore`, and systems are expected to put that etag in the request to `UpdateRestore` or `DeleteRestore` to ensure that their change will be applied to the same version of the resource.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('A set of custom labels supplied by user.'),
  'name?': type('string').describe(
    'Output only. The full name of the Restore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*`',
  ),
  'resourcesExcludedCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of resources excluded during the restore execution.'),
  'resourcesFailedCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Output only. Number of resources that failed to be restored during the restore execution.',
  ),
  'resourcesRestoredCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of resources restored during the restore execution.'),
  'restoreConfig?': RestoreConfigSchema.describe(
    "Output only. Configuration of the Restore. Inherited from parent RestorePlan's restore_config.",
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'DELETING'",
  ).describe('Output only. The current state of the Restore.'),
  'stateReason?': type('string').describe(
    'Output only. Human-readable description of why the Restore is in its current state.',
  ),
  'uid?': type('string').describe(
    'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when this Restore resource was last updated.',
  ),
  'volumesRestoredCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of volumes restored during the restore execution.'),
}).describe(
  'Represents both a request to Restore some portion of a Backup into a target GKE cluster and a record of the restore operation itself. Next id: 18',
)

export type Restore = typeof RestoreSchema.infer

export const ListRestoresResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token which may be sent as page_token in a subsequent `ListRestores` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
  ),
  'restores?': type(RestoreSchema)
    .array()
    .describe('The list of Restores matching the given criteria.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for ListRestores.')

export type ListRestoresResponse = typeof ListRestoresResponseSchema.infer

export const VolumeBackupSchema = type({
  'completeTime?': type('string').describe(
    'Output only. The timestamp when the associated underlying volume backup operation completed.',
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp when this VolumeBackup resource was created.',
  ),
  'diskSizeBytes?': type('string').describe(
    'Output only. The minimum size of the disk to which this VolumeBackup can be restored.',
  ),
  'etag?': type('string').describe(
    'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a volume backup from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform volume backup updates in order to avoid race conditions.',
  ),
  'format?': type("'VOLUME_BACKUP_FORMAT_UNSPECIFIED' | 'GCE_PERSISTENT_DISK'").describe(
    'Output only. The format used for the volume backup.',
  ),
  'name?': type('string').describe(
    'Output only. The full name of the VolumeBackup resource. Format: `projects/*/locations/*/backupPlans/*/backups/*/volumeBackups/*`.',
  ),
  'sourcePvc?': NamespacedNameSchema.describe(
    'Output only. A reference to the source Kubernetes PVC from which this VolumeBackup was created.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'SNAPSHOTTING' | 'UPLOADING' | 'SUCCEEDED' | 'FAILED' | 'DELETING'",
  ).describe('Output only. The current state of this VolumeBackup.'),
  'stateMessage?': type('string').describe(
    'Output only. A human readable message explaining why the VolumeBackup is in its current state.',
  ),
  'storageBytes?': type('string').describe(
    'Output only. The aggregate size of the underlying artifacts associated with this VolumeBackup in the backup storage. This may change over time when multiple backups of the same volume share the same backup storage location. In particular, this is likely to increase in size when the immediately preceding backup of the same volume is deleted.',
  ),
  'uid?': type('string').describe(
    'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when this VolumeBackup resource was last updated.',
  ),
  'volumeBackupHandle?': type('string').describe(
    'Output only. A storage system-specific opaque handle to the underlying volume backup.',
  ),
}).describe(
  'Represents the backup of a specific persistent volume as a component of a Backup - both the record of the operation and a pointer to the underlying storage-specific artifacts. Next id: 14',
)

export type VolumeBackup = typeof VolumeBackupSchema.infer

export const ListVolumeBackupsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token which may be sent as page_token in a subsequent `ListVolumeBackups` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
  ),
  'volumeBackups?': type(VolumeBackupSchema)
    .array()
    .describe('The list of VolumeBackups matching the given criteria.'),
}).describe('Response message for ListVolumeBackups.')

export type ListVolumeBackupsResponse = typeof ListVolumeBackupsResponseSchema.infer

export const VolumeRestoreSchema = type({
  'completeTime?': type('string').describe(
    'Output only. The timestamp when the associated underlying volume restoration completed.',
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp when this VolumeRestore resource was created.',
  ),
  'etag?': type('string').describe(
    'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a volume restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform volume restore updates in order to avoid race conditions.',
  ),
  'name?': type('string').describe(
    'Output only. Full name of the VolumeRestore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*/volumeRestores/*`',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'RESTORING' | 'SUCCEEDED' | 'FAILED' | 'DELETING'",
  ).describe('Output only. The current state of this VolumeRestore.'),
  'stateMessage?': type('string').describe(
    'Output only. A human readable message explaining why the VolumeRestore is in its current state.',
  ),
  'targetPvc?': NamespacedNameSchema.describe(
    'Output only. The reference to the target Kubernetes PVC to be restored.',
  ),
  'uid?': type('string').describe(
    'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when this VolumeRestore resource was last updated.',
  ),
  'volumeBackup?': type('string').describe(
    'Output only. The full name of the VolumeBackup from which the volume will be restored. Format: `projects/*/locations/*/backupPlans/*/backups/*/volumeBackups/*`.',
  ),
  'volumeHandle?': type('string').describe(
    'Output only. A storage system-specific opaque handler to the underlying volume created for the target PVC from the volume backup.',
  ),
  'volumeType?': type("'VOLUME_TYPE_UNSPECIFIED' | 'GCE_PERSISTENT_DISK'").describe(
    'Output only. The type of volume provisioned',
  ),
}).describe('Represents the operation of restoring a volume from a VolumeBackup. Next id: 13')

export type VolumeRestore = typeof VolumeRestoreSchema.infer

export const ListVolumeRestoresResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token which may be sent as page_token in a subsequent `ListVolumeRestores` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
  ),
  'volumeRestores?': type(VolumeRestoreSchema)
    .array()
    .describe('The list of VolumeRestores matching the given criteria.'),
}).describe('Response message for ListVolumeRestores.')

export type ListVolumeRestoresResponse = typeof ListVolumeRestoresResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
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
  response: { '~standard': VolumeRestoreSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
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
      'etag?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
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
  json: { '~standard': RestoreSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const deleteV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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
  json: { '~standard': GoogleLongrunningCancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ParentBackupPlansHandler = defineHandler({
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
  response: { '~standard': ListBackupPlansResponseSchema['~standard'] },
})

export const postV1ParentBackupPlansHandler = defineHandler({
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
      'backupPlanId?': 'string',
    })['~standard'],
  },
  json: { '~standard': BackupPlanSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentBackupsHandler = defineHandler({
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

export const postV1ParentBackupsHandler = defineHandler({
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
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentRestorePlansHandler = defineHandler({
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
  response: { '~standard': ListRestorePlansResponseSchema['~standard'] },
})

export const postV1ParentRestorePlansHandler = defineHandler({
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
      'restorePlanId?': 'string',
    })['~standard'],
  },
  json: { '~standard': RestorePlanSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentRestoresHandler = defineHandler({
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
  response: { '~standard': ListRestoresResponseSchema['~standard'] },
})

export const postV1ParentRestoresHandler = defineHandler({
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
      'restoreId?': 'string',
    })['~standard'],
  },
  json: { '~standard': RestoreSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentVolumeBackupsHandler = defineHandler({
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
  response: { '~standard': ListVolumeBackupsResponseSchema['~standard'] },
})

export const getV1ParentVolumeRestoresHandler = defineHandler({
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
  response: { '~standard': ListVolumeRestoresResponseSchema['~standard'] },
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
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
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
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

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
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
