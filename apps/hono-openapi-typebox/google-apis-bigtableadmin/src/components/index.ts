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

export const MultiClusterRoutingUseAnySchema = Type.Object(
  {
    clusterIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of clusters to route to. The order is ignored; clusters will be tried in order of distance. If left empty, all clusters are eligible.',
      }),
    ),
  },
  {
    ref: 'MultiClusterRoutingUseAny',
    description:
      'Read/write requests are routed to the nearest cluster in the instance, and will fail over to the nearest cluster that is available in the event of transient errors or delays. Clusters in a region are considered equidistant. Choosing this option sacrifices read-your-writes consistency to improve availability.',
  },
)

export type MultiClusterRoutingUseAny = Static<typeof MultiClusterRoutingUseAnySchema>

export const SingleClusterRoutingSchema = Type.Object(
  {
    allowTransactionalWrites: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not `CheckAndMutateRow` and `ReadModifyWriteRow` requests are allowed by this app profile. It is unsafe to send these requests to the same table/row/column in multiple clusters.',
      }),
    ),
    clusterId: Type.Optional(
      Type.String({ description: 'The cluster to which read/write requests should be routed.' }),
    ),
  },
  {
    ref: 'SingleClusterRouting',
    description:
      'Unconditionally routes all read/write requests to a specific cluster. This option preserves read-your-writes consistency but does not improve availability.',
  },
)

export type SingleClusterRouting = Static<typeof SingleClusterRoutingSchema>

export const AppProfileSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Long form description of the use case for this AppProfile.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Strongly validated etag for optimistic concurrency control. Preserve the value returned from `GetAppProfile` when calling `UpdateAppProfile` to fail the request if there has been a modification in the mean time. The `update_mask` of the request need not include `etag` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.',
      }),
    ),
    multiClusterRoutingUseAny: Type.Optional(MultiClusterRoutingUseAnySchema),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name of the app profile. Values are of the form `projects/{project}/instances/{instance}/appProfiles/_a-zA-Z0-9*`.',
      }),
    ),
    singleClusterRouting: Type.Optional(SingleClusterRoutingSchema),
  },
  {
    ref: 'AppProfile',
    description:
      'A configuration object describing how Cloud Bigtable should treat traffic from a particular end user application.',
  },
)

export type AppProfile = Static<typeof AppProfileSchema>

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

export const AutoscalingLimitsSchema = Type.Object(
  {
    maxServeNodes: Type.Optional(
      Type.Integer({ description: 'Required. Maximum number of nodes to scale up to.' }),
    ),
    minServeNodes: Type.Optional(
      Type.Integer({ description: 'Required. Minimum number of nodes to scale down to.' }),
    ),
  },
  {
    ref: 'AutoscalingLimits',
    description: 'Limits for the number of nodes a Cluster can autoscale up/down to.',
  },
)

export type AutoscalingLimits = Static<typeof AutoscalingLimitsSchema>

export const AutoscalingTargetsSchema = Type.Object(
  {
    cpuUtilizationPercent: Type.Optional(
      Type.Integer({
        description:
          'The cpu utilization that the Autoscaler should be trying to achieve. This number is on a scale from 0 (no utilization) to 100 (total utilization), and is limited between 10 and 80, otherwise it will return INVALID_ARGUMENT error.',
      }),
    ),
    storageUtilizationGibPerNode: Type.Optional(
      Type.Integer({
        description:
          'The storage utilization that the Autoscaler should be trying to achieve. This number is limited between 2560 (2.5TiB) and 5120 (5TiB) for a SSD cluster and between 8192 (8TiB) and 16384 (16TiB) for an HDD cluster, otherwise it will return INVALID_ARGUMENT error. If this value is set to 0, it will be treated as if it were set to the default value: 2560 for SSD, 8192 for HDD.',
      }),
    ),
  },
  {
    ref: 'AutoscalingTargets',
    description: 'The Autoscaling targets for a Cluster. These determine the recommended nodes.',
  },
)

export type AutoscalingTargets = Static<typeof AutoscalingTargetsSchema>

export const StatusSchema = Type.Object(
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
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const EncryptionInfoSchema = Type.Object(
  {
    encryptionStatus: Type.Optional(StatusSchema),
    encryptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_TYPE_UNSPECIFIED'),
          Type.Literal('GOOGLE_DEFAULT_ENCRYPTION'),
          Type.Literal('CUSTOMER_MANAGED_ENCRYPTION'),
        ],
        {
          description: 'Output only. The type of encryption used to protect this resource.',
          readOnly: true,
        },
      ),
    ),
    kmsKeyVersion: Type.Optional(
      Type.String({
        description:
          'Output only. The version of the Cloud KMS key specified in the parent cluster that is in use for the data underlying this table.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'EncryptionInfo',
    description:
      'Encryption information for a given resource. If this resource is protected with customer managed encryption, the in-use Cloud Key Management Service (Cloud KMS) key version is specified along with its status.',
  },
)

export type EncryptionInfo = Static<typeof EncryptionInfoSchema>

export const BackupSchema = Type.Object(
  {
    encryptionInfo: Type.Optional(EncryptionInfoSchema),
    endTime: Type.Optional(
      Type.String({
        description:
          'Output only. `end_time` is the time that the backup was finished. The row data in the backup will be no newer than this timestamp.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Required. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A globally unique identifier for the backup which cannot be changed. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/ backups/_a-zA-Z0-9*` The final segment of the name must be between 1 and 50 characters in length. The backup is stored in the cluster identified by the prefix of the backup name of the form `projects/{project}/instances/{instance}/clusters/{cluster}`.',
      }),
    ),
    sizeBytes: Type.Optional(
      Type.String({ description: 'Output only. Size of the backup in bytes.', readOnly: true }),
    ),
    sourceBackup: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
        readOnly: true,
      }),
    ),
    sourceTable: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Name of the table from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects/{project}/instances/{instance}/tables/{source_table}`.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Output only. `start_time` is the time that the backup was started (i.e. approximately the time the CreateBackup request is received). The row data in this backup will be no older than this timestamp.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('CREATING'), Type.Literal('READY')],
        { description: 'Output only. The current state of the backup.', readOnly: true },
      ),
    ),
  },
  { ref: 'Backup', description: 'A backup of a Cloud Bigtable table.' },
)

export type Backup = Static<typeof BackupSchema>

export const BackupInfoSchema = Type.Object(
  {
    backup: Type.Optional(
      Type.String({ description: 'Output only. Name of the backup.', readOnly: true }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Output only. This time that the backup was finished. Row data in the backup will be no newer than this timestamp.',
        readOnly: true,
      }),
    ),
    sourceBackup: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
        readOnly: true,
      }),
    ),
    sourceTable: Type.Optional(
      Type.String({
        description: 'Output only. Name of the table the backup was created from.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time that the backup was started. Row data in the backup will be no older than this timestamp.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'BackupInfo', description: 'Information about a backup.' },
)

export type BackupInfo = Static<typeof BackupInfoSchema>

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

export const CheckConsistencyRequestSchema = Type.Object(
  {
    consistencyToken: Type.Optional(
      Type.String({
        description: 'Required. The token created using GenerateConsistencyToken for the Table.',
      }),
    ),
  },
  {
    ref: 'CheckConsistencyRequest',
    description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency',
  },
)

export type CheckConsistencyRequest = Static<typeof CheckConsistencyRequestSchema>

export const CheckConsistencyResponseSchema = Type.Object(
  {
    consistent: Type.Optional(
      Type.Boolean({
        description:
          'True only if the token is consistent. A token is consistent if replication has caught up with the restrictions specified in the request.',
      }),
    ),
  },
  {
    ref: 'CheckConsistencyResponse',
    description:
      'Response message for google.bigtable.admin.v2.BigtableTableAdmin.CheckConsistency',
  },
)

export type CheckConsistencyResponse = Static<typeof CheckConsistencyResponseSchema>

export const ClusterAutoscalingConfigSchema = Type.Object(
  {
    autoscalingLimits: Type.Optional(AutoscalingLimitsSchema),
    autoscalingTargets: Type.Optional(AutoscalingTargetsSchema),
  },
  { ref: 'ClusterAutoscalingConfig', description: 'Autoscaling config for a cluster.' },
)

export type ClusterAutoscalingConfig = Static<typeof ClusterAutoscalingConfigSchema>

export const ClusterConfigSchema = Type.Object(
  { clusterAutoscalingConfig: Type.Optional(ClusterAutoscalingConfigSchema) },
  { ref: 'ClusterConfig', description: 'Configuration for a cluster.' },
)

export type ClusterConfig = Static<typeof ClusterConfigSchema>

export const EncryptionConfigSchema = Type.Object(
  {
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Describes the Cloud KMS encryption key that will be used to protect the destination Bigtable cluster. The requirements for this key are: 1) The Cloud Bigtable service account associated with the project that contains this cluster must be granted the `cloudkms.cryptoKeyEncrypterDecrypter` role on the CMEK key. 2) Only regional keys can be used and the region of the CMEK key must match the region of the cluster. Values are of the form `projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}`',
      }),
    ),
  },
  {
    ref: 'EncryptionConfig',
    description: 'Cloud Key Management Service (Cloud KMS) settings for a CMEK-protected cluster.',
  },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const ClusterSchema = Type.Object(
  {
    clusterConfig: Type.Optional(ClusterConfigSchema),
    defaultStorageType: Type.Optional(
      Type.Union(
        [Type.Literal('STORAGE_TYPE_UNSPECIFIED'), Type.Literal('SSD'), Type.Literal('HDD')],
        {
          description:
            "Immutable. The type of storage used by this cluster to serve its parent instance's tables, unless explicitly overridden.",
        },
      ),
    ),
    encryptionConfig: Type.Optional(EncryptionConfigSchema),
    location: Type.Optional(
      Type.String({
        description:
          "Immutable. The location where this cluster's nodes and storage reside. For best performance, clients should be located as close as possible to this cluster. Currently only zones are supported, so values should be of the form `projects/{project}/locations/{zone}`.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name of the cluster. Values are of the form `projects/{project}/instances/{instance}/clusters/a-z*`.',
      }),
    ),
    serveNodes: Type.Optional(
      Type.Integer({
        description:
          'The number of nodes allocated to this cluster. More nodes enable higher throughput and more consistent performance.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_NOT_KNOWN'),
          Type.Literal('READY'),
          Type.Literal('CREATING'),
          Type.Literal('RESIZING'),
          Type.Literal('DISABLED'),
        ],
        { description: 'Output only. The current state of the cluster.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'Cluster',
    description:
      'A resizable group of nodes in a particular cloud location, capable of serving all Tables in the parent Instance.',
  },
)

export type Cluster = Static<typeof ClusterSchema>

export const ClusterStateSchema = Type.Object(
  {
    encryptionInfo: Type.Optional(
      Type.Array(EncryptionInfoSchema, {
        description:
          'Output only. The encryption information for the table in this cluster. If the encryption key protecting this resource is customer managed, then its version can be rotated in Cloud Key Management Service (Cloud KMS). The primary version of the key and its status will be reflected here when changes propagate from Cloud KMS.',
        readOnly: true,
      }),
    ),
    replicationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_NOT_KNOWN'),
          Type.Literal('INITIALIZING'),
          Type.Literal('PLANNED_MAINTENANCE'),
          Type.Literal('UNPLANNED_MAINTENANCE'),
          Type.Literal('READY'),
          Type.Literal('READY_OPTIMIZING'),
        ],
        {
          description: 'Output only. The state of replication for the table in this cluster.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'ClusterState', description: "The state of a table's data in a particular cluster." },
)

export type ClusterState = Static<typeof ClusterStateSchema>

export const GcRuleSchema = Type.Cyclic(
  {
    IntersectionSchema: Type.Object(
      {
        rules: Type.Optional(
          Type.Array(Type.Ref('GcRuleSchema'), {
            description: 'Only delete cells which would be deleted by every element of `rules`.',
          }),
        ),
      },
      { description: 'A GcRule which deletes cells matching all of the given rules.' },
    ),
    UnionSchema: Type.Object(
      {
        rules: Type.Optional(
          Type.Array(Type.Ref('GcRuleSchema'), {
            description: 'Delete cells which would be deleted by any element of `rules`.',
          }),
        ),
      },
      { description: 'A GcRule which deletes cells matching any of the given rules.' },
    ),
    GcRuleSchema: Type.Object(
      {
        intersection: Type.Optional(
          Type.Ref('IntersectionSchema', {
            description: 'Delete cells that would be deleted by every nested rule.',
          }),
        ),
        maxAge: Type.Optional(
          Type.String({
            description:
              'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
          }),
        ),
        maxNumVersions: Type.Optional(
          Type.Integer({ description: 'Delete all cells in a column except the most recent N.' }),
        ),
        union: Type.Optional(
          Type.Ref('UnionSchema', {
            description: 'Delete cells that would be deleted by any nested rule.',
          }),
        ),
      },
      { description: 'Rule for determining which cells to delete during garbage collection.' },
    ),
  },
  'GcRuleSchema',
  { ref: 'GcRule' },
)

export type GcRule = Static<typeof GcRuleSchema>

export const IntersectionSchema = Type.Cyclic(
  {
    UnionSchema: Type.Object(
      {
        rules: Type.Optional(
          Type.Array(Type.Ref('GcRuleSchema'), {
            description: 'Delete cells which would be deleted by any element of `rules`.',
          }),
        ),
      },
      { description: 'A GcRule which deletes cells matching any of the given rules.' },
    ),
    GcRuleSchema: Type.Object(
      {
        intersection: Type.Optional(
          Type.Ref('IntersectionSchema', {
            description: 'Delete cells that would be deleted by every nested rule.',
          }),
        ),
        maxAge: Type.Optional(
          Type.String({
            description:
              'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
          }),
        ),
        maxNumVersions: Type.Optional(
          Type.Integer({ description: 'Delete all cells in a column except the most recent N.' }),
        ),
        union: Type.Optional(
          Type.Ref('UnionSchema', {
            description: 'Delete cells that would be deleted by any nested rule.',
          }),
        ),
      },
      { description: 'Rule for determining which cells to delete during garbage collection.' },
    ),
    IntersectionSchema: Type.Object(
      {
        rules: Type.Optional(
          Type.Array(Type.Ref('GcRuleSchema'), {
            description: 'Only delete cells which would be deleted by every element of `rules`.',
          }),
        ),
      },
      { description: 'A GcRule which deletes cells matching all of the given rules.' },
    ),
  },
  'IntersectionSchema',
  { ref: 'Intersection' },
)

export type Intersection = Static<typeof IntersectionSchema>

export const UnionSchema = Type.Cyclic(
  {
    IntersectionSchema: Type.Object(
      {
        rules: Type.Optional(
          Type.Array(Type.Ref('GcRuleSchema'), {
            description: 'Only delete cells which would be deleted by every element of `rules`.',
          }),
        ),
      },
      { description: 'A GcRule which deletes cells matching all of the given rules.' },
    ),
    GcRuleSchema: Type.Object(
      {
        intersection: Type.Optional(
          Type.Ref('IntersectionSchema', {
            description: 'Delete cells that would be deleted by every nested rule.',
          }),
        ),
        maxAge: Type.Optional(
          Type.String({
            description:
              'Delete cells in a column older than the given age. Values must be at least one millisecond, and will be truncated to microsecond granularity.',
          }),
        ),
        maxNumVersions: Type.Optional(
          Type.Integer({ description: 'Delete all cells in a column except the most recent N.' }),
        ),
        union: Type.Optional(
          Type.Ref('UnionSchema', {
            description: 'Delete cells that would be deleted by any nested rule.',
          }),
        ),
      },
      { description: 'Rule for determining which cells to delete during garbage collection.' },
    ),
    UnionSchema: Type.Object(
      {
        rules: Type.Optional(
          Type.Array(Type.Ref('GcRuleSchema'), {
            description: 'Delete cells which would be deleted by any element of `rules`.',
          }),
        ),
      },
      { description: 'A GcRule which deletes cells matching any of the given rules.' },
    ),
  },
  'UnionSchema',
  { ref: 'Union' },
)

export type Union = Static<typeof UnionSchema>

export const ColumnFamilyStatsSchema = Type.Object(
  {
    averageCellsPerColumn: Type.Optional(
      Type.Number({
        description:
          'How many cells are present per column qualifier in this column family, averaged over all rows containing any column in the column family. e.g. For column family "family" in a table with 3 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (3 cells / 1 column in "family") * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (8 cells / 2 columns in "family") * A row with 3 cells in "other:col" (0 columns in "family", "family" not present) would report (3 + 8 + 0)/(1 + 2 + 0) = 3.66 in this field.',
      }),
    ),
    averageColumnsPerRow: Type.Optional(
      Type.Number({
        description:
          'How many column qualifiers are present in this column family, averaged over all rows in the table. e.g. For column family "family" in a table with 3 rows: * A row with cells in "family:col" and "other:col" (1 column in "family") * A row with cells in "family:col", "family:other_col", and "other:data" (2 columns in "family") * A row with cells in "other:col" (0 columns in "family", "family" not present) would report (1 + 2 + 0)/3 = 1.5 in this field.',
      }),
    ),
    logicalDataBytes: Type.Optional(
      Type.String({
        description:
          'How much space the data in the column family occupies. This is roughly how many bytes would be needed to read the contents of the entire column family (e.g. by streaming all contents out).',
      }),
    ),
  },
  {
    ref: 'ColumnFamilyStats',
    description:
      'Approximate statistics related to a single column family within a table. This information may change rapidly, interpreting these values at a point in time may already preset out-of-date information. Everything below is approximate, unless otherwise specified.',
  },
)

export type ColumnFamilyStats = Static<typeof ColumnFamilyStatsSchema>

export const ColumnFamilySchema = Type.Object(
  { gcRule: Type.Optional(GcRuleSchema), stats: Type.Optional(ColumnFamilyStatsSchema) },
  {
    ref: 'ColumnFamily',
    description: 'A set of columns within a table which share a common configuration.',
  },
)

export type ColumnFamily = Static<typeof ColumnFamilySchema>

export const OperationProgressSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'If set, the time at which this operation failed or was completed successfully.',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description: 'Percent completion of the operation. Values are between 0 and 100 inclusive.',
      }),
    ),
    startTime: Type.Optional(Type.String({ description: 'Time the request was received.' })),
  },
  {
    ref: 'OperationProgress',
    description:
      'Encapsulates progress related information for a Cloud Bigtable long running operation.',
  },
)

export type OperationProgress = Static<typeof OperationProgressSchema>

export const CopyBackupMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the backup being created through the copy operation. Values are of the form `projects//instances//clusters//backups/`.',
      }),
    ),
    progress: Type.Optional(OperationProgressSchema),
    sourceBackupInfo: Type.Optional(BackupInfoSchema),
  },
  {
    ref: 'CopyBackupMetadata',
    description: 'Metadata type for the google.longrunning.Operation returned by CopyBackup.',
  },
)

export type CopyBackupMetadata = Static<typeof CopyBackupMetadataSchema>

export const CopyBackupRequestSchema = Type.Object(
  {
    backupId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the new backup. The `backup_id` along with `parent` are combined as {parent}/backups/{backup_id} to create the full backup name, of the form: `projects/{project}/instances/{instance}/clusters/{cluster}/backups/{backup_id}`. This string must be between 1 and 50 characters in length and match the regex _a-zA-Z0-9*.',
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Required. Required. The expiration time of the copied backup with microsecond granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
      }),
    ),
    sourceBackup: Type.Optional(
      Type.String({
        description:
          'Required. The source backup to be copied from. The source backup needs to be in READY state for it to be copied. Copying a copied backup is not allowed. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//clusters//backups/`.',
      }),
    ),
  },
  { ref: 'CopyBackupRequest', description: 'The request for CopyBackup.' },
)

export type CopyBackupRequest = Static<typeof CopyBackupRequestSchema>

export const CreateBackupMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'If set, the time at which this operation finished or was cancelled.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the backup being created.' })),
    sourceTable: Type.Optional(
      Type.String({ description: 'The name of the table the backup is created from.' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time at which this operation started.' }),
    ),
  },
  {
    ref: 'CreateBackupMetadata',
    description: 'Metadata type for the operation returned by CreateBackup.',
  },
)

export type CreateBackupMetadata = Static<typeof CreateBackupMetadataSchema>

export const CreateClusterRequestSchema = Type.Object(
  {
    cluster: Type.Optional(ClusterSchema),
    clusterId: Type.Optional(
      Type.String({
        description:
          'Required. The ID to be used when referring to the new cluster within its instance, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Required. The unique name of the instance in which to create the new cluster. Values are of the form `projects/{project}/instances/{instance}`.',
      }),
    ),
  },
  {
    ref: 'CreateClusterRequest',
    description: 'Request message for BigtableInstanceAdmin.CreateCluster.',
  },
)

export type CreateClusterRequest = Static<typeof CreateClusterRequestSchema>

export const TableProgressSchema = Type.Object(
  {
    estimatedCopiedBytes: Type.Optional(
      Type.String({
        description:
          "Estimate of the number of bytes copied so far for this table. This will eventually reach 'estimated_size_bytes' unless the table copy is CANCELLED.",
      }),
    ),
    estimatedSizeBytes: Type.Optional(
      Type.String({ description: 'Estimate of the size of the table to be copied.' }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('STATE_UNSPECIFIED'),
        Type.Literal('PENDING'),
        Type.Literal('COPYING'),
        Type.Literal('COMPLETED'),
        Type.Literal('CANCELLED'),
      ]),
    ),
  },
  {
    ref: 'TableProgress',
    description: "Progress info for copying a table's data to the new cluster.",
  },
)

export type TableProgress = Static<typeof TableProgressSchema>

export const CreateClusterMetadataSchema = Type.Object(
  {
    finishTime: Type.Optional(
      Type.String({
        description: 'The time at which the operation failed or was completed successfully.',
      }),
    ),
    originalRequest: Type.Optional(CreateClusterRequestSchema),
    requestTime: Type.Optional(
      Type.String({ description: 'The time at which the original request was received.' }),
    ),
    tables: Type.Optional(
      Type.Record(Type.String(), TableProgressSchema, {
        description:
          "Keys: the full `name` of each table that existed in the instance when CreateCluster was first called, i.e. `projects//instances//tables/`. Any table added to the instance by a later API call will be created in the new cluster by that API call, not this one. Values: information on how much of a table's data has been copied to the newly-created cluster so far.",
      }),
    ),
  },
  {
    ref: 'CreateClusterMetadata',
    description: 'The metadata for the Operation returned by CreateCluster.',
  },
)

export type CreateClusterMetadata = Static<typeof CreateClusterMetadataSchema>

export const InstanceSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. A commit timestamp representing when this Instance was created. For instances created before this field was added (August 2021), this value is `seconds: 0, nanos: 1`.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The descriptive name for this instance as it appears in UIs. Can be changed at any time, but should be kept globally unique to avoid confusion.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer's organizational needs and deployment strategies. They can be used to filter resources and aggregate metrics. * Label keys must be between 1 and 63 characters long and must conform to the regular expression: `\\p{Ll}\\p{Lo}{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression: `[\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}`. * No more than 64 labels can be associated with a given resource. * Keys and values must both be under 128 bytes.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name of the instance. Values are of the form `projects/{project}/instances/a-z+[a-z0-9]`.',
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_NOT_KNOWN'), Type.Literal('READY'), Type.Literal('CREATING')],
        { description: 'Output only. The current state of the instance.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('PRODUCTION'), Type.Literal('DEVELOPMENT')],
        { description: 'The type of the instance. Defaults to `PRODUCTION`.' },
      ),
    ),
  },
  {
    ref: 'Instance',
    description:
      'A collection of Bigtable Tables and the resources that serve them. All tables in an instance are served from all Clusters in the instance.',
  },
)

export type Instance = Static<typeof InstanceSchema>

export const CreateInstanceRequestSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Record(Type.String(), ClusterSchema, {
        description:
          'Required. The clusters to be created within the instance, mapped by desired cluster ID, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`. Fields marked `OutputOnly` must be left blank.',
      }),
    ),
    instance: Type.Optional(InstanceSchema),
    instanceId: Type.Optional(
      Type.String({
        description:
          'Required. The ID to be used when referring to the new instance within its project, e.g., just `myinstance` rather than `projects/myproject/instances/myinstance`.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Required. The unique name of the project in which to create the new instance. Values are of the form `projects/{project}`.',
      }),
    ),
  },
  {
    ref: 'CreateInstanceRequest',
    description: 'Request message for BigtableInstanceAdmin.CreateInstance.',
  },
)

export type CreateInstanceRequest = Static<typeof CreateInstanceRequestSchema>

export const CreateInstanceMetadataSchema = Type.Object(
  {
    finishTime: Type.Optional(
      Type.String({
        description: 'The time at which the operation failed or was completed successfully.',
      }),
    ),
    originalRequest: Type.Optional(CreateInstanceRequestSchema),
    requestTime: Type.Optional(
      Type.String({ description: 'The time at which the original request was received.' }),
    ),
  },
  {
    ref: 'CreateInstanceMetadata',
    description: 'The metadata for the Operation returned by CreateInstance.',
  },
)

export type CreateInstanceMetadata = Static<typeof CreateInstanceMetadataSchema>

export const SplitSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'Row key to use as an initial tablet boundary.' }),
    ),
  },
  { ref: 'Split', description: 'An initial split point for a newly created table.' },
)

export type Split = Static<typeof SplitSchema>

export const RestoreInfoSchema = Type.Object(
  {
    backupInfo: Type.Optional(BackupInfoSchema),
    sourceType: Type.Optional(
      Type.Union([Type.Literal('RESTORE_SOURCE_TYPE_UNSPECIFIED'), Type.Literal('BACKUP')], {
        description: 'The type of the restore source.',
      }),
    ),
  },
  { ref: 'RestoreInfo', description: 'Information about a table restore.' },
)

export type RestoreInfo = Static<typeof RestoreInfoSchema>

export const TableStatsSchema = Type.Object(
  {
    averageCellsPerColumn: Type.Optional(
      Type.Number({
        description:
          'How many cells are present per column (column family, column qualifier) combinations, averaged over all columns in all rows in the table. e.g. A table with 2 rows: * A row with 3 cells in "family:col" and 1 cell in "other:col" (4 cells / 2 columns) * A row with 1 cell in "family:col", 7 cells in "family:other_col", and 7 cells in "other:data" (15 cells / 3 columns) would report (4 + 15)/(2 + 3) = 3.8 in this field.',
      }),
    ),
    averageColumnsPerRow: Type.Optional(
      Type.Number({
        description:
          'How many (column family, column qualifier) combinations are present per row in the table, averaged over all rows in the table. e.g. A table with 2 rows: * A row with cells in "family:col" and "other:col" (2 distinct columns) * A row with cells in "family:col", "family:other_col", and "other:data" (3 distinct columns) would report (2 + 3)/2 = 2.5 in this field.',
      }),
    ),
    logicalDataBytes: Type.Optional(
      Type.String({
        description:
          'This is roughly how many bytes would be needed to read the entire table (e.g. by streaming all contents out).',
      }),
    ),
    rowCount: Type.Optional(Type.String({ description: 'How many rows are in the table.' })),
  },
  {
    ref: 'TableStats',
    description:
      'Approximate statistics related to a table. These statistics are calculated infrequently, while simultaneously, data in the table can change rapidly. Thus the values reported here (e.g. row count) are very likely out-of date, even the instant they are received in this API. Thus, only treat these values as approximate. IMPORTANT: Everything below is approximate, unless otherwise specified.',
  },
)

export type TableStats = Static<typeof TableStatsSchema>

export const TableSchema = Type.Object(
  {
    clusterStates: Type.Optional(
      Type.Record(Type.String(), ClusterStateSchema, {
        description:
          'Output only. Map from cluster ID to per-cluster table state. If it could not be determined whether or not the table has data in a particular cluster (for example, if its zone is unavailable), then there will be an entry for the cluster with UNKNOWN `replication_status`. Views: `REPLICATION_VIEW`, `ENCRYPTION_VIEW`, `FULL`',
        readOnly: true,
      }),
    ),
    columnFamilies: Type.Optional(
      Type.Record(Type.String(), ColumnFamilySchema, {
        description:
          'The column families configured for this table, mapped by column family ID. Views: `SCHEMA_VIEW`, `STATS_VIEW`, `FULL`',
      }),
    ),
    deletionProtection: Type.Optional(
      Type.Boolean({
        description:
          'Set to true to make the table protected against data loss. i.e. deleting the following resources through Admin APIs are prohibited: * The table. * The column families in the table. * The instance containing the table. Note one can still delete the data stored in the table through Data APIs.',
      }),
    ),
    granularity: Type.Optional(
      Type.Union([Type.Literal('TIMESTAMP_GRANULARITY_UNSPECIFIED'), Type.Literal('MILLIS')], {
        description:
          'Immutable. The granularity (i.e. `MILLIS`) at which timestamps are stored in this table. Timestamps not matching the granularity will be rejected. If unspecified at creation time, the value will be set to `MILLIS`. Views: `SCHEMA_VIEW`, `FULL`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name of the table. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`. Views: `NAME_ONLY`, `SCHEMA_VIEW`, `REPLICATION_VIEW`, `STATS_VIEW`, `FULL`',
      }),
    ),
    restoreInfo: Type.Optional(RestoreInfoSchema),
    stats: Type.Optional(TableStatsSchema),
  },
  {
    ref: 'Table',
    description:
      'A collection of user data indexed by row, column, and timestamp. Each table is served using the resources of its parent cluster.',
  },
)

export type Table = Static<typeof TableSchema>

export const CreateTableRequestSchema = Type.Object(
  {
    initialSplits: Type.Optional(
      Type.Array(SplitSchema, {
        description:
          'The optional list of row keys that will be used to initially split the table into several tablets (tablets are similar to HBase regions). Given two split keys, `s1` and `s2`, three tablets will be created, spanning the key ranges: `[, s1), [s1, s2), [s2, )`. Example: * Row keys := `["a", "apple", "custom", "customer_1", "customer_2",` `"other", "zz"]` * initial_split_keys := `["apple", "customer_1", "customer_2", "other"]` * Key assignment: - Tablet 1 `[, apple) => {"a"}.` - Tablet 2 `[apple, customer_1) => {"apple", "custom"}.` - Tablet 3 `[customer_1, customer_2) => {"customer_1"}.` - Tablet 4 `[customer_2, other) => {"customer_2"}.` - Tablet 5 `[other, ) => {"other", "zz"}.`',
      }),
    ),
    table: Type.Optional(TableSchema),
    tableId: Type.Optional(
      Type.String({
        description:
          'Required. The name by which the new table should be referred to within the parent instance, e.g., `foobar` rather than `{parent}/tables/foobar`. Maximum 50 characters.',
      }),
    ),
  },
  {
    ref: 'CreateTableRequest',
    description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.CreateTable',
  },
)

export type CreateTableRequest = Static<typeof CreateTableRequestSchema>

export const DropRowRangeRequestSchema = Type.Object(
  {
    deleteAllDataFromTable: Type.Optional(
      Type.Boolean({
        description: 'Delete all rows in the table. Setting this to false is a no-op.',
      }),
    ),
    rowKeyPrefix: Type.Optional(
      Type.String({
        description:
          'Delete all rows that start with this row key prefix. Prefix cannot be zero length.',
      }),
    ),
  },
  {
    ref: 'DropRowRangeRequest',
    description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.DropRowRange',
  },
)

export type DropRowRangeRequest = Static<typeof DropRowRangeRequestSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GenerateConsistencyTokenRequestSchema = Type.Object(
  {},
  {
    ref: 'GenerateConsistencyTokenRequest',
    description:
      'Request message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
  },
)

export type GenerateConsistencyTokenRequest = Static<typeof GenerateConsistencyTokenRequestSchema>

export const GenerateConsistencyTokenResponseSchema = Type.Object(
  {
    consistencyToken: Type.Optional(
      Type.String({ description: 'The generated consistency token.' }),
    ),
  },
  {
    ref: 'GenerateConsistencyTokenResponse',
    description:
      'Response message for google.bigtable.admin.v2.BigtableTableAdmin.GenerateConsistencyToken',
  },
)

export type GenerateConsistencyTokenResponse = Static<typeof GenerateConsistencyTokenResponseSchema>

export const GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { ref: 'GetPolicyOptions', description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export type GetPolicyOptions = Static<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GetPolicyOptionsSchema) },
  { ref: 'GetIamPolicyRequest', description: 'Request message for `GetIamPolicy` method.' },
)

export type GetIamPolicyRequest = Static<typeof GetIamPolicyRequestSchema>

export const HotTabletSchema = Type.Object(
  {
    endKey: Type.Optional(Type.String({ description: 'Tablet End Key (inclusive).' })),
    endTime: Type.Optional(
      Type.String({ description: 'Output only. The end time of the hot tablet.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name of the hot tablet. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/hotTablets/[a-zA-Z0-9_-]*`.',
      }),
    ),
    nodeCpuUsagePercent: Type.Optional(
      Type.Number({
        description:
          'Output only. The average CPU usage spent by a node on this tablet over the start_time to end_time time range. The percentage is the amount of CPU used by the node to serve the tablet, from 0% (tablet was not interacted with) to 100% (the node spent all cycles serving the hot tablet).',
        readOnly: true,
      }),
    ),
    startKey: Type.Optional(Type.String({ description: 'Tablet Start Key (inclusive).' })),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. The start time of the hot tablet.',
        readOnly: true,
      }),
    ),
    tableName: Type.Optional(
      Type.String({
        description:
          'Name of the table that contains the tablet. Values are of the form `projects/{project}/instances/{instance}/tables/_a-zA-Z0-9*`.',
      }),
    ),
  },
  {
    ref: 'HotTablet',
    description:
      'A tablet is a defined by a start and end key and is explained in https://cloud.google.com/bigtable/docs/overview#architecture and https://cloud.google.com/bigtable/docs/performance#optimization. A Hot tablet is a tablet that exhibits high average cpu usage during the time interval from start time to end time.',
  },
)

export type HotTablet = Static<typeof HotTabletSchema>

export const ListAppProfilesResponseSchema = Type.Object(
  {
    appProfiles: Type.Optional(
      Type.Array(AppProfileSchema, { description: 'The list of requested app profiles.' }),
    ),
    failedLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Locations from which AppProfile information could not be retrieved, due to an outage or some other transient condition. AppProfiles from these locations may be missing from `app_profiles`. Values are of the form `projects//locations/`',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Set if not all app profiles could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListAppProfilesResponse',
    description: 'Response message for BigtableInstanceAdmin.ListAppProfiles.',
  },
)

export type ListAppProfilesResponse = Static<typeof ListAppProfilesResponseSchema>

export const ListBackupsResponseSchema = Type.Object(
  {
    backups: Type.Optional(
      Type.Array(BackupSchema, { description: 'The list of matching backups.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListBackups call to fetch more of the matching backups.',
      }),
    ),
  },
  { ref: 'ListBackupsResponse', description: 'The response for ListBackups.' },
)

export type ListBackupsResponse = Static<typeof ListBackupsResponseSchema>

export const ListClustersResponseSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Array(ClusterSchema, { description: 'The list of requested clusters.' }),
    ),
    failedLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Locations from which Cluster information could not be retrieved, due to an outage or some other transient condition. Clusters from these locations may be missing from `clusters`, or may only have partial information returned. Values are of the form `projects//locations/`',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'DEPRECATED: This field is unused and ignored.' }),
    ),
  },
  {
    ref: 'ListClustersResponse',
    description: 'Response message for BigtableInstanceAdmin.ListClusters.',
  },
)

export type ListClustersResponse = Static<typeof ListClustersResponseSchema>

export const ListHotTabletsResponseSchema = Type.Object(
  {
    hotTablets: Type.Optional(
      Type.Array(HotTabletSchema, {
        description:
          'List of hot tablets in the tables of the requested cluster that fall within the requested time range. Hot tablets are ordered by node cpu usage percent. If there are multiple hot tablets that correspond to the same tablet within a 15-minute interval, only the hot tablet with the highest node cpu usage will be included in the response.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Set if not all hot tablets could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListHotTabletsResponse',
    description: 'Response message for BigtableInstanceAdmin.ListHotTablets.',
  },
)

export type ListHotTabletsResponse = Static<typeof ListHotTabletsResponseSchema>

export const ListInstancesResponseSchema = Type.Object(
  {
    failedLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Locations from which Instance information could not be retrieved, due to an outage or some other transient condition. Instances whose Clusters are all in one of the failed locations may be missing from `instances`, and Instances with at least one Cluster in a failed location may only have partial information returned. Values are of the form `projects//locations/`',
      }),
    ),
    instances: Type.Optional(
      Type.Array(InstanceSchema, { description: 'The list of requested instances.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'DEPRECATED: This field is unused and ignored.' }),
    ),
  },
  {
    ref: 'ListInstancesResponse',
    description: 'Response message for BigtableInstanceAdmin.ListInstances.',
  },
)

export type ListInstancesResponse = Static<typeof ListInstancesResponseSchema>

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

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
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
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const ListTablesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Set if not all tables could be returned in a single response. Pass this value to `page_token` in another request to get the next page of results.',
      }),
    ),
    tables: Type.Optional(
      Type.Array(TableSchema, { description: 'The tables present in the requested instance.' }),
    ),
  },
  {
    ref: 'ListTablesResponse',
    description: 'Response message for google.bigtable.admin.v2.BigtableTableAdmin.ListTables',
  },
)

export type ListTablesResponse = Static<typeof ListTablesResponseSchema>

export const ModificationSchema = Type.Object(
  {
    create: Type.Optional(ColumnFamilySchema),
    drop: Type.Optional(
      Type.Boolean({
        description:
          'Drop (delete) the column family with the given ID, or fail if no such family exists.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the column family to be modified.' })),
    update: Type.Optional(ColumnFamilySchema),
  },
  {
    ref: 'Modification',
    description: 'A create, update, or delete of a particular column family.',
  },
)

export type Modification = Static<typeof ModificationSchema>

export const ModifyColumnFamiliesRequestSchema = Type.Object(
  {
    modifications: Type.Optional(
      Type.Array(ModificationSchema, {
        description:
          "Required. Modifications to be atomically applied to the specified table's families. Entries are applied in order, meaning that earlier modifications can be masked by later ones (in the case of repeated updates to the same family, for example).",
      }),
    ),
  },
  {
    ref: 'ModifyColumnFamiliesRequest',
    description:
      'Request message for google.bigtable.admin.v2.BigtableTableAdmin.ModifyColumnFamilies',
  },
)

export type ModifyColumnFamiliesRequest = Static<typeof ModifyColumnFamiliesRequestSchema>

export const OptimizeRestoredTableMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the restored table being optimized.' }),
    ),
    progress: Type.Optional(OperationProgressSchema),
  },
  {
    ref: 'OptimizeRestoredTableMetadata',
    description:
      'Metadata type for the long-running operation used to track the progress of optimizations performed on a newly restored table. This long-running operation is automatically created by the system after the successful completion of a table restore, and cannot be cancelled.',
  },
)

export type OptimizeRestoredTableMetadata = Static<typeof OptimizeRestoredTableMetadataSchema>

export const PartialUpdateClusterRequestSchema = Type.Object(
  {
    cluster: Type.Optional(ClusterSchema),
    updateMask: Type.Optional(
      Type.String({
        description: 'Required. The subset of Cluster fields which should be replaced.',
      }),
    ),
  },
  {
    ref: 'PartialUpdateClusterRequest',
    description: 'Request message for BigtableInstanceAdmin.PartialUpdateCluster.',
  },
)

export type PartialUpdateClusterRequest = Static<typeof PartialUpdateClusterRequestSchema>

export const PartialUpdateClusterMetadataSchema = Type.Object(
  {
    finishTime: Type.Optional(
      Type.String({
        description: 'The time at which the operation failed or was completed successfully.',
      }),
    ),
    originalRequest: Type.Optional(PartialUpdateClusterRequestSchema),
    requestTime: Type.Optional(
      Type.String({ description: 'The time at which the original request was received.' }),
    ),
  },
  {
    ref: 'PartialUpdateClusterMetadata',
    description: 'The metadata for the Operation returned by PartialUpdateCluster.',
  },
)

export type PartialUpdateClusterMetadata = Static<typeof PartialUpdateClusterMetadataSchema>

export const PartialUpdateInstanceRequestSchema = Type.Object(
  {
    instance: Type.Optional(InstanceSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. The subset of Instance fields which should be replaced. Must be explicitly set.',
      }),
    ),
  },
  {
    ref: 'PartialUpdateInstanceRequest',
    description: 'Request message for BigtableInstanceAdmin.PartialUpdateInstance.',
  },
)

export type PartialUpdateInstanceRequest = Static<typeof PartialUpdateInstanceRequestSchema>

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

export const RestoreTableMetadataSchema = Type.Object(
  {
    backupInfo: Type.Optional(BackupInfoSchema),
    name: Type.Optional(
      Type.String({ description: 'Name of the table being created and restored to.' }),
    ),
    optimizeTableOperationName: Type.Optional(
      Type.String({
        description:
          'If exists, the name of the long-running operation that will be used to track the post-restore optimization process to optimize the performance of the restored table. The metadata type of the long-running operation is OptimizeRestoreTableMetadata. The response type is Empty. This long-running operation may be automatically created by the system if applicable after the RestoreTable long-running operation completes successfully. This operation may not be created if the table is already optimized or the restore was not successful.',
      }),
    ),
    progress: Type.Optional(OperationProgressSchema),
    sourceType: Type.Optional(
      Type.Union([Type.Literal('RESTORE_SOURCE_TYPE_UNSPECIFIED'), Type.Literal('BACKUP')], {
        description: 'The type of the restore source.',
      }),
    ),
  },
  {
    ref: 'RestoreTableMetadata',
    description: 'Metadata type for the long-running operation returned by RestoreTable.',
  },
)

export type RestoreTableMetadata = Static<typeof RestoreTableMetadataSchema>

export const RestoreTableRequestSchema = Type.Object(
  {
    backup: Type.Optional(
      Type.String({
        description:
          'Name of the backup from which to restore. Values are of the form `projects//instances//clusters//backups/`.',
      }),
    ),
    tableId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the table to create and restore to. This table must not already exist. The `table_id` appended to `parent` forms the full table name of the form `projects//instances//tables/`.',
      }),
    ),
  },
  { ref: 'RestoreTableRequest', description: 'The request for RestoreTable.' },
)

export type RestoreTableRequest = Static<typeof RestoreTableRequestSchema>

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

export const UndeleteTableMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'If set, the time at which this operation finished or was cancelled.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the table being restored.' })),
    startTime: Type.Optional(
      Type.String({ description: 'The time at which this operation started.' }),
    ),
  },
  {
    ref: 'UndeleteTableMetadata',
    description:
      'Metadata type for the operation returned by google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable.',
  },
)

export type UndeleteTableMetadata = Static<typeof UndeleteTableMetadataSchema>

export const UndeleteTableRequestSchema = Type.Object(
  {},
  {
    ref: 'UndeleteTableRequest',
    description: 'Request message for google.bigtable.admin.v2.BigtableTableAdmin.UndeleteTable',
  },
)

export type UndeleteTableRequest = Static<typeof UndeleteTableRequestSchema>

export const UpdateAppProfileMetadataSchema = Type.Object(
  {},
  {
    ref: 'UpdateAppProfileMetadata',
    description: 'The metadata for the Operation returned by UpdateAppProfile.',
  },
)

export type UpdateAppProfileMetadata = Static<typeof UpdateAppProfileMetadataSchema>

export const UpdateClusterMetadataSchema = Type.Object(
  {
    finishTime: Type.Optional(
      Type.String({
        description: 'The time at which the operation failed or was completed successfully.',
      }),
    ),
    originalRequest: Type.Optional(ClusterSchema),
    requestTime: Type.Optional(
      Type.String({ description: 'The time at which the original request was received.' }),
    ),
  },
  {
    ref: 'UpdateClusterMetadata',
    description: 'The metadata for the Operation returned by UpdateCluster.',
  },
)

export type UpdateClusterMetadata = Static<typeof UpdateClusterMetadataSchema>

export const UpdateInstanceMetadataSchema = Type.Object(
  {
    finishTime: Type.Optional(
      Type.String({
        description: 'The time at which the operation failed or was completed successfully.',
      }),
    ),
    originalRequest: Type.Optional(PartialUpdateInstanceRequestSchema),
    requestTime: Type.Optional(
      Type.String({ description: 'The time at which the original request was received.' }),
    ),
  },
  {
    ref: 'UpdateInstanceMetadata',
    description: 'The metadata for the Operation returned by UpdateInstance.',
  },
)

export type UpdateInstanceMetadata = Static<typeof UpdateInstanceMetadataSchema>

export const UpdateTableMetadataSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'If set, the time at which this operation finished or was canceled.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the table being updated.' })),
    startTime: Type.Optional(
      Type.String({ description: 'The time at which this operation started.' }),
    ),
  },
  {
    ref: 'UpdateTableMetadata',
    description: 'Metadata type for the operation returned by UpdateTable.',
  },
)

export type UpdateTableMetadata = Static<typeof UpdateTableMetadataSchema>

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
