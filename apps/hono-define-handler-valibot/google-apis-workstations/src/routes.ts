import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const ContainerSchema = v.pipe(
  v.partial(
    v.object({
      args: v.pipe(v.array(v.string()), v.description('Arguments passed to the entrypoint.')),
      command: v.pipe(
        v.array(v.string()),
        v.description('If set, overrides the default ENTRYPOINT specified by the image.'),
      ),
      env: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Environment variables passed to the container.'),
      ),
      image: v.pipe(
        v.string(),
        v.description(
          "Docker image defining the container. This image must be accessible by the config's service account.",
        ),
      ),
      runAsUser: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('If set, overrides the USER specified in the image with the given uid.'),
      ),
      workingDir: v.pipe(
        v.string(),
        v.description('If set, overrides the default DIR specified by the image.'),
      ),
    }),
  ),
  v.description('A Docker container.'),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const CustomerEncryptionKeySchema = v.pipe(
  v.partial(
    v.object({
      kmsKey: v.pipe(
        v.string(),
        v.description(
          'Immutable. The name of the Google Cloud KMS encryption key. For example, `projects/PROJECT_ID/locations/REGION/keyRings/KEY_RING/cryptoKeys/KEY_NAME`.',
        ),
      ),
      kmsKeyServiceAccount: v.pipe(
        v.string(),
        v.description(
          'Immutable. The service account to use with the specified KMS key. We recommend that you use a separate service account and follow KMS best practices. For more information, see [Separation of duties](https://cloud.google.com/kms/docs/separation-of-duties) and `gcloud kms keys add-iam-policy-binding` [`--member`](https://cloud.google.com/sdk/gcloud/reference/kms/keys/add-iam-policy-binding#--member).',
        ),
      ),
    }),
  ),
  v.description(
    'A customer-managed encryption key for the Compute Engine resources of this workstation configuration.',
  ),
)

export type CustomerEncryptionKey = v.InferOutput<typeof CustomerEncryptionKeySchema>

export const GceConfidentialInstanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableConfidentialCompute: v.pipe(
        v.boolean(),
        v.description('Whether the instance has confidential compute enabled.'),
      ),
    }),
  ),
  v.description('A set of Compute Engine Confidential VM instance options.'),
)

export type GceConfidentialInstanceConfig = v.InferOutput<
  typeof GceConfidentialInstanceConfigSchema
>

export const GceShieldedInstanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableIntegrityMonitoring: v.pipe(
        v.boolean(),
        v.description('Whether the instance has integrity monitoring enabled.'),
      ),
      enableSecureBoot: v.pipe(
        v.boolean(),
        v.description('Whether the instance has Secure Boot enabled.'),
      ),
      enableVtpm: v.pipe(v.boolean(), v.description('Whether the instance has the vTPM enabled.')),
    }),
  ),
  v.description('A set of Compute Engine Shielded instance options.'),
)

export type GceShieldedInstanceConfig = v.InferOutput<typeof GceShieldedInstanceConfigSchema>

export const GceInstanceSchema = v.pipe(
  v.partial(
    v.object({
      bootDiskSizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Size of the boot disk in GB. Defaults to 50.'),
      ),
      confidentialInstanceConfig: v.pipe(
        GceConfidentialInstanceConfigSchema,
        v.description('A set of Compute Engine Confidential VM instance options.'),
      ),
      disablePublicIpAddresses: v.pipe(
        v.boolean(),
        v.description('Whether instances have no public IP address.'),
      ),
      machineType: v.pipe(v.string(), v.description('The name of a Compute Engine machine type.')),
      poolSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of instances to pool for faster workstation starup.'),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Email address of the service account that will be used on VM instances used to support this config. If not set, VMs will run with a Google-managed service account. This service account must have permission to pull the specified container image, otherwise the image must be publicly accessible.',
        ),
      ),
      shieldedInstanceConfig: v.pipe(
        GceShieldedInstanceConfigSchema,
        v.description('A set of Compute Engine Shielded instance options.'),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'Network tags to add to the Compute Engine machines backing the Workstations.',
        ),
      ),
    }),
  ),
  v.description('A runtime using a Compute Engine instance.'),
)

export type GceInstance = v.InferOutput<typeof GceInstanceSchema>

export const GceRegionalPersistentDiskSchema = v.pipe(
  v.partial(
    v.object({
      diskType: v.pipe(
        v.string(),
        v.description('Type of the disk to use. Defaults to pd-standard.'),
      ),
      fsType: v.pipe(
        v.string(),
        v.description(
          'Type of file system that the disk should be formatted with. The workstation image must support this file system type. Must be empty if source_snapshot is set. Defaults to ext4.',
        ),
      ),
      reclaimPolicy: v.pipe(
        v.picklist(['RECLAIM_POLICY_UNSPECIFIED', 'DELETE', 'RETAIN']),
        v.description(
          'What should happen to the disk after the workstation is deleted. Defaults to DELETE.',
        ),
      ),
      sizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Size of the disk in GB. Must be empty if source_snapshot is set. Defaults to 200.',
        ),
      ),
      sourceSnapshot: v.pipe(
        v.string(),
        v.description(
          'Name of the snapshot to use as the source for the disk. If set, size_gb and fs_type must be empty.',
        ),
      ),
    }),
  ),
  v.description('A PersistentDirectory backed by a Compute Engine regional persistent disk.'),
)

export type GceRegionalPersistentDisk = v.InferOutput<typeof GceRegionalPersistentDiskSchema>

export const GenerateAccessTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      expireTime: v.pipe(
        v.string(),
        v.description(
          "Desired expiration time of the access token. This value must be at most 24 hours in the future. If a value is not specified, the token's expiration time will be set to a default value of 1 hour in the future.",
        ),
      ),
      ttl: v.pipe(
        v.string(),
        v.description(
          "Desired lifetime duration of the access token. This value must be at most 24 hours. If a value is not specified, the token's lifetime will be set to a default value of 1 hour.",
        ),
      ),
    }),
  ),
  v.description('Request message for GenerateAccessToken.'),
)

export type GenerateAccessTokenRequest = v.InferOutput<typeof GenerateAccessTokenRequestSchema>

export const GenerateAccessTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        v.string(),
        v.description(
          "The generated bearer access token. To use this token, include it in an Authorization header of an HTTP request sent to the associated workstation's hostname, for example, `Authorization: Bearer `.",
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description('Time at which the generated token will expire.'),
      ),
    }),
  ),
  v.description('Response message for GenerateAccessToken.'),
)

export type GenerateAccessTokenResponse = v.InferOutput<typeof GenerateAccessTokenResponseSchema>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const HostSchema = v.pipe(
  v.partial(
    v.object({
      gceInstance: v.pipe(
        GceInstanceSchema,
        v.description('Specifies a Compute Engine instance as the host.'),
      ),
    }),
  ),
  v.description('Runtime host for a workstation.'),
)

export type Host = v.InferOutput<typeof HostSchema>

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

export const PersistentDirectorySchema = v.pipe(
  v.partial(
    v.object({
      gcePd: v.pipe(
        GceRegionalPersistentDiskSchema,
        v.description('A PersistentDirectory backed by a Compute Engine persistent disk.'),
      ),
      mountPath: v.pipe(
        v.string(),
        v.description('Location of this directory in the running workstation.'),
      ),
    }),
  ),
  v.description('A directory to persist across workstation sessions.'),
)

export type PersistentDirectory = v.InferOutput<typeof PersistentDirectorySchema>

export const WorkstationConfigSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Client-specified annotations.'),
      ),
      conditions: v.pipe(
        v.array(StatusSchema),
        v.description('Output only. Status conditions describing the current resource state.'),
        v.metadata({ readOnly: true }),
      ),
      container: v.pipe(
        ContainerSchema,
        v.description(
          'Container that will be run for each workstation using this configuration when that workstation is started.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      degraded: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was soft-deleted.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('Human-readable name for this resource.')),
      enableAuditAgent: v.pipe(
        v.boolean(),
        v.description(
          'Whether to enable linux auditd logging on the workstation. When enabled, a service account must also be specified that has logging.buckets.write permission on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging).',
        ),
      ),
      encryptionKey: v.pipe(
        CustomerEncryptionKeySchema,
        v.description(
          'Immutable. Encrypts resources of this workstation configuration using a customer-managed encryption key. If specified, the boot disk of the Compute Engine instance and the persistent disk are encrypted using this encryption key. If this field is not set, the disks are encrypted using a generated key. Customer-managed encryption keys do not protect disk metadata. If the customer-managed encryption key is rotated, when the workstation instance is stopped, the system attempts to recreate the persistent disk with the new version of the key. Be sure to keep older versions of the key until the persistent disk is recreated. Otherwise, data on the persistent disk will be lost. If the encryption key is revoked, the workstation session will automatically be stopped within 7 hours. Immutable after workstation config is created.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
        ),
      ),
      host: v.pipe(HostSchema, v.description('Runtime host for the workstation.')),
      idleTimeout: v.pipe(
        v.string(),
        v.description(
          "How long to wait before automatically stopping an instance that hasn't received any user traffic. A value of 0 indicates that this instance should never time out due to idleness. Defaults to 20 minutes.",
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Full name of this resource.')),
      persistentDirectories: v.pipe(
        v.array(PersistentDirectorySchema),
        v.description('Directories to persist across workstation sessions.'),
      ),
      reconciling: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      runningTimeout: v.pipe(
        v.string(),
        v.description(
          'How long to wait before automatically stopping a workstation after it started. A value of 0 indicates that workstations using this configuration should never time out. Must be greater than 0 and less than 24 hours if encryption_key is set. Defaults to 12 hours.',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. A system-assigned unique identified for this resource.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was most recently updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A set of configuration options describing how a workstation will be run. Workstation configurations are intended to be shared across multiple workstations.',
  ),
)

export type WorkstationConfig = v.InferOutput<typeof WorkstationConfigSchema>

export const ListUsableWorkstationConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachable: v.pipe(v.array(v.string()), v.description('Unreachable resources.')),
      workstationConfigs: v.pipe(
        v.array(WorkstationConfigSchema),
        v.description('The requested configs.'),
      ),
    }),
  ),
  v.description('Response message for ListUsableWorkstationConfigs.'),
)

export type ListUsableWorkstationConfigsResponse = v.InferOutput<
  typeof ListUsableWorkstationConfigsResponseSchema
>

export const WorkstationSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Client-specified annotations.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was soft-deleted.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('Human-readable name for this resource.')),
      env: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Environment variables passed to the workstation container.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
        ),
      ),
      host: v.pipe(
        v.string(),
        v.description(
          'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Full name of this resource.')),
      reconciling: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'STATE_STARTING',
          'STATE_RUNNING',
          'STATE_STOPPING',
          'STATE_STOPPED',
        ]),
        v.description('Output only. Current state of the workstation.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. A system-assigned unique identified for this resource.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was most recently updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A single instance of a developer workstation with its own persistent storage.'),
)

export type Workstation = v.InferOutput<typeof WorkstationSchema>

export const ListUsableWorkstationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachable: v.pipe(v.array(v.string()), v.description('Unreachable resources.')),
      workstations: v.pipe(
        v.array(WorkstationSchema),
        v.description('The requested workstations.'),
      ),
    }),
  ),
  v.description('Response message for ListUsableWorkstations.'),
)

export type ListUsableWorkstationsResponse = v.InferOutput<
  typeof ListUsableWorkstationsResponseSchema
>

export const PrivateClusterConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowedProjects: v.pipe(
        v.array(v.string()),
        v.description(
          "Additional projects that are allowed to attach to the workstation cluster's service attachment. By default, the workstation cluster's project and the VPC host project (if different) are allowed.",
        ),
      ),
      clusterHostname: v.pipe(
        v.string(),
        v.description(
          'Output only. Hostname for the workstation cluster. This field will be populated only when private endpoint is enabled. To access workstations in the cluster, create a new DNS zone mapping this domain name to an internal IP address and a forwarding rule mapping that address to the service attachment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      enablePrivateEndpoint: v.pipe(
        v.boolean(),
        v.description('Immutable. Whether Workstations endpoint is private.'),
      ),
      serviceAttachmentUri: v.pipe(
        v.string(),
        v.description(
          'Output only. Service attachment URI for the workstation cluster. The service attachemnt is created when private endpoint is enabled. To access workstations in the cluster, configure access to the managed service using [Private Service Connect](https://cloud.google.com/vpc/docs/configure-private-service-connect-services).',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Configuration options for private clusters.'),
)

export type PrivateClusterConfig = v.InferOutput<typeof PrivateClusterConfigSchema>

export const WorkstationClusterSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Client-specified annotations.'),
      ),
      conditions: v.pipe(
        v.array(StatusSchema),
        v.description('Output only. Status conditions describing the current resource state.'),
        v.metadata({ readOnly: true }),
      ),
      controlPlaneIp: v.pipe(
        v.string(),
        v.description(
          'Output only. The private IP address of the control plane for this cluster. Workstation VMs need access to this IP address to work with the service, so please ensure your firewall rules allow egress from the Workstation VMs to this address.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      degraded: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was soft-deleted.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('Human-readable name for this resource.')),
      etag: v.pipe(
        v.string(),
        v.description(
          'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Full name of this resource.')),
      network: v.pipe(
        v.string(),
        v.description(
          'Immutable. Name of the Compute Engine network in which instances associated with this cluster will be created.',
        ),
      ),
      privateClusterConfig: v.pipe(
        PrivateClusterConfigSchema,
        v.description('Configuration for private cluster.'),
      ),
      reconciling: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether this resource is currently being updated to match its intended state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Immutable. Name of the Compute Engine subnetwork in which instances associated with this cluster will be created. Must be part of the subnetwork specified for this cluster.',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. A system-assigned unique identified for this resource.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when this resource was most recently updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A grouping of workstation configurations and the associated workstations in that region.',
  ),
)

export type WorkstationCluster = v.InferOutput<typeof WorkstationClusterSchema>

export const ListWorkstationClustersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachable: v.pipe(v.array(v.string()), v.description('Unreachable resources.')),
      workstationClusters: v.pipe(
        v.array(WorkstationClusterSchema),
        v.description('The requested workstation clusters.'),
      ),
    }),
  ),
  v.description('Response message for ListWorkstationClusters.'),
)

export type ListWorkstationClustersResponse = v.InferOutput<
  typeof ListWorkstationClustersResponseSchema
>

export const ListWorkstationConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachable: v.pipe(v.array(v.string()), v.description('Unreachable resources.')),
      workstationConfigs: v.pipe(
        v.array(WorkstationConfigSchema),
        v.description('The requested configs.'),
      ),
    }),
  ),
  v.description('Response message for ListWorkstationConfigs.'),
)

export type ListWorkstationConfigsResponse = v.InferOutput<
  typeof ListWorkstationConfigsResponseSchema
>

export const ListWorkstationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachable: v.pipe(v.array(v.string()), v.description('Unreachable resources.')),
      workstations: v.pipe(
        v.array(WorkstationSchema),
        v.description('The requested workstations.'),
      ),
    }),
  ),
  v.description('Response message for ListWorkstations.'),
)

export type ListWorkstationsResponse = v.InferOutput<typeof ListWorkstationsResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time that the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. Time that the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata for long-running operations.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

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

export const StartWorkstationRequestSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(
        v.string(),
        v.description(
          'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'If set, validate the request and preview the review, but do not actually apply it.',
        ),
      ),
    }),
  ),
  v.description('Request message for StartWorkstation.'),
)

export type StartWorkstationRequest = v.InferOutput<typeof StartWorkstationRequestSchema>

export const StopWorkstationRequestSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(
        v.string(),
        v.description(
          'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'If set, validate the request and preview the review, but do not actually apply it.',
        ),
      ),
    }),
  ),
  v.description('Request message for StopWorkstation.'),
)

export type StopWorkstationRequest = v.InferOutput<typeof StopWorkstationRequestSchema>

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

export const getV1betaNameHandler = defineHandler({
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
  response: WorkstationSchema,
})

export const deleteV1betaNameHandler = defineHandler({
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
      etag: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OperationSchema,
})

export const patchV1betaNameHandler = defineHandler({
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
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      updateMask: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: WorkstationSchema,
  response: OperationSchema,
})

export const getV1betaNameOperationsHandler = defineHandler({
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

export const postV1betaNameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1betaNameStartHandler = defineHandler({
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
  json: StartWorkstationRequestSchema,
  response: OperationSchema,
})

export const postV1betaNameStopHandler = defineHandler({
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
  json: StopWorkstationRequestSchema,
  response: OperationSchema,
})

export const getV1betaParentWorkstationClustersHandler = defineHandler({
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
  response: ListWorkstationClustersResponseSchema,
})

export const postV1betaParentWorkstationClustersHandler = defineHandler({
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
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      workstationClusterId: v.string(),
    }),
  ),
  json: WorkstationClusterSchema,
  response: OperationSchema,
})

export const getV1betaParentWorkstationConfigsHandler = defineHandler({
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
  response: ListWorkstationConfigsResponseSchema,
})

export const postV1betaParentWorkstationConfigsHandler = defineHandler({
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
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      workstationConfigId: v.string(),
    }),
  ),
  json: WorkstationConfigSchema,
  response: OperationSchema,
})

export const getV1betaParentWorkstationConfigsListUsableHandler = defineHandler({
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
  response: ListUsableWorkstationConfigsResponseSchema,
})

export const getV1betaParentWorkstationsHandler = defineHandler({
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
  response: ListWorkstationsResponseSchema,
})

export const postV1betaParentWorkstationsHandler = defineHandler({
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
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      workstationId: v.string(),
    }),
  ),
  json: WorkstationSchema,
  response: OperationSchema,
})

export const getV1betaParentWorkstationsListUsableHandler = defineHandler({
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
  response: ListUsableWorkstationsResponseSchema,
})

export const getV1betaResourceGetIamPolicyHandler = defineHandler({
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
      'options.requestedPolicyVersion': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PolicySchema,
})

export const postV1betaResourceSetIamPolicyHandler = defineHandler({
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

export const postV1betaResourceTestIamPermissionsHandler = defineHandler({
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

export const postV1betaWorkstationGenerateAccessTokenHandler = defineHandler({
  param: v.object({ workstation: v.string() }),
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
  json: GenerateAccessTokenRequestSchema,
  response: GenerateAccessTokenResponseSchema,
})
