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

export const AlterMetadataResourceLocationRequestSchema = Type.Object(
  {
    locationUri: Type.Optional(
      Type.String({ description: 'Required. The new location URI for the metadata resource.' }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Required. The relative metadata resource name in the following format.databases/{database_id} or databases/{database_id}/tables/{table_id} or databases/{database_id}/tables/{table_id}/partitions/{partition_id}',
      }),
    ),
  },
  {
    ref: 'AlterMetadataResourceLocationRequest',
    description: 'Request message for DataprocMetastore.AlterMetadataResourceLocation.',
  },
)

export type AlterMetadataResourceLocationRequest = Static<
  typeof AlterMetadataResourceLocationRequestSchema
>

export const AlterMetadataResourceLocationResponseSchema = Type.Object(
  {},
  {
    ref: 'AlterMetadataResourceLocationResponse',
    description: 'Response message for DataprocMetastore.AlterMetadataResourceLocation.',
  },
)

export type AlterMetadataResourceLocationResponse = Static<
  typeof AlterMetadataResourceLocationResponseSchema
>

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
          'Specifies a service that will be enabled for audit logging. For example, storage.googleapis.com, cloudsql.googleapis.com. allServices is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs.If there are AuditConfigs for both allServices and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted.Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts jose@example.com from DATA_READ logging, and aliya@example.com from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const ConsumerSchema = Type.Object(
  {
    endpointUri: Type.Optional(
      Type.String({
        description: 'Output only. The URI of the endpoint used to access the metastore service.',
        readOnly: true,
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          "Immutable. The subnetwork of the customer project from which an IP address is reserved and used as the Dataproc Metastore service's endpoint. It is accessible to hosts in the subnet and to all hosts in a subnet in the same region and same network. There must be at least one IP address available in the subnet's primary range. The subnet is specified in the following form:projects/{project_number}/regions/{region_id}/subnetworks/{subnetwork_id}",
      }),
    ),
  },
  {
    ref: 'Consumer',
    description: "Contains information of the customer's network configurations.",
  },
)

export type Consumer = Static<typeof ConsumerSchema>

export const NetworkConfigSchema = Type.Object(
  {
    consumers: Type.Optional(
      Type.Array(ConsumerSchema, {
        description:
          'Immutable. The consumer-side network configuration for the Dataproc Metastore instance.',
      }),
    ),
    customRoutesEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Enables custom routes to be imported and exported for the Dataproc Metastore service's peered VPC network.",
      }),
    ),
  },
  {
    ref: 'NetworkConfig',
    description: 'Network configuration for the Dataproc Metastore service.',
  },
)

export type NetworkConfig = Static<typeof NetworkConfigSchema>

export const AuxiliaryVersionConfigSchema = Type.Object(
  {
    configOverrides: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "A mapping of Hive metastore configuration key-value pairs to apply to the auxiliary Hive metastore (configured in hive-site.xml) in addition to the primary version's overrides. If keys are present in both the auxiliary version's overrides and the primary version's overrides, the value from the auxiliary version's overrides takes precedence.",
      }),
    ),
    networkConfig: Type.Optional(NetworkConfigSchema),
    version: Type.Optional(
      Type.String({
        description:
          "The Hive metastore version of the auxiliary service. It must be less than the primary Hive metastore service's version.",
      }),
    ),
  },
  {
    ref: 'AuxiliaryVersionConfig',
    description: 'Configuration information for the auxiliary service versions.',
  },
)

export type AuxiliaryVersionConfig = Static<typeof AuxiliaryVersionConfigSchema>

export const BackendMetastoreSchema = Type.Object(
  {
    metastoreType: Type.Optional(
      Type.Union(
        [
          Type.Literal('METASTORE_TYPE_UNSPECIFIED'),
          Type.Literal('DATAPLEX'),
          Type.Literal('BIGQUERY'),
          Type.Literal('DATAPROC_METASTORE'),
        ],
        { description: 'The type of the backend metastore.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The relative resource name of the metastore that is being federated. The formats of the relative resource names for the currently supported metastores are listed below: BigQuery projects/{project_id} Dataproc Metastore projects/{project_id}/locations/{location}/services/{service_id}',
      }),
    ),
  },
  { ref: 'BackendMetastore', description: 'Represents a backend metastore for the federation.' },
)

export type BackendMetastore = Static<typeof BackendMetastoreSchema>

export const EncryptionConfigSchema = Type.Object(
  {
    kmsKey: Type.Optional(
      Type.String({
        description:
          'The fully qualified customer provided Cloud KMS key name to use for customer data encryption, in the following form:projects/{project_number}/locations/{location_id}/keyRings/{key_ring_id}/cryptoKeys/{crypto_key_id}.',
      }),
    ),
  },
  { ref: 'EncryptionConfig', description: 'Encryption settings for the service.' },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const SecretSchema = Type.Object(
  {
    cloudSecret: Type.Optional(
      Type.String({
        description:
          'The relative resource name of a Secret Manager secret version, in the following form:projects/{project_number}/secrets/{secret_id}/versions/{version_id}.',
      }),
    ),
  },
  { ref: 'Secret', description: 'A securely stored value.' },
)

export type Secret = Static<typeof SecretSchema>

export const KerberosConfigSchema = Type.Object(
  {
    keytab: Type.Optional(SecretSchema),
    krb5ConfigGcsUri: Type.Optional(
      Type.String({
        description:
          'A Cloud Storage URI that specifies the path to a krb5.conf file. It is of the form gs://{bucket_name}/path/to/krb5.conf, although the file does not need to be named krb5.conf explicitly.',
      }),
    ),
    principal: Type.Optional(
      Type.String({
        description:
          'A Kerberos principal that exists in the both the keytab the KDC to authenticate as. A typical principal is of the form primary/instance@REALM, but there is no exact format.',
      }),
    ),
  },
  { ref: 'KerberosConfig', description: 'Configuration information for a Kerberos principal.' },
)

export type KerberosConfig = Static<typeof KerberosConfigSchema>

export const HiveMetastoreConfigSchema = Type.Object(
  {
    auxiliaryVersions: Type.Optional(
      Type.Record(Type.String(), AuxiliaryVersionConfigSchema, {
        description:
          "A mapping of Hive metastore version to the auxiliary version configuration. When specified, a secondary Hive metastore service is created along with the primary service. All auxiliary versions must be less than the service's primary version. The key is the auxiliary service name and it must match the regular expression a-z?. This means that the first character must be a lowercase letter, and all the following characters must be hyphens, lowercase letters, or digits, except the last character, which cannot be a hyphen.",
      }),
    ),
    configOverrides: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "A mapping of Hive metastore configuration key-value pairs to apply to the Hive metastore (configured in hive-site.xml). The mappings override system defaults (some keys cannot be overridden). These overrides are also applied to auxiliary versions and can be further customized in the auxiliary version's AuxiliaryVersionConfig.",
      }),
    ),
    endpointProtocol: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENDPOINT_PROTOCOL_UNSPECIFIED'),
          Type.Literal('THRIFT'),
          Type.Literal('GRPC'),
        ],
        {
          description:
            'The protocol to use for the metastore service endpoint. If unspecified, defaults to THRIFT.',
        },
      ),
    ),
    kerberosConfig: Type.Optional(KerberosConfigSchema),
    version: Type.Optional(
      Type.String({ description: 'Immutable. The Hive metastore schema version.' }),
    ),
  },
  {
    ref: 'HiveMetastoreConfig',
    description:
      'Specifies configuration information specific to running Hive metastore software as the metastore service.',
  },
)

export type HiveMetastoreConfig = Static<typeof HiveMetastoreConfigSchema>

export const MaintenanceWindowSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'The day of week, when the window starts.' },
      ),
    ),
    hourOfDay: Type.Optional(
      Type.Integer({ description: 'The hour of day (0-23) when the window starts.' }),
    ),
  },
  {
    ref: 'MaintenanceWindow',
    description:
      'Maintenance window. This specifies when Dataproc Metastore may perform system maintenance operation to the service.',
  },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const DataCatalogConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether the metastore metadata should be synced to Data Catalog. The default value is to disable syncing metastore metadata to Data Catalog.',
      }),
    ),
  },
  {
    ref: 'DataCatalogConfig',
    description:
      'Specifies how metastore metadata should be integrated with the Data Catalog service.',
  },
)

export type DataCatalogConfig = Static<typeof DataCatalogConfigSchema>

export const LakeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The Lake resource name. Example: projects/{project_number}/locations/{location_id}/lakes/{lake_id}',
      }),
    ),
  },
  { ref: 'Lake', description: 'Represents a Lake resource' },
)

export type Lake = Static<typeof LakeSchema>

export const DataplexConfigSchema = Type.Object(
  {
    lakeResources: Type.Optional(
      Type.Record(Type.String(), LakeSchema, {
        description:
          'A reference to the Lake resources that this metastore service is attached to. The key is the lake resource name. Example: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
      }),
    ),
  },
  {
    ref: 'DataplexConfig',
    description: 'Specifies how metastore metadata should be integrated with the Dataplex service.',
  },
)

export type DataplexConfig = Static<typeof DataplexConfigSchema>

export const MetadataIntegrationSchema = Type.Object(
  {
    dataCatalogConfig: Type.Optional(DataCatalogConfigSchema),
    dataplexConfig: Type.Optional(DataplexConfigSchema),
  },
  {
    ref: 'MetadataIntegration',
    description: 'Specifies how metastore metadata should be integrated with external services.',
  },
)

export type MetadataIntegration = Static<typeof MetadataIntegrationSchema>

export const MetadataExportSchema = Type.Object(
  {
    databaseDumpType: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('MYSQL'), Type.Literal('AVRO')], {
        description: 'Output only. The type of the database dump.',
        readOnly: true,
      }),
    ),
    destinationGcsUri: Type.Optional(
      Type.String({
        description:
          'Output only. A Cloud Storage URI of a folder that metadata are exported to, in the form of gs:////, where is automatically generated.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the export ended.', readOnly: true }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the export started.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Output only. The current state of the export.', readOnly: true },
      ),
    ),
  },
  { ref: 'MetadataExport', description: 'The details of a metadata export operation.' },
)

export type MetadataExport = Static<typeof MetadataExportSchema>

export const RestoreSchema = Type.Object(
  {
    backup: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
        readOnly: true,
      }),
    ),
    details: Type.Optional(
      Type.String({
        description:
          'Output only. The restore details containing the revision of the service to be restored to, in format of JSON.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the restore ended.', readOnly: true }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the restore started.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Output only. The current state of the restore.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESTORE_TYPE_UNSPECIFIED'),
          Type.Literal('FULL'),
          Type.Literal('METADATA_ONLY'),
        ],
        { description: 'Output only. The type of restore.', readOnly: true },
      ),
    ),
  },
  { ref: 'Restore', description: 'The details of a metadata restore operation.' },
)

export type Restore = Static<typeof RestoreSchema>

export const MetadataManagementActivitySchema = Type.Object(
  {
    metadataExports: Type.Optional(
      Type.Array(MetadataExportSchema, {
        description: 'Output only. The latest metadata exports of the metastore service.',
        readOnly: true,
      }),
    ),
    restores: Type.Optional(
      Type.Array(RestoreSchema, {
        description: 'Output only. The latest restores of the metastore service.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MetadataManagementActivity',
    description: 'The metadata management activities of the metastore service.',
  },
)

export type MetadataManagementActivity = Static<typeof MetadataManagementActivitySchema>

export const ScalingConfigSchema = Type.Object(
  {
    instanceSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTANCE_SIZE_UNSPECIFIED'),
          Type.Literal('EXTRA_SMALL'),
          Type.Literal('SMALL'),
          Type.Literal('MEDIUM'),
          Type.Literal('LARGE'),
          Type.Literal('EXTRA_LARGE'),
        ],
        {
          description:
            'An enum of readable instance sizes, with each instance size mapping to a float value (e.g. InstanceSize.EXTRA_SMALL = scaling_factor(0.1))',
        },
      ),
    ),
    scalingFactor: Type.Optional(
      Type.Number({
        description:
          'Scaling factor, increments of 0.1 for values less than 1.0, and increments of 1.0 for values greater than 1.0.',
      }),
    ),
  },
  {
    ref: 'ScalingConfig',
    description: 'Represents the scaling configuration of a metastore service.',
  },
)

export type ScalingConfig = Static<typeof ScalingConfigSchema>

export const TelemetryConfigSchema = Type.Object(
  {
    logFormat: Type.Optional(
      Type.Union(
        [Type.Literal('LOG_FORMAT_UNSPECIFIED'), Type.Literal('LEGACY'), Type.Literal('JSON')],
        { description: "The output format of the Dataproc Metastore service's logs." },
      ),
    ),
  },
  {
    ref: 'TelemetryConfig',
    description: 'Telemetry Configuration for the Dataproc Metastore service.',
  },
)

export type TelemetryConfig = Static<typeof TelemetryConfigSchema>

export const ServiceSchema = Type.Object(
  {
    artifactGcsUri: Type.Optional(
      Type.String({
        description:
          'Output only. A Cloud Storage URI (starting with gs://) that specifies where artifacts related to the metastore service are stored.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the metastore service was created.',
        readOnly: true,
      }),
    ),
    databaseType: Type.Optional(
      Type.Union(
        [Type.Literal('DATABASE_TYPE_UNSPECIFIED'), Type.Literal('MYSQL'), Type.Literal('SPANNER')],
        { description: 'Immutable. The database type that the Metastore service stores its data.' },
      ),
    ),
    encryptionConfig: Type.Optional(EncryptionConfigSchema),
    endpointUri: Type.Optional(
      Type.String({
        description: 'Output only. The URI of the endpoint used to access the metastore service.',
        readOnly: true,
      }),
    ),
    hiveMetastoreConfig: Type.Optional(HiveMetastoreConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'User-defined labels for the metastore service.',
      }),
    ),
    maintenanceWindow: Type.Optional(MaintenanceWindowSchema),
    metadataIntegration: Type.Optional(MetadataIntegrationSchema),
    metadataManagementActivity: Type.Optional(MetadataManagementActivitySchema),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The relative resource name of the metastore service, in the following format:projects/{project_number}/locations/{location_id}/services/{service_id}.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Immutable. The relative resource name of the VPC network on which the instance can be accessed. It is specified in the following form:projects/{project_number}/global/networks/{network_id}.',
      }),
    ),
    networkConfig: Type.Optional(NetworkConfigSchema),
    port: Type.Optional(
      Type.Integer({
        description: 'The TCP port at which the metastore service is reached. Default: 9083.',
      }),
    ),
    releaseChannel: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELEASE_CHANNEL_UNSPECIFIED'),
          Type.Literal('CANARY'),
          Type.Literal('STABLE'),
        ],
        {
          description:
            'Immutable. The release channel of the service. If unspecified, defaults to STABLE.',
        },
      ),
    ),
    scalingConfig: Type.Optional(ScalingConfigSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('SUSPENDING'),
          Type.Literal('SUSPENDED'),
          Type.Literal('UPDATING'),
          Type.Literal('DELETING'),
          Type.Literal('ERROR'),
        ],
        { description: 'Output only. The current state of the metastore service.', readOnly: true },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information about the current state of the metastore service, if available.',
        readOnly: true,
      }),
    ),
    telemetryConfig: Type.Optional(TelemetryConfigSchema),
    tier: Type.Optional(
      Type.Union(
        [Type.Literal('TIER_UNSPECIFIED'), Type.Literal('DEVELOPER'), Type.Literal('ENTERPRISE')],
        { description: 'The tier of the service.' },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. The globally unique resource identifier of the metastore service.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the metastore service was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Service', description: 'A managed metastore service that serves metadata queries.' },
)

export type Service = Static<typeof ServiceSchema>

export const BackupSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the backup was started.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the backup.' })),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the backup finished creating.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The relative resource name of the backup, in the following form:projects/{project_number}/locations/{location_id}/services/{service_id}/backups/{backup_id}',
      }),
    ),
    restoringServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Services that are restoring from the backup.',
        readOnly: true,
      }),
    ),
    serviceRevision: Type.Optional(ServiceSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
          Type.Literal('RESTORING'),
        ],
        { description: 'Output only. The current state of the backup.', readOnly: true },
      ),
    ),
  },
  { ref: 'Backup', description: 'The details of a backup resource.' },
)

export type Backup = Static<typeof BackupSchema>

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
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates members, or principals, with a role.' },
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

export const DatabaseDumpSchema = Type.Object(
  {
    databaseType: Type.Optional(
      Type.Union([Type.Literal('DATABASE_TYPE_UNSPECIFIED'), Type.Literal('MYSQL')], {
        description: 'The type of the database.',
      }),
    ),
    gcsUri: Type.Optional(
      Type.String({
        description:
          'A Cloud Storage object or folder URI that specifies the source from which to import metadata. It must begin with gs://.',
      }),
    ),
    sourceDatabase: Type.Optional(Type.String({ description: 'The name of the source database.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('MYSQL'), Type.Literal('AVRO')], {
        description: 'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
      }),
    ),
  },
  {
    ref: 'DatabaseDump',
    description:
      'A specification of the location of and metadata about a database dump from a relational database management system.',
  },
)

export type DatabaseDump = Static<typeof DatabaseDumpSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ExportMetadataRequestSchema = Type.Object(
  {
    databaseDumpType: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('MYSQL'), Type.Literal('AVRO')], {
        description: 'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
      }),
    ),
    destinationGcsFolder: Type.Optional(
      Type.String({
        description:
          'A Cloud Storage URI of a folder, in the format gs:///. A sub-folder containing exported files will be created below it.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
      }),
    ),
  },
  {
    ref: 'ExportMetadataRequest',
    description: 'Request message for DataprocMetastore.ExportMetadata.',
  },
)

export type ExportMetadataRequest = Static<typeof ExportMetadataRequestSchema>

export const FederationSchema = Type.Object(
  {
    backendMetastores: Type.Optional(
      Type.Record(Type.String(), BackendMetastoreSchema, {
        description:
          'A map from BackendMetastore rank to BackendMetastores from which the federation service serves metadata at query time. The map key represents the order in which BackendMetastores should be evaluated to resolve database names at query time and should be greater than or equal to zero. A BackendMetastore with a lower number will be evaluated before a BackendMetastore with a higher number.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the metastore federation was created.',
        readOnly: true,
      }),
    ),
    endpointUri: Type.Optional(
      Type.String({ description: 'Output only. The federation endpoint.', readOnly: true }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'User-defined labels for the metastore federation.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The relative resource name of the federation, of the form: projects/{project_number}/locations/{location_id}/federations/{federation_id}`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('UPDATING'),
          Type.Literal('DELETING'),
          Type.Literal('ERROR'),
        ],
        { description: 'Output only. The current state of the federation.', readOnly: true },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information about the current state of the metastore federation, if available.',
        readOnly: true,
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. The globally unique resource identifier of the metastore federation.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the metastore federation was last updated.',
        readOnly: true,
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Immutable. The Apache Hive metastore version of the federation. All backend metastore versions must be compatible with the federation version.',
      }),
    ),
  },
  { ref: 'Federation', description: 'Represents a federation of multiple backend metastores.' },
)

export type Federation = Static<typeof FederationSchema>

export const HiveMetastoreVersionSchema = Type.Object(
  {
    isDefault: Type.Optional(
      Type.Boolean({
        description:
          'Whether version will be chosen by the server if a metastore service is created with a HiveMetastoreConfig that omits the version.',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'The semantic version of the Hive Metastore software.' }),
    ),
  },
  {
    ref: 'HiveMetastoreVersion',
    description: 'A specification of a supported version of the Hive Metastore software.',
  },
)

export type HiveMetastoreVersion = Static<typeof HiveMetastoreVersionSchema>

export const ListBackupsResponseSchema = Type.Object(
  {
    backups: Type.Optional(
      Type.Array(BackupSchema, { description: 'The backups of the specified service.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListBackupsResponse',
    description: 'Response message for DataprocMetastore.ListBackups.',
  },
)

export type ListBackupsResponse = Static<typeof ListBackupsResponseSchema>

export const ListFederationsResponseSchema = Type.Object(
  {
    federations: Type.Optional(
      Type.Array(FederationSchema, { description: 'The services in the specified location.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListFederationsResponse', description: 'Response message for ListFederations' },
)

export type ListFederationsResponse = Static<typeof ListFederationsResponseSchema>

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
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"} ',
      }),
    ),
    locationId: Type.Optional(
      Type.String({ description: 'The canonical id for this location. For example: "us-east1".' }),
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
          'Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"',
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

export const MetadataImportSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the metadata import was started.',
        readOnly: true,
      }),
    ),
    databaseDump: Type.Optional(DatabaseDumpSchema),
    description: Type.Optional(
      Type.String({ description: 'The description of the metadata import.' }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the metadata import finished.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The relative resource name of the metadata import, of the form:projects/{project_number}/locations/{location_id}/services/{service_id}/metadataImports/{metadata_import_id}.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('UPDATING'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The current state of the metadata import.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the metadata import was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'MetadataImport', description: 'A metastore resource that imports metadata.' },
)

export type MetadataImport = Static<typeof MetadataImportSchema>

export const ListMetadataImportsResponseSchema = Type.Object(
  {
    metadataImports: Type.Optional(
      Type.Array(MetadataImportSchema, { description: 'The imports in the specified service.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListMetadataImportsResponse',
    description: 'Response message for DataprocMetastore.ListMetadataImports.',
  },
)

export type ListMetadataImportsResponse = Static<typeof ListMetadataImportsResponseSchema>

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
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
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
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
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

export const ListServicesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    services: Type.Optional(
      Type.Array(ServiceSchema, { description: 'The services in the specified location.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListServicesResponse',
    description: 'Response message for DataprocMetastore.ListServices.',
  },
)

export type ListServicesResponse = Static<typeof ListServicesResponseSchema>

export const LocationMetadataSchema = Type.Object(
  {
    supportedHiveMetastoreVersions: Type.Optional(
      Type.Array(HiveMetastoreVersionSchema, {
        description:
          'The versions of Hive Metastore that can be used when creating a new metastore service in this location. The server guarantees that exactly one HiveMetastoreVersion in the list will set is_default.',
      }),
    ),
  },
  { ref: 'LocationMetadata', description: 'Metadata about the service in a location.' },
)

export type LocationMetadata = Static<typeof LocationMetadataSchema>

export const MoveTableToDatabaseRequestSchema = Type.Object(
  {
    dbName: Type.Optional(
      Type.String({ description: 'Required. The name of the database where the table resides.' }),
    ),
    destinationDbName: Type.Optional(
      Type.String({
        description: 'Required. The name of the database where the table should be moved.',
      }),
    ),
    tableName: Type.Optional(
      Type.String({ description: 'Required. The name of the table to be moved.' }),
    ),
  },
  {
    ref: 'MoveTableToDatabaseRequest',
    description: 'Request message for DataprocMetastore.MoveTableToDatabase.',
  },
)

export type MoveTableToDatabaseRequest = Static<typeof MoveTableToDatabaseRequestSchema>

export const MoveTableToDatabaseResponseSchema = Type.Object(
  {},
  {
    ref: 'MoveTableToDatabaseResponse',
    description: 'Response message for DataprocMetastore.MoveTableToDatabase.',
  },
)

export type MoveTableToDatabaseResponse = Static<typeof MoveTableToDatabaseResponseSchema>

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
          'Output only. Identifies whether the caller has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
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
  { ref: 'OperationMetadata', description: 'Represents the metadata of a long-running operation.' },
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
          'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const QueryMetadataRequestSchema = Type.Object(
  {
    query: Type.Optional(
      Type.String({
        description:
          'Required. A read-only SQL query to execute against the metadata database. The query cannot change or mutate the data.',
      }),
    ),
  },
  {
    ref: 'QueryMetadataRequest',
    description: 'Request message for DataprocMetastore.QueryMetadata.',
  },
)

export type QueryMetadataRequest = Static<typeof QueryMetadataRequestSchema>

export const QueryMetadataResponseSchema = Type.Object(
  {
    resultManifestUri: Type.Optional(
      Type.String({
        description:
          'The manifest URI is link to a JSON instance in Cloud Storage. This instance manifests immediately along with QueryMetadataResponse. The content of the URI is not retriable until the long-running operation query against the metadata finishes.',
      }),
    ),
  },
  {
    ref: 'QueryMetadataResponse',
    description: 'Response message for DataprocMetastore.QueryMetadata.',
  },
)

export type QueryMetadataResponse = Static<typeof QueryMetadataResponseSchema>

export const RemoveIamPolicyRequestSchema = Type.Object(
  {
    asynchronous: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Removes IAM policy attached to database or table asynchronously when it is set. The default is false.',
      }),
    ),
  },
  {
    ref: 'RemoveIamPolicyRequest',
    description: 'Request message for DataprocMetastore.RemoveIamPolicy.',
  },
)

export type RemoveIamPolicyRequest = Static<typeof RemoveIamPolicyRequestSchema>

export const RemoveIamPolicyResponseSchema = Type.Object(
  {
    success: Type.Optional(
      Type.Boolean({ description: 'True if the policy is successfully removed.' }),
    ),
  },
  {
    ref: 'RemoveIamPolicyResponse',
    description: 'Response message for DataprocMetastore.RemoveIamPolicy.',
  },
)

export type RemoveIamPolicyResponse = Static<typeof RemoveIamPolicyResponseSchema>

export const RestoreServiceRequestSchema = Type.Object(
  {
    backup: Type.Optional(
      Type.String({
        description:
          'Required. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
      }),
    ),
    restoreType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESTORE_TYPE_UNSPECIFIED'),
          Type.Literal('FULL'),
          Type.Literal('METADATA_ONLY'),
        ],
        {
          description: 'Optional. The type of restore. If unspecified, defaults to METADATA_ONLY.',
        },
      ),
    ),
  },
  { ref: 'RestoreServiceRequest', description: 'Request message for DataprocMetastore.Restore.' },
)

export type RestoreServiceRequest = Static<typeof RestoreServiceRequestSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for SetIamPolicy method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for TestIamPermissions method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for TestIamPermissions method.',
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
