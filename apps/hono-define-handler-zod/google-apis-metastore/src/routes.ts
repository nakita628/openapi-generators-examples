import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlterMetadataResourceLocationRequestSchema = z
  .object({
    locationUri: z
      .string()
      .meta({ description: 'Required. The new location URI for the metadata resource.' })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'Required. The relative metadata resource name in the following format.databases/{database_id} or databases/{database_id}/tables/{table_id} or databases/{database_id}/tables/{table_id}/partitions/{partition_id}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for DataprocMetastore.AlterMetadataResourceLocation.' })

export type AlterMetadataResourceLocationRequest = z.infer<
  typeof AlterMetadataResourceLocationRequestSchema
>

export const AlterMetadataResourceLocationResponseSchema = z
  .object({})
  .meta({ description: 'Response message for DataprocMetastore.AlterMetadataResourceLocation.' })

export type AlterMetadataResourceLocationResponse = z.infer<
  typeof AlterMetadataResourceLocationResponseSchema
>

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
          'Specifies a service that will be enabled for audit logging. For example, storage.googleapis.com, cloudsql.googleapis.com. allServices is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs.If there are AuditConfigs for both allServices and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted.Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts jose@example.com from DATA_READ logging, and aliya@example.com from DATA_WRITE logging.',
  })

export type AuditConfig = z.infer<typeof AuditConfigSchema>

export const ConsumerSchema = z
  .object({
    endpointUri: z
      .string()
      .meta({
        description: 'Output only. The URI of the endpoint used to access the metastore service.',
        readOnly: true,
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          "Immutable. The subnetwork of the customer project from which an IP address is reserved and used as the Dataproc Metastore service's endpoint. It is accessible to hosts in the subnet and to all hosts in a subnet in the same region and same network. There must be at least one IP address available in the subnet's primary range. The subnet is specified in the following form:projects/{project_number}/regions/{region_id}/subnetworks/{subnetwork_id}",
      })
      .exactOptional(),
  })
  .meta({ description: "Contains information of the customer's network configurations." })

export type Consumer = z.infer<typeof ConsumerSchema>

export const NetworkConfigSchema = z
  .object({
    consumers: z
      .array(ConsumerSchema)
      .meta({
        description:
          'Immutable. The consumer-side network configuration for the Dataproc Metastore instance.',
      })
      .exactOptional(),
    customRoutesEnabled: z
      .boolean()
      .meta({
        description:
          "Enables custom routes to be imported and exported for the Dataproc Metastore service's peered VPC network.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Network configuration for the Dataproc Metastore service.' })

export type NetworkConfig = z.infer<typeof NetworkConfigSchema>

export const AuxiliaryVersionConfigSchema = z
  .object({
    configOverrides: z
      .record(z.string(), z.string())
      .meta({
        description:
          "A mapping of Hive metastore configuration key-value pairs to apply to the auxiliary Hive metastore (configured in hive-site.xml) in addition to the primary version's overrides. If keys are present in both the auxiliary version's overrides and the primary version's overrides, the value from the auxiliary version's overrides takes precedence.",
      })
      .exactOptional(),
    networkConfig: NetworkConfigSchema.meta({
      description:
        'Output only. The network configuration contains the endpoint URI(s) of the auxiliary Hive metastore service.',
      readOnly: true,
    }).exactOptional(),
    version: z
      .string()
      .meta({
        description:
          "The Hive metastore version of the auxiliary service. It must be less than the primary Hive metastore service's version.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration information for the auxiliary service versions.' })

export type AuxiliaryVersionConfig = z.infer<typeof AuxiliaryVersionConfigSchema>

export const BackendMetastoreSchema = z
  .object({
    metastoreType: z
      .enum(['METASTORE_TYPE_UNSPECIFIED', 'DATAPLEX', 'BIGQUERY', 'DATAPROC_METASTORE'])
      .meta({ description: 'The type of the backend metastore.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The relative resource name of the metastore that is being federated. The formats of the relative resource names for the currently supported metastores are listed below: BigQuery projects/{project_id} Dataproc Metastore projects/{project_id}/locations/{location}/services/{service_id}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a backend metastore for the federation.' })

export type BackendMetastore = z.infer<typeof BackendMetastoreSchema>

export const EncryptionConfigSchema = z
  .object({
    kmsKey: z
      .string()
      .meta({
        description:
          'The fully qualified customer provided Cloud KMS key name to use for customer data encryption, in the following form:projects/{project_number}/locations/{location_id}/keyRings/{key_ring_id}/cryptoKeys/{crypto_key_id}.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encryption settings for the service.' })

export type EncryptionConfig = z.infer<typeof EncryptionConfigSchema>

export const SecretSchema = z
  .object({
    cloudSecret: z
      .string()
      .meta({
        description:
          'The relative resource name of a Secret Manager secret version, in the following form:projects/{project_number}/secrets/{secret_id}/versions/{version_id}.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A securely stored value.' })

export type Secret = z.infer<typeof SecretSchema>

export const KerberosConfigSchema = z
  .object({
    keytab: SecretSchema.meta({
      description:
        'A Kerberos keytab file that can be used to authenticate a service principal with a Kerberos Key Distribution Center (KDC).',
    }).exactOptional(),
    krb5ConfigGcsUri: z
      .string()
      .meta({
        description:
          'A Cloud Storage URI that specifies the path to a krb5.conf file. It is of the form gs://{bucket_name}/path/to/krb5.conf, although the file does not need to be named krb5.conf explicitly.',
      })
      .exactOptional(),
    principal: z
      .string()
      .meta({
        description:
          'A Kerberos principal that exists in the both the keytab the KDC to authenticate as. A typical principal is of the form primary/instance@REALM, but there is no exact format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration information for a Kerberos principal.' })

export type KerberosConfig = z.infer<typeof KerberosConfigSchema>

export const HiveMetastoreConfigSchema = z
  .object({
    auxiliaryVersions: z
      .record(z.string(), AuxiliaryVersionConfigSchema)
      .meta({
        description:
          "A mapping of Hive metastore version to the auxiliary version configuration. When specified, a secondary Hive metastore service is created along with the primary service. All auxiliary versions must be less than the service's primary version. The key is the auxiliary service name and it must match the regular expression a-z?. This means that the first character must be a lowercase letter, and all the following characters must be hyphens, lowercase letters, or digits, except the last character, which cannot be a hyphen.",
      })
      .exactOptional(),
    configOverrides: z
      .record(z.string(), z.string())
      .meta({
        description:
          "A mapping of Hive metastore configuration key-value pairs to apply to the Hive metastore (configured in hive-site.xml). The mappings override system defaults (some keys cannot be overridden). These overrides are also applied to auxiliary versions and can be further customized in the auxiliary version's AuxiliaryVersionConfig.",
      })
      .exactOptional(),
    endpointProtocol: z
      .enum(['ENDPOINT_PROTOCOL_UNSPECIFIED', 'THRIFT', 'GRPC'])
      .meta({
        description:
          'The protocol to use for the metastore service endpoint. If unspecified, defaults to THRIFT.',
      })
      .exactOptional(),
    kerberosConfig: KerberosConfigSchema.meta({
      description:
        "Information used to configure the Hive metastore service as a service principal in a Kerberos realm. To disable Kerberos, use the UpdateService method and specify this field's path (hive_metastore_config.kerberos_config) in the request's update_mask while omitting this field from the request's service.",
    }).exactOptional(),
    version: z
      .string()
      .meta({ description: 'Immutable. The Hive metastore schema version.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies configuration information specific to running Hive metastore software as the metastore service.',
  })

export type HiveMetastoreConfig = z.infer<typeof HiveMetastoreConfigSchema>

export const MaintenanceWindowSchema = z
  .object({
    dayOfWeek: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'The day of week, when the window starts.' })
      .exactOptional(),
    hourOfDay: z
      .int32()
      .meta({ description: 'The hour of day (0-23) when the window starts.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Maintenance window. This specifies when Dataproc Metastore may perform system maintenance operation to the service.',
  })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const DataCatalogConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Defines whether the metastore metadata should be synced to Data Catalog. The default value is to disable syncing metastore metadata to Data Catalog.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies how metastore metadata should be integrated with the Data Catalog service.',
  })

export type DataCatalogConfig = z.infer<typeof DataCatalogConfigSchema>

export const LakeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The Lake resource name. Example: projects/{project_number}/locations/{location_id}/lakes/{lake_id}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Lake resource' })

export type Lake = z.infer<typeof LakeSchema>

export const DataplexConfigSchema = z
  .object({
    lakeResources: z
      .record(z.string(), LakeSchema)
      .meta({
        description:
          'A reference to the Lake resources that this metastore service is attached to. The key is the lake resource name. Example: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies how metastore metadata should be integrated with the Dataplex service.',
  })

export type DataplexConfig = z.infer<typeof DataplexConfigSchema>

export const MetadataIntegrationSchema = z
  .object({
    dataCatalogConfig: DataCatalogConfigSchema.meta({
      description: 'The integration config for the Data Catalog service.',
    }).exactOptional(),
    dataplexConfig: DataplexConfigSchema.meta({
      description: 'The integration config for the Dataplex service.',
    }).exactOptional(),
  })
  .meta({
    description: 'Specifies how metastore metadata should be integrated with external services.',
  })

export type MetadataIntegration = z.infer<typeof MetadataIntegrationSchema>

export const MetadataExportSchema = z
  .object({
    databaseDumpType: z
      .enum(['TYPE_UNSPECIFIED', 'MYSQL', 'AVRO'])
      .meta({ description: 'Output only. The type of the database dump.', readOnly: true })
      .exactOptional(),
    destinationGcsUri: z
      .string()
      .meta({
        description:
          'Output only. A Cloud Storage URI of a folder that metadata are exported to, in the form of gs:////, where is automatically generated.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. The time when the export ended.', readOnly: true })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. The time when the export started.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
      .meta({ description: 'Output only. The current state of the export.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The details of a metadata export operation.' })

export type MetadataExport = z.infer<typeof MetadataExportSchema>

export const RestoreSchema = z
  .object({
    backup: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
        readOnly: true,
      })
      .exactOptional(),
    details: z
      .string()
      .meta({
        description:
          'Output only. The restore details containing the revision of the service to be restored to, in format of JSON.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. The time when the restore ended.', readOnly: true })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. The time when the restore started.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
      .meta({ description: 'Output only. The current state of the restore.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['RESTORE_TYPE_UNSPECIFIED', 'FULL', 'METADATA_ONLY'])
      .meta({ description: 'Output only. The type of restore.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The details of a metadata restore operation.' })

export type Restore = z.infer<typeof RestoreSchema>

export const MetadataManagementActivitySchema = z
  .object({
    metadataExports: z
      .array(MetadataExportSchema)
      .meta({
        description: 'Output only. The latest metadata exports of the metastore service.',
        readOnly: true,
      })
      .exactOptional(),
    restores: z
      .array(RestoreSchema)
      .meta({
        description: 'Output only. The latest restores of the metastore service.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The metadata management activities of the metastore service.' })

export type MetadataManagementActivity = z.infer<typeof MetadataManagementActivitySchema>

export const ScalingConfigSchema = z
  .object({
    instanceSize: z
      .enum(['INSTANCE_SIZE_UNSPECIFIED', 'EXTRA_SMALL', 'SMALL', 'MEDIUM', 'LARGE', 'EXTRA_LARGE'])
      .meta({
        description:
          'An enum of readable instance sizes, with each instance size mapping to a float value (e.g. InstanceSize.EXTRA_SMALL = scaling_factor(0.1))',
      })
      .exactOptional(),
    scalingFactor: z
      .float32()
      .meta({
        description:
          'Scaling factor, increments of 0.1 for values less than 1.0, and increments of 1.0 for values greater than 1.0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the scaling configuration of a metastore service.' })

export type ScalingConfig = z.infer<typeof ScalingConfigSchema>

export const TelemetryConfigSchema = z
  .object({
    logFormat: z
      .enum(['LOG_FORMAT_UNSPECIFIED', 'LEGACY', 'JSON'])
      .meta({ description: "The output format of the Dataproc Metastore service's logs." })
      .exactOptional(),
  })
  .meta({ description: 'Telemetry Configuration for the Dataproc Metastore service.' })

export type TelemetryConfig = z.infer<typeof TelemetryConfigSchema>

export const ServiceSchema = z
  .object({
    artifactGcsUri: z
      .string()
      .meta({
        description:
          'Output only. A Cloud Storage URI (starting with gs://) that specifies where artifacts related to the metastore service are stored.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the metastore service was created.',
        readOnly: true,
      })
      .exactOptional(),
    databaseType: z
      .enum(['DATABASE_TYPE_UNSPECIFIED', 'MYSQL', 'SPANNER'])
      .meta({
        description: 'Immutable. The database type that the Metastore service stores its data.',
      })
      .exactOptional(),
    encryptionConfig: EncryptionConfigSchema.meta({
      description:
        'Immutable. Information used to configure the Dataproc Metastore service to encrypt customer data at rest. Cannot be updated.',
    }).exactOptional(),
    endpointUri: z
      .string()
      .meta({
        description: 'Output only. The URI of the endpoint used to access the metastore service.',
        readOnly: true,
      })
      .exactOptional(),
    hiveMetastoreConfig: HiveMetastoreConfigSchema.meta({
      description:
        'Configuration information specific to running Hive metastore software as the metastore service.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'User-defined labels for the metastore service.' })
      .exactOptional(),
    maintenanceWindow: MaintenanceWindowSchema.meta({
      description:
        'The one hour maintenance window of the metastore service. This specifies when the service can be restarted for maintenance purposes in UTC time. Maintenance window is not needed for services with the SPANNER database type.',
    }).exactOptional(),
    metadataIntegration: MetadataIntegrationSchema.meta({
      description:
        'The setting that defines how metastore metadata should be integrated with external services and systems.',
    }).exactOptional(),
    metadataManagementActivity: MetadataManagementActivitySchema.meta({
      description: 'Output only. The metadata management activities of the metastore service.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The relative resource name of the metastore service, in the following format:projects/{project_number}/locations/{location_id}/services/{service_id}.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'Immutable. The relative resource name of the VPC network on which the instance can be accessed. It is specified in the following form:projects/{project_number}/global/networks/{network_id}.',
      })
      .exactOptional(),
    networkConfig: NetworkConfigSchema.meta({
      description:
        'The configuration specifying the network settings for the Dataproc Metastore service.',
    }).exactOptional(),
    port: z
      .int32()
      .meta({
        description: 'The TCP port at which the metastore service is reached. Default: 9083.',
      })
      .exactOptional(),
    releaseChannel: z
      .enum(['RELEASE_CHANNEL_UNSPECIFIED', 'CANARY', 'STABLE'])
      .meta({
        description:
          'Immutable. The release channel of the service. If unspecified, defaults to STABLE.',
      })
      .exactOptional(),
    scalingConfig: ScalingConfigSchema.meta({
      description: 'Scaling configuration of the metastore service.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'ACTIVE',
        'SUSPENDING',
        'SUSPENDED',
        'UPDATING',
        'DELETING',
        'ERROR',
      ])
      .meta({
        description: 'Output only. The current state of the metastore service.',
        readOnly: true,
      })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'Output only. Additional information about the current state of the metastore service, if available.',
        readOnly: true,
      })
      .exactOptional(),
    telemetryConfig: TelemetryConfigSchema.meta({
      description:
        'The configuration specifying telemetry settings for the Dataproc Metastore service. If unspecified defaults to JSON.',
    }).exactOptional(),
    tier: z
      .enum(['TIER_UNSPECIFIED', 'DEVELOPER', 'ENTERPRISE'])
      .meta({ description: 'The tier of the service.' })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. The globally unique resource identifier of the metastore service.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the metastore service was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A managed metastore service that serves metadata queries.' })

export type Service = z.infer<typeof ServiceSchema>

export const BackupSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the backup was started.', readOnly: true })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the backup.' }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time when the backup finished creating.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The relative resource name of the backup, in the following form:projects/{project_number}/locations/{location_id}/services/{service_id}/backups/{backup_id}',
      })
      .exactOptional(),
    restoringServices: z
      .array(z.string())
      .meta({
        description: 'Output only. Services that are restoring from the backup.',
        readOnly: true,
      })
      .exactOptional(),
    serviceRevision: ServiceSchema.meta({
      description: 'Output only. The revision of the service at the time of backup.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'DELETING', 'ACTIVE', 'FAILED', 'RESTORING'])
      .meta({ description: 'Output only. The current state of the backup.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The details of a backup resource.' })

export type Backup = z.infer<typeof BackupSchema>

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
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates members, or principals, with a role.' })

export type Binding = z.infer<typeof BindingSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const DatabaseDumpSchema = z
  .object({
    databaseType: z
      .enum(['DATABASE_TYPE_UNSPECIFIED', 'MYSQL'])
      .meta({ description: 'The type of the database.' })
      .exactOptional(),
    gcsUri: z
      .string()
      .meta({
        description:
          'A Cloud Storage object or folder URI that specifies the source from which to import metadata. It must begin with gs://.',
      })
      .exactOptional(),
    sourceDatabase: z
      .string()
      .meta({ description: 'The name of the source database.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'MYSQL', 'AVRO'])
      .meta({
        description: 'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A specification of the location of and metadata about a database dump from a relational database management system.',
  })

export type DatabaseDump = z.infer<typeof DatabaseDumpSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ExportMetadataRequestSchema = z
  .object({
    databaseDumpType: z
      .enum(['TYPE_UNSPECIFIED', 'MYSQL', 'AVRO'])
      .meta({
        description: 'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
      })
      .exactOptional(),
    destinationGcsFolder: z
      .string()
      .meta({
        description:
          'A Cloud Storage URI of a folder, in the format gs:///. A sub-folder containing exported files will be created below it.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for DataprocMetastore.ExportMetadata.' })

export type ExportMetadataRequest = z.infer<typeof ExportMetadataRequestSchema>

export const FederationSchema = z
  .object({
    backendMetastores: z
      .record(z.string(), BackendMetastoreSchema)
      .meta({
        description:
          'A map from BackendMetastore rank to BackendMetastores from which the federation service serves metadata at query time. The map key represents the order in which BackendMetastores should be evaluated to resolve database names at query time and should be greater than or equal to zero. A BackendMetastore with a lower number will be evaluated before a BackendMetastore with a higher number.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the metastore federation was created.',
        readOnly: true,
      })
      .exactOptional(),
    endpointUri: z
      .string()
      .meta({ description: 'Output only. The federation endpoint.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'User-defined labels for the metastore federation.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The relative resource name of the federation, of the form: projects/{project_number}/locations/{location_id}/federations/{federation_id}`.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'ERROR'])
      .meta({ description: 'Output only. The current state of the federation.', readOnly: true })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'Output only. Additional information about the current state of the metastore federation, if available.',
        readOnly: true,
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. The globally unique resource identifier of the metastore federation.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the metastore federation was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Immutable. The Apache Hive metastore version of the federation. All backend metastore versions must be compatible with the federation version.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a federation of multiple backend metastores.' })

export type Federation = z.infer<typeof FederationSchema>

export const HiveMetastoreVersionSchema = z
  .object({
    isDefault: z
      .boolean()
      .meta({
        description:
          'Whether version will be chosen by the server if a metastore service is created with a HiveMetastoreConfig that omits the version.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The semantic version of the Hive Metastore software.' })
      .exactOptional(),
  })
  .meta({ description: 'A specification of a supported version of the Hive Metastore software.' })

export type HiveMetastoreVersion = z.infer<typeof HiveMetastoreVersionSchema>

export const ListBackupsResponseSchema = z
  .object({
    backups: z
      .array(BackupSchema)
      .meta({ description: 'The backups of the specified service.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for DataprocMetastore.ListBackups.' })

export type ListBackupsResponse = z.infer<typeof ListBackupsResponseSchema>

export const ListFederationsResponseSchema = z
  .object({
    federations: z
      .array(FederationSchema)
      .meta({ description: 'The services in the specified location.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListFederations' })

export type ListFederationsResponse = z.infer<typeof ListFederationsResponseSchema>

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
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"} ',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: "us-east1".' })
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
          'Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"',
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

export const MetadataImportSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the metadata import was started.',
        readOnly: true,
      })
      .exactOptional(),
    databaseDump: DatabaseDumpSchema.meta({
      description: "Immutable. A database dump from a pre-existing metastore's database.",
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the metadata import.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time when the metadata import finished.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The relative resource name of the metadata import, of the form:projects/{project_number}/locations/{location_id}/services/{service_id}/metadataImports/{metadata_import_id}.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'UPDATING', 'FAILED'])
      .meta({
        description: 'Output only. The current state of the metadata import.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the metadata import was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A metastore resource that imports metadata.' })

export type MetadataImport = z.infer<typeof MetadataImportSchema>

export const ListMetadataImportsResponseSchema = z
  .object({
    metadataImports: z
      .array(MetadataImportSchema)
      .meta({ description: 'The imports in the specified service.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for DataprocMetastore.ListMetadataImports.' })

export type ListMetadataImportsResponse = z.infer<typeof ListMetadataImportsResponseSchema>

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
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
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
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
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

export const ListServicesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    services: z
      .array(ServiceSchema)
      .meta({ description: 'The services in the specified location.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for DataprocMetastore.ListServices.' })

export type ListServicesResponse = z.infer<typeof ListServicesResponseSchema>

export const LocationMetadataSchema = z
  .object({
    supportedHiveMetastoreVersions: z
      .array(HiveMetastoreVersionSchema)
      .meta({
        description:
          'The versions of Hive Metastore that can be used when creating a new metastore service in this location. The server guarantees that exactly one HiveMetastoreVersion in the list will set is_default.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about the service in a location.' })

export type LocationMetadata = z.infer<typeof LocationMetadataSchema>

export const MoveTableToDatabaseRequestSchema = z
  .object({
    dbName: z
      .string()
      .meta({ description: 'Required. The name of the database where the table resides.' })
      .exactOptional(),
    destinationDbName: z
      .string()
      .meta({ description: 'Required. The name of the database where the table should be moved.' })
      .exactOptional(),
    tableName: z
      .string()
      .meta({ description: 'Required. The name of the table to be moved.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for DataprocMetastore.MoveTableToDatabase.' })

export type MoveTableToDatabaseRequest = z.infer<typeof MoveTableToDatabaseRequestSchema>

export const MoveTableToDatabaseResponseSchema = z
  .object({})
  .meta({ description: 'Response message for DataprocMetastore.MoveTableToDatabase.' })

export type MoveTableToDatabaseResponse = z.infer<typeof MoveTableToDatabaseResponseSchema>

export const OperationMetadataSchema = z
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
          'Output only. Identifies whether the caller has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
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
  .meta({ description: 'Represents the metadata of a long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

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
          'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const QueryMetadataRequestSchema = z
  .object({
    query: z
      .string()
      .meta({
        description:
          'Required. A read-only SQL query to execute against the metadata database. The query cannot change or mutate the data.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for DataprocMetastore.QueryMetadata.' })

export type QueryMetadataRequest = z.infer<typeof QueryMetadataRequestSchema>

export const QueryMetadataResponseSchema = z
  .object({
    resultManifestUri: z
      .string()
      .meta({
        description:
          'The manifest URI is link to a JSON instance in Cloud Storage. This instance manifests immediately along with QueryMetadataResponse. The content of the URI is not retriable until the long-running operation query against the metadata finishes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for DataprocMetastore.QueryMetadata.' })

export type QueryMetadataResponse = z.infer<typeof QueryMetadataResponseSchema>

export const RemoveIamPolicyRequestSchema = z
  .object({
    asynchronous: z
      .boolean()
      .meta({
        description:
          'Optional. Removes IAM policy attached to database or table asynchronously when it is set. The default is false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for DataprocMetastore.RemoveIamPolicy.' })

export type RemoveIamPolicyRequest = z.infer<typeof RemoveIamPolicyRequestSchema>

export const RemoveIamPolicyResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ description: 'True if the policy is successfully removed.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for DataprocMetastore.RemoveIamPolicy.' })

export type RemoveIamPolicyResponse = z.infer<typeof RemoveIamPolicyResponseSchema>

export const RestoreServiceRequestSchema = z
  .object({
    backup: z
      .string()
      .meta({
        description:
          'Required. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
      })
      .exactOptional(),
    restoreType: z
      .enum(['RESTORE_TYPE_UNSPECIFIED', 'FULL', 'METADATA_ONLY'])
      .meta({
        description: 'Optional. The type of restore. If unspecified, defaults to METADATA_ONLY.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for DataprocMetastore.Restore.' })

export type RestoreServiceRequest = z.infer<typeof RestoreServiceRequestSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SetIamPolicy method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for TestIamPermissions method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for TestIamPermissions method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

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

export const getV1betaNameHandler = defineHandler({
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
  response: MetadataImportSchema,
})

export const deleteV1betaNameHandler = defineHandler({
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
  }),
  response: OperationSchema,
})

export const patchV1betaNameHandler = defineHandler({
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
  json: MetadataImportSchema,
  response: OperationSchema,
})

export const getV1betaNameLocationsHandler = defineHandler({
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

export const getV1betaNameOperationsHandler = defineHandler({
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

export const postV1betaNameCancelHandler = defineHandler({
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

export const getV1betaParentBackupsHandler = defineHandler({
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
  response: ListBackupsResponseSchema,
})

export const postV1betaParentBackupsHandler = defineHandler({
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
    backupId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: BackupSchema,
  response: OperationSchema,
})

export const getV1betaParentFederationsHandler = defineHandler({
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
  response: ListFederationsResponseSchema,
})

export const postV1betaParentFederationsHandler = defineHandler({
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
    federationId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: FederationSchema,
  response: OperationSchema,
})

export const getV1betaParentMetadataImportsHandler = defineHandler({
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
  response: ListMetadataImportsResponseSchema,
})

export const postV1betaParentMetadataImportsHandler = defineHandler({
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
    metadataImportId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: MetadataImportSchema,
  response: OperationSchema,
})

export const getV1betaParentServicesHandler = defineHandler({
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
  response: ListServicesResponseSchema,
})

export const postV1betaParentServicesHandler = defineHandler({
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
    requestId: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
  }),
  json: ServiceSchema,
  response: OperationSchema,
})

export const getV1betaResourceGetIamPolicyHandler = defineHandler({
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

export const postV1betaResourceRemoveIamPolicyHandler = defineHandler({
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
  json: RemoveIamPolicyRequestSchema,
  response: RemoveIamPolicyResponseSchema,
})

export const postV1betaResourceSetIamPolicyHandler = defineHandler({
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

export const postV1betaResourceTestIamPermissionsHandler = defineHandler({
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

export const postV1betaServiceAlterLocationHandler = defineHandler({
  param: z.object({ service: z.string() }),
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
  json: AlterMetadataResourceLocationRequestSchema,
  response: OperationSchema,
})

export const postV1betaServiceExportMetadataHandler = defineHandler({
  param: z.object({ service: z.string() }),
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
  json: ExportMetadataRequestSchema,
  response: OperationSchema,
})

export const postV1betaServiceMoveTableToDatabaseHandler = defineHandler({
  param: z.object({ service: z.string() }),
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
  json: MoveTableToDatabaseRequestSchema,
  response: OperationSchema,
})

export const postV1betaServiceQueryMetadataHandler = defineHandler({
  param: z.object({ service: z.string() }),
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
  json: QueryMetadataRequestSchema,
  response: OperationSchema,
})

export const postV1betaServiceRestoreHandler = defineHandler({
  param: z.object({ service: z.string() }),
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
  json: RestoreServiceRequestSchema,
  response: OperationSchema,
})
