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

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const ContainerSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), { description: 'Arguments passed to the entrypoint.' }),
    ),
    command: Type.Optional(
      Type.Array(Type.String(), {
        description: 'If set, overrides the default ENTRYPOINT specified by the image.',
      }),
    ),
    env: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Environment variables passed to the container.',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          "Docker image defining the container. This image must be accessible by the config's service account.",
      }),
    ),
    runAsUser: Type.Optional(
      Type.Integer({
        description: 'If set, overrides the USER specified in the image with the given uid.',
      }),
    ),
    workingDir: Type.Optional(
      Type.String({ description: 'If set, overrides the default DIR specified by the image.' }),
    ),
  },
  { ref: 'Container', description: 'A Docker container.' },
)

export type Container = Static<typeof ContainerSchema>

export const CustomerEncryptionKeySchema = Type.Object(
  {
    kmsKey: Type.Optional(
      Type.String({
        description:
          'Immutable. The name of the Google Cloud KMS encryption key. For example, `projects/PROJECT_ID/locations/REGION/keyRings/KEY_RING/cryptoKeys/KEY_NAME`.',
      }),
    ),
    kmsKeyServiceAccount: Type.Optional(
      Type.String({
        description:
          'Immutable. The service account to use with the specified KMS key. We recommend that you use a separate service account and follow KMS best practices. For more information, see [Separation of duties](https://cloud.google.com/kms/docs/separation-of-duties) and `gcloud kms keys add-iam-policy-binding` [`--member`](https://cloud.google.com/sdk/gcloud/reference/kms/keys/add-iam-policy-binding#--member).',
      }),
    ),
  },
  {
    ref: 'CustomerEncryptionKey',
    description:
      'A customer-managed encryption key for the Compute Engine resources of this workstation configuration.',
  },
)

export type CustomerEncryptionKey = Static<typeof CustomerEncryptionKeySchema>

export const GceConfidentialInstanceConfigSchema = Type.Object(
  {
    enableConfidentialCompute: Type.Optional(
      Type.Boolean({ description: 'Whether the instance has confidential compute enabled.' }),
    ),
  },
  {
    ref: 'GceConfidentialInstanceConfig',
    description: 'A set of Compute Engine Confidential VM instance options.',
  },
)

export type GceConfidentialInstanceConfig = Static<typeof GceConfidentialInstanceConfigSchema>

export const GceShieldedInstanceConfigSchema = Type.Object(
  {
    enableIntegrityMonitoring: Type.Optional(
      Type.Boolean({ description: 'Whether the instance has integrity monitoring enabled.' }),
    ),
    enableSecureBoot: Type.Optional(
      Type.Boolean({ description: 'Whether the instance has Secure Boot enabled.' }),
    ),
    enableVtpm: Type.Optional(
      Type.Boolean({ description: 'Whether the instance has the vTPM enabled.' }),
    ),
  },
  {
    ref: 'GceShieldedInstanceConfig',
    description: 'A set of Compute Engine Shielded instance options.',
  },
)

export type GceShieldedInstanceConfig = Static<typeof GceShieldedInstanceConfigSchema>

export const GceInstanceSchema = Type.Object(
  {
    bootDiskSizeGb: Type.Optional(
      Type.Integer({ description: 'Size of the boot disk in GB. Defaults to 50.' }),
    ),
    confidentialInstanceConfig: Type.Optional(GceConfidentialInstanceConfigSchema),
    disablePublicIpAddresses: Type.Optional(
      Type.Boolean({ description: 'Whether instances have no public IP address.' }),
    ),
    machineType: Type.Optional(
      Type.String({ description: 'The name of a Compute Engine machine type.' }),
    ),
    poolSize: Type.Optional(
      Type.Integer({ description: 'Number of instances to pool for faster workstation starup.' }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Email address of the service account that will be used on VM instances used to support this config. If not set, VMs will run with a Google-managed service account. This service account must have permission to pull the specified container image, otherwise the image must be publicly accessible.',
      }),
    ),
    shieldedInstanceConfig: Type.Optional(GceShieldedInstanceConfigSchema),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Network tags to add to the Compute Engine machines backing the Workstations.',
      }),
    ),
  },
  { ref: 'GceInstance', description: 'A runtime using a Compute Engine instance.' },
)

export type GceInstance = Static<typeof GceInstanceSchema>

export const GceRegionalPersistentDiskSchema = Type.Object(
  {
    diskType: Type.Optional(
      Type.String({ description: 'Type of the disk to use. Defaults to pd-standard.' }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'Type of file system that the disk should be formatted with. The workstation image must support this file system type. Must be empty if source_snapshot is set. Defaults to ext4.',
      }),
    ),
    reclaimPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECLAIM_POLICY_UNSPECIFIED'),
          Type.Literal('DELETE'),
          Type.Literal('RETAIN'),
        ],
        {
          description:
            'What should happen to the disk after the workstation is deleted. Defaults to DELETE.',
        },
      ),
    ),
    sizeGb: Type.Optional(
      Type.Integer({
        description:
          'Size of the disk in GB. Must be empty if source_snapshot is set. Defaults to 200.',
      }),
    ),
    sourceSnapshot: Type.Optional(
      Type.String({
        description:
          'Name of the snapshot to use as the source for the disk. If set, size_gb and fs_type must be empty.',
      }),
    ),
  },
  {
    ref: 'GceRegionalPersistentDisk',
    description: 'A PersistentDirectory backed by a Compute Engine regional persistent disk.',
  },
)

export type GceRegionalPersistentDisk = Static<typeof GceRegionalPersistentDiskSchema>

export const GenerateAccessTokenRequestSchema = Type.Object(
  {
    expireTime: Type.Optional(
      Type.String({
        description:
          "Desired expiration time of the access token. This value must be at most 24 hours in the future. If a value is not specified, the token's expiration time will be set to a default value of 1 hour in the future.",
      }),
    ),
    ttl: Type.Optional(
      Type.String({
        description:
          "Desired lifetime duration of the access token. This value must be at most 24 hours. If a value is not specified, the token's lifetime will be set to a default value of 1 hour.",
      }),
    ),
  },
  { ref: 'GenerateAccessTokenRequest', description: 'Request message for GenerateAccessToken.' },
)

export type GenerateAccessTokenRequest = Static<typeof GenerateAccessTokenRequestSchema>

export const GenerateAccessTokenResponseSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.String({
        description:
          "The generated bearer access token. To use this token, include it in an Authorization header of an HTTP request sent to the associated workstation's hostname, for example, `Authorization: Bearer `.",
      }),
    ),
    expireTime: Type.Optional(
      Type.String({ description: 'Time at which the generated token will expire.' }),
    ),
  },
  { ref: 'GenerateAccessTokenResponse', description: 'Response message for GenerateAccessToken.' },
)

export type GenerateAccessTokenResponse = Static<typeof GenerateAccessTokenResponseSchema>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const HostSchema = Type.Object(
  { gceInstance: Type.Optional(GceInstanceSchema) },
  { ref: 'Host', description: 'Runtime host for a workstation.' },
)

export type Host = Static<typeof HostSchema>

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

export const PersistentDirectorySchema = Type.Object(
  {
    gcePd: Type.Optional(GceRegionalPersistentDiskSchema),
    mountPath: Type.Optional(
      Type.String({ description: 'Location of this directory in the running workstation.' }),
    ),
  },
  {
    ref: 'PersistentDirectory',
    description: 'A directory to persist across workstation sessions.',
  },
)

export type PersistentDirectory = Static<typeof PersistentDirectorySchema>

export const WorkstationConfigSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Client-specified annotations.' }),
    ),
    conditions: Type.Optional(
      Type.Array(StatusSchema, {
        description: 'Output only. Status conditions describing the current resource state.',
        readOnly: true,
      }),
    ),
    container: Type.Optional(ContainerSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was created.',
        readOnly: true,
      }),
    ),
    degraded: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was soft-deleted.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human-readable name for this resource.' }),
    ),
    enableAuditAgent: Type.Optional(
      Type.Boolean({
        description:
          'Whether to enable linux auditd logging on the workstation. When enabled, a service account must also be specified that has logging.buckets.write permission on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging).',
      }),
    ),
    encryptionKey: Type.Optional(CustomerEncryptionKeySchema),
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      }),
    ),
    host: Type.Optional(HostSchema),
    idleTimeout: Type.Optional(
      Type.String({
        description:
          "How long to wait before automatically stopping an instance that hasn't received any user traffic. A value of 0 indicates that this instance should never time out due to idleness. Defaults to 20 minutes.",
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Full name of this resource.' })),
    persistentDirectories: Type.Optional(
      Type.Array(PersistentDirectorySchema, {
        description: 'Directories to persist across workstation sessions.',
      }),
    ),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        readOnly: true,
      }),
    ),
    runningTimeout: Type.Optional(
      Type.String({
        description:
          'How long to wait before automatically stopping a workstation after it started. A value of 0 indicates that workstations using this configuration should never time out. Must be greater than 0 and less than 24 hours if encryption_key is set. Defaults to 12 hours.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. A system-assigned unique identified for this resource.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was most recently updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'WorkstationConfig',
    description:
      'A set of configuration options describing how a workstation will be run. Workstation configurations are intended to be shared across multiple workstations.',
  },
)

export type WorkstationConfig = Static<typeof WorkstationConfigSchema>

export const ListUsableWorkstationConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Unreachable resources.' }),
    ),
    workstationConfigs: Type.Optional(
      Type.Array(WorkstationConfigSchema, { description: 'The requested configs.' }),
    ),
  },
  {
    ref: 'ListUsableWorkstationConfigsResponse',
    description: 'Response message for ListUsableWorkstationConfigs.',
  },
)

export type ListUsableWorkstationConfigsResponse = Static<
  typeof ListUsableWorkstationConfigsResponseSchema
>

export const WorkstationSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Client-specified annotations.' }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was created.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was soft-deleted.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human-readable name for this resource.' }),
    ),
    env: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Environment variables passed to the workstation container.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      }),
    ),
    host: Type.Optional(
      Type.String({
        description:
          'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Full name of this resource.' })),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STATE_STARTING'),
          Type.Literal('STATE_RUNNING'),
          Type.Literal('STATE_STOPPING'),
          Type.Literal('STATE_STOPPED'),
        ],
        { description: 'Output only. Current state of the workstation.', readOnly: true },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. A system-assigned unique identified for this resource.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was most recently updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Workstation',
    description: 'A single instance of a developer workstation with its own persistent storage.',
  },
)

export type Workstation = Static<typeof WorkstationSchema>

export const ListUsableWorkstationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Unreachable resources.' }),
    ),
    workstations: Type.Optional(
      Type.Array(WorkstationSchema, { description: 'The requested workstations.' }),
    ),
  },
  {
    ref: 'ListUsableWorkstationsResponse',
    description: 'Response message for ListUsableWorkstations.',
  },
)

export type ListUsableWorkstationsResponse = Static<typeof ListUsableWorkstationsResponseSchema>

export const PrivateClusterConfigSchema = Type.Object(
  {
    allowedProjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Additional projects that are allowed to attach to the workstation cluster's service attachment. By default, the workstation cluster's project and the VPC host project (if different) are allowed.",
      }),
    ),
    clusterHostname: Type.Optional(
      Type.String({
        description:
          'Output only. Hostname for the workstation cluster. This field will be populated only when private endpoint is enabled. To access workstations in the cluster, create a new DNS zone mapping this domain name to an internal IP address and a forwarding rule mapping that address to the service attachment.',
        readOnly: true,
      }),
    ),
    enablePrivateEndpoint: Type.Optional(
      Type.Boolean({ description: 'Immutable. Whether Workstations endpoint is private.' }),
    ),
    serviceAttachmentUri: Type.Optional(
      Type.String({
        description:
          'Output only. Service attachment URI for the workstation cluster. The service attachemnt is created when private endpoint is enabled. To access workstations in the cluster, configure access to the managed service using [Private Service Connect](https://cloud.google.com/vpc/docs/configure-private-service-connect-services).',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PrivateClusterConfig', description: 'Configuration options for private clusters.' },
)

export type PrivateClusterConfig = Static<typeof PrivateClusterConfigSchema>

export const WorkstationClusterSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Client-specified annotations.' }),
    ),
    conditions: Type.Optional(
      Type.Array(StatusSchema, {
        description: 'Output only. Status conditions describing the current resource state.',
        readOnly: true,
      }),
    ),
    controlPlaneIp: Type.Optional(
      Type.String({
        description:
          'Output only. The private IP address of the control plane for this cluster. Workstation VMs need access to this IP address to work with the service, so please ensure your firewall rules allow egress from the Workstation VMs to this address.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was created.',
        readOnly: true,
      }),
    ),
    degraded: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was soft-deleted.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human-readable name for this resource.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Full name of this resource.' })),
    network: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the Compute Engine network in which instances associated with this cluster will be created.',
      }),
    ),
    privateClusterConfig: Type.Optional(PrivateClusterConfigSchema),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        readOnly: true,
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the Compute Engine subnetwork in which instances associated with this cluster will be created. Must be part of the subnetwork specified for this cluster.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. A system-assigned unique identified for this resource.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when this resource was most recently updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'WorkstationCluster',
    description:
      'A grouping of workstation configurations and the associated workstations in that region.',
  },
)

export type WorkstationCluster = Static<typeof WorkstationClusterSchema>

export const ListWorkstationClustersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Unreachable resources.' }),
    ),
    workstationClusters: Type.Optional(
      Type.Array(WorkstationClusterSchema, { description: 'The requested workstation clusters.' }),
    ),
  },
  {
    ref: 'ListWorkstationClustersResponse',
    description: 'Response message for ListWorkstationClusters.',
  },
)

export type ListWorkstationClustersResponse = Static<typeof ListWorkstationClustersResponseSchema>

export const ListWorkstationConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Unreachable resources.' }),
    ),
    workstationConfigs: Type.Optional(
      Type.Array(WorkstationConfigSchema, { description: 'The requested configs.' }),
    ),
  },
  {
    ref: 'ListWorkstationConfigsResponse',
    description: 'Response message for ListWorkstationConfigs.',
  },
)

export type ListWorkstationConfigsResponse = Static<typeof ListWorkstationConfigsResponseSchema>

export const ListWorkstationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Unreachable resources.' }),
    ),
    workstations: Type.Optional(
      Type.Array(WorkstationSchema, { description: 'The requested workstations.' }),
    ),
  },
  { ref: 'ListWorkstationsResponse', description: 'Response message for ListWorkstations.' },
)

export type ListWorkstationsResponse = Static<typeof ListWorkstationsResponseSchema>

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
        description: 'Output only. Time that the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. Time that the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation.',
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
  { ref: 'OperationMetadata', description: 'Metadata for long-running operations.' },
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

export const StartWorkstationRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set, validate the request and preview the review, but do not actually apply it.',
      }),
    ),
  },
  { ref: 'StartWorkstationRequest', description: 'Request message for StartWorkstation.' },
)

export type StartWorkstationRequest = Static<typeof StartWorkstationRequestSchema>

export const StopWorkstationRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set, validate the request and preview the review, but do not actually apply it.',
      }),
    ),
  },
  { ref: 'StopWorkstationRequest', description: 'Request message for StopWorkstation.' },
)

export type StopWorkstationRequest = Static<typeof StopWorkstationRequestSchema>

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
