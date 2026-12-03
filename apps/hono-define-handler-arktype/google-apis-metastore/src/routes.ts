import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AlterMetadataResourceLocationRequestSchema = type({
  'locationUri?': type('string').describe(
    'Required. The new location URI for the metadata resource.',
  ),
  'resourceName?': type('string').describe(
    'Required. The relative metadata resource name in the following format.databases/{database_id} or databases/{database_id}/tables/{table_id} or databases/{database_id}/tables/{table_id}/partitions/{partition_id}',
  ),
}).describe('Request message for DataprocMetastore.AlterMetadataResourceLocation.')

export type AlterMetadataResourceLocationRequest =
  typeof AlterMetadataResourceLocationRequestSchema.infer

export const AlterMetadataResourceLocationResponseSchema = type({}).describe(
  'Response message for DataprocMetastore.AlterMetadataResourceLocation.',
)

export type AlterMetadataResourceLocationResponse =
  typeof AlterMetadataResourceLocationResponseSchema.infer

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
    'Specifies a service that will be enabled for audit logging. For example, storage.googleapis.com, cloudsql.googleapis.com. allServices is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs.If there are AuditConfigs for both allServices and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted.Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts jose@example.com from DATA_READ logging, and aliya@example.com from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

export const ConsumerSchema = type({
  'endpointUri?': type('string').describe(
    'Output only. The URI of the endpoint used to access the metastore service.',
  ),
  'subnetwork?': type('string').describe(
    "Immutable. The subnetwork of the customer project from which an IP address is reserved and used as the Dataproc Metastore service's endpoint. It is accessible to hosts in the subnet and to all hosts in a subnet in the same region and same network. There must be at least one IP address available in the subnet's primary range. The subnet is specified in the following form:projects/{project_number}/regions/{region_id}/subnetworks/{subnetwork_id}",
  ),
}).describe("Contains information of the customer's network configurations.")

export type Consumer = typeof ConsumerSchema.infer

export const NetworkConfigSchema = type({
  'consumers?': type(ConsumerSchema)
    .array()
    .describe(
      'Immutable. The consumer-side network configuration for the Dataproc Metastore instance.',
    ),
  'customRoutesEnabled?': type('boolean').describe(
    "Enables custom routes to be imported and exported for the Dataproc Metastore service's peered VPC network.",
  ),
}).describe('Network configuration for the Dataproc Metastore service.')

export type NetworkConfig = typeof NetworkConfigSchema.infer

export const AuxiliaryVersionConfigSchema = type({
  'configOverrides?': type({ '[string]': 'string' }).describe(
    "A mapping of Hive metastore configuration key-value pairs to apply to the auxiliary Hive metastore (configured in hive-site.xml) in addition to the primary version's overrides. If keys are present in both the auxiliary version's overrides and the primary version's overrides, the value from the auxiliary version's overrides takes precedence.",
  ),
  'networkConfig?': NetworkConfigSchema.describe(
    'Output only. The network configuration contains the endpoint URI(s) of the auxiliary Hive metastore service.',
  ),
  'version?': type('string').describe(
    "The Hive metastore version of the auxiliary service. It must be less than the primary Hive metastore service's version.",
  ),
}).describe('Configuration information for the auxiliary service versions.')

export type AuxiliaryVersionConfig = typeof AuxiliaryVersionConfigSchema.infer

export const BackendMetastoreSchema = type({
  'metastoreType?': type(
    "'METASTORE_TYPE_UNSPECIFIED' | 'DATAPLEX' | 'BIGQUERY' | 'DATAPROC_METASTORE'",
  ).describe('The type of the backend metastore.'),
  'name?': type('string').describe(
    'The relative resource name of the metastore that is being federated. The formats of the relative resource names for the currently supported metastores are listed below: BigQuery projects/{project_id} Dataproc Metastore projects/{project_id}/locations/{location}/services/{service_id}',
  ),
}).describe('Represents a backend metastore for the federation.')

export type BackendMetastore = typeof BackendMetastoreSchema.infer

export const EncryptionConfigSchema = type({
  'kmsKey?': type('string').describe(
    'The fully qualified customer provided Cloud KMS key name to use for customer data encryption, in the following form:projects/{project_number}/locations/{location_id}/keyRings/{key_ring_id}/cryptoKeys/{crypto_key_id}.',
  ),
}).describe('Encryption settings for the service.')

export type EncryptionConfig = typeof EncryptionConfigSchema.infer

export const SecretSchema = type({
  'cloudSecret?': type('string').describe(
    'The relative resource name of a Secret Manager secret version, in the following form:projects/{project_number}/secrets/{secret_id}/versions/{version_id}.',
  ),
}).describe('A securely stored value.')

export type Secret = typeof SecretSchema.infer

export const KerberosConfigSchema = type({
  'keytab?': SecretSchema.describe(
    'A Kerberos keytab file that can be used to authenticate a service principal with a Kerberos Key Distribution Center (KDC).',
  ),
  'krb5ConfigGcsUri?': type('string').describe(
    'A Cloud Storage URI that specifies the path to a krb5.conf file. It is of the form gs://{bucket_name}/path/to/krb5.conf, although the file does not need to be named krb5.conf explicitly.',
  ),
  'principal?': type('string').describe(
    'A Kerberos principal that exists in the both the keytab the KDC to authenticate as. A typical principal is of the form primary/instance@REALM, but there is no exact format.',
  ),
}).describe('Configuration information for a Kerberos principal.')

export type KerberosConfig = typeof KerberosConfigSchema.infer

export const HiveMetastoreConfigSchema = type({
  'auxiliaryVersions?': type({ '[string]': AuxiliaryVersionConfigSchema }).describe(
    "A mapping of Hive metastore version to the auxiliary version configuration. When specified, a secondary Hive metastore service is created along with the primary service. All auxiliary versions must be less than the service's primary version. The key is the auxiliary service name and it must match the regular expression a-z?. This means that the first character must be a lowercase letter, and all the following characters must be hyphens, lowercase letters, or digits, except the last character, which cannot be a hyphen.",
  ),
  'configOverrides?': type({ '[string]': 'string' }).describe(
    "A mapping of Hive metastore configuration key-value pairs to apply to the Hive metastore (configured in hive-site.xml). The mappings override system defaults (some keys cannot be overridden). These overrides are also applied to auxiliary versions and can be further customized in the auxiliary version's AuxiliaryVersionConfig.",
  ),
  'endpointProtocol?': type("'ENDPOINT_PROTOCOL_UNSPECIFIED' | 'THRIFT' | 'GRPC'").describe(
    'The protocol to use for the metastore service endpoint. If unspecified, defaults to THRIFT.',
  ),
  'kerberosConfig?': KerberosConfigSchema.describe(
    "Information used to configure the Hive metastore service as a service principal in a Kerberos realm. To disable Kerberos, use the UpdateService method and specify this field's path (hive_metastore_config.kerberos_config) in the request's update_mask while omitting this field from the request's service.",
  ),
  'version?': type('string').describe('Immutable. The Hive metastore schema version.'),
}).describe(
  'Specifies configuration information specific to running Hive metastore software as the metastore service.',
)

export type HiveMetastoreConfig = typeof HiveMetastoreConfigSchema.infer

export const MaintenanceWindowSchema = type({
  'dayOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('The day of week, when the window starts.'),
  'hourOfDay?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hour of day (0-23) when the window starts.',
  ),
}).describe(
  'Maintenance window. This specifies when Dataproc Metastore may perform system maintenance operation to the service.',
)

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const DataCatalogConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Defines whether the metastore metadata should be synced to Data Catalog. The default value is to disable syncing metastore metadata to Data Catalog.',
  ),
}).describe('Specifies how metastore metadata should be integrated with the Data Catalog service.')

export type DataCatalogConfig = typeof DataCatalogConfigSchema.infer

export const LakeSchema = type({
  'name?': type('string').describe(
    'The Lake resource name. Example: projects/{project_number}/locations/{location_id}/lakes/{lake_id}',
  ),
}).describe('Represents a Lake resource')

export type Lake = typeof LakeSchema.infer

export const DataplexConfigSchema = type({
  'lakeResources?': type({ '[string]': LakeSchema }).describe(
    'A reference to the Lake resources that this metastore service is attached to. The key is the lake resource name. Example: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
  ),
}).describe('Specifies how metastore metadata should be integrated with the Dataplex service.')

export type DataplexConfig = typeof DataplexConfigSchema.infer

export const MetadataIntegrationSchema = type({
  'dataCatalogConfig?': DataCatalogConfigSchema.describe(
    'The integration config for the Data Catalog service.',
  ),
  'dataplexConfig?': DataplexConfigSchema.describe(
    'The integration config for the Dataplex service.',
  ),
}).describe('Specifies how metastore metadata should be integrated with external services.')

export type MetadataIntegration = typeof MetadataIntegrationSchema.infer

export const MetadataExportSchema = type({
  'databaseDumpType?': type("'TYPE_UNSPECIFIED' | 'MYSQL' | 'AVRO'").describe(
    'Output only. The type of the database dump.',
  ),
  'destinationGcsUri?': type('string').describe(
    'Output only. A Cloud Storage URI of a folder that metadata are exported to, in the form of gs:////, where is automatically generated.',
  ),
  'endTime?': type('string').describe('Output only. The time when the export ended.'),
  'startTime?': type('string').describe('Output only. The time when the export started.'),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'").describe(
    'Output only. The current state of the export.',
  ),
}).describe('The details of a metadata export operation.')

export type MetadataExport = typeof MetadataExportSchema.infer

export const RestoreSchema = type({
  'backup?': type('string').describe(
    'Output only. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
  ),
  'details?': type('string').describe(
    'Output only. The restore details containing the revision of the service to be restored to, in format of JSON.',
  ),
  'endTime?': type('string').describe('Output only. The time when the restore ended.'),
  'startTime?': type('string').describe('Output only. The time when the restore started.'),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'").describe(
    'Output only. The current state of the restore.',
  ),
  'type?': type("'RESTORE_TYPE_UNSPECIFIED' | 'FULL' | 'METADATA_ONLY'").describe(
    'Output only. The type of restore.',
  ),
}).describe('The details of a metadata restore operation.')

export type Restore = typeof RestoreSchema.infer

export const MetadataManagementActivitySchema = type({
  'metadataExports?': type(MetadataExportSchema)
    .array()
    .describe('Output only. The latest metadata exports of the metastore service.'),
  'restores?': type(RestoreSchema)
    .array()
    .describe('Output only. The latest restores of the metastore service.'),
}).describe('The metadata management activities of the metastore service.')

export type MetadataManagementActivity = typeof MetadataManagementActivitySchema.infer

export const ScalingConfigSchema = type({
  'instanceSize?': type(
    "'INSTANCE_SIZE_UNSPECIFIED' | 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE'",
  ).describe(
    'An enum of readable instance sizes, with each instance size mapping to a float value (e.g. InstanceSize.EXTRA_SMALL = scaling_factor(0.1))',
  ),
  'scalingFactor?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Scaling factor, increments of 0.1 for values less than 1.0, and increments of 1.0 for values greater than 1.0.',
    ),
}).describe('Represents the scaling configuration of a metastore service.')

export type ScalingConfig = typeof ScalingConfigSchema.infer

export const TelemetryConfigSchema = type({
  'logFormat?': type("'LOG_FORMAT_UNSPECIFIED' | 'LEGACY' | 'JSON'").describe(
    "The output format of the Dataproc Metastore service's logs.",
  ),
}).describe('Telemetry Configuration for the Dataproc Metastore service.')

export type TelemetryConfig = typeof TelemetryConfigSchema.infer

export const ServiceSchema = type({
  'artifactGcsUri?': type('string').describe(
    'Output only. A Cloud Storage URI (starting with gs://) that specifies where artifacts related to the metastore service are stored.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time when the metastore service was created.',
  ),
  'databaseType?': type("'DATABASE_TYPE_UNSPECIFIED' | 'MYSQL' | 'SPANNER'").describe(
    'Immutable. The database type that the Metastore service stores its data.',
  ),
  'encryptionConfig?': EncryptionConfigSchema.describe(
    'Immutable. Information used to configure the Dataproc Metastore service to encrypt customer data at rest. Cannot be updated.',
  ),
  'endpointUri?': type('string').describe(
    'Output only. The URI of the endpoint used to access the metastore service.',
  ),
  'hiveMetastoreConfig?': HiveMetastoreConfigSchema.describe(
    'Configuration information specific to running Hive metastore software as the metastore service.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'User-defined labels for the metastore service.',
  ),
  'maintenanceWindow?': MaintenanceWindowSchema.describe(
    'The one hour maintenance window of the metastore service. This specifies when the service can be restarted for maintenance purposes in UTC time. Maintenance window is not needed for services with the SPANNER database type.',
  ),
  'metadataIntegration?': MetadataIntegrationSchema.describe(
    'The setting that defines how metastore metadata should be integrated with external services and systems.',
  ),
  'metadataManagementActivity?': MetadataManagementActivitySchema.describe(
    'Output only. The metadata management activities of the metastore service.',
  ),
  'name?': type('string').describe(
    'Immutable. The relative resource name of the metastore service, in the following format:projects/{project_number}/locations/{location_id}/services/{service_id}.',
  ),
  'network?': type('string').describe(
    'Immutable. The relative resource name of the VPC network on which the instance can be accessed. It is specified in the following form:projects/{project_number}/global/networks/{network_id}.',
  ),
  'networkConfig?': NetworkConfigSchema.describe(
    'The configuration specifying the network settings for the Dataproc Metastore service.',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The TCP port at which the metastore service is reached. Default: 9083.',
  ),
  'releaseChannel?': type("'RELEASE_CHANNEL_UNSPECIFIED' | 'CANARY' | 'STABLE'").describe(
    'Immutable. The release channel of the service. If unspecified, defaults to STABLE.',
  ),
  'scalingConfig?': ScalingConfigSchema.describe('Scaling configuration of the metastore service.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'SUSPENDING' | 'SUSPENDED' | 'UPDATING' | 'DELETING' | 'ERROR'",
  ).describe('Output only. The current state of the metastore service.'),
  'stateMessage?': type('string').describe(
    'Output only. Additional information about the current state of the metastore service, if available.',
  ),
  'telemetryConfig?': TelemetryConfigSchema.describe(
    'The configuration specifying telemetry settings for the Dataproc Metastore service. If unspecified defaults to JSON.',
  ),
  'tier?': type("'TIER_UNSPECIFIED' | 'DEVELOPER' | 'ENTERPRISE'").describe(
    'The tier of the service.',
  ),
  'uid?': type('string').describe(
    'Output only. The globally unique resource identifier of the metastore service.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the metastore service was last updated.',
  ),
}).describe('A managed metastore service that serves metadata queries.')

export type Service = typeof ServiceSchema.infer

export const BackupSchema = type({
  'createTime?': type('string').describe('Output only. The time when the backup was started.'),
  'description?': type('string').describe('The description of the backup.'),
  'endTime?': type('string').describe('Output only. The time when the backup finished creating.'),
  'name?': type('string').describe(
    'Immutable. The relative resource name of the backup, in the following form:projects/{project_number}/locations/{location_id}/services/{service_id}/backups/{backup_id}',
  ),
  'restoringServices?': type('string[]').describe(
    'Output only. Services that are restoring from the backup.',
  ),
  'serviceRevision?': ServiceSchema.describe(
    'Output only. The revision of the service at the time of backup.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'DELETING' | 'ACTIVE' | 'FAILED' | 'RESTORING'",
  ).describe('Output only. The current state of the backup.'),
}).describe('The details of a backup resource.')

export type Backup = typeof BackupSchema.infer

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
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
  ),
}).describe('Associates members, or principals, with a role.')

export type Binding = typeof BindingSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const DatabaseDumpSchema = type({
  'databaseType?': type("'DATABASE_TYPE_UNSPECIFIED' | 'MYSQL'").describe(
    'The type of the database.',
  ),
  'gcsUri?': type('string').describe(
    'A Cloud Storage object or folder URI that specifies the source from which to import metadata. It must begin with gs://.',
  ),
  'sourceDatabase?': type('string').describe('The name of the source database.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'MYSQL' | 'AVRO'").describe(
    'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
  ),
}).describe(
  'A specification of the location of and metadata about a database dump from a relational database management system.',
)

export type DatabaseDump = typeof DatabaseDumpSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
)

export type Empty = typeof EmptySchema.infer

export const ExportMetadataRequestSchema = type({
  'databaseDumpType?': type("'TYPE_UNSPECIFIED' | 'MYSQL' | 'AVRO'").describe(
    'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
  ),
  'destinationGcsFolder?': type('string').describe(
    'A Cloud Storage URI of a folder, in the format gs:///. A sub-folder containing exported files will be created below it.',
  ),
  'requestId?': type('string').describe(
    'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
  ),
}).describe('Request message for DataprocMetastore.ExportMetadata.')

export type ExportMetadataRequest = typeof ExportMetadataRequestSchema.infer

export const FederationSchema = type({
  'backendMetastores?': type({ '[string]': BackendMetastoreSchema }).describe(
    'A map from BackendMetastore rank to BackendMetastores from which the federation service serves metadata at query time. The map key represents the order in which BackendMetastores should be evaluated to resolve database names at query time and should be greater than or equal to zero. A BackendMetastore with a lower number will be evaluated before a BackendMetastore with a higher number.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time when the metastore federation was created.',
  ),
  'endpointUri?': type('string').describe('Output only. The federation endpoint.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'User-defined labels for the metastore federation.',
  ),
  'name?': type('string').describe(
    'Immutable. The relative resource name of the federation, of the form: projects/{project_number}/locations/{location_id}/federations/{federation_id}`.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'ERROR'",
  ).describe('Output only. The current state of the federation.'),
  'stateMessage?': type('string').describe(
    'Output only. Additional information about the current state of the metastore federation, if available.',
  ),
  'uid?': type('string').describe(
    'Output only. The globally unique resource identifier of the metastore federation.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the metastore federation was last updated.',
  ),
  'version?': type('string').describe(
    'Immutable. The Apache Hive metastore version of the federation. All backend metastore versions must be compatible with the federation version.',
  ),
}).describe('Represents a federation of multiple backend metastores.')

export type Federation = typeof FederationSchema.infer

export const HiveMetastoreVersionSchema = type({
  'isDefault?': type('boolean').describe(
    'Whether version will be chosen by the server if a metastore service is created with a HiveMetastoreConfig that omits the version.',
  ),
  'version?': type('string').describe('The semantic version of the Hive Metastore software.'),
}).describe('A specification of a supported version of the Hive Metastore software.')

export type HiveMetastoreVersion = typeof HiveMetastoreVersionSchema.infer

export const ListBackupsResponseSchema = type({
  'backups?': type(BackupSchema).array().describe('The backups of the specified service.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for DataprocMetastore.ListBackups.')

export type ListBackupsResponse = typeof ListBackupsResponseSchema.infer

export const ListFederationsResponseSchema = type({
  'federations?': type(FederationSchema)
    .array()
    .describe('The services in the specified location.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for ListFederations')

export type ListFederationsResponse = typeof ListFederationsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"} ',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: "us-east1".',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"',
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

export const MetadataImportSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time when the metadata import was started.',
  ),
  'databaseDump?': DatabaseDumpSchema.describe(
    "Immutable. A database dump from a pre-existing metastore's database.",
  ),
  'description?': type('string').describe('The description of the metadata import.'),
  'endTime?': type('string').describe('Output only. The time when the metadata import finished.'),
  'name?': type('string').describe(
    'Immutable. The relative resource name of the metadata import, of the form:projects/{project_number}/locations/{location_id}/services/{service_id}/metadataImports/{metadata_import_id}.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'UPDATING' | 'FAILED'").describe(
    'Output only. The current state of the metadata import.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the metadata import was last updated.',
  ),
}).describe('A metastore resource that imports metadata.')

export type MetadataImport = typeof MetadataImportSchema.infer

export const ListMetadataImportsResponseSchema = type({
  'metadataImports?': type(MetadataImportSchema)
    .array()
    .describe('The imports in the specified service.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for DataprocMetastore.ListMetadataImports.')

export type ListMetadataImportsResponse = typeof ListMetadataImportsResponseSchema.infer

export const StatusSchema = type({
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
  'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
  ),
  'error?': StatusSchema.describe(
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
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const ListServicesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'services?': type(ServiceSchema).array().describe('The services in the specified location.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for DataprocMetastore.ListServices.')

export type ListServicesResponse = typeof ListServicesResponseSchema.infer

export const LocationMetadataSchema = type({
  'supportedHiveMetastoreVersions?': type(HiveMetastoreVersionSchema)
    .array()
    .describe(
      'The versions of Hive Metastore that can be used when creating a new metastore service in this location. The server guarantees that exactly one HiveMetastoreVersion in the list will set is_default.',
    ),
}).describe('Metadata about the service in a location.')

export type LocationMetadata = typeof LocationMetadataSchema.infer

export const MoveTableToDatabaseRequestSchema = type({
  'dbName?': type('string').describe('Required. The name of the database where the table resides.'),
  'destinationDbName?': type('string').describe(
    'Required. The name of the database where the table should be moved.',
  ),
  'tableName?': type('string').describe('Required. The name of the table to be moved.'),
}).describe('Request message for DataprocMetastore.MoveTableToDatabase.')

export type MoveTableToDatabaseRequest = typeof MoveTableToDatabaseRequestSchema.infer

export const MoveTableToDatabaseResponseSchema = type({}).describe(
  'Response message for DataprocMetastore.MoveTableToDatabase.',
)

export type MoveTableToDatabaseResponse = typeof MoveTableToDatabaseResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the caller has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of a long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
    ),
  'etag?': type('string').describe(
    'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const QueryMetadataRequestSchema = type({
  'query?': type('string').describe(
    'Required. A read-only SQL query to execute against the metadata database. The query cannot change or mutate the data.',
  ),
}).describe('Request message for DataprocMetastore.QueryMetadata.')

export type QueryMetadataRequest = typeof QueryMetadataRequestSchema.infer

export const QueryMetadataResponseSchema = type({
  'resultManifestUri?': type('string').describe(
    'The manifest URI is link to a JSON instance in Cloud Storage. This instance manifests immediately along with QueryMetadataResponse. The content of the URI is not retriable until the long-running operation query against the metadata finishes.',
  ),
}).describe('Response message for DataprocMetastore.QueryMetadata.')

export type QueryMetadataResponse = typeof QueryMetadataResponseSchema.infer

export const RemoveIamPolicyRequestSchema = type({
  'asynchronous?': type('boolean').describe(
    'Optional. Removes IAM policy attached to database or table asynchronously when it is set. The default is false.',
  ),
}).describe('Request message for DataprocMetastore.RemoveIamPolicy.')

export type RemoveIamPolicyRequest = typeof RemoveIamPolicyRequestSchema.infer

export const RemoveIamPolicyResponseSchema = type({
  'success?': type('boolean').describe('True if the policy is successfully removed.'),
}).describe('Response message for DataprocMetastore.RemoveIamPolicy.')

export type RemoveIamPolicyResponse = typeof RemoveIamPolicyResponseSchema.infer

export const RestoreServiceRequestSchema = type({
  'backup?': type('string').describe(
    'Required. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
  ),
  'requestId?': type('string').describe(
    'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
  ),
  'restoreType?': type("'RESTORE_TYPE_UNSPECIFIED' | 'FULL' | 'METADATA_ONLY'").describe(
    'Optional. The type of restore. If unspecified, defaults to METADATA_ONLY.',
  ),
}).describe('Request message for DataprocMetastore.Restore.')

export type RestoreServiceRequest = typeof RestoreServiceRequestSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
  ),
}).describe('Request message for SetIamPolicy method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for TestIamPermissions method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
  ),
}).describe('Response message for TestIamPermissions method.')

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

export const getV1betaNameHandler = defineHandler({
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
  response: { '~standard': MetadataImportSchema['~standard'] },
})

export const deleteV1betaNameHandler = defineHandler({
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
      'requestId?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1betaNameHandler = defineHandler({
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
      'requestId?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': MetadataImportSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1betaNameLocationsHandler = defineHandler({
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

export const getV1betaNameOperationsHandler = defineHandler({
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
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1betaNameCancelHandler = defineHandler({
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
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1betaParentBackupsHandler = defineHandler({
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

export const postV1betaParentBackupsHandler = defineHandler({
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
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': BackupSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1betaParentFederationsHandler = defineHandler({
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
  response: { '~standard': ListFederationsResponseSchema['~standard'] },
})

export const postV1betaParentFederationsHandler = defineHandler({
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
      'federationId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': FederationSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1betaParentMetadataImportsHandler = defineHandler({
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
  response: { '~standard': ListMetadataImportsResponseSchema['~standard'] },
})

export const postV1betaParentMetadataImportsHandler = defineHandler({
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
      'metadataImportId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': MetadataImportSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1betaParentServicesHandler = defineHandler({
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
  response: { '~standard': ListServicesResponseSchema['~standard'] },
})

export const postV1betaParentServicesHandler = defineHandler({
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
      'requestId?': 'string',
      'serviceId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ServiceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1betaResourceGetIamPolicyHandler = defineHandler({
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

export const postV1betaResourceRemoveIamPolicyHandler = defineHandler({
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
  json: { '~standard': RemoveIamPolicyRequestSchema['~standard'] },
  response: { '~standard': RemoveIamPolicyResponseSchema['~standard'] },
})

export const postV1betaResourceSetIamPolicyHandler = defineHandler({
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

export const postV1betaResourceTestIamPermissionsHandler = defineHandler({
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

export const postV1betaServiceAlterLocationHandler = defineHandler({
  param: { '~standard': type({ service: 'string' })['~standard'] },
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
  json: { '~standard': AlterMetadataResourceLocationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1betaServiceExportMetadataHandler = defineHandler({
  param: { '~standard': type({ service: 'string' })['~standard'] },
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
  json: { '~standard': ExportMetadataRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1betaServiceMoveTableToDatabaseHandler = defineHandler({
  param: { '~standard': type({ service: 'string' })['~standard'] },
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
  json: { '~standard': MoveTableToDatabaseRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1betaServiceQueryMetadataHandler = defineHandler({
  param: { '~standard': type({ service: 'string' })['~standard'] },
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
  json: { '~standard': QueryMetadataRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1betaServiceRestoreHandler = defineHandler({
  param: { '~standard': type({ service: 'string' })['~standard'] },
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
  json: { '~standard': RestoreServiceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
