import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema = Schema.Struct({
  asset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of one of the assets with failing security policy application. Populated for a lake or zone resource only.',
    }),
  ),
}).annotate({
  description:
    'Failed to apply security policy to the managed resource(s) under a lake, zone or an asset. For a lake or zone resource, one or more underlying assets has a failure applying security policy to the associated managed resource.',
})

export type GoogleCloudDataplexV1ActionFailedSecurityPolicyApply = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema
>

export const GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema = Schema.Struct({
  existingSchema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The existing and expected schema of the table. The schema is provided as a JSON formatted structure listing columns and data types.',
    }),
  ),
  newSchema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The new and incompatible schema within the table. The schema is provided as a JSON formatted structured listing columns and data types.',
    }),
  ),
  sampledDataLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of data locations sampled and used for format/schema inference.',
    }),
  ),
  schemaChange: Schema.optionalKey(
    Schema.Literals(['SCHEMA_CHANGE_UNSPECIFIED', 'INCOMPATIBLE', 'MODIFIED']).annotate({
      description: 'Whether the action relates to a schema that is incompatible or modified.',
    }),
  ),
  table: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the table containing invalid data.' }),
  ),
}).annotate({ description: 'Action details for incompatible schemas detected by discovery.' })

export type GoogleCloudDataplexV1ActionIncompatibleDataSchema = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataFormatSchema = Schema.Struct({
  expectedFormat: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expected data format of the entity.' }),
  ),
  newFormat: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new unexpected data format within the entity.' }),
  ),
  sampledDataLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of data locations sampled and used for format/schema inference.',
    }),
  ),
}).annotate({
  description: 'Action details for invalid or unsupported data files detected by discovery.',
})

export type GoogleCloudDataplexV1ActionInvalidDataFormat = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionInvalidDataFormatSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema = Schema.Struct({}).annotate({
  description: 'Action details for invalid data arrangement.',
})

export type GoogleCloudDataplexV1ActionInvalidDataOrganization = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataPartitionSchema = Schema.Struct({
  expectedStructure: Schema.optionalKey(
    Schema.Literals([
      'PARTITION_STRUCTURE_UNSPECIFIED',
      'CONSISTENT_KEYS',
      'HIVE_STYLE_KEYS',
    ]).annotate({ description: 'The issue type of InvalidDataPartition.' }),
  ),
}).annotate({
  description: 'Action details for invalid or unsupported partitions detected by discovery.',
})

export type GoogleCloudDataplexV1ActionInvalidDataPartition = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionInvalidDataPartitionSchema
>

export const GoogleCloudDataplexV1ActionMissingDataSchema = Schema.Struct({}).annotate({
  description: 'Action details for absence of data detected by discovery.',
})

export type GoogleCloudDataplexV1ActionMissingData = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionMissingDataSchema
>

export const GoogleCloudDataplexV1ActionMissingResourceSchema = Schema.Struct({}).annotate({
  description: 'Action details for resource references in assets that cannot be located.',
})

export type GoogleCloudDataplexV1ActionMissingResource = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionMissingResourceSchema
>

export const GoogleCloudDataplexV1ActionUnauthorizedResourceSchema = Schema.Struct({}).annotate({
  description:
    'Action details for unauthorized resource issues raised to indicate that the service account associated with the lake instance is not authorized to access or manage the resource associated with an asset.',
})

export type GoogleCloudDataplexV1ActionUnauthorizedResource = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionUnauthorizedResourceSchema
>

export const GoogleCloudDataplexV1ActionSchema = Schema.Struct({
  asset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
      readOnly: true,
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'CATEGORY_UNSPECIFIED',
      'RESOURCE_MANAGEMENT',
      'SECURITY_POLICY',
      'DATA_DISCOVERY',
    ]).annotate({ description: 'The category of issue associated with the action.' }),
  ),
  dataLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).',
    }),
  ),
  detectTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time that the issue was detected.' }),
  ),
  failedSecurityPolicyApply: Schema.optionalKey(
    GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema.annotate({
      description: 'Details for issues related to applying security policy.',
    }),
  ),
  incompatibleDataSchema: Schema.optionalKey(
    GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema.annotate({
      description: 'Details for issues related to incompatible schemas detected within data.',
    }),
  ),
  invalidDataFormat: Schema.optionalKey(
    GoogleCloudDataplexV1ActionInvalidDataFormatSchema.annotate({
      description: 'Details for issues related to invalid or unsupported data formats.',
    }),
  ),
  invalidDataOrganization: Schema.optionalKey(
    GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema.annotate({
      description: 'Details for issues related to invalid data arrangement.',
    }),
  ),
  invalidDataPartition: Schema.optionalKey(
    GoogleCloudDataplexV1ActionInvalidDataPartitionSchema.annotate({
      description: 'Details for issues related to invalid or unsupported data partition structure.',
    }),
  ),
  issue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed description of the issue requiring action.' }),
  ),
  lake: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
      readOnly: true,
    }),
  ),
  missingData: Schema.optionalKey(
    GoogleCloudDataplexV1ActionMissingDataSchema.annotate({
      description: 'Details for issues related to absence of data within managed resources.',
    }),
  ),
  missingResource: Schema.optionalKey(
    GoogleCloudDataplexV1ActionMissingResourceSchema.annotate({
      description: 'Details for issues related to absence of a managed resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the action, of the form: projects/{project}/locations/{location}/lakes/{lake}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/assets/{asset}/actions/{action}.',
      readOnly: true,
    }),
  ),
  unauthorizedResource: Schema.optionalKey(
    GoogleCloudDataplexV1ActionUnauthorizedResourceSchema.annotate({
      description: 'Details for issues related to lack of permissions to access data resources.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Action represents an issue requiring administrator action for resolution.',
})

export type GoogleCloudDataplexV1Action = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ActionSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema = Schema.Struct({
  delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional. The delimiter being used to separate values. This defaults to ','.",
    }),
  ),
  disableTypeInference: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The character encoding of the data. The default is UTF-8.',
    }),
  ),
  headerRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
    }),
  ),
}).annotate({ description: 'Describe CSV and similar semi-structured data formats.' })

export type GoogleCloudDataplexV1AssetDiscoverySpecCsvOptions = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema = Schema.Struct({
  disableTypeInference: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The character encoding of the data. The default is UTF-8.',
    }),
  ),
}).annotate({ description: 'Describe JSON data format.' })

export type GoogleCloudDataplexV1AssetDiscoverySpecJsonOptions = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecSchema = Schema.Struct({
  csvOptions: Schema.optionalKey(
    GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema.annotate({
      description: 'Optional. Configuration for CSV data.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Optional. Whether discovery is enabled.' }),
  ),
  excludePatterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
    }),
  ),
  includePatterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
    }),
  ),
  jsonOptions: Schema.optionalKey(
    GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema.annotate({
      description: 'Optional. Configuration for Json data.',
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
    }),
  ),
}).annotate({
  description: 'Settings to manage the metadata discovery and publishing for an asset.',
})

export type GoogleCloudDataplexV1AssetDiscoverySpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecSchema
>

export const GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema = Schema.Struct({
  dataItems: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The count of data items within the referenced resource.',
    }),
  ),
  dataSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of stored data bytes within the referenced resource.',
    }),
  ),
  filesets: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The count of fileset entities within the referenced resource.',
    }),
  ),
  tables: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The count of table entities within the referenced resource.',
    }),
  ),
}).annotate({ description: 'The aggregated data statistics for the asset reported by discovery.' })

export type GoogleCloudDataplexV1AssetDiscoveryStatusStats = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema
>

export const GoogleCloudDataplexV1AssetDiscoveryStatusSchema = Schema.Struct({
  lastRunDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The duration of the last discovery run.' }),
  ),
  lastRunTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The start time of the last discovery run.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information about the current state.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'SCHEDULED',
      'IN_PROGRESS',
      'PAUSED',
      'DISABLED',
    ]).annotate({ description: 'The current status of the discovery feature.' }),
  ),
  stats: Schema.optionalKey(
    GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema.annotate({
      description: 'Data Stats of the asset reported by discovery.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last update time of the status.' }),
  ),
}).annotate({ description: 'Status of discovery for an asset.' })

export type GoogleCloudDataplexV1AssetDiscoveryStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusSchema
>

export const GoogleCloudDataplexV1AssetResourceSpecSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Relative name of the cloud resource that contains the data that is being managed within a lake. For example: projects/{project_number}/buckets/{bucket_id} projects/{project_number}/datasets/{dataset_id}',
    }),
  ),
  readAccessMode: Schema.optionalKey(
    Schema.Literals(['ACCESS_MODE_UNSPECIFIED', 'DIRECT', 'MANAGED']).annotate({
      description:
        'Optional. Determines how read permissions are handled for each asset and their associated tables. Only available to storage buckets assets.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'STORAGE_BUCKET', 'BIGQUERY_DATASET']).annotate({
      description: 'Required. Immutable. Type of resource.',
    }),
  ),
}).annotate({ description: 'Identifies the cloud resource that is referenced by this asset.' })

export type GoogleCloudDataplexV1AssetResourceSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetResourceSpecSchema
>

export const GoogleCloudDataplexV1AssetResourceStatusSchema = Schema.Struct({
  managedAccessIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Service account associated with the BigQuery Connection.',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information about the current state.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'READY', 'ERROR']).annotate({
      description: 'The current state of the managed resource.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last update time of the status.' }),
  ),
}).annotate({ description: 'Status of the resource referenced by an asset.' })

export type GoogleCloudDataplexV1AssetResourceStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetResourceStatusSchema
>

export const GoogleCloudDataplexV1AssetSecurityStatusSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information about the current state.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'READY', 'APPLYING', 'ERROR']).annotate({
      description: 'The current state of the security policy applied to the attached resource.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last update time of the status.' }),
  ),
}).annotate({
  description:
    'Security policy status of the asset. Data security policy, i.e., readers, writers & owners, should be specified in the lake/zone/asset IAM policy.',
})

export type GoogleCloudDataplexV1AssetSecurityStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetSecurityStatusSchema
>

export const GoogleCloudDataplexV1AssetSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the asset was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the asset.' }),
  ),
  discoverySpec: Schema.optionalKey(
    GoogleCloudDataplexV1AssetDiscoverySpecSchema.annotate({
      description:
        'Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.',
    }),
  ),
  discoveryStatus: Schema.optionalKey(
    GoogleCloudDataplexV1AssetDiscoveryStatusSchema.annotate({
      description:
        'Output only. Status of the discovery feature applied to data referenced by this asset.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. User friendly display name.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User defined labels for the asset.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
      readOnly: true,
    }),
  ),
  resourceSpec: Schema.optionalKey(
    GoogleCloudDataplexV1AssetResourceSpecSchema.annotate({
      description: 'Required. Specification of the resource that is referenced by this asset.',
    }),
  ),
  resourceStatus: Schema.optionalKey(
    GoogleCloudDataplexV1AssetResourceStatusSchema.annotate({
      description: 'Output only. Status of the resource referenced by this asset.',
      readOnly: true,
    }),
  ),
  securityStatus: Schema.optionalKey(
    GoogleCloudDataplexV1AssetSecurityStatusSchema.annotate({
      description:
        'Output only. Status of the security policy applied to resource referenced by this asset.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'CREATING',
      'DELETING',
      'ACTION_REQUIRED',
    ]).annotate({ description: 'Output only. Current state of the asset.', readOnly: true }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the asset was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'An asset represents a cloud resource that is being managed within a lake as a member of a zone.',
})

export type GoogleCloudDataplexV1Asset = Schema.Schema.Type<typeof GoogleCloudDataplexV1AssetSchema>

export const GoogleCloudDataplexV1AssetStatusSchema = Schema.Struct({
  activeAssets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of active assets.' }),
  ),
  securityPolicyApplyingAssets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of assets that are in process of updating the security policy on attached resources.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last update time of the status.' }),
  ),
}).annotate({ description: 'Aggregated status of the underlying assets of a lake or zone.' })

export type GoogleCloudDataplexV1AssetStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1AssetStatusSchema
>

export const GoogleCloudDataplexV1CancelJobRequestSchema = Schema.Struct({}).annotate({
  description: 'Cancel task jobs.',
})

export type GoogleCloudDataplexV1CancelJobRequest = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1CancelJobRequestSchema
>

export const GoogleCloudDataplexV1ContentNotebookSchema = Schema.Struct({
  kernelType: Schema.optionalKey(
    Schema.Literals(['KERNEL_TYPE_UNSPECIFIED', 'PYTHON3']).annotate({
      description: 'Required. Kernel Type of the notebook.',
    }),
  ),
}).annotate({ description: 'Configuration for Notebook content.' })

export type GoogleCloudDataplexV1ContentNotebook = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ContentNotebookSchema
>

export const GoogleCloudDataplexV1ContentSqlScriptSchema = Schema.Struct({
  engine: Schema.optionalKey(
    Schema.Literals(['QUERY_ENGINE_UNSPECIFIED', 'SPARK']).annotate({
      description: 'Required. Query Engine to be used for the Sql Query.',
    }),
  ),
}).annotate({ description: 'Configuration for the Sql Script content.' })

export type GoogleCloudDataplexV1ContentSqlScript = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ContentSqlScriptSchema
>

export const GoogleCloudDataplexV1ContentSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Content creation time.', readOnly: true }),
  ),
  dataText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Content data in string format.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the content.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User defined labels for the content.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
      readOnly: true,
    }),
  ),
  notebook: Schema.optionalKey(
    GoogleCloudDataplexV1ContentNotebookSchema.annotate({
      description: 'Notebook related configurations.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
    }),
  ),
  sqlScript: Schema.optionalKey(
    GoogleCloudDataplexV1ContentSqlScriptSchema.annotate({
      description: 'Sql Script related configurations.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the content was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Content represents a user-visible notebook or a sql script' })

export type GoogleCloudDataplexV1Content = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ContentSchema
>

export const GoogleCloudDataplexV1DataAccessSpecSchema = Schema.Struct({
  readers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on data stored within resources.',
    }),
  ),
}).annotate({
  description:
    'DataAccessSpec holds the access control configuration to be enforced on data stored within resources (eg: rows, columns in BigQuery Tables). When associated with data, the data is only accessible to principals explicitly granted access through the DataAccessSpec. Principals with access to the containing resource are not implicitly granted access.',
})

export type GoogleCloudDataplexV1DataAccessSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataAccessSpecSchema
>

export const GoogleCloudDataplexV1ResourceAccessSpecSchema = Schema.Struct({
  owners: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. The set of principals to be granted owner role on the resource.',
    }),
  ),
  readers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on the resource.',
    }),
  ),
  writers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. The set of principals to be granted writer role on the resource.',
    }),
  ),
}).annotate({
  description:
    'ResourceAccessSpec holds the access control configuration to be enforced on the resources, for example, Cloud Storage bucket, BigQuery dataset, BigQuery table.',
})

export type GoogleCloudDataplexV1ResourceAccessSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ResourceAccessSpecSchema
>

export const GoogleCloudDataplexV1DataAttributeSchema = Schema.Struct({
  attributeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of child attributes present for this attribute.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the DataAttribute was created.',
      readOnly: true,
    }),
  ),
  dataAccessSpec: Schema.optionalKey(
    GoogleCloudDataplexV1DataAccessSpecSchema.annotate({
      description:
        'Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the DataAttribute.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. User friendly display name.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User-defined labels for the DataAttribute.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the dataAttribute, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}.',
      readOnly: true,
    }),
  ),
  parentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4',
    }),
  ),
  resourceAccessSpec: Schema.optionalKey(
    GoogleCloudDataplexV1ResourceAccessSpecSchema.annotate({
      description:
        'Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table).',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the DataAttribute was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Denotes one dataAttribute in a dataTaxonomy, for example, PII. DataAttribute resources can be defined in a hierarchy. A single dataAttribute resource can contain specs of multiple types PII - ResourceAccessSpec : - readers :foo@bar.com - DataAccessSpec : - readers :bar@foo.com ',
})

export type GoogleCloudDataplexV1DataAttribute = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataAttributeSchema
>

export const GoogleCloudDataplexV1DataAttributeBindingPathSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. List of attributes to be associated with the path of the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The name identifier of the path. Nested columns should be of the form: 'address.city'.",
    }),
  ),
}).annotate({
  description:
    'Represents a subresource of the given resource, and associated bindings with it. Currently supported subresources are column and partition schema fields within a table.',
})

export type GoogleCloudDataplexV1DataAttributeBindingPath = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataAttributeBindingPathSchema
>

export const GoogleCloudDataplexV1DataAttributeBindingSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the DataAttributeBinding was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the DataAttributeBinding.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. User friendly display name.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User-defined labels for the DataAttributeBinding.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the Data Attribute Binding, of the form: projects/{project_number}/locations/{location}/dataAttributeBindings/{data_attribute_binding_id}',
      readOnly: true,
    }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataAttributeBindingPathSchema).annotate({
      description:
        'Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the DataAttributeBinding was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "DataAttributeBinding represents binding of attributes to resources. Eg: Bind 'CustomerInfo' entity with 'PII' attribute.",
})

export type GoogleCloudDataplexV1DataAttributeBinding = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataAttributeBindingSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema =
  Schema.Struct({
    average: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
      }),
    ),
    max: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
      }),
    ),
    min: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
      }),
    ),
    quartiles: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description:
          'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
      }),
    ),
    standardDeviation: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
      }),
    ),
  }).annotate({ description: 'The profile information for a double type field.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfo =
  Schema.Schema.Type<
    typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema
  >

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema =
  Schema.Struct({
    average: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
      }),
    ),
    max: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
      }),
    ),
    min: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
      }),
    ),
    quartiles: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
      }),
    ),
    standardDeviation: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
      }),
    ),
  }).annotate({ description: 'The profile information for an integer type field.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfo =
  Schema.Schema.Type<
    typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema
  >

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema =
  Schema.Struct({
    averageLength: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Average length of non-null values in the scanned data.',
      }),
    ),
    maxLength: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Maximum length of non-null values in the scanned data.',
      }),
    ),
    minLength: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum length of non-null values in the scanned data.',
      }),
    ),
  }).annotate({ description: 'The profile information for a string type field.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfo =
  Schema.Schema.Type<
    typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema
  >

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema =
  Schema.Struct({
    count: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Count of the corresponding value in the scanned data.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'String value of a top N non-null value.' }),
    ),
  }).annotate({ description: 'Top N non-null values in the scanned data.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValue =
  Schema.Schema.Type<
    typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema
  >

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema = Schema.Struct({
  distinctRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Ratio of rows with distinct values against total scanned rows. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
    }),
  ),
  doubleProfile: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema.annotate({
      description: 'Double type field information.',
    }),
  ),
  integerProfile: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema.annotate({
      description: 'Integer type field information.',
    }),
  ),
  nullRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Ratio of rows with null value against total scanned rows.',
    }),
  ),
  stringProfile: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema.annotate({
      description: 'String type field information.',
    }),
  ),
  topNValues: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema,
    ).annotate({
      description:
        'The list of top N non-null values and number of times they occur in the scanned data. N is 10 or equal to the number of distinct values in the field, whichever is smaller. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
    }),
  ),
}).annotate({ description: 'The profile information for each field type.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfo = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The mode of the field. Possible values include: REQUIRED, if it is a required field. NULLABLE, if it is an optional field. REPEATED, if it is a repeated field.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the field.' })),
  profile: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema.annotate({
      description: 'Profile information for the corresponding field.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The data type retrieved from the schema of the data source. For instance, for a BigQuery native table, it is the BigQuery Table Schema (https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#tablefieldschema). For a Dataplex Entity, it is the Entity Schema (https://cloud.google.com/dataplex/docs/reference/rpc/google.cloud.dataplex.v1#type_3).',
    }),
  ),
}).annotate({ description: 'A field within a table.' })

export type GoogleCloudDataplexV1DataProfileResultProfileField = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataProfileResultProfileFieldSchema).annotate({
      description: 'List of fields with structural and profile information for each field.',
    }),
  ),
}).annotate({
  description: 'Contains name, type, mode and field type specific profile information.',
})

export type GoogleCloudDataplexV1DataProfileResultProfile = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataProfileResultProfileSchema
>

export const GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value that marks the end of the range.' }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field that contains values which monotonically increases over time (e.g. a timestamp column).',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value that marks the start of the range.' }),
  ),
}).annotate({ description: 'A data range denoted by a pair of start/end values of a field.' })

export type GoogleCloudDataplexV1ScannedDataIncrementalField = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema
>

export const GoogleCloudDataplexV1ScannedDataSchema = Schema.Struct({
  incrementalField: Schema.optionalKey(
    GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema.annotate({
      description: 'The range denoted by values of an incremental field',
    }),
  ),
}).annotate({ description: 'The data scanned during processing (e.g. in incremental DataScan)' })

export type GoogleCloudDataplexV1ScannedData = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ScannedDataSchema
>

export const GoogleCloudDataplexV1DataProfileResultSchema = Schema.Struct({
  profile: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileResultProfileSchema.annotate({
      description: 'The profile information per field.',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The count of rows scanned.' }),
  ),
  scannedData: Schema.optionalKey(
    GoogleCloudDataplexV1ScannedDataSchema.annotate({
      description: 'The data scanned for this result.',
    }),
  ),
}).annotate({
  description:
    'DataProfileResult defines the output of DataProfileScan. Each field of the table will have field type specific profile result.',
})

export type GoogleCloudDataplexV1DataProfileResult = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataProfileResultSchema
>

export const GoogleCloudDataplexV1DataProfileSpecSchema = Schema.Struct({}).annotate({
  description: 'DataProfileScan related setting.',
})

export type GoogleCloudDataplexV1DataProfileSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataProfileSpecSchema
>

export const GoogleCloudDataplexV1DataQualityDimensionResultSchema = Schema.Struct({
  passed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the dimension passed or failed.' }),
  ),
}).annotate({
  description:
    'DataQualityDimensionResult provides a more detailed, per-dimension view of the results.',
})

export type GoogleCloudDataplexV1DataQualityDimensionResult = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityDimensionResultSchema
>

export const GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema = Schema.Struct(
  {},
).annotate({ description: 'Evaluates whether each column value is null.' })

export type GoogleCloudDataplexV1DataQualityRuleNonNullExpectation = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The maximum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The minimum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
    }),
  ),
  strictMaxEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Whether each value needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
    }),
  ),
  strictMinEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Whether each value needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
    }),
  ),
}).annotate({ description: 'Evaluates whether each column value lies between a specified range.' })

export type GoogleCloudDataplexV1DataQualityRuleRangeExpectation = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema = Schema.Struct({
  regex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A regular expression the column value is expected to match.',
    }),
  ),
}).annotate({ description: 'Evaluates whether each column value matches a specified regex.' })

export type GoogleCloudDataplexV1DataQualityRuleRegexExpectation = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema = Schema.Struct({
  sqlExpression: Schema.optionalKey(Schema.String.annotate({ description: 'The SQL expression.' })),
}).annotate({
  description:
    'Evaluates whether each row passes the specified condition.The SQL expression needs to use BigQuery standard SQL syntax and should produce a boolean value per row as the result.Example: col1 >= 0 AND col2 < 10',
})

export type GoogleCloudDataplexV1DataQualityRuleRowConditionExpectation = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Expected values for the column value.' }),
  ),
}).annotate({ description: 'Evaluates whether each column value is contained by a specified set.' })

export type GoogleCloudDataplexV1DataQualityRuleSetExpectation = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
    }),
  ),
  statistic: Schema.optionalKey(
    Schema.Literals(['STATISTIC_UNDEFINED', 'MEAN', 'MIN', 'MAX']).annotate({
      description: 'The aggregate metric to evaluate.',
    }),
  ),
  strictMaxEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether column statistic needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
    }),
  ),
  strictMinEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether column statistic needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
    }),
  ),
}).annotate({
  description: 'Evaluates whether the column aggregate statistic lies between a specified range.',
})

export type GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectation = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema = Schema.Struct({
  sqlExpression: Schema.optionalKey(Schema.String.annotate({ description: 'The SQL expression.' })),
}).annotate({
  description:
    'Evaluates whether the provided expression is true.The SQL expression needs to use BigQuery standard SQL syntax and should produce a scalar boolean result.Example: MIN(col1) >= 0',
})

export type GoogleCloudDataplexV1DataQualityRuleTableConditionExpectation = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema = Schema.Struct(
  {},
).annotate({ description: 'Evaluates whether the column has duplicates.' })

export type GoogleCloudDataplexV1DataQualityRuleUniquenessExpectation = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The unnested column which this rule is evaluated against.',
    }),
  ),
  dimension: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The dimension a rule belongs to. Results are also aggregated at the dimension level. Supported dimensions are "COMPLETENESS", "ACCURACY", "CONSISTENCY", "VALIDITY", "UNIQUENESS", "INTEGRITY"',
    }),
  ),
  ignoreNull: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Rows with null values will automatically fail a rule, unless ignore_null is true. In that case, such null rows are trivially considered passing.Only applicable to ColumnMap rules.',
    }),
  ),
  nonNullExpectation: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema.annotate({
      description: 'ColumnMap rule which evaluates whether each column value is null.',
    }),
  ),
  rangeExpectation: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema.annotate({
      description:
        'ColumnMap rule which evaluates whether each column value lies between a specified range.',
    }),
  ),
  regexExpectation: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema.annotate({
      description:
        'ColumnMap rule which evaluates whether each column value matches a specified regex.',
    }),
  ),
  rowConditionExpectation: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema.annotate({
      description: 'Table rule which evaluates whether each row passes the specified condition.',
    }),
  ),
  setExpectation: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema.annotate({
      description:
        'ColumnMap rule which evaluates whether each column value is contained by a specified set.',
    }),
  ),
  statisticRangeExpectation: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema.annotate({
      description:
        'ColumnAggregate rule which evaluates whether the column aggregate statistic lies between a specified range.',
    }),
  ),
  tableConditionExpectation: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema.annotate({
      description: 'Table rule which evaluates whether the provided expression is true.',
    }),
  ),
  threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. The minimum ratio of passing_rows / total_rows required to pass this rule, with a range of 0.0, 1.0.0 indicates default value (i.e. 1.0).',
    }),
  ),
  uniquenessExpectation: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema.annotate({
      description: 'ColumnAggregate rule which evaluates whether the column has duplicates.',
    }),
  ),
}).annotate({ description: 'A rule captures data quality intent about a data source.' })

export type GoogleCloudDataplexV1DataQualityRule = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleSchema
>

export const GoogleCloudDataplexV1DataQualityRuleResultSchema = Schema.Struct({
  evaluatedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of rows a rule was evaluated against. This field is only valid for ColumnMap type rules.Evaluated count can be configured to either include all rows (default) - with null rows automatically failing rule evaluation, or exclude null rows from the evaluated_count, by setting ignore_nulls = true.',
    }),
  ),
  failingRowsQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The query to find rows that did not pass this rule. Only applies to ColumnMap and RowCondition rules.',
    }),
  ),
  nullCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of rows with null values in the specified column.',
    }),
  ),
  passRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of passed_count / evaluated_count. This field is only valid for ColumnMap type rules.',
    }),
  ),
  passed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the rule passed or failed.' }),
  ),
  passedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of rows which passed a rule evaluation. This field is only valid for ColumnMap type rules.',
    }),
  ),
  rule: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityRuleSchema.annotate({
      description: 'The rule specified in the DataQualitySpec, as is.',
    }),
  ),
}).annotate({
  description: 'DataQualityRuleResult provides a more detailed, per-rule view of the results.',
})

export type GoogleCloudDataplexV1DataQualityRuleResult = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityRuleResultSchema
>

export const GoogleCloudDataplexV1DataQualityResultSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataQualityDimensionResultSchema).annotate({
      description: 'A list of results at the dimension level.',
    }),
  ),
  passed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Overall data quality result -- true if all rules passed.',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The count of rows processed.' }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataQualityRuleResultSchema).annotate({
      description: 'A list of all the rules in a job, and their results.',
    }),
  ),
  scannedData: Schema.optionalKey(
    GoogleCloudDataplexV1ScannedDataSchema.annotate({
      description: 'The data scanned for this result.',
    }),
  ),
}).annotate({ description: 'The output of a DataQualityScan.' })

export type GoogleCloudDataplexV1DataQualityResult = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualityResultSchema
>

export const GoogleCloudDataplexV1DataQualitySpecSchema = Schema.Struct({
  rules: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataQualityRuleSchema).annotate({
      description:
        'The list of rules to evaluate against a data source. At least one rule is required.',
    }),
  ),
}).annotate({ description: 'DataQualityScan related setting.' })

export type GoogleCloudDataplexV1DataQualitySpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataQualitySpecSchema
>

export const GoogleCloudDataplexV1DataSourceSchema = Schema.Struct({
  entity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The Dataplex entity that represents the data source (e.g. BigQuery table) for DataScan, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{entity_id}.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The service-qualified full resource name of the cloud resource for a DataScan job to scan against. The field could be: BigQuery table of type "TABLE" for DataProfileScan/DataQualityScan Format: //bigquery.googleapis.com/projects/PROJECT_ID/datasets/DATASET_ID/tables/TABLE_ID',
    }),
  ),
}).annotate({ description: 'The data source for DataScan.' })

export type GoogleCloudDataplexV1DataSource = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataSourceSchema
>

export const GoogleCloudDataplexV1TriggerOnDemandSchema = Schema.Struct({}).annotate({
  description: 'The scan runs once via RunDataScan API.',
})

export type GoogleCloudDataplexV1TriggerOnDemand = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TriggerOnDemandSchema
>

export const GoogleCloudDataplexV1TriggerScheduleSchema = Schema.Struct({
  cron: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Cron (https://en.wikipedia.org/wiki/Cron) schedule for running scans periodically.To explicitly set a timezone in the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database (wikipedia (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List)). For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.This field is required for Schedule scans.',
    }),
  ),
}).annotate({ description: 'The scan is scheduled to run periodically.' })

export type GoogleCloudDataplexV1TriggerSchedule = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TriggerScheduleSchema
>

export const GoogleCloudDataplexV1TriggerSchema = Schema.Struct({
  onDemand: Schema.optionalKey(
    GoogleCloudDataplexV1TriggerOnDemandSchema.annotate({
      description: 'The scan runs once via RunDataScan API.',
    }),
  ),
  schedule: Schema.optionalKey(
    GoogleCloudDataplexV1TriggerScheduleSchema.annotate({
      description: 'The scan is scheduled to run periodically.',
    }),
  ),
}).annotate({ description: 'DataScan scheduling and trigger settings.' })

export type GoogleCloudDataplexV1Trigger = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TriggerSchema
>

export const GoogleCloudDataplexV1DataScanExecutionSpecSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The unnested field (of type Date or Timestamp) that contains values which monotonically increase over time.If not specified, a data scan will run for all data in the table.',
    }),
  ),
  trigger: Schema.optionalKey(
    GoogleCloudDataplexV1TriggerSchema.annotate({
      description:
        'Optional. Spec related to how often and when a scan should be triggered.If not specified, the default is OnDemand, which means the scan will not run until the user calls RunDataScan API.',
    }),
  ),
}).annotate({ description: 'DataScan execution settings.' })

export type GoogleCloudDataplexV1DataScanExecutionSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataScanExecutionSpecSchema
>

export const GoogleCloudDataplexV1DataScanExecutionStatusSchema = Schema.Struct({
  latestJobEndTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the latest DataScanJob ended.' }),
  ),
  latestJobStartTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the latest DataScanJob started.' }),
  ),
}).annotate({ description: 'Status of the data scan execution.' })

export type GoogleCloudDataplexV1DataScanExecutionStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataScanExecutionStatusSchema
>

export const GoogleCloudDataplexV1DataScanSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the scan was created.',
      readOnly: true,
    }),
  ),
  data: Schema.optionalKey(
    GoogleCloudDataplexV1DataSourceSchema.annotate({
      description: 'Required. The data source for DataScan.',
    }),
  ),
  dataProfileResult: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileResultSchema.annotate({
      description: 'Output only. The result of the data profile scan.',
      readOnly: true,
    }),
  ),
  dataProfileSpec: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileSpecSchema.annotate({
      description: 'DataProfileScan related setting.',
    }),
  ),
  dataQualityResult: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityResultSchema.annotate({
      description: 'Output only. The result of the data quality scan.',
      readOnly: true,
    }),
  ),
  dataQualitySpec: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualitySpecSchema.annotate({
      description: 'DataQualityScan related setting.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description of the scan. Must be between 1-1024 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. User friendly display name. Must be between 1-256 characters.',
    }),
  ),
  executionSpec: Schema.optionalKey(
    GoogleCloudDataplexV1DataScanExecutionSpecSchema.annotate({
      description:
        'Optional. DataScan execution settings.If not specified, the fields in it will use their default values.',
    }),
  ),
  executionStatus: Schema.optionalKey(
    GoogleCloudDataplexV1DataScanExecutionStatusSchema.annotate({
      description: 'Output only. Status of the data scan execution.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User-defined labels for the scan.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the scan, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'CREATING',
      'DELETING',
      'ACTION_REQUIRED',
    ]).annotate({ description: 'Output only. Current state of the DataScan.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE']).annotate({
      description: 'Output only. The type of DataScan.',
      readOnly: true,
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the scan was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a user-visible job which provides the insights for the related data source.For example: Data Quality: generates queries based on the rules and runs against the data to get data quality check results. Data Profile: analyzes the data in table(s) and generates insights about the structure, content and relationships (such as null percent, cardinality, min/max/mean, etc).',
})

export type GoogleCloudDataplexV1DataScan = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataScanSchema
>

export const GoogleCloudDataplexV1DataScanEventDataProfileResultSchema = Schema.Struct({
  rowCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The count of rows processed in the data scan job.' }),
  ),
}).annotate({ description: 'Data profile result for data scan job.' })

export type GoogleCloudDataplexV1DataScanEventDataProfileResult = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataScanEventDataProfileResultSchema
>

export const GoogleCloudDataplexV1DataScanEventDataQualityResultSchema = Schema.Struct({
  dimensionPassed: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Boolean).annotate({
      description:
        'The result of each dimension for data quality result. The key of the map is the name of the dimension. The value is the bool value depicting whether the dimension result was pass or not.',
    }),
  ),
  passed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the data quality result was pass or not.' }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The count of rows processed in the data scan job.' }),
  ),
}).annotate({ description: 'Data quality result for data scan job.' })

export type GoogleCloudDataplexV1DataScanEventDataQualityResult = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataScanEventDataQualityResultSchema
>

export const GoogleCloudDataplexV1DataScanEventSchema = Schema.Struct({
  dataProfile: Schema.optionalKey(
    GoogleCloudDataplexV1DataScanEventDataProfileResultSchema.annotate({
      description: 'Data profile result for data profile type data scan.',
    }),
  ),
  dataQuality: Schema.optionalKey(
    GoogleCloudDataplexV1DataScanEventDataQualityResultSchema.annotate({
      description: 'Data quality result for data quality type data scan.',
    }),
  ),
  dataSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'The data source of the data scan' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the data scan job finished.' }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the specific data scan job this log entry is for.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message describing the data scan job event.' }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['SCOPE_UNSPECIFIED', 'FULL', 'INCREMENTAL']).annotate({
      description: 'The scope of the data scan (e.g. full, incremental).',
    }),
  ),
  specVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A version identifier of the spec which was used to execute this job.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the data scan job started to run.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'STARTED', 'SUCCEEDED', 'FAILED', 'CANCELLED']).annotate({
      description: 'The status of the data scan job.',
    }),
  ),
  trigger: Schema.optionalKey(
    Schema.Literals(['TRIGGER_UNSPECIFIED', 'ON_DEMAND', 'SCHEDULE']).annotate({
      description: 'The trigger type of the data scan job.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['SCAN_TYPE_UNSPECIFIED', 'DATA_PROFILE', 'DATA_QUALITY']).annotate({
      description: 'The type of the data scan.',
    }),
  ),
}).annotate({
  description:
    "These messages contain information about the execution of a datascan. The monitored resource is 'DataScan'",
})

export type GoogleCloudDataplexV1DataScanEvent = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataScanEventSchema
>

export const GoogleCloudDataplexV1DataScanJobSchema = Schema.Struct({
  dataProfileResult: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileResultSchema.annotate({
      description: 'Output only. The result of the data profile scan.',
      readOnly: true,
    }),
  ),
  dataProfileSpec: Schema.optionalKey(
    GoogleCloudDataplexV1DataProfileSpecSchema.annotate({
      description: 'Output only. DataProfileScan related setting.',
      readOnly: true,
    }),
  ),
  dataQualityResult: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualityResultSchema.annotate({
      description: 'Output only. The result of the data quality scan.',
      readOnly: true,
    }),
  ),
  dataQualitySpec: Schema.optionalKey(
    GoogleCloudDataplexV1DataQualitySpecSchema.annotate({
      description: 'Output only. DataQualityScan related setting.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the DataScanJob ended.',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Additional information about the current state.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the DataScanJob, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}/jobs/{job_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the DataScanJob was started.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'RUNNING',
      'CANCELING',
      'CANCELLED',
      'SUCCEEDED',
      'FAILED',
      'PENDING',
    ]).annotate({
      description: 'Output only. Execution state for the DataScanJob.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE']).annotate({
      description: 'Output only. The type of the parent DataScan.',
      readOnly: true,
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. System generated globally unique ID for the DataScanJob.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A DataScanJob represents an instance of DataScan execution.' })

export type GoogleCloudDataplexV1DataScanJob = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataScanJobSchema
>

export const GoogleCloudDataplexV1DataTaxonomySchema = Schema.Struct({
  attributeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of attributes in the DataTaxonomy.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the DataTaxonomy was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the DataTaxonomy.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. User friendly display name.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User-defined labels for the DataTaxonomy.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the DataTaxonomy, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{data_taxonomy_id}.',
      readOnly: true,
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the dataTaxonomy. This ID will be different if the DataTaxonomy is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the DataTaxonomy was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "DataTaxonomy represents a set of hierarchical DataAttributes resources, grouped with a common theme Eg: 'SensitiveDataTaxonomy' can have attributes to manage PII data. It is defined at project level.",
})

export type GoogleCloudDataplexV1DataTaxonomy = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DataTaxonomySchema
>

export const GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of action. Eg. IncompatibleDataSchema, InvalidDataFormat',
    }),
  ),
}).annotate({ description: 'Details about the action.' })

export type GoogleCloudDataplexV1DiscoveryEventActionDetails = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A list of discovery configuration parameters in effect. The keys are the field paths within DiscoverySpec. Eg. includePatterns, excludePatterns, csvOptions.disableTypeInference, etc.',
    }),
  ),
}).annotate({ description: 'Details about configuration events.' })

export type GoogleCloudDataplexV1DiscoveryEventConfigDetails = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema = Schema.Struct({
  entity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the entity resource. The name is the fully-qualified resource name.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['ENTITY_TYPE_UNSPECIFIED', 'TABLE', 'FILESET']).annotate({
      description: 'The type of the entity resource.',
    }),
  ),
}).annotate({ description: 'Details about the entity.' })

export type GoogleCloudDataplexV1DiscoveryEventEntityDetails = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema = Schema.Struct({
  entity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name to the containing entity resource. The name is the fully-qualified resource name.',
    }),
  ),
  partition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name to the partition resource. The name is the fully-qualified resource name.',
    }),
  ),
  sampledDataLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The locations of the data items (e.g., a Cloud Storage objects) sampled for metadata inference.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['ENTITY_TYPE_UNSPECIFIED', 'TABLE', 'FILESET']).annotate({
      description: 'The type of the containing entity resource.',
    }),
  ),
}).annotate({ description: 'Details about the partition.' })

export type GoogleCloudDataplexV1DiscoveryEventPartitionDetails = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventSchema = Schema.Struct({
  action: Schema.optionalKey(
    GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema.annotate({
      description: 'Details about the action associated with the event.',
    }),
  ),
  assetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the associated asset.' }),
  ),
  config: Schema.optionalKey(
    GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema.annotate({
      description: 'Details about discovery configuration in effect.',
    }),
  ),
  dataLocation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The data location associated with the event.' }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema.annotate({
      description: 'Details about the entity associated with the event.',
    }),
  ),
  lakeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the associated lake.' }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'The log message.' })),
  partition: Schema.optionalKey(
    GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema.annotate({
      description: 'Details about the partition associated with the event.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'EVENT_TYPE_UNSPECIFIED',
      'CONFIG',
      'ENTITY_CREATED',
      'ENTITY_UPDATED',
      'ENTITY_DELETED',
      'PARTITION_CREATED',
      'PARTITION_UPDATED',
      'PARTITION_DELETED',
    ]).annotate({ description: 'The type of the event being logged.' }),
  ),
  zoneId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the associated zone.' }),
  ),
}).annotate({ description: 'The payload associated with Discovery data processing.' })

export type GoogleCloudDataplexV1DiscoveryEvent = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1DiscoveryEventSchema
>

export const GoogleCloudDataplexV1StorageAccessSchema = Schema.Struct({
  read: Schema.optionalKey(
    Schema.Literals(['ACCESS_MODE_UNSPECIFIED', 'DIRECT', 'MANAGED']).annotate({
      description:
        'Output only. Describes the read access mechanism of the data. Not user settable.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Describes the access mechanism of the data within its storage location.',
})

export type GoogleCloudDataplexV1StorageAccess = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1StorageAccessSchema
>

export const GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema = Schema.Struct({
  compatible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the entity is compatible and can be represented in the metadata store.',
      readOnly: true,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Provides additional detail if the entity is incompatible with the metadata store.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Provides compatibility information for a specific metadata store.' })

export type GoogleCloudDataplexV1EntityCompatibilityStatusCompatibility = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema
>

export const GoogleCloudDataplexV1EntityCompatibilityStatusSchema = Schema.Struct({
  bigquery: Schema.optionalKey(
    GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema.annotate({
      description: 'Output only. Whether this entity is compatible with BigQuery.',
      readOnly: true,
    }),
  ),
  hiveMetastore: Schema.optionalKey(
    GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema.annotate({
      description: 'Output only. Whether this entity is compatible with Hive Metastore.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Provides compatibility information for various metadata stores.' })

export type GoogleCloudDataplexV1EntityCompatibilityStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusSchema
>

export const GoogleCloudDataplexV1StorageFormatCsvOptionsSchema = Schema.Struct({
  delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional. The delimiter used to separate values. Defaults to ','.",
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8", and "ISO-8859-1". Defaults to UTF-8 if unspecified.',
    }),
  ),
  headerRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows. Defaults to 0.',
    }),
  ),
  quote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The character used to quote column values. Accepts '\"' (double quotation mark) or ''' (single quotation mark). Defaults to '\"' (double quotation mark) if unspecified.",
    }),
  ),
}).annotate({ description: 'Describes CSV and similar semi-structured data formats.' })

export type GoogleCloudDataplexV1StorageFormatCsvOptions = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1StorageFormatCsvOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema = Schema.Struct({
  metadataLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The location of where the iceberg metadata is present, must be within the table path',
    }),
  ),
}).annotate({ description: 'Describes Iceberg data format.' })

export type GoogleCloudDataplexV1StorageFormatIcebergOptions = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatJsonOptionsSchema = Schema.Struct({
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8" and "ISO-8859-1". Defaults to UTF-8 if not specified.',
    }),
  ),
}).annotate({ description: 'Describes JSON data format.' })

export type GoogleCloudDataplexV1StorageFormatJsonOptions = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1StorageFormatJsonOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatSchema = Schema.Struct({
  compressionFormat: Schema.optionalKey(
    Schema.Literals(['COMPRESSION_FORMAT_UNSPECIFIED', 'GZIP', 'BZIP2']).annotate({
      description:
        'Optional. The compression type associated with the stored data. If unspecified, the data is uncompressed.',
    }),
  ),
  csv: Schema.optionalKey(
    GoogleCloudDataplexV1StorageFormatCsvOptionsSchema.annotate({
      description: 'Optional. Additional information about CSV formatted data.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'FORMAT_UNSPECIFIED',
      'PARQUET',
      'AVRO',
      'ORC',
      'CSV',
      'JSON',
      'IMAGE',
      'AUDIO',
      'VIDEO',
      'TEXT',
      'TFRECORD',
      'OTHER',
      'UNKNOWN',
    ]).annotate({
      description:
        'Output only. The data format associated with the stored data, which represents content type values. The value is inferred from mime type.',
      readOnly: true,
    }),
  ),
  iceberg: Schema.optionalKey(
    GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema.annotate({
      description: 'Optional. Additional information about iceberg tables.',
    }),
  ),
  json: Schema.optionalKey(
    GoogleCloudDataplexV1StorageFormatJsonOptionsSchema.annotate({
      description: 'Optional. Additional information about CSV formatted data.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The mime type descriptor for the data. Must match the pattern {type}/{subtype}. Supported values: application/x-parquet application/x-avro application/x-orc application/x-tfrecord application/x-parquet+iceberg application/x-avro+iceberg application/x-orc+iceberg application/json application/{subtypes} text/csv text/ image/{image subtype} video/{video subtype} audio/{audio subtype}',
    }),
  ),
}).annotate({ description: 'Describes the format of the data within its storage location.' })

export type GoogleCloudDataplexV1StorageFormat = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1StorageFormatSchema
>

type GoogleCloudDataplexV1SchemaSchemaFieldType = {
  description?: string
  fields?: readonly GoogleCloudDataplexV1SchemaSchemaFieldType[]
  mode?: 'MODE_UNSPECIFIED' | 'REQUIRED' | 'NULLABLE' | 'REPEATED'
  name?: string
  type?:
    | 'TYPE_UNSPECIFIED'
    | 'BOOLEAN'
    | 'BYTE'
    | 'INT16'
    | 'INT32'
    | 'INT64'
    | 'FLOAT'
    | 'DOUBLE'
    | 'DECIMAL'
    | 'STRING'
    | 'BINARY'
    | 'TIMESTAMP'
    | 'DATE'
    | 'TIME'
    | 'RECORD'
    | 'NULL'
}

export const GoogleCloudDataplexV1SchemaSchemaFieldSchema: Schema.Codec<
  GoogleCloudDataplexV1SchemaSchemaFieldType,
  unknown
> = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User friendly field description. Must be less than or equal to 1024 characters.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GoogleCloudDataplexV1SchemaSchemaFieldSchema)).annotate({
      description: 'Optional. Any nested field for complex types.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'REQUIRED', 'NULLABLE', 'REPEATED']).annotate({
      description: 'Required. Additional field semantics.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the field. Must contain only letters, numbers and underscores, with a maximum length of 767 characters, and must begin with a letter or underscore.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'BOOLEAN',
      'BYTE',
      'INT16',
      'INT32',
      'INT64',
      'FLOAT',
      'DOUBLE',
      'DECIMAL',
      'STRING',
      'BINARY',
      'TIMESTAMP',
      'DATE',
      'TIME',
      'RECORD',
      'NULL',
    ]).annotate({ description: 'Required. The type of field.' }),
  ),
}).annotate({ description: 'Represents a column field within a table schema.' })

export type GoogleCloudDataplexV1SchemaSchemaField = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1SchemaSchemaFieldSchema
>

export const GoogleCloudDataplexV1SchemaPartitionFieldSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Partition field name must consist of letters, numbers, and underscores only, with a maximum of length of 256 characters, and must begin with a letter or underscore..',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'BOOLEAN',
      'BYTE',
      'INT16',
      'INT32',
      'INT64',
      'FLOAT',
      'DOUBLE',
      'DECIMAL',
      'STRING',
      'BINARY',
      'TIMESTAMP',
      'DATE',
      'TIME',
      'RECORD',
      'NULL',
    ]).annotate({ description: 'Required. Immutable. The type of field.' }),
  ),
}).annotate({
  description:
    "Represents a key field within the entity's partition structure. You could have up to 20 partition fields, but only the first 10 partitions have the filtering ability due to performance consideration. Note: Partition fields are immutable.",
})

export type GoogleCloudDataplexV1SchemaPartitionField = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1SchemaPartitionFieldSchema
>

export const GoogleCloudDataplexV1SchemaSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1SchemaSchemaFieldSchema).annotate({
      description:
        'Optional. The sequence of fields describing data in table entities. Note: BigQuery SchemaFields are immutable.',
    }),
  ),
  partitionFields: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1SchemaPartitionFieldSchema).annotate({
      description:
        'Optional. The sequence of fields describing the partition structure in entities. If this field is empty, there are no partitions within the data.',
    }),
  ),
  partitionStyle: Schema.optionalKey(
    Schema.Literals(['PARTITION_STYLE_UNSPECIFIED', 'HIVE_COMPATIBLE']).annotate({
      description: 'Optional. The structure of paths containing partition data within the entity.',
    }),
  ),
  userManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required. Set to true if user-managed or false if managed by Dataplex. The default is false (managed by Dataplex). Set to falseto enable Dataplex discovery to update the schema. including new data discovery, schema inference, and schema evolution. Users retain the ability to input and edit the schema. Dataplex treats schema input by the user as though produced by a previous Dataplex discovery operation, and it will evolve the schema and take action based on that treatment. Set to true to fully manage the entity schema. This setting guarantees that Dataplex will not change schema fields.',
    }),
  ),
}).annotate({ description: 'Schema information describing the structure and layout of the data.' })

export type GoogleCloudDataplexV1Schema = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1SchemaSchema
>

export const GoogleCloudDataplexV1EntitySchema = Schema.Struct({
  access: Schema.optionalKey(
    GoogleCloudDataplexV1StorageAccessSchema.annotate({
      description: 'Output only. Identifies the access mechanism to the entity. Not user settable.',
      readOnly: true,
    }),
  ),
  asset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
    }),
  ),
  catalogEntry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the associated Data Catalog entry.',
      readOnly: true,
    }),
  ),
  compatibility: Schema.optionalKey(
    GoogleCloudDataplexV1EntityCompatibilityStatusSchema.annotate({
      description: 'Output only. Metadata stores that the entity is compatible with.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the entity was created.',
      readOnly: true,
    }),
  ),
  dataPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
    }),
  ),
  dataPathPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Display name must be shorter than or equal to 256 characters.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
    }),
  ),
  format: Schema.optionalKey(
    GoogleCloudDataplexV1StorageFormatSchema.annotate({
      description:
        'Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the entity, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{id}.',
      readOnly: true,
    }),
  ),
  schema: Schema.optionalKey(
    GoogleCloudDataplexV1SchemaSchema.annotate({
      description:
        'Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.',
    }),
  ),
  system: Schema.optionalKey(
    Schema.Literals(['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY']).annotate({
      description: 'Required. Immutable. Identifies the storage system of the entity data.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'TABLE', 'FILESET']).annotate({
      description: 'Required. Immutable. The type of entity.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the entity was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents tables and fileset metadata contained within a zone.' })

export type GoogleCloudDataplexV1Entity = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EntitySchema
>

export const GoogleCloudDataplexV1EnvironmentEndpointsSchema = Schema.Struct({
  notebooks: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URI to serve notebook APIs',
      readOnly: true,
    }),
  ),
  sql: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. URI to serve SQL APIs', readOnly: true }),
  ),
}).annotate({ description: 'URI Endpoints to access sessions associated with the Environment.' })

export type GoogleCloudDataplexV1EnvironmentEndpoints = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EnvironmentEndpointsSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema =
  Schema.Struct({
    diskSizeGb: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Optional. Size in GB of the disk. Default is 100 GB.',
      }),
    ),
    maxNodeCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Optional. Max configurable nodes. If max_node_count > node_count, then auto-scaling is enabled.',
      }),
    ),
    nodeCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Optional. Total number of nodes in the sessions created for this environment.',
      }),
    ),
  }).annotate({
    description: 'Compute resources associated with the analyze interactive workloads.',
  })

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResources = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema = Schema.Struct(
  {
    imageVersion: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. Dataplex Image version.' }),
    ),
    javaLibraries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Optional. List of Java jars to be included in the runtime environment. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Optional. Spark properties to provide configuration for use in sessions created for this environment. The properties to set on daemon config files. Property keys are specified in prefix:property format. The prefix must be "spark".',
      }),
    ),
    pythonPackages: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
      }),
    ),
  },
).annotate({ description: 'Software Runtime Configuration to run Analyze.' })

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntime = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema = Schema.Struct({
  compute: Schema.optionalKey(
    GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema.annotate({
      description: 'Optional. Compute resources needed for analyze interactive workloads.',
    }),
  ),
  osImage: Schema.optionalKey(
    GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema.annotate({
      description: 'Required. Software Runtime Configuration for analyze interactive workloads.',
    }),
  ),
}).annotate({
  description: 'Configuration for the underlying infrastructure used to run workloads.',
})

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema
>

export const GoogleCloudDataplexV1EnvironmentSessionSpecSchema = Schema.Struct({
  enableFastStartup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If True, this causes sessions to be pre-created and available for faster startup to enable interactive exploration use-cases. This defaults to False to avoid additional billed charges. These can only be set to True for the environment with name set to "default", and with default configuration.',
    }),
  ),
  maxIdleDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The idle time configuration of the session. The session will be auto-terminated at the end of this period.',
    }),
  ),
}).annotate({ description: 'Configuration for sessions created for this environment.' })

export type GoogleCloudDataplexV1EnvironmentSessionSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EnvironmentSessionSpecSchema
>

export const GoogleCloudDataplexV1EnvironmentSessionStatusSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Queries over sessions to mark whether the environment is currently active or not',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Status of sessions created for this environment.' })

export type GoogleCloudDataplexV1EnvironmentSessionStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EnvironmentSessionStatusSchema
>

export const GoogleCloudDataplexV1EnvironmentSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Environment creation time.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the environment.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. User friendly display name.' }),
  ),
  endpoints: Schema.optionalKey(
    GoogleCloudDataplexV1EnvironmentEndpointsSchema.annotate({
      description: 'Output only. URI Endpoints to access sessions associated with the Environment.',
      readOnly: true,
    }),
  ),
  infrastructureSpec: Schema.optionalKey(
    GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema.annotate({
      description: 'Required. Infrastructure specification for the Environment.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User defined labels for the environment.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the environment, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}',
      readOnly: true,
    }),
  ),
  sessionSpec: Schema.optionalKey(
    GoogleCloudDataplexV1EnvironmentSessionSpecSchema.annotate({
      description: 'Optional. Configuration for sessions created for this environment.',
    }),
  ),
  sessionStatus: Schema.optionalKey(
    GoogleCloudDataplexV1EnvironmentSessionStatusSchema.annotate({
      description: 'Output only. Status of sessions created for this environment.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'CREATING',
      'DELETING',
      'ACTION_REQUIRED',
    ]).annotate({ description: 'Output only. Current state of the environment.', readOnly: true }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the environment. This ID will be different if the environment is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the environment was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Environment represents a user-visible compute infrastructure for analytics within a lake.',
})

export type GoogleCloudDataplexV1Environment = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1EnvironmentSchema
>

export const GoogleCloudDataplexV1JobSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the job ended.',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Additional information about the current state.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the job, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/tasks/{task_id}/jobs/{job_id}.',
      readOnly: true,
    }),
  ),
  retryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Output only. The number of times the job has been retried (excluding the initial attempt).',
      readOnly: true,
    }),
  ),
  service: Schema.optionalKey(
    Schema.Literals(['SERVICE_UNSPECIFIED', 'DATAPROC']).annotate({
      description: 'Output only. The underlying service running a job.',
      readOnly: true,
    }),
  ),
  serviceJob: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The full resource name for the job run under a particular service.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the job was started.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'RUNNING',
      'CANCELLING',
      'CANCELLED',
      'SUCCEEDED',
      'FAILED',
      'ABORTED',
    ]).annotate({ description: 'Output only. Execution state for the job.', readOnly: true }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. System generated globally unique ID for the job.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A job represents an instance of a task.' })

export type GoogleCloudDataplexV1Job = Schema.Schema.Type<typeof GoogleCloudDataplexV1JobSchema>

export const GoogleCloudDataplexV1JobEventSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the job ended running.' }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique id identifying the job.' }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'The log message.' })),
  retries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of retries.' }),
  ),
  service: Schema.optionalKey(
    Schema.Literals(['SERVICE_UNSPECIFIED', 'DATAPROC']).annotate({
      description: 'The service used to execute the job.',
    }),
  ),
  serviceJob: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reference to the job within the service.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the job started running.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'CANCELLED', 'ABORTED']).annotate({
      description: 'The job state on completion.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'SPARK', 'NOTEBOOK']).annotate({
      description: 'The type of the job.',
    }),
  ),
}).annotate({
  description:
    'The payload associated with Job logs that contains events describing jobs that have run within a Lake.',
})

export type GoogleCloudDataplexV1JobEvent = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1JobEventSchema
>

export const GoogleCloudDataplexV1LakeMetastoreSchema = Schema.Struct({
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A relative reference to the Dataproc Metastore (https://cloud.google.com/dataproc-metastore/docs) service associated with the lake: projects/{project_id}/locations/{location_id}/services/{service_id}',
    }),
  ),
}).annotate({ description: 'Settings to manage association of Dataproc Metastore with a lake.' })

export type GoogleCloudDataplexV1LakeMetastore = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1LakeMetastoreSchema
>

export const GoogleCloudDataplexV1LakeMetastoreStatusSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the endpoint used to access the Metastore service.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information about the current status.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'NONE', 'READY', 'UPDATING', 'ERROR']).annotate({
      description: 'Current state of association.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last update time of the metastore status of the lake.',
    }),
  ),
}).annotate({ description: 'Status of Lake and Dataproc Metastore service instance association.' })

export type GoogleCloudDataplexV1LakeMetastoreStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1LakeMetastoreStatusSchema
>

export const GoogleCloudDataplexV1LakeSchema = Schema.Struct({
  assetStatus: Schema.optionalKey(
    GoogleCloudDataplexV1AssetStatusSchema.annotate({
      description: 'Output only. Aggregated status of the underlying assets of the lake.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the lake was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the lake.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. User friendly display name.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User-defined labels for the lake.',
    }),
  ),
  metastore: Schema.optionalKey(
    GoogleCloudDataplexV1LakeMetastoreSchema.annotate({
      description:
        'Optional. Settings to manage lake and Dataproc Metastore service instance association.',
    }),
  ),
  metastoreStatus: Schema.optionalKey(
    GoogleCloudDataplexV1LakeMetastoreStatusSchema.annotate({
      description: 'Output only. Metastore status of the lake.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
      readOnly: true,
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Service account associated with this lake. This service account must be authorized to access or operate on resources managed by the lake.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'CREATING',
      'DELETING',
      'ACTION_REQUIRED',
    ]).annotate({ description: 'Output only. Current state of the lake.', readOnly: true }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the lake. This ID will be different if the lake is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the lake was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A lake is a centralized repository for managing enterprise data across the organization distributed across many cloud projects, and stored in a variety of storage services such as Google Cloud Storage and BigQuery. The resources attached to a lake are referred to as managed resources. Data within these managed resources can be structured or unstructured. A lake provides data admins with tools to organize, secure and manage their data at scale, and provides data scientists and data engineers an integrated experience to easily search, discover, analyze and transform data and associated metadata.',
})

export type GoogleCloudDataplexV1Lake = Schema.Schema.Type<typeof GoogleCloudDataplexV1LakeSchema>

export const GoogleCloudDataplexV1ListActionsResponseSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1ActionSchema).annotate({
      description: 'Actions under the given parent lake/zone/asset.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'List actions response.' })

export type GoogleCloudDataplexV1ListActionsResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListActionsResponseSchema
>

export const GoogleCloudDataplexV1ListAssetsResponseSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1AssetSchema).annotate({
      description: 'Asset under the given parent zone.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'List assets response.' })

export type GoogleCloudDataplexV1ListAssetsResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListAssetsResponseSchema
>

export const GoogleCloudDataplexV1ListContentResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1ContentSchema).annotate({
      description: 'Content under the given parent lake.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'List content response.' })

export type GoogleCloudDataplexV1ListContentResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListContentResponseSchema
>

export const GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema = Schema.Struct({
  dataAttributeBindings: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataAttributeBindingSchema).annotate({
      description: 'DataAttributeBindings under the given parent Location.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  unreachableLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'List DataAttributeBindings response.' })

export type GoogleCloudDataplexV1ListDataAttributeBindingsResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema
>

export const GoogleCloudDataplexV1ListDataAttributesResponseSchema = Schema.Struct({
  dataAttributes: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataAttributeSchema).annotate({
      description: 'DataAttributes under the given parent DataTaxonomy.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  unreachableLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'List DataAttributes response.' })

export type GoogleCloudDataplexV1ListDataAttributesResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListDataAttributesResponseSchema
>

export const GoogleCloudDataplexV1ListDataScanJobsResponseSchema = Schema.Struct({
  dataScanJobs: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataScanJobSchema).annotate({
      description: 'DataScanJobs (BASIC view only) under a given dataScan.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'List DataScanJobs response.' })

export type GoogleCloudDataplexV1ListDataScanJobsResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListDataScanJobsResponseSchema
>

export const GoogleCloudDataplexV1ListDataScansResponseSchema = Schema.Struct({
  dataScans: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataScanSchema).annotate({
      description: 'DataScans (BASIC view only) under the given parent location.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'List dataScans response.' })

export type GoogleCloudDataplexV1ListDataScansResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListDataScansResponseSchema
>

export const GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema = Schema.Struct({
  dataTaxonomies: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1DataTaxonomySchema).annotate({
      description: 'DataTaxonomies under the given parent location.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  unreachableLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'List DataTaxonomies response.' })

export type GoogleCloudDataplexV1ListDataTaxonomiesResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema
>

export const GoogleCloudDataplexV1ListEntitiesResponseSchema = Schema.Struct({
  entities: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1EntitySchema).annotate({
      description: 'Entities in the specified parent zone.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
    }),
  ),
}).annotate({ description: 'List metadata entities response.' })

export type GoogleCloudDataplexV1ListEntitiesResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListEntitiesResponseSchema
>

export const GoogleCloudDataplexV1ListEnvironmentsResponseSchema = Schema.Struct({
  environments: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1EnvironmentSchema).annotate({
      description: 'Environments under the given parent lake.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'List environments response.' })

export type GoogleCloudDataplexV1ListEnvironmentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListEnvironmentsResponseSchema
>

export const GoogleCloudDataplexV1ListJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1JobSchema).annotate({
      description: 'Jobs under a given task.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'List jobs response.' })

export type GoogleCloudDataplexV1ListJobsResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListJobsResponseSchema
>

export const GoogleCloudDataplexV1ListLakesResponseSchema = Schema.Struct({
  lakes: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1LakeSchema).annotate({
      description: 'Lakes under the given parent location.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  unreachableLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'List lakes response.' })

export type GoogleCloudDataplexV1ListLakesResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListLakesResponseSchema
>

export const GoogleCloudDataplexV1PartitionSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The etag for this partition.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.',
      readOnly: true,
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.',
    }),
  ),
}).annotate({ description: 'Represents partition metadata contained within entity instances.' })

export type GoogleCloudDataplexV1Partition = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1PartitionSchema
>

export const GoogleCloudDataplexV1ListPartitionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
    }),
  ),
  partitions: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1PartitionSchema).annotate({
      description: 'Partitions under the specified parent entity.',
    }),
  ),
}).annotate({ description: 'List metadata partitions response.' })

export type GoogleCloudDataplexV1ListPartitionsResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListPartitionsResponseSchema
>

export const GoogleCloudDataplexV1SessionSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Session start time.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}/sessions/{session_id}',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'CREATING',
      'DELETING',
      'ACTION_REQUIRED',
    ]).annotate({ description: 'Output only. State of Session', readOnly: true }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Email of user running the session.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents an active analyze session running for a user.' })

export type GoogleCloudDataplexV1Session = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1SessionSchema
>

export const GoogleCloudDataplexV1ListSessionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  sessions: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1SessionSchema).annotate({
      description: 'Sessions under a given environment.',
    }),
  ),
}).annotate({ description: 'List sessions response.' })

export type GoogleCloudDataplexV1ListSessionsResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListSessionsResponseSchema
>

export const GoogleCloudDataplexV1TaskExecutionSpecSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The arguments to pass to the task. The args can use placeholders of the format ${placeholder} as part of key/value string. These will be interpolated before passing the args to the driver. Currently supported placeholders: - ${task_id} - ${job_time} To pass positional args, set the key as TASK_ARGS. The value should be a comma-separated string of all the positional arguments. To use a delimiter other than comma, refer to https://cloud.google.com/sdk/gcloud/reference/topic/escaping. In case of other keys being present in the args, then TASK_ARGS will be passed as the last argument.',
    }),
  ),
  kmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud KMS key to use for encryption, of the form: projects/{project_number}/locations/{location_id}/keyRings/{key-ring-name}/cryptoKeys/{key-name}.',
    }),
  ),
  maxJobExecutionLifetime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The maximum duration after which the job execution is expired.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The project in which jobs are run. By default, the project containing the Lake is used. If a project is provided, the ExecutionSpec.service_account must belong to this project.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Service account to use to execute a task. If not provided, the default Compute service account for the project is used.',
    }),
  ),
}).annotate({ description: 'Execution related settings, like retry and service_account.' })

export type GoogleCloudDataplexV1TaskExecutionSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskExecutionSpecSchema
>

export const GoogleCloudDataplexV1TaskExecutionStatusSchema = Schema.Struct({
  latestJob: Schema.optionalKey(
    GoogleCloudDataplexV1JobSchema.annotate({
      description: 'Output only. latest job execution',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last update time of the status.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Status of the task execution (e.g. Jobs).' })

export type GoogleCloudDataplexV1TaskExecutionStatus = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskExecutionStatusSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema = Schema.Struct(
  {
    executorsCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Optional. Total number of job executors. Executor Count should be between 2 and 100. Default=2',
      }),
    ),
    maxExecutorsCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Optional. Max configurable executors. If max_executors_count > executors_count, then auto-scaling is enabled. Max Executor Count should be between 2 and 1000. Default=1000',
      }),
    ),
  },
).annotate({ description: 'Batch compute resources associated with the task.' })

export type GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResources = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema = Schema.Struct(
  {
    image: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional. Container image to use.' }),
    ),
    javaJars: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Optional. A list of Java JARS to add to the classpath. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Optional. Override to common configuration of open source components installed on the Dataproc cluster. The properties to set on daemon config files. Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. For more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
      }),
    ),
    pythonPackages: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
      }),
    ),
  },
).annotate({ description: 'Container Image Runtime Configuration used with Batch execution.' })

export type GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntime = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema = Schema.Struct({
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud VPC network in which the job is run. By default, the Cloud VPC network named Default within the project is used.',
    }),
  ),
  networkTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. List of network tags to apply to the job.',
    }),
  ),
  subNetwork: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The Cloud VPC sub-network in which the job is run.',
    }),
  ),
}).annotate({ description: 'Cloud VPC Network used to run the infrastructure.' })

export type GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetwork = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecSchema = Schema.Struct({
  batch: Schema.optionalKey(
    GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema.annotate({
      description: 'Compute resources needed for a Task when using Dataproc Serverless.',
    }),
  ),
  containerImage: Schema.optionalKey(
    GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema.annotate({
      description: 'Container Image Runtime Configuration.',
    }),
  ),
  vpcNetwork: Schema.optionalKey(
    GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema.annotate({
      description: 'Vpc network.',
    }),
  ),
}).annotate({
  description: 'Configuration for the underlying infrastructure used to run workloads.',
})

export type GoogleCloudDataplexV1TaskInfrastructureSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecSchema
>

export const GoogleCloudDataplexV1TaskNotebookTaskConfigSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
    }),
  ),
  infrastructureSpec: Schema.optionalKey(
    GoogleCloudDataplexV1TaskInfrastructureSpecSchema.annotate({
      description: 'Optional. Infrastructure specification for the execution.',
    }),
  ),
  notebook: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Path to input notebook. This can be the Cloud Storage URI of the notebook file or the path to a Notebook Content. The execution args are accessible as environment variables (TASK_key=value).',
    }),
  ),
}).annotate({ description: 'Config for running scheduled notebooks.' })

export type GoogleCloudDataplexV1TaskNotebookTaskConfig = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskNotebookTaskConfigSchema
>

export const GoogleCloudDataplexV1TaskSparkTaskConfigSchema = Schema.Struct({
  archiveUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
    }),
  ),
  fileUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
    }),
  ),
  infrastructureSpec: Schema.optionalKey(
    GoogleCloudDataplexV1TaskInfrastructureSpecSchema.annotate({
      description: 'Optional. Infrastructure specification for the execution.',
    }),
  ),
  mainClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris. The execution args are passed in as a sequence of named process arguments (--key=value).",
    }),
  ),
  mainJarFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage URI of the jar file that contains the main class. The execution args are passed in as a sequence of named process arguments (--key=value).',
    }),
  ),
  pythonScriptFile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Gcloud Storage URI of the main Python file to use as the driver. Must be a .py file. The execution args are passed in as a sequence of named process arguments (--key=value).',
    }),
  ),
  sqlScript: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The query text. The execution args are used to declare a set of script variables (set key="value";).',
    }),
  ),
  sqlScriptFile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to a query file. This can be the Cloud Storage URI of the query file or it can the path to a SqlScript Content. The execution args are used to declare a set of script variables (set key="value";).',
    }),
  ),
}).annotate({ description: 'User-specified config for running a Spark task.' })

export type GoogleCloudDataplexV1TaskSparkTaskConfig = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskSparkTaskConfigSchema
>

export const GoogleCloudDataplexV1TaskTriggerSpecSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Prevent the task from executing. This does not cancel already running tasks. It is intended to temporarily disable RECURRING tasks.',
    }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Number of retry attempts before aborting. Set to zero to never attempt to retry a failed task.',
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running tasks periodically. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *. This field is required for RECURRING tasks.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The first run of the task will be after this time. If not specified, the task will run shortly after being submitted if ON_DEMAND and based on the schedule if RECURRING.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'ON_DEMAND', 'RECURRING']).annotate({
      description: 'Required. Immutable. Trigger type of the user-specified Task.',
    }),
  ),
}).annotate({ description: 'Task scheduling and trigger settings.' })

export type GoogleCloudDataplexV1TaskTriggerSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1TaskTriggerSpecSchema
>

export const GoogleCloudDataplexV1TaskSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the task was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the task.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. User friendly display name.' }),
  ),
  executionSpec: Schema.optionalKey(
    GoogleCloudDataplexV1TaskExecutionSpecSchema.annotate({
      description: 'Required. Spec related to how a task is executed.',
    }),
  ),
  executionStatus: Schema.optionalKey(
    GoogleCloudDataplexV1TaskExecutionStatusSchema.annotate({
      description: 'Output only. Status of the latest task executions.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User-defined labels for the task.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the task, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/ tasks/{task_id}.',
      readOnly: true,
    }),
  ),
  notebook: Schema.optionalKey(
    GoogleCloudDataplexV1TaskNotebookTaskConfigSchema.annotate({
      description: 'Config related to running scheduled Notebooks.',
    }),
  ),
  spark: Schema.optionalKey(
    GoogleCloudDataplexV1TaskSparkTaskConfigSchema.annotate({
      description: 'Config related to running custom Spark tasks.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'CREATING',
      'DELETING',
      'ACTION_REQUIRED',
    ]).annotate({ description: 'Output only. Current state of the task.', readOnly: true }),
  ),
  triggerSpec: Schema.optionalKey(
    GoogleCloudDataplexV1TaskTriggerSpecSchema.annotate({
      description: 'Required. Spec related to how often and when a task should be triggered.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the task was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A task represents a user-visible job.' })

export type GoogleCloudDataplexV1Task = Schema.Schema.Type<typeof GoogleCloudDataplexV1TaskSchema>

export const GoogleCloudDataplexV1ListTasksResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1TaskSchema).annotate({
      description: 'Tasks under the given parent lake.',
    }),
  ),
  unreachableLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'List tasks response.' })

export type GoogleCloudDataplexV1ListTasksResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListTasksResponseSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema = Schema.Struct({
  delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional. The delimiter being used to separate values. This defaults to ','.",
    }),
  ),
  disableTypeInference: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The character encoding of the data. The default is UTF-8.',
    }),
  ),
  headerRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
    }),
  ),
}).annotate({ description: 'Describe CSV and similar semi-structured data formats.' })

export type GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptions = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema = Schema.Struct({
  disableTypeInference: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The character encoding of the data. The default is UTF-8.',
    }),
  ),
}).annotate({ description: 'Describe JSON data format.' })

export type GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptions = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecSchema = Schema.Struct({
  csvOptions: Schema.optionalKey(
    GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema.annotate({
      description: 'Optional. Configuration for CSV data.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Required. Whether discovery is enabled.' }),
  ),
  excludePatterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
    }),
  ),
  includePatterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
    }),
  ),
  jsonOptions: Schema.optionalKey(
    GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema.annotate({
      description: 'Optional. Configuration for Json data.',
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
    }),
  ),
}).annotate({ description: 'Settings to manage the metadata discovery and publishing in a zone.' })

export type GoogleCloudDataplexV1ZoneDiscoverySpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecSchema
>

export const GoogleCloudDataplexV1ZoneResourceSpecSchema = Schema.Struct({
  locationType: Schema.optionalKey(
    Schema.Literals(['LOCATION_TYPE_UNSPECIFIED', 'SINGLE_REGION', 'MULTI_REGION']).annotate({
      description:
        'Required. Immutable. The location type of the resources that are allowed to be attached to the assets within this zone.',
    }),
  ),
}).annotate({ description: 'Settings for resources attached as assets within a zone.' })

export type GoogleCloudDataplexV1ZoneResourceSpec = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ZoneResourceSpecSchema
>

export const GoogleCloudDataplexV1ZoneSchema = Schema.Struct({
  assetStatus: Schema.optionalKey(
    GoogleCloudDataplexV1AssetStatusSchema.annotate({
      description: 'Output only. Aggregated status of the underlying assets of the zone.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the zone was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the zone.' }),
  ),
  discoverySpec: Schema.optionalKey(
    GoogleCloudDataplexV1ZoneDiscoverySpecSchema.annotate({
      description: 'Optional. Specification of the discovery feature applied to data in this zone.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. User friendly display name.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. User defined labels for the zone.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
      readOnly: true,
    }),
  ),
  resourceSpec: Schema.optionalKey(
    GoogleCloudDataplexV1ZoneResourceSpecSchema.annotate({
      description:
        'Required. Specification of the resources that are referenced by the assets within this zone.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'CREATING',
      'DELETING',
      'ACTION_REQUIRED',
    ]).annotate({ description: 'Output only. Current state of the zone.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'RAW', 'CURATED']).annotate({
      description: 'Required. Immutable. The type of the zone.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the zone was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A zone represents a logical group of related assets within a lake. A zone can be used to map to organizational structure or represent stages of data readiness from raw to curated. It provides managing behavior that is shared or inherited by all contained assets.',
})

export type GoogleCloudDataplexV1Zone = Schema.Schema.Type<typeof GoogleCloudDataplexV1ZoneSchema>

export const GoogleCloudDataplexV1ListZonesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(GoogleCloudDataplexV1ZoneSchema).annotate({
      description: 'Zones under the given parent lake.',
    }),
  ),
}).annotate({ description: 'List zones response.' })

export type GoogleCloudDataplexV1ListZonesResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1ListZonesResponseSchema
>

export const GoogleCloudDataplexV1OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of a long-running operation.' })

export type GoogleCloudDataplexV1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1OperationMetadataSchema
>

export const GoogleCloudDataplexV1RunDataScanRequestSchema = Schema.Struct({}).annotate({
  description: 'Run DataScan Request',
})

export type GoogleCloudDataplexV1RunDataScanRequest = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1RunDataScanRequestSchema
>

export const GoogleCloudDataplexV1RunDataScanResponseSchema = Schema.Struct({
  job: Schema.optionalKey(
    GoogleCloudDataplexV1DataScanJobSchema.annotate({
      description: 'DataScanJob created by RunDataScan request.',
    }),
  ),
}).annotate({ description: 'Run DataScan Response.' })

export type GoogleCloudDataplexV1RunDataScanResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1RunDataScanResponseSchema
>

export const GoogleCloudDataplexV1RunTaskRequestSchema = Schema.Struct({})

export type GoogleCloudDataplexV1RunTaskRequest = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1RunTaskRequestSchema
>

export const GoogleCloudDataplexV1RunTaskResponseSchema = Schema.Struct({
  job: Schema.optionalKey(
    GoogleCloudDataplexV1JobSchema.annotate({ description: 'Jobs created by RunTask API.' }),
  ),
})

export type GoogleCloudDataplexV1RunTaskResponse = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1RunTaskResponseSchema
>

export const GoogleCloudDataplexV1SessionEventQueryDetailSchema = Schema.Struct({
  dataProcessedBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The data processed by the query.' }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time taken for execution of the query.' }),
  ),
  engine: Schema.optionalKey(
    Schema.Literals(['ENGINE_UNSPECIFIED', 'SPARK_SQL', 'BIGQUERY']).annotate({
      description: 'Query Execution engine.',
    }),
  ),
  queryId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique Query id identifying the query.' }),
  ),
  queryText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The query text executed.' }),
  ),
  resultSizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size of results the query produced.' }),
  ),
}).annotate({ description: 'Execution details of the query.' })

export type GoogleCloudDataplexV1SessionEventQueryDetail = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1SessionEventQueryDetailSchema
>

export const GoogleCloudDataplexV1SessionEventSchema = Schema.Struct({
  eventSucceeded: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The status of the event.' }),
  ),
  fastStartupEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the session is associated with an environment with fast startup enabled, and was created before being assigned to a user.',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'The log message.' })),
  query: Schema.optionalKey(
    GoogleCloudDataplexV1SessionEventQueryDetailSchema.annotate({
      description: 'The execution details of the query.',
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the session.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['EVENT_TYPE_UNSPECIFIED', 'START', 'STOP', 'QUERY', 'CREATE']).annotate({
      description: 'The type of the event.',
    }),
  ),
  unassignedDuration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The idle duration of a warm pooled session before it is assigned to user.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The information about the user that created the session. It will be the email address of the user.',
    }),
  ),
}).annotate({
  description:
    "These messages contain information about sessions within an environment. The monitored resource is 'Environment'.",
})

export type GoogleCloudDataplexV1SessionEvent = Schema.Schema.Type<
  typeof GoogleCloudDataplexV1SessionEventSchema
>

export const GoogleCloudLocationLocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"} ',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: "us-east1".',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type GoogleCloudLocationLocation = Schema.Schema.Type<
  typeof GoogleCloudLocationLocationSchema
>

export const GoogleCloudLocationListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(GoogleCloudLocationLocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type GoogleCloudLocationListLocationsResponse = Schema.Schema.Type<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type GoogleIamV1AuditLogConfig = Schema.Schema.Type<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, storage.googleapis.com, cloudsql.googleapis.com. allServices is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs.If there are AuditConfigs for both allServices and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted.Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts jose@example.com from DATA_READ logging, and aliya@example.com from DATA_WRITE logging.',
})

export type GoogleIamV1AuditConfig = Schema.Schema.Type<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type GoogleTypeExpr = Schema.Schema.Type<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    GoogleTypeExprSchema.annotate({
      description:
        'The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
    }),
  ),
}).annotate({ description: 'Associates members, or principals, with a role.' })

export type GoogleIamV1Binding = Schema.Schema.Type<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(GoogleIamV1BindingSchema).annotate({
      description:
        'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
})

export type GoogleIamV1Policy = Schema.Schema.Type<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    GoogleIamV1PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
    }),
  ),
}).annotate({ description: 'Request message for SetIamPolicy method.' })

export type GoogleIamV1SetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for TestIamPermissions method.' })

export type GoogleIamV1TestIamPermissionsRequest = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for TestIamPermissions method.' })

export type GoogleIamV1TestIamPermissionsResponse = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type GoogleLongrunningCancelOperationRequest = Schema.Schema.Type<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals(['ENTITY_VIEW_UNSPECIFIED', 'BASIC', 'SCHEMA', 'FULL']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const putV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1EntitySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1EntitySchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      etag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1AssetSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudLocationListLocationsResponseSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleLongrunningCancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1RunTaskRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1RunTaskResponseSchema),
})

export const getV1ParentActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListActionsResponseSchema),
})

export const getV1ParentAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListAssetsResponseSchema),
})

export const postV1ParentAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      assetId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1AssetSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListDataAttributesResponseSchema),
})

export const postV1ParentAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataAttributeId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1DataAttributeSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListContentResponseSchema),
})

export const postV1ParentContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ContentSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ContentSchema),
})

export const getV1ParentContentitemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListContentResponseSchema),
})

export const postV1ParentContentitemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ContentSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ContentSchema),
})

export const getV1ParentDataAttributeBindingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema),
})

export const postV1ParentDataAttributeBindingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataAttributeBindingId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1DataAttributeBindingSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentDataScansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListDataScansResponseSchema),
})

export const postV1ParentDataScansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataScanId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1DataScanSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentDataTaxonomiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema),
})

export const postV1ParentDataTaxonomiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataTaxonomyId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1DataTaxonomySchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['ENTITY_VIEW_UNSPECIFIED', 'TABLES', 'FILESETS'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListEntitiesResponseSchema),
})

export const postV1ParentEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1EntitySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1EntitySchema),
})

export const getV1ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListEnvironmentsResponseSchema),
})

export const postV1ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      environmentId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1EnvironmentSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListJobsResponseSchema),
})

export const getV1ParentLakesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListLakesResponseSchema),
})

export const postV1ParentLakesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      lakeId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1LakeSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentPartitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListPartitionsResponseSchema),
})

export const postV1ParentPartitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1PartitionSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1PartitionSchema),
})

export const getV1ParentSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListSessionsResponseSchema),
})

export const getV1ParentTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListTasksResponseSchema),
})

export const postV1ParentTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      taskId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1TaskSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentZonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ListZonesResponseSchema),
})

export const postV1ParentZonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      zoneId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDataplexV1ZoneSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'options.requestedPolicyVersion': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema),
})
