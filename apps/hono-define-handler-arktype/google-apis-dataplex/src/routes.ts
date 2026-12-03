import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
)

export type Empty = typeof EmptySchema.infer

export const GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema = type({
  'asset?': type('string').describe(
    'Resource name of one of the assets with failing security policy application. Populated for a lake or zone resource only.',
  ),
}).describe(
  'Failed to apply security policy to the managed resource(s) under a lake, zone or an asset. For a lake or zone resource, one or more underlying assets has a failure applying security policy to the associated managed resource.',
)

export type GoogleCloudDataplexV1ActionFailedSecurityPolicyApply =
  typeof GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema.infer

export const GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema = type({
  'existingSchema?': type('string').describe(
    'The existing and expected schema of the table. The schema is provided as a JSON formatted structure listing columns and data types.',
  ),
  'newSchema?': type('string').describe(
    'The new and incompatible schema within the table. The schema is provided as a JSON formatted structured listing columns and data types.',
  ),
  'sampledDataLocations?': type('string[]').describe(
    'The list of data locations sampled and used for format/schema inference.',
  ),
  'schemaChange?': type("'SCHEMA_CHANGE_UNSPECIFIED' | 'INCOMPATIBLE' | 'MODIFIED'").describe(
    'Whether the action relates to a schema that is incompatible or modified.',
  ),
  'table?': type('string').describe('The name of the table containing invalid data.'),
}).describe('Action details for incompatible schemas detected by discovery.')

export type GoogleCloudDataplexV1ActionIncompatibleDataSchema =
  typeof GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema.infer

export const GoogleCloudDataplexV1ActionInvalidDataFormatSchema = type({
  'expectedFormat?': type('string').describe('The expected data format of the entity.'),
  'newFormat?': type('string').describe('The new unexpected data format within the entity.'),
  'sampledDataLocations?': type('string[]').describe(
    'The list of data locations sampled and used for format/schema inference.',
  ),
}).describe('Action details for invalid or unsupported data files detected by discovery.')

export type GoogleCloudDataplexV1ActionInvalidDataFormat =
  typeof GoogleCloudDataplexV1ActionInvalidDataFormatSchema.infer

export const GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema = type({}).describe(
  'Action details for invalid data arrangement.',
)

export type GoogleCloudDataplexV1ActionInvalidDataOrganization =
  typeof GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema.infer

export const GoogleCloudDataplexV1ActionInvalidDataPartitionSchema = type({
  'expectedStructure?': type(
    "'PARTITION_STRUCTURE_UNSPECIFIED' | 'CONSISTENT_KEYS' | 'HIVE_STYLE_KEYS'",
  ).describe('The issue type of InvalidDataPartition.'),
}).describe('Action details for invalid or unsupported partitions detected by discovery.')

export type GoogleCloudDataplexV1ActionInvalidDataPartition =
  typeof GoogleCloudDataplexV1ActionInvalidDataPartitionSchema.infer

export const GoogleCloudDataplexV1ActionMissingDataSchema = type({}).describe(
  'Action details for absence of data detected by discovery.',
)

export type GoogleCloudDataplexV1ActionMissingData =
  typeof GoogleCloudDataplexV1ActionMissingDataSchema.infer

export const GoogleCloudDataplexV1ActionMissingResourceSchema = type({}).describe(
  'Action details for resource references in assets that cannot be located.',
)

export type GoogleCloudDataplexV1ActionMissingResource =
  typeof GoogleCloudDataplexV1ActionMissingResourceSchema.infer

export const GoogleCloudDataplexV1ActionUnauthorizedResourceSchema = type({}).describe(
  'Action details for unauthorized resource issues raised to indicate that the service account associated with the lake instance is not authorized to access or manage the resource associated with an asset.',
)

export type GoogleCloudDataplexV1ActionUnauthorizedResource =
  typeof GoogleCloudDataplexV1ActionUnauthorizedResourceSchema.infer

export const GoogleCloudDataplexV1ActionSchema = type({
  'asset?': type('string').describe(
    'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
  ),
  'category?': type(
    "'CATEGORY_UNSPECIFIED' | 'RESOURCE_MANAGEMENT' | 'SECURITY_POLICY' | 'DATA_DISCOVERY'",
  ).describe('The category of issue associated with the action.'),
  'dataLocations?': type('string[]').describe(
    'The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).',
  ),
  'detectTime?': type('string').describe('The time that the issue was detected.'),
  'failedSecurityPolicyApply?': GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema.describe(
    'Details for issues related to applying security policy.',
  ),
  'incompatibleDataSchema?': GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema.describe(
    'Details for issues related to incompatible schemas detected within data.',
  ),
  'invalidDataFormat?': GoogleCloudDataplexV1ActionInvalidDataFormatSchema.describe(
    'Details for issues related to invalid or unsupported data formats.',
  ),
  'invalidDataOrganization?': GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema.describe(
    'Details for issues related to invalid data arrangement.',
  ),
  'invalidDataPartition?': GoogleCloudDataplexV1ActionInvalidDataPartitionSchema.describe(
    'Details for issues related to invalid or unsupported data partition structure.',
  ),
  'issue?': type('string').describe('Detailed description of the issue requiring action.'),
  'lake?': type('string').describe(
    'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
  ),
  'missingData?': GoogleCloudDataplexV1ActionMissingDataSchema.describe(
    'Details for issues related to absence of data within managed resources.',
  ),
  'missingResource?': GoogleCloudDataplexV1ActionMissingResourceSchema.describe(
    'Details for issues related to absence of a managed resource.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the action, of the form: projects/{project}/locations/{location}/lakes/{lake}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/assets/{asset}/actions/{action}.',
  ),
  'unauthorizedResource?': GoogleCloudDataplexV1ActionUnauthorizedResourceSchema.describe(
    'Details for issues related to lack of permissions to access data resources.',
  ),
  'zone?': type('string').describe(
    'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
  ),
}).describe('Action represents an issue requiring administrator action for resolution.')

export type GoogleCloudDataplexV1Action = typeof GoogleCloudDataplexV1ActionSchema.infer

export const GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema = type({
  'delimiter?': type('string').describe(
    "Optional. The delimiter being used to separate values. This defaults to ','.",
  ),
  'disableTypeInference?': type('boolean').describe(
    'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
  ),
  'encoding?': type('string').describe(
    'Optional. The character encoding of the data. The default is UTF-8.',
  ),
  'headerRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
  ),
}).describe('Describe CSV and similar semi-structured data formats.')

export type GoogleCloudDataplexV1AssetDiscoverySpecCsvOptions =
  typeof GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema.infer

export const GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema = type({
  'disableTypeInference?': type('boolean').describe(
    'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
  ),
  'encoding?': type('string').describe(
    'Optional. The character encoding of the data. The default is UTF-8.',
  ),
}).describe('Describe JSON data format.')

export type GoogleCloudDataplexV1AssetDiscoverySpecJsonOptions =
  typeof GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema.infer

export const GoogleCloudDataplexV1AssetDiscoverySpecSchema = type({
  'csvOptions?': GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema.describe(
    'Optional. Configuration for CSV data.',
  ),
  'enabled?': type('boolean').describe('Optional. Whether discovery is enabled.'),
  'excludePatterns?': type('string[]').describe(
    'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
  ),
  'includePatterns?': type('string[]').describe(
    'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
  ),
  'jsonOptions?': GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema.describe(
    'Optional. Configuration for Json data.',
  ),
  'schedule?': type('string').describe(
    'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
  ),
}).describe('Settings to manage the metadata discovery and publishing for an asset.')

export type GoogleCloudDataplexV1AssetDiscoverySpec =
  typeof GoogleCloudDataplexV1AssetDiscoverySpecSchema.infer

export const GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema = type({
  'dataItems?': type('string').describe('The count of data items within the referenced resource.'),
  'dataSize?': type('string').describe(
    'The number of stored data bytes within the referenced resource.',
  ),
  'filesets?': type('string').describe(
    'The count of fileset entities within the referenced resource.',
  ),
  'tables?': type('string').describe('The count of table entities within the referenced resource.'),
}).describe('The aggregated data statistics for the asset reported by discovery.')

export type GoogleCloudDataplexV1AssetDiscoveryStatusStats =
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema.infer

export const GoogleCloudDataplexV1AssetDiscoveryStatusSchema = type({
  'lastRunDuration?': type('string').describe('The duration of the last discovery run.'),
  'lastRunTime?': type('string').describe('The start time of the last discovery run.'),
  'message?': type('string').describe('Additional information about the current state.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'SCHEDULED' | 'IN_PROGRESS' | 'PAUSED' | 'DISABLED'",
  ).describe('The current status of the discovery feature.'),
  'stats?': GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema.describe(
    'Data Stats of the asset reported by discovery.',
  ),
  'updateTime?': type('string').describe('Last update time of the status.'),
}).describe('Status of discovery for an asset.')

export type GoogleCloudDataplexV1AssetDiscoveryStatus =
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusSchema.infer

export const GoogleCloudDataplexV1AssetResourceSpecSchema = type({
  'name?': type('string').describe(
    'Immutable. Relative name of the cloud resource that contains the data that is being managed within a lake. For example: projects/{project_number}/buckets/{bucket_id} projects/{project_number}/datasets/{dataset_id}',
  ),
  'readAccessMode?': type("'ACCESS_MODE_UNSPECIFIED' | 'DIRECT' | 'MANAGED'").describe(
    'Optional. Determines how read permissions are handled for each asset and their associated tables. Only available to storage buckets assets.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'STORAGE_BUCKET' | 'BIGQUERY_DATASET'").describe(
    'Required. Immutable. Type of resource.',
  ),
}).describe('Identifies the cloud resource that is referenced by this asset.')

export type GoogleCloudDataplexV1AssetResourceSpec =
  typeof GoogleCloudDataplexV1AssetResourceSpecSchema.infer

export const GoogleCloudDataplexV1AssetResourceStatusSchema = type({
  'managedAccessIdentity?': type('string').describe(
    'Output only. Service account associated with the BigQuery Connection.',
  ),
  'message?': type('string').describe('Additional information about the current state.'),
  'state?': type("'STATE_UNSPECIFIED' | 'READY' | 'ERROR'").describe(
    'The current state of the managed resource.',
  ),
  'updateTime?': type('string').describe('Last update time of the status.'),
}).describe('Status of the resource referenced by an asset.')

export type GoogleCloudDataplexV1AssetResourceStatus =
  typeof GoogleCloudDataplexV1AssetResourceStatusSchema.infer

export const GoogleCloudDataplexV1AssetSecurityStatusSchema = type({
  'message?': type('string').describe('Additional information about the current state.'),
  'state?': type("'STATE_UNSPECIFIED' | 'READY' | 'APPLYING' | 'ERROR'").describe(
    'The current state of the security policy applied to the attached resource.',
  ),
  'updateTime?': type('string').describe('Last update time of the status.'),
}).describe(
  'Security policy status of the asset. Data security policy, i.e., readers, writers & owners, should be specified in the lake/zone/asset IAM policy.',
)

export type GoogleCloudDataplexV1AssetSecurityStatus =
  typeof GoogleCloudDataplexV1AssetSecurityStatusSchema.infer

export const GoogleCloudDataplexV1AssetSchema = type({
  'createTime?': type('string').describe('Output only. The time when the asset was created.'),
  'description?': type('string').describe('Optional. Description of the asset.'),
  'discoverySpec?': GoogleCloudDataplexV1AssetDiscoverySpecSchema.describe(
    'Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.',
  ),
  'discoveryStatus?': GoogleCloudDataplexV1AssetDiscoveryStatusSchema.describe(
    'Output only. Status of the discovery feature applied to data referenced by this asset.',
  ),
  'displayName?': type('string').describe('Optional. User friendly display name.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User defined labels for the asset.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
  ),
  'resourceSpec?': GoogleCloudDataplexV1AssetResourceSpecSchema.describe(
    'Required. Specification of the resource that is referenced by this asset.',
  ),
  'resourceStatus?': GoogleCloudDataplexV1AssetResourceStatusSchema.describe(
    'Output only. Status of the resource referenced by this asset.',
  ),
  'securityStatus?': GoogleCloudDataplexV1AssetSecurityStatusSchema.describe(
    'Output only. Status of the security policy applied to resource referenced by this asset.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'CREATING' | 'DELETING' | 'ACTION_REQUIRED'",
  ).describe('Output only. Current state of the asset.'),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the asset was last updated.'),
}).describe(
  'An asset represents a cloud resource that is being managed within a lake as a member of a zone.',
)

export type GoogleCloudDataplexV1Asset = typeof GoogleCloudDataplexV1AssetSchema.infer

export const GoogleCloudDataplexV1AssetStatusSchema = type({
  'activeAssets?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of active assets.',
  ),
  'securityPolicyApplyingAssets?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of assets that are in process of updating the security policy on attached resources.',
  ),
  'updateTime?': type('string').describe('Last update time of the status.'),
}).describe('Aggregated status of the underlying assets of a lake or zone.')

export type GoogleCloudDataplexV1AssetStatus = typeof GoogleCloudDataplexV1AssetStatusSchema.infer

export const GoogleCloudDataplexV1CancelJobRequestSchema = type({}).describe('Cancel task jobs.')

export type GoogleCloudDataplexV1CancelJobRequest =
  typeof GoogleCloudDataplexV1CancelJobRequestSchema.infer

export const GoogleCloudDataplexV1ContentNotebookSchema = type({
  'kernelType?': type("'KERNEL_TYPE_UNSPECIFIED' | 'PYTHON3'").describe(
    'Required. Kernel Type of the notebook.',
  ),
}).describe('Configuration for Notebook content.')

export type GoogleCloudDataplexV1ContentNotebook =
  typeof GoogleCloudDataplexV1ContentNotebookSchema.infer

export const GoogleCloudDataplexV1ContentSqlScriptSchema = type({
  'engine?': type("'QUERY_ENGINE_UNSPECIFIED' | 'SPARK'").describe(
    'Required. Query Engine to be used for the Sql Query.',
  ),
}).describe('Configuration for the Sql Script content.')

export type GoogleCloudDataplexV1ContentSqlScript =
  typeof GoogleCloudDataplexV1ContentSqlScriptSchema.infer

export const GoogleCloudDataplexV1ContentSchema = type({
  'createTime?': type('string').describe('Output only. Content creation time.'),
  'dataText?': type('string').describe('Required. Content data in string format.'),
  'description?': type('string').describe('Optional. Description of the content.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User defined labels for the content.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
  ),
  'notebook?': GoogleCloudDataplexV1ContentNotebookSchema.describe(
    'Notebook related configurations.',
  ),
  'path?': type('string').describe(
    'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
  ),
  'sqlScript?': GoogleCloudDataplexV1ContentSqlScriptSchema.describe(
    'Sql Script related configurations.',
  ),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the content was last updated.',
  ),
}).describe('Content represents a user-visible notebook or a sql script')

export type GoogleCloudDataplexV1Content = typeof GoogleCloudDataplexV1ContentSchema.infer

export const GoogleCloudDataplexV1DataAccessSpecSchema = type({
  'readers?': type('string[]').describe(
    'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on data stored within resources.',
  ),
}).describe(
  'DataAccessSpec holds the access control configuration to be enforced on data stored within resources (eg: rows, columns in BigQuery Tables). When associated with data, the data is only accessible to principals explicitly granted access through the DataAccessSpec. Principals with access to the containing resource are not implicitly granted access.',
)

export type GoogleCloudDataplexV1DataAccessSpec =
  typeof GoogleCloudDataplexV1DataAccessSpecSchema.infer

export const GoogleCloudDataplexV1ResourceAccessSpecSchema = type({
  'owners?': type('string[]').describe(
    'Optional. The set of principals to be granted owner role on the resource.',
  ),
  'readers?': type('string[]').describe(
    'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on the resource.',
  ),
  'writers?': type('string[]').describe(
    'Optional. The set of principals to be granted writer role on the resource.',
  ),
}).describe(
  'ResourceAccessSpec holds the access control configuration to be enforced on the resources, for example, Cloud Storage bucket, BigQuery dataset, BigQuery table.',
)

export type GoogleCloudDataplexV1ResourceAccessSpec =
  typeof GoogleCloudDataplexV1ResourceAccessSpecSchema.infer

export const GoogleCloudDataplexV1DataAttributeSchema = type({
  'attributeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of child attributes present for this attribute.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time when the DataAttribute was created.',
  ),
  'dataAccessSpec?': GoogleCloudDataplexV1DataAccessSpecSchema.describe(
    'Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables).',
  ),
  'description?': type('string').describe('Optional. Description of the DataAttribute.'),
  'displayName?': type('string').describe('Optional. User friendly display name.'),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User-defined labels for the DataAttribute.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the dataAttribute, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}.',
  ),
  'parentId?': type('string').describe(
    'Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4',
  ),
  'resourceAccessSpec?': GoogleCloudDataplexV1ResourceAccessSpecSchema.describe(
    'Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table).',
  ),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the DataAttribute was last updated.',
  ),
}).describe(
  'Denotes one dataAttribute in a dataTaxonomy, for example, PII. DataAttribute resources can be defined in a hierarchy. A single dataAttribute resource can contain specs of multiple types PII - ResourceAccessSpec : - readers :foo@bar.com - DataAccessSpec : - readers :bar@foo.com ',
)

export type GoogleCloudDataplexV1DataAttribute =
  typeof GoogleCloudDataplexV1DataAttributeSchema.infer

export const GoogleCloudDataplexV1DataAttributeBindingPathSchema = type({
  'attributes?': type('string[]').describe(
    'Optional. List of attributes to be associated with the path of the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
  ),
  'name?': type('string').describe(
    "Required. The name identifier of the path. Nested columns should be of the form: 'address.city'.",
  ),
}).describe(
  'Represents a subresource of the given resource, and associated bindings with it. Currently supported subresources are column and partition schema fields within a table.',
)

export type GoogleCloudDataplexV1DataAttributeBindingPath =
  typeof GoogleCloudDataplexV1DataAttributeBindingPathSchema.infer

export const GoogleCloudDataplexV1DataAttributeBindingSchema = type({
  'attributes?': type('string[]').describe(
    'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
  ),
  'createTime?': type('string').describe(
    'Output only. The time when the DataAttributeBinding was created.',
  ),
  'description?': type('string').describe('Optional. Description of the DataAttributeBinding.'),
  'displayName?': type('string').describe('Optional. User friendly display name.'),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User-defined labels for the DataAttributeBinding.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the Data Attribute Binding, of the form: projects/{project_number}/locations/{location}/dataAttributeBindings/{data_attribute_binding_id}',
  ),
  'paths?': type(GoogleCloudDataplexV1DataAttributeBindingPathSchema)
    .array()
    .describe(
      'Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.',
    ),
  'resource?': type('string').describe(
    'Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.',
  ),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the DataAttributeBinding was last updated.',
  ),
}).describe(
  "DataAttributeBinding represents binding of attributes to resources. Eg: Bind 'CustomerInfo' entity with 'PII' attribute.",
)

export type GoogleCloudDataplexV1DataAttributeBinding =
  typeof GoogleCloudDataplexV1DataAttributeBindingSchema.infer

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema =
  type({
    'average?': type('number').describe(
      'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
    ),
    'max?': type('number').describe(
      'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
    ),
    'min?': type('number').describe(
      'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
    ),
    'quartiles?': type('number[]').describe(
      'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
    ),
    'standardDeviation?': type('number').describe(
      'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
    ),
  }).describe('The profile information for a double type field.')

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfo =
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema.infer

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema =
  type({
    'average?': type('number').describe(
      'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
    ),
    'max?': type('string').describe(
      'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
    ),
    'min?': type('string').describe(
      'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
    ),
    'quartiles?': type('string[]').describe(
      'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
    ),
    'standardDeviation?': type('number').describe(
      'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
    ),
  }).describe('The profile information for an integer type field.')

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfo =
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema.infer

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema =
  type({
    'averageLength?': type('number').describe(
      'Average length of non-null values in the scanned data.',
    ),
    'maxLength?': type('string').describe('Maximum length of non-null values in the scanned data.'),
    'minLength?': type('string').describe('Minimum length of non-null values in the scanned data.'),
  }).describe('The profile information for a string type field.')

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfo =
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema.infer

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema = type({
  'count?': type('string').describe('Count of the corresponding value in the scanned data.'),
  'value?': type('string').describe('String value of a top N non-null value.'),
}).describe('Top N non-null values in the scanned data.')

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValue =
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema.infer

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema = type({
  'distinctRatio?': type('number').describe(
    'Ratio of rows with distinct values against total scanned rows. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
  ),
  'doubleProfile?':
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema.describe(
      'Double type field information.',
    ),
  'integerProfile?':
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema.describe(
      'Integer type field information.',
    ),
  'nullRatio?': type('number').describe(
    'Ratio of rows with null value against total scanned rows.',
  ),
  'stringProfile?':
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema.describe(
      'String type field information.',
    ),
  'topNValues?': type(GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema)
    .array()
    .describe(
      'The list of top N non-null values and number of times they occur in the scanned data. N is 10 or equal to the number of distinct values in the field, whichever is smaller. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
    ),
}).describe('The profile information for each field type.')

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfo =
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema.infer

export const GoogleCloudDataplexV1DataProfileResultProfileFieldSchema = type({
  'mode?': type('string').describe(
    'The mode of the field. Possible values include: REQUIRED, if it is a required field. NULLABLE, if it is an optional field. REPEATED, if it is a repeated field.',
  ),
  'name?': type('string').describe('The name of the field.'),
  'profile?': GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema.describe(
    'Profile information for the corresponding field.',
  ),
  'type?': type('string').describe(
    'The data type retrieved from the schema of the data source. For instance, for a BigQuery native table, it is the BigQuery Table Schema (https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#tablefieldschema). For a Dataplex Entity, it is the Entity Schema (https://cloud.google.com/dataplex/docs/reference/rpc/google.cloud.dataplex.v1#type_3).',
  ),
}).describe('A field within a table.')

export type GoogleCloudDataplexV1DataProfileResultProfileField =
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldSchema.infer

export const GoogleCloudDataplexV1DataProfileResultProfileSchema = type({
  'fields?': type(GoogleCloudDataplexV1DataProfileResultProfileFieldSchema)
    .array()
    .describe('List of fields with structural and profile information for each field.'),
}).describe('Contains name, type, mode and field type specific profile information.')

export type GoogleCloudDataplexV1DataProfileResultProfile =
  typeof GoogleCloudDataplexV1DataProfileResultProfileSchema.infer

export const GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema = type({
  'end?': type('string').describe('Value that marks the end of the range.'),
  'field?': type('string').describe(
    'The field that contains values which monotonically increases over time (e.g. a timestamp column).',
  ),
  'start?': type('string').describe('Value that marks the start of the range.'),
}).describe('A data range denoted by a pair of start/end values of a field.')

export type GoogleCloudDataplexV1ScannedDataIncrementalField =
  typeof GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema.infer

export const GoogleCloudDataplexV1ScannedDataSchema = type({
  'incrementalField?': GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema.describe(
    'The range denoted by values of an incremental field',
  ),
}).describe('The data scanned during processing (e.g. in incremental DataScan)')

export type GoogleCloudDataplexV1ScannedData = typeof GoogleCloudDataplexV1ScannedDataSchema.infer

export const GoogleCloudDataplexV1DataProfileResultSchema = type({
  'profile?': GoogleCloudDataplexV1DataProfileResultProfileSchema.describe(
    'The profile information per field.',
  ),
  'rowCount?': type('string').describe('The count of rows scanned.'),
  'scannedData?': GoogleCloudDataplexV1ScannedDataSchema.describe(
    'The data scanned for this result.',
  ),
}).describe(
  'DataProfileResult defines the output of DataProfileScan. Each field of the table will have field type specific profile result.',
)

export type GoogleCloudDataplexV1DataProfileResult =
  typeof GoogleCloudDataplexV1DataProfileResultSchema.infer

export const GoogleCloudDataplexV1DataProfileSpecSchema = type({}).describe(
  'DataProfileScan related setting.',
)

export type GoogleCloudDataplexV1DataProfileSpec =
  typeof GoogleCloudDataplexV1DataProfileSpecSchema.infer

export const GoogleCloudDataplexV1DataQualityDimensionResultSchema = type({
  'passed?': type('boolean').describe('Whether the dimension passed or failed.'),
}).describe(
  'DataQualityDimensionResult provides a more detailed, per-dimension view of the results.',
)

export type GoogleCloudDataplexV1DataQualityDimensionResult =
  typeof GoogleCloudDataplexV1DataQualityDimensionResultSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema = type({}).describe(
  'Evaluates whether each column value is null.',
)

export type GoogleCloudDataplexV1DataQualityRuleNonNullExpectation =
  typeof GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema = type({
  'maxValue?': type('string').describe(
    'Optional. The maximum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
  ),
  'minValue?': type('string').describe(
    'Optional. The minimum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
  ),
  'strictMaxEnabled?': type('boolean').describe(
    "Optional. Whether each value needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
  ),
  'strictMinEnabled?': type('boolean').describe(
    "Optional. Whether each value needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
  ),
}).describe('Evaluates whether each column value lies between a specified range.')

export type GoogleCloudDataplexV1DataQualityRuleRangeExpectation =
  typeof GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema = type({
  'regex?': type('string').describe('A regular expression the column value is expected to match.'),
}).describe('Evaluates whether each column value matches a specified regex.')

export type GoogleCloudDataplexV1DataQualityRuleRegexExpectation =
  typeof GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema = type({
  'sqlExpression?': type('string').describe('The SQL expression.'),
}).describe(
  'Evaluates whether each row passes the specified condition.The SQL expression needs to use BigQuery standard SQL syntax and should produce a boolean value per row as the result.Example: col1 >= 0 AND col2 < 10',
)

export type GoogleCloudDataplexV1DataQualityRuleRowConditionExpectation =
  typeof GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema = type({
  'values?': type('string[]').describe('Expected values for the column value.'),
}).describe('Evaluates whether each column value is contained by a specified set.')

export type GoogleCloudDataplexV1DataQualityRuleSetExpectation =
  typeof GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema = type({
  'maxValue?': type('string').describe(
    'The maximum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
  ),
  'minValue?': type('string').describe(
    'The minimum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
  ),
  'statistic?': type("'STATISTIC_UNDEFINED' | 'MEAN' | 'MIN' | 'MAX'").describe(
    'The aggregate metric to evaluate.',
  ),
  'strictMaxEnabled?': type('boolean').describe(
    "Whether column statistic needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
  ),
  'strictMinEnabled?': type('boolean').describe(
    "Whether column statistic needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
  ),
}).describe('Evaluates whether the column aggregate statistic lies between a specified range.')

export type GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectation =
  typeof GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema = type({
  'sqlExpression?': type('string').describe('The SQL expression.'),
}).describe(
  'Evaluates whether the provided expression is true.The SQL expression needs to use BigQuery standard SQL syntax and should produce a scalar boolean result.Example: MIN(col1) >= 0',
)

export type GoogleCloudDataplexV1DataQualityRuleTableConditionExpectation =
  typeof GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema = type({}).describe(
  'Evaluates whether the column has duplicates.',
)

export type GoogleCloudDataplexV1DataQualityRuleUniquenessExpectation =
  typeof GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleSchema = type({
  'column?': type('string').describe(
    'Optional. The unnested column which this rule is evaluated against.',
  ),
  'dimension?': type('string').describe(
    'Required. The dimension a rule belongs to. Results are also aggregated at the dimension level. Supported dimensions are "COMPLETENESS", "ACCURACY", "CONSISTENCY", "VALIDITY", "UNIQUENESS", "INTEGRITY"',
  ),
  'ignoreNull?': type('boolean').describe(
    'Optional. Rows with null values will automatically fail a rule, unless ignore_null is true. In that case, such null rows are trivially considered passing.Only applicable to ColumnMap rules.',
  ),
  'nonNullExpectation?': GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema.describe(
    'ColumnMap rule which evaluates whether each column value is null.',
  ),
  'rangeExpectation?': GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema.describe(
    'ColumnMap rule which evaluates whether each column value lies between a specified range.',
  ),
  'regexExpectation?': GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema.describe(
    'ColumnMap rule which evaluates whether each column value matches a specified regex.',
  ),
  'rowConditionExpectation?':
    GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema.describe(
      'Table rule which evaluates whether each row passes the specified condition.',
    ),
  'setExpectation?': GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema.describe(
    'ColumnMap rule which evaluates whether each column value is contained by a specified set.',
  ),
  'statisticRangeExpectation?':
    GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema.describe(
      'ColumnAggregate rule which evaluates whether the column aggregate statistic lies between a specified range.',
    ),
  'tableConditionExpectation?':
    GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema.describe(
      'Table rule which evaluates whether the provided expression is true.',
    ),
  'threshold?': type('number').describe(
    'Optional. The minimum ratio of passing_rows / total_rows required to pass this rule, with a range of 0.0, 1.0.0 indicates default value (i.e. 1.0).',
  ),
  'uniquenessExpectation?':
    GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema.describe(
      'ColumnAggregate rule which evaluates whether the column has duplicates.',
    ),
}).describe('A rule captures data quality intent about a data source.')

export type GoogleCloudDataplexV1DataQualityRule =
  typeof GoogleCloudDataplexV1DataQualityRuleSchema.infer

export const GoogleCloudDataplexV1DataQualityRuleResultSchema = type({
  'evaluatedCount?': type('string').describe(
    'The number of rows a rule was evaluated against. This field is only valid for ColumnMap type rules.Evaluated count can be configured to either include all rows (default) - with null rows automatically failing rule evaluation, or exclude null rows from the evaluated_count, by setting ignore_nulls = true.',
  ),
  'failingRowsQuery?': type('string').describe(
    'The query to find rows that did not pass this rule. Only applies to ColumnMap and RowCondition rules.',
  ),
  'nullCount?': type('string').describe(
    'The number of rows with null values in the specified column.',
  ),
  'passRatio?': type('number').describe(
    'The ratio of passed_count / evaluated_count. This field is only valid for ColumnMap type rules.',
  ),
  'passed?': type('boolean').describe('Whether the rule passed or failed.'),
  'passedCount?': type('string').describe(
    'The number of rows which passed a rule evaluation. This field is only valid for ColumnMap type rules.',
  ),
  'rule?': GoogleCloudDataplexV1DataQualityRuleSchema.describe(
    'The rule specified in the DataQualitySpec, as is.',
  ),
}).describe('DataQualityRuleResult provides a more detailed, per-rule view of the results.')

export type GoogleCloudDataplexV1DataQualityRuleResult =
  typeof GoogleCloudDataplexV1DataQualityRuleResultSchema.infer

export const GoogleCloudDataplexV1DataQualityResultSchema = type({
  'dimensions?': type(GoogleCloudDataplexV1DataQualityDimensionResultSchema)
    .array()
    .describe('A list of results at the dimension level.'),
  'passed?': type('boolean').describe('Overall data quality result -- true if all rules passed.'),
  'rowCount?': type('string').describe('The count of rows processed.'),
  'rules?': type(GoogleCloudDataplexV1DataQualityRuleResultSchema)
    .array()
    .describe('A list of all the rules in a job, and their results.'),
  'scannedData?': GoogleCloudDataplexV1ScannedDataSchema.describe(
    'The data scanned for this result.',
  ),
}).describe('The output of a DataQualityScan.')

export type GoogleCloudDataplexV1DataQualityResult =
  typeof GoogleCloudDataplexV1DataQualityResultSchema.infer

export const GoogleCloudDataplexV1DataQualitySpecSchema = type({
  'rules?': type(GoogleCloudDataplexV1DataQualityRuleSchema)
    .array()
    .describe(
      'The list of rules to evaluate against a data source. At least one rule is required.',
    ),
}).describe('DataQualityScan related setting.')

export type GoogleCloudDataplexV1DataQualitySpec =
  typeof GoogleCloudDataplexV1DataQualitySpecSchema.infer

export const GoogleCloudDataplexV1DataSourceSchema = type({
  'entity?': type('string').describe(
    'Immutable. The Dataplex entity that represents the data source (e.g. BigQuery table) for DataScan, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{entity_id}.',
  ),
  'resource?': type('string').describe(
    'Immutable. The service-qualified full resource name of the cloud resource for a DataScan job to scan against. The field could be: BigQuery table of type "TABLE" for DataProfileScan/DataQualityScan Format: //bigquery.googleapis.com/projects/PROJECT_ID/datasets/DATASET_ID/tables/TABLE_ID',
  ),
}).describe('The data source for DataScan.')

export type GoogleCloudDataplexV1DataSource = typeof GoogleCloudDataplexV1DataSourceSchema.infer

export const GoogleCloudDataplexV1TriggerOnDemandSchema = type({}).describe(
  'The scan runs once via RunDataScan API.',
)

export type GoogleCloudDataplexV1TriggerOnDemand =
  typeof GoogleCloudDataplexV1TriggerOnDemandSchema.infer

export const GoogleCloudDataplexV1TriggerScheduleSchema = type({
  'cron?': type('string').describe(
    'Required. Cron (https://en.wikipedia.org/wiki/Cron) schedule for running scans periodically.To explicitly set a timezone in the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database (wikipedia (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List)). For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.This field is required for Schedule scans.',
  ),
}).describe('The scan is scheduled to run periodically.')

export type GoogleCloudDataplexV1TriggerSchedule =
  typeof GoogleCloudDataplexV1TriggerScheduleSchema.infer

export const GoogleCloudDataplexV1TriggerSchema = type({
  'onDemand?': GoogleCloudDataplexV1TriggerOnDemandSchema.describe(
    'The scan runs once via RunDataScan API.',
  ),
  'schedule?': GoogleCloudDataplexV1TriggerScheduleSchema.describe(
    'The scan is scheduled to run periodically.',
  ),
}).describe('DataScan scheduling and trigger settings.')

export type GoogleCloudDataplexV1Trigger = typeof GoogleCloudDataplexV1TriggerSchema.infer

export const GoogleCloudDataplexV1DataScanExecutionSpecSchema = type({
  'field?': type('string').describe(
    'Immutable. The unnested field (of type Date or Timestamp) that contains values which monotonically increase over time.If not specified, a data scan will run for all data in the table.',
  ),
  'trigger?': GoogleCloudDataplexV1TriggerSchema.describe(
    'Optional. Spec related to how often and when a scan should be triggered.If not specified, the default is OnDemand, which means the scan will not run until the user calls RunDataScan API.',
  ),
}).describe('DataScan execution settings.')

export type GoogleCloudDataplexV1DataScanExecutionSpec =
  typeof GoogleCloudDataplexV1DataScanExecutionSpecSchema.infer

export const GoogleCloudDataplexV1DataScanExecutionStatusSchema = type({
  'latestJobEndTime?': type('string').describe('The time when the latest DataScanJob ended.'),
  'latestJobStartTime?': type('string').describe('The time when the latest DataScanJob started.'),
}).describe('Status of the data scan execution.')

export type GoogleCloudDataplexV1DataScanExecutionStatus =
  typeof GoogleCloudDataplexV1DataScanExecutionStatusSchema.infer

export const GoogleCloudDataplexV1DataScanSchema = type({
  'createTime?': type('string').describe('Output only. The time when the scan was created.'),
  'data?': GoogleCloudDataplexV1DataSourceSchema.describe(
    'Required. The data source for DataScan.',
  ),
  'dataProfileResult?': GoogleCloudDataplexV1DataProfileResultSchema.describe(
    'Output only. The result of the data profile scan.',
  ),
  'dataProfileSpec?': GoogleCloudDataplexV1DataProfileSpecSchema.describe(
    'DataProfileScan related setting.',
  ),
  'dataQualityResult?': GoogleCloudDataplexV1DataQualityResultSchema.describe(
    'Output only. The result of the data quality scan.',
  ),
  'dataQualitySpec?': GoogleCloudDataplexV1DataQualitySpecSchema.describe(
    'DataQualityScan related setting.',
  ),
  'description?': type('string').describe(
    'Optional. Description of the scan. Must be between 1-1024 characters.',
  ),
  'displayName?': type('string').describe(
    'Optional. User friendly display name. Must be between 1-256 characters.',
  ),
  'executionSpec?': GoogleCloudDataplexV1DataScanExecutionSpecSchema.describe(
    'Optional. DataScan execution settings.If not specified, the fields in it will use their default values.',
  ),
  'executionStatus?': GoogleCloudDataplexV1DataScanExecutionStatusSchema.describe(
    'Output only. Status of the data scan execution.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Optional. User-defined labels for the scan.'),
  'name?': type('string').describe(
    'Output only. The relative resource name of the scan, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'CREATING' | 'DELETING' | 'ACTION_REQUIRED'",
  ).describe('Output only. Current state of the DataScan.'),
  'type?': type("'DATA_SCAN_TYPE_UNSPECIFIED' | 'DATA_QUALITY' | 'DATA_PROFILE'").describe(
    'Output only. The type of DataScan.',
  ),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the scan was last updated.'),
}).describe(
  'Represents a user-visible job which provides the insights for the related data source.For example: Data Quality: generates queries based on the rules and runs against the data to get data quality check results. Data Profile: analyzes the data in table(s) and generates insights about the structure, content and relationships (such as null percent, cardinality, min/max/mean, etc).',
)

export type GoogleCloudDataplexV1DataScan = typeof GoogleCloudDataplexV1DataScanSchema.infer

export const GoogleCloudDataplexV1DataScanEventDataProfileResultSchema = type({
  'rowCount?': type('string').describe('The count of rows processed in the data scan job.'),
}).describe('Data profile result for data scan job.')

export type GoogleCloudDataplexV1DataScanEventDataProfileResult =
  typeof GoogleCloudDataplexV1DataScanEventDataProfileResultSchema.infer

export const GoogleCloudDataplexV1DataScanEventDataQualityResultSchema = type({
  'dimensionPassed?': type({ '[string]': 'boolean' }).describe(
    'The result of each dimension for data quality result. The key of the map is the name of the dimension. The value is the bool value depicting whether the dimension result was pass or not.',
  ),
  'passed?': type('boolean').describe('Whether the data quality result was pass or not.'),
  'rowCount?': type('string').describe('The count of rows processed in the data scan job.'),
}).describe('Data quality result for data scan job.')

export type GoogleCloudDataplexV1DataScanEventDataQualityResult =
  typeof GoogleCloudDataplexV1DataScanEventDataQualityResultSchema.infer

export const GoogleCloudDataplexV1DataScanEventSchema = type({
  'dataProfile?': GoogleCloudDataplexV1DataScanEventDataProfileResultSchema.describe(
    'Data profile result for data profile type data scan.',
  ),
  'dataQuality?': GoogleCloudDataplexV1DataScanEventDataQualityResultSchema.describe(
    'Data quality result for data quality type data scan.',
  ),
  'dataSource?': type('string').describe('The data source of the data scan'),
  'endTime?': type('string').describe('The time when the data scan job finished.'),
  'jobId?': type('string').describe(
    'The identifier of the specific data scan job this log entry is for.',
  ),
  'message?': type('string').describe('The message describing the data scan job event.'),
  'scope?': type("'SCOPE_UNSPECIFIED' | 'FULL' | 'INCREMENTAL'").describe(
    'The scope of the data scan (e.g. full, incremental).',
  ),
  'specVersion?': type('string').describe(
    'A version identifier of the spec which was used to execute this job.',
  ),
  'startTime?': type('string').describe('The time when the data scan job started to run.'),
  'state?': type("'STATE_UNSPECIFIED' | 'STARTED' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'").describe(
    'The status of the data scan job.',
  ),
  'trigger?': type("'TRIGGER_UNSPECIFIED' | 'ON_DEMAND' | 'SCHEDULE'").describe(
    'The trigger type of the data scan job.',
  ),
  'type?': type("'SCAN_TYPE_UNSPECIFIED' | 'DATA_PROFILE' | 'DATA_QUALITY'").describe(
    'The type of the data scan.',
  ),
}).describe(
  "These messages contain information about the execution of a datascan. The monitored resource is 'DataScan'",
)

export type GoogleCloudDataplexV1DataScanEvent =
  typeof GoogleCloudDataplexV1DataScanEventSchema.infer

export const GoogleCloudDataplexV1DataScanJobSchema = type({
  'dataProfileResult?': GoogleCloudDataplexV1DataProfileResultSchema.describe(
    'Output only. The result of the data profile scan.',
  ),
  'dataProfileSpec?': GoogleCloudDataplexV1DataProfileSpecSchema.describe(
    'Output only. DataProfileScan related setting.',
  ),
  'dataQualityResult?': GoogleCloudDataplexV1DataQualityResultSchema.describe(
    'Output only. The result of the data quality scan.',
  ),
  'dataQualitySpec?': GoogleCloudDataplexV1DataQualitySpecSchema.describe(
    'Output only. DataQualityScan related setting.',
  ),
  'endTime?': type('string').describe('Output only. The time when the DataScanJob ended.'),
  'message?': type('string').describe(
    'Output only. Additional information about the current state.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the DataScanJob, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}/jobs/{job_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
  ),
  'startTime?': type('string').describe('Output only. The time when the DataScanJob was started.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'RUNNING' | 'CANCELING' | 'CANCELLED' | 'SUCCEEDED' | 'FAILED' | 'PENDING'",
  ).describe('Output only. Execution state for the DataScanJob.'),
  'type?': type("'DATA_SCAN_TYPE_UNSPECIFIED' | 'DATA_QUALITY' | 'DATA_PROFILE'").describe(
    'Output only. The type of the parent DataScan.',
  ),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the DataScanJob.',
  ),
}).describe('A DataScanJob represents an instance of DataScan execution.')

export type GoogleCloudDataplexV1DataScanJob = typeof GoogleCloudDataplexV1DataScanJobSchema.infer

export const GoogleCloudDataplexV1DataTaxonomySchema = type({
  'attributeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of attributes in the DataTaxonomy.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time when the DataTaxonomy was created.',
  ),
  'description?': type('string').describe('Optional. Description of the DataTaxonomy.'),
  'displayName?': type('string').describe('Optional. User friendly display name.'),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User-defined labels for the DataTaxonomy.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the DataTaxonomy, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{data_taxonomy_id}.',
  ),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the dataTaxonomy. This ID will be different if the DataTaxonomy is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the DataTaxonomy was last updated.',
  ),
}).describe(
  "DataTaxonomy represents a set of hierarchical DataAttributes resources, grouped with a common theme Eg: 'SensitiveDataTaxonomy' can have attributes to manage PII data. It is defined at project level.",
)

export type GoogleCloudDataplexV1DataTaxonomy = typeof GoogleCloudDataplexV1DataTaxonomySchema.infer

export const GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema = type({
  'type?': type('string').describe(
    'The type of action. Eg. IncompatibleDataSchema, InvalidDataFormat',
  ),
}).describe('Details about the action.')

export type GoogleCloudDataplexV1DiscoveryEventActionDetails =
  typeof GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema.infer

export const GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema = type({
  'parameters?': type({ '[string]': 'string' }).describe(
    'A list of discovery configuration parameters in effect. The keys are the field paths within DiscoverySpec. Eg. includePatterns, excludePatterns, csvOptions.disableTypeInference, etc.',
  ),
}).describe('Details about configuration events.')

export type GoogleCloudDataplexV1DiscoveryEventConfigDetails =
  typeof GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema.infer

export const GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema = type({
  'entity?': type('string').describe(
    'The name of the entity resource. The name is the fully-qualified resource name.',
  ),
  'type?': type("'ENTITY_TYPE_UNSPECIFIED' | 'TABLE' | 'FILESET'").describe(
    'The type of the entity resource.',
  ),
}).describe('Details about the entity.')

export type GoogleCloudDataplexV1DiscoveryEventEntityDetails =
  typeof GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema.infer

export const GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema = type({
  'entity?': type('string').describe(
    'The name to the containing entity resource. The name is the fully-qualified resource name.',
  ),
  'partition?': type('string').describe(
    'The name to the partition resource. The name is the fully-qualified resource name.',
  ),
  'sampledDataLocations?': type('string[]').describe(
    'The locations of the data items (e.g., a Cloud Storage objects) sampled for metadata inference.',
  ),
  'type?': type("'ENTITY_TYPE_UNSPECIFIED' | 'TABLE' | 'FILESET'").describe(
    'The type of the containing entity resource.',
  ),
}).describe('Details about the partition.')

export type GoogleCloudDataplexV1DiscoveryEventPartitionDetails =
  typeof GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema.infer

export const GoogleCloudDataplexV1DiscoveryEventSchema = type({
  'action?': GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema.describe(
    'Details about the action associated with the event.',
  ),
  'assetId?': type('string').describe('The id of the associated asset.'),
  'config?': GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema.describe(
    'Details about discovery configuration in effect.',
  ),
  'dataLocation?': type('string').describe('The data location associated with the event.'),
  'entity?': GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema.describe(
    'Details about the entity associated with the event.',
  ),
  'lakeId?': type('string').describe('The id of the associated lake.'),
  'message?': type('string').describe('The log message.'),
  'partition?': GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema.describe(
    'Details about the partition associated with the event.',
  ),
  'type?': type(
    "'EVENT_TYPE_UNSPECIFIED' | 'CONFIG' | 'ENTITY_CREATED' | 'ENTITY_UPDATED' | 'ENTITY_DELETED' | 'PARTITION_CREATED' | 'PARTITION_UPDATED' | 'PARTITION_DELETED'",
  ).describe('The type of the event being logged.'),
  'zoneId?': type('string').describe('The id of the associated zone.'),
}).describe('The payload associated with Discovery data processing.')

export type GoogleCloudDataplexV1DiscoveryEvent =
  typeof GoogleCloudDataplexV1DiscoveryEventSchema.infer

export const GoogleCloudDataplexV1StorageAccessSchema = type({
  'read?': type("'ACCESS_MODE_UNSPECIFIED' | 'DIRECT' | 'MANAGED'").describe(
    'Output only. Describes the read access mechanism of the data. Not user settable.',
  ),
}).describe('Describes the access mechanism of the data within its storage location.')

export type GoogleCloudDataplexV1StorageAccess =
  typeof GoogleCloudDataplexV1StorageAccessSchema.infer

export const GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema = type({
  'compatible?': type('boolean').describe(
    'Output only. Whether the entity is compatible and can be represented in the metadata store.',
  ),
  'reason?': type('string').describe(
    'Output only. Provides additional detail if the entity is incompatible with the metadata store.',
  ),
}).describe('Provides compatibility information for a specific metadata store.')

export type GoogleCloudDataplexV1EntityCompatibilityStatusCompatibility =
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema.infer

export const GoogleCloudDataplexV1EntityCompatibilityStatusSchema = type({
  'bigquery?': GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema.describe(
    'Output only. Whether this entity is compatible with BigQuery.',
  ),
  'hiveMetastore?': GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema.describe(
    'Output only. Whether this entity is compatible with Hive Metastore.',
  ),
}).describe('Provides compatibility information for various metadata stores.')

export type GoogleCloudDataplexV1EntityCompatibilityStatus =
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusSchema.infer

export const GoogleCloudDataplexV1StorageFormatCsvOptionsSchema = type({
  'delimiter?': type('string').describe(
    "Optional. The delimiter used to separate values. Defaults to ','.",
  ),
  'encoding?': type('string').describe(
    'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8", and "ISO-8859-1". Defaults to UTF-8 if unspecified.',
  ),
  'headerRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows. Defaults to 0.',
  ),
  'quote?': type('string').describe(
    "Optional. The character used to quote column values. Accepts '\"' (double quotation mark) or ''' (single quotation mark). Defaults to '\"' (double quotation mark) if unspecified.",
  ),
}).describe('Describes CSV and similar semi-structured data formats.')

export type GoogleCloudDataplexV1StorageFormatCsvOptions =
  typeof GoogleCloudDataplexV1StorageFormatCsvOptionsSchema.infer

export const GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema = type({
  'metadataLocation?': type('string').describe(
    'Optional. The location of where the iceberg metadata is present, must be within the table path',
  ),
}).describe('Describes Iceberg data format.')

export type GoogleCloudDataplexV1StorageFormatIcebergOptions =
  typeof GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema.infer

export const GoogleCloudDataplexV1StorageFormatJsonOptionsSchema = type({
  'encoding?': type('string').describe(
    'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8" and "ISO-8859-1". Defaults to UTF-8 if not specified.',
  ),
}).describe('Describes JSON data format.')

export type GoogleCloudDataplexV1StorageFormatJsonOptions =
  typeof GoogleCloudDataplexV1StorageFormatJsonOptionsSchema.infer

export const GoogleCloudDataplexV1StorageFormatSchema = type({
  'compressionFormat?': type("'COMPRESSION_FORMAT_UNSPECIFIED' | 'GZIP' | 'BZIP2'").describe(
    'Optional. The compression type associated with the stored data. If unspecified, the data is uncompressed.',
  ),
  'csv?': GoogleCloudDataplexV1StorageFormatCsvOptionsSchema.describe(
    'Optional. Additional information about CSV formatted data.',
  ),
  'format?': type(
    "'FORMAT_UNSPECIFIED' | 'PARQUET' | 'AVRO' | 'ORC' | 'CSV' | 'JSON' | 'IMAGE' | 'AUDIO' | 'VIDEO' | 'TEXT' | 'TFRECORD' | 'OTHER' | 'UNKNOWN'",
  ).describe(
    'Output only. The data format associated with the stored data, which represents content type values. The value is inferred from mime type.',
  ),
  'iceberg?': GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema.describe(
    'Optional. Additional information about iceberg tables.',
  ),
  'json?': GoogleCloudDataplexV1StorageFormatJsonOptionsSchema.describe(
    'Optional. Additional information about CSV formatted data.',
  ),
  'mimeType?': type('string').describe(
    'Required. The mime type descriptor for the data. Must match the pattern {type}/{subtype}. Supported values: application/x-parquet application/x-avro application/x-orc application/x-tfrecord application/x-parquet+iceberg application/x-avro+iceberg application/x-orc+iceberg application/json application/{subtypes} text/csv text/ image/{image subtype} video/{video subtype} audio/{audio subtype}',
  ),
}).describe('Describes the format of the data within its storage location.')

export type GoogleCloudDataplexV1StorageFormat =
  typeof GoogleCloudDataplexV1StorageFormatSchema.infer

export const GoogleCloudDataplexV1SchemaSchemaFieldSchema = scope({
  GoogleCloudDataplexV1SchemaSchemaFieldSchema: [
    {
      'description?': [
        'string',
        '@',
        'Optional. User friendly field description. Must be less than or equal to 1024 characters.',
      ],
      'fields?': [
        'GoogleCloudDataplexV1SchemaSchemaFieldSchema[]',
        '@',
        'Optional. Any nested field for complex types.',
      ],
      'mode?': [
        "'MODE_UNSPECIFIED' | 'REQUIRED' | 'NULLABLE' | 'REPEATED'",
        '@',
        'Required. Additional field semantics.',
      ],
      'name?': [
        'string',
        '@',
        'Required. The name of the field. Must contain only letters, numbers and underscores, with a maximum length of 767 characters, and must begin with a letter or underscore.',
      ],
      'type?': [
        "'TYPE_UNSPECIFIED' | 'BOOLEAN' | 'BYTE' | 'INT16' | 'INT32' | 'INT64' | 'FLOAT' | 'DOUBLE' | 'DECIMAL' | 'STRING' | 'BINARY' | 'TIMESTAMP' | 'DATE' | 'TIME' | 'RECORD' | 'NULL'",
        '@',
        'Required. The type of field.',
      ],
    },
    '@',
    'Represents a column field within a table schema.',
  ],
}).export().GoogleCloudDataplexV1SchemaSchemaFieldSchema

export type GoogleCloudDataplexV1SchemaSchemaField =
  typeof GoogleCloudDataplexV1SchemaSchemaFieldSchema.infer

export const GoogleCloudDataplexV1SchemaPartitionFieldSchema = type({
  'name?': type('string').describe(
    'Required. Partition field name must consist of letters, numbers, and underscores only, with a maximum of length of 256 characters, and must begin with a letter or underscore..',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'BOOLEAN' | 'BYTE' | 'INT16' | 'INT32' | 'INT64' | 'FLOAT' | 'DOUBLE' | 'DECIMAL' | 'STRING' | 'BINARY' | 'TIMESTAMP' | 'DATE' | 'TIME' | 'RECORD' | 'NULL'",
  ).describe('Required. Immutable. The type of field.'),
}).describe(
  "Represents a key field within the entity's partition structure. You could have up to 20 partition fields, but only the first 10 partitions have the filtering ability due to performance consideration. Note: Partition fields are immutable.",
)

export type GoogleCloudDataplexV1SchemaPartitionField =
  typeof GoogleCloudDataplexV1SchemaPartitionFieldSchema.infer

export const GoogleCloudDataplexV1SchemaSchema = type({
  'fields?': type(GoogleCloudDataplexV1SchemaSchemaFieldSchema)
    .array()
    .describe(
      'Optional. The sequence of fields describing data in table entities. Note: BigQuery SchemaFields are immutable.',
    ),
  'partitionFields?': type(GoogleCloudDataplexV1SchemaPartitionFieldSchema)
    .array()
    .describe(
      'Optional. The sequence of fields describing the partition structure in entities. If this field is empty, there are no partitions within the data.',
    ),
  'partitionStyle?': type("'PARTITION_STYLE_UNSPECIFIED' | 'HIVE_COMPATIBLE'").describe(
    'Optional. The structure of paths containing partition data within the entity.',
  ),
  'userManaged?': type('boolean').describe(
    'Required. Set to true if user-managed or false if managed by Dataplex. The default is false (managed by Dataplex). Set to falseto enable Dataplex discovery to update the schema. including new data discovery, schema inference, and schema evolution. Users retain the ability to input and edit the schema. Dataplex treats schema input by the user as though produced by a previous Dataplex discovery operation, and it will evolve the schema and take action based on that treatment. Set to true to fully manage the entity schema. This setting guarantees that Dataplex will not change schema fields.',
  ),
}).describe('Schema information describing the structure and layout of the data.')

export type GoogleCloudDataplexV1Schema = typeof GoogleCloudDataplexV1SchemaSchema.infer

export const GoogleCloudDataplexV1EntitySchema = type({
  'access?': GoogleCloudDataplexV1StorageAccessSchema.describe(
    'Output only. Identifies the access mechanism to the entity. Not user settable.',
  ),
  'asset?': type('string').describe(
    'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
  ),
  'catalogEntry?': type('string').describe(
    'Output only. The name of the associated Data Catalog entry.',
  ),
  'compatibility?': GoogleCloudDataplexV1EntityCompatibilityStatusSchema.describe(
    'Output only. Metadata stores that the entity is compatible with.',
  ),
  'createTime?': type('string').describe('Output only. The time when the entity was created.'),
  'dataPath?': type('string').describe(
    'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
  ),
  'dataPathPattern?': type('string').describe(
    'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
  ),
  'description?': type('string').describe(
    'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
  ),
  'displayName?': type('string').describe(
    'Optional. Display name must be shorter than or equal to 256 characters.',
  ),
  'etag?': type('string').describe(
    'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
  ),
  'format?': GoogleCloudDataplexV1StorageFormatSchema.describe(
    'Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.',
  ),
  'id?': type('string').describe(
    'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the entity, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{id}.',
  ),
  'schema?': GoogleCloudDataplexV1SchemaSchema.describe(
    'Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.',
  ),
  'system?': type("'STORAGE_SYSTEM_UNSPECIFIED' | 'CLOUD_STORAGE' | 'BIGQUERY'").describe(
    'Required. Immutable. Identifies the storage system of the entity data.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'TABLE' | 'FILESET'").describe(
    'Required. Immutable. The type of entity.',
  ),
  'uid?': type('string').describe(
    'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the entity was last updated.'),
}).describe('Represents tables and fileset metadata contained within a zone.')

export type GoogleCloudDataplexV1Entity = typeof GoogleCloudDataplexV1EntitySchema.infer

export const GoogleCloudDataplexV1EnvironmentEndpointsSchema = type({
  'notebooks?': type('string').describe('Output only. URI to serve notebook APIs'),
  'sql?': type('string').describe('Output only. URI to serve SQL APIs'),
}).describe('URI Endpoints to access sessions associated with the Environment.')

export type GoogleCloudDataplexV1EnvironmentEndpoints =
  typeof GoogleCloudDataplexV1EnvironmentEndpointsSchema.infer

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema = type({
  'diskSizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Size in GB of the disk. Default is 100 GB.',
  ),
  'maxNodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Max configurable nodes. If max_node_count > node_count, then auto-scaling is enabled.',
  ),
  'nodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Total number of nodes in the sessions created for this environment.',
  ),
}).describe('Compute resources associated with the analyze interactive workloads.')

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResources =
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema.infer

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema = type({
  'imageVersion?': type('string').describe('Required. Dataplex Image version.'),
  'javaLibraries?': type('string[]').describe(
    'Optional. List of Java jars to be included in the runtime environment. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. Spark properties to provide configuration for use in sessions created for this environment. The properties to set on daemon config files. Property keys are specified in prefix:property format. The prefix must be "spark".',
  ),
  'pythonPackages?': type('string[]').describe(
    'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
  ),
}).describe('Software Runtime Configuration to run Analyze.')

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntime =
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema.infer

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema = type({
  'compute?': GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema.describe(
    'Optional. Compute resources needed for analyze interactive workloads.',
  ),
  'osImage?': GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema.describe(
    'Required. Software Runtime Configuration for analyze interactive workloads.',
  ),
}).describe('Configuration for the underlying infrastructure used to run workloads.')

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpec =
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema.infer

export const GoogleCloudDataplexV1EnvironmentSessionSpecSchema = type({
  'enableFastStartup?': type('boolean').describe(
    'Optional. If True, this causes sessions to be pre-created and available for faster startup to enable interactive exploration use-cases. This defaults to False to avoid additional billed charges. These can only be set to True for the environment with name set to "default", and with default configuration.',
  ),
  'maxIdleDuration?': type('string').describe(
    'Optional. The idle time configuration of the session. The session will be auto-terminated at the end of this period.',
  ),
}).describe('Configuration for sessions created for this environment.')

export type GoogleCloudDataplexV1EnvironmentSessionSpec =
  typeof GoogleCloudDataplexV1EnvironmentSessionSpecSchema.infer

export const GoogleCloudDataplexV1EnvironmentSessionStatusSchema = type({
  'active?': type('boolean').describe(
    'Output only. Queries over sessions to mark whether the environment is currently active or not',
  ),
}).describe('Status of sessions created for this environment.')

export type GoogleCloudDataplexV1EnvironmentSessionStatus =
  typeof GoogleCloudDataplexV1EnvironmentSessionStatusSchema.infer

export const GoogleCloudDataplexV1EnvironmentSchema = type({
  'createTime?': type('string').describe('Output only. Environment creation time.'),
  'description?': type('string').describe('Optional. Description of the environment.'),
  'displayName?': type('string').describe('Optional. User friendly display name.'),
  'endpoints?': GoogleCloudDataplexV1EnvironmentEndpointsSchema.describe(
    'Output only. URI Endpoints to access sessions associated with the Environment.',
  ),
  'infrastructureSpec?': GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema.describe(
    'Required. Infrastructure specification for the Environment.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. User defined labels for the environment.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the environment, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}',
  ),
  'sessionSpec?': GoogleCloudDataplexV1EnvironmentSessionSpecSchema.describe(
    'Optional. Configuration for sessions created for this environment.',
  ),
  'sessionStatus?': GoogleCloudDataplexV1EnvironmentSessionStatusSchema.describe(
    'Output only. Status of sessions created for this environment.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'CREATING' | 'DELETING' | 'ACTION_REQUIRED'",
  ).describe('Output only. Current state of the environment.'),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the environment. This ID will be different if the environment is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when the environment was last updated.',
  ),
}).describe(
  'Environment represents a user-visible compute infrastructure for analytics within a lake.',
)

export type GoogleCloudDataplexV1Environment = typeof GoogleCloudDataplexV1EnvironmentSchema.infer

export const GoogleCloudDataplexV1JobSchema = type({
  'endTime?': type('string').describe('Output only. The time when the job ended.'),
  'message?': type('string').describe(
    'Output only. Additional information about the current state.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the job, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/tasks/{task_id}/jobs/{job_id}.',
  ),
  'retryCount?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Output only. The number of times the job has been retried (excluding the initial attempt).',
  ),
  'service?': type("'SERVICE_UNSPECIFIED' | 'DATAPROC'").describe(
    'Output only. The underlying service running a job.',
  ),
  'serviceJob?': type('string').describe(
    'Output only. The full resource name for the job run under a particular service.',
  ),
  'startTime?': type('string').describe('Output only. The time when the job was started.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'RUNNING' | 'CANCELLING' | 'CANCELLED' | 'SUCCEEDED' | 'FAILED' | 'ABORTED'",
  ).describe('Output only. Execution state for the job.'),
  'uid?': type('string').describe('Output only. System generated globally unique ID for the job.'),
}).describe('A job represents an instance of a task.')

export type GoogleCloudDataplexV1Job = typeof GoogleCloudDataplexV1JobSchema.infer

export const GoogleCloudDataplexV1JobEventSchema = type({
  'endTime?': type('string').describe('The time when the job ended running.'),
  'jobId?': type('string').describe('The unique id identifying the job.'),
  'message?': type('string').describe('The log message.'),
  'retries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of retries.',
  ),
  'service?': type("'SERVICE_UNSPECIFIED' | 'DATAPROC'").describe(
    'The service used to execute the job.',
  ),
  'serviceJob?': type('string').describe('The reference to the job within the service.'),
  'startTime?': type('string').describe('The time when the job started running.'),
  'state?': type("'STATE_UNSPECIFIED' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED' | 'ABORTED'").describe(
    'The job state on completion.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'SPARK' | 'NOTEBOOK'").describe('The type of the job.'),
}).describe(
  'The payload associated with Job logs that contains events describing jobs that have run within a Lake.',
)

export type GoogleCloudDataplexV1JobEvent = typeof GoogleCloudDataplexV1JobEventSchema.infer

export const GoogleCloudDataplexV1LakeMetastoreSchema = type({
  'service?': type('string').describe(
    'Optional. A relative reference to the Dataproc Metastore (https://cloud.google.com/dataproc-metastore/docs) service associated with the lake: projects/{project_id}/locations/{location_id}/services/{service_id}',
  ),
}).describe('Settings to manage association of Dataproc Metastore with a lake.')

export type GoogleCloudDataplexV1LakeMetastore =
  typeof GoogleCloudDataplexV1LakeMetastoreSchema.infer

export const GoogleCloudDataplexV1LakeMetastoreStatusSchema = type({
  'endpoint?': type('string').describe(
    'The URI of the endpoint used to access the Metastore service.',
  ),
  'message?': type('string').describe('Additional information about the current status.'),
  'state?': type("'STATE_UNSPECIFIED' | 'NONE' | 'READY' | 'UPDATING' | 'ERROR'").describe(
    'Current state of association.',
  ),
  'updateTime?': type('string').describe('Last update time of the metastore status of the lake.'),
}).describe('Status of Lake and Dataproc Metastore service instance association.')

export type GoogleCloudDataplexV1LakeMetastoreStatus =
  typeof GoogleCloudDataplexV1LakeMetastoreStatusSchema.infer

export const GoogleCloudDataplexV1LakeSchema = type({
  'assetStatus?': GoogleCloudDataplexV1AssetStatusSchema.describe(
    'Output only. Aggregated status of the underlying assets of the lake.',
  ),
  'createTime?': type('string').describe('Output only. The time when the lake was created.'),
  'description?': type('string').describe('Optional. Description of the lake.'),
  'displayName?': type('string').describe('Optional. User friendly display name.'),
  'labels?': type({ '[string]': 'string' }).describe('Optional. User-defined labels for the lake.'),
  'metastore?': GoogleCloudDataplexV1LakeMetastoreSchema.describe(
    'Optional. Settings to manage lake and Dataproc Metastore service instance association.',
  ),
  'metastoreStatus?': GoogleCloudDataplexV1LakeMetastoreStatusSchema.describe(
    'Output only. Metastore status of the lake.',
  ),
  'name?': type('string').describe(
    'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
  ),
  'serviceAccount?': type('string').describe(
    'Output only. Service account associated with this lake. This service account must be authorized to access or operate on resources managed by the lake.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'CREATING' | 'DELETING' | 'ACTION_REQUIRED'",
  ).describe('Output only. Current state of the lake.'),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the lake. This ID will be different if the lake is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the lake was last updated.'),
}).describe(
  'A lake is a centralized repository for managing enterprise data across the organization distributed across many cloud projects, and stored in a variety of storage services such as Google Cloud Storage and BigQuery. The resources attached to a lake are referred to as managed resources. Data within these managed resources can be structured or unstructured. A lake provides data admins with tools to organize, secure and manage their data at scale, and provides data scientists and data engineers an integrated experience to easily search, discover, analyze and transform data and associated metadata.',
)

export type GoogleCloudDataplexV1Lake = typeof GoogleCloudDataplexV1LakeSchema.infer

export const GoogleCloudDataplexV1ListActionsResponseSchema = type({
  'actions?': type(GoogleCloudDataplexV1ActionSchema)
    .array()
    .describe('Actions under the given parent lake/zone/asset.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('List actions response.')

export type GoogleCloudDataplexV1ListActionsResponse =
  typeof GoogleCloudDataplexV1ListActionsResponseSchema.infer

export const GoogleCloudDataplexV1ListAssetsResponseSchema = type({
  'assets?': type(GoogleCloudDataplexV1AssetSchema)
    .array()
    .describe('Asset under the given parent zone.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('List assets response.')

export type GoogleCloudDataplexV1ListAssetsResponse =
  typeof GoogleCloudDataplexV1ListAssetsResponseSchema.infer

export const GoogleCloudDataplexV1ListContentResponseSchema = type({
  'content?': type(GoogleCloudDataplexV1ContentSchema)
    .array()
    .describe('Content under the given parent lake.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('List content response.')

export type GoogleCloudDataplexV1ListContentResponse =
  typeof GoogleCloudDataplexV1ListContentResponseSchema.infer

export const GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema = type({
  'dataAttributeBindings?': type(GoogleCloudDataplexV1DataAttributeBindingSchema)
    .array()
    .describe('DataAttributeBindings under the given parent Location.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unreachableLocations?': type('string[]').describe('Locations that could not be reached.'),
}).describe('List DataAttributeBindings response.')

export type GoogleCloudDataplexV1ListDataAttributeBindingsResponse =
  typeof GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema.infer

export const GoogleCloudDataplexV1ListDataAttributesResponseSchema = type({
  'dataAttributes?': type(GoogleCloudDataplexV1DataAttributeSchema)
    .array()
    .describe('DataAttributes under the given parent DataTaxonomy.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unreachableLocations?': type('string[]').describe('Locations that could not be reached.'),
}).describe('List DataAttributes response.')

export type GoogleCloudDataplexV1ListDataAttributesResponse =
  typeof GoogleCloudDataplexV1ListDataAttributesResponseSchema.infer

export const GoogleCloudDataplexV1ListDataScanJobsResponseSchema = type({
  'dataScanJobs?': type(GoogleCloudDataplexV1DataScanJobSchema)
    .array()
    .describe('DataScanJobs (BASIC view only) under a given dataScan.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('List DataScanJobs response.')

export type GoogleCloudDataplexV1ListDataScanJobsResponse =
  typeof GoogleCloudDataplexV1ListDataScanJobsResponseSchema.infer

export const GoogleCloudDataplexV1ListDataScansResponseSchema = type({
  'dataScans?': type(GoogleCloudDataplexV1DataScanSchema)
    .array()
    .describe('DataScans (BASIC view only) under the given parent location.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('List dataScans response.')

export type GoogleCloudDataplexV1ListDataScansResponse =
  typeof GoogleCloudDataplexV1ListDataScansResponseSchema.infer

export const GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema = type({
  'dataTaxonomies?': type(GoogleCloudDataplexV1DataTaxonomySchema)
    .array()
    .describe('DataTaxonomies under the given parent location.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unreachableLocations?': type('string[]').describe('Locations that could not be reached.'),
}).describe('List DataTaxonomies response.')

export type GoogleCloudDataplexV1ListDataTaxonomiesResponse =
  typeof GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema.infer

export const GoogleCloudDataplexV1ListEntitiesResponseSchema = type({
  'entities?': type(GoogleCloudDataplexV1EntitySchema)
    .array()
    .describe('Entities in the specified parent zone.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
  ),
}).describe('List metadata entities response.')

export type GoogleCloudDataplexV1ListEntitiesResponse =
  typeof GoogleCloudDataplexV1ListEntitiesResponseSchema.infer

export const GoogleCloudDataplexV1ListEnvironmentsResponseSchema = type({
  'environments?': type(GoogleCloudDataplexV1EnvironmentSchema)
    .array()
    .describe('Environments under the given parent lake.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('List environments response.')

export type GoogleCloudDataplexV1ListEnvironmentsResponse =
  typeof GoogleCloudDataplexV1ListEnvironmentsResponseSchema.infer

export const GoogleCloudDataplexV1ListJobsResponseSchema = type({
  'jobs?': type(GoogleCloudDataplexV1JobSchema).array().describe('Jobs under a given task.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('List jobs response.')

export type GoogleCloudDataplexV1ListJobsResponse =
  typeof GoogleCloudDataplexV1ListJobsResponseSchema.infer

export const GoogleCloudDataplexV1ListLakesResponseSchema = type({
  'lakes?': type(GoogleCloudDataplexV1LakeSchema)
    .array()
    .describe('Lakes under the given parent location.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unreachableLocations?': type('string[]').describe('Locations that could not be reached.'),
}).describe('List lakes response.')

export type GoogleCloudDataplexV1ListLakesResponse =
  typeof GoogleCloudDataplexV1ListLakesResponseSchema.infer

export const GoogleCloudDataplexV1PartitionSchema = type({
  'etag?': type('string').describe('Optional. The etag for this partition.'),
  'location?': type('string').describe(
    'Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/',
  ),
  'name?': type('string').describe(
    'Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.',
  ),
  'values?': type('string[]').describe(
    'Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.',
  ),
}).describe('Represents partition metadata contained within entity instances.')

export type GoogleCloudDataplexV1Partition = typeof GoogleCloudDataplexV1PartitionSchema.infer

export const GoogleCloudDataplexV1ListPartitionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
  ),
  'partitions?': type(GoogleCloudDataplexV1PartitionSchema)
    .array()
    .describe('Partitions under the specified parent entity.'),
}).describe('List metadata partitions response.')

export type GoogleCloudDataplexV1ListPartitionsResponse =
  typeof GoogleCloudDataplexV1ListPartitionsResponseSchema.infer

export const GoogleCloudDataplexV1SessionSchema = type({
  'createTime?': type('string').describe('Output only. Session start time.'),
  'name?': type('string').describe(
    'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}/sessions/{session_id}',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'CREATING' | 'DELETING' | 'ACTION_REQUIRED'",
  ).describe('Output only. State of Session'),
  'userId?': type('string').describe('Output only. Email of user running the session.'),
}).describe('Represents an active analyze session running for a user.')

export type GoogleCloudDataplexV1Session = typeof GoogleCloudDataplexV1SessionSchema.infer

export const GoogleCloudDataplexV1ListSessionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'sessions?': type(GoogleCloudDataplexV1SessionSchema)
    .array()
    .describe('Sessions under a given environment.'),
}).describe('List sessions response.')

export type GoogleCloudDataplexV1ListSessionsResponse =
  typeof GoogleCloudDataplexV1ListSessionsResponseSchema.infer

export const GoogleCloudDataplexV1TaskExecutionSpecSchema = type({
  'args?': type({ '[string]': 'string' }).describe(
    'Optional. The arguments to pass to the task. The args can use placeholders of the format ${placeholder} as part of key/value string. These will be interpolated before passing the args to the driver. Currently supported placeholders: - ${task_id} - ${job_time} To pass positional args, set the key as TASK_ARGS. The value should be a comma-separated string of all the positional arguments. To use a delimiter other than comma, refer to https://cloud.google.com/sdk/gcloud/reference/topic/escaping. In case of other keys being present in the args, then TASK_ARGS will be passed as the last argument.',
  ),
  'kmsKey?': type('string').describe(
    'Optional. The Cloud KMS key to use for encryption, of the form: projects/{project_number}/locations/{location_id}/keyRings/{key-ring-name}/cryptoKeys/{key-name}.',
  ),
  'maxJobExecutionLifetime?': type('string').describe(
    'Optional. The maximum duration after which the job execution is expired.',
  ),
  'project?': type('string').describe(
    'Optional. The project in which jobs are run. By default, the project containing the Lake is used. If a project is provided, the ExecutionSpec.service_account must belong to this project.',
  ),
  'serviceAccount?': type('string').describe(
    'Required. Service account to use to execute a task. If not provided, the default Compute service account for the project is used.',
  ),
}).describe('Execution related settings, like retry and service_account.')

export type GoogleCloudDataplexV1TaskExecutionSpec =
  typeof GoogleCloudDataplexV1TaskExecutionSpecSchema.infer

export const GoogleCloudDataplexV1TaskExecutionStatusSchema = type({
  'latestJob?': GoogleCloudDataplexV1JobSchema.describe('Output only. latest job execution'),
  'updateTime?': type('string').describe('Output only. Last update time of the status.'),
}).describe('Status of the task execution (e.g. Jobs).')

export type GoogleCloudDataplexV1TaskExecutionStatus =
  typeof GoogleCloudDataplexV1TaskExecutionStatusSchema.infer

export const GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema = type({
  'executorsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Total number of job executors. Executor Count should be between 2 and 100. Default=2',
  ),
  'maxExecutorsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. Max configurable executors. If max_executors_count > executors_count, then auto-scaling is enabled. Max Executor Count should be between 2 and 1000. Default=1000',
  ),
}).describe('Batch compute resources associated with the task.')

export type GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResources =
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema.infer

export const GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema = type({
  'image?': type('string').describe('Optional. Container image to use.'),
  'javaJars?': type('string[]').describe(
    'Optional. A list of Java JARS to add to the classpath. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
  ),
  'properties?': type({ '[string]': 'string' }).describe(
    'Optional. Override to common configuration of open source components installed on the Dataproc cluster. The properties to set on daemon config files. Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. For more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
  ),
  'pythonPackages?': type('string[]').describe(
    'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
  ),
}).describe('Container Image Runtime Configuration used with Batch execution.')

export type GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntime =
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema.infer

export const GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema = type({
  'network?': type('string').describe(
    'Optional. The Cloud VPC network in which the job is run. By default, the Cloud VPC network named Default within the project is used.',
  ),
  'networkTags?': type('string[]').describe('Optional. List of network tags to apply to the job.'),
  'subNetwork?': type('string').describe(
    'Optional. The Cloud VPC sub-network in which the job is run.',
  ),
}).describe('Cloud VPC Network used to run the infrastructure.')

export type GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetwork =
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema.infer

export const GoogleCloudDataplexV1TaskInfrastructureSpecSchema = type({
  'batch?': GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema.describe(
    'Compute resources needed for a Task when using Dataproc Serverless.',
  ),
  'containerImage?':
    GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema.describe(
      'Container Image Runtime Configuration.',
    ),
  'vpcNetwork?':
    GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema.describe('Vpc network.'),
}).describe('Configuration for the underlying infrastructure used to run workloads.')

export type GoogleCloudDataplexV1TaskInfrastructureSpec =
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecSchema.infer

export const GoogleCloudDataplexV1TaskNotebookTaskConfigSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
  ),
  'infrastructureSpec?': GoogleCloudDataplexV1TaskInfrastructureSpecSchema.describe(
    'Optional. Infrastructure specification for the execution.',
  ),
  'notebook?': type('string').describe(
    'Required. Path to input notebook. This can be the Cloud Storage URI of the notebook file or the path to a Notebook Content. The execution args are accessible as environment variables (TASK_key=value).',
  ),
}).describe('Config for running scheduled notebooks.')

export type GoogleCloudDataplexV1TaskNotebookTaskConfig =
  typeof GoogleCloudDataplexV1TaskNotebookTaskConfigSchema.infer

export const GoogleCloudDataplexV1TaskSparkTaskConfigSchema = type({
  'archiveUris?': type('string[]').describe(
    'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
  ),
  'fileUris?': type('string[]').describe(
    'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
  ),
  'infrastructureSpec?': GoogleCloudDataplexV1TaskInfrastructureSpecSchema.describe(
    'Optional. Infrastructure specification for the execution.',
  ),
  'mainClass?': type('string').describe(
    "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris. The execution args are passed in as a sequence of named process arguments (--key=value).",
  ),
  'mainJarFileUri?': type('string').describe(
    'The Cloud Storage URI of the jar file that contains the main class. The execution args are passed in as a sequence of named process arguments (--key=value).',
  ),
  'pythonScriptFile?': type('string').describe(
    'The Gcloud Storage URI of the main Python file to use as the driver. Must be a .py file. The execution args are passed in as a sequence of named process arguments (--key=value).',
  ),
  'sqlScript?': type('string').describe(
    'The query text. The execution args are used to declare a set of script variables (set key="value";).',
  ),
  'sqlScriptFile?': type('string').describe(
    'A reference to a query file. This can be the Cloud Storage URI of the query file or it can the path to a SqlScript Content. The execution args are used to declare a set of script variables (set key="value";).',
  ),
}).describe('User-specified config for running a Spark task.')

export type GoogleCloudDataplexV1TaskSparkTaskConfig =
  typeof GoogleCloudDataplexV1TaskSparkTaskConfigSchema.infer

export const GoogleCloudDataplexV1TaskTriggerSpecSchema = type({
  'disabled?': type('boolean').describe(
    'Optional. Prevent the task from executing. This does not cancel already running tasks. It is intended to temporarily disable RECURRING tasks.',
  ),
  'maxRetries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Number of retry attempts before aborting. Set to zero to never attempt to retry a failed task.',
  ),
  'schedule?': type('string').describe(
    'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running tasks periodically. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *. This field is required for RECURRING tasks.',
  ),
  'startTime?': type('string').describe(
    'Optional. The first run of the task will be after this time. If not specified, the task will run shortly after being submitted if ON_DEMAND and based on the schedule if RECURRING.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'ON_DEMAND' | 'RECURRING'").describe(
    'Required. Immutable. Trigger type of the user-specified Task.',
  ),
}).describe('Task scheduling and trigger settings.')

export type GoogleCloudDataplexV1TaskTriggerSpec =
  typeof GoogleCloudDataplexV1TaskTriggerSpecSchema.infer

export const GoogleCloudDataplexV1TaskSchema = type({
  'createTime?': type('string').describe('Output only. The time when the task was created.'),
  'description?': type('string').describe('Optional. Description of the task.'),
  'displayName?': type('string').describe('Optional. User friendly display name.'),
  'executionSpec?': GoogleCloudDataplexV1TaskExecutionSpecSchema.describe(
    'Required. Spec related to how a task is executed.',
  ),
  'executionStatus?': GoogleCloudDataplexV1TaskExecutionStatusSchema.describe(
    'Output only. Status of the latest task executions.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Optional. User-defined labels for the task.'),
  'name?': type('string').describe(
    'Output only. The relative resource name of the task, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/ tasks/{task_id}.',
  ),
  'notebook?': GoogleCloudDataplexV1TaskNotebookTaskConfigSchema.describe(
    'Config related to running scheduled Notebooks.',
  ),
  'spark?': GoogleCloudDataplexV1TaskSparkTaskConfigSchema.describe(
    'Config related to running custom Spark tasks.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'CREATING' | 'DELETING' | 'ACTION_REQUIRED'",
  ).describe('Output only. Current state of the task.'),
  'triggerSpec?': GoogleCloudDataplexV1TaskTriggerSpecSchema.describe(
    'Required. Spec related to how often and when a task should be triggered.',
  ),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the task was last updated.'),
}).describe('A task represents a user-visible job.')

export type GoogleCloudDataplexV1Task = typeof GoogleCloudDataplexV1TaskSchema.infer

export const GoogleCloudDataplexV1ListTasksResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'tasks?': type(GoogleCloudDataplexV1TaskSchema)
    .array()
    .describe('Tasks under the given parent lake.'),
  'unreachableLocations?': type('string[]').describe('Locations that could not be reached.'),
}).describe('List tasks response.')

export type GoogleCloudDataplexV1ListTasksResponse =
  typeof GoogleCloudDataplexV1ListTasksResponseSchema.infer

export const GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema = type({
  'delimiter?': type('string').describe(
    "Optional. The delimiter being used to separate values. This defaults to ','.",
  ),
  'disableTypeInference?': type('boolean').describe(
    'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
  ),
  'encoding?': type('string').describe(
    'Optional. The character encoding of the data. The default is UTF-8.',
  ),
  'headerRows?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
  ),
}).describe('Describe CSV and similar semi-structured data formats.')

export type GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptions =
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema.infer

export const GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema = type({
  'disableTypeInference?': type('boolean').describe(
    'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
  ),
  'encoding?': type('string').describe(
    'Optional. The character encoding of the data. The default is UTF-8.',
  ),
}).describe('Describe JSON data format.')

export type GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptions =
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema.infer

export const GoogleCloudDataplexV1ZoneDiscoverySpecSchema = type({
  'csvOptions?': GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema.describe(
    'Optional. Configuration for CSV data.',
  ),
  'enabled?': type('boolean').describe('Required. Whether discovery is enabled.'),
  'excludePatterns?': type('string[]').describe(
    'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
  ),
  'includePatterns?': type('string[]').describe(
    'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
  ),
  'jsonOptions?': GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema.describe(
    'Optional. Configuration for Json data.',
  ),
  'schedule?': type('string').describe(
    'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
  ),
}).describe('Settings to manage the metadata discovery and publishing in a zone.')

export type GoogleCloudDataplexV1ZoneDiscoverySpec =
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecSchema.infer

export const GoogleCloudDataplexV1ZoneResourceSpecSchema = type({
  'locationType?': type("'LOCATION_TYPE_UNSPECIFIED' | 'SINGLE_REGION' | 'MULTI_REGION'").describe(
    'Required. Immutable. The location type of the resources that are allowed to be attached to the assets within this zone.',
  ),
}).describe('Settings for resources attached as assets within a zone.')

export type GoogleCloudDataplexV1ZoneResourceSpec =
  typeof GoogleCloudDataplexV1ZoneResourceSpecSchema.infer

export const GoogleCloudDataplexV1ZoneSchema = type({
  'assetStatus?': GoogleCloudDataplexV1AssetStatusSchema.describe(
    'Output only. Aggregated status of the underlying assets of the zone.',
  ),
  'createTime?': type('string').describe('Output only. The time when the zone was created.'),
  'description?': type('string').describe('Optional. Description of the zone.'),
  'discoverySpec?': GoogleCloudDataplexV1ZoneDiscoverySpecSchema.describe(
    'Optional. Specification of the discovery feature applied to data in this zone.',
  ),
  'displayName?': type('string').describe('Optional. User friendly display name.'),
  'labels?': type({ '[string]': 'string' }).describe('Optional. User defined labels for the zone.'),
  'name?': type('string').describe(
    'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
  ),
  'resourceSpec?': GoogleCloudDataplexV1ZoneResourceSpecSchema.describe(
    'Required. Specification of the resources that are referenced by the assets within this zone.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'CREATING' | 'DELETING' | 'ACTION_REQUIRED'",
  ).describe('Output only. Current state of the zone.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'RAW' | 'CURATED'").describe(
    'Required. Immutable. The type of the zone.',
  ),
  'uid?': type('string').describe(
    'Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the zone was last updated.'),
}).describe(
  'A zone represents a logical group of related assets within a lake. A zone can be used to map to organizational structure or represent stages of data readiness from raw to curated. It provides managing behavior that is shared or inherited by all contained assets.',
)

export type GoogleCloudDataplexV1Zone = typeof GoogleCloudDataplexV1ZoneSchema.infer

export const GoogleCloudDataplexV1ListZonesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'zones?': type(GoogleCloudDataplexV1ZoneSchema)
    .array()
    .describe('Zones under the given parent lake.'),
}).describe('List zones response.')

export type GoogleCloudDataplexV1ListZonesResponse =
  typeof GoogleCloudDataplexV1ListZonesResponseSchema.infer

export const GoogleCloudDataplexV1OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of a long-running operation.')

export type GoogleCloudDataplexV1OperationMetadata =
  typeof GoogleCloudDataplexV1OperationMetadataSchema.infer

export const GoogleCloudDataplexV1RunDataScanRequestSchema = type({}).describe(
  'Run DataScan Request',
)

export type GoogleCloudDataplexV1RunDataScanRequest =
  typeof GoogleCloudDataplexV1RunDataScanRequestSchema.infer

export const GoogleCloudDataplexV1RunDataScanResponseSchema = type({
  'job?': GoogleCloudDataplexV1DataScanJobSchema.describe(
    'DataScanJob created by RunDataScan request.',
  ),
}).describe('Run DataScan Response.')

export type GoogleCloudDataplexV1RunDataScanResponse =
  typeof GoogleCloudDataplexV1RunDataScanResponseSchema.infer

export const GoogleCloudDataplexV1RunTaskRequestSchema = type({})

export type GoogleCloudDataplexV1RunTaskRequest =
  typeof GoogleCloudDataplexV1RunTaskRequestSchema.infer

export const GoogleCloudDataplexV1RunTaskResponseSchema = type({
  'job?': GoogleCloudDataplexV1JobSchema.describe('Jobs created by RunTask API.'),
})

export type GoogleCloudDataplexV1RunTaskResponse =
  typeof GoogleCloudDataplexV1RunTaskResponseSchema.infer

export const GoogleCloudDataplexV1SessionEventQueryDetailSchema = type({
  'dataProcessedBytes?': type('string').describe('The data processed by the query.'),
  'duration?': type('string').describe('Time taken for execution of the query.'),
  'engine?': type("'ENGINE_UNSPECIFIED' | 'SPARK_SQL' | 'BIGQUERY'").describe(
    'Query Execution engine.',
  ),
  'queryId?': type('string').describe('The unique Query id identifying the query.'),
  'queryText?': type('string').describe('The query text executed.'),
  'resultSizeBytes?': type('string').describe('The size of results the query produced.'),
}).describe('Execution details of the query.')

export type GoogleCloudDataplexV1SessionEventQueryDetail =
  typeof GoogleCloudDataplexV1SessionEventQueryDetailSchema.infer

export const GoogleCloudDataplexV1SessionEventSchema = type({
  'eventSucceeded?': type('boolean').describe('The status of the event.'),
  'fastStartupEnabled?': type('boolean').describe(
    'If the session is associated with an environment with fast startup enabled, and was created before being assigned to a user.',
  ),
  'message?': type('string').describe('The log message.'),
  'query?': GoogleCloudDataplexV1SessionEventQueryDetailSchema.describe(
    'The execution details of the query.',
  ),
  'sessionId?': type('string').describe('Unique identifier for the session.'),
  'type?': type("'EVENT_TYPE_UNSPECIFIED' | 'START' | 'STOP' | 'QUERY' | 'CREATE'").describe(
    'The type of the event.',
  ),
  'unassignedDuration?': type('string').describe(
    'The idle duration of a warm pooled session before it is assigned to user.',
  ),
  'userId?': type('string').describe(
    'The information about the user that created the session. It will be the email address of the user.',
  ),
}).describe(
  "These messages contain information about sessions within an environment. The monitored resource is 'Environment'.",
)

export type GoogleCloudDataplexV1SessionEvent = typeof GoogleCloudDataplexV1SessionEventSchema.infer

export const GoogleCloudLocationLocationSchema = type({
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

export type GoogleCloudLocationLocation = typeof GoogleCloudLocationLocationSchema.infer

export const GoogleCloudLocationListLocationsResponseSchema = type({
  'locations?': type(GoogleCloudLocationLocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type GoogleCloudLocationListLocationsResponse =
  typeof GoogleCloudLocationListLocationsResponseSchema.infer

export const GoogleIamV1AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type GoogleIamV1AuditLogConfig = typeof GoogleIamV1AuditLogConfigSchema.infer

export const GoogleIamV1AuditConfigSchema = type({
  'auditLogConfigs?': type(GoogleIamV1AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, storage.googleapis.com, cloudsql.googleapis.com. allServices is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs.If there are AuditConfigs for both allServices and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted.Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts jose@example.com from DATA_READ logging, and aliya@example.com from DATA_WRITE logging.',
)

export type GoogleIamV1AuditConfig = typeof GoogleIamV1AuditConfigSchema.infer

export const GoogleTypeExprSchema = type({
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

export type GoogleTypeExpr = typeof GoogleTypeExprSchema.infer

export const GoogleIamV1BindingSchema = type({
  'condition?': GoogleTypeExprSchema.describe(
    'The condition that is associated with this binding.If the condition evaluates to true, then this binding applies to the current request.If the condition evaluates to false, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
  ),
}).describe('Associates members, or principals, with a role.')

export type GoogleIamV1Binding = typeof GoogleIamV1BindingSchema.infer

export const GoogleIamV1PolicySchema = type({
  'auditConfigs?': type(GoogleIamV1AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(GoogleIamV1BindingSchema)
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

export type GoogleIamV1Policy = typeof GoogleIamV1PolicySchema.infer

export const GoogleIamV1SetIamPolicyRequestSchema = type({
  'policy?': GoogleIamV1PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
  ),
}).describe('Request message for SetIamPolicy method.')

export type GoogleIamV1SetIamPolicyRequest = typeof GoogleIamV1SetIamPolicyRequestSchema.infer

export const GoogleIamV1TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for TestIamPermissions method.')

export type GoogleIamV1TestIamPermissionsRequest =
  typeof GoogleIamV1TestIamPermissionsRequestSchema.infer

export const GoogleIamV1TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
  ),
}).describe('Response message for TestIamPermissions method.')

export type GoogleIamV1TestIamPermissionsResponse =
  typeof GoogleIamV1TestIamPermissionsResponseSchema.infer

export const GoogleLongrunningCancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type GoogleLongrunningCancelOperationRequest =
  typeof GoogleLongrunningCancelOperationRequestSchema.infer

export const GoogleRpcStatusSchema = type({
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

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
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

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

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

export const getV1NameHandler = defineHandler({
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
      'view?': "'ENTITY_VIEW_UNSPECIFIED' | 'BASIC' | 'SCHEMA' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const putV1NameHandler = defineHandler({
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1EntitySchema['~standard'] },
  response: { '~standard': GoogleCloudDataplexV1EntitySchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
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
      'etag?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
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
      'updateMask?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1AssetSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: { '~standard': GoogleCloudLocationListLocationsResponseSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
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
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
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
  json: { '~standard': GoogleLongrunningCancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameRunHandler = defineHandler({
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
  json: { '~standard': GoogleCloudDataplexV1RunTaskRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDataplexV1RunTaskResponseSchema['~standard'] },
})

export const getV1ParentActionsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDataplexV1ListActionsResponseSchema['~standard'] },
})

export const getV1ParentAssetsHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDataplexV1ListAssetsResponseSchema['~standard'] },
})

export const postV1ParentAssetsHandler = defineHandler({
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
      'assetId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1AssetSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentAttributesHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDataplexV1ListDataAttributesResponseSchema['~standard'] },
})

export const postV1ParentAttributesHandler = defineHandler({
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
      'dataAttributeId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1DataAttributeSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentContentHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDataplexV1ListContentResponseSchema['~standard'] },
})

export const postV1ParentContentHandler = defineHandler({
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1ContentSchema['~standard'] },
  response: { '~standard': GoogleCloudDataplexV1ContentSchema['~standard'] },
})

export const getV1ParentContentitemsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDataplexV1ListContentResponseSchema['~standard'] },
})

export const postV1ParentContentitemsHandler = defineHandler({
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1ContentSchema['~standard'] },
  response: { '~standard': GoogleCloudDataplexV1ContentSchema['~standard'] },
})

export const getV1ParentDataAttributeBindingsHandler = defineHandler({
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
  response: {
    '~standard': GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema['~standard'],
  },
})

export const postV1ParentDataAttributeBindingsHandler = defineHandler({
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
      'dataAttributeBindingId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1DataAttributeBindingSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentDataScansHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDataplexV1ListDataScansResponseSchema['~standard'] },
})

export const postV1ParentDataScansHandler = defineHandler({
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
      'dataScanId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1DataScanSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentDataTaxonomiesHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema['~standard'] },
})

export const postV1ParentDataTaxonomiesHandler = defineHandler({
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
      'dataTaxonomyId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1DataTaxonomySchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentEntitiesHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'ENTITY_VIEW_UNSPECIFIED' | 'TABLES' | 'FILESETS'",
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDataplexV1ListEntitiesResponseSchema['~standard'] },
})

export const postV1ParentEntitiesHandler = defineHandler({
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1EntitySchema['~standard'] },
  response: { '~standard': GoogleCloudDataplexV1EntitySchema['~standard'] },
})

export const getV1ParentEnvironmentsHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDataplexV1ListEnvironmentsResponseSchema['~standard'] },
})

export const postV1ParentEnvironmentsHandler = defineHandler({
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
      'environmentId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1EnvironmentSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentJobsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDataplexV1ListJobsResponseSchema['~standard'] },
})

export const getV1ParentLakesHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDataplexV1ListLakesResponseSchema['~standard'] },
})

export const postV1ParentLakesHandler = defineHandler({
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
      'lakeId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1LakeSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentPartitionsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDataplexV1ListPartitionsResponseSchema['~standard'] },
})

export const postV1ParentPartitionsHandler = defineHandler({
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1PartitionSchema['~standard'] },
  response: { '~standard': GoogleCloudDataplexV1PartitionSchema['~standard'] },
})

export const getV1ParentSessionsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDataplexV1ListSessionsResponseSchema['~standard'] },
})

export const getV1ParentTasksHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDataplexV1ListTasksResponseSchema['~standard'] },
})

export const postV1ParentTasksHandler = defineHandler({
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
      'taskId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1TaskSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentZonesHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDataplexV1ListZonesResponseSchema['~standard'] },
})

export const postV1ParentZonesHandler = defineHandler({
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'zoneId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDataplexV1ZoneSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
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
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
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
  json: { '~standard': GoogleIamV1SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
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
  json: { '~standard': GoogleIamV1TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1TestIamPermissionsResponseSchema['~standard'] },
})
