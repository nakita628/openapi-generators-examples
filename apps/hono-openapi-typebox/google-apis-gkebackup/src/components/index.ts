import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const ClusterMetadataSchema = Type.Object(
  {
    anthosVersion: Type.Optional(Type.String({ description: 'Anthos version' })),
    backupCrdVersions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A list of the Backup for GKE CRD versions found in the cluster.',
      }),
    ),
    cluster: Type.Optional(
      Type.String({
        description:
          "The source cluster from which this Backup was created. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` This is inherited from the parent BackupPlan's cluster field.",
      }),
    ),
    gkeVersion: Type.Optional(Type.String({ description: 'GKE version' })),
    k8sVersion: Type.Optional(
      Type.String({ description: 'The Kubernetes server version of the source cluster.' }),
    ),
  },
  {
    ref: 'ClusterMetadata',
    description: 'Information about the GKE cluster from which this Backup was created.',
  },
)

export type ClusterMetadata = Static<typeof ClusterMetadataSchema>

export const EncryptionKeySchema = Type.Object(
  {
    gcpKmsEncryptionKey: Type.Optional(
      Type.String({
        description:
          'Google Cloud KMS encryption key. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
      }),
    ),
  },
  {
    ref: 'EncryptionKey',
    description:
      'Defined a customer managed encryption key that will be used to encrypt Backup artifacts.',
  },
)

export type EncryptionKey = Static<typeof EncryptionKeySchema>

export const NamespacedNameSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the Kubernetes resource.' })),
    namespace: Type.Optional(
      Type.String({ description: 'The Namespace of the Kubernetes resource.' }),
    ),
  },
  { ref: 'NamespacedName', description: 'A reference to a namespaced resource in Kubernetes.' },
)

export type NamespacedName = Static<typeof NamespacedNameSchema>

export const NamespacedNamesSchema = Type.Object(
  {
    namespacedNames: Type.Optional(
      Type.Array(NamespacedNameSchema, {
        description: 'A list of namespaced Kubernetes resources.',
      }),
    ),
  },
  { ref: 'NamespacedNames', description: 'A list of namespaced Kubernetes resources.' },
)

export type NamespacedNames = Static<typeof NamespacedNamesSchema>

export const NamespacesSchema = Type.Object(
  {
    namespaces: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of Kubernetes Namespaces' }),
    ),
  },
  { ref: 'Namespaces', description: 'A list of Kubernetes Namespaces' },
)

export type Namespaces = Static<typeof NamespacesSchema>

export const BackupSchema = Type.Object(
  {
    allNamespaces: Type.Optional(
      Type.Boolean({
        description: 'Output only. If True, all namespaces were included in the Backup.',
        readOnly: true,
      }),
    ),
    clusterMetadata: Type.Optional(ClusterMetadataSchema),
    completeTime: Type.Optional(
      Type.String({ description: 'Output only. Completion time of the Backup', readOnly: true }),
    ),
    configBackupSizeBytes: Type.Optional(
      Type.String({
        description: 'Output only. The size of the config backup in bytes.',
        readOnly: true,
      }),
    ),
    containsSecrets: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether or not the Backup contains Kubernetes Secrets. Controlled by the parent BackupPlan's include_secrets value.",
        readOnly: true,
      }),
    ),
    containsVolumeData: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether or not the Backup contains volume data. Controlled by the parent BackupPlan's include_volume_data value.",
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this Backup resource was created.',
        readOnly: true,
      }),
    ),
    deleteLockDays: Type.Optional(
      Type.Integer({
        description:
          'Minimum age for this Backup (in days). If this field is set to a non-zero value, the Backup will be "locked" against deletion (either manual or automatic deletion) for the number of days provided (measured from the creation time of the Backup). MUST be an integer value between 0-90 (inclusive). Defaults to parent BackupPlan\'s backup_delete_lock_days setting and may only be increased (either at creation time or in a subsequent update).',
      }),
    ),
    deleteLockExpireTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which an existing delete lock will expire for this backup (calculated from create_time + delete_lock_days).',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User specified descriptive string for this Backup.' }),
    ),
    encryptionKey: Type.Optional(EncryptionKeySchema),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform backup updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackup`, and systems are expected to put that etag in the request to `UpdateBackup` or `DeleteBackup` to ensure that their change will be applied to the same version of the resource.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A set of custom labels supplied by user.',
      }),
    ),
    manual: Type.Optional(
      Type.Boolean({
        description:
          'Output only. This flag indicates whether this Backup resource was created manually by a user or via a schedule in the BackupPlan. A value of True means that the Backup was created manually.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The fully qualified name of the Backup. `projects/*/locations/*/backupPlans/*/backups/*`',
        readOnly: true,
      }),
    ),
    podCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The total number of Kubernetes Pods contained in the Backup.',
        readOnly: true,
      }),
    ),
    resourceCount: Type.Optional(
      Type.Integer({
        description:
          'Output only. The total number of Kubernetes resources included in the Backup.',
        readOnly: true,
      }),
    ),
    retainDays: Type.Optional(
      Type.Integer({
        description:
          "The age (in days) after which this Backup will be automatically deleted. Must be an integer value >= 0: - If 0, no automatic deletion will occur for this Backup. - If not 0, this must be >= delete_lock_days and <= 365. Once a Backup is created, this value may only be increased. Defaults to the parent BackupPlan's backup_retain_days value.",
      }),
    ),
    retainExpireTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which this Backup will be automatically deleted (calculated from create_time + retain_days).',
        readOnly: true,
      }),
    ),
    selectedApplications: Type.Optional(NamespacedNamesSchema),
    selectedNamespaces: Type.Optional(NamespacesSchema),
    sizeBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The total size of the Backup in bytes = config backup size + sum(volume backup sizes)',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. Current state of the Backup', readOnly: true },
      ),
    ),
    stateReason: Type.Optional(
      Type.String({
        description:
          'Output only. Human-readable description of why the backup is in the current `state`.',
        readOnly: true,
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server generated global unique identifier of [UUID4](https://en.wikipedia.org/wiki/Universally_unique_identifier)',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this Backup resource was last updated.',
        readOnly: true,
      }),
    ),
    volumeCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The total number of volume backups contained in the Backup.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Backup',
    description:
      'Represents a request to perform a single point-in-time capture of some portion of the state of a GKE cluster, the record of the backup operation itself, and an anchor for the underlying artifacts that comprise the Backup (the config backup and VolumeBackups). Next id: 28',
  },
)

export type Backup = Static<typeof BackupSchema>

export const BackupConfigSchema = Type.Object(
  {
    allNamespaces: Type.Optional(
      Type.Boolean({ description: 'If True, include all namespaced resources' }),
    ),
    encryptionKey: Type.Optional(EncryptionKeySchema),
    includeSecrets: Type.Optional(
      Type.Boolean({
        description:
          'This flag specifies whether Kubernetes Secret resources should be included when they fall into the scope of Backups. Default: False',
      }),
    ),
    includeVolumeData: Type.Optional(
      Type.Boolean({
        description:
          'This flag specifies whether volume data should be backed up when PVCs are included in the scope of a Backup. Default: False',
      }),
    ),
    selectedApplications: Type.Optional(NamespacedNamesSchema),
    selectedNamespaces: Type.Optional(NamespacesSchema),
  },
  {
    ref: 'BackupConfig',
    description: 'BackupConfig defines the configuration of Backups created via this BackupPlan.',
  },
)

export type BackupConfig = Static<typeof BackupConfigSchema>

export const ScheduleSchema = Type.Object(
  {
    cronSchedule: Type.Optional(
      Type.String({
        description:
          'A standard [cron](https://wikipedia.com/wiki/cron) string that defines a repeating schedule for creating Backups via this BackupPlan. If this is defined, then backup_retain_days must also be defined. Default (empty): no automatic backup creation will occur.',
      }),
    ),
    paused: Type.Optional(
      Type.Boolean({
        description:
          'This flag denotes whether automatic Backup creation is paused for this BackupPlan. Default: False',
      }),
    ),
  },
  {
    ref: 'Schedule',
    description:
      'Schedule defines scheduling parameters for automatically creating Backups via this BackupPlan.',
  },
)

export type Schedule = Static<typeof ScheduleSchema>

export const RetentionPolicySchema = Type.Object(
  {
    backupDeleteLockDays: Type.Optional(
      Type.Integer({
        description:
          "Minimum age for Backups created via this BackupPlan (in days). This field MUST be an integer value between 0-90 (inclusive). A Backup created under this BackupPlan will NOT be deletable until it reaches Backup's (create_time + backup_delete_lock_days). Updating this field of a BackupPlan does NOT affect existing Backups under it. Backups created AFTER a successful update will inherit the new value. Default: 0 (no delete blocking)",
      }),
    ),
    backupRetainDays: Type.Optional(
      Type.Integer({
        description:
          'The default maximum age of a Backup created via this BackupPlan. This field MUST be an integer value >= 0 and <= 365. If specified, a Backup created under this BackupPlan will be automatically deleted after its age reaches (create_time + backup_retain_days). If not specified, Backups created under this BackupPlan will NOT be subject to automatic deletion. Updating this field does NOT affect existing Backups under it. Backups created AFTER a successful update will automatically pick up the new value. NOTE: backup_retain_days must be >= backup_delete_lock_days. If cron_schedule is defined, then this must be <= 360 * the creation interval. Default: 0 (no automatic deletion)',
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description:
          'This flag denotes whether the retention policy of this BackupPlan is locked. If set to True, no further update is allowed on this policy, including the `locked` field itself. Default: False',
      }),
    ),
  },
  {
    ref: 'RetentionPolicy',
    description: 'RetentionPolicy defines a Backup retention policy for a BackupPlan.',
  },
)

export type RetentionPolicy = Static<typeof RetentionPolicySchema>

export const BackupPlanSchema = Type.Object(
  {
    backupConfig: Type.Optional(BackupConfigSchema),
    backupSchedule: Type.Optional(ScheduleSchema),
    cluster: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The source cluster from which Backups will be created via this BackupPlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this BackupPlan resource was created.',
        readOnly: true,
      }),
    ),
    deactivated: Type.Optional(
      Type.Boolean({
        description:
          'This flag indicates whether this BackupPlan has been deactivated. Setting this field to True locks the BackupPlan such that no further updates will be allowed (except deletes), including the deactivated field itself. It also prevents any new Backups from being created via this BackupPlan (including scheduled Backups). Default: False',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User specified descriptive string for this BackupPlan.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          "Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup plan from overwriting each other. It is strongly suggested that systems make use of the 'etag' in the read-modify-write cycle to perform BackupPlan updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackupPlan`, and systems are expected to put that etag in the request to `UpdateBackupPlan` or `DeleteBackupPlan` to ensure that their change will be applied to the same version of the resource.",
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A set of custom labels supplied by user.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The full name of the BackupPlan resource. Format: `projects/*/locations/*/backupPlans/*`',
        readOnly: true,
      }),
    ),
    protectedPodCount: Type.Optional(
      Type.Integer({
        description:
          'Output only. The number of Kubernetes Pods backed up in the last successful Backup created via this BackupPlan.',
        readOnly: true,
      }),
    ),
    retentionPolicy: Type.Optional(RetentionPolicySchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this BackupPlan resource was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'BackupPlan',
    description: 'Defines the configuration and scheduling for a "line" of Backups.',
  },
)

export type BackupPlan = Static<typeof BackupPlanSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const GroupKindSchema = Type.Object(
  {
    resourceGroup: Type.Optional(
      Type.String({
        description:
          'API group string of a Kubernetes resource, e.g. "apiextensions.k8s.io", "storage.k8s.io", etc. Note: use empty string for core API group',
      }),
    ),
    resourceKind: Type.Optional(
      Type.String({
        description:
          'Kind of a Kubernetes resource, e.g. "CustomResourceDefinition", "StorageClass", etc.',
      }),
    ),
  },
  {
    ref: 'GroupKind',
    description:
      'This is a direct map to the Kubernetes GroupKind type [GroupKind](https://godoc.org/k8s.io/apimachinery/pkg/runtime/schema#GroupKind) and is used for identifying specific "types" of resources to restore.',
  },
)

export type GroupKind = Static<typeof GroupKindSchema>

export const ClusterResourceRestoreScopeSchema = Type.Object(
  {
    selectedGroupKinds: Type.Optional(
      Type.Array(GroupKindSchema, {
        description:
          'A list of cluster-scoped resource group kinds to restore from the backup. If specified, only the selected resources will be restored. Mutually exclusive to any other field in the message.',
      }),
    ),
  },
  {
    ref: 'ClusterResourceRestoreScope',
    description:
      'Defines the scope of cluster-scoped resources to restore. Some group kinds are not reasonable choices for a restore, and will cause an error if selected here. Any scope selection that would restore "all valid" resources automatically excludes these group kinds. - gkebackup.gke.io/BackupJob - gkebackup.gke.io/RestoreJob - metrics.k8s.io/NodeMetrics - migration.k8s.io/StorageState - migration.k8s.io/StorageVersionMigration - Node - snapshot.storage.k8s.io/VolumeSnapshotContent - storage.k8s.io/CSINode Some group kinds are driven by restore configuration elsewhere, and will cause an error if selected here. - Namespace - PersistentVolume',
  },
)

export type ClusterResourceRestoreScope = Static<typeof ClusterResourceRestoreScopeSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GoogleLongrunningCancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleLongrunningCancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type GoogleLongrunningCancelOperationRequest = Static<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const ListBackupPlansResponseSchema = Type.Object(
  {
    backupPlans: Type.Optional(
      Type.Array(BackupPlanSchema, {
        description: 'The list of BackupPlans matching the given criteria.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which may be sent as page_token in a subsequent `ListBackupPlans` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListBackupPlansResponse', description: 'Response message for ListBackupPlans.' },
)

export type ListBackupPlansResponse = Static<typeof ListBackupPlansResponseSchema>

export const ListBackupsResponseSchema = Type.Object(
  {
    backups: Type.Optional(
      Type.Array(BackupSchema, { description: 'The list of Backups matching the given criteria.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which may be sent as page_token in a subsequent `ListBackups` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      }),
    ),
  },
  { ref: 'ListBackupsResponse', description: 'Response message for ListBackups.' },
)

export type ListBackupsResponse = Static<typeof ListBackupsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const SubstitutionRuleSchema = Type.Object(
  {
    newValue: Type.Optional(
      Type.String({
        description:
          'This is the new value to set for any fields that pass the filtering and selection criteria. To remove a value from a Kubernetes resource, either leave this field unspecified, or set it to the empty string ("").',
      }),
    ),
    originalValuePattern: Type.Optional(
      Type.String({
        description:
          '(Filtering parameter) This is a [regular expression] (https://en.wikipedia.org/wiki/Regular_expression) that is compared against the fields matched by the target_json_path expression (and must also have passed the previous filters). Substitution will not be performed against fields whose value does not match this expression. If this field is NOT specified, then ALL fields matched by the target_json_path expression will undergo substitution. Note that an empty (e.g., "", rather than unspecified) value for this field will only match empty fields.',
      }),
    ),
    targetGroupKinds: Type.Optional(
      Type.Array(GroupKindSchema, {
        description:
          '(Filtering parameter) Any resource subject to substitution must belong to one of the listed "types". If this field is not provided, no type filtering will be performed (all resources of all types matching previous filtering parameters will be candidates for substitution).',
      }),
    ),
    targetJsonPath: Type.Optional(
      Type.String({
        description:
          'Required. This is a [JSONPath] (https://kubernetes.io/docs/reference/kubectl/jsonpath/) expression that matches specific fields of candidate resources and it operates as both a filtering parameter (resources that are not matched with this expression will not be candidates for substitution) as well as a field identifier (identifies exactly which fields out of the candidate resources will be modified).',
      }),
    ),
    targetNamespaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '(Filtering parameter) Any resource subject to substitution must be contained within one of the listed Kubernetes Namespace in the Backup. If this field is not provided, no namespace filtering will be performed (all resources in all Namespaces, including all cluster-scoped resources, will be candidates for substitution). To mix cluster-scoped and namespaced resources in the same rule, use an empty string ("") as one of the target namespaces.',
      }),
    ),
  },
  {
    ref: 'SubstitutionRule',
    description:
      'A transformation rule to be applied against Kubernetes resources as they are selected for restoration from a Backup. A rule contains both filtering logic (which resources are subject to substitution) and substitution logic.',
  },
)

export type SubstitutionRule = Static<typeof SubstitutionRuleSchema>

export const RestoreConfigSchema = Type.Object(
  {
    allNamespaces: Type.Optional(
      Type.Boolean({
        description:
          'Restore all namespaced resources in the Backup if set to "True". Specifying this field to "False" is an error.',
      }),
    ),
    clusterResourceConflictPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLUSTER_RESOURCE_CONFLICT_POLICY_UNSPECIFIED'),
          Type.Literal('USE_EXISTING_VERSION'),
          Type.Literal('USE_BACKUP_VERSION'),
        ],
        {
          description:
            'Defines the behavior for handling the situation where cluster-scoped resources being restored already exist in the target cluster. This MUST be set to a value other than CLUSTER_RESOURCE_CONFLICT_POLICY_UNSPECIFIED if cluster_resource_restore_scope is not empty.',
        },
      ),
    ),
    clusterResourceRestoreScope: Type.Optional(ClusterResourceRestoreScopeSchema),
    namespacedResourceRestoreMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('NAMESPACED_RESOURCE_RESTORE_MODE_UNSPECIFIED'),
          Type.Literal('DELETE_AND_RESTORE'),
          Type.Literal('FAIL_ON_CONFLICT'),
        ],
        {
          description:
            'Defines the behavior for handling the situation where sets of namespaced resources being restored already exist in the target cluster. This MUST be set to a value other than NAMESPACED_RESOURCE_RESTORE_MODE_UNSPECIFIED.',
        },
      ),
    ),
    selectedApplications: Type.Optional(NamespacedNamesSchema),
    selectedNamespaces: Type.Optional(NamespacesSchema),
    substitutionRules: Type.Optional(
      Type.Array(SubstitutionRuleSchema, {
        description:
          'A list of transformation rules to be applied against Kubernetes resources as they are selected for restoration from a Backup. Rules are executed in order defined - this order matters, as changes made by a rule may impact the filtering logic of subsequent rules. An empty list means no substitution will occur.',
      }),
    ),
    volumeDataRestorePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('VOLUME_DATA_RESTORE_POLICY_UNSPECIFIED'),
          Type.Literal('RESTORE_VOLUME_DATA_FROM_BACKUP'),
          Type.Literal('REUSE_VOLUME_HANDLE_FROM_BACKUP'),
          Type.Literal('NO_VOLUME_DATA_RESTORATION'),
        ],
        {
          description:
            'Specifies the mechanism to be used to restore volume data. Default: VOLUME_DATA_RESTORE_POLICY_UNSPECIFIED (will be treated as NO_VOLUME_DATA_RESTORATION).',
        },
      ),
    ),
  },
  { ref: 'RestoreConfig', description: 'Configuration of a restore. Next id: 12' },
)

export type RestoreConfig = Static<typeof RestoreConfigSchema>

export const RestorePlanSchema = Type.Object(
  {
    backupPlan: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. A reference to the BackupPlan from which Backups may be used as the source for Restores created via this RestorePlan. Format: `projects/*/locations/*/backupPlans/*`.',
      }),
    ),
    cluster: Type.Optional(
      Type.String({
        description:
          "Required. Immutable. The target cluster into which Restores created via this RestorePlan will restore data. NOTE: the cluster's region must be the same as the RestorePlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`",
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this RestorePlan resource was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User specified descriptive string for this RestorePlan.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestorePlan`, and systems are expected to put that etag in the request to `UpdateRestorePlan` or `DeleteRestorePlan` to ensure that their change will be applied to the same version of the resource.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A set of custom labels supplied by user.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The full name of the RestorePlan resource. Format: `projects/*/locations/*/restorePlans/*`.',
        readOnly: true,
      }),
    ),
    restoreConfig: Type.Optional(RestoreConfigSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this RestorePlan resource was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'RestorePlan',
    description:
      'The configuration of a potential series of Restore operations to be performed against Backups belong to a particular BackupPlan. Next id: 13',
  },
)

export type RestorePlan = Static<typeof RestorePlanSchema>

export const ListRestorePlansResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which may be sent as page_token in a subsequent `ListRestorePlans` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      }),
    ),
    restorePlans: Type.Optional(
      Type.Array(RestorePlanSchema, {
        description: 'The list of RestorePlans matching the given criteria.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListRestorePlansResponse', description: 'Response message for ListRestorePlans.' },
)

export type ListRestorePlansResponse = Static<typeof ListRestorePlansResponseSchema>

export const RestoreSchema = Type.Object(
  {
    backup: Type.Optional(
      Type.String({
        description:
          "Required. Immutable. A reference to the Backup used as the source from which this Restore will restore. Note that this Backup must be a sub-resource of the RestorePlan's backup_plan. Format: `projects/*/locations/*/backupPlans/*/backups/*`.",
      }),
    ),
    cluster: Type.Optional(
      Type.String({
        description:
          "Output only. The target cluster into which this Restore will restore data. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` Inherited from parent RestorePlan's cluster value.",
        readOnly: true,
      }),
    ),
    completeTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the restore operation completed.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this Restore resource was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User specified descriptive string for this Restore.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestore`, and systems are expected to put that etag in the request to `UpdateRestore` or `DeleteRestore` to ensure that their change will be applied to the same version of the resource.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A set of custom labels supplied by user.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The full name of the Restore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*`',
        readOnly: true,
      }),
    ),
    resourcesExcludedCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of resources excluded during the restore execution.',
        readOnly: true,
      }),
    ),
    resourcesFailedCount: Type.Optional(
      Type.Integer({
        description:
          'Output only. Number of resources that failed to be restored during the restore execution.',
        readOnly: true,
      }),
    ),
    resourcesRestoredCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of resources restored during the restore execution.',
        readOnly: true,
      }),
    ),
    restoreConfig: Type.Optional(RestoreConfigSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. The current state of the Restore.', readOnly: true },
      ),
    ),
    stateReason: Type.Optional(
      Type.String({
        description:
          'Output only. Human-readable description of why the Restore is in its current state.',
        readOnly: true,
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this Restore resource was last updated.',
        readOnly: true,
      }),
    ),
    volumesRestoredCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of volumes restored during the restore execution.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Restore',
    description:
      'Represents both a request to Restore some portion of a Backup into a target GKE cluster and a record of the restore operation itself. Next id: 18',
  },
)

export type Restore = Static<typeof RestoreSchema>

export const ListRestoresResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which may be sent as page_token in a subsequent `ListRestores` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      }),
    ),
    restores: Type.Optional(
      Type.Array(RestoreSchema, {
        description: 'The list of Restores matching the given criteria.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListRestoresResponse', description: 'Response message for ListRestores.' },
)

export type ListRestoresResponse = Static<typeof ListRestoresResponseSchema>

export const VolumeBackupSchema = Type.Object(
  {
    completeTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the associated underlying volume backup operation completed.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this VolumeBackup resource was created.',
        readOnly: true,
      }),
    ),
    diskSizeBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The minimum size of the disk to which this VolumeBackup can be restored.',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a volume backup from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform volume backup updates in order to avoid race conditions.',
        readOnly: true,
      }),
    ),
    format: Type.Optional(
      Type.Union(
        [Type.Literal('VOLUME_BACKUP_FORMAT_UNSPECIFIED'), Type.Literal('GCE_PERSISTENT_DISK')],
        { description: 'Output only. The format used for the volume backup.', readOnly: true },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The full name of the VolumeBackup resource. Format: `projects/*/locations/*/backupPlans/*/backups/*/volumeBackups/*`.',
        readOnly: true,
      }),
    ),
    sourcePvc: Type.Optional(NamespacedNameSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('SNAPSHOTTING'),
          Type.Literal('UPLOADING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. The current state of this VolumeBackup.', readOnly: true },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'Output only. A human readable message explaining why the VolumeBackup is in its current state.',
        readOnly: true,
      }),
    ),
    storageBytes: Type.Optional(
      Type.String({
        description:
          'Output only. The aggregate size of the underlying artifacts associated with this VolumeBackup in the backup storage. This may change over time when multiple backups of the same volume share the same backup storage location. In particular, this is likely to increase in size when the immediately preceding backup of the same volume is deleted.',
        readOnly: true,
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this VolumeBackup resource was last updated.',
        readOnly: true,
      }),
    ),
    volumeBackupHandle: Type.Optional(
      Type.String({
        description:
          'Output only. A storage system-specific opaque handle to the underlying volume backup.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'VolumeBackup',
    description:
      'Represents the backup of a specific persistent volume as a component of a Backup - both the record of the operation and a pointer to the underlying storage-specific artifacts. Next id: 14',
  },
)

export type VolumeBackup = Static<typeof VolumeBackupSchema>

export const ListVolumeBackupsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which may be sent as page_token in a subsequent `ListVolumeBackups` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      }),
    ),
    volumeBackups: Type.Optional(
      Type.Array(VolumeBackupSchema, {
        description: 'The list of VolumeBackups matching the given criteria.',
      }),
    ),
  },
  { ref: 'ListVolumeBackupsResponse', description: 'Response message for ListVolumeBackups.' },
)

export type ListVolumeBackupsResponse = Static<typeof ListVolumeBackupsResponseSchema>

export const VolumeRestoreSchema = Type.Object(
  {
    completeTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the associated underlying volume restoration completed.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when this VolumeRestore resource was created.',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a volume restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform volume restore updates in order to avoid race conditions.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Full name of the VolumeRestore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*/volumeRestores/*`',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('RESTORING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. The current state of this VolumeRestore.', readOnly: true },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'Output only. A human readable message explaining why the VolumeRestore is in its current state.',
        readOnly: true,
      }),
    ),
    targetPvc: Type.Optional(NamespacedNameSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when this VolumeRestore resource was last updated.',
        readOnly: true,
      }),
    ),
    volumeBackup: Type.Optional(
      Type.String({
        description:
          'Output only. The full name of the VolumeBackup from which the volume will be restored. Format: `projects/*/locations/*/backupPlans/*/backups/*/volumeBackups/*`.',
        readOnly: true,
      }),
    ),
    volumeHandle: Type.Optional(
      Type.String({
        description:
          'Output only. A storage system-specific opaque handler to the underlying volume created for the target PVC from the volume backup.',
        readOnly: true,
      }),
    ),
    volumeType: Type.Optional(
      Type.Union([Type.Literal('VOLUME_TYPE_UNSPECIFIED'), Type.Literal('GCE_PERSISTENT_DISK')], {
        description: 'Output only. The type of volume provisioned',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'VolumeRestore',
    description: 'Represents the operation of restoring a volume from a VolumeBackup. Next id: 13',
  },
)

export type VolumeRestore = Static<typeof VolumeRestoreSchema>

export const ListVolumeRestoresResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which may be sent as page_token in a subsequent `ListVolumeRestores` call to retrieve the next page of results. If this field is omitted or empty, then there are no more results to return.',
      }),
    ),
    volumeRestores: Type.Optional(
      Type.Array(VolumeRestoreSchema, {
        description: 'The list of VolumeRestores matching the given criteria.',
      }),
    ),
  },
  { ref: 'ListVolumeRestoresResponse', description: 'Response message for ListVolumeRestores.' },
)

export type ListVolumeRestoresResponse = Static<typeof ListVolumeRestoresResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
