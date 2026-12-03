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

export const SqlAclEntrySchema = v.pipe(
  v.partial(
    v.object({
      expireTime: v.pipe(
        v.string(),
        v.description(
          'The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example: `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      label: v.pipe(v.string(), v.description('A label to identify this entry.')),
      ttl: v.pipe(
        v.string(),
        v.description('Input only. The time-to-leave of this access control entry.'),
      ),
      value: v.pipe(
        v.string(),
        v.description('The allowlisted value for the access control list.'),
      ),
    }),
  ),
  v.description('An entry for an Access Control list.'),
)

export type SqlAclEntry = v.InferOutput<typeof SqlAclEntrySchema>

export const SqlIpConfigSchema = v.pipe(
  v.partial(
    v.object({
      authorizedNetworks: v.pipe(
        v.array(SqlAclEntrySchema),
        v.description(
          "The list of external networks that are allowed to connect to the instance using the IP. See https://en.wikipedia.org/wiki/CIDR_notation#CIDR_notation, also known as 'slash' notation (e.g. `192.168.100.0/24`).",
        ),
      ),
      enableIpv4: v.pipe(
        v.boolean(),
        v.description('Whether the instance is assigned a public IP address or not.'),
      ),
      privateNetwork: v.pipe(
        v.string(),
        v.description(
          'The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP. For example, `/projects/myProject/global/networks/default`. This setting can be updated, but it cannot be removed after it is set.',
        ),
      ),
      requireSsl: v.pipe(
        v.boolean(),
        v.description('Whether SSL connections over IP should be enforced or not.'),
      ),
    }),
  ),
  v.description('IP Management configuration.'),
)

export type SqlIpConfig = v.InferOutput<typeof SqlIpConfigSchema>

export const CloudSqlSettingsSchema = v.pipe(
  v.partial(
    v.object({
      activationPolicy: v.pipe(
        v.picklist(['SQL_ACTIVATION_POLICY_UNSPECIFIED', 'ALWAYS', 'NEVER']),
        v.description(
          "The activation policy specifies when the instance is activated; it is applicable only when the instance state is 'RUNNABLE'. Valid values: 'ALWAYS': The instance is on, and remains so even in the absence of connection requests. `NEVER`: The instance is off; it is not activated, even if a connection request arrives.",
        ),
      ),
      autoStorageIncrease: v.pipe(
        v.boolean(),
        v.description(
          '[default: ON] If you enable this setting, Cloud SQL checks your available storage every 30 seconds. If the available storage falls below a threshold size, Cloud SQL automatically adds additional storage capacity. If the available storage repeatedly falls below the threshold size, Cloud SQL continues to add storage until it reaches the maximum of 30 TB.',
        ),
      ),
      dataDiskSizeGb: v.pipe(
        v.string(),
        v.description(
          'The storage capacity available to the database, in GB. The minimum (and default) size is 10GB.',
        ),
      ),
      dataDiskType: v.pipe(
        v.picklist(['SQL_DATA_DISK_TYPE_UNSPECIFIED', 'PD_SSD', 'PD_HDD']),
        v.description('The type of storage: `PD_SSD` (default) or `PD_HDD`.'),
      ),
      databaseFlags: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The database flags passed to the Cloud SQL instance at startup. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1.3kg", "count": "3" }.',
        ),
      ),
      databaseVersion: v.pipe(
        v.picklist(['SQL_DATABASE_VERSION_UNSPECIFIED', 'MYSQL_5_6', 'MYSQL_5_7', 'MYSQL_8_0']),
        v.description('The database engine type and version.'),
      ),
      ipConfig: v.pipe(
        SqlIpConfigSchema,
        v.description(
          'The settings for IP Management. This allows to enable or disable the instance IP and manage which external networks can connect to the instance. The IPv4 address cannot be disabled.',
        ),
      ),
      rootPassword: v.pipe(v.string(), v.description('Input only. Initial root password.')),
      rootPasswordSet: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates If this connection profile root password is stored.'),
        v.metadata({ readOnly: true }),
      ),
      sourceId: v.pipe(
        v.string(),
        v.description(
          'The Database Migration Service source connection profile ID, in the format: `projects/my_project_name/locations/us-central1/connectionProfiles/connection_profile_ID`',
        ),
      ),
      storageAutoResizeLimit: v.pipe(
        v.string(),
        v.description(
          'The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.',
        ),
      ),
      tier: v.pipe(
        v.string(),
        v.description(
          'The tier (or machine type) for this instance, for example: `db-n1-standard-1` (MySQL instances). For more information, see [Cloud SQL Instance Settings](https://cloud.google.com/sql/docs/mysql/instance-settings).',
        ),
      ),
      userLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The resource labels for a Cloud SQL instance to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "18kg", "count": "3" }`.',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'The Google Cloud Platform zone where your Cloud SQL database instance is located.',
        ),
      ),
    }),
  ),
  v.description('Settings for creating a Cloud SQL database instance.'),
)

export type CloudSqlSettings = v.InferOutput<typeof CloudSqlSettingsSchema>

export const CloudSqlConnectionProfileSchema = v.pipe(
  v.partial(
    v.object({
      cloudSqlId: v.pipe(
        v.string(),
        v.description(
          'Output only. The Cloud SQL instance ID that this connection profile is associated with.',
        ),
        v.metadata({ readOnly: true }),
      ),
      privateIp: v.pipe(
        v.string(),
        v.description("Output only. The Cloud SQL database instance's private IP."),
        v.metadata({ readOnly: true }),
      ),
      publicIp: v.pipe(
        v.string(),
        v.description("Output only. The Cloud SQL database instance's public IP."),
        v.metadata({ readOnly: true }),
      ),
      settings: v.pipe(
        CloudSqlSettingsSchema,
        v.description('Immutable. Metadata used to create the destination Cloud SQL database.'),
      ),
    }),
  ),
  v.description(
    'Specifies required connection parameters, and, optionally, the parameters required to create a Cloud SQL destination database instance.',
  ),
)

export type CloudSqlConnectionProfile = v.InferOutput<typeof CloudSqlConnectionProfileSchema>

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

export const SslConfigSchema = v.pipe(
  v.partial(
    v.object({
      caCertificate: v.pipe(
        v.string(),
        v.description(
          "Required. Input only. The x509 PEM-encoded certificate of the CA that signed the source database server's certificate. The replica will use this certificate to verify it's connecting to the right host.",
        ),
      ),
      clientCertificate: v.pipe(
        v.string(),
        v.description(
          "Input only. The x509 PEM-encoded certificate that will be used by the replica to authenticate against the source database server.If this field is used then the 'client_key' field is mandatory.",
        ),
      ),
      clientKey: v.pipe(
        v.string(),
        v.description(
          "Input only. The unencrypted PKCS#1 or PKCS#8 PEM-encoded private key associated with the Client Certificate. If this field is used then the 'client_certificate' field is mandatory.",
        ),
      ),
      type: v.pipe(
        v.picklist(['SSL_TYPE_UNSPECIFIED', 'SERVER_ONLY', 'SERVER_CLIENT']),
        v.description(
          "Output only. The ssl config type according to 'client_key', 'client_certificate' and 'ca_certificate'.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('SSL configuration information.'),
)

export type SslConfig = v.InferOutput<typeof SslConfigSchema>

export const MySqlConnectionProfileSchema = v.pipe(
  v.partial(
    v.object({
      cloudSqlId: v.pipe(
        v.string(),
        v.description(
          'If the source is a Cloud SQL database, use this field to provide the Cloud SQL instance ID of the source.',
        ),
      ),
      host: v.pipe(
        v.string(),
        v.description('Required. The IP or hostname of the source MySQL database.'),
      ),
      password: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. The password for the user that Database Migration Service will be using to connect to the database. This field is not returned on request, and the value is encrypted when stored in Database Migration Service.',
        ),
      ),
      passwordSet: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates If this connection profile password is stored.'),
        v.metadata({ readOnly: true }),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The network port of the source MySQL database.'),
      ),
      ssl: v.pipe(
        SslConfigSchema,
        v.description('SSL configuration for the destination to connect to the source database.'),
      ),
      username: v.pipe(
        v.string(),
        v.description(
          'Required. The username that Database Migration Service will use to connect to the database. The value is encrypted when stored in Database Migration Service.',
        ),
      ),
    }),
  ),
  v.description('Specifies connection parameters required specifically for MySQL databases.'),
)

export type MySqlConnectionProfile = v.InferOutput<typeof MySqlConnectionProfileSchema>

export const ConnectionProfileSchema = v.pipe(
  v.partial(
    v.object({
      cloudsql: v.pipe(
        CloudSqlConnectionProfileSchema,
        v.description('A CloudSQL database connection profile.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the resource was created. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('The connection profile display name.')),
      error: v.pipe(
        StatusSchema,
        v.description('Output only. The error details in case of state FAILED.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The resource labels for connection profile to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "1.3kg", "count": "3" }`.',
        ),
      ),
      mysql: v.pipe(
        MySqlConnectionProfileSchema,
        v.description('A MySQL database connection profile.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of this connection profile resource in the form of projects/{project}/locations/{location}/connectionProfiles/{connectionProfile}.',
        ),
      ),
      provider: v.pipe(
        v.picklist(['DATABASE_PROVIDER_UNSPECIFIED', 'CLOUDSQL', 'RDS']),
        v.description('The database provider.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'DRAFT',
          'CREATING',
          'READY',
          'UPDATING',
          'DELETING',
          'DELETED',
          'FAILED',
        ]),
        v.description('The current connection profile state (e.g. DRAFT, READY, or FAILED).'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the resource was last updated. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A connection profile definition.'),
)

export type ConnectionProfile = v.InferOutput<typeof ConnectionProfileSchema>

export const DatabaseTypeSchema = v.pipe(
  v.partial(
    v.object({
      engine: v.pipe(
        v.picklist(['DATABASE_ENGINE_UNSPECIFIED', 'MYSQL']),
        v.description('The database engine.'),
      ),
      provider: v.pipe(
        v.picklist(['DATABASE_PROVIDER_UNSPECIFIED', 'CLOUDSQL', 'RDS']),
        v.description('The database provider.'),
      ),
    }),
  ),
  v.description('A message defining the database engine and provider.'),
)

export type DatabaseType = v.InferOutput<typeof DatabaseTypeSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const VmCreationConfigSchema = v.pipe(
  v.partial(
    v.object({
      subnet: v.pipe(v.string(), v.description('The subnet name the vm needs to be created in.')),
      vmMachineType: v.pipe(
        v.string(),
        v.description('Required. VM instance machine type to create.'),
      ),
      vmZone: v.pipe(
        v.string(),
        v.description('The Google Cloud Platform zone to create the VM in.'),
      ),
    }),
  ),
  v.description('VM creation configuration message'),
)

export type VmCreationConfig = v.InferOutput<typeof VmCreationConfigSchema>

export const VmSelectionConfigSchema = v.pipe(
  v.partial(
    v.object({
      vmZone: v.pipe(
        v.string(),
        v.description('Required. The Google Cloud Platform zone the VM is located.'),
      ),
    }),
  ),
  v.description('VM selection configuration message'),
)

export type VmSelectionConfig = v.InferOutput<typeof VmSelectionConfigSchema>

export const GenerateSshScriptRequestSchema = v.pipe(
  v.partial(
    v.object({
      vm: v.pipe(
        v.string(),
        v.description('Required. Bastion VM Instance name to use or to create.'),
      ),
      vmCreationConfig: v.pipe(
        VmCreationConfigSchema,
        v.description('The VM creation configuration'),
      ),
      vmPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The port that will be open on the bastion host'),
      ),
      vmSelectionConfig: v.pipe(
        VmSelectionConfigSchema,
        v.description('The VM selection configuration'),
      ),
    }),
  ),
  v.description("Request message for 'GenerateSshScript' request."),
)

export type GenerateSshScriptRequest = v.InferOutput<typeof GenerateSshScriptRequestSchema>

export const GoogleCloudClouddmsV1beta1OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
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
  v.description('Represents the metadata of the long-running operation.'),
)

export type GoogleCloudClouddmsV1beta1OperationMetadata = v.InferOutput<
  typeof GoogleCloudClouddmsV1beta1OperationMetadataSchema
>

export const ListConnectionProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      connectionProfiles: v.pipe(
        v.array(ConnectionProfileSchema),
        v.description('The response list of connection profiles.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description("Response message for 'ListConnectionProfiles' request."),
)

export type ListConnectionProfilesResponse = v.InferOutput<
  typeof ListConnectionProfilesResponseSchema
>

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

export const ReverseSshConnectivitySchema = v.pipe(
  v.partial(
    v.object({
      vm: v.pipe(
        v.string(),
        v.description(
          'The name of the virtual machine (Compute Engine) used as the bastion server for the SSH tunnel.',
        ),
      ),
      vmIp: v.pipe(
        v.string(),
        v.description(
          'Required. The IP of the virtual machine (Compute Engine) used as the bastion server for the SSH tunnel.',
        ),
      ),
      vmPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The forwarding port of the virtual machine (Compute Engine) used as the bastion server for the SSH tunnel.',
        ),
      ),
      vpc: v.pipe(
        v.string(),
        v.description('The name of the VPC to peer with the Cloud SQL private network.'),
      ),
    }),
  ),
  v.description(
    'The details needed to configure a reverse SSH tunnel between the source and destination databases. These details will be used when calling the generateSshScript method (see https://cloud.google.com/database-migration/docs/reference/rest/v1beta1/projects.locations.migrationJobs/generateSshScript) to produce the script that will help set up the reverse SSH tunnel, and to set up the VPC peering between the Cloud SQL private network and the VPC.',
  ),
)

export type ReverseSshConnectivity = v.InferOutput<typeof ReverseSshConnectivitySchema>

export const StaticIpConnectivitySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "The source database will allow incoming connections from the destination database's public IP. You can retrieve the Cloud SQL instance's public IP from the Cloud SQL console or using Cloud SQL APIs. No additional configuration is required.",
  ),
)

export type StaticIpConnectivity = v.InferOutput<typeof StaticIpConnectivitySchema>

export const VpcPeeringConnectivitySchema = v.pipe(
  v.partial(
    v.object({
      vpc: v.pipe(
        v.string(),
        v.description('The name of the VPC network to peer with the Cloud SQL private network.'),
      ),
    }),
  ),
  v.description(
    'The details of the VPC where the source database is located in Google Cloud. We will use this information to set up the VPC peering connection between Cloud SQL and this VPC.',
  ),
)

export type VpcPeeringConnectivity = v.InferOutput<typeof VpcPeeringConnectivitySchema>

export const MigrationJobSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the migration job resource was created. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
        ),
        v.metadata({ readOnly: true }),
      ),
      destination: v.pipe(
        v.string(),
        v.description('Required. The resource name (URI) of the destination connection profile.'),
      ),
      destinationDatabase: v.pipe(
        DatabaseTypeSchema,
        v.description('The database engine type and provider of the destination.'),
      ),
      displayName: v.pipe(v.string(), v.description('The migration job display name.')),
      dumpPath: v.pipe(
        v.string(),
        v.description(
          'The path to the dump file in Google Cloud Storage, in the format: (gs://[BUCKET_NAME]/[OBJECT_NAME]).',
        ),
      ),
      duration: v.pipe(
        v.string(),
        v.description(
          'Output only. The duration of the migration job (in seconds). A duration in seconds with up to nine fractional digits, terminated by \'s\'. Example: "3.5s".',
        ),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. If the migration job is completed, the time when it was completed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('Output only. The error details in case of state FAILED.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The resource labels for migration job to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "1.3kg", "count": "3" }`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name (URI) of this migration job resource, in the form of: projects/{project}/locations/{location}/migrationJobs/{migrationJob}.',
        ),
      ),
      phase: v.pipe(
        v.picklist([
          'PHASE_UNSPECIFIED',
          'FULL_DUMP',
          'CDC',
          'PROMOTE_IN_PROGRESS',
          'WAITING_FOR_SOURCE_WRITES_TO_STOP',
          'PREPARING_THE_DUMP',
        ]),
        v.description('Output only. The current migration job phase.'),
        v.metadata({ readOnly: true }),
      ),
      reverseSshConnectivity: v.pipe(
        ReverseSshConnectivitySchema,
        v.description(
          'The details needed to communicate to the source over Reverse SSH tunnel connectivity.',
        ),
      ),
      source: v.pipe(
        v.string(),
        v.description('Required. The resource name (URI) of the source connection profile.'),
      ),
      sourceDatabase: v.pipe(
        DatabaseTypeSchema,
        v.description('The database engine type and provider of the source.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'MAINTENANCE',
          'DRAFT',
          'CREATING',
          'NOT_STARTED',
          'RUNNING',
          'FAILED',
          'COMPLETED',
          'DELETING',
          'STOPPING',
          'STOPPED',
          'DELETED',
          'UPDATING',
          'STARTING',
          'RESTARTING',
          'RESUMING',
        ]),
        v.description('The current migration job state.'),
      ),
      staticIpConnectivity: v.pipe(
        StaticIpConnectivitySchema,
        v.description('static ip connectivity data (default, no additional details needed).'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'ONE_TIME', 'CONTINUOUS']),
        v.description('Required. The migration job type.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the migration job resource was last updated. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
        ),
        v.metadata({ readOnly: true }),
      ),
      vpcPeeringConnectivity: v.pipe(
        VpcPeeringConnectivitySchema,
        v.description('The details of the VPC network that the source database is located in.'),
      ),
    }),
  ),
  v.description('Represents a Database Migration Service migration job object.'),
)

export type MigrationJob = v.InferOutput<typeof MigrationJobSchema>

export const ListMigrationJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      migrationJobs: v.pipe(
        v.array(MigrationJobSchema),
        v.description('The list of migration jobs objects.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description("Response message for 'ListMigrationJobs' request."),
)

export type ListMigrationJobsResponse = v.InferOutput<typeof ListMigrationJobsResponseSchema>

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

export const MigrationJobVerificationErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.pipe(
        v.picklist([
          'ERROR_CODE_UNSPECIFIED',
          'CONNECTION_FAILURE',
          'AUTHENTICATION_FAILURE',
          'INVALID_CONNECTION_PROFILE_CONFIG',
          'VERSION_INCOMPATIBILITY',
          'CONNECTION_PROFILE_TYPES_INCOMPATIBILITY',
          'UNSUPPORTED_GTID_MODE',
          'UNSUPPORTED_DEFINER',
          'CANT_RESTART_RUNNING_MIGRATION',
          'TABLES_WITH_LIMITED_SUPPORT',
          'UNSUPPORTED_DATABASE_LOCALE',
          'UNSUPPORTED_DATABASE_FDW_CONFIG',
          'ERROR_RDBMS',
        ]),
        v.description('Output only. An instance of ErrorCode specifying the error that occurred.'),
        v.metadata({ readOnly: true }),
      ),
      errorDetailMessage: v.pipe(
        v.string(),
        v.description('Output only. A specific detailed error message, if supplied by the engine.'),
        v.metadata({ readOnly: true }),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. A formatted message with further details about the error and a CTA.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Error message of a verification Migration job.'),
)

export type MigrationJobVerificationError = v.InferOutput<
  typeof MigrationJobVerificationErrorSchema
>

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

export const PromoteMigrationJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'PromoteMigrationJob' request."),
)

export type PromoteMigrationJobRequest = v.InferOutput<typeof PromoteMigrationJobRequestSchema>

export const RestartMigrationJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'RestartMigrationJob' request."),
)

export type RestartMigrationJobRequest = v.InferOutput<typeof RestartMigrationJobRequestSchema>

export const ResumeMigrationJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'ResumeMigrationJob' request."),
)

export type ResumeMigrationJobRequest = v.InferOutput<typeof ResumeMigrationJobRequestSchema>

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

export const SshScriptSchema = v.pipe(
  v.partial(
    v.object({ script: v.pipe(v.string(), v.description('The ssh configuration script.')) }),
  ),
  v.description("Response message for 'GenerateSshScript' request."),
)

export type SshScript = v.InferOutput<typeof SshScriptSchema>

export const StartMigrationJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'StartMigrationJob' request."),
)

export type StartMigrationJobRequest = v.InferOutput<typeof StartMigrationJobRequestSchema>

export const StopMigrationJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'StopMigrationJob' request."),
)

export type StopMigrationJobRequest = v.InferOutput<typeof StopMigrationJobRequestSchema>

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

export const VerifyMigrationJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'VerifyMigrationJob' request."),
)

export type VerifyMigrationJobRequest = v.InferOutput<typeof VerifyMigrationJobRequestSchema>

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

export const postV1beta1MigrationJobGenerateSshScriptHandler = defineHandler({
  param: v.object({ migrationJob: v.string() }),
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
  json: GenerateSshScriptRequestSchema,
  response: SshScriptSchema,
})

export const getV1beta1NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestId: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
      requestId: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: MigrationJobSchema,
  response: OperationSchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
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

export const getV1beta1NameOperationsHandler = defineHandler({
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

export const postV1beta1NameCancelHandler = defineHandler({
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
  response: EmptySchema,
})

export const postV1beta1NamePromoteHandler = defineHandler({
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
  json: PromoteMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameRestartHandler = defineHandler({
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
  json: RestartMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameResumeHandler = defineHandler({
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
  json: ResumeMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameStartHandler = defineHandler({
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
  json: StartMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameStopHandler = defineHandler({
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
  json: StopMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameVerifyHandler = defineHandler({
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
  json: VerifyMigrationJobRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentConnectionProfilesHandler = defineHandler({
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
  response: ListConnectionProfilesResponseSchema,
})

export const postV1beta1ParentConnectionProfilesHandler = defineHandler({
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
      connectionProfileId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: ConnectionProfileSchema,
  response: OperationSchema,
})

export const getV1beta1ParentMigrationJobsHandler = defineHandler({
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
  response: ListMigrationJobsResponseSchema,
})

export const postV1beta1ParentMigrationJobsHandler = defineHandler({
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
      migrationJobId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: MigrationJobSchema,
  response: OperationSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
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

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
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

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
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
