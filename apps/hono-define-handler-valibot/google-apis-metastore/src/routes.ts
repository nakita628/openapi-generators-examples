import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlterMetadataResourceLocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      locationUri: v.pipe(
        v.string(),
        v.description('Required. The new location URI for the metadata resource.'),
      ),
      resourceName: v.pipe(
        v.string(),
        v.description(
          'Required. The relative metadata resource name in the following format.databases/{database_id} or databases/{database_id}/tables/{table_id} or databases/{database_id}/tables/{table_id}/partitions/{partition_id}',
        ),
      ),
    }),
  ),
  v.description('Request message for DataprocMetastore.AlterMetadataResourceLocation.'),
)

export type AlterMetadataResourceLocationRequest = v.InferOutput<
  typeof AlterMetadataResourceLocationRequestSchema
>

export const AlterMetadataResourceLocationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response message for DataprocMetastore.AlterMetadataResourceLocation.'),
)

export type AlterMetadataResourceLocationResponse = v.InferOutput<
  typeof AlterMetadataResourceLocationResponseSchema
>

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
          'Specifies a service that will be enabled for audit logging. For example, storage.googleapis.com, cloudsql.googleapis.com. allServices is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs.If there are AuditConfigs for both allServices and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted.Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts jose@example.com from DATA_READ logging, and aliya@example.com from DATA_WRITE logging.',
  ),
)

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

export const ConsumerSchema = v.pipe(
  v.partial(
    v.object({
      endpointUri: v.pipe(
        v.string(),
        v.description('Output only. The URI of the endpoint used to access the metastore service.'),
        v.metadata({ readOnly: true }),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          "Immutable. The subnetwork of the customer project from which an IP address is reserved and used as the Dataproc Metastore service's endpoint. It is accessible to hosts in the subnet and to all hosts in a subnet in the same region and same network. There must be at least one IP address available in the subnet's primary range. The subnet is specified in the following form:projects/{project_number}/regions/{region_id}/subnetworks/{subnetwork_id}",
        ),
      ),
    }),
  ),
  v.description("Contains information of the customer's network configurations."),
)

export type Consumer = v.InferOutput<typeof ConsumerSchema>

export const NetworkConfigSchema = v.pipe(
  v.partial(
    v.object({
      consumers: v.pipe(
        v.array(ConsumerSchema),
        v.description(
          'Immutable. The consumer-side network configuration for the Dataproc Metastore instance.',
        ),
      ),
      customRoutesEnabled: v.pipe(
        v.boolean(),
        v.description(
          "Enables custom routes to be imported and exported for the Dataproc Metastore service's peered VPC network.",
        ),
      ),
    }),
  ),
  v.description('Network configuration for the Dataproc Metastore service.'),
)

export type NetworkConfig = v.InferOutput<typeof NetworkConfigSchema>

export const AuxiliaryVersionConfigSchema = v.pipe(
  v.partial(
    v.object({
      configOverrides: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "A mapping of Hive metastore configuration key-value pairs to apply to the auxiliary Hive metastore (configured in hive-site.xml) in addition to the primary version's overrides. If keys are present in both the auxiliary version's overrides and the primary version's overrides, the value from the auxiliary version's overrides takes precedence.",
        ),
      ),
      networkConfig: v.pipe(
        NetworkConfigSchema,
        v.description(
          'Output only. The network configuration contains the endpoint URI(s) of the auxiliary Hive metastore service.',
        ),
        v.metadata({ readOnly: true }),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          "The Hive metastore version of the auxiliary service. It must be less than the primary Hive metastore service's version.",
        ),
      ),
    }),
  ),
  v.description('Configuration information for the auxiliary service versions.'),
)

export type AuxiliaryVersionConfig = v.InferOutput<typeof AuxiliaryVersionConfigSchema>

export const BackendMetastoreSchema = v.pipe(
  v.partial(
    v.object({
      metastoreType: v.pipe(
        v.picklist(['METASTORE_TYPE_UNSPECIFIED', 'DATAPLEX', 'BIGQUERY', 'DATAPROC_METASTORE']),
        v.description('The type of the backend metastore.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The relative resource name of the metastore that is being federated. The formats of the relative resource names for the currently supported metastores are listed below: BigQuery projects/{project_id} Dataproc Metastore projects/{project_id}/locations/{location}/services/{service_id}',
        ),
      ),
    }),
  ),
  v.description('Represents a backend metastore for the federation.'),
)

export type BackendMetastore = v.InferOutput<typeof BackendMetastoreSchema>

export const EncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      kmsKey: v.pipe(
        v.string(),
        v.description(
          'The fully qualified customer provided Cloud KMS key name to use for customer data encryption, in the following form:projects/{project_number}/locations/{location_id}/keyRings/{key_ring_id}/cryptoKeys/{crypto_key_id}.',
        ),
      ),
    }),
  ),
  v.description('Encryption settings for the service.'),
)

export type EncryptionConfig = v.InferOutput<typeof EncryptionConfigSchema>

export const SecretSchema = v.pipe(
  v.partial(
    v.object({
      cloudSecret: v.pipe(
        v.string(),
        v.description(
          'The relative resource name of a Secret Manager secret version, in the following form:projects/{project_number}/secrets/{secret_id}/versions/{version_id}.',
        ),
      ),
    }),
  ),
  v.description('A securely stored value.'),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const KerberosConfigSchema = v.pipe(
  v.partial(
    v.object({
      keytab: v.pipe(
        SecretSchema,
        v.description(
          'A Kerberos keytab file that can be used to authenticate a service principal with a Kerberos Key Distribution Center (KDC).',
        ),
      ),
      krb5ConfigGcsUri: v.pipe(
        v.string(),
        v.description(
          'A Cloud Storage URI that specifies the path to a krb5.conf file. It is of the form gs://{bucket_name}/path/to/krb5.conf, although the file does not need to be named krb5.conf explicitly.',
        ),
      ),
      principal: v.pipe(
        v.string(),
        v.description(
          'A Kerberos principal that exists in the both the keytab the KDC to authenticate as. A typical principal is of the form primary/instance@REALM, but there is no exact format.',
        ),
      ),
    }),
  ),
  v.description('Configuration information for a Kerberos principal.'),
)

export type KerberosConfig = v.InferOutput<typeof KerberosConfigSchema>

export const HiveMetastoreConfigSchema = v.pipe(
  v.partial(
    v.object({
      auxiliaryVersions: v.pipe(
        v.record(v.string(), AuxiliaryVersionConfigSchema),
        v.description(
          "A mapping of Hive metastore version to the auxiliary version configuration. When specified, a secondary Hive metastore service is created along with the primary service. All auxiliary versions must be less than the service's primary version. The key is the auxiliary service name and it must match the regular expression a-z?. This means that the first character must be a lowercase letter, and all the following characters must be hyphens, lowercase letters, or digits, except the last character, which cannot be a hyphen.",
        ),
      ),
      configOverrides: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "A mapping of Hive metastore configuration key-value pairs to apply to the Hive metastore (configured in hive-site.xml). The mappings override system defaults (some keys cannot be overridden). These overrides are also applied to auxiliary versions and can be further customized in the auxiliary version's AuxiliaryVersionConfig.",
        ),
      ),
      endpointProtocol: v.pipe(
        v.picklist(['ENDPOINT_PROTOCOL_UNSPECIFIED', 'THRIFT', 'GRPC']),
        v.description(
          'The protocol to use for the metastore service endpoint. If unspecified, defaults to THRIFT.',
        ),
      ),
      kerberosConfig: v.pipe(
        KerberosConfigSchema,
        v.description(
          "Information used to configure the Hive metastore service as a service principal in a Kerberos realm. To disable Kerberos, use the UpdateService method and specify this field's path (hive_metastore_config.kerberos_config) in the request's update_mask while omitting this field from the request's service.",
        ),
      ),
      version: v.pipe(v.string(), v.description('Immutable. The Hive metastore schema version.')),
    }),
  ),
  v.description(
    'Specifies configuration information specific to running Hive metastore software as the metastore service.',
  ),
)

export type HiveMetastoreConfig = v.InferOutput<typeof HiveMetastoreConfigSchema>

export const MaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('The day of week, when the window starts.'),
      ),
      hourOfDay: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The hour of day (0-23) when the window starts.'),
      ),
    }),
  ),
  v.description(
    'Maintenance window. This specifies when Dataproc Metastore may perform system maintenance operation to the service.',
  ),
)

export type MaintenanceWindow = v.InferOutput<typeof MaintenanceWindowSchema>

export const DataCatalogConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Defines whether the metastore metadata should be synced to Data Catalog. The default value is to disable syncing metastore metadata to Data Catalog.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies how metastore metadata should be integrated with the Data Catalog service.',
  ),
)

export type DataCatalogConfig = v.InferOutput<typeof DataCatalogConfigSchema>

export const LakeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The Lake resource name. Example: projects/{project_number}/locations/{location_id}/lakes/{lake_id}',
        ),
      ),
    }),
  ),
  v.description('Represents a Lake resource'),
)

export type Lake = v.InferOutput<typeof LakeSchema>

export const DataplexConfigSchema = v.pipe(
  v.partial(
    v.object({
      lakeResources: v.pipe(
        v.record(v.string(), LakeSchema),
        v.description(
          'A reference to the Lake resources that this metastore service is attached to. The key is the lake resource name. Example: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        ),
      ),
    }),
  ),
  v.description('Specifies how metastore metadata should be integrated with the Dataplex service.'),
)

export type DataplexConfig = v.InferOutput<typeof DataplexConfigSchema>

export const MetadataIntegrationSchema = v.pipe(
  v.partial(
    v.object({
      dataCatalogConfig: v.pipe(
        DataCatalogConfigSchema,
        v.description('The integration config for the Data Catalog service.'),
      ),
      dataplexConfig: v.pipe(
        DataplexConfigSchema,
        v.description('The integration config for the Dataplex service.'),
      ),
    }),
  ),
  v.description('Specifies how metastore metadata should be integrated with external services.'),
)

export type MetadataIntegration = v.InferOutput<typeof MetadataIntegrationSchema>

export const MetadataExportSchema = v.pipe(
  v.partial(
    v.object({
      databaseDumpType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'MYSQL', 'AVRO']),
        v.description('Output only. The type of the database dump.'),
        v.metadata({ readOnly: true }),
      ),
      destinationGcsUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A Cloud Storage URI of a folder that metadata are exported to, in the form of gs:////, where is automatically generated.',
        ),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the export ended.'),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the export started.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED']),
        v.description('Output only. The current state of the export.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The details of a metadata export operation.'),
)

export type MetadataExport = v.InferOutput<typeof MetadataExportSchema>

export const RestoreSchema = v.pipe(
  v.partial(
    v.object({
      backup: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      details: v.pipe(
        v.string(),
        v.description(
          'Output only. The restore details containing the revision of the service to be restored to, in format of JSON.',
        ),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the restore ended.'),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the restore started.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED']),
        v.description('Output only. The current state of the restore.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['RESTORE_TYPE_UNSPECIFIED', 'FULL', 'METADATA_ONLY']),
        v.description('Output only. The type of restore.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The details of a metadata restore operation.'),
)

export type Restore = v.InferOutput<typeof RestoreSchema>

export const MetadataManagementActivitySchema = v.pipe(
  v.partial(
    v.object({
      metadataExports: v.pipe(
        v.array(MetadataExportSchema),
        v.description('Output only. The latest metadata exports of the metastore service.'),
        v.metadata({ readOnly: true }),
      ),
      restores: v.pipe(
        v.array(RestoreSchema),
        v.description('Output only. The latest restores of the metastore service.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The metadata management activities of the metastore service.'),
)

export type MetadataManagementActivity = v.InferOutput<typeof MetadataManagementActivitySchema>

export const ScalingConfigSchema = v.pipe(
  v.partial(
    v.object({
      instanceSize: v.pipe(
        v.picklist([
          'INSTANCE_SIZE_UNSPECIFIED',
          'EXTRA_SMALL',
          'SMALL',
          'MEDIUM',
          'LARGE',
          'EXTRA_LARGE',
        ]),
        v.description(
          'An enum of readable instance sizes, with each instance size mapping to a float value (e.g. InstanceSize.EXTRA_SMALL = scaling_factor(0.1))',
        ),
      ),
      scalingFactor: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Scaling factor, increments of 0.1 for values less than 1.0, and increments of 1.0 for values greater than 1.0.',
        ),
      ),
    }),
  ),
  v.description('Represents the scaling configuration of a metastore service.'),
)

export type ScalingConfig = v.InferOutput<typeof ScalingConfigSchema>

export const TelemetryConfigSchema = v.pipe(
  v.partial(
    v.object({
      logFormat: v.pipe(
        v.picklist(['LOG_FORMAT_UNSPECIFIED', 'LEGACY', 'JSON']),
        v.description("The output format of the Dataproc Metastore service's logs."),
      ),
    }),
  ),
  v.description('Telemetry Configuration for the Dataproc Metastore service.'),
)

export type TelemetryConfig = v.InferOutput<typeof TelemetryConfigSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.object({
      artifactGcsUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A Cloud Storage URI (starting with gs://) that specifies where artifacts related to the metastore service are stored.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the metastore service was created.'),
        v.metadata({ readOnly: true }),
      ),
      databaseType: v.pipe(
        v.picklist(['DATABASE_TYPE_UNSPECIFIED', 'MYSQL', 'SPANNER']),
        v.description('Immutable. The database type that the Metastore service stores its data.'),
      ),
      encryptionConfig: v.pipe(
        EncryptionConfigSchema,
        v.description(
          'Immutable. Information used to configure the Dataproc Metastore service to encrypt customer data at rest. Cannot be updated.',
        ),
      ),
      endpointUri: v.pipe(
        v.string(),
        v.description('Output only. The URI of the endpoint used to access the metastore service.'),
        v.metadata({ readOnly: true }),
      ),
      hiveMetastoreConfig: v.pipe(
        HiveMetastoreConfigSchema,
        v.description(
          'Configuration information specific to running Hive metastore software as the metastore service.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('User-defined labels for the metastore service.'),
      ),
      maintenanceWindow: v.pipe(
        MaintenanceWindowSchema,
        v.description(
          'The one hour maintenance window of the metastore service. This specifies when the service can be restarted for maintenance purposes in UTC time. Maintenance window is not needed for services with the SPANNER database type.',
        ),
      ),
      metadataIntegration: v.pipe(
        MetadataIntegrationSchema,
        v.description(
          'The setting that defines how metastore metadata should be integrated with external services and systems.',
        ),
      ),
      metadataManagementActivity: v.pipe(
        MetadataManagementActivitySchema,
        v.description('Output only. The metadata management activities of the metastore service.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The relative resource name of the metastore service, in the following format:projects/{project_number}/locations/{location_id}/services/{service_id}.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'Immutable. The relative resource name of the VPC network on which the instance can be accessed. It is specified in the following form:projects/{project_number}/global/networks/{network_id}.',
        ),
      ),
      networkConfig: v.pipe(
        NetworkConfigSchema,
        v.description(
          'The configuration specifying the network settings for the Dataproc Metastore service.',
        ),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The TCP port at which the metastore service is reached. Default: 9083.'),
      ),
      releaseChannel: v.pipe(
        v.picklist(['RELEASE_CHANNEL_UNSPECIFIED', 'CANARY', 'STABLE']),
        v.description(
          'Immutable. The release channel of the service. If unspecified, defaults to STABLE.',
        ),
      ),
      scalingConfig: v.pipe(
        ScalingConfigSchema,
        v.description('Scaling configuration of the metastore service.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'CREATING',
          'ACTIVE',
          'SUSPENDING',
          'SUSPENDED',
          'UPDATING',
          'DELETING',
          'ERROR',
        ]),
        v.description('Output only. The current state of the metastore service.'),
        v.metadata({ readOnly: true }),
      ),
      stateMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information about the current state of the metastore service, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      telemetryConfig: v.pipe(
        TelemetryConfigSchema,
        v.description(
          'The configuration specifying telemetry settings for the Dataproc Metastore service. If unspecified defaults to JSON.',
        ),
      ),
      tier: v.pipe(
        v.picklist(['TIER_UNSPECIFIED', 'DEVELOPER', 'ENTERPRISE']),
        v.description('The tier of the service.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. The globally unique resource identifier of the metastore service.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the metastore service was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A managed metastore service that serves metadata queries.'),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const BackupSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the backup was started.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('The description of the backup.')),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the backup finished creating.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The relative resource name of the backup, in the following form:projects/{project_number}/locations/{location_id}/services/{service_id}/backups/{backup_id}',
        ),
      ),
      restoringServices: v.pipe(
        v.array(v.string()),
        v.description('Output only. Services that are restoring from the backup.'),
        v.metadata({ readOnly: true }),
      ),
      serviceRevision: v.pipe(
        ServiceSchema,
        v.description('Output only. The revision of the service at the time of backup.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'DELETING', 'ACTIVE', 'FAILED', 'RESTORING']),
        v.description('Output only. The current state of the backup.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The details of a backup resource.'),
)

export type Backup = v.InferOutput<typeof BackupSchema>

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
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
        ),
      ),
    }),
  ),
  v.description('Associates members, or principals, with a role.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const DatabaseDumpSchema = v.pipe(
  v.partial(
    v.object({
      databaseType: v.pipe(
        v.picklist(['DATABASE_TYPE_UNSPECIFIED', 'MYSQL']),
        v.description('The type of the database.'),
      ),
      gcsUri: v.pipe(
        v.string(),
        v.description(
          'A Cloud Storage object or folder URI that specifies the source from which to import metadata. It must begin with gs://.',
        ),
      ),
      sourceDatabase: v.pipe(v.string(), v.description('The name of the source database.')),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'MYSQL', 'AVRO']),
        v.description(
          'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
        ),
      ),
    }),
  ),
  v.description(
    'A specification of the location of and metadata about a database dump from a relational database management system.',
  ),
)

export type DatabaseDump = v.InferOutput<typeof DatabaseDumpSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ExportMetadataRequestSchema = v.pipe(
  v.partial(
    v.object({
      databaseDumpType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'MYSQL', 'AVRO']),
        v.description(
          'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
        ),
      ),
      destinationGcsFolder: v.pipe(
        v.string(),
        v.description(
          'A Cloud Storage URI of a folder, in the format gs:///. A sub-folder containing exported files will be created below it.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
        ),
      ),
    }),
  ),
  v.description('Request message for DataprocMetastore.ExportMetadata.'),
)

export type ExportMetadataRequest = v.InferOutput<typeof ExportMetadataRequestSchema>

export const FederationSchema = v.pipe(
  v.partial(
    v.object({
      backendMetastores: v.pipe(
        v.record(v.string(), BackendMetastoreSchema),
        v.description(
          'A map from BackendMetastore rank to BackendMetastores from which the federation service serves metadata at query time. The map key represents the order in which BackendMetastores should be evaluated to resolve database names at query time and should be greater than or equal to zero. A BackendMetastore with a lower number will be evaluated before a BackendMetastore with a higher number.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the metastore federation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endpointUri: v.pipe(
        v.string(),
        v.description('Output only. The federation endpoint.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('User-defined labels for the metastore federation.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The relative resource name of the federation, of the form: projects/{project_number}/locations/{location_id}/federations/{federation_id}`.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'ERROR']),
        v.description('Output only. The current state of the federation.'),
        v.metadata({ readOnly: true }),
      ),
      stateMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information about the current state of the metastore federation, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. The globally unique resource identifier of the metastore federation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the metastore federation was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'Immutable. The Apache Hive metastore version of the federation. All backend metastore versions must be compatible with the federation version.',
        ),
      ),
    }),
  ),
  v.description('Represents a federation of multiple backend metastores.'),
)

export type Federation = v.InferOutput<typeof FederationSchema>

export const HiveMetastoreVersionSchema = v.pipe(
  v.partial(
    v.object({
      isDefault: v.pipe(
        v.boolean(),
        v.description(
          'Whether version will be chosen by the server if a metastore service is created with a HiveMetastoreConfig that omits the version.',
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description('The semantic version of the Hive Metastore software.'),
      ),
    }),
  ),
  v.description('A specification of a supported version of the Hive Metastore software.'),
)

export type HiveMetastoreVersion = v.InferOutput<typeof HiveMetastoreVersionSchema>

export const ListBackupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      backups: v.pipe(
        v.array(BackupSchema),
        v.description('The backups of the specified service.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for DataprocMetastore.ListBackups.'),
)

export type ListBackupsResponse = v.InferOutput<typeof ListBackupsResponseSchema>

export const ListFederationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      federations: v.pipe(
        v.array(FederationSchema),
        v.description('The services in the specified location.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for ListFederations'),
)

export type ListFederationsResponse = v.InferOutput<typeof ListFederationsResponseSchema>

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
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"} ',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: "us-east1".'),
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
          'Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"',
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

export const MetadataImportSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the metadata import was started.'),
        v.metadata({ readOnly: true }),
      ),
      databaseDump: v.pipe(
        DatabaseDumpSchema,
        v.description("Immutable. A database dump from a pre-existing metastore's database."),
      ),
      description: v.pipe(v.string(), v.description('The description of the metadata import.')),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the metadata import finished.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The relative resource name of the metadata import, of the form:projects/{project_number}/locations/{location_id}/services/{service_id}/metadataImports/{metadata_import_id}.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'UPDATING', 'FAILED']),
        v.description('Output only. The current state of the metadata import.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the metadata import was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A metastore resource that imports metadata.'),
)

export type MetadataImport = v.InferOutput<typeof MetadataImportSchema>

export const ListMetadataImportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      metadataImports: v.pipe(
        v.array(MetadataImportSchema),
        v.description('The imports in the specified service.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for DataprocMetastore.ListMetadataImports.'),
)

export type ListMetadataImportsResponse = v.InferOutput<typeof ListMetadataImportsResponseSchema>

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
    'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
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
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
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

export const ListServicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      services: v.pipe(
        v.array(ServiceSchema),
        v.description('The services in the specified location.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for DataprocMetastore.ListServices.'),
)

export type ListServicesResponse = v.InferOutput<typeof ListServicesResponseSchema>

export const LocationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      supportedHiveMetastoreVersions: v.pipe(
        v.array(HiveMetastoreVersionSchema),
        v.description(
          'The versions of Hive Metastore that can be used when creating a new metastore service in this location. The server guarantees that exactly one HiveMetastoreVersion in the list will set is_default.',
        ),
      ),
    }),
  ),
  v.description('Metadata about the service in a location.'),
)

export type LocationMetadata = v.InferOutput<typeof LocationMetadataSchema>

export const MoveTableToDatabaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      dbName: v.pipe(
        v.string(),
        v.description('Required. The name of the database where the table resides.'),
      ),
      destinationDbName: v.pipe(
        v.string(),
        v.description('Required. The name of the database where the table should be moved.'),
      ),
      tableName: v.pipe(v.string(), v.description('Required. The name of the table to be moved.')),
    }),
  ),
  v.description('Request message for DataprocMetastore.MoveTableToDatabase.'),
)

export type MoveTableToDatabaseRequest = v.InferOutput<typeof MoveTableToDatabaseRequestSchema>

export const MoveTableToDatabaseResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response message for DataprocMetastore.MoveTableToDatabase.'),
)

export type MoveTableToDatabaseResponse = v.InferOutput<typeof MoveTableToDatabaseResponseSchema>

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
          'Output only. Identifies whether the caller has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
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
  v.description('Represents the metadata of a long-running operation.'),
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
          'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const QueryMetadataRequestSchema = v.pipe(
  v.partial(
    v.object({
      query: v.pipe(
        v.string(),
        v.description(
          'Required. A read-only SQL query to execute against the metadata database. The query cannot change or mutate the data.',
        ),
      ),
    }),
  ),
  v.description('Request message for DataprocMetastore.QueryMetadata.'),
)

export type QueryMetadataRequest = v.InferOutput<typeof QueryMetadataRequestSchema>

export const QueryMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({
      resultManifestUri: v.pipe(
        v.string(),
        v.description(
          'The manifest URI is link to a JSON instance in Cloud Storage. This instance manifests immediately along with QueryMetadataResponse. The content of the URI is not retriable until the long-running operation query against the metadata finishes.',
        ),
      ),
    }),
  ),
  v.description('Response message for DataprocMetastore.QueryMetadata.'),
)

export type QueryMetadataResponse = v.InferOutput<typeof QueryMetadataResponseSchema>

export const RemoveIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      asynchronous: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Removes IAM policy attached to database or table asynchronously when it is set. The default is false.',
        ),
      ),
    }),
  ),
  v.description('Request message for DataprocMetastore.RemoveIamPolicy.'),
)

export type RemoveIamPolicyRequest = v.InferOutput<typeof RemoveIamPolicyRequestSchema>

export const RemoveIamPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.description('True if the policy is successfully removed.')),
    }),
  ),
  v.description('Response message for DataprocMetastore.RemoveIamPolicy.'),
)

export type RemoveIamPolicyResponse = v.InferOutput<typeof RemoveIamPolicyResponseSchema>

export const RestoreServiceRequestSchema = v.pipe(
  v.partial(
    v.object({
      backup: v.pipe(
        v.string(),
        v.description(
          'Required. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
        ),
      ),
      restoreType: v.pipe(
        v.picklist(['RESTORE_TYPE_UNSPECIFIED', 'FULL', 'METADATA_ONLY']),
        v.description('Optional. The type of restore. If unspecified, defaults to METADATA_ONLY.'),
      ),
    }),
  ),
  v.description('Request message for DataprocMetastore.Restore.'),
)

export type RestoreServiceRequest = v.InferOutput<typeof RestoreServiceRequestSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
        ),
      ),
    }),
  ),
  v.description('Request message for SetIamPolicy method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for TestIamPermissions method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description('A subset of TestPermissionsRequest.permissions that the caller is allowed.'),
      ),
    }),
  ),
  v.description('Response message for TestIamPermissions method.'),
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
  response: MetadataImportSchema,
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
      requestId: v.string(),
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
      requestId: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: MetadataImportSchema,
  response: OperationSchema,
})

export const getV1betaNameLocationsHandler = defineHandler({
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
  response: EmptySchema,
})

export const getV1betaParentBackupsHandler = defineHandler({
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
  response: ListBackupsResponseSchema,
})

export const postV1betaParentBackupsHandler = defineHandler({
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
      backupId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: BackupSchema,
  response: OperationSchema,
})

export const getV1betaParentFederationsHandler = defineHandler({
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
  response: ListFederationsResponseSchema,
})

export const postV1betaParentFederationsHandler = defineHandler({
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
      federationId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: FederationSchema,
  response: OperationSchema,
})

export const getV1betaParentMetadataImportsHandler = defineHandler({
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
  response: ListMetadataImportsResponseSchema,
})

export const postV1betaParentMetadataImportsHandler = defineHandler({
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
      metadataImportId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: MetadataImportSchema,
  response: OperationSchema,
})

export const getV1betaParentServicesHandler = defineHandler({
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
  response: ListServicesResponseSchema,
})

export const postV1betaParentServicesHandler = defineHandler({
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
      requestId: v.string(),
      serviceId: v.string(),
    }),
  ),
  json: ServiceSchema,
  response: OperationSchema,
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

export const postV1betaResourceRemoveIamPolicyHandler = defineHandler({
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
  json: RemoveIamPolicyRequestSchema,
  response: RemoveIamPolicyResponseSchema,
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

export const postV1betaServiceAlterLocationHandler = defineHandler({
  param: v.object({ service: v.string() }),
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
  json: AlterMetadataResourceLocationRequestSchema,
  response: OperationSchema,
})

export const postV1betaServiceExportMetadataHandler = defineHandler({
  param: v.object({ service: v.string() }),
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
  json: ExportMetadataRequestSchema,
  response: OperationSchema,
})

export const postV1betaServiceMoveTableToDatabaseHandler = defineHandler({
  param: v.object({ service: v.string() }),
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
  json: MoveTableToDatabaseRequestSchema,
  response: OperationSchema,
})

export const postV1betaServiceQueryMetadataHandler = defineHandler({
  param: v.object({ service: v.string() }),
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
  json: QueryMetadataRequestSchema,
  response: OperationSchema,
})

export const postV1betaServiceRestoreHandler = defineHandler({
  param: v.object({ service: v.string() }),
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
  json: RestoreServiceRequestSchema,
  response: OperationSchema,
})
