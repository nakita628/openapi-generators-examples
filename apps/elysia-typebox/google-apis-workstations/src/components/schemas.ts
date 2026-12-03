import { t } from 'elysia'

export const AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const ContainerSchema = t.Object(
  {
    args: t.Optional(t.Array(t.String(), { description: 'Arguments passed to the entrypoint.' })),
    command: t.Optional(
      t.Array(t.String(), {
        description: 'If set, overrides the default ENTRYPOINT specified by the image.',
      }),
    ),
    env: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Environment variables passed to the container.',
      }),
    ),
    image: t.Optional(
      t.String({
        description:
          "Docker image defining the container. This image must be accessible by the config's service account.",
      }),
    ),
    runAsUser: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If set, overrides the USER specified in the image with the given uid.',
      }),
    ),
    workingDir: t.Optional(
      t.String({ description: 'If set, overrides the default DIR specified by the image.' }),
    ),
  },
  { description: 'A Docker container.' },
)

export const CustomerEncryptionKeySchema = t.Object(
  {
    kmsKey: t.Optional(
      t.String({
        description:
          'Immutable. The name of the Google Cloud KMS encryption key. For example, `projects/PROJECT_ID/locations/REGION/keyRings/KEY_RING/cryptoKeys/KEY_NAME`.',
      }),
    ),
    kmsKeyServiceAccount: t.Optional(
      t.String({
        description:
          'Immutable. The service account to use with the specified KMS key. We recommend that you use a separate service account and follow KMS best practices. For more information, see [Separation of duties](https://cloud.google.com/kms/docs/separation-of-duties) and `gcloud kms keys add-iam-policy-binding` [`--member`](https://cloud.google.com/sdk/gcloud/reference/kms/keys/add-iam-policy-binding#--member).',
      }),
    ),
  },
  {
    description:
      'A customer-managed encryption key for the Compute Engine resources of this workstation configuration.',
  },
)

export const GceConfidentialInstanceConfigSchema = t.Object(
  {
    enableConfidentialCompute: t.Optional(
      t.Boolean({ description: 'Whether the instance has confidential compute enabled.' }),
    ),
  },
  { description: 'A set of Compute Engine Confidential VM instance options.' },
)

export const GceShieldedInstanceConfigSchema = t.Object(
  {
    enableIntegrityMonitoring: t.Optional(
      t.Boolean({ description: 'Whether the instance has integrity monitoring enabled.' }),
    ),
    enableSecureBoot: t.Optional(
      t.Boolean({ description: 'Whether the instance has Secure Boot enabled.' }),
    ),
    enableVtpm: t.Optional(
      t.Boolean({ description: 'Whether the instance has the vTPM enabled.' }),
    ),
  },
  { description: 'A set of Compute Engine Shielded instance options.' },
)

export const GceInstanceSchema = t.Object(
  {
    bootDiskSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Size of the boot disk in GB. Defaults to 50.',
      }),
    ),
    confidentialInstanceConfig: t.Optional(GceConfidentialInstanceConfigSchema),
    disablePublicIpAddresses: t.Optional(
      t.Boolean({ description: 'Whether instances have no public IP address.' }),
    ),
    machineType: t.Optional(
      t.String({ description: 'The name of a Compute Engine machine type.' }),
    ),
    poolSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of instances to pool for faster workstation starup.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Email address of the service account that will be used on VM instances used to support this config. If not set, VMs will run with a Google-managed service account. This service account must have permission to pull the specified container image, otherwise the image must be publicly accessible.',
      }),
    ),
    shieldedInstanceConfig: t.Optional(GceShieldedInstanceConfigSchema),
    tags: t.Optional(
      t.Array(t.String(), {
        description: 'Network tags to add to the Compute Engine machines backing the Workstations.',
      }),
    ),
  },
  { description: 'A runtime using a Compute Engine instance.' },
)

export const GceRegionalPersistentDiskSchema = t.Object(
  {
    diskType: t.Optional(
      t.String({ description: 'Type of the disk to use. Defaults to pd-standard.' }),
    ),
    fsType: t.Optional(
      t.String({
        description:
          'Type of file system that the disk should be formatted with. The workstation image must support this file system type. Must be empty if source_snapshot is set. Defaults to ext4.',
      }),
    ),
    reclaimPolicy: t.Optional(
      t.UnionEnum(['RECLAIM_POLICY_UNSPECIFIED', 'DELETE', 'RETAIN'], {
        description:
          'What should happen to the disk after the workstation is deleted. Defaults to DELETE.',
        default: undefined,
      }),
    ),
    sizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Size of the disk in GB. Must be empty if source_snapshot is set. Defaults to 200.',
      }),
    ),
    sourceSnapshot: t.Optional(
      t.String({
        description:
          'Name of the snapshot to use as the source for the disk. If set, size_gb and fs_type must be empty.',
      }),
    ),
  },
  { description: 'A PersistentDirectory backed by a Compute Engine regional persistent disk.' },
)

export const GenerateAccessTokenRequestSchema = t.Object(
  {
    expireTime: t.Optional(
      t.String({
        description:
          "Desired expiration time of the access token. This value must be at most 24 hours in the future. If a value is not specified, the token's expiration time will be set to a default value of 1 hour in the future.",
      }),
    ),
    ttl: t.Optional(
      t.String({
        description:
          "Desired lifetime duration of the access token. This value must be at most 24 hours. If a value is not specified, the token's lifetime will be set to a default value of 1 hour.",
      }),
    ),
  },
  { description: 'Request message for GenerateAccessToken.' },
)

export const GenerateAccessTokenResponseSchema = t.Object(
  {
    accessToken: t.Optional(
      t.String({
        description:
          "The generated bearer access token. To use this token, include it in an Authorization header of an HTTP request sent to the associated workstation's hostname, for example, `Authorization: Bearer `.",
      }),
    ),
    expireTime: t.Optional(
      t.String({ description: 'Time at which the generated token will expire.' }),
    ),
  },
  { description: 'Response message for GenerateAccessToken.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const HostSchema = t.Object(
  { gceInstance: t.Optional(GceInstanceSchema) },
  { description: 'Runtime host for a workstation.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const PersistentDirectorySchema = t.Object(
  {
    gcePd: t.Optional(GceRegionalPersistentDiskSchema),
    mountPath: t.Optional(
      t.String({ description: 'Location of this directory in the running workstation.' }),
    ),
  },
  { description: 'A directory to persist across workstation sessions.' },
)

export const WorkstationConfigSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Client-specified annotations.' }),
    ),
    conditions: t.ReadonlyOptional(
      t.Array(StatusSchema, {
        description: 'Output only. Status conditions describing the current resource state.',
        readOnly: true,
      }),
    ),
    container: t.Optional(ContainerSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was created.',
        readOnly: true,
      }),
    ),
    degraded: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
        readOnly: true,
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was soft-deleted.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Human-readable name for this resource.' })),
    enableAuditAgent: t.Optional(
      t.Boolean({
        description:
          'Whether to enable linux auditd logging on the workstation. When enabled, a service account must also be specified that has logging.buckets.write permission on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging).',
      }),
    ),
    encryptionKey: t.Optional(CustomerEncryptionKeySchema),
    etag: t.Optional(
      t.String({
        description:
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      }),
    ),
    host: t.Optional(HostSchema),
    idleTimeout: t.Optional(
      t.String({
        description:
          "How long to wait before automatically stopping an instance that hasn't received any user traffic. A value of 0 indicates that this instance should never time out due to idleness. Defaults to 20 minutes.",
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Full name of this resource.' })),
    persistentDirectories: t.Optional(
      t.Array(PersistentDirectorySchema, {
        description: 'Directories to persist across workstation sessions.',
      }),
    ),
    reconciling: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        readOnly: true,
      }),
    ),
    runningTimeout: t.Optional(
      t.String({
        description:
          'How long to wait before automatically stopping a workstation after it started. A value of 0 indicates that workstations using this configuration should never time out. Must be greater than 0 and less than 24 hours if encryption_key is set. Defaults to 12 hours.',
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A system-assigned unique identified for this resource.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was most recently updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A set of configuration options describing how a workstation will be run. Workstation configurations are intended to be shared across multiple workstations.',
  },
)

export const ListUsableWorkstationConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: t.Optional(t.Array(t.String(), { description: 'Unreachable resources.' })),
    workstationConfigs: t.Optional(
      t.Array(WorkstationConfigSchema, { description: 'The requested configs.' }),
    ),
  },
  { description: 'Response message for ListUsableWorkstationConfigs.' },
)

export const WorkstationSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Client-specified annotations.' }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was created.',
        readOnly: true,
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was soft-deleted.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Human-readable name for this resource.' })),
    env: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Environment variables passed to the workstation container.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      }),
    ),
    host: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Full name of this resource.' })),
    reconciling: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'STATE_STARTING', 'STATE_RUNNING', 'STATE_STOPPING', 'STATE_STOPPED'],
        {
          description: 'Output only. Current state of the workstation.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A system-assigned unique identified for this resource.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was most recently updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A single instance of a developer workstation with its own persistent storage.' },
)

export const ListUsableWorkstationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: t.Optional(t.Array(t.String(), { description: 'Unreachable resources.' })),
    workstations: t.Optional(
      t.Array(WorkstationSchema, { description: 'The requested workstations.' }),
    ),
  },
  { description: 'Response message for ListUsableWorkstations.' },
)

export const PrivateClusterConfigSchema = t.Object(
  {
    allowedProjects: t.Optional(
      t.Array(t.String(), {
        description:
          "Additional projects that are allowed to attach to the workstation cluster's service attachment. By default, the workstation cluster's project and the VPC host project (if different) are allowed.",
      }),
    ),
    clusterHostname: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Hostname for the workstation cluster. This field will be populated only when private endpoint is enabled. To access workstations in the cluster, create a new DNS zone mapping this domain name to an internal IP address and a forwarding rule mapping that address to the service attachment.',
        readOnly: true,
      }),
    ),
    enablePrivateEndpoint: t.Optional(
      t.Boolean({ description: 'Immutable. Whether Workstations endpoint is private.' }),
    ),
    serviceAttachmentUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Service attachment URI for the workstation cluster. The service attachemnt is created when private endpoint is enabled. To access workstations in the cluster, configure access to the managed service using [Private Service Connect](https://cloud.google.com/vpc/docs/configure-private-service-connect-services).',
        readOnly: true,
      }),
    ),
  },
  { description: 'Configuration options for private clusters.' },
)

export const WorkstationClusterSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Client-specified annotations.' }),
    ),
    conditions: t.ReadonlyOptional(
      t.Array(StatusSchema, {
        description: 'Output only. Status conditions describing the current resource state.',
        readOnly: true,
      }),
    ),
    controlPlaneIp: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The private IP address of the control plane for this cluster. Workstation VMs need access to this IP address to work with the service, so please ensure your firewall rules allow egress from the Workstation VMs to this address.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was created.',
        readOnly: true,
      }),
    ),
    degraded: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
        readOnly: true,
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was soft-deleted.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Human-readable name for this resource.' })),
    etag: t.Optional(
      t.String({
        description:
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Full name of this resource.' })),
    network: t.Optional(
      t.String({
        description:
          'Immutable. Name of the Compute Engine network in which instances associated with this cluster will be created.',
      }),
    ),
    privateClusterConfig: t.Optional(PrivateClusterConfigSchema),
    reconciling: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        readOnly: true,
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'Immutable. Name of the Compute Engine subnetwork in which instances associated with this cluster will be created. Must be part of the subnetwork specified for this cluster.',
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A system-assigned unique identified for this resource.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when this resource was most recently updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A grouping of workstation configurations and the associated workstations in that region.',
  },
)

export const ListWorkstationClustersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: t.Optional(t.Array(t.String(), { description: 'Unreachable resources.' })),
    workstationClusters: t.Optional(
      t.Array(WorkstationClusterSchema, { description: 'The requested workstation clusters.' }),
    ),
  },
  { description: 'Response message for ListWorkstationClusters.' },
)

export const ListWorkstationConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: t.Optional(t.Array(t.String(), { description: 'Unreachable resources.' })),
    workstationConfigs: t.Optional(
      t.Array(WorkstationConfigSchema, { description: 'The requested configs.' }),
    ),
  },
  { description: 'Response message for ListWorkstationConfigs.' },
)

export const ListWorkstationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: t.Optional(t.Array(t.String(), { description: 'Unreachable resources.' })),
    workstations: t.Optional(
      t.Array(WorkstationSchema, { description: 'The requested workstations.' }),
    ),
  },
  { description: 'Response message for ListWorkstations.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time that the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time that the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Metadata for long-running operations.' },
)

export const PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const StartWorkstationRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        description:
          'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'If set, validate the request and preview the review, but do not actually apply it.',
      }),
    ),
  },
  { description: 'Request message for StartWorkstation.' },
)

export const StopWorkstationRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        description:
          'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'If set, validate the request and preview the review, but do not actually apply it.',
      }),
    ),
  },
  { description: 'Request message for StopWorkstation.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)
