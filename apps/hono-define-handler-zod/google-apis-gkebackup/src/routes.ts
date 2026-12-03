import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const ClusterMetadataSchema = z
  .object({
    anthosVersion: z.string().meta({ description: 'Anthos version' }).exactOptional(),
    backupCrdVersions: z
      .record(z.string(), z.string())
      .meta({ description: 'A list of the Backup for GKE CRD versions found in the cluster.' })
      .exactOptional(),
    cluster: z
      .string()
      .meta({
        description:
          "The source cluster from which this Backup was created. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` This is inherited from the parent BackupPlan's cluster field.",
      })
      .exactOptional(),
    gkeVersion: z.string().meta({ description: 'GKE version' }).exactOptional(),
    k8sVersion: z
      .string()
      .meta({ description: 'The Kubernetes server version of the source cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the GKE cluster from which this Backup was created.' })

export type ClusterMetadata = z.infer<typeof ClusterMetadataSchema>

export const EncryptionKeySchema = z
  .object({
    gcpKmsEncryptionKey: z
      .string()
      .meta({
        description:
          'Google Cloud KMS encryption key. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defined a customer managed encryption key that will be used to encrypt Backup artifacts.',
  })

export type EncryptionKey = z.infer<typeof EncryptionKeySchema>

export const NamespacedNameSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the Kubernetes resource.' }).exactOptional(),
    namespace: z
      .string()
      .meta({ description: 'The Namespace of the Kubernetes resource.' })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a namespaced resource in Kubernetes.' })

export type NamespacedName = z.infer<typeof NamespacedNameSchema>

export const NamespacedNamesSchema = z
  .object({
    namespacedNames: z
      .array(NamespacedNameSchema)
      .meta({ description: 'A list of namespaced Kubernetes resources.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of namespaced Kubernetes resources.' })

export type NamespacedNames = z.infer<typeof NamespacedNamesSchema>

export const NamespacesSchema = z
  .object({
    namespaces: z
      .array(z.string())
      .meta({ description: 'A list of Kubernetes Namespaces' })
      .exactOptional(),
  })
  .meta({ description: 'A list of Kubernetes Namespaces' })

export type Namespaces = z.infer<typeof NamespacesSchema>

export const BackupSchema = z
  .object({
    allNamespaces: z
      .boolean()
      .meta({
        description: 'Output only. If True, all namespaces were included in the Backup.',
        readOnly: true,
      })
      .exactOptional(),
    clusterMetadata: ClusterMetadataSchema.meta({
      description:
        'Output only. Information about the GKE cluster from which this Backup was created.',
      readOnly: true,
    }).exactOptional(),
    completeTime: z
      .string()
      .meta({ description: 'Output only. Completion time of the Backup', readOnly: true })
      .exactOptional(),
    configBackupSizeBytes: z
      .string()
      .meta({ description: 'Output only. The size of the config backup in bytes.', readOnly: true })
      .exactOptional(),
    containsSecrets: z
      .boolean()
      .meta({
        description:
          "Output only. Whether or not the Backup contains Kubernetes Secrets. Controlled by the parent BackupPlan's include_secrets value.",
        readOnly: true,
      })
      .exactOptional(),
    containsVolumeData: z
      .boolean()
      .meta({
        description:
          "Output only. Whether or not the Backup contains volume data. Controlled by the parent BackupPlan's include_volume_data value.",
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this Backup resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    deleteLockDays: z
      .int32()
      .meta({
        description:
          'Minimum age for this Backup (in days). If this field is set to a non-zero value, the Backup will be "locked" against deletion (either manual or automatic deletion) for the number of days provided (measured from the creation time of the Backup). MUST be an integer value between 0-90 (inclusive). Defaults to parent BackupPlan\'s backup_delete_lock_days setting and may only be increased (either at creation time or in a subsequent update).',
      })
      .exactOptional(),
    deleteLockExpireTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which an existing delete lock will expire for this backup (calculated from create_time + delete_lock_days).',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User specified descriptive string for this Backup.' })
      .exactOptional(),
    encryptionKey: EncryptionKeySchema.meta({
      description:
        "Output only. The customer managed encryption key that was used to encrypt the Backup's artifacts. Inherited from the parent BackupPlan's encryption_key value.",
      readOnly: true,
    }).exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform backup updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackup`, and systems are expected to put that etag in the request to `UpdateBackup` or `DeleteBackup` to ensure that their change will be applied to the same version of the resource.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'A set of custom labels supplied by user.' })
      .exactOptional(),
    manual: z
      .boolean()
      .meta({
        description:
          'Output only. This flag indicates whether this Backup resource was created manually by a user or via a schedule in the BackupPlan. A value of True means that the Backup was created manually.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The fully qualified name of the Backup. `projects/*/locations/*/backupPlans/*/backups/*`',
        readOnly: true,
      })
      .exactOptional(),
    podCount: z
      .int32()
      .meta({
        description: 'Output only. The total number of Kubernetes Pods contained in the Backup.',
        readOnly: true,
      })
      .exactOptional(),
    resourceCount: z
      .int32()
      .meta({
        description:
          'Output only. The total number of Kubernetes resources included in the Backup.',
        readOnly: true,
      })
      .exactOptional(),
    retainDays: z
      .int32()
      .meta({
        description:
          "The age (in days) after which this Backup will be automatically deleted. Must be an integer value >= 0: - If 0, no automatic deletion will occur for this Backup. - If not 0, this must be >= delete_lock_days and <= 365. Once a Backup is created, this value may only be increased. Defaults to the parent BackupPlan's backup_retain_days value.",
      })
      .exactOptional(),
    retainExpireTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which this Backup will be automatically deleted (calculated from create_time + retain_days).',
        readOnly: true,
      })
      .exactOptional(),
    selectedApplications: NamespacedNamesSchema.meta({
      description:
        'Output only. If set, the list of ProtectedApplications whose resources were included in the Backup.',
      readOnly: true,
    }).exactOptional(),
    selectedNamespaces: NamespacesSchema.meta({
      description: 'Output only. If set, the list of namespaces that were included in the Backup.',
      readOnly: true,
    }).exactOptional(),
    sizeBytes: z
      .string()
      .meta({
        description:
          'Output only. The total size of the Backup in bytes = config backup size + sum(volume backup sizes)',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'DELETING'])
      .meta({ description: 'Output only. Current state of the Backup', readOnly: true })
      .exactOptional(),
    stateReason: z
      .string()
      .meta({
        description:
          'Output only. Human-readable description of why the backup is in the current `state`.',
        readOnly: true,
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server generated global unique identifier of [UUID4](https://en.wikipedia.org/wiki/Universally_unique_identifier)',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this Backup resource was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    volumeCount: z
      .int32()
      .meta({
        description: 'Output only. The total number of volume backups contained in the Backup.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request to perform a single point-in-time capture of some portion of the state of a GKE cluster, the record of the backup operation itself, and an anchor for the underlying artifacts that comprise the Backup (the config backup and VolumeBackups). Next id: 28',
  })

export type Backup = z.infer<typeof BackupSchema>

export const BackupConfigSchema = z
  .object({
    allNamespaces: z
      .boolean()
      .meta({ description: 'If True, include all namespaced resources' })
      .exactOptional(),
    encryptionKey: EncryptionKeySchema.meta({
      description:
        'This defines a customer managed encryption key that will be used to encrypt the "config" portion (the Kubernetes resources) of Backups created via this plan. Default (empty): Config backup artifacts will not be encrypted.',
    }).exactOptional(),
    includeSecrets: z
      .boolean()
      .meta({
        description:
          'This flag specifies whether Kubernetes Secret resources should be included when they fall into the scope of Backups. Default: False',
      })
      .exactOptional(),
    includeVolumeData: z
      .boolean()
      .meta({
        description:
          'This flag specifies whether volume data should be backed up when PVCs are included in the scope of a Backup. Default: False',
      })
      .exactOptional(),
    selectedApplications: NamespacedNamesSchema.meta({
      description:
        'If set, include just the resources referenced by the listed ProtectedApplications.',
    }).exactOptional(),
    selectedNamespaces: NamespacesSchema.meta({
      description: 'If set, include just the resources in the listed namespaces.',
    }).exactOptional(),
  })
  .meta({
    description: 'BackupConfig defines the configuration of Backups created via this BackupPlan.',
  })

export type BackupConfig = z.infer<typeof BackupConfigSchema>

export const ScheduleSchema = z
  .object({
    cronSchedule: z
      .string()
      .meta({
        description:
          'A standard [cron](https://wikipedia.com/wiki/cron) string that defines a repeating schedule for creating Backups via this BackupPlan. If this is defined, then backup_retain_days must also be defined. Default (empty): no automatic backup creation will occur.',
      })
      .exactOptional(),
    paused: z
      .boolean()
      .meta({
        description:
          'This flag denotes whether automatic Backup creation is paused for this BackupPlan. Default: False',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Schedule defines scheduling parameters for automatically creating Backups via this BackupPlan.',
  })

export type Schedule = z.infer<typeof ScheduleSchema>

export const RetentionPolicySchema = z
  .object({
    backupDeleteLockDays: z
      .int32()
      .meta({
        description:
          "Minimum age for Backups created via this BackupPlan (in days). This field MUST be an integer value between 0-90 (inclusive). A Backup created under this BackupPlan will NOT be deletable until it reaches Backup's (create_time + backup_delete_lock_days). Updating this field of a BackupPlan does NOT affect existing Backups under it. Backups created AFTER a successful update will inherit the new value. Default: 0 (no delete blocking)",
      })
      .exactOptional(),
    backupRetainDays: z
      .int32()
      .meta({
        description:
          'The default maximum age of a Backup created via this BackupPlan. This field MUST be an integer value >= 0 and <= 365. If specified, a Backup created under this BackupPlan will be automatically deleted after its age reaches (create_time + backup_retain_days). If not specified, Backups created under this BackupPlan will NOT be subject to automatic deletion. Updating this field does NOT affect existing Backups under it. Backups created AFTER a successful update will automatically pick up the new value. NOTE: backup_retain_days must be >= backup_delete_lock_days. If cron_schedule is defined, then this must be <= 360 * the creation interval. Default: 0 (no automatic deletion)',
      })
      .exactOptional(),
    locked: z
      .boolean()
      .meta({
        description:
          'This flag denotes whether the retention policy of this BackupPlan is locked. If set to True, no further update is allowed on this policy, including the `locked` field itself. Default: False',
      })
      .exactOptional(),
  })
  .meta({ description: 'RetentionPolicy defines a Backup retention policy for a BackupPlan.' })

export type RetentionPolicy = z.infer<typeof RetentionPolicySchema>

export const BackupPlanSchema = z
  .object({
    backupConfig: BackupConfigSchema.meta({
      description: 'Defines the configuration of Backups created via this BackupPlan.',
    }).exactOptional(),
    backupSchedule: ScheduleSchema.meta({
      description: 'Defines a schedule for automatic Backup creation via this BackupPlan.',
    }).exactOptional(),
    cluster: z
      .string()
      .meta({
        description:
          'Required. Immutable. The source cluster from which Backups will be created via this BackupPlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this BackupPlan resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    deactivated: z
      .boolean()
      .meta({
        description:
          'This flag indicates whether this BackupPlan has been deactivated. Setting this field to True locks the BackupPlan such that no further updates will be allowed (except deletes), including the deactivated field itself. It also prevents any new Backups from being created via this BackupPlan (including scheduled Backups). Default: False',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User specified descriptive string for this BackupPlan.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          "Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup plan from overwriting each other. It is strongly suggested that systems make use of the 'etag' in the read-modify-write cycle to perform BackupPlan updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackupPlan`, and systems are expected to put that etag in the request to `UpdateBackupPlan` or `DeleteBackupPlan` to ensure that their change will be applied to the same version of the resource.",
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'A set of custom labels supplied by user.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The full name of the BackupPlan resource. Format: `projects/*/locations/*/backupPlans/*`',
        readOnly: true,
      })
      .exactOptional(),
    protectedPodCount: z
      .int32()
      .meta({
        description:
          'Output only. The number of Kubernetes Pods backed up in the last successful Backup created via this BackupPlan.',
        readOnly: true,
      })
      .exactOptional(),
    retentionPolicy: RetentionPolicySchema.meta({
      description: 'RetentionPolicy governs lifecycle of Backups created under this plan.',
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this BackupPlan resource was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the configuration and scheduling for a "line" of Backups.' })

export type BackupPlan = z.infer<typeof BackupPlanSchema>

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

export const GroupKindSchema = z
  .object({
    resourceGroup: z
      .string()
      .meta({
        description:
          'API group string of a Kubernetes resource, e.g. "apiextensions.k8s.io", "storage.k8s.io", etc. Note: use empty string for core API group',
      })
      .exactOptional(),
    resourceKind: z
      .string()
      .meta({
        description:
          'Kind of a Kubernetes resource, e.g. "CustomResourceDefinition", "StorageClass", etc.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This is a direct map to the Kubernetes GroupKind type [GroupKind](https://godoc.org/k8s.io/apimachinery/pkg/runtime/schema#GroupKind) and is used for identifying specific "types" of resources to restore.',
  })

export type GroupKind = z.infer<typeof GroupKindSchema>

export const ClusterResourceRestoreScopeSchema = z
  .object({
    selectedGroupKinds: z
      .array(GroupKindSchema)
      .meta({
        description:
          'A list of cluster-scoped resource group kinds to restore from the backup. If specified, only the selected resources will be restored. Mutually exclusive to any other field in the message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the scope of cluster-scoped resources to restore. Some group kinds are not reasonable choices for a restore, and will cause an error if selected here. Any scope selection that would restore "all valid" resources automatically excludes these group kinds. - gkebackup.gke.io/BackupJob - gkebackup.gke.io/RestoreJob - metrics.k8s.io/NodeMetrics - migration.k8s.io/StorageState - migration.k8s.io/StorageVersionMigration - Node - snapshot.storage.k8s.io/VolumeSnapshotContent - storage.k8s.io/CSINode Some group kinds are driven by restore configuration elsewhere, and will cause an error if selected here. - Namespace - PersistentVolume',
  })

export type ClusterResourceRestoreScope = z.infer<typeof ClusterResourceRestoreScopeSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GoogleLongrunningCancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type GoogleLongrunningCancelOperationRequest = z.infer<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = z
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

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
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

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const ListBackupPlansResponseSchema = z
  .object({
    backupPlans: z
      .array(BackupPlanSchema)
      .meta({ description: 'The list of BackupPlans matching the given criteria.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which may be sent as page_token in a subsequent `ListBackupPlans` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListBackupPlans.' })

export type ListBackupPlansResponse = z.infer<typeof ListBackupPlansResponseSchema>

export const ListBackupsResponseSchema = z
  .object({
    backups: z
      .array(BackupSchema)
      .meta({ description: 'The list of Backups matching the given criteria.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which may be sent as page_token in a subsequent `ListBackups` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListBackups.' })

export type ListBackupsResponse = z.infer<typeof ListBackupsResponseSchema>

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

export const SubstitutionRuleSchema = z
  .object({
    newValue: z
      .string()
      .meta({
        description:
          'This is the new value to set for any fields that pass the filtering and selection criteria. To remove a value from a Kubernetes resource, either leave this field unspecified, or set it to the empty string ("").',
      })
      .exactOptional(),
    originalValuePattern: z
      .string()
      .meta({
        description:
          '(Filtering parameter) This is a [regular expression] (https://en.wikipedia.org/wiki/Regular_expression) that is compared against the fields matched by the target_json_path expression (and must also have passed the previous filters). Substitution will not be performed against fields whose value does not match this expression. If this field is NOT specified, then ALL fields matched by the target_json_path expression will undergo substitution. Note that an empty (e.g., "", rather than unspecified) value for this field will only match empty fields.',
      })
      .exactOptional(),
    targetGroupKinds: z
      .array(GroupKindSchema)
      .meta({
        description:
          '(Filtering parameter) Any resource subject to substitution must belong to one of the listed "types". If this field is not provided, no type filtering will be performed (all resources of all types matching previous filtering parameters will be candidates for substitution).',
      })
      .exactOptional(),
    targetJsonPath: z
      .string()
      .meta({
        description:
          'Required. This is a [JSONPath] (https://kubernetes.io/docs/reference/kubectl/jsonpath/) expression that matches specific fields of candidate resources and it operates as both a filtering parameter (resources that are not matched with this expression will not be candidates for substitution) as well as a field identifier (identifies exactly which fields out of the candidate resources will be modified).',
      })
      .exactOptional(),
    targetNamespaces: z
      .array(z.string())
      .meta({
        description:
          '(Filtering parameter) Any resource subject to substitution must be contained within one of the listed Kubernetes Namespace in the Backup. If this field is not provided, no namespace filtering will be performed (all resources in all Namespaces, including all cluster-scoped resources, will be candidates for substitution). To mix cluster-scoped and namespaced resources in the same rule, use an empty string ("") as one of the target namespaces.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A transformation rule to be applied against Kubernetes resources as they are selected for restoration from a Backup. A rule contains both filtering logic (which resources are subject to substitution) and substitution logic.',
  })

export type SubstitutionRule = z.infer<typeof SubstitutionRuleSchema>

export const RestoreConfigSchema = z
  .object({
    allNamespaces: z
      .boolean()
      .meta({
        description:
          'Restore all namespaced resources in the Backup if set to "True". Specifying this field to "False" is an error.',
      })
      .exactOptional(),
    clusterResourceConflictPolicy: z
      .enum([
        'CLUSTER_RESOURCE_CONFLICT_POLICY_UNSPECIFIED',
        'USE_EXISTING_VERSION',
        'USE_BACKUP_VERSION',
      ])
      .meta({
        description:
          'Defines the behavior for handling the situation where cluster-scoped resources being restored already exist in the target cluster. This MUST be set to a value other than CLUSTER_RESOURCE_CONFLICT_POLICY_UNSPECIFIED if cluster_resource_restore_scope is not empty.',
      })
      .exactOptional(),
    clusterResourceRestoreScope: ClusterResourceRestoreScopeSchema.meta({
      description:
        'Identifies the cluster-scoped resources to restore from the Backup. Not specifying it means NO cluster resource will be restored.',
    }).exactOptional(),
    namespacedResourceRestoreMode: z
      .enum([
        'NAMESPACED_RESOURCE_RESTORE_MODE_UNSPECIFIED',
        'DELETE_AND_RESTORE',
        'FAIL_ON_CONFLICT',
      ])
      .meta({
        description:
          'Defines the behavior for handling the situation where sets of namespaced resources being restored already exist in the target cluster. This MUST be set to a value other than NAMESPACED_RESOURCE_RESTORE_MODE_UNSPECIFIED.',
      })
      .exactOptional(),
    selectedApplications: NamespacedNamesSchema.meta({
      description:
        'A list of selected ProtectedApplications to restore. The listed ProtectedApplications and all the resources to which they refer will be restored.',
    }).exactOptional(),
    selectedNamespaces: NamespacesSchema.meta({
      description:
        'A list of selected Namespaces to restore from the Backup. The listed Namespaces and all resources contained in them will be restored.',
    }).exactOptional(),
    substitutionRules: z
      .array(SubstitutionRuleSchema)
      .meta({
        description:
          'A list of transformation rules to be applied against Kubernetes resources as they are selected for restoration from a Backup. Rules are executed in order defined - this order matters, as changes made by a rule may impact the filtering logic of subsequent rules. An empty list means no substitution will occur.',
      })
      .exactOptional(),
    volumeDataRestorePolicy: z
      .enum([
        'VOLUME_DATA_RESTORE_POLICY_UNSPECIFIED',
        'RESTORE_VOLUME_DATA_FROM_BACKUP',
        'REUSE_VOLUME_HANDLE_FROM_BACKUP',
        'NO_VOLUME_DATA_RESTORATION',
      ])
      .meta({
        description:
          'Specifies the mechanism to be used to restore volume data. Default: VOLUME_DATA_RESTORE_POLICY_UNSPECIFIED (will be treated as NO_VOLUME_DATA_RESTORATION).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of a restore. Next id: 12' })

export type RestoreConfig = z.infer<typeof RestoreConfigSchema>

export const RestorePlanSchema = z
  .object({
    backupPlan: z
      .string()
      .meta({
        description:
          'Required. Immutable. A reference to the BackupPlan from which Backups may be used as the source for Restores created via this RestorePlan. Format: `projects/*/locations/*/backupPlans/*`.',
      })
      .exactOptional(),
    cluster: z
      .string()
      .meta({
        description:
          "Required. Immutable. The target cluster into which Restores created via this RestorePlan will restore data. NOTE: the cluster's region must be the same as the RestorePlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`",
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this RestorePlan resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User specified descriptive string for this RestorePlan.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestorePlan`, and systems are expected to put that etag in the request to `UpdateRestorePlan` or `DeleteRestorePlan` to ensure that their change will be applied to the same version of the resource.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'A set of custom labels supplied by user.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The full name of the RestorePlan resource. Format: `projects/*/locations/*/restorePlans/*`.',
        readOnly: true,
      })
      .exactOptional(),
    restoreConfig: RestoreConfigSchema.meta({
      description: 'Required. Configuration of Restores created via this RestorePlan.',
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this RestorePlan resource was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of a potential series of Restore operations to be performed against Backups belong to a particular BackupPlan. Next id: 13',
  })

export type RestorePlan = z.infer<typeof RestorePlanSchema>

export const ListRestorePlansResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which may be sent as page_token in a subsequent `ListRestorePlans` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      })
      .exactOptional(),
    restorePlans: z
      .array(RestorePlanSchema)
      .meta({ description: 'The list of RestorePlans matching the given criteria.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListRestorePlans.' })

export type ListRestorePlansResponse = z.infer<typeof ListRestorePlansResponseSchema>

export const RestoreSchema = z
  .object({
    backup: z
      .string()
      .meta({
        description:
          "Required. Immutable. A reference to the Backup used as the source from which this Restore will restore. Note that this Backup must be a sub-resource of the RestorePlan's backup_plan. Format: `projects/*/locations/*/backupPlans/*/backups/*`.",
      })
      .exactOptional(),
    cluster: z
      .string()
      .meta({
        description:
          "Output only. The target cluster into which this Restore will restore data. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` Inherited from parent RestorePlan's cluster value.",
        readOnly: true,
      })
      .exactOptional(),
    completeTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the restore operation completed.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this Restore resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User specified descriptive string for this Restore.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestore`, and systems are expected to put that etag in the request to `UpdateRestore` or `DeleteRestore` to ensure that their change will be applied to the same version of the resource.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'A set of custom labels supplied by user.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The full name of the Restore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*`',
        readOnly: true,
      })
      .exactOptional(),
    resourcesExcludedCount: z
      .int32()
      .meta({
        description: 'Output only. Number of resources excluded during the restore execution.',
        readOnly: true,
      })
      .exactOptional(),
    resourcesFailedCount: z
      .int32()
      .meta({
        description:
          'Output only. Number of resources that failed to be restored during the restore execution.',
        readOnly: true,
      })
      .exactOptional(),
    resourcesRestoredCount: z
      .int32()
      .meta({
        description: 'Output only. Number of resources restored during the restore execution.',
        readOnly: true,
      })
      .exactOptional(),
    restoreConfig: RestoreConfigSchema.meta({
      description:
        "Output only. Configuration of the Restore. Inherited from parent RestorePlan's restore_config.",
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'DELETING'])
      .meta({ description: 'Output only. The current state of the Restore.', readOnly: true })
      .exactOptional(),
    stateReason: z
      .string()
      .meta({
        description:
          'Output only. Human-readable description of why the Restore is in its current state.',
        readOnly: true,
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this Restore resource was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    volumesRestoredCount: z
      .int32()
      .meta({
        description: 'Output only. Number of volumes restored during the restore execution.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents both a request to Restore some portion of a Backup into a target GKE cluster and a record of the restore operation itself. Next id: 18',
  })

export type Restore = z.infer<typeof RestoreSchema>

export const ListRestoresResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which may be sent as page_token in a subsequent `ListRestores` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      })
      .exactOptional(),
    restores: z
      .array(RestoreSchema)
      .meta({ description: 'The list of Restores matching the given criteria.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListRestores.' })

export type ListRestoresResponse = z.infer<typeof ListRestoresResponseSchema>

export const VolumeBackupSchema = z
  .object({
    completeTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the associated underlying volume backup operation completed.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this VolumeBackup resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    diskSizeBytes: z
      .string()
      .meta({
        description:
          'Output only. The minimum size of the disk to which this VolumeBackup can be restored.',
        readOnly: true,
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a volume backup from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform volume backup updates in order to avoid race conditions.',
        readOnly: true,
      })
      .exactOptional(),
    format: z
      .enum(['VOLUME_BACKUP_FORMAT_UNSPECIFIED', 'GCE_PERSISTENT_DISK'])
      .meta({ description: 'Output only. The format used for the volume backup.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The full name of the VolumeBackup resource. Format: `projects/*/locations/*/backupPlans/*/backups/*/volumeBackups/*`.',
        readOnly: true,
      })
      .exactOptional(),
    sourcePvc: NamespacedNameSchema.meta({
      description:
        'Output only. A reference to the source Kubernetes PVC from which this VolumeBackup was created.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'SNAPSHOTTING',
        'UPLOADING',
        'SUCCEEDED',
        'FAILED',
        'DELETING',
      ])
      .meta({ description: 'Output only. The current state of this VolumeBackup.', readOnly: true })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'Output only. A human readable message explaining why the VolumeBackup is in its current state.',
        readOnly: true,
      })
      .exactOptional(),
    storageBytes: z
      .string()
      .meta({
        description:
          'Output only. The aggregate size of the underlying artifacts associated with this VolumeBackup in the backup storage. This may change over time when multiple backups of the same volume share the same backup storage location. In particular, this is likely to increase in size when the immediately preceding backup of the same volume is deleted.',
        readOnly: true,
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this VolumeBackup resource was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    volumeBackupHandle: z
      .string()
      .meta({
        description:
          'Output only. A storage system-specific opaque handle to the underlying volume backup.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the backup of a specific persistent volume as a component of a Backup - both the record of the operation and a pointer to the underlying storage-specific artifacts. Next id: 14',
  })

export type VolumeBackup = z.infer<typeof VolumeBackupSchema>

export const ListVolumeBackupsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which may be sent as page_token in a subsequent `ListVolumeBackups` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      })
      .exactOptional(),
    volumeBackups: z
      .array(VolumeBackupSchema)
      .meta({ description: 'The list of VolumeBackups matching the given criteria.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListVolumeBackups.' })

export type ListVolumeBackupsResponse = z.infer<typeof ListVolumeBackupsResponseSchema>

export const VolumeRestoreSchema = z
  .object({
    completeTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the associated underlying volume restoration completed.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when this VolumeRestore resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a volume restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform volume restore updates in order to avoid race conditions.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Full name of the VolumeRestore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*/volumeRestores/*`',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'RESTORING', 'SUCCEEDED', 'FAILED', 'DELETING'])
      .meta({
        description: 'Output only. The current state of this VolumeRestore.',
        readOnly: true,
      })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'Output only. A human readable message explaining why the VolumeRestore is in its current state.',
        readOnly: true,
      })
      .exactOptional(),
    targetPvc: NamespacedNameSchema.meta({
      description: 'Output only. The reference to the target Kubernetes PVC to be restored.',
      readOnly: true,
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when this VolumeRestore resource was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    volumeBackup: z
      .string()
      .meta({
        description:
          'Output only. The full name of the VolumeBackup from which the volume will be restored. Format: `projects/*/locations/*/backupPlans/*/backups/*/volumeBackups/*`.',
        readOnly: true,
      })
      .exactOptional(),
    volumeHandle: z
      .string()
      .meta({
        description:
          'Output only. A storage system-specific opaque handler to the underlying volume created for the target PVC from the volume backup.',
        readOnly: true,
      })
      .exactOptional(),
    volumeType: z
      .enum(['VOLUME_TYPE_UNSPECIFIED', 'GCE_PERSISTENT_DISK'])
      .meta({ description: 'Output only. The type of volume provisioned', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: 'Represents the operation of restoring a volume from a VolumeBackup. Next id: 13',
  })

export type VolumeRestore = z.infer<typeof VolumeRestoreSchema>

export const ListVolumeRestoresResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which may be sent as page_token in a subsequent `ListVolumeRestores` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      })
      .exactOptional(),
    volumeRestores: z
      .array(VolumeRestoreSchema)
      .meta({ description: 'The list of VolumeRestores matching the given criteria.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListVolumeRestores.' })

export type ListVolumeRestoresResponse = z.infer<typeof ListVolumeRestoresResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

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
  response: VolumeRestoreSchema,
})

export const deleteV1NameHandler = defineHandler({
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
    etag: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const patchV1NameHandler = defineHandler({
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
  json: RestoreSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const deleteV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentBackupPlansHandler = defineHandler({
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
  response: ListBackupPlansResponseSchema,
})

export const postV1ParentBackupPlansHandler = defineHandler({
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
    backupPlanId: z.string().exactOptional(),
  }),
  json: BackupPlanSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentBackupsHandler = defineHandler({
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

export const postV1ParentBackupsHandler = defineHandler({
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
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentRestorePlansHandler = defineHandler({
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
  response: ListRestorePlansResponseSchema,
})

export const postV1ParentRestorePlansHandler = defineHandler({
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
    restorePlanId: z.string().exactOptional(),
  }),
  json: RestorePlanSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentRestoresHandler = defineHandler({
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
  response: ListRestoresResponseSchema,
})

export const postV1ParentRestoresHandler = defineHandler({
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
    restoreId: z.string().exactOptional(),
  }),
  json: RestoreSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentVolumeBackupsHandler = defineHandler({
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
  response: ListVolumeBackupsResponseSchema,
})

export const getV1ParentVolumeRestoresHandler = defineHandler({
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
  response: ListVolumeRestoresResponseSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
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
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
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

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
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
