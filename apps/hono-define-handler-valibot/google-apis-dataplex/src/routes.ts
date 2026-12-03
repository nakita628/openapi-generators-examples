import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema = v.pipe(
  v.partial(
    v.object({
      asset: v.pipe(
        v.string(),
        v.description(
          'Resource name of one of the assets with failing security policy application. Populated for a lake or zone resource only.',
        ),
      ),
    }),
  ),
  v.description(
    'Failed to apply security policy to the managed resource(s) under a lake, zone or an asset. For a lake or zone resource, one or more underlying assets has a failure applying security policy to the associated managed resource.',
  ),
)

export type GoogleCloudDataplexV1ActionFailedSecurityPolicyApply = v.InferOutput<
  typeof GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema
>

export const GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema = v.pipe(
  v.partial(
    v.object({
      existingSchema: v.pipe(
        v.string(),
        v.description(
          'The existing and expected schema of the table. The schema is provided as a JSON formatted structure listing columns and data types.',
        ),
      ),
      newSchema: v.pipe(
        v.string(),
        v.description(
          'The new and incompatible schema within the table. The schema is provided as a JSON formatted structured listing columns and data types.',
        ),
      ),
      sampledDataLocations: v.pipe(
        v.array(v.string()),
        v.description('The list of data locations sampled and used for format/schema inference.'),
      ),
      schemaChange: v.pipe(
        v.picklist(['SCHEMA_CHANGE_UNSPECIFIED', 'INCOMPATIBLE', 'MODIFIED']),
        v.description('Whether the action relates to a schema that is incompatible or modified.'),
      ),
      table: v.pipe(v.string(), v.description('The name of the table containing invalid data.')),
    }),
  ),
  v.description('Action details for incompatible schemas detected by discovery.'),
)

export type GoogleCloudDataplexV1ActionIncompatibleDataSchema = v.InferOutput<
  typeof GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataFormatSchema = v.pipe(
  v.partial(
    v.object({
      expectedFormat: v.pipe(v.string(), v.description('The expected data format of the entity.')),
      newFormat: v.pipe(
        v.string(),
        v.description('The new unexpected data format within the entity.'),
      ),
      sampledDataLocations: v.pipe(
        v.array(v.string()),
        v.description('The list of data locations sampled and used for format/schema inference.'),
      ),
    }),
  ),
  v.description('Action details for invalid or unsupported data files detected by discovery.'),
)

export type GoogleCloudDataplexV1ActionInvalidDataFormat = v.InferOutput<
  typeof GoogleCloudDataplexV1ActionInvalidDataFormatSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Action details for invalid data arrangement.'),
)

export type GoogleCloudDataplexV1ActionInvalidDataOrganization = v.InferOutput<
  typeof GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataPartitionSchema = v.pipe(
  v.partial(
    v.object({
      expectedStructure: v.pipe(
        v.picklist(['PARTITION_STRUCTURE_UNSPECIFIED', 'CONSISTENT_KEYS', 'HIVE_STYLE_KEYS']),
        v.description('The issue type of InvalidDataPartition.'),
      ),
    }),
  ),
  v.description('Action details for invalid or unsupported partitions detected by discovery.'),
)

export type GoogleCloudDataplexV1ActionInvalidDataPartition = v.InferOutput<
  typeof GoogleCloudDataplexV1ActionInvalidDataPartitionSchema
>

export const GoogleCloudDataplexV1ActionMissingDataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Action details for absence of data detected by discovery.'),
)

export type GoogleCloudDataplexV1ActionMissingData = v.InferOutput<
  typeof GoogleCloudDataplexV1ActionMissingDataSchema
>

export const GoogleCloudDataplexV1ActionMissingResourceSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Action details for resource references in assets that cannot be located.'),
)

export type GoogleCloudDataplexV1ActionMissingResource = v.InferOutput<
  typeof GoogleCloudDataplexV1ActionMissingResourceSchema
>

export const GoogleCloudDataplexV1ActionUnauthorizedResourceSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Action details for unauthorized resource issues raised to indicate that the service account associated with the lake instance is not authorized to access or manage the resource associated with an asset.',
  ),
)

export type GoogleCloudDataplexV1ActionUnauthorizedResource = v.InferOutput<
  typeof GoogleCloudDataplexV1ActionUnauthorizedResourceSchema
>

export const GoogleCloudDataplexV1ActionSchema = v.pipe(
  v.partial(
    v.object({
      asset: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      category: v.pipe(
        v.picklist([
          'CATEGORY_UNSPECIFIED',
          'RESOURCE_MANAGEMENT',
          'SECURITY_POLICY',
          'DATA_DISCOVERY',
        ]),
        v.description('The category of issue associated with the action.'),
      ),
      dataLocations: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).',
        ),
      ),
      detectTime: v.pipe(v.string(), v.description('The time that the issue was detected.')),
      failedSecurityPolicyApply: v.pipe(
        GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema,
        v.description('Details for issues related to applying security policy.'),
      ),
      incompatibleDataSchema: v.pipe(
        GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema,
        v.description('Details for issues related to incompatible schemas detected within data.'),
      ),
      invalidDataFormat: v.pipe(
        GoogleCloudDataplexV1ActionInvalidDataFormatSchema,
        v.description('Details for issues related to invalid or unsupported data formats.'),
      ),
      invalidDataOrganization: v.pipe(
        GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema,
        v.description('Details for issues related to invalid data arrangement.'),
      ),
      invalidDataPartition: v.pipe(
        GoogleCloudDataplexV1ActionInvalidDataPartitionSchema,
        v.description(
          'Details for issues related to invalid or unsupported data partition structure.',
        ),
      ),
      issue: v.pipe(
        v.string(),
        v.description('Detailed description of the issue requiring action.'),
      ),
      lake: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      missingData: v.pipe(
        GoogleCloudDataplexV1ActionMissingDataSchema,
        v.description('Details for issues related to absence of data within managed resources.'),
      ),
      missingResource: v.pipe(
        GoogleCloudDataplexV1ActionMissingResourceSchema,
        v.description('Details for issues related to absence of a managed resource.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the action, of the form: projects/{project}/locations/{location}/lakes/{lake}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/assets/{asset}/actions/{action}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      unauthorizedResource: v.pipe(
        GoogleCloudDataplexV1ActionUnauthorizedResourceSchema,
        v.description(
          'Details for issues related to lack of permissions to access data resources.',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Action represents an issue requiring administrator action for resolution.'),
)

export type GoogleCloudDataplexV1Action = v.InferOutput<typeof GoogleCloudDataplexV1ActionSchema>

export const GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema = v.pipe(
  v.partial(
    v.object({
      delimiter: v.pipe(
        v.string(),
        v.description(
          "Optional. The delimiter being used to separate values. This defaults to ','.",
        ),
      ),
      disableTypeInference: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
        ),
      ),
      encoding: v.pipe(
        v.string(),
        v.description('Optional. The character encoding of the data. The default is UTF-8.'),
      ),
      headerRows: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
        ),
      ),
    }),
  ),
  v.description('Describe CSV and similar semi-structured data formats.'),
)

export type GoogleCloudDataplexV1AssetDiscoverySpecCsvOptions = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema = v.pipe(
  v.partial(
    v.object({
      disableTypeInference: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
        ),
      ),
      encoding: v.pipe(
        v.string(),
        v.description('Optional. The character encoding of the data. The default is UTF-8.'),
      ),
    }),
  ),
  v.description('Describe JSON data format.'),
)

export type GoogleCloudDataplexV1AssetDiscoverySpecJsonOptions = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecSchema = v.pipe(
  v.partial(
    v.object({
      csvOptions: v.pipe(
        GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema,
        v.description('Optional. Configuration for CSV data.'),
      ),
      enabled: v.pipe(v.boolean(), v.description('Optional. Whether discovery is enabled.')),
      excludePatterns: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
        ),
      ),
      includePatterns: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
        ),
      ),
      jsonOptions: v.pipe(
        GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema,
        v.description('Optional. Configuration for Json data.'),
      ),
      schedule: v.pipe(
        v.string(),
        v.description(
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
        ),
      ),
    }),
  ),
  v.description('Settings to manage the metadata discovery and publishing for an asset.'),
)

export type GoogleCloudDataplexV1AssetDiscoverySpec = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecSchema
>

export const GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema = v.pipe(
  v.partial(
    v.object({
      dataItems: v.pipe(
        v.string(),
        v.description('The count of data items within the referenced resource.'),
      ),
      dataSize: v.pipe(
        v.string(),
        v.description('The number of stored data bytes within the referenced resource.'),
      ),
      filesets: v.pipe(
        v.string(),
        v.description('The count of fileset entities within the referenced resource.'),
      ),
      tables: v.pipe(
        v.string(),
        v.description('The count of table entities within the referenced resource.'),
      ),
    }),
  ),
  v.description('The aggregated data statistics for the asset reported by discovery.'),
)

export type GoogleCloudDataplexV1AssetDiscoveryStatusStats = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema
>

export const GoogleCloudDataplexV1AssetDiscoveryStatusSchema = v.pipe(
  v.partial(
    v.object({
      lastRunDuration: v.pipe(v.string(), v.description('The duration of the last discovery run.')),
      lastRunTime: v.pipe(v.string(), v.description('The start time of the last discovery run.')),
      message: v.pipe(v.string(), v.description('Additional information about the current state.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'SCHEDULED', 'IN_PROGRESS', 'PAUSED', 'DISABLED']),
        v.description('The current status of the discovery feature.'),
      ),
      stats: v.pipe(
        GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema,
        v.description('Data Stats of the asset reported by discovery.'),
      ),
      updateTime: v.pipe(v.string(), v.description('Last update time of the status.')),
    }),
  ),
  v.description('Status of discovery for an asset.'),
)

export type GoogleCloudDataplexV1AssetDiscoveryStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusSchema
>

export const GoogleCloudDataplexV1AssetResourceSpecSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. Relative name of the cloud resource that contains the data that is being managed within a lake. For example: projects/{project_number}/buckets/{bucket_id} projects/{project_number}/datasets/{dataset_id}',
        ),
      ),
      readAccessMode: v.pipe(
        v.picklist(['ACCESS_MODE_UNSPECIFIED', 'DIRECT', 'MANAGED']),
        v.description(
          'Optional. Determines how read permissions are handled for each asset and their associated tables. Only available to storage buckets assets.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'STORAGE_BUCKET', 'BIGQUERY_DATASET']),
        v.description('Required. Immutable. Type of resource.'),
      ),
    }),
  ),
  v.description('Identifies the cloud resource that is referenced by this asset.'),
)

export type GoogleCloudDataplexV1AssetResourceSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetResourceSpecSchema
>

export const GoogleCloudDataplexV1AssetResourceStatusSchema = v.pipe(
  v.partial(
    v.object({
      managedAccessIdentity: v.pipe(
        v.string(),
        v.description('Output only. Service account associated with the BigQuery Connection.'),
        v.metadata({ readOnly: true }),
      ),
      message: v.pipe(v.string(), v.description('Additional information about the current state.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'READY', 'ERROR']),
        v.description('The current state of the managed resource.'),
      ),
      updateTime: v.pipe(v.string(), v.description('Last update time of the status.')),
    }),
  ),
  v.description('Status of the resource referenced by an asset.'),
)

export type GoogleCloudDataplexV1AssetResourceStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetResourceStatusSchema
>

export const GoogleCloudDataplexV1AssetSecurityStatusSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Additional information about the current state.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'READY', 'APPLYING', 'ERROR']),
        v.description('The current state of the security policy applied to the attached resource.'),
      ),
      updateTime: v.pipe(v.string(), v.description('Last update time of the status.')),
    }),
  ),
  v.description(
    'Security policy status of the asset. Data security policy, i.e., readers, writers & owners, should be specified in the lake/zone/asset IAM policy.',
  ),
)

export type GoogleCloudDataplexV1AssetSecurityStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetSecurityStatusSchema
>

export const GoogleCloudDataplexV1AssetSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the asset was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the asset.')),
      discoverySpec: v.pipe(
        GoogleCloudDataplexV1AssetDiscoverySpecSchema,
        v.description(
          'Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.',
        ),
      ),
      discoveryStatus: v.pipe(
        GoogleCloudDataplexV1AssetDiscoveryStatusSchema,
        v.description(
          'Output only. Status of the discovery feature applied to data referenced by this asset.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('Optional. User friendly display name.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User defined labels for the asset.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      resourceSpec: v.pipe(
        GoogleCloudDataplexV1AssetResourceSpecSchema,
        v.description('Required. Specification of the resource that is referenced by this asset.'),
      ),
      resourceStatus: v.pipe(
        GoogleCloudDataplexV1AssetResourceStatusSchema,
        v.description('Output only. Status of the resource referenced by this asset.'),
        v.metadata({ readOnly: true }),
      ),
      securityStatus: v.pipe(
        GoogleCloudDataplexV1AssetSecurityStatusSchema,
        v.description(
          'Output only. Status of the security policy applied to resource referenced by this asset.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
        v.description('Output only. Current state of the asset.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the asset was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'An asset represents a cloud resource that is being managed within a lake as a member of a zone.',
  ),
)

export type GoogleCloudDataplexV1Asset = v.InferOutput<typeof GoogleCloudDataplexV1AssetSchema>

export const GoogleCloudDataplexV1AssetStatusSchema = v.pipe(
  v.partial(
    v.object({
      activeAssets: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of active assets.'),
      ),
      securityPolicyApplyingAssets: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of assets that are in process of updating the security policy on attached resources.',
        ),
      ),
      updateTime: v.pipe(v.string(), v.description('Last update time of the status.')),
    }),
  ),
  v.description('Aggregated status of the underlying assets of a lake or zone.'),
)

export type GoogleCloudDataplexV1AssetStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1AssetStatusSchema
>

export const GoogleCloudDataplexV1CancelJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Cancel task jobs.'),
)

export type GoogleCloudDataplexV1CancelJobRequest = v.InferOutput<
  typeof GoogleCloudDataplexV1CancelJobRequestSchema
>

export const GoogleCloudDataplexV1ContentNotebookSchema = v.pipe(
  v.partial(
    v.object({
      kernelType: v.pipe(
        v.picklist(['KERNEL_TYPE_UNSPECIFIED', 'PYTHON3']),
        v.description('Required. Kernel Type of the notebook.'),
      ),
    }),
  ),
  v.description('Configuration for Notebook content.'),
)

export type GoogleCloudDataplexV1ContentNotebook = v.InferOutput<
  typeof GoogleCloudDataplexV1ContentNotebookSchema
>

export const GoogleCloudDataplexV1ContentSqlScriptSchema = v.pipe(
  v.partial(
    v.object({
      engine: v.pipe(
        v.picklist(['QUERY_ENGINE_UNSPECIFIED', 'SPARK']),
        v.description('Required. Query Engine to be used for the Sql Query.'),
      ),
    }),
  ),
  v.description('Configuration for the Sql Script content.'),
)

export type GoogleCloudDataplexV1ContentSqlScript = v.InferOutput<
  typeof GoogleCloudDataplexV1ContentSqlScriptSchema
>

export const GoogleCloudDataplexV1ContentSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Content creation time.'),
        v.metadata({ readOnly: true }),
      ),
      dataText: v.pipe(v.string(), v.description('Required. Content data in string format.')),
      description: v.pipe(v.string(), v.description('Optional. Description of the content.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User defined labels for the content.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
        ),
        v.metadata({ readOnly: true }),
      ),
      notebook: v.pipe(
        GoogleCloudDataplexV1ContentNotebookSchema,
        v.description('Notebook related configurations.'),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
        ),
      ),
      sqlScript: v.pipe(
        GoogleCloudDataplexV1ContentSqlScriptSchema,
        v.description('Sql Script related configurations.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the content was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Content represents a user-visible notebook or a sql script'),
)

export type GoogleCloudDataplexV1Content = v.InferOutput<typeof GoogleCloudDataplexV1ContentSchema>

export const GoogleCloudDataplexV1DataAccessSpecSchema = v.pipe(
  v.partial(
    v.object({
      readers: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on data stored within resources.',
        ),
      ),
    }),
  ),
  v.description(
    'DataAccessSpec holds the access control configuration to be enforced on data stored within resources (eg: rows, columns in BigQuery Tables). When associated with data, the data is only accessible to principals explicitly granted access through the DataAccessSpec. Principals with access to the containing resource are not implicitly granted access.',
  ),
)

export type GoogleCloudDataplexV1DataAccessSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1DataAccessSpecSchema
>

export const GoogleCloudDataplexV1ResourceAccessSpecSchema = v.pipe(
  v.partial(
    v.object({
      owners: v.pipe(
        v.array(v.string()),
        v.description('Optional. The set of principals to be granted owner role on the resource.'),
      ),
      readers: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on the resource.',
        ),
      ),
      writers: v.pipe(
        v.array(v.string()),
        v.description('Optional. The set of principals to be granted writer role on the resource.'),
      ),
    }),
  ),
  v.description(
    'ResourceAccessSpec holds the access control configuration to be enforced on the resources, for example, Cloud Storage bucket, BigQuery dataset, BigQuery table.',
  ),
)

export type GoogleCloudDataplexV1ResourceAccessSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1ResourceAccessSpecSchema
>

export const GoogleCloudDataplexV1DataAttributeSchema = v.pipe(
  v.partial(
    v.object({
      attributeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of child attributes present for this attribute.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the DataAttribute was created.'),
        v.metadata({ readOnly: true }),
      ),
      dataAccessSpec: v.pipe(
        GoogleCloudDataplexV1DataAccessSpecSchema,
        v.description(
          'Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables).',
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the DataAttribute.')),
      displayName: v.pipe(v.string(), v.description('Optional. User friendly display name.')),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User-defined labels for the DataAttribute.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the dataAttribute, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      parentId: v.pipe(
        v.string(),
        v.description(
          'Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4',
        ),
      ),
      resourceAccessSpec: v.pipe(
        GoogleCloudDataplexV1ResourceAccessSpecSchema,
        v.description(
          'Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table).',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the DataAttribute was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Denotes one dataAttribute in a dataTaxonomy, for example, PII. DataAttribute resources can be defined in a hierarchy. A single dataAttribute resource can contain specs of multiple types PII - ResourceAccessSpec : - readers :foo@bar.com - DataAccessSpec : - readers :bar@foo.com ',
  ),
)

export type GoogleCloudDataplexV1DataAttribute = v.InferOutput<
  typeof GoogleCloudDataplexV1DataAttributeSchema
>

export const GoogleCloudDataplexV1DataAttributeBindingPathSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. List of attributes to be associated with the path of the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Required. The name identifier of the path. Nested columns should be of the form: 'address.city'.",
        ),
      ),
    }),
  ),
  v.description(
    'Represents a subresource of the given resource, and associated bindings with it. Currently supported subresources are column and partition schema fields within a table.',
  ),
)

export type GoogleCloudDataplexV1DataAttributeBindingPath = v.InferOutput<
  typeof GoogleCloudDataplexV1DataAttributeBindingPathSchema
>

export const GoogleCloudDataplexV1DataAttributeBindingSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the DataAttributeBinding was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional. Description of the DataAttributeBinding.'),
      ),
      displayName: v.pipe(v.string(), v.description('Optional. User friendly display name.')),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User-defined labels for the DataAttributeBinding.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the Data Attribute Binding, of the form: projects/{project_number}/locations/{location}/dataAttributeBindings/{data_attribute_binding_id}',
        ),
        v.metadata({ readOnly: true }),
      ),
      paths: v.pipe(
        v.array(GoogleCloudDataplexV1DataAttributeBindingPathSchema),
        v.description(
          'Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.',
        ),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the DataAttributeBinding was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "DataAttributeBinding represents binding of attributes to resources. Eg: Bind 'CustomerInfo' entity with 'PII' attribute.",
  ),
)

export type GoogleCloudDataplexV1DataAttributeBinding = v.InferOutput<
  typeof GoogleCloudDataplexV1DataAttributeBindingSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema =
  v.pipe(
    v.partial(
      v.object({
        average: v.pipe(
          v.number(),
          v.description(
            'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
          ),
        ),
        max: v.pipe(
          v.number(),
          v.description(
            'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
          ),
        ),
        min: v.pipe(
          v.number(),
          v.description(
            'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
          ),
        ),
        quartiles: v.pipe(
          v.array(v.number()),
          v.description(
            'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
          ),
        ),
        standardDeviation: v.pipe(
          v.number(),
          v.description(
            'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
          ),
        ),
      }),
    ),
    v.description('The profile information for a double type field.'),
  )

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfo =
  v.InferOutput<
    typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema
  >

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema =
  v.pipe(
    v.partial(
      v.object({
        average: v.pipe(
          v.number(),
          v.description(
            'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
          ),
        ),
        max: v.pipe(
          v.string(),
          v.description(
            'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
          ),
        ),
        min: v.pipe(
          v.string(),
          v.description(
            'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
          ),
        ),
        quartiles: v.pipe(
          v.array(v.string()),
          v.description(
            'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
          ),
        ),
        standardDeviation: v.pipe(
          v.number(),
          v.description(
            'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
          ),
        ),
      }),
    ),
    v.description('The profile information for an integer type field.'),
  )

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfo =
  v.InferOutput<
    typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema
  >

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema =
  v.pipe(
    v.partial(
      v.object({
        averageLength: v.pipe(
          v.number(),
          v.description('Average length of non-null values in the scanned data.'),
        ),
        maxLength: v.pipe(
          v.string(),
          v.description('Maximum length of non-null values in the scanned data.'),
        ),
        minLength: v.pipe(
          v.string(),
          v.description('Minimum length of non-null values in the scanned data.'),
        ),
      }),
    ),
    v.description('The profile information for a string type field.'),
  )

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfo =
  v.InferOutput<
    typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema
  >

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.string(),
        v.description('Count of the corresponding value in the scanned data.'),
      ),
      value: v.pipe(v.string(), v.description('String value of a top N non-null value.')),
    }),
  ),
  v.description('Top N non-null values in the scanned data.'),
)

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValue = v.InferOutput<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema = v.pipe(
  v.partial(
    v.object({
      distinctRatio: v.pipe(
        v.number(),
        v.description(
          'Ratio of rows with distinct values against total scanned rows. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
        ),
      ),
      doubleProfile: v.pipe(
        GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema,
        v.description('Double type field information.'),
      ),
      integerProfile: v.pipe(
        GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema,
        v.description('Integer type field information.'),
      ),
      nullRatio: v.pipe(
        v.number(),
        v.description('Ratio of rows with null value against total scanned rows.'),
      ),
      stringProfile: v.pipe(
        GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema,
        v.description('String type field information.'),
      ),
      topNValues: v.pipe(
        v.array(GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema),
        v.description(
          'The list of top N non-null values and number of times they occur in the scanned data. N is 10 or equal to the number of distinct values in the field, whichever is smaller. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
        ),
      ),
    }),
  ),
  v.description('The profile information for each field type.'),
)

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfo = v.InferOutput<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.string(),
        v.description(
          'The mode of the field. Possible values include: REQUIRED, if it is a required field. NULLABLE, if it is an optional field. REPEATED, if it is a repeated field.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the field.')),
      profile: v.pipe(
        GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema,
        v.description('Profile information for the corresponding field.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The data type retrieved from the schema of the data source. For instance, for a BigQuery native table, it is the BigQuery Table Schema (https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#tablefieldschema). For a Dataplex Entity, it is the Entity Schema (https://cloud.google.com/dataplex/docs/reference/rpc/google.cloud.dataplex.v1#type_3).',
        ),
      ),
    }),
  ),
  v.description('A field within a table.'),
)

export type GoogleCloudDataplexV1DataProfileResultProfileField = v.InferOutput<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(GoogleCloudDataplexV1DataProfileResultProfileFieldSchema),
        v.description('List of fields with structural and profile information for each field.'),
      ),
    }),
  ),
  v.description('Contains name, type, mode and field type specific profile information.'),
)

export type GoogleCloudDataplexV1DataProfileResultProfile = v.InferOutput<
  typeof GoogleCloudDataplexV1DataProfileResultProfileSchema
>

export const GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(v.string(), v.description('Value that marks the end of the range.')),
      field: v.pipe(
        v.string(),
        v.description(
          'The field that contains values which monotonically increases over time (e.g. a timestamp column).',
        ),
      ),
      start: v.pipe(v.string(), v.description('Value that marks the start of the range.')),
    }),
  ),
  v.description('A data range denoted by a pair of start/end values of a field.'),
)

export type GoogleCloudDataplexV1ScannedDataIncrementalField = v.InferOutput<
  typeof GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema
>

export const GoogleCloudDataplexV1ScannedDataSchema = v.pipe(
  v.partial(
    v.object({
      incrementalField: v.pipe(
        GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema,
        v.description('The range denoted by values of an incremental field'),
      ),
    }),
  ),
  v.description('The data scanned during processing (e.g. in incremental DataScan)'),
)

export type GoogleCloudDataplexV1ScannedData = v.InferOutput<
  typeof GoogleCloudDataplexV1ScannedDataSchema
>

export const GoogleCloudDataplexV1DataProfileResultSchema = v.pipe(
  v.partial(
    v.object({
      profile: v.pipe(
        GoogleCloudDataplexV1DataProfileResultProfileSchema,
        v.description('The profile information per field.'),
      ),
      rowCount: v.pipe(v.string(), v.description('The count of rows scanned.')),
      scannedData: v.pipe(
        GoogleCloudDataplexV1ScannedDataSchema,
        v.description('The data scanned for this result.'),
      ),
    }),
  ),
  v.description(
    'DataProfileResult defines the output of DataProfileScan. Each field of the table will have field type specific profile result.',
  ),
)

export type GoogleCloudDataplexV1DataProfileResult = v.InferOutput<
  typeof GoogleCloudDataplexV1DataProfileResultSchema
>

export const GoogleCloudDataplexV1DataProfileSpecSchema = v.pipe(
  v.partial(v.object({})),
  v.description('DataProfileScan related setting.'),
)

export type GoogleCloudDataplexV1DataProfileSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1DataProfileSpecSchema
>

export const GoogleCloudDataplexV1DataQualityDimensionResultSchema = v.pipe(
  v.partial(
    v.object({
      passed: v.pipe(v.boolean(), v.description('Whether the dimension passed or failed.')),
    }),
  ),
  v.description(
    'DataQualityDimensionResult provides a more detailed, per-dimension view of the results.',
  ),
)

export type GoogleCloudDataplexV1DataQualityDimensionResult = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityDimensionResultSchema
>

export const GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Evaluates whether each column value is null.'),
)

export type GoogleCloudDataplexV1DataQualityRuleNonNullExpectation = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema = v.pipe(
  v.partial(
    v.object({
      maxValue: v.pipe(
        v.string(),
        v.description(
          'Optional. The maximum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
        ),
      ),
      minValue: v.pipe(
        v.string(),
        v.description(
          'Optional. The minimum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
        ),
      ),
      strictMaxEnabled: v.pipe(
        v.boolean(),
        v.description(
          "Optional. Whether each value needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
        ),
      ),
      strictMinEnabled: v.pipe(
        v.boolean(),
        v.description(
          "Optional. Whether each value needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
        ),
      ),
    }),
  ),
  v.description('Evaluates whether each column value lies between a specified range.'),
)

export type GoogleCloudDataplexV1DataQualityRuleRangeExpectation = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema = v.pipe(
  v.partial(
    v.object({
      regex: v.pipe(
        v.string(),
        v.description('A regular expression the column value is expected to match.'),
      ),
    }),
  ),
  v.description('Evaluates whether each column value matches a specified regex.'),
)

export type GoogleCloudDataplexV1DataQualityRuleRegexExpectation = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema = v.pipe(
  v.partial(v.object({ sqlExpression: v.pipe(v.string(), v.description('The SQL expression.')) })),
  v.description(
    'Evaluates whether each row passes the specified condition.The SQL expression needs to use BigQuery standard SQL syntax and should produce a boolean value per row as the result.Example: col1 >= 0 AND col2 < 10',
  ),
)

export type GoogleCloudDataplexV1DataQualityRuleRowConditionExpectation = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema = v.pipe(
  v.partial(
    v.object({
      values: v.pipe(v.array(v.string()), v.description('Expected values for the column value.')),
    }),
  ),
  v.description('Evaluates whether each column value is contained by a specified set.'),
)

export type GoogleCloudDataplexV1DataQualityRuleSetExpectation = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema = v.pipe(
  v.partial(
    v.object({
      maxValue: v.pipe(
        v.string(),
        v.description(
          'The maximum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
        ),
      ),
      minValue: v.pipe(
        v.string(),
        v.description(
          'The minimum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
        ),
      ),
      statistic: v.pipe(
        v.picklist(['STATISTIC_UNDEFINED', 'MEAN', 'MIN', 'MAX']),
        v.description('The aggregate metric to evaluate.'),
      ),
      strictMaxEnabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether column statistic needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
        ),
      ),
      strictMinEnabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether column statistic needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
        ),
      ),
    }),
  ),
  v.description('Evaluates whether the column aggregate statistic lies between a specified range.'),
)

export type GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectation = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema = v.pipe(
  v.partial(v.object({ sqlExpression: v.pipe(v.string(), v.description('The SQL expression.')) })),
  v.description(
    'Evaluates whether the provided expression is true.The SQL expression needs to use BigQuery standard SQL syntax and should produce a scalar boolean result.Example: MIN(col1) >= 0',
  ),
)

export type GoogleCloudDataplexV1DataQualityRuleTableConditionExpectation = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Evaluates whether the column has duplicates.'),
)

export type GoogleCloudDataplexV1DataQualityRuleUniquenessExpectation = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(
        v.string(),
        v.description('Optional. The unnested column which this rule is evaluated against.'),
      ),
      dimension: v.pipe(
        v.string(),
        v.description(
          'Required. The dimension a rule belongs to. Results are also aggregated at the dimension level. Supported dimensions are "COMPLETENESS", "ACCURACY", "CONSISTENCY", "VALIDITY", "UNIQUENESS", "INTEGRITY"',
        ),
      ),
      ignoreNull: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Rows with null values will automatically fail a rule, unless ignore_null is true. In that case, such null rows are trivially considered passing.Only applicable to ColumnMap rules.',
        ),
      ),
      nonNullExpectation: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema,
        v.description('ColumnMap rule which evaluates whether each column value is null.'),
      ),
      rangeExpectation: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema,
        v.description(
          'ColumnMap rule which evaluates whether each column value lies between a specified range.',
        ),
      ),
      regexExpectation: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema,
        v.description(
          'ColumnMap rule which evaluates whether each column value matches a specified regex.',
        ),
      ),
      rowConditionExpectation: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema,
        v.description(
          'Table rule which evaluates whether each row passes the specified condition.',
        ),
      ),
      setExpectation: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema,
        v.description(
          'ColumnMap rule which evaluates whether each column value is contained by a specified set.',
        ),
      ),
      statisticRangeExpectation: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema,
        v.description(
          'ColumnAggregate rule which evaluates whether the column aggregate statistic lies between a specified range.',
        ),
      ),
      tableConditionExpectation: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema,
        v.description('Table rule which evaluates whether the provided expression is true.'),
      ),
      threshold: v.pipe(
        v.number(),
        v.description(
          'Optional. The minimum ratio of passing_rows / total_rows required to pass this rule, with a range of 0.0, 1.0.0 indicates default value (i.e. 1.0).',
        ),
      ),
      uniquenessExpectation: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema,
        v.description('ColumnAggregate rule which evaluates whether the column has duplicates.'),
      ),
    }),
  ),
  v.description('A rule captures data quality intent about a data source.'),
)

export type GoogleCloudDataplexV1DataQualityRule = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleSchema
>

export const GoogleCloudDataplexV1DataQualityRuleResultSchema = v.pipe(
  v.partial(
    v.object({
      evaluatedCount: v.pipe(
        v.string(),
        v.description(
          'The number of rows a rule was evaluated against. This field is only valid for ColumnMap type rules.Evaluated count can be configured to either include all rows (default) - with null rows automatically failing rule evaluation, or exclude null rows from the evaluated_count, by setting ignore_nulls = true.',
        ),
      ),
      failingRowsQuery: v.pipe(
        v.string(),
        v.description(
          'The query to find rows that did not pass this rule. Only applies to ColumnMap and RowCondition rules.',
        ),
      ),
      nullCount: v.pipe(
        v.string(),
        v.description('The number of rows with null values in the specified column.'),
      ),
      passRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of passed_count / evaluated_count. This field is only valid for ColumnMap type rules.',
        ),
      ),
      passed: v.pipe(v.boolean(), v.description('Whether the rule passed or failed.')),
      passedCount: v.pipe(
        v.string(),
        v.description(
          'The number of rows which passed a rule evaluation. This field is only valid for ColumnMap type rules.',
        ),
      ),
      rule: v.pipe(
        GoogleCloudDataplexV1DataQualityRuleSchema,
        v.description('The rule specified in the DataQualitySpec, as is.'),
      ),
    }),
  ),
  v.description('DataQualityRuleResult provides a more detailed, per-rule view of the results.'),
)

export type GoogleCloudDataplexV1DataQualityRuleResult = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityRuleResultSchema
>

export const GoogleCloudDataplexV1DataQualityResultSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.array(GoogleCloudDataplexV1DataQualityDimensionResultSchema),
        v.description('A list of results at the dimension level.'),
      ),
      passed: v.pipe(
        v.boolean(),
        v.description('Overall data quality result -- true if all rules passed.'),
      ),
      rowCount: v.pipe(v.string(), v.description('The count of rows processed.')),
      rules: v.pipe(
        v.array(GoogleCloudDataplexV1DataQualityRuleResultSchema),
        v.description('A list of all the rules in a job, and their results.'),
      ),
      scannedData: v.pipe(
        GoogleCloudDataplexV1ScannedDataSchema,
        v.description('The data scanned for this result.'),
      ),
    }),
  ),
  v.description('The output of a DataQualityScan.'),
)

export type GoogleCloudDataplexV1DataQualityResult = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualityResultSchema
>

export const GoogleCloudDataplexV1DataQualitySpecSchema = v.pipe(
  v.partial(
    v.object({
      rules: v.pipe(
        v.array(GoogleCloudDataplexV1DataQualityRuleSchema),
        v.description(
          'The list of rules to evaluate against a data source. At least one rule is required.',
        ),
      ),
    }),
  ),
  v.description('DataQualityScan related setting.'),
)

export type GoogleCloudDataplexV1DataQualitySpec = v.InferOutput<
  typeof GoogleCloudDataplexV1DataQualitySpecSchema
>

export const GoogleCloudDataplexV1DataSourceSchema = v.pipe(
  v.partial(
    v.object({
      entity: v.pipe(
        v.string(),
        v.description(
          'Immutable. The Dataplex entity that represents the data source (e.g. BigQuery table) for DataScan, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{entity_id}.',
        ),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Immutable. The service-qualified full resource name of the cloud resource for a DataScan job to scan against. The field could be: BigQuery table of type "TABLE" for DataProfileScan/DataQualityScan Format: //bigquery.googleapis.com/projects/PROJECT_ID/datasets/DATASET_ID/tables/TABLE_ID',
        ),
      ),
    }),
  ),
  v.description('The data source for DataScan.'),
)

export type GoogleCloudDataplexV1DataSource = v.InferOutput<
  typeof GoogleCloudDataplexV1DataSourceSchema
>

export const GoogleCloudDataplexV1TriggerOnDemandSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The scan runs once via RunDataScan API.'),
)

export type GoogleCloudDataplexV1TriggerOnDemand = v.InferOutput<
  typeof GoogleCloudDataplexV1TriggerOnDemandSchema
>

export const GoogleCloudDataplexV1TriggerScheduleSchema = v.pipe(
  v.partial(
    v.object({
      cron: v.pipe(
        v.string(),
        v.description(
          'Required. Cron (https://en.wikipedia.org/wiki/Cron) schedule for running scans periodically.To explicitly set a timezone in the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database (wikipedia (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List)). For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.This field is required for Schedule scans.',
        ),
      ),
    }),
  ),
  v.description('The scan is scheduled to run periodically.'),
)

export type GoogleCloudDataplexV1TriggerSchedule = v.InferOutput<
  typeof GoogleCloudDataplexV1TriggerScheduleSchema
>

export const GoogleCloudDataplexV1TriggerSchema = v.pipe(
  v.partial(
    v.object({
      onDemand: v.pipe(
        GoogleCloudDataplexV1TriggerOnDemandSchema,
        v.description('The scan runs once via RunDataScan API.'),
      ),
      schedule: v.pipe(
        GoogleCloudDataplexV1TriggerScheduleSchema,
        v.description('The scan is scheduled to run periodically.'),
      ),
    }),
  ),
  v.description('DataScan scheduling and trigger settings.'),
)

export type GoogleCloudDataplexV1Trigger = v.InferOutput<typeof GoogleCloudDataplexV1TriggerSchema>

export const GoogleCloudDataplexV1DataScanExecutionSpecSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        v.string(),
        v.description(
          'Immutable. The unnested field (of type Date or Timestamp) that contains values which monotonically increase over time.If not specified, a data scan will run for all data in the table.',
        ),
      ),
      trigger: v.pipe(
        GoogleCloudDataplexV1TriggerSchema,
        v.description(
          'Optional. Spec related to how often and when a scan should be triggered.If not specified, the default is OnDemand, which means the scan will not run until the user calls RunDataScan API.',
        ),
      ),
    }),
  ),
  v.description('DataScan execution settings.'),
)

export type GoogleCloudDataplexV1DataScanExecutionSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1DataScanExecutionSpecSchema
>

export const GoogleCloudDataplexV1DataScanExecutionStatusSchema = v.pipe(
  v.partial(
    v.object({
      latestJobEndTime: v.pipe(
        v.string(),
        v.description('The time when the latest DataScanJob ended.'),
      ),
      latestJobStartTime: v.pipe(
        v.string(),
        v.description('The time when the latest DataScanJob started.'),
      ),
    }),
  ),
  v.description('Status of the data scan execution.'),
)

export type GoogleCloudDataplexV1DataScanExecutionStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1DataScanExecutionStatusSchema
>

export const GoogleCloudDataplexV1DataScanSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the scan was created.'),
        v.metadata({ readOnly: true }),
      ),
      data: v.pipe(
        GoogleCloudDataplexV1DataSourceSchema,
        v.description('Required. The data source for DataScan.'),
      ),
      dataProfileResult: v.pipe(
        GoogleCloudDataplexV1DataProfileResultSchema,
        v.description('Output only. The result of the data profile scan.'),
        v.metadata({ readOnly: true }),
      ),
      dataProfileSpec: v.pipe(
        GoogleCloudDataplexV1DataProfileSpecSchema,
        v.description('DataProfileScan related setting.'),
      ),
      dataQualityResult: v.pipe(
        GoogleCloudDataplexV1DataQualityResultSchema,
        v.description('Output only. The result of the data quality scan.'),
        v.metadata({ readOnly: true }),
      ),
      dataQualitySpec: v.pipe(
        GoogleCloudDataplexV1DataQualitySpecSchema,
        v.description('DataQualityScan related setting.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional. Description of the scan. Must be between 1-1024 characters.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Optional. User friendly display name. Must be between 1-256 characters.'),
      ),
      executionSpec: v.pipe(
        GoogleCloudDataplexV1DataScanExecutionSpecSchema,
        v.description(
          'Optional. DataScan execution settings.If not specified, the fields in it will use their default values.',
        ),
      ),
      executionStatus: v.pipe(
        GoogleCloudDataplexV1DataScanExecutionStatusSchema,
        v.description('Output only. Status of the data scan execution.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User-defined labels for the scan.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the scan, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
        v.description('Output only. Current state of the DataScan.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE']),
        v.description('Output only. The type of DataScan.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the scan was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a user-visible job which provides the insights for the related data source.For example: Data Quality: generates queries based on the rules and runs against the data to get data quality check results. Data Profile: analyzes the data in table(s) and generates insights about the structure, content and relationships (such as null percent, cardinality, min/max/mean, etc).',
  ),
)

export type GoogleCloudDataplexV1DataScan = v.InferOutput<
  typeof GoogleCloudDataplexV1DataScanSchema
>

export const GoogleCloudDataplexV1DataScanEventDataProfileResultSchema = v.pipe(
  v.partial(
    v.object({
      rowCount: v.pipe(
        v.string(),
        v.description('The count of rows processed in the data scan job.'),
      ),
    }),
  ),
  v.description('Data profile result for data scan job.'),
)

export type GoogleCloudDataplexV1DataScanEventDataProfileResult = v.InferOutput<
  typeof GoogleCloudDataplexV1DataScanEventDataProfileResultSchema
>

export const GoogleCloudDataplexV1DataScanEventDataQualityResultSchema = v.pipe(
  v.partial(
    v.object({
      dimensionPassed: v.pipe(
        v.record(v.string(), v.boolean()),
        v.description(
          'The result of each dimension for data quality result. The key of the map is the name of the dimension. The value is the bool value depicting whether the dimension result was pass or not.',
        ),
      ),
      passed: v.pipe(
        v.boolean(),
        v.description('Whether the data quality result was pass or not.'),
      ),
      rowCount: v.pipe(
        v.string(),
        v.description('The count of rows processed in the data scan job.'),
      ),
    }),
  ),
  v.description('Data quality result for data scan job.'),
)

export type GoogleCloudDataplexV1DataScanEventDataQualityResult = v.InferOutput<
  typeof GoogleCloudDataplexV1DataScanEventDataQualityResultSchema
>

export const GoogleCloudDataplexV1DataScanEventSchema = v.pipe(
  v.partial(
    v.object({
      dataProfile: v.pipe(
        GoogleCloudDataplexV1DataScanEventDataProfileResultSchema,
        v.description('Data profile result for data profile type data scan.'),
      ),
      dataQuality: v.pipe(
        GoogleCloudDataplexV1DataScanEventDataQualityResultSchema,
        v.description('Data quality result for data quality type data scan.'),
      ),
      dataSource: v.pipe(v.string(), v.description('The data source of the data scan')),
      endTime: v.pipe(v.string(), v.description('The time when the data scan job finished.')),
      jobId: v.pipe(
        v.string(),
        v.description('The identifier of the specific data scan job this log entry is for.'),
      ),
      message: v.pipe(v.string(), v.description('The message describing the data scan job event.')),
      scope: v.pipe(
        v.picklist(['SCOPE_UNSPECIFIED', 'FULL', 'INCREMENTAL']),
        v.description('The scope of the data scan (e.g. full, incremental).'),
      ),
      specVersion: v.pipe(
        v.string(),
        v.description('A version identifier of the spec which was used to execute this job.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('The time when the data scan job started to run.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'STARTED', 'SUCCEEDED', 'FAILED', 'CANCELLED']),
        v.description('The status of the data scan job.'),
      ),
      trigger: v.pipe(
        v.picklist(['TRIGGER_UNSPECIFIED', 'ON_DEMAND', 'SCHEDULE']),
        v.description('The trigger type of the data scan job.'),
      ),
      type: v.pipe(
        v.picklist(['SCAN_TYPE_UNSPECIFIED', 'DATA_PROFILE', 'DATA_QUALITY']),
        v.description('The type of the data scan.'),
      ),
    }),
  ),
  v.description(
    "These messages contain information about the execution of a datascan. The monitored resource is 'DataScan'",
  ),
)

export type GoogleCloudDataplexV1DataScanEvent = v.InferOutput<
  typeof GoogleCloudDataplexV1DataScanEventSchema
>

export const GoogleCloudDataplexV1DataScanJobSchema = v.pipe(
  v.partial(
    v.object({
      dataProfileResult: v.pipe(
        GoogleCloudDataplexV1DataProfileResultSchema,
        v.description('Output only. The result of the data profile scan.'),
        v.metadata({ readOnly: true }),
      ),
      dataProfileSpec: v.pipe(
        GoogleCloudDataplexV1DataProfileSpecSchema,
        v.description('Output only. DataProfileScan related setting.'),
        v.metadata({ readOnly: true }),
      ),
      dataQualityResult: v.pipe(
        GoogleCloudDataplexV1DataQualityResultSchema,
        v.description('Output only. The result of the data quality scan.'),
        v.metadata({ readOnly: true }),
      ),
      dataQualitySpec: v.pipe(
        GoogleCloudDataplexV1DataQualitySpecSchema,
        v.description('Output only. DataQualityScan related setting.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the DataScanJob ended.'),
        v.metadata({ readOnly: true }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Output only. Additional information about the current state.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the DataScanJob, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}/jobs/{job_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the DataScanJob was started.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'RUNNING',
          'CANCELING',
          'CANCELLED',
          'SUCCEEDED',
          'FAILED',
          'PENDING',
        ]),
        v.description('Output only. Execution state for the DataScanJob.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE']),
        v.description('Output only. The type of the parent DataScan.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. System generated globally unique ID for the DataScanJob.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A DataScanJob represents an instance of DataScan execution.'),
)

export type GoogleCloudDataplexV1DataScanJob = v.InferOutput<
  typeof GoogleCloudDataplexV1DataScanJobSchema
>

export const GoogleCloudDataplexV1DataTaxonomySchema = v.pipe(
  v.partial(
    v.object({
      attributeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of attributes in the DataTaxonomy.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the DataTaxonomy was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the DataTaxonomy.')),
      displayName: v.pipe(v.string(), v.description('Optional. User friendly display name.')),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User-defined labels for the DataTaxonomy.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the DataTaxonomy, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{data_taxonomy_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the dataTaxonomy. This ID will be different if the DataTaxonomy is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the DataTaxonomy was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "DataTaxonomy represents a set of hierarchical DataAttributes resources, grouped with a common theme Eg: 'SensitiveDataTaxonomy' can have attributes to manage PII data. It is defined at project level.",
  ),
)

export type GoogleCloudDataplexV1DataTaxonomy = v.InferOutput<
  typeof GoogleCloudDataplexV1DataTaxonomySchema
>

export const GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of action. Eg. IncompatibleDataSchema, InvalidDataFormat'),
      ),
    }),
  ),
  v.description('Details about the action.'),
)

export type GoogleCloudDataplexV1DiscoveryEventActionDetails = v.InferOutput<
  typeof GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A list of discovery configuration parameters in effect. The keys are the field paths within DiscoverySpec. Eg. includePatterns, excludePatterns, csvOptions.disableTypeInference, etc.',
        ),
      ),
    }),
  ),
  v.description('Details about configuration events.'),
)

export type GoogleCloudDataplexV1DiscoveryEventConfigDetails = v.InferOutput<
  typeof GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema = v.pipe(
  v.partial(
    v.object({
      entity: v.pipe(
        v.string(),
        v.description(
          'The name of the entity resource. The name is the fully-qualified resource name.',
        ),
      ),
      type: v.pipe(
        v.picklist(['ENTITY_TYPE_UNSPECIFIED', 'TABLE', 'FILESET']),
        v.description('The type of the entity resource.'),
      ),
    }),
  ),
  v.description('Details about the entity.'),
)

export type GoogleCloudDataplexV1DiscoveryEventEntityDetails = v.InferOutput<
  typeof GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      entity: v.pipe(
        v.string(),
        v.description(
          'The name to the containing entity resource. The name is the fully-qualified resource name.',
        ),
      ),
      partition: v.pipe(
        v.string(),
        v.description(
          'The name to the partition resource. The name is the fully-qualified resource name.',
        ),
      ),
      sampledDataLocations: v.pipe(
        v.array(v.string()),
        v.description(
          'The locations of the data items (e.g., a Cloud Storage objects) sampled for metadata inference.',
        ),
      ),
      type: v.pipe(
        v.picklist(['ENTITY_TYPE_UNSPECIFIED', 'TABLE', 'FILESET']),
        v.description('The type of the containing entity resource.'),
      ),
    }),
  ),
  v.description('Details about the partition.'),
)

export type GoogleCloudDataplexV1DiscoveryEventPartitionDetails = v.InferOutput<
  typeof GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema,
        v.description('Details about the action associated with the event.'),
      ),
      assetId: v.pipe(v.string(), v.description('The id of the associated asset.')),
      config: v.pipe(
        GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema,
        v.description('Details about discovery configuration in effect.'),
      ),
      dataLocation: v.pipe(
        v.string(),
        v.description('The data location associated with the event.'),
      ),
      entity: v.pipe(
        GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema,
        v.description('Details about the entity associated with the event.'),
      ),
      lakeId: v.pipe(v.string(), v.description('The id of the associated lake.')),
      message: v.pipe(v.string(), v.description('The log message.')),
      partition: v.pipe(
        GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema,
        v.description('Details about the partition associated with the event.'),
      ),
      type: v.pipe(
        v.picklist([
          'EVENT_TYPE_UNSPECIFIED',
          'CONFIG',
          'ENTITY_CREATED',
          'ENTITY_UPDATED',
          'ENTITY_DELETED',
          'PARTITION_CREATED',
          'PARTITION_UPDATED',
          'PARTITION_DELETED',
        ]),
        v.description('The type of the event being logged.'),
      ),
      zoneId: v.pipe(v.string(), v.description('The id of the associated zone.')),
    }),
  ),
  v.description('The payload associated with Discovery data processing.'),
)

export type GoogleCloudDataplexV1DiscoveryEvent = v.InferOutput<
  typeof GoogleCloudDataplexV1DiscoveryEventSchema
>

export const GoogleCloudDataplexV1StorageAccessSchema = v.pipe(
  v.partial(
    v.object({
      read: v.pipe(
        v.picklist(['ACCESS_MODE_UNSPECIFIED', 'DIRECT', 'MANAGED']),
        v.description(
          'Output only. Describes the read access mechanism of the data. Not user settable.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes the access mechanism of the data within its storage location.'),
)

export type GoogleCloudDataplexV1StorageAccess = v.InferOutput<
  typeof GoogleCloudDataplexV1StorageAccessSchema
>

export const GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema = v.pipe(
  v.partial(
    v.object({
      compatible: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the entity is compatible and can be represented in the metadata store.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'Output only. Provides additional detail if the entity is incompatible with the metadata store.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Provides compatibility information for a specific metadata store.'),
)

export type GoogleCloudDataplexV1EntityCompatibilityStatusCompatibility = v.InferOutput<
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema
>

export const GoogleCloudDataplexV1EntityCompatibilityStatusSchema = v.pipe(
  v.partial(
    v.object({
      bigquery: v.pipe(
        GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema,
        v.description('Output only. Whether this entity is compatible with BigQuery.'),
        v.metadata({ readOnly: true }),
      ),
      hiveMetastore: v.pipe(
        GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema,
        v.description('Output only. Whether this entity is compatible with Hive Metastore.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Provides compatibility information for various metadata stores.'),
)

export type GoogleCloudDataplexV1EntityCompatibilityStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusSchema
>

export const GoogleCloudDataplexV1StorageFormatCsvOptionsSchema = v.pipe(
  v.partial(
    v.object({
      delimiter: v.pipe(
        v.string(),
        v.description("Optional. The delimiter used to separate values. Defaults to ','."),
      ),
      encoding: v.pipe(
        v.string(),
        v.description(
          'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8", and "ISO-8859-1". Defaults to UTF-8 if unspecified.',
        ),
      ),
      headerRows: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows. Defaults to 0.',
        ),
      ),
      quote: v.pipe(
        v.string(),
        v.description(
          "Optional. The character used to quote column values. Accepts '\"' (double quotation mark) or ''' (single quotation mark). Defaults to '\"' (double quotation mark) if unspecified.",
        ),
      ),
    }),
  ),
  v.description('Describes CSV and similar semi-structured data formats.'),
)

export type GoogleCloudDataplexV1StorageFormatCsvOptions = v.InferOutput<
  typeof GoogleCloudDataplexV1StorageFormatCsvOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema = v.pipe(
  v.partial(
    v.object({
      metadataLocation: v.pipe(
        v.string(),
        v.description(
          'Optional. The location of where the iceberg metadata is present, must be within the table path',
        ),
      ),
    }),
  ),
  v.description('Describes Iceberg data format.'),
)

export type GoogleCloudDataplexV1StorageFormatIcebergOptions = v.InferOutput<
  typeof GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatJsonOptionsSchema = v.pipe(
  v.partial(
    v.object({
      encoding: v.pipe(
        v.string(),
        v.description(
          'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8" and "ISO-8859-1". Defaults to UTF-8 if not specified.',
        ),
      ),
    }),
  ),
  v.description('Describes JSON data format.'),
)

export type GoogleCloudDataplexV1StorageFormatJsonOptions = v.InferOutput<
  typeof GoogleCloudDataplexV1StorageFormatJsonOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatSchema = v.pipe(
  v.partial(
    v.object({
      compressionFormat: v.pipe(
        v.picklist(['COMPRESSION_FORMAT_UNSPECIFIED', 'GZIP', 'BZIP2']),
        v.description(
          'Optional. The compression type associated with the stored data. If unspecified, the data is uncompressed.',
        ),
      ),
      csv: v.pipe(
        GoogleCloudDataplexV1StorageFormatCsvOptionsSchema,
        v.description('Optional. Additional information about CSV formatted data.'),
      ),
      format: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Output only. The data format associated with the stored data, which represents content type values. The value is inferred from mime type.',
        ),
        v.metadata({ readOnly: true }),
      ),
      iceberg: v.pipe(
        GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema,
        v.description('Optional. Additional information about iceberg tables.'),
      ),
      json: v.pipe(
        GoogleCloudDataplexV1StorageFormatJsonOptionsSchema,
        v.description('Optional. Additional information about CSV formatted data.'),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'Required. The mime type descriptor for the data. Must match the pattern {type}/{subtype}. Supported values: application/x-parquet application/x-avro application/x-orc application/x-tfrecord application/x-parquet+iceberg application/x-avro+iceberg application/x-orc+iceberg application/json application/{subtypes} text/csv text/ image/{image subtype} video/{video subtype} audio/{audio subtype}',
        ),
      ),
    }),
  ),
  v.description('Describes the format of the data within its storage location.'),
)

export type GoogleCloudDataplexV1StorageFormat = v.InferOutput<
  typeof GoogleCloudDataplexV1StorageFormatSchema
>

type GoogleCloudDataplexV1SchemaSchemaFieldType = {
  description?: string | undefined
  fields?: GoogleCloudDataplexV1SchemaSchemaFieldType[] | undefined
  mode?: 'MODE_UNSPECIFIED' | 'REQUIRED' | 'NULLABLE' | 'REPEATED' | undefined
  name?: string | undefined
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
    | undefined
}

export const GoogleCloudDataplexV1SchemaSchemaFieldSchema: v.GenericSchema<GoogleCloudDataplexV1SchemaSchemaFieldType> =
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. User friendly field description. Must be less than or equal to 1024 characters.',
          ),
        ),
        fields: v.pipe(
          v.array(v.lazy(() => GoogleCloudDataplexV1SchemaSchemaFieldSchema)),
          v.description('Optional. Any nested field for complex types.'),
        ),
        mode: v.pipe(
          v.picklist(['MODE_UNSPECIFIED', 'REQUIRED', 'NULLABLE', 'REPEATED']),
          v.description('Required. Additional field semantics.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. The name of the field. Must contain only letters, numbers and underscores, with a maximum length of 767 characters, and must begin with a letter or underscore.',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Required. The type of field.'),
        ),
      }),
    ),
    v.description('Represents a column field within a table schema.'),
  )

export type GoogleCloudDataplexV1SchemaSchemaField = v.InferOutput<
  typeof GoogleCloudDataplexV1SchemaSchemaFieldSchema
>

export const GoogleCloudDataplexV1SchemaPartitionFieldSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Partition field name must consist of letters, numbers, and underscores only, with a maximum of length of 256 characters, and must begin with a letter or underscore..',
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. Immutable. The type of field.'),
      ),
    }),
  ),
  v.description(
    "Represents a key field within the entity's partition structure. You could have up to 20 partition fields, but only the first 10 partitions have the filtering ability due to performance consideration. Note: Partition fields are immutable.",
  ),
)

export type GoogleCloudDataplexV1SchemaPartitionField = v.InferOutput<
  typeof GoogleCloudDataplexV1SchemaPartitionFieldSchema
>

export const GoogleCloudDataplexV1SchemaSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(GoogleCloudDataplexV1SchemaSchemaFieldSchema),
        v.description(
          'Optional. The sequence of fields describing data in table entities. Note: BigQuery SchemaFields are immutable.',
        ),
      ),
      partitionFields: v.pipe(
        v.array(GoogleCloudDataplexV1SchemaPartitionFieldSchema),
        v.description(
          'Optional. The sequence of fields describing the partition structure in entities. If this field is empty, there are no partitions within the data.',
        ),
      ),
      partitionStyle: v.pipe(
        v.picklist(['PARTITION_STYLE_UNSPECIFIED', 'HIVE_COMPATIBLE']),
        v.description(
          'Optional. The structure of paths containing partition data within the entity.',
        ),
      ),
      userManaged: v.pipe(
        v.boolean(),
        v.description(
          'Required. Set to true if user-managed or false if managed by Dataplex. The default is false (managed by Dataplex). Set to falseto enable Dataplex discovery to update the schema. including new data discovery, schema inference, and schema evolution. Users retain the ability to input and edit the schema. Dataplex treats schema input by the user as though produced by a previous Dataplex discovery operation, and it will evolve the schema and take action based on that treatment. Set to true to fully manage the entity schema. This setting guarantees that Dataplex will not change schema fields.',
        ),
      ),
    }),
  ),
  v.description('Schema information describing the structure and layout of the data.'),
)

export type GoogleCloudDataplexV1Schema = v.InferOutput<typeof GoogleCloudDataplexV1SchemaSchema>

export const GoogleCloudDataplexV1EntitySchema = v.pipe(
  v.partial(
    v.object({
      access: v.pipe(
        GoogleCloudDataplexV1StorageAccessSchema,
        v.description(
          'Output only. Identifies the access mechanism to the entity. Not user settable.',
        ),
        v.metadata({ readOnly: true }),
      ),
      asset: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
        ),
      ),
      catalogEntry: v.pipe(
        v.string(),
        v.description('Output only. The name of the associated Data Catalog entry.'),
        v.metadata({ readOnly: true }),
      ),
      compatibility: v.pipe(
        GoogleCloudDataplexV1EntityCompatibilityStatusSchema,
        v.description('Output only. Metadata stores that the entity is compatible with.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the entity was created.'),
        v.metadata({ readOnly: true }),
      ),
      dataPath: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
        ),
      ),
      dataPathPattern: v.pipe(
        v.string(),
        v.description(
          'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Optional. Display name must be shorter than or equal to 256 characters.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
        ),
      ),
      format: v.pipe(
        GoogleCloudDataplexV1StorageFormatSchema,
        v.description(
          'Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the entity, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      schema: v.pipe(
        GoogleCloudDataplexV1SchemaSchema,
        v.description(
          'Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.',
        ),
      ),
      system: v.pipe(
        v.picklist(['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY']),
        v.description('Required. Immutable. Identifies the storage system of the entity data.'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'TABLE', 'FILESET']),
        v.description('Required. Immutable. The type of entity.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the entity was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents tables and fileset metadata contained within a zone.'),
)

export type GoogleCloudDataplexV1Entity = v.InferOutput<typeof GoogleCloudDataplexV1EntitySchema>

export const GoogleCloudDataplexV1EnvironmentEndpointsSchema = v.pipe(
  v.partial(
    v.object({
      notebooks: v.pipe(
        v.string(),
        v.description('Output only. URI to serve notebook APIs'),
        v.metadata({ readOnly: true }),
      ),
      sql: v.pipe(
        v.string(),
        v.description('Output only. URI to serve SQL APIs'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('URI Endpoints to access sessions associated with the Environment.'),
)

export type GoogleCloudDataplexV1EnvironmentEndpoints = v.InferOutput<
  typeof GoogleCloudDataplexV1EnvironmentEndpointsSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema = v.pipe(
  v.partial(
    v.object({
      diskSizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. Size in GB of the disk. Default is 100 GB.'),
      ),
      maxNodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Max configurable nodes. If max_node_count > node_count, then auto-scaling is enabled.',
        ),
      ),
      nodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Total number of nodes in the sessions created for this environment.',
        ),
      ),
    }),
  ),
  v.description('Compute resources associated with the analyze interactive workloads.'),
)

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResources = v.InferOutput<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema = v.pipe(
  v.partial(
    v.object({
      imageVersion: v.pipe(v.string(), v.description('Required. Dataplex Image version.')),
      javaLibraries: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. List of Java jars to be included in the runtime environment. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Spark properties to provide configuration for use in sessions created for this environment. The properties to set on daemon config files. Property keys are specified in prefix:property format. The prefix must be "spark".',
        ),
      ),
      pythonPackages: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
        ),
      ),
    }),
  ),
  v.description('Software Runtime Configuration to run Analyze.'),
)

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntime = v.InferOutput<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema = v.pipe(
  v.partial(
    v.object({
      compute: v.pipe(
        GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema,
        v.description('Optional. Compute resources needed for analyze interactive workloads.'),
      ),
      osImage: v.pipe(
        GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema,
        v.description(
          'Required. Software Runtime Configuration for analyze interactive workloads.',
        ),
      ),
    }),
  ),
  v.description('Configuration for the underlying infrastructure used to run workloads.'),
)

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema
>

export const GoogleCloudDataplexV1EnvironmentSessionSpecSchema = v.pipe(
  v.partial(
    v.object({
      enableFastStartup: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If True, this causes sessions to be pre-created and available for faster startup to enable interactive exploration use-cases. This defaults to False to avoid additional billed charges. These can only be set to True for the environment with name set to "default", and with default configuration.',
        ),
      ),
      maxIdleDuration: v.pipe(
        v.string(),
        v.description(
          'Optional. The idle time configuration of the session. The session will be auto-terminated at the end of this period.',
        ),
      ),
    }),
  ),
  v.description('Configuration for sessions created for this environment.'),
)

export type GoogleCloudDataplexV1EnvironmentSessionSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1EnvironmentSessionSpecSchema
>

export const GoogleCloudDataplexV1EnvironmentSessionStatusSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Queries over sessions to mark whether the environment is currently active or not',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Status of sessions created for this environment.'),
)

export type GoogleCloudDataplexV1EnvironmentSessionStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1EnvironmentSessionStatusSchema
>

export const GoogleCloudDataplexV1EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Environment creation time.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the environment.')),
      displayName: v.pipe(v.string(), v.description('Optional. User friendly display name.')),
      endpoints: v.pipe(
        GoogleCloudDataplexV1EnvironmentEndpointsSchema,
        v.description(
          'Output only. URI Endpoints to access sessions associated with the Environment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      infrastructureSpec: v.pipe(
        GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema,
        v.description('Required. Infrastructure specification for the Environment.'),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User defined labels for the environment.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the environment, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}',
        ),
        v.metadata({ readOnly: true }),
      ),
      sessionSpec: v.pipe(
        GoogleCloudDataplexV1EnvironmentSessionSpecSchema,
        v.description('Optional. Configuration for sessions created for this environment.'),
      ),
      sessionStatus: v.pipe(
        GoogleCloudDataplexV1EnvironmentSessionStatusSchema,
        v.description('Output only. Status of sessions created for this environment.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
        v.description('Output only. Current state of the environment.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the environment. This ID will be different if the environment is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the environment was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Environment represents a user-visible compute infrastructure for analytics within a lake.',
  ),
)

export type GoogleCloudDataplexV1Environment = v.InferOutput<
  typeof GoogleCloudDataplexV1EnvironmentSchema
>

export const GoogleCloudDataplexV1JobSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the job ended.'),
        v.metadata({ readOnly: true }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Output only. Additional information about the current state.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the job, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/tasks/{task_id}/jobs/{job_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      retryCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'Output only. The number of times the job has been retried (excluding the initial attempt).',
        ),
        v.metadata({ readOnly: true }),
      ),
      service: v.pipe(
        v.picklist(['SERVICE_UNSPECIFIED', 'DATAPROC']),
        v.description('Output only. The underlying service running a job.'),
        v.metadata({ readOnly: true }),
      ),
      serviceJob: v.pipe(
        v.string(),
        v.description(
          'Output only. The full resource name for the job run under a particular service.',
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the job was started.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'RUNNING',
          'CANCELLING',
          'CANCELLED',
          'SUCCEEDED',
          'FAILED',
          'ABORTED',
        ]),
        v.description('Output only. Execution state for the job.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. System generated globally unique ID for the job.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A job represents an instance of a task.'),
)

export type GoogleCloudDataplexV1Job = v.InferOutput<typeof GoogleCloudDataplexV1JobSchema>

export const GoogleCloudDataplexV1JobEventSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description('The time when the job ended running.')),
      jobId: v.pipe(v.string(), v.description('The unique id identifying the job.')),
      message: v.pipe(v.string(), v.description('The log message.')),
      retries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of retries.'),
      ),
      service: v.pipe(
        v.picklist(['SERVICE_UNSPECIFIED', 'DATAPROC']),
        v.description('The service used to execute the job.'),
      ),
      serviceJob: v.pipe(v.string(), v.description('The reference to the job within the service.')),
      startTime: v.pipe(v.string(), v.description('The time when the job started running.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'CANCELLED', 'ABORTED']),
        v.description('The job state on completion.'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'SPARK', 'NOTEBOOK']),
        v.description('The type of the job.'),
      ),
    }),
  ),
  v.description(
    'The payload associated with Job logs that contains events describing jobs that have run within a Lake.',
  ),
)

export type GoogleCloudDataplexV1JobEvent = v.InferOutput<
  typeof GoogleCloudDataplexV1JobEventSchema
>

export const GoogleCloudDataplexV1LakeMetastoreSchema = v.pipe(
  v.partial(
    v.object({
      service: v.pipe(
        v.string(),
        v.description(
          'Optional. A relative reference to the Dataproc Metastore (https://cloud.google.com/dataproc-metastore/docs) service associated with the lake: projects/{project_id}/locations/{location_id}/services/{service_id}',
        ),
      ),
    }),
  ),
  v.description('Settings to manage association of Dataproc Metastore with a lake.'),
)

export type GoogleCloudDataplexV1LakeMetastore = v.InferOutput<
  typeof GoogleCloudDataplexV1LakeMetastoreSchema
>

export const GoogleCloudDataplexV1LakeMetastoreStatusSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(
        v.string(),
        v.description('The URI of the endpoint used to access the Metastore service.'),
      ),
      message: v.pipe(
        v.string(),
        v.description('Additional information about the current status.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'NONE', 'READY', 'UPDATING', 'ERROR']),
        v.description('Current state of association.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Last update time of the metastore status of the lake.'),
      ),
    }),
  ),
  v.description('Status of Lake and Dataproc Metastore service instance association.'),
)

export type GoogleCloudDataplexV1LakeMetastoreStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1LakeMetastoreStatusSchema
>

export const GoogleCloudDataplexV1LakeSchema = v.pipe(
  v.partial(
    v.object({
      assetStatus: v.pipe(
        GoogleCloudDataplexV1AssetStatusSchema,
        v.description('Output only. Aggregated status of the underlying assets of the lake.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the lake was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the lake.')),
      displayName: v.pipe(v.string(), v.description('Optional. User friendly display name.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User-defined labels for the lake.'),
      ),
      metastore: v.pipe(
        GoogleCloudDataplexV1LakeMetastoreSchema,
        v.description(
          'Optional. Settings to manage lake and Dataproc Metastore service instance association.',
        ),
      ),
      metastoreStatus: v.pipe(
        GoogleCloudDataplexV1LakeMetastoreStatusSchema,
        v.description('Output only. Metastore status of the lake.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Output only. Service account associated with this lake. This service account must be authorized to access or operate on resources managed by the lake.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
        v.description('Output only. Current state of the lake.'),
        v.metadata({ readOnly: true }),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the lake. This ID will be different if the lake is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the lake was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A lake is a centralized repository for managing enterprise data across the organization distributed across many cloud projects, and stored in a variety of storage services such as Google Cloud Storage and BigQuery. The resources attached to a lake are referred to as managed resources. Data within these managed resources can be structured or unstructured. A lake provides data admins with tools to organize, secure and manage their data at scale, and provides data scientists and data engineers an integrated experience to easily search, discover, analyze and transform data and associated metadata.',
  ),
)

export type GoogleCloudDataplexV1Lake = v.InferOutput<typeof GoogleCloudDataplexV1LakeSchema>

export const GoogleCloudDataplexV1ListActionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(
        v.array(GoogleCloudDataplexV1ActionSchema),
        v.description('Actions under the given parent lake/zone/asset.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('List actions response.'),
)

export type GoogleCloudDataplexV1ListActionsResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListActionsResponseSchema
>

export const GoogleCloudDataplexV1ListAssetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.pipe(
        v.array(GoogleCloudDataplexV1AssetSchema),
        v.description('Asset under the given parent zone.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('List assets response.'),
)

export type GoogleCloudDataplexV1ListAssetsResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListAssetsResponseSchema
>

export const GoogleCloudDataplexV1ListContentResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.array(GoogleCloudDataplexV1ContentSchema),
        v.description('Content under the given parent lake.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('List content response.'),
)

export type GoogleCloudDataplexV1ListContentResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListContentResponseSchema
>

export const GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataAttributeBindings: v.pipe(
        v.array(GoogleCloudDataplexV1DataAttributeBindingSchema),
        v.description('DataAttributeBindings under the given parent Location.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachableLocations: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('List DataAttributeBindings response.'),
)

export type GoogleCloudDataplexV1ListDataAttributeBindingsResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema
>

export const GoogleCloudDataplexV1ListDataAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataAttributes: v.pipe(
        v.array(GoogleCloudDataplexV1DataAttributeSchema),
        v.description('DataAttributes under the given parent DataTaxonomy.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachableLocations: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('List DataAttributes response.'),
)

export type GoogleCloudDataplexV1ListDataAttributesResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListDataAttributesResponseSchema
>

export const GoogleCloudDataplexV1ListDataScanJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataScanJobs: v.pipe(
        v.array(GoogleCloudDataplexV1DataScanJobSchema),
        v.description('DataScanJobs (BASIC view only) under a given dataScan.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('List DataScanJobs response.'),
)

export type GoogleCloudDataplexV1ListDataScanJobsResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListDataScanJobsResponseSchema
>

export const GoogleCloudDataplexV1ListDataScansResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataScans: v.pipe(
        v.array(GoogleCloudDataplexV1DataScanSchema),
        v.description('DataScans (BASIC view only) under the given parent location.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('List dataScans response.'),
)

export type GoogleCloudDataplexV1ListDataScansResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListDataScansResponseSchema
>

export const GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataTaxonomies: v.pipe(
        v.array(GoogleCloudDataplexV1DataTaxonomySchema),
        v.description('DataTaxonomies under the given parent location.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachableLocations: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('List DataTaxonomies response.'),
)

export type GoogleCloudDataplexV1ListDataTaxonomiesResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema
>

export const GoogleCloudDataplexV1ListEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      entities: v.pipe(
        v.array(GoogleCloudDataplexV1EntitySchema),
        v.description('Entities in the specified parent zone.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
        ),
      ),
    }),
  ),
  v.description('List metadata entities response.'),
)

export type GoogleCloudDataplexV1ListEntitiesResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListEntitiesResponseSchema
>

export const GoogleCloudDataplexV1ListEnvironmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      environments: v.pipe(
        v.array(GoogleCloudDataplexV1EnvironmentSchema),
        v.description('Environments under the given parent lake.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('List environments response.'),
)

export type GoogleCloudDataplexV1ListEnvironmentsResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListEnvironmentsResponseSchema
>

export const GoogleCloudDataplexV1ListJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.pipe(
        v.array(GoogleCloudDataplexV1JobSchema),
        v.description('Jobs under a given task.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('List jobs response.'),
)

export type GoogleCloudDataplexV1ListJobsResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListJobsResponseSchema
>

export const GoogleCloudDataplexV1ListLakesResponseSchema = v.pipe(
  v.partial(
    v.object({
      lakes: v.pipe(
        v.array(GoogleCloudDataplexV1LakeSchema),
        v.description('Lakes under the given parent location.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachableLocations: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('List lakes response.'),
)

export type GoogleCloudDataplexV1ListLakesResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListLakesResponseSchema
>

export const GoogleCloudDataplexV1PartitionSchema = v.pipe(
  v.partial(
    v.object({
      etag: v.pipe(v.string(), v.description('Optional. The etag for this partition.')),
      location: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.',
        ),
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.',
        ),
      ),
    }),
  ),
  v.description('Represents partition metadata contained within entity instances.'),
)

export type GoogleCloudDataplexV1Partition = v.InferOutput<
  typeof GoogleCloudDataplexV1PartitionSchema
>

export const GoogleCloudDataplexV1ListPartitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
        ),
      ),
      partitions: v.pipe(
        v.array(GoogleCloudDataplexV1PartitionSchema),
        v.description('Partitions under the specified parent entity.'),
      ),
    }),
  ),
  v.description('List metadata partitions response.'),
)

export type GoogleCloudDataplexV1ListPartitionsResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListPartitionsResponseSchema
>

export const GoogleCloudDataplexV1SessionSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Session start time.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}/sessions/{session_id}',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
        v.description('Output only. State of Session'),
        v.metadata({ readOnly: true }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('Output only. Email of user running the session.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents an active analyze session running for a user.'),
)

export type GoogleCloudDataplexV1Session = v.InferOutput<typeof GoogleCloudDataplexV1SessionSchema>

export const GoogleCloudDataplexV1ListSessionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      sessions: v.pipe(
        v.array(GoogleCloudDataplexV1SessionSchema),
        v.description('Sessions under a given environment.'),
      ),
    }),
  ),
  v.description('List sessions response.'),
)

export type GoogleCloudDataplexV1ListSessionsResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListSessionsResponseSchema
>

export const GoogleCloudDataplexV1TaskExecutionSpecSchema = v.pipe(
  v.partial(
    v.object({
      args: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The arguments to pass to the task. The args can use placeholders of the format ${placeholder} as part of key/value string. These will be interpolated before passing the args to the driver. Currently supported placeholders: - ${task_id} - ${job_time} To pass positional args, set the key as TASK_ARGS. The value should be a comma-separated string of all the positional arguments. To use a delimiter other than comma, refer to https://cloud.google.com/sdk/gcloud/reference/topic/escaping. In case of other keys being present in the args, then TASK_ARGS will be passed as the last argument.',
        ),
      ),
      kmsKey: v.pipe(
        v.string(),
        v.description(
          'Optional. The Cloud KMS key to use for encryption, of the form: projects/{project_number}/locations/{location_id}/keyRings/{key-ring-name}/cryptoKeys/{key-name}.',
        ),
      ),
      maxJobExecutionLifetime: v.pipe(
        v.string(),
        v.description('Optional. The maximum duration after which the job execution is expired.'),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'Optional. The project in which jobs are run. By default, the project containing the Lake is used. If a project is provided, the ExecutionSpec.service_account must belong to this project.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Required. Service account to use to execute a task. If not provided, the default Compute service account for the project is used.',
        ),
      ),
    }),
  ),
  v.description('Execution related settings, like retry and service_account.'),
)

export type GoogleCloudDataplexV1TaskExecutionSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskExecutionSpecSchema
>

export const GoogleCloudDataplexV1TaskExecutionStatusSchema = v.pipe(
  v.partial(
    v.object({
      latestJob: v.pipe(
        GoogleCloudDataplexV1JobSchema,
        v.description('Output only. latest job execution'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Last update time of the status.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Status of the task execution (e.g. Jobs).'),
)

export type GoogleCloudDataplexV1TaskExecutionStatus = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskExecutionStatusSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema = v.pipe(
  v.partial(
    v.object({
      executorsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Total number of job executors. Executor Count should be between 2 and 100. Default=2',
        ),
      ),
      maxExecutorsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Max configurable executors. If max_executors_count > executors_count, then auto-scaling is enabled. Max Executor Count should be between 2 and 1000. Default=1000',
        ),
      ),
    }),
  ),
  v.description('Batch compute resources associated with the task.'),
)

export type GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResources = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema = v.pipe(
  v.partial(
    v.object({
      image: v.pipe(v.string(), v.description('Optional. Container image to use.')),
      javaJars: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A list of Java JARS to add to the classpath. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Override to common configuration of open source components installed on the Dataproc cluster. The properties to set on daemon config files. Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. For more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
        ),
      ),
      pythonPackages: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
        ),
      ),
    }),
  ),
  v.description('Container Image Runtime Configuration used with Batch execution.'),
)

export type GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntime = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema = v.pipe(
  v.partial(
    v.object({
      network: v.pipe(
        v.string(),
        v.description(
          'Optional. The Cloud VPC network in which the job is run. By default, the Cloud VPC network named Default within the project is used.',
        ),
      ),
      networkTags: v.pipe(
        v.array(v.string()),
        v.description('Optional. List of network tags to apply to the job.'),
      ),
      subNetwork: v.pipe(
        v.string(),
        v.description('Optional. The Cloud VPC sub-network in which the job is run.'),
      ),
    }),
  ),
  v.description('Cloud VPC Network used to run the infrastructure.'),
)

export type GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetwork = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecSchema = v.pipe(
  v.partial(
    v.object({
      batch: v.pipe(
        GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema,
        v.description('Compute resources needed for a Task when using Dataproc Serverless.'),
      ),
      containerImage: v.pipe(
        GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema,
        v.description('Container Image Runtime Configuration.'),
      ),
      vpcNetwork: v.pipe(
        GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema,
        v.description('Vpc network.'),
      ),
    }),
  ),
  v.description('Configuration for the underlying infrastructure used to run workloads.'),
)

export type GoogleCloudDataplexV1TaskInfrastructureSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecSchema
>

export const GoogleCloudDataplexV1TaskNotebookTaskConfigSchema = v.pipe(
  v.partial(
    v.object({
      archiveUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
        ),
      ),
      fileUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
        ),
      ),
      infrastructureSpec: v.pipe(
        GoogleCloudDataplexV1TaskInfrastructureSpecSchema,
        v.description('Optional. Infrastructure specification for the execution.'),
      ),
      notebook: v.pipe(
        v.string(),
        v.description(
          'Required. Path to input notebook. This can be the Cloud Storage URI of the notebook file or the path to a Notebook Content. The execution args are accessible as environment variables (TASK_key=value).',
        ),
      ),
    }),
  ),
  v.description('Config for running scheduled notebooks.'),
)

export type GoogleCloudDataplexV1TaskNotebookTaskConfig = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskNotebookTaskConfigSchema
>

export const GoogleCloudDataplexV1TaskSparkTaskConfigSchema = v.pipe(
  v.partial(
    v.object({
      archiveUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
        ),
      ),
      fileUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
        ),
      ),
      infrastructureSpec: v.pipe(
        GoogleCloudDataplexV1TaskInfrastructureSpecSchema,
        v.description('Optional. Infrastructure specification for the execution.'),
      ),
      mainClass: v.pipe(
        v.string(),
        v.description(
          "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris. The execution args are passed in as a sequence of named process arguments (--key=value).",
        ),
      ),
      mainJarFileUri: v.pipe(
        v.string(),
        v.description(
          'The Cloud Storage URI of the jar file that contains the main class. The execution args are passed in as a sequence of named process arguments (--key=value).',
        ),
      ),
      pythonScriptFile: v.pipe(
        v.string(),
        v.description(
          'The Gcloud Storage URI of the main Python file to use as the driver. Must be a .py file. The execution args are passed in as a sequence of named process arguments (--key=value).',
        ),
      ),
      sqlScript: v.pipe(
        v.string(),
        v.description(
          'The query text. The execution args are used to declare a set of script variables (set key="value";).',
        ),
      ),
      sqlScriptFile: v.pipe(
        v.string(),
        v.description(
          'A reference to a query file. This can be the Cloud Storage URI of the query file or it can the path to a SqlScript Content. The execution args are used to declare a set of script variables (set key="value";).',
        ),
      ),
    }),
  ),
  v.description('User-specified config for running a Spark task.'),
)

export type GoogleCloudDataplexV1TaskSparkTaskConfig = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskSparkTaskConfigSchema
>

export const GoogleCloudDataplexV1TaskTriggerSpecSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Prevent the task from executing. This does not cancel already running tasks. It is intended to temporarily disable RECURRING tasks.',
        ),
      ),
      maxRetries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Number of retry attempts before aborting. Set to zero to never attempt to retry a failed task.',
        ),
      ),
      schedule: v.pipe(
        v.string(),
        v.description(
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running tasks periodically. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *. This field is required for RECURRING tasks.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Optional. The first run of the task will be after this time. If not specified, the task will run shortly after being submitted if ON_DEMAND and based on the schedule if RECURRING.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'ON_DEMAND', 'RECURRING']),
        v.description('Required. Immutable. Trigger type of the user-specified Task.'),
      ),
    }),
  ),
  v.description('Task scheduling and trigger settings.'),
)

export type GoogleCloudDataplexV1TaskTriggerSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1TaskTriggerSpecSchema
>

export const GoogleCloudDataplexV1TaskSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the task was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the task.')),
      displayName: v.pipe(v.string(), v.description('Optional. User friendly display name.')),
      executionSpec: v.pipe(
        GoogleCloudDataplexV1TaskExecutionSpecSchema,
        v.description('Required. Spec related to how a task is executed.'),
      ),
      executionStatus: v.pipe(
        GoogleCloudDataplexV1TaskExecutionStatusSchema,
        v.description('Output only. Status of the latest task executions.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User-defined labels for the task.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the task, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/ tasks/{task_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      notebook: v.pipe(
        GoogleCloudDataplexV1TaskNotebookTaskConfigSchema,
        v.description('Config related to running scheduled Notebooks.'),
      ),
      spark: v.pipe(
        GoogleCloudDataplexV1TaskSparkTaskConfigSchema,
        v.description('Config related to running custom Spark tasks.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
        v.description('Output only. Current state of the task.'),
        v.metadata({ readOnly: true }),
      ),
      triggerSpec: v.pipe(
        GoogleCloudDataplexV1TaskTriggerSpecSchema,
        v.description('Required. Spec related to how often and when a task should be triggered.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the task was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A task represents a user-visible job.'),
)

export type GoogleCloudDataplexV1Task = v.InferOutput<typeof GoogleCloudDataplexV1TaskSchema>

export const GoogleCloudDataplexV1ListTasksResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      tasks: v.pipe(
        v.array(GoogleCloudDataplexV1TaskSchema),
        v.description('Tasks under the given parent lake.'),
      ),
      unreachableLocations: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('List tasks response.'),
)

export type GoogleCloudDataplexV1ListTasksResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListTasksResponseSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema = v.pipe(
  v.partial(
    v.object({
      delimiter: v.pipe(
        v.string(),
        v.description(
          "Optional. The delimiter being used to separate values. This defaults to ','.",
        ),
      ),
      disableTypeInference: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
        ),
      ),
      encoding: v.pipe(
        v.string(),
        v.description('Optional. The character encoding of the data. The default is UTF-8.'),
      ),
      headerRows: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
        ),
      ),
    }),
  ),
  v.description('Describe CSV and similar semi-structured data formats.'),
)

export type GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptions = v.InferOutput<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema = v.pipe(
  v.partial(
    v.object({
      disableTypeInference: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
        ),
      ),
      encoding: v.pipe(
        v.string(),
        v.description('Optional. The character encoding of the data. The default is UTF-8.'),
      ),
    }),
  ),
  v.description('Describe JSON data format.'),
)

export type GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptions = v.InferOutput<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecSchema = v.pipe(
  v.partial(
    v.object({
      csvOptions: v.pipe(
        GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema,
        v.description('Optional. Configuration for CSV data.'),
      ),
      enabled: v.pipe(v.boolean(), v.description('Required. Whether discovery is enabled.')),
      excludePatterns: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
        ),
      ),
      includePatterns: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
        ),
      ),
      jsonOptions: v.pipe(
        GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema,
        v.description('Optional. Configuration for Json data.'),
      ),
      schedule: v.pipe(
        v.string(),
        v.description(
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
        ),
      ),
    }),
  ),
  v.description('Settings to manage the metadata discovery and publishing in a zone.'),
)

export type GoogleCloudDataplexV1ZoneDiscoverySpec = v.InferOutput<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecSchema
>

export const GoogleCloudDataplexV1ZoneResourceSpecSchema = v.pipe(
  v.partial(
    v.object({
      locationType: v.pipe(
        v.picklist(['LOCATION_TYPE_UNSPECIFIED', 'SINGLE_REGION', 'MULTI_REGION']),
        v.description(
          'Required. Immutable. The location type of the resources that are allowed to be attached to the assets within this zone.',
        ),
      ),
    }),
  ),
  v.description('Settings for resources attached as assets within a zone.'),
)

export type GoogleCloudDataplexV1ZoneResourceSpec = v.InferOutput<
  typeof GoogleCloudDataplexV1ZoneResourceSpecSchema
>

export const GoogleCloudDataplexV1ZoneSchema = v.pipe(
  v.partial(
    v.object({
      assetStatus: v.pipe(
        GoogleCloudDataplexV1AssetStatusSchema,
        v.description('Output only. Aggregated status of the underlying assets of the zone.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the zone was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the zone.')),
      discoverySpec: v.pipe(
        GoogleCloudDataplexV1ZoneDiscoverySpecSchema,
        v.description(
          'Optional. Specification of the discovery feature applied to data in this zone.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('Optional. User friendly display name.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. User defined labels for the zone.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      resourceSpec: v.pipe(
        GoogleCloudDataplexV1ZoneResourceSpecSchema,
        v.description(
          'Required. Specification of the resources that are referenced by the assets within this zone.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
        v.description('Output only. Current state of the zone.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'RAW', 'CURATED']),
        v.description('Required. Immutable. The type of the zone.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the zone was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A zone represents a logical group of related assets within a lake. A zone can be used to map to organizational structure or represent stages of data readiness from raw to curated. It provides managing behavior that is shared or inherited by all contained assets.',
  ),
)

export type GoogleCloudDataplexV1Zone = v.InferOutput<typeof GoogleCloudDataplexV1ZoneSchema>

export const GoogleCloudDataplexV1ListZonesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      zones: v.pipe(
        v.array(GoogleCloudDataplexV1ZoneSchema),
        v.description('Zones under the given parent lake.'),
      ),
    }),
  ),
  v.description('List zones response.'),
)

export type GoogleCloudDataplexV1ListZonesResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1ListZonesResponseSchema
>

export const GoogleCloudDataplexV1OperationMetadataSchema = v.pipe(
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
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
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

export type GoogleCloudDataplexV1OperationMetadata = v.InferOutput<
  typeof GoogleCloudDataplexV1OperationMetadataSchema
>

export const GoogleCloudDataplexV1RunDataScanRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Run DataScan Request'),
)

export type GoogleCloudDataplexV1RunDataScanRequest = v.InferOutput<
  typeof GoogleCloudDataplexV1RunDataScanRequestSchema
>

export const GoogleCloudDataplexV1RunDataScanResponseSchema = v.pipe(
  v.partial(
    v.object({
      job: v.pipe(
        GoogleCloudDataplexV1DataScanJobSchema,
        v.description('DataScanJob created by RunDataScan request.'),
      ),
    }),
  ),
  v.description('Run DataScan Response.'),
)

export type GoogleCloudDataplexV1RunDataScanResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1RunDataScanResponseSchema
>

export const GoogleCloudDataplexV1RunTaskRequestSchema = v.partial(v.object({}))

export type GoogleCloudDataplexV1RunTaskRequest = v.InferOutput<
  typeof GoogleCloudDataplexV1RunTaskRequestSchema
>

export const GoogleCloudDataplexV1RunTaskResponseSchema = v.partial(
  v.object({
    job: v.pipe(GoogleCloudDataplexV1JobSchema, v.description('Jobs created by RunTask API.')),
  }),
)

export type GoogleCloudDataplexV1RunTaskResponse = v.InferOutput<
  typeof GoogleCloudDataplexV1RunTaskResponseSchema
>

export const GoogleCloudDataplexV1SessionEventQueryDetailSchema = v.pipe(
  v.partial(
    v.object({
      dataProcessedBytes: v.pipe(v.string(), v.description('The data processed by the query.')),
      duration: v.pipe(v.string(), v.description('Time taken for execution of the query.')),
      engine: v.pipe(
        v.picklist(['ENGINE_UNSPECIFIED', 'SPARK_SQL', 'BIGQUERY']),
        v.description('Query Execution engine.'),
      ),
      queryId: v.pipe(v.string(), v.description('The unique Query id identifying the query.')),
      queryText: v.pipe(v.string(), v.description('The query text executed.')),
      resultSizeBytes: v.pipe(v.string(), v.description('The size of results the query produced.')),
    }),
  ),
  v.description('Execution details of the query.'),
)

export type GoogleCloudDataplexV1SessionEventQueryDetail = v.InferOutput<
  typeof GoogleCloudDataplexV1SessionEventQueryDetailSchema
>

export const GoogleCloudDataplexV1SessionEventSchema = v.pipe(
  v.partial(
    v.object({
      eventSucceeded: v.pipe(v.boolean(), v.description('The status of the event.')),
      fastStartupEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If the session is associated with an environment with fast startup enabled, and was created before being assigned to a user.',
        ),
      ),
      message: v.pipe(v.string(), v.description('The log message.')),
      query: v.pipe(
        GoogleCloudDataplexV1SessionEventQueryDetailSchema,
        v.description('The execution details of the query.'),
      ),
      sessionId: v.pipe(v.string(), v.description('Unique identifier for the session.')),
      type: v.pipe(
        v.picklist(['EVENT_TYPE_UNSPECIFIED', 'START', 'STOP', 'QUERY', 'CREATE']),
        v.description('The type of the event.'),
      ),
      unassignedDuration: v.pipe(
        v.string(),
        v.description('The idle duration of a warm pooled session before it is assigned to user.'),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          'The information about the user that created the session. It will be the email address of the user.',
        ),
      ),
    }),
  ),
  v.description(
    "These messages contain information about sessions within an environment. The monitored resource is 'Environment'.",
  ),
)

export type GoogleCloudDataplexV1SessionEvent = v.InferOutput<
  typeof GoogleCloudDataplexV1SessionEventSchema
>

export const GoogleCloudLocationLocationSchema = v.pipe(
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

export type GoogleCloudLocationLocation = v.InferOutput<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(GoogleCloudLocationLocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type GoogleCloudLocationListLocationsResponse = v.InferOutput<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = v.pipe(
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

export type GoogleIamV1AuditLogConfig = v.InferOutput<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(GoogleIamV1AuditLogConfigSchema),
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

export type GoogleIamV1AuditConfig = v.InferOutput<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = v.pipe(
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

export type GoogleTypeExpr = v.InferOutput<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        GoogleTypeExprSchema,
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

export type GoogleIamV1Binding = v.InferOutput<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(GoogleIamV1AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(GoogleIamV1BindingSchema),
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

export type GoogleIamV1Policy = v.InferOutput<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        GoogleIamV1PolicySchema,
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

export type GoogleIamV1SetIamPolicyRequest = v.InferOutput<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = v.pipe(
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

export type GoogleIamV1TestIamPermissionsRequest = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = v.pipe(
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

export type GoogleIamV1TestIamPermissionsResponse = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type GoogleLongrunningCancelOperationRequest = v.InferOutput<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = v.pipe(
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

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
        ),
      ),
      error: v.pipe(
        GoogleRpcStatusSchema,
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

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(GoogleLongrunningOperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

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

export const getV1NameHandler = defineHandler({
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
      view: v.picklist(['ENTITY_VIEW_UNSPECIFIED', 'BASIC', 'SCHEMA', 'FULL']),
    }),
  ),
  response: GoogleLongrunningOperationSchema,
})

export const putV1NameHandler = defineHandler({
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
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1EntitySchema,
  response: GoogleCloudDataplexV1EntitySchema,
})

export const deleteV1NameHandler = defineHandler({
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
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
      updateMask: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1AssetSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: GoogleCloudLocationListLocationsResponseSchema,
})

export const getV1NameOperationsHandler = defineHandler({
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
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1NameRunHandler = defineHandler({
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
  json: GoogleCloudDataplexV1RunTaskRequestSchema,
  response: GoogleCloudDataplexV1RunTaskResponseSchema,
})

export const getV1ParentActionsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListActionsResponseSchema,
})

export const getV1ParentAssetsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListAssetsResponseSchema,
})

export const postV1ParentAssetsHandler = defineHandler({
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
      assetId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1AssetSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentAttributesHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListDataAttributesResponseSchema,
})

export const postV1ParentAttributesHandler = defineHandler({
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
      dataAttributeId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1DataAttributeSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentContentHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListContentResponseSchema,
})

export const postV1ParentContentHandler = defineHandler({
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
    }),
  ),
  json: GoogleCloudDataplexV1ContentSchema,
  response: GoogleCloudDataplexV1ContentSchema,
})

export const getV1ParentContentitemsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListContentResponseSchema,
})

export const postV1ParentContentitemsHandler = defineHandler({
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
    }),
  ),
  json: GoogleCloudDataplexV1ContentSchema,
  response: GoogleCloudDataplexV1ContentSchema,
})

export const getV1ParentDataAttributeBindingsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema,
})

export const postV1ParentDataAttributeBindingsHandler = defineHandler({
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
      dataAttributeBindingId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1DataAttributeBindingSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentDataScansHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListDataScansResponseSchema,
})

export const postV1ParentDataScansHandler = defineHandler({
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
      dataScanId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1DataScanSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentDataTaxonomiesHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema,
})

export const postV1ParentDataTaxonomiesHandler = defineHandler({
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
      dataTaxonomyId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1DataTaxonomySchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentEntitiesHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['ENTITY_VIEW_UNSPECIFIED', 'TABLES', 'FILESETS']),
    }),
  ),
  response: GoogleCloudDataplexV1ListEntitiesResponseSchema,
})

export const postV1ParentEntitiesHandler = defineHandler({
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
    }),
  ),
  json: GoogleCloudDataplexV1EntitySchema,
  response: GoogleCloudDataplexV1EntitySchema,
})

export const getV1ParentEnvironmentsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListEnvironmentsResponseSchema,
})

export const postV1ParentEnvironmentsHandler = defineHandler({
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
      environmentId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1EnvironmentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentJobsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListJobsResponseSchema,
})

export const getV1ParentLakesHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListLakesResponseSchema,
})

export const postV1ParentLakesHandler = defineHandler({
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
      lakeId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1LakeSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentPartitionsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListPartitionsResponseSchema,
})

export const postV1ParentPartitionsHandler = defineHandler({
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
    }),
  ),
  json: GoogleCloudDataplexV1PartitionSchema,
  response: GoogleCloudDataplexV1PartitionSchema,
})

export const getV1ParentSessionsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListSessionsResponseSchema,
})

export const getV1ParentTasksHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListTasksResponseSchema,
})

export const postV1ParentTasksHandler = defineHandler({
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
      taskId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDataplexV1TaskSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentZonesHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListZonesResponseSchema,
})

export const postV1ParentZonesHandler = defineHandler({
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
      zoneId: v.string(),
    }),
  ),
  json: GoogleCloudDataplexV1ZoneSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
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
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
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
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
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
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
