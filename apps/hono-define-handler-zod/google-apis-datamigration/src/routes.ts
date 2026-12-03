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

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const SqlAclEntrySchema = z
  .object({
    expireTime: z
      .string()
      .meta({
        description:
          'The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example: `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    label: z.string().meta({ description: 'A label to identify this entry.' }).exactOptional(),
    ttl: z
      .string()
      .meta({ description: 'Input only. The time-to-leave of this access control entry.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The allowlisted value for the access control list.' })
      .exactOptional(),
  })
  .meta({ description: 'An entry for an Access Control list.' })

export type SqlAclEntry = z.infer<typeof SqlAclEntrySchema>

export const SqlIpConfigSchema = z
  .object({
    authorizedNetworks: z
      .array(SqlAclEntrySchema)
      .meta({
        description:
          "The list of external networks that are allowed to connect to the instance using the IP. See https://en.wikipedia.org/wiki/CIDR_notation#CIDR_notation, also known as 'slash' notation (e.g. `192.168.100.0/24`).",
      })
      .exactOptional(),
    enableIpv4: z
      .boolean()
      .meta({ description: 'Whether the instance is assigned a public IP address or not.' })
      .exactOptional(),
    privateNetwork: z
      .string()
      .meta({
        description:
          'The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP. For example, `/projects/myProject/global/networks/default`. This setting can be updated, but it cannot be removed after it is set.',
      })
      .exactOptional(),
    requireSsl: z
      .boolean()
      .meta({ description: 'Whether SSL connections over IP should be enforced or not.' })
      .exactOptional(),
  })
  .meta({ description: 'IP Management configuration.' })

export type SqlIpConfig = z.infer<typeof SqlIpConfigSchema>

export const CloudSqlSettingsSchema = z
  .object({
    activationPolicy: z
      .enum(['SQL_ACTIVATION_POLICY_UNSPECIFIED', 'ALWAYS', 'NEVER'])
      .meta({
        description:
          "The activation policy specifies when the instance is activated; it is applicable only when the instance state is 'RUNNABLE'. Valid values: 'ALWAYS': The instance is on, and remains so even in the absence of connection requests. `NEVER`: The instance is off; it is not activated, even if a connection request arrives.",
      })
      .exactOptional(),
    autoStorageIncrease: z
      .boolean()
      .meta({
        description:
          '[default: ON] If you enable this setting, Cloud SQL checks your available storage every 30 seconds. If the available storage falls below a threshold size, Cloud SQL automatically adds additional storage capacity. If the available storage repeatedly falls below the threshold size, Cloud SQL continues to add storage until it reaches the maximum of 30 TB.',
      })
      .exactOptional(),
    dataDiskSizeGb: z
      .string()
      .meta({
        description:
          'The storage capacity available to the database, in GB. The minimum (and default) size is 10GB.',
      })
      .exactOptional(),
    dataDiskType: z
      .enum(['SQL_DATA_DISK_TYPE_UNSPECIFIED', 'PD_SSD', 'PD_HDD'])
      .meta({ description: 'The type of storage: `PD_SSD` (default) or `PD_HDD`.' })
      .exactOptional(),
    databaseFlags: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The database flags passed to the Cloud SQL instance at startup. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1.3kg", "count": "3" }.',
      })
      .exactOptional(),
    databaseVersion: z
      .enum(['SQL_DATABASE_VERSION_UNSPECIFIED', 'MYSQL_5_6', 'MYSQL_5_7', 'MYSQL_8_0'])
      .meta({ description: 'The database engine type and version.' })
      .exactOptional(),
    ipConfig: SqlIpConfigSchema.meta({
      description:
        'The settings for IP Management. This allows to enable or disable the instance IP and manage which external networks can connect to the instance. The IPv4 address cannot be disabled.',
    }).exactOptional(),
    rootPassword: z
      .string()
      .meta({ description: 'Input only. Initial root password.' })
      .exactOptional(),
    rootPasswordSet: z
      .boolean()
      .meta({
        description: 'Output only. Indicates If this connection profile root password is stored.',
        readOnly: true,
      })
      .exactOptional(),
    sourceId: z
      .string()
      .meta({
        description:
          'The Database Migration Service source connection profile ID, in the format: `projects/my_project_name/locations/us-central1/connectionProfiles/connection_profile_ID`',
      })
      .exactOptional(),
    storageAutoResizeLimit: z
      .string()
      .meta({
        description:
          'The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.',
      })
      .exactOptional(),
    tier: z
      .string()
      .meta({
        description:
          'The tier (or machine type) for this instance, for example: `db-n1-standard-1` (MySQL instances). For more information, see [Cloud SQL Instance Settings](https://cloud.google.com/sql/docs/mysql/instance-settings).',
      })
      .exactOptional(),
    userLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The resource labels for a Cloud SQL instance to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "18kg", "count": "3" }`.',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'The Google Cloud Platform zone where your Cloud SQL database instance is located.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for creating a Cloud SQL database instance.' })

export type CloudSqlSettings = z.infer<typeof CloudSqlSettingsSchema>

export const CloudSqlConnectionProfileSchema = z
  .object({
    cloudSqlId: z
      .string()
      .meta({
        description:
          'Output only. The Cloud SQL instance ID that this connection profile is associated with.',
        readOnly: true,
      })
      .exactOptional(),
    privateIp: z
      .string()
      .meta({
        description: "Output only. The Cloud SQL database instance's private IP.",
        readOnly: true,
      })
      .exactOptional(),
    publicIp: z
      .string()
      .meta({
        description: "Output only. The Cloud SQL database instance's public IP.",
        readOnly: true,
      })
      .exactOptional(),
    settings: CloudSqlSettingsSchema.meta({
      description: 'Immutable. Metadata used to create the destination Cloud SQL database.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Specifies required connection parameters, and, optionally, the parameters required to create a Cloud SQL destination database instance.',
  })

export type CloudSqlConnectionProfile = z.infer<typeof CloudSqlConnectionProfileSchema>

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

export const SslConfigSchema = z
  .object({
    caCertificate: z
      .string()
      .meta({
        description:
          "Required. Input only. The x509 PEM-encoded certificate of the CA that signed the source database server's certificate. The replica will use this certificate to verify it's connecting to the right host.",
      })
      .exactOptional(),
    clientCertificate: z
      .string()
      .meta({
        description:
          "Input only. The x509 PEM-encoded certificate that will be used by the replica to authenticate against the source database server.If this field is used then the 'client_key' field is mandatory.",
      })
      .exactOptional(),
    clientKey: z
      .string()
      .meta({
        description:
          "Input only. The unencrypted PKCS#1 or PKCS#8 PEM-encoded private key associated with the Client Certificate. If this field is used then the 'client_certificate' field is mandatory.",
      })
      .exactOptional(),
    type: z
      .enum(['SSL_TYPE_UNSPECIFIED', 'SERVER_ONLY', 'SERVER_CLIENT'])
      .meta({
        description:
          "Output only. The ssl config type according to 'client_key', 'client_certificate' and 'ca_certificate'.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'SSL configuration information.' })

export type SslConfig = z.infer<typeof SslConfigSchema>

export const MySqlConnectionProfileSchema = z
  .object({
    cloudSqlId: z
      .string()
      .meta({
        description:
          'If the source is a Cloud SQL database, use this field to provide the Cloud SQL instance ID of the source.',
      })
      .exactOptional(),
    host: z
      .string()
      .meta({ description: 'Required. The IP or hostname of the source MySQL database.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Required. Input only. The password for the user that Database Migration Service will be using to connect to the database. This field is not returned on request, and the value is encrypted when stored in Database Migration Service.',
      })
      .exactOptional(),
    passwordSet: z
      .boolean()
      .meta({
        description: 'Output only. Indicates If this connection profile password is stored.',
        readOnly: true,
      })
      .exactOptional(),
    port: z
      .int32()
      .meta({ description: 'Required. The network port of the source MySQL database.' })
      .exactOptional(),
    ssl: SslConfigSchema.meta({
      description: 'SSL configuration for the destination to connect to the source database.',
    }).exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'Required. The username that Database Migration Service will use to connect to the database. The value is encrypted when stored in Database Migration Service.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies connection parameters required specifically for MySQL databases.',
  })

export type MySqlConnectionProfile = z.infer<typeof MySqlConnectionProfileSchema>

export const ConnectionProfileSchema = z
  .object({
    cloudsql: CloudSqlConnectionProfileSchema.meta({
      description: 'A CloudSQL database connection profile.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the resource was created. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The connection profile display name.' })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'Output only. The error details in case of state FAILED.',
      readOnly: true,
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The resource labels for connection profile to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "1.3kg", "count": "3" }`.',
      })
      .exactOptional(),
    mysql: MySqlConnectionProfileSchema.meta({
      description: 'A MySQL database connection profile.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of this connection profile resource in the form of projects/{project}/locations/{location}/connectionProfiles/{connectionProfile}.',
      })
      .exactOptional(),
    provider: z
      .enum(['DATABASE_PROVIDER_UNSPECIFIED', 'CLOUDSQL', 'RDS'])
      .meta({ description: 'The database provider.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'DRAFT',
        'CREATING',
        'READY',
        'UPDATING',
        'DELETING',
        'DELETED',
        'FAILED',
      ])
      .meta({ description: 'The current connection profile state (e.g. DRAFT, READY, or FAILED).' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the resource was last updated. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A connection profile definition.' })

export type ConnectionProfile = z.infer<typeof ConnectionProfileSchema>

export const DatabaseTypeSchema = z
  .object({
    engine: z
      .enum(['DATABASE_ENGINE_UNSPECIFIED', 'MYSQL'])
      .meta({ description: 'The database engine.' })
      .exactOptional(),
    provider: z
      .enum(['DATABASE_PROVIDER_UNSPECIFIED', 'CLOUDSQL', 'RDS'])
      .meta({ description: 'The database provider.' })
      .exactOptional(),
  })
  .meta({ description: 'A message defining the database engine and provider.' })

export type DatabaseType = z.infer<typeof DatabaseTypeSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const VmCreationConfigSchema = z
  .object({
    subnet: z
      .string()
      .meta({ description: 'The subnet name the vm needs to be created in.' })
      .exactOptional(),
    vmMachineType: z
      .string()
      .meta({ description: 'Required. VM instance machine type to create.' })
      .exactOptional(),
    vmZone: z
      .string()
      .meta({ description: 'The Google Cloud Platform zone to create the VM in.' })
      .exactOptional(),
  })
  .meta({ description: 'VM creation configuration message' })

export type VmCreationConfig = z.infer<typeof VmCreationConfigSchema>

export const VmSelectionConfigSchema = z
  .object({
    vmZone: z
      .string()
      .meta({ description: 'Required. The Google Cloud Platform zone the VM is located.' })
      .exactOptional(),
  })
  .meta({ description: 'VM selection configuration message' })

export type VmSelectionConfig = z.infer<typeof VmSelectionConfigSchema>

export const GenerateSshScriptRequestSchema = z
  .object({
    vm: z
      .string()
      .meta({ description: 'Required. Bastion VM Instance name to use or to create.' })
      .exactOptional(),
    vmCreationConfig: VmCreationConfigSchema.meta({
      description: 'The VM creation configuration',
    }).exactOptional(),
    vmPort: z
      .int32()
      .meta({ description: 'The port that will be open on the bastion host' })
      .exactOptional(),
    vmSelectionConfig: VmSelectionConfigSchema.meta({
      description: 'The VM selection configuration',
    }).exactOptional(),
  })
  .meta({ description: "Request message for 'GenerateSshScript' request." })

export type GenerateSshScriptRequest = z.infer<typeof GenerateSshScriptRequestSchema>

export const GoogleCloudClouddmsV1beta1OperationMetadataSchema = z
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

export type GoogleCloudClouddmsV1beta1OperationMetadata = z.infer<
  typeof GoogleCloudClouddmsV1beta1OperationMetadataSchema
>

export const ListConnectionProfilesResponseSchema = z
  .object({
    connectionProfiles: z
      .array(ConnectionProfileSchema)
      .meta({ description: 'The response list of connection profiles.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListConnectionProfiles' request." })

export type ListConnectionProfilesResponse = z.infer<typeof ListConnectionProfilesResponseSchema>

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

export const ReverseSshConnectivitySchema = z
  .object({
    vm: z
      .string()
      .meta({
        description:
          'The name of the virtual machine (Compute Engine) used as the bastion server for the SSH tunnel.',
      })
      .exactOptional(),
    vmIp: z
      .string()
      .meta({
        description:
          'Required. The IP of the virtual machine (Compute Engine) used as the bastion server for the SSH tunnel.',
      })
      .exactOptional(),
    vmPort: z
      .int32()
      .meta({
        description:
          'Required. The forwarding port of the virtual machine (Compute Engine) used as the bastion server for the SSH tunnel.',
      })
      .exactOptional(),
    vpc: z
      .string()
      .meta({ description: 'The name of the VPC to peer with the Cloud SQL private network.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The details needed to configure a reverse SSH tunnel between the source and destination databases. These details will be used when calling the generateSshScript method (see https://cloud.google.com/database-migration/docs/reference/rest/v1beta1/projects.locations.migrationJobs/generateSshScript) to produce the script that will help set up the reverse SSH tunnel, and to set up the VPC peering between the Cloud SQL private network and the VPC.',
  })

export type ReverseSshConnectivity = z.infer<typeof ReverseSshConnectivitySchema>

export const StaticIpConnectivitySchema = z
  .object({})
  .meta({
    description:
      "The source database will allow incoming connections from the destination database's public IP. You can retrieve the Cloud SQL instance's public IP from the Cloud SQL console or using Cloud SQL APIs. No additional configuration is required.",
  })

export type StaticIpConnectivity = z.infer<typeof StaticIpConnectivitySchema>

export const VpcPeeringConnectivitySchema = z
  .object({
    vpc: z
      .string()
      .meta({
        description: 'The name of the VPC network to peer with the Cloud SQL private network.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The details of the VPC where the source database is located in Google Cloud. We will use this information to set up the VPC peering connection between Cloud SQL and this VPC.',
  })

export type VpcPeeringConnectivity = z.infer<typeof VpcPeeringConnectivitySchema>

export const MigrationJobSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the migration job resource was created. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
        readOnly: true,
      })
      .exactOptional(),
    destination: z
      .string()
      .meta({
        description: 'Required. The resource name (URI) of the destination connection profile.',
      })
      .exactOptional(),
    destinationDatabase: DatabaseTypeSchema.meta({
      description: 'The database engine type and provider of the destination.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The migration job display name.' })
      .exactOptional(),
    dumpPath: z
      .string()
      .meta({
        description:
          'The path to the dump file in Google Cloud Storage, in the format: (gs://[BUCKET_NAME]/[OBJECT_NAME]).',
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'Output only. The duration of the migration job (in seconds). A duration in seconds with up to nine fractional digits, terminated by \'s\'. Example: "3.5s".',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. If the migration job is completed, the time when it was completed.',
        readOnly: true,
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'Output only. The error details in case of state FAILED.',
      readOnly: true,
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The resource labels for migration job to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "1.3kg", "count": "3" }`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name (URI) of this migration job resource, in the form of: projects/{project}/locations/{location}/migrationJobs/{migrationJob}.',
      })
      .exactOptional(),
    phase: z
      .enum([
        'PHASE_UNSPECIFIED',
        'FULL_DUMP',
        'CDC',
        'PROMOTE_IN_PROGRESS',
        'WAITING_FOR_SOURCE_WRITES_TO_STOP',
        'PREPARING_THE_DUMP',
      ])
      .meta({ description: 'Output only. The current migration job phase.', readOnly: true })
      .exactOptional(),
    reverseSshConnectivity: ReverseSshConnectivitySchema.meta({
      description:
        'The details needed to communicate to the source over Reverse SSH tunnel connectivity.',
    }).exactOptional(),
    source: z
      .string()
      .meta({ description: 'Required. The resource name (URI) of the source connection profile.' })
      .exactOptional(),
    sourceDatabase: DatabaseTypeSchema.meta({
      description: 'The database engine type and provider of the source.',
    }).exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'The current migration job state.' })
      .exactOptional(),
    staticIpConnectivity: StaticIpConnectivitySchema.meta({
      description: 'static ip connectivity data (default, no additional details needed).',
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'ONE_TIME', 'CONTINUOUS'])
      .meta({ description: 'Required. The migration job type.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the migration job resource was last updated. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
        readOnly: true,
      })
      .exactOptional(),
    vpcPeeringConnectivity: VpcPeeringConnectivitySchema.meta({
      description: 'The details of the VPC network that the source database is located in.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a Database Migration Service migration job object.' })

export type MigrationJob = z.infer<typeof MigrationJobSchema>

export const ListMigrationJobsResponseSchema = z
  .object({
    migrationJobs: z
      .array(MigrationJobSchema)
      .meta({ description: 'The list of migration jobs objects.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListMigrationJobs' request." })

export type ListMigrationJobsResponse = z.infer<typeof ListMigrationJobsResponseSchema>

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

export const MigrationJobVerificationErrorSchema = z
  .object({
    errorCode: z
      .enum([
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
      ])
      .meta({
        description: 'Output only. An instance of ErrorCode specifying the error that occurred.',
        readOnly: true,
      })
      .exactOptional(),
    errorDetailMessage: z
      .string()
      .meta({
        description: 'Output only. A specific detailed error message, if supplied by the engine.',
        readOnly: true,
      })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description:
          'Output only. A formatted message with further details about the error and a CTA.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Error message of a verification Migration job.' })

export type MigrationJobVerificationError = z.infer<typeof MigrationJobVerificationErrorSchema>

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

export const PromoteMigrationJobRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'PromoteMigrationJob' request." })

export type PromoteMigrationJobRequest = z.infer<typeof PromoteMigrationJobRequestSchema>

export const RestartMigrationJobRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'RestartMigrationJob' request." })

export type RestartMigrationJobRequest = z.infer<typeof RestartMigrationJobRequestSchema>

export const ResumeMigrationJobRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'ResumeMigrationJob' request." })

export type ResumeMigrationJobRequest = z.infer<typeof ResumeMigrationJobRequestSchema>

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

export const SshScriptSchema = z
  .object({
    script: z.string().meta({ description: 'The ssh configuration script.' }).exactOptional(),
  })
  .meta({ description: "Response message for 'GenerateSshScript' request." })

export type SshScript = z.infer<typeof SshScriptSchema>

export const StartMigrationJobRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'StartMigrationJob' request." })

export type StartMigrationJobRequest = z.infer<typeof StartMigrationJobRequestSchema>

export const StopMigrationJobRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'StopMigrationJob' request." })

export type StopMigrationJobRequest = z.infer<typeof StopMigrationJobRequestSchema>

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

export const VerifyMigrationJobRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'VerifyMigrationJob' request." })

export type VerifyMigrationJobRequest = z.infer<typeof VerifyMigrationJobRequestSchema>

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

export const postV1beta1MigrationJobGenerateSshScriptHandler = defineHandler({
  param: z.object({ migrationJob: z.string() }),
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
  json: GenerateSshScriptRequestSchema,
  response: SshScriptSchema,
})

export const getV1beta1NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
    force: z.stringbool().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
    requestId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: MigrationJobSchema,
  response: OperationSchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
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

export const getV1beta1NameOperationsHandler = defineHandler({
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

export const postV1beta1NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1beta1NamePromoteHandler = defineHandler({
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
  json: PromoteMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameRestartHandler = defineHandler({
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
  json: RestartMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameResumeHandler = defineHandler({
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
  json: ResumeMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameStartHandler = defineHandler({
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
  json: StartMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameStopHandler = defineHandler({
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
  json: StopMigrationJobRequestSchema,
  response: OperationSchema,
})

export const postV1beta1NameVerifyHandler = defineHandler({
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
  json: VerifyMigrationJobRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentConnectionProfilesHandler = defineHandler({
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
  response: ListConnectionProfilesResponseSchema,
})

export const postV1beta1ParentConnectionProfilesHandler = defineHandler({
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
    connectionProfileId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: ConnectionProfileSchema,
  response: OperationSchema,
})

export const getV1beta1ParentMigrationJobsHandler = defineHandler({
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
  response: ListMigrationJobsResponseSchema,
})

export const postV1beta1ParentMigrationJobsHandler = defineHandler({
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
    migrationJobId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: MigrationJobSchema,
  response: OperationSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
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

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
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

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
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
