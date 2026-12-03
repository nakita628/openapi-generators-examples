import { t } from 'elysia'

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  },
)

export const GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema = t.Object(
  {
    asset: t.Optional(
      t.String({
        description:
          'Resource name of one of the assets with failing security policy application. Populated for a lake or zone resource only.',
      }),
    ),
  },
  {
    description:
      'Failed to apply security policy to the managed resource(s) under a lake, zone or an asset. For a lake or zone resource, one or more underlying assets has a failure applying security policy to the associated managed resource.',
  },
)

export const GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema = t.Object(
  {
    existingSchema: t.Optional(
      t.String({
        description:
          'The existing and expected schema of the table. The schema is provided as a JSON formatted structure listing columns and data types.',
      }),
    ),
    newSchema: t.Optional(
      t.String({
        description:
          'The new and incompatible schema within the table. The schema is provided as a JSON formatted structured listing columns and data types.',
      }),
    ),
    sampledDataLocations: t.Optional(
      t.Array(t.String(), {
        description: 'The list of data locations sampled and used for format/schema inference.',
      }),
    ),
    schemaChange: t.Optional(
      t.UnionEnum(['SCHEMA_CHANGE_UNSPECIFIED', 'INCOMPATIBLE', 'MODIFIED'], {
        description: 'Whether the action relates to a schema that is incompatible or modified.',
        default: undefined,
      }),
    ),
    table: t.Optional(t.String({ description: 'The name of the table containing invalid data.' })),
  },
  { description: 'Action details for incompatible schemas detected by discovery.' },
)

export const GoogleCloudDataplexV1ActionInvalidDataFormatSchema = t.Object(
  {
    expectedFormat: t.Optional(
      t.String({ description: 'The expected data format of the entity.' }),
    ),
    newFormat: t.Optional(
      t.String({ description: 'The new unexpected data format within the entity.' }),
    ),
    sampledDataLocations: t.Optional(
      t.Array(t.String(), {
        description: 'The list of data locations sampled and used for format/schema inference.',
      }),
    ),
  },
  { description: 'Action details for invalid or unsupported data files detected by discovery.' },
)

export const GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema = t.Object(
  {},
  { description: 'Action details for invalid data arrangement.' },
)

export const GoogleCloudDataplexV1ActionInvalidDataPartitionSchema = t.Object(
  {
    expectedStructure: t.Optional(
      t.UnionEnum(['PARTITION_STRUCTURE_UNSPECIFIED', 'CONSISTENT_KEYS', 'HIVE_STYLE_KEYS'], {
        description: 'The issue type of InvalidDataPartition.',
        default: undefined,
      }),
    ),
  },
  { description: 'Action details for invalid or unsupported partitions detected by discovery.' },
)

export const GoogleCloudDataplexV1ActionMissingDataSchema = t.Object(
  {},
  { description: 'Action details for absence of data detected by discovery.' },
)

export const GoogleCloudDataplexV1ActionMissingResourceSchema = t.Object(
  {},
  { description: 'Action details for resource references in assets that cannot be located.' },
)

export const GoogleCloudDataplexV1ActionUnauthorizedResourceSchema = t.Object(
  {},
  {
    description:
      'Action details for unauthorized resource issues raised to indicate that the service account associated with the lake instance is not authorized to access or manage the resource associated with an asset.',
  },
)

export const GoogleCloudDataplexV1ActionSchema = t.Object(
  {
    asset: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
        readOnly: true,
      }),
    ),
    category: t.Optional(
      t.UnionEnum(
        ['CATEGORY_UNSPECIFIED', 'RESOURCE_MANAGEMENT', 'SECURITY_POLICY', 'DATA_DISCOVERY'],
        { description: 'The category of issue associated with the action.', default: undefined },
      ),
    ),
    dataLocations: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).',
      }),
    ),
    detectTime: t.Optional(t.String({ description: 'The time that the issue was detected.' })),
    failedSecurityPolicyApply: t.Optional(
      GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema,
    ),
    incompatibleDataSchema: t.Optional(GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema),
    invalidDataFormat: t.Optional(GoogleCloudDataplexV1ActionInvalidDataFormatSchema),
    invalidDataOrganization: t.Optional(GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema),
    invalidDataPartition: t.Optional(GoogleCloudDataplexV1ActionInvalidDataPartitionSchema),
    issue: t.Optional(
      t.String({ description: 'Detailed description of the issue requiring action.' }),
    ),
    lake: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        readOnly: true,
      }),
    ),
    missingData: t.Optional(GoogleCloudDataplexV1ActionMissingDataSchema),
    missingResource: t.Optional(GoogleCloudDataplexV1ActionMissingResourceSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the action, of the form: projects/{project}/locations/{location}/lakes/{lake}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/assets/{asset}/actions/{action}.',
        readOnly: true,
      }),
    ),
    unauthorizedResource: t.Optional(GoogleCloudDataplexV1ActionUnauthorizedResourceSchema),
    zone: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Action represents an issue requiring administrator action for resolution.' },
)

export const GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema = t.Object(
  {
    delimiter: t.Optional(
      t.String({
        description: "Optional. The delimiter being used to separate values. This defaults to ','.",
      }),
    ),
    disableTypeInference: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
      }),
    ),
    encoding: t.Optional(
      t.String({
        description: 'Optional. The character encoding of the data. The default is UTF-8.',
      }),
    ),
    headerRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
      }),
    ),
  },
  { description: 'Describe CSV and similar semi-structured data formats.' },
)

export const GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema = t.Object(
  {
    disableTypeInference: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
      }),
    ),
    encoding: t.Optional(
      t.String({
        description: 'Optional. The character encoding of the data. The default is UTF-8.',
      }),
    ),
  },
  { description: 'Describe JSON data format.' },
)

export const GoogleCloudDataplexV1AssetDiscoverySpecSchema = t.Object(
  {
    csvOptions: t.Optional(GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema),
    enabled: t.Optional(t.Boolean({ description: 'Optional. Whether discovery is enabled.' })),
    excludePatterns: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      }),
    ),
    includePatterns: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      }),
    ),
    jsonOptions: t.Optional(GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema),
    schedule: t.Optional(
      t.String({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
      }),
    ),
  },
  { description: 'Settings to manage the metadata discovery and publishing for an asset.' },
)

export const GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema = t.Object(
  {
    dataItems: t.Optional(
      t.String({ description: 'The count of data items within the referenced resource.' }),
    ),
    dataSize: t.Optional(
      t.String({ description: 'The number of stored data bytes within the referenced resource.' }),
    ),
    filesets: t.Optional(
      t.String({ description: 'The count of fileset entities within the referenced resource.' }),
    ),
    tables: t.Optional(
      t.String({ description: 'The count of table entities within the referenced resource.' }),
    ),
  },
  { description: 'The aggregated data statistics for the asset reported by discovery.' },
)

export const GoogleCloudDataplexV1AssetDiscoveryStatusSchema = t.Object(
  {
    lastRunDuration: t.Optional(
      t.String({ description: 'The duration of the last discovery run.' }),
    ),
    lastRunTime: t.Optional(t.String({ description: 'The start time of the last discovery run.' })),
    message: t.Optional(
      t.String({ description: 'Additional information about the current state.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'SCHEDULED', 'IN_PROGRESS', 'PAUSED', 'DISABLED'], {
        description: 'The current status of the discovery feature.',
        default: undefined,
      }),
    ),
    stats: t.Optional(GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema),
    updateTime: t.Optional(t.String({ description: 'Last update time of the status.' })),
  },
  { description: 'Status of discovery for an asset.' },
)

export const GoogleCloudDataplexV1AssetResourceSpecSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Immutable. Relative name of the cloud resource that contains the data that is being managed within a lake. For example: projects/{project_number}/buckets/{bucket_id} projects/{project_number}/datasets/{dataset_id}',
      }),
    ),
    readAccessMode: t.Optional(
      t.UnionEnum(['ACCESS_MODE_UNSPECIFIED', 'DIRECT', 'MANAGED'], {
        description:
          'Optional. Determines how read permissions are handled for each asset and their associated tables. Only available to storage buckets assets.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'STORAGE_BUCKET', 'BIGQUERY_DATASET'], {
        description: 'Required. Immutable. Type of resource.',
        default: undefined,
      }),
    ),
  },
  { description: 'Identifies the cloud resource that is referenced by this asset.' },
)

export const GoogleCloudDataplexV1AssetResourceStatusSchema = t.Object(
  {
    managedAccessIdentity: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Service account associated with the BigQuery Connection.',
        readOnly: true,
      }),
    ),
    message: t.Optional(
      t.String({ description: 'Additional information about the current state.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'READY', 'ERROR'], {
        description: 'The current state of the managed resource.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(t.String({ description: 'Last update time of the status.' })),
  },
  { description: 'Status of the resource referenced by an asset.' },
)

export const GoogleCloudDataplexV1AssetSecurityStatusSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'Additional information about the current state.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'READY', 'APPLYING', 'ERROR'], {
        description: 'The current state of the security policy applied to the attached resource.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(t.String({ description: 'Last update time of the status.' })),
  },
  {
    description:
      'Security policy status of the asset. Data security policy, i.e., readers, writers & owners, should be specified in the lake/zone/asset IAM policy.',
  },
)

export const GoogleCloudDataplexV1AssetSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the asset was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Optional. Description of the asset.' })),
    discoverySpec: t.Optional(GoogleCloudDataplexV1AssetDiscoverySpecSchema),
    discoveryStatus: t.ReadonlyOptional(GoogleCloudDataplexV1AssetDiscoveryStatusSchema),
    displayName: t.Optional(t.String({ description: 'Optional. User friendly display name.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User defined labels for the asset.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
        readOnly: true,
      }),
    ),
    resourceSpec: t.Optional(GoogleCloudDataplexV1AssetResourceSpecSchema),
    resourceStatus: t.ReadonlyOptional(GoogleCloudDataplexV1AssetResourceStatusSchema),
    securityStatus: t.ReadonlyOptional(GoogleCloudDataplexV1AssetSecurityStatusSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'], {
        description: 'Output only. Current state of the asset.',
        readOnly: true,
        default: undefined,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the asset was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'An asset represents a cloud resource that is being managed within a lake as a member of a zone.',
  },
)

export const GoogleCloudDataplexV1AssetStatusSchema = t.Object(
  {
    activeAssets: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of active assets.',
      }),
    ),
    securityPolicyApplyingAssets: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of assets that are in process of updating the security policy on attached resources.',
      }),
    ),
    updateTime: t.Optional(t.String({ description: 'Last update time of the status.' })),
  },
  { description: 'Aggregated status of the underlying assets of a lake or zone.' },
)

export const GoogleCloudDataplexV1CancelJobRequestSchema = t.Object(
  {},
  { description: 'Cancel task jobs.' },
)

export const GoogleCloudDataplexV1ContentNotebookSchema = t.Object(
  {
    kernelType: t.Optional(
      t.UnionEnum(['KERNEL_TYPE_UNSPECIFIED', 'PYTHON3'], {
        description: 'Required. Kernel Type of the notebook.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration for Notebook content.' },
)

export const GoogleCloudDataplexV1ContentSqlScriptSchema = t.Object(
  {
    engine: t.Optional(
      t.UnionEnum(['QUERY_ENGINE_UNSPECIFIED', 'SPARK'], {
        description: 'Required. Query Engine to be used for the Sql Query.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration for the Sql Script content.' },
)

export const GoogleCloudDataplexV1ContentSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Content creation time.', readOnly: true }),
    ),
    dataText: t.Optional(t.String({ description: 'Required. Content data in string format.' })),
    description: t.Optional(t.String({ description: 'Optional. Description of the content.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User defined labels for the content.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
        readOnly: true,
      }),
    ),
    notebook: t.Optional(GoogleCloudDataplexV1ContentNotebookSchema),
    path: t.Optional(
      t.String({
        description:
          'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
      }),
    ),
    sqlScript: t.Optional(GoogleCloudDataplexV1ContentSqlScriptSchema),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the content was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Content represents a user-visible notebook or a sql script' },
)

export const GoogleCloudDataplexV1DataAccessSpecSchema = t.Object(
  {
    readers: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on data stored within resources.',
      }),
    ),
  },
  {
    description:
      'DataAccessSpec holds the access control configuration to be enforced on data stored within resources (eg: rows, columns in BigQuery Tables). When associated with data, the data is only accessible to principals explicitly granted access through the DataAccessSpec. Principals with access to the containing resource are not implicitly granted access.',
  },
)

export const GoogleCloudDataplexV1ResourceAccessSpecSchema = t.Object(
  {
    owners: t.Optional(
      t.Array(t.String(), {
        description: 'Optional. The set of principals to be granted owner role on the resource.',
      }),
    ),
    readers: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on the resource.',
      }),
    ),
    writers: t.Optional(
      t.Array(t.String(), {
        description: 'Optional. The set of principals to be granted writer role on the resource.',
      }),
    ),
  },
  {
    description:
      'ResourceAccessSpec holds the access control configuration to be enforced on the resources, for example, Cloud Storage bucket, BigQuery dataset, BigQuery table.',
  },
)

export const GoogleCloudDataplexV1DataAttributeSchema = t.Object(
  {
    attributeCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of child attributes present for this attribute.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the DataAttribute was created.',
        readOnly: true,
      }),
    ),
    dataAccessSpec: t.Optional(GoogleCloudDataplexV1DataAccessSpecSchema),
    description: t.Optional(
      t.String({ description: 'Optional. Description of the DataAttribute.' }),
    ),
    displayName: t.Optional(t.String({ description: 'Optional. User friendly display name.' })),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User-defined labels for the DataAttribute.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the dataAttribute, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}.',
        readOnly: true,
      }),
    ),
    parentId: t.Optional(
      t.String({
        description:
          'Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4',
      }),
    ),
    resourceAccessSpec: t.Optional(GoogleCloudDataplexV1ResourceAccessSpecSchema),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the DataAttribute was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Denotes one dataAttribute in a dataTaxonomy, for example, PII. DataAttribute resources can be defined in a hierarchy. A single dataAttribute resource can contain specs of multiple types PII - ResourceAccessSpec : - readers :foo@bar.com - DataAccessSpec : - readers :bar@foo.com ',
  },
)

export const GoogleCloudDataplexV1DataAttributeBindingPathSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. List of attributes to be associated with the path of the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. The name identifier of the path. Nested columns should be of the form: 'address.city'.",
      }),
    ),
  },
  {
    description:
      'Represents a subresource of the given resource, and associated bindings with it. Currently supported subresources are column and partition schema fields within a table.',
  },
)

export const GoogleCloudDataplexV1DataAttributeBindingSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the DataAttributeBinding was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Description of the DataAttributeBinding.' }),
    ),
    displayName: t.Optional(t.String({ description: 'Optional. User friendly display name.' })),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User-defined labels for the DataAttributeBinding.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the Data Attribute Binding, of the form: projects/{project_number}/locations/{location}/dataAttributeBindings/{data_attribute_binding_id}',
        readOnly: true,
      }),
    ),
    paths: t.Optional(
      t.Array(GoogleCloudDataplexV1DataAttributeBindingPathSchema, {
        description:
          'Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.',
      }),
    ),
    resource: t.Optional(
      t.String({
        description:
          'Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.',
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the DataAttributeBinding was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "DataAttributeBinding represents binding of attributes to resources. Eg: Bind 'CustomerInfo' entity with 'PII' attribute.",
  },
)

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema =
  t.Object(
    {
      average: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      max: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      min: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      quartiles: t.Optional(
        t.Array(t.Number({ format: 'double' }), {
          description:
            'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
        }),
      ),
      standardDeviation: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
    },
    { description: 'The profile information for a double type field.' },
  )

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema =
  t.Object(
    {
      average: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      max: t.Optional(
        t.String({
          description:
            'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      min: t.Optional(
        t.String({
          description:
            'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      quartiles: t.Optional(
        t.Array(t.String(), {
          description:
            'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
        }),
      ),
      standardDeviation: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
    },
    { description: 'The profile information for an integer type field.' },
  )

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema =
  t.Object(
    {
      averageLength: t.Optional(
        t.Number({
          format: 'double',
          description: 'Average length of non-null values in the scanned data.',
        }),
      ),
      maxLength: t.Optional(
        t.String({ description: 'Maximum length of non-null values in the scanned data.' }),
      ),
      minLength: t.Optional(
        t.String({ description: 'Minimum length of non-null values in the scanned data.' }),
      ),
    },
    { description: 'The profile information for a string type field.' },
  )

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema =
  t.Object(
    {
      count: t.Optional(
        t.String({ description: 'Count of the corresponding value in the scanned data.' }),
      ),
      value: t.Optional(t.String({ description: 'String value of a top N non-null value.' })),
    },
    { description: 'Top N non-null values in the scanned data.' },
  )

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema = t.Object(
  {
    distinctRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Ratio of rows with distinct values against total scanned rows. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
      }),
    ),
    doubleProfile: t.Optional(
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema,
    ),
    integerProfile: t.Optional(
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema,
    ),
    nullRatio: t.Optional(
      t.Number({
        format: 'double',
        description: 'Ratio of rows with null value against total scanned rows.',
      }),
    ),
    stringProfile: t.Optional(
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema,
    ),
    topNValues: t.Optional(
      t.Array(GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema, {
        description:
          'The list of top N non-null values and number of times they occur in the scanned data. N is 10 or equal to the number of distinct values in the field, whichever is smaller. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
      }),
    ),
  },
  { description: 'The profile information for each field type.' },
)

export const GoogleCloudDataplexV1DataProfileResultProfileFieldSchema = t.Object(
  {
    mode: t.Optional(
      t.String({
        description:
          'The mode of the field. Possible values include: REQUIRED, if it is a required field. NULLABLE, if it is an optional field. REPEATED, if it is a repeated field.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the field.' })),
    profile: t.Optional(GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema),
    type: t.Optional(
      t.String({
        description:
          'The data type retrieved from the schema of the data source. For instance, for a BigQuery native table, it is the BigQuery Table Schema (https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#tablefieldschema). For a Dataplex Entity, it is the Entity Schema (https://cloud.google.com/dataplex/docs/reference/rpc/google.cloud.dataplex.v1#type_3).',
      }),
    ),
  },
  { description: 'A field within a table.' },
)

export const GoogleCloudDataplexV1DataProfileResultProfileSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(GoogleCloudDataplexV1DataProfileResultProfileFieldSchema, {
        description: 'List of fields with structural and profile information for each field.',
      }),
    ),
  },
  { description: 'Contains name, type, mode and field type specific profile information.' },
)

export const GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema = t.Object(
  {
    end: t.Optional(t.String({ description: 'Value that marks the end of the range.' })),
    field: t.Optional(
      t.String({
        description:
          'The field that contains values which monotonically increases over time (e.g. a timestamp column).',
      }),
    ),
    start: t.Optional(t.String({ description: 'Value that marks the start of the range.' })),
  },
  { description: 'A data range denoted by a pair of start/end values of a field.' },
)

export const GoogleCloudDataplexV1ScannedDataSchema = t.Object(
  { incrementalField: t.Optional(GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema) },
  { description: 'The data scanned during processing (e.g. in incremental DataScan)' },
)

export const GoogleCloudDataplexV1DataProfileResultSchema = t.Object(
  {
    profile: t.Optional(GoogleCloudDataplexV1DataProfileResultProfileSchema),
    rowCount: t.Optional(t.String({ description: 'The count of rows scanned.' })),
    scannedData: t.Optional(GoogleCloudDataplexV1ScannedDataSchema),
  },
  {
    description:
      'DataProfileResult defines the output of DataProfileScan. Each field of the table will have field type specific profile result.',
  },
)

export const GoogleCloudDataplexV1DataProfileSpecSchema = t.Object(
  {},
  { description: 'DataProfileScan related setting.' },
)

export const GoogleCloudDataplexV1DataQualityDimensionResultSchema = t.Object(
  { passed: t.Optional(t.Boolean({ description: 'Whether the dimension passed or failed.' })) },
  {
    description:
      'DataQualityDimensionResult provides a more detailed, per-dimension view of the results.',
  },
)

export const GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema = t.Object(
  {},
  { description: 'Evaluates whether each column value is null.' },
)

export const GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema = t.Object(
  {
    maxValue: t.Optional(
      t.String({
        description:
          'Optional. The maximum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
      }),
    ),
    minValue: t.Optional(
      t.String({
        description:
          'Optional. The minimum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
      }),
    ),
    strictMaxEnabled: t.Optional(
      t.Boolean({
        description:
          "Optional. Whether each value needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
      }),
    ),
    strictMinEnabled: t.Optional(
      t.Boolean({
        description:
          "Optional. Whether each value needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
      }),
    ),
  },
  { description: 'Evaluates whether each column value lies between a specified range.' },
)

export const GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema = t.Object(
  {
    regex: t.Optional(
      t.String({ description: 'A regular expression the column value is expected to match.' }),
    ),
  },
  { description: 'Evaluates whether each column value matches a specified regex.' },
)

export const GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema = t.Object(
  { sqlExpression: t.Optional(t.String({ description: 'The SQL expression.' })) },
  {
    description:
      'Evaluates whether each row passes the specified condition.The SQL expression needs to use BigQuery standard SQL syntax and should produce a boolean value per row as the result.Example: col1 >= 0 AND col2 < 10',
  },
)

export const GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema = t.Object(
  {
    values: t.Optional(
      t.Array(t.String(), { description: 'Expected values for the column value.' }),
    ),
  },
  { description: 'Evaluates whether each column value is contained by a specified set.' },
)

export const GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema = t.Object(
  {
    maxValue: t.Optional(
      t.String({
        description:
          'The maximum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
      }),
    ),
    minValue: t.Optional(
      t.String({
        description:
          'The minimum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
      }),
    ),
    statistic: t.Optional(
      t.UnionEnum(['STATISTIC_UNDEFINED', 'MEAN', 'MIN', 'MAX'], {
        description: 'The aggregate metric to evaluate.',
        default: undefined,
      }),
    ),
    strictMaxEnabled: t.Optional(
      t.Boolean({
        description:
          "Whether column statistic needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
      }),
    ),
    strictMinEnabled: t.Optional(
      t.Boolean({
        description:
          "Whether column statistic needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
      }),
    ),
  },
  {
    description: 'Evaluates whether the column aggregate statistic lies between a specified range.',
  },
)

export const GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema = t.Object(
  { sqlExpression: t.Optional(t.String({ description: 'The SQL expression.' })) },
  {
    description:
      'Evaluates whether the provided expression is true.The SQL expression needs to use BigQuery standard SQL syntax and should produce a scalar boolean result.Example: MIN(col1) >= 0',
  },
)

export const GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema = t.Object(
  {},
  { description: 'Evaluates whether the column has duplicates.' },
)

export const GoogleCloudDataplexV1DataQualityRuleSchema = t.Object(
  {
    column: t.Optional(
      t.String({
        description: 'Optional. The unnested column which this rule is evaluated against.',
      }),
    ),
    dimension: t.Optional(
      t.String({
        description:
          'Required. The dimension a rule belongs to. Results are also aggregated at the dimension level. Supported dimensions are "COMPLETENESS", "ACCURACY", "CONSISTENCY", "VALIDITY", "UNIQUENESS", "INTEGRITY"',
      }),
    ),
    ignoreNull: t.Optional(
      t.Boolean({
        description:
          'Optional. Rows with null values will automatically fail a rule, unless ignore_null is true. In that case, such null rows are trivially considered passing.Only applicable to ColumnMap rules.',
      }),
    ),
    nonNullExpectation: t.Optional(GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema),
    rangeExpectation: t.Optional(GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema),
    regexExpectation: t.Optional(GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema),
    rowConditionExpectation: t.Optional(
      GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema,
    ),
    setExpectation: t.Optional(GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema),
    statisticRangeExpectation: t.Optional(
      GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema,
    ),
    tableConditionExpectation: t.Optional(
      GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema,
    ),
    threshold: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional. The minimum ratio of passing_rows / total_rows required to pass this rule, with a range of 0.0, 1.0.0 indicates default value (i.e. 1.0).',
      }),
    ),
    uniquenessExpectation: t.Optional(
      GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema,
    ),
  },
  { description: 'A rule captures data quality intent about a data source.' },
)

export const GoogleCloudDataplexV1DataQualityRuleResultSchema = t.Object(
  {
    evaluatedCount: t.Optional(
      t.String({
        description:
          'The number of rows a rule was evaluated against. This field is only valid for ColumnMap type rules.Evaluated count can be configured to either include all rows (default) - with null rows automatically failing rule evaluation, or exclude null rows from the evaluated_count, by setting ignore_nulls = true.',
      }),
    ),
    failingRowsQuery: t.Optional(
      t.String({
        description:
          'The query to find rows that did not pass this rule. Only applies to ColumnMap and RowCondition rules.',
      }),
    ),
    nullCount: t.Optional(
      t.String({ description: 'The number of rows with null values in the specified column.' }),
    ),
    passRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ratio of passed_count / evaluated_count. This field is only valid for ColumnMap type rules.',
      }),
    ),
    passed: t.Optional(t.Boolean({ description: 'Whether the rule passed or failed.' })),
    passedCount: t.Optional(
      t.String({
        description:
          'The number of rows which passed a rule evaluation. This field is only valid for ColumnMap type rules.',
      }),
    ),
    rule: t.Optional(GoogleCloudDataplexV1DataQualityRuleSchema),
  },
  { description: 'DataQualityRuleResult provides a more detailed, per-rule view of the results.' },
)

export const GoogleCloudDataplexV1DataQualityResultSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(GoogleCloudDataplexV1DataQualityDimensionResultSchema, {
        description: 'A list of results at the dimension level.',
      }),
    ),
    passed: t.Optional(
      t.Boolean({ description: 'Overall data quality result -- true if all rules passed.' }),
    ),
    rowCount: t.Optional(t.String({ description: 'The count of rows processed.' })),
    rules: t.Optional(
      t.Array(GoogleCloudDataplexV1DataQualityRuleResultSchema, {
        description: 'A list of all the rules in a job, and their results.',
      }),
    ),
    scannedData: t.Optional(GoogleCloudDataplexV1ScannedDataSchema),
  },
  { description: 'The output of a DataQualityScan.' },
)

export const GoogleCloudDataplexV1DataQualitySpecSchema = t.Object(
  {
    rules: t.Optional(
      t.Array(GoogleCloudDataplexV1DataQualityRuleSchema, {
        description:
          'The list of rules to evaluate against a data source. At least one rule is required.',
      }),
    ),
  },
  { description: 'DataQualityScan related setting.' },
)

export const GoogleCloudDataplexV1DataSourceSchema = t.Object(
  {
    entity: t.Optional(
      t.String({
        description:
          'Immutable. The Dataplex entity that represents the data source (e.g. BigQuery table) for DataScan, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{entity_id}.',
      }),
    ),
    resource: t.Optional(
      t.String({
        description:
          'Immutable. The service-qualified full resource name of the cloud resource for a DataScan job to scan against. The field could be: BigQuery table of type "TABLE" for DataProfileScan/DataQualityScan Format: //bigquery.googleapis.com/projects/PROJECT_ID/datasets/DATASET_ID/tables/TABLE_ID',
      }),
    ),
  },
  { description: 'The data source for DataScan.' },
)

export const GoogleCloudDataplexV1TriggerOnDemandSchema = t.Object(
  {},
  { description: 'The scan runs once via RunDataScan API.' },
)

export const GoogleCloudDataplexV1TriggerScheduleSchema = t.Object(
  {
    cron: t.Optional(
      t.String({
        description:
          'Required. Cron (https://en.wikipedia.org/wiki/Cron) schedule for running scans periodically.To explicitly set a timezone in the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database (wikipedia (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List)). For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.This field is required for Schedule scans.',
      }),
    ),
  },
  { description: 'The scan is scheduled to run periodically.' },
)

export const GoogleCloudDataplexV1TriggerSchema = t.Object(
  {
    onDemand: t.Optional(GoogleCloudDataplexV1TriggerOnDemandSchema),
    schedule: t.Optional(GoogleCloudDataplexV1TriggerScheduleSchema),
  },
  { description: 'DataScan scheduling and trigger settings.' },
)

export const GoogleCloudDataplexV1DataScanExecutionSpecSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          'Immutable. The unnested field (of type Date or Timestamp) that contains values which monotonically increase over time.If not specified, a data scan will run for all data in the table.',
      }),
    ),
    trigger: t.Optional(GoogleCloudDataplexV1TriggerSchema),
  },
  { description: 'DataScan execution settings.' },
)

export const GoogleCloudDataplexV1DataScanExecutionStatusSchema = t.Object(
  {
    latestJobEndTime: t.Optional(
      t.String({ description: 'The time when the latest DataScanJob ended.' }),
    ),
    latestJobStartTime: t.Optional(
      t.String({ description: 'The time when the latest DataScanJob started.' }),
    ),
  },
  { description: 'Status of the data scan execution.' },
)

export const GoogleCloudDataplexV1DataScanSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when the scan was created.', readOnly: true }),
    ),
    data: t.Optional(GoogleCloudDataplexV1DataSourceSchema),
    dataProfileResult: t.ReadonlyOptional(GoogleCloudDataplexV1DataProfileResultSchema),
    dataProfileSpec: t.Optional(GoogleCloudDataplexV1DataProfileSpecSchema),
    dataQualityResult: t.ReadonlyOptional(GoogleCloudDataplexV1DataQualityResultSchema),
    dataQualitySpec: t.Optional(GoogleCloudDataplexV1DataQualitySpecSchema),
    description: t.Optional(
      t.String({
        description: 'Optional. Description of the scan. Must be between 1-1024 characters.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Optional. User friendly display name. Must be between 1-256 characters.',
      }),
    ),
    executionSpec: t.Optional(GoogleCloudDataplexV1DataScanExecutionSpecSchema),
    executionStatus: t.ReadonlyOptional(GoogleCloudDataplexV1DataScanExecutionStatusSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User-defined labels for the scan.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the scan, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'], {
        description: 'Output only. Current state of the DataScan.',
        readOnly: true,
        default: undefined,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE'], {
        description: 'Output only. The type of DataScan.',
        readOnly: true,
        default: undefined,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the scan was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a user-visible job which provides the insights for the related data source.For example: Data Quality: generates queries based on the rules and runs against the data to get data quality check results. Data Profile: analyzes the data in table(s) and generates insights about the structure, content and relationships (such as null percent, cardinality, min/max/mean, etc).',
  },
)

export const GoogleCloudDataplexV1DataScanEventDataProfileResultSchema = t.Object(
  {
    rowCount: t.Optional(
      t.String({ description: 'The count of rows processed in the data scan job.' }),
    ),
  },
  { description: 'Data profile result for data scan job.' },
)

export const GoogleCloudDataplexV1DataScanEventDataQualityResultSchema = t.Object(
  {
    dimensionPassed: t.Optional(
      t.Record(t.String(), t.Boolean(), {
        description:
          'The result of each dimension for data quality result. The key of the map is the name of the dimension. The value is the bool value depicting whether the dimension result was pass or not.',
      }),
    ),
    passed: t.Optional(
      t.Boolean({ description: 'Whether the data quality result was pass or not.' }),
    ),
    rowCount: t.Optional(
      t.String({ description: 'The count of rows processed in the data scan job.' }),
    ),
  },
  { description: 'Data quality result for data scan job.' },
)

export const GoogleCloudDataplexV1DataScanEventSchema = t.Object(
  {
    dataProfile: t.Optional(GoogleCloudDataplexV1DataScanEventDataProfileResultSchema),
    dataQuality: t.Optional(GoogleCloudDataplexV1DataScanEventDataQualityResultSchema),
    dataSource: t.Optional(t.String({ description: 'The data source of the data scan' })),
    endTime: t.Optional(t.String({ description: 'The time when the data scan job finished.' })),
    jobId: t.Optional(
      t.String({
        description: 'The identifier of the specific data scan job this log entry is for.',
      }),
    ),
    message: t.Optional(
      t.String({ description: 'The message describing the data scan job event.' }),
    ),
    scope: t.Optional(
      t.UnionEnum(['SCOPE_UNSPECIFIED', 'FULL', 'INCREMENTAL'], {
        description: 'The scope of the data scan (e.g. full, incremental).',
        default: undefined,
      }),
    ),
    specVersion: t.Optional(
      t.String({
        description: 'A version identifier of the spec which was used to execute this job.',
      }),
    ),
    startTime: t.Optional(
      t.String({ description: 'The time when the data scan job started to run.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'STARTED', 'SUCCEEDED', 'FAILED', 'CANCELLED'], {
        description: 'The status of the data scan job.',
        default: undefined,
      }),
    ),
    trigger: t.Optional(
      t.UnionEnum(['TRIGGER_UNSPECIFIED', 'ON_DEMAND', 'SCHEDULE'], {
        description: 'The trigger type of the data scan job.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['SCAN_TYPE_UNSPECIFIED', 'DATA_PROFILE', 'DATA_QUALITY'], {
        description: 'The type of the data scan.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "These messages contain information about the execution of a datascan. The monitored resource is 'DataScan'",
  },
)

export const GoogleCloudDataplexV1DataScanJobSchema = t.Object(
  {
    dataProfileResult: t.ReadonlyOptional(GoogleCloudDataplexV1DataProfileResultSchema),
    dataProfileSpec: t.ReadonlyOptional(GoogleCloudDataplexV1DataProfileSpecSchema),
    dataQualityResult: t.ReadonlyOptional(GoogleCloudDataplexV1DataQualityResultSchema),
    dataQualitySpec: t.ReadonlyOptional(GoogleCloudDataplexV1DataQualitySpecSchema),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the DataScanJob ended.',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Additional information about the current state.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the DataScanJob, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}/jobs/{job_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
        readOnly: true,
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the DataScanJob was started.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'RUNNING',
          'CANCELING',
          'CANCELLED',
          'SUCCEEDED',
          'FAILED',
          'PENDING',
        ],
        {
          description: 'Output only. Execution state for the DataScanJob.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE'], {
        description: 'Output only. The type of the parent DataScan.',
        readOnly: true,
        default: undefined,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. System generated globally unique ID for the DataScanJob.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A DataScanJob represents an instance of DataScan execution.' },
)

export const GoogleCloudDataplexV1DataTaxonomySchema = t.Object(
  {
    attributeCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of attributes in the DataTaxonomy.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the DataTaxonomy was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Description of the DataTaxonomy.' }),
    ),
    displayName: t.Optional(t.String({ description: 'Optional. User friendly display name.' })),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User-defined labels for the DataTaxonomy.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the DataTaxonomy, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{data_taxonomy_id}.',
        readOnly: true,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the dataTaxonomy. This ID will be different if the DataTaxonomy is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the DataTaxonomy was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "DataTaxonomy represents a set of hierarchical DataAttributes resources, grouped with a common theme Eg: 'SensitiveDataTaxonomy' can have attributes to manage PII data. It is defined at project level.",
  },
)

export const GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description: 'The type of action. Eg. IncompatibleDataSchema, InvalidDataFormat',
      }),
    ),
  },
  { description: 'Details about the action.' },
)

export const GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema = t.Object(
  {
    parameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A list of discovery configuration parameters in effect. The keys are the field paths within DiscoverySpec. Eg. includePatterns, excludePatterns, csvOptions.disableTypeInference, etc.',
      }),
    ),
  },
  { description: 'Details about configuration events.' },
)

export const GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema = t.Object(
  {
    entity: t.Optional(
      t.String({
        description:
          'The name of the entity resource. The name is the fully-qualified resource name.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['ENTITY_TYPE_UNSPECIFIED', 'TABLE', 'FILESET'], {
        description: 'The type of the entity resource.',
        default: undefined,
      }),
    ),
  },
  { description: 'Details about the entity.' },
)

export const GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema = t.Object(
  {
    entity: t.Optional(
      t.String({
        description:
          'The name to the containing entity resource. The name is the fully-qualified resource name.',
      }),
    ),
    partition: t.Optional(
      t.String({
        description:
          'The name to the partition resource. The name is the fully-qualified resource name.',
      }),
    ),
    sampledDataLocations: t.Optional(
      t.Array(t.String(), {
        description:
          'The locations of the data items (e.g., a Cloud Storage objects) sampled for metadata inference.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['ENTITY_TYPE_UNSPECIFIED', 'TABLE', 'FILESET'], {
        description: 'The type of the containing entity resource.',
        default: undefined,
      }),
    ),
  },
  { description: 'Details about the partition.' },
)

export const GoogleCloudDataplexV1DiscoveryEventSchema = t.Object(
  {
    action: t.Optional(GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema),
    assetId: t.Optional(t.String({ description: 'The id of the associated asset.' })),
    config: t.Optional(GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema),
    dataLocation: t.Optional(
      t.String({ description: 'The data location associated with the event.' }),
    ),
    entity: t.Optional(GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema),
    lakeId: t.Optional(t.String({ description: 'The id of the associated lake.' })),
    message: t.Optional(t.String({ description: 'The log message.' })),
    partition: t.Optional(GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'EVENT_TYPE_UNSPECIFIED',
          'CONFIG',
          'ENTITY_CREATED',
          'ENTITY_UPDATED',
          'ENTITY_DELETED',
          'PARTITION_CREATED',
          'PARTITION_UPDATED',
          'PARTITION_DELETED',
        ],
        { description: 'The type of the event being logged.', default: undefined },
      ),
    ),
    zoneId: t.Optional(t.String({ description: 'The id of the associated zone.' })),
  },
  { description: 'The payload associated with Discovery data processing.' },
)

export const GoogleCloudDataplexV1StorageAccessSchema = t.Object(
  {
    read: t.ReadonlyOptional(
      t.UnionEnum(['ACCESS_MODE_UNSPECIFIED', 'DIRECT', 'MANAGED'], {
        description:
          'Output only. Describes the read access mechanism of the data. Not user settable.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Describes the access mechanism of the data within its storage location.' },
)

export const GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema = t.Object(
  {
    compatible: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the entity is compatible and can be represented in the metadata store.',
        readOnly: true,
      }),
    ),
    reason: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Provides additional detail if the entity is incompatible with the metadata store.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Provides compatibility information for a specific metadata store.' },
)

export const GoogleCloudDataplexV1EntityCompatibilityStatusSchema = t.Object(
  {
    bigquery: t.ReadonlyOptional(GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema),
    hiveMetastore: t.ReadonlyOptional(
      GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema,
    ),
  },
  { description: 'Provides compatibility information for various metadata stores.' },
)

export const GoogleCloudDataplexV1StorageFormatCsvOptionsSchema = t.Object(
  {
    delimiter: t.Optional(
      t.String({
        description: "Optional. The delimiter used to separate values. Defaults to ','.",
      }),
    ),
    encoding: t.Optional(
      t.String({
        description:
          'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8", and "ISO-8859-1". Defaults to UTF-8 if unspecified.',
      }),
    ),
    headerRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows. Defaults to 0.',
      }),
    ),
    quote: t.Optional(
      t.String({
        description:
          "Optional. The character used to quote column values. Accepts '\"' (double quotation mark) or ''' (single quotation mark). Defaults to '\"' (double quotation mark) if unspecified.",
      }),
    ),
  },
  { description: 'Describes CSV and similar semi-structured data formats.' },
)

export const GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema = t.Object(
  {
    metadataLocation: t.Optional(
      t.String({
        description:
          'Optional. The location of where the iceberg metadata is present, must be within the table path',
      }),
    ),
  },
  { description: 'Describes Iceberg data format.' },
)

export const GoogleCloudDataplexV1StorageFormatJsonOptionsSchema = t.Object(
  {
    encoding: t.Optional(
      t.String({
        description:
          'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8" and "ISO-8859-1". Defaults to UTF-8 if not specified.',
      }),
    ),
  },
  { description: 'Describes JSON data format.' },
)

export const GoogleCloudDataplexV1StorageFormatSchema = t.Object(
  {
    compressionFormat: t.Optional(
      t.UnionEnum(['COMPRESSION_FORMAT_UNSPECIFIED', 'GZIP', 'BZIP2'], {
        description:
          'Optional. The compression type associated with the stored data. If unspecified, the data is uncompressed.',
        default: undefined,
      }),
    ),
    csv: t.Optional(GoogleCloudDataplexV1StorageFormatCsvOptionsSchema),
    format: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. The data format associated with the stored data, which represents content type values. The value is inferred from mime type.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    iceberg: t.Optional(GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema),
    json: t.Optional(GoogleCloudDataplexV1StorageFormatJsonOptionsSchema),
    mimeType: t.Optional(
      t.String({
        description:
          'Required. The mime type descriptor for the data. Must match the pattern {type}/{subtype}. Supported values: application/x-parquet application/x-avro application/x-orc application/x-tfrecord application/x-parquet+iceberg application/x-avro+iceberg application/x-orc+iceberg application/json application/{subtypes} text/csv text/ image/{image subtype} video/{video subtype} audio/{audio subtype}',
      }),
    ),
  },
  { description: 'Describes the format of the data within its storage location.' },
)

export const GoogleCloudDataplexV1SchemaSchemaFieldSchema = t.Recursive((Self) =>
  t.Object(
    {
      description: t.Optional(
        t.String({
          description:
            'Optional. User friendly field description. Must be less than or equal to 1024 characters.',
        }),
      ),
      fields: t.Optional(
        t.Array(Self, { description: 'Optional. Any nested field for complex types.' }),
      ),
      mode: t.Optional(
        t.UnionEnum(['MODE_UNSPECIFIED', 'REQUIRED', 'NULLABLE', 'REPEATED'], {
          description: 'Required. Additional field semantics.',
          default: undefined,
        }),
      ),
      name: t.Optional(
        t.String({
          description:
            'Required. The name of the field. Must contain only letters, numbers and underscores, with a maximum length of 767 characters, and must begin with a letter or underscore.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'Required. The type of field.', default: undefined },
        ),
      ),
    },
    { description: 'Represents a column field within a table schema.' },
  ),
)

export const GoogleCloudDataplexV1SchemaPartitionFieldSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. Partition field name must consist of letters, numbers, and underscores only, with a maximum of length of 256 characters, and must begin with a letter or underscore..',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. Immutable. The type of field.', default: undefined },
      ),
    ),
  },
  {
    description:
      "Represents a key field within the entity's partition structure. You could have up to 20 partition fields, but only the first 10 partitions have the filtering ability due to performance consideration. Note: Partition fields are immutable.",
  },
)

export const GoogleCloudDataplexV1SchemaSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(GoogleCloudDataplexV1SchemaSchemaFieldSchema, {
        description:
          'Optional. The sequence of fields describing data in table entities. Note: BigQuery SchemaFields are immutable.',
      }),
    ),
    partitionFields: t.Optional(
      t.Array(GoogleCloudDataplexV1SchemaPartitionFieldSchema, {
        description:
          'Optional. The sequence of fields describing the partition structure in entities. If this field is empty, there are no partitions within the data.',
      }),
    ),
    partitionStyle: t.Optional(
      t.UnionEnum(['PARTITION_STYLE_UNSPECIFIED', 'HIVE_COMPATIBLE'], {
        description:
          'Optional. The structure of paths containing partition data within the entity.',
        default: undefined,
      }),
    ),
    userManaged: t.Optional(
      t.Boolean({
        description:
          'Required. Set to true if user-managed or false if managed by Dataplex. The default is false (managed by Dataplex). Set to falseto enable Dataplex discovery to update the schema. including new data discovery, schema inference, and schema evolution. Users retain the ability to input and edit the schema. Dataplex treats schema input by the user as though produced by a previous Dataplex discovery operation, and it will evolve the schema and take action based on that treatment. Set to true to fully manage the entity schema. This setting guarantees that Dataplex will not change schema fields.',
      }),
    ),
  },
  { description: 'Schema information describing the structure and layout of the data.' },
)

export const GoogleCloudDataplexV1EntitySchema = t.Object(
  {
    access: t.ReadonlyOptional(GoogleCloudDataplexV1StorageAccessSchema),
    asset: t.Optional(
      t.String({
        description:
          'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
      }),
    ),
    catalogEntry: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The name of the associated Data Catalog entry.',
        readOnly: true,
      }),
    ),
    compatibility: t.ReadonlyOptional(GoogleCloudDataplexV1EntityCompatibilityStatusSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the entity was created.',
        readOnly: true,
      }),
    ),
    dataPath: t.Optional(
      t.String({
        description:
          'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
      }),
    ),
    dataPathPattern: t.Optional(
      t.String({
        description:
          'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Optional. Display name must be shorter than or equal to 256 characters.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
      }),
    ),
    format: t.Optional(GoogleCloudDataplexV1StorageFormatSchema),
    id: t.Optional(
      t.String({
        description:
          'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the entity, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{id}.',
        readOnly: true,
      }),
    ),
    schema: t.Optional(GoogleCloudDataplexV1SchemaSchema),
    system: t.Optional(
      t.UnionEnum(['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY'], {
        description: 'Required. Immutable. Identifies the storage system of the entity data.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'TABLE', 'FILESET'], {
        description: 'Required. Immutable. The type of entity.',
        default: undefined,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the entity was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents tables and fileset metadata contained within a zone.' },
)

export const GoogleCloudDataplexV1EnvironmentEndpointsSchema = t.Object(
  {
    notebooks: t.ReadonlyOptional(
      t.String({ description: 'Output only. URI to serve notebook APIs', readOnly: true }),
    ),
    sql: t.ReadonlyOptional(
      t.String({ description: 'Output only. URI to serve SQL APIs', readOnly: true }),
    ),
  },
  { description: 'URI Endpoints to access sessions associated with the Environment.' },
)

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema = t.Object(
  {
    diskSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. Size in GB of the disk. Default is 100 GB.',
      }),
    ),
    maxNodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Max configurable nodes. If max_node_count > node_count, then auto-scaling is enabled.',
      }),
    ),
    nodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Total number of nodes in the sessions created for this environment.',
      }),
    ),
  },
  { description: 'Compute resources associated with the analyze interactive workloads.' },
)

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema = t.Object(
  {
    imageVersion: t.Optional(t.String({ description: 'Required. Dataplex Image version.' })),
    javaLibraries: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. List of Java jars to be included in the runtime environment. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Spark properties to provide configuration for use in sessions created for this environment. The properties to set on daemon config files. Property keys are specified in prefix:property format. The prefix must be "spark".',
      }),
    ),
    pythonPackages: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
      }),
    ),
  },
  { description: 'Software Runtime Configuration to run Analyze.' },
)

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema = t.Object(
  {
    compute: t.Optional(GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema),
    osImage: t.Optional(GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema),
  },
  { description: 'Configuration for the underlying infrastructure used to run workloads.' },
)

export const GoogleCloudDataplexV1EnvironmentSessionSpecSchema = t.Object(
  {
    enableFastStartup: t.Optional(
      t.Boolean({
        description:
          'Optional. If True, this causes sessions to be pre-created and available for faster startup to enable interactive exploration use-cases. This defaults to False to avoid additional billed charges. These can only be set to True for the environment with name set to "default", and with default configuration.',
      }),
    ),
    maxIdleDuration: t.Optional(
      t.String({
        description:
          'Optional. The idle time configuration of the session. The session will be auto-terminated at the end of this period.',
      }),
    ),
  },
  { description: 'Configuration for sessions created for this environment.' },
)

export const GoogleCloudDataplexV1EnvironmentSessionStatusSchema = t.Object(
  {
    active: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Queries over sessions to mark whether the environment is currently active or not',
        readOnly: true,
      }),
    ),
  },
  { description: 'Status of sessions created for this environment.' },
)

export const GoogleCloudDataplexV1EnvironmentSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Environment creation time.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'Optional. Description of the environment.' })),
    displayName: t.Optional(t.String({ description: 'Optional. User friendly display name.' })),
    endpoints: t.ReadonlyOptional(GoogleCloudDataplexV1EnvironmentEndpointsSchema),
    infrastructureSpec: t.Optional(GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User defined labels for the environment.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the environment, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}',
        readOnly: true,
      }),
    ),
    sessionSpec: t.Optional(GoogleCloudDataplexV1EnvironmentSessionSpecSchema),
    sessionStatus: t.ReadonlyOptional(GoogleCloudDataplexV1EnvironmentSessionStatusSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'], {
        description: 'Output only. Current state of the environment.',
        readOnly: true,
        default: undefined,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the environment. This ID will be different if the environment is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the environment was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Environment represents a user-visible compute infrastructure for analytics within a lake.',
  },
)

export const GoogleCloudDataplexV1JobSchema = t.Object(
  {
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when the job ended.', readOnly: true }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Additional information about the current state.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the job, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/tasks/{task_id}/jobs/{job_id}.',
        readOnly: true,
      }),
    ),
    retryCount: t.ReadonlyOptional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Output only. The number of times the job has been retried (excluding the initial attempt).',
        readOnly: true,
      }),
    ),
    service: t.ReadonlyOptional(
      t.UnionEnum(['SERVICE_UNSPECIFIED', 'DATAPROC'], {
        description: 'Output only. The underlying service running a job.',
        readOnly: true,
        default: undefined,
      }),
    ),
    serviceJob: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The full resource name for the job run under a particular service.',
        readOnly: true,
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when the job was started.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'RUNNING',
          'CANCELLING',
          'CANCELLED',
          'SUCCEEDED',
          'FAILED',
          'ABORTED',
        ],
        {
          description: 'Output only. Execution state for the job.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. System generated globally unique ID for the job.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A job represents an instance of a task.' },
)

export const GoogleCloudDataplexV1JobEventSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'The time when the job ended running.' })),
    jobId: t.Optional(t.String({ description: 'The unique id identifying the job.' })),
    message: t.Optional(t.String({ description: 'The log message.' })),
    retries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of retries.',
      }),
    ),
    service: t.Optional(
      t.UnionEnum(['SERVICE_UNSPECIFIED', 'DATAPROC'], {
        description: 'The service used to execute the job.',
        default: undefined,
      }),
    ),
    serviceJob: t.Optional(
      t.String({ description: 'The reference to the job within the service.' }),
    ),
    startTime: t.Optional(t.String({ description: 'The time when the job started running.' })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'CANCELLED', 'ABORTED'], {
        description: 'The job state on completion.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'SPARK', 'NOTEBOOK'], {
        description: 'The type of the job.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The payload associated with Job logs that contains events describing jobs that have run within a Lake.',
  },
)

export const GoogleCloudDataplexV1LakeMetastoreSchema = t.Object(
  {
    service: t.Optional(
      t.String({
        description:
          'Optional. A relative reference to the Dataproc Metastore (https://cloud.google.com/dataproc-metastore/docs) service associated with the lake: projects/{project_id}/locations/{location_id}/services/{service_id}',
      }),
    ),
  },
  { description: 'Settings to manage association of Dataproc Metastore with a lake.' },
)

export const GoogleCloudDataplexV1LakeMetastoreStatusSchema = t.Object(
  {
    endpoint: t.Optional(
      t.String({ description: 'The URI of the endpoint used to access the Metastore service.' }),
    ),
    message: t.Optional(
      t.String({ description: 'Additional information about the current status.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'NONE', 'READY', 'UPDATING', 'ERROR'], {
        description: 'Current state of association.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Last update time of the metastore status of the lake.' }),
    ),
  },
  { description: 'Status of Lake and Dataproc Metastore service instance association.' },
)

export const GoogleCloudDataplexV1LakeSchema = t.Object(
  {
    assetStatus: t.ReadonlyOptional(GoogleCloudDataplexV1AssetStatusSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when the lake was created.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'Optional. Description of the lake.' })),
    displayName: t.Optional(t.String({ description: 'Optional. User friendly display name.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User-defined labels for the lake.',
      }),
    ),
    metastore: t.Optional(GoogleCloudDataplexV1LakeMetastoreSchema),
    metastoreStatus: t.ReadonlyOptional(GoogleCloudDataplexV1LakeMetastoreStatusSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        readOnly: true,
      }),
    ),
    serviceAccount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Service account associated with this lake. This service account must be authorized to access or operate on resources managed by the lake.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'], {
        description: 'Output only. Current state of the lake.',
        readOnly: true,
        default: undefined,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the lake. This ID will be different if the lake is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the lake was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A lake is a centralized repository for managing enterprise data across the organization distributed across many cloud projects, and stored in a variety of storage services such as Google Cloud Storage and BigQuery. The resources attached to a lake are referred to as managed resources. Data within these managed resources can be structured or unstructured. A lake provides data admins with tools to organize, secure and manage their data at scale, and provides data scientists and data engineers an integrated experience to easily search, discover, analyze and transform data and associated metadata.',
  },
)

export const GoogleCloudDataplexV1ListActionsResponseSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(GoogleCloudDataplexV1ActionSchema, {
        description: 'Actions under the given parent lake/zone/asset.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'List actions response.' },
)

export const GoogleCloudDataplexV1ListAssetsResponseSchema = t.Object(
  {
    assets: t.Optional(
      t.Array(GoogleCloudDataplexV1AssetSchema, {
        description: 'Asset under the given parent zone.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'List assets response.' },
)

export const GoogleCloudDataplexV1ListContentResponseSchema = t.Object(
  {
    content: t.Optional(
      t.Array(GoogleCloudDataplexV1ContentSchema, {
        description: 'Content under the given parent lake.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'List content response.' },
)

export const GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema = t.Object(
  {
    dataAttributeBindings: t.Optional(
      t.Array(GoogleCloudDataplexV1DataAttributeBindingSchema, {
        description: 'DataAttributeBindings under the given parent Location.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachableLocations: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'List DataAttributeBindings response.' },
)

export const GoogleCloudDataplexV1ListDataAttributesResponseSchema = t.Object(
  {
    dataAttributes: t.Optional(
      t.Array(GoogleCloudDataplexV1DataAttributeSchema, {
        description: 'DataAttributes under the given parent DataTaxonomy.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachableLocations: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'List DataAttributes response.' },
)

export const GoogleCloudDataplexV1ListDataScanJobsResponseSchema = t.Object(
  {
    dataScanJobs: t.Optional(
      t.Array(GoogleCloudDataplexV1DataScanJobSchema, {
        description: 'DataScanJobs (BASIC view only) under a given dataScan.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'List DataScanJobs response.' },
)

export const GoogleCloudDataplexV1ListDataScansResponseSchema = t.Object(
  {
    dataScans: t.Optional(
      t.Array(GoogleCloudDataplexV1DataScanSchema, {
        description: 'DataScans (BASIC view only) under the given parent location.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'List dataScans response.' },
)

export const GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema = t.Object(
  {
    dataTaxonomies: t.Optional(
      t.Array(GoogleCloudDataplexV1DataTaxonomySchema, {
        description: 'DataTaxonomies under the given parent location.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachableLocations: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'List DataTaxonomies response.' },
)

export const GoogleCloudDataplexV1ListEntitiesResponseSchema = t.Object(
  {
    entities: t.Optional(
      t.Array(GoogleCloudDataplexV1EntitySchema, {
        description: 'Entities in the specified parent zone.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
      }),
    ),
  },
  { description: 'List metadata entities response.' },
)

export const GoogleCloudDataplexV1ListEnvironmentsResponseSchema = t.Object(
  {
    environments: t.Optional(
      t.Array(GoogleCloudDataplexV1EnvironmentSchema, {
        description: 'Environments under the given parent lake.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'List environments response.' },
)

export const GoogleCloudDataplexV1ListJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(
      t.Array(GoogleCloudDataplexV1JobSchema, { description: 'Jobs under a given task.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'List jobs response.' },
)

export const GoogleCloudDataplexV1ListLakesResponseSchema = t.Object(
  {
    lakes: t.Optional(
      t.Array(GoogleCloudDataplexV1LakeSchema, {
        description: 'Lakes under the given parent location.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachableLocations: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'List lakes response.' },
)

export const GoogleCloudDataplexV1PartitionSchema = t.Object(
  {
    etag: t.Optional(t.String({ description: 'Optional. The etag for this partition.' })),
    location: t.Optional(
      t.String({
        description:
          'Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.',
        readOnly: true,
      }),
    ),
    values: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.',
      }),
    ),
  },
  { description: 'Represents partition metadata contained within entity instances.' },
)

export const GoogleCloudDataplexV1ListPartitionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
      }),
    ),
    partitions: t.Optional(
      t.Array(GoogleCloudDataplexV1PartitionSchema, {
        description: 'Partitions under the specified parent entity.',
      }),
    ),
  },
  { description: 'List metadata partitions response.' },
)

export const GoogleCloudDataplexV1SessionSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Session start time.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}/sessions/{session_id}',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'], {
        description: 'Output only. State of Session',
        readOnly: true,
        default: undefined,
      }),
    ),
    userId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Email of user running the session.', readOnly: true }),
    ),
  },
  { description: 'Represents an active analyze session running for a user.' },
)

export const GoogleCloudDataplexV1ListSessionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    sessions: t.Optional(
      t.Array(GoogleCloudDataplexV1SessionSchema, {
        description: 'Sessions under a given environment.',
      }),
    ),
  },
  { description: 'List sessions response.' },
)

export const GoogleCloudDataplexV1TaskExecutionSpecSchema = t.Object(
  {
    args: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The arguments to pass to the task. The args can use placeholders of the format ${placeholder} as part of key/value string. These will be interpolated before passing the args to the driver. Currently supported placeholders: - ${task_id} - ${job_time} To pass positional args, set the key as TASK_ARGS. The value should be a comma-separated string of all the positional arguments. To use a delimiter other than comma, refer to https://cloud.google.com/sdk/gcloud/reference/topic/escaping. In case of other keys being present in the args, then TASK_ARGS will be passed as the last argument.',
      }),
    ),
    kmsKey: t.Optional(
      t.String({
        description:
          'Optional. The Cloud KMS key to use for encryption, of the form: projects/{project_number}/locations/{location_id}/keyRings/{key-ring-name}/cryptoKeys/{key-name}.',
      }),
    ),
    maxJobExecutionLifetime: t.Optional(
      t.String({
        description: 'Optional. The maximum duration after which the job execution is expired.',
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'Optional. The project in which jobs are run. By default, the project containing the Lake is used. If a project is provided, the ExecutionSpec.service_account must belong to this project.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Required. Service account to use to execute a task. If not provided, the default Compute service account for the project is used.',
      }),
    ),
  },
  { description: 'Execution related settings, like retry and service_account.' },
)

export const GoogleCloudDataplexV1TaskExecutionStatusSchema = t.Object(
  {
    latestJob: t.ReadonlyOptional(GoogleCloudDataplexV1JobSchema),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Last update time of the status.', readOnly: true }),
    ),
  },
  { description: 'Status of the task execution (e.g. Jobs).' },
)

export const GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema = t.Object(
  {
    executorsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Total number of job executors. Executor Count should be between 2 and 100. Default=2',
      }),
    ),
    maxExecutorsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Max configurable executors. If max_executors_count > executors_count, then auto-scaling is enabled. Max Executor Count should be between 2 and 1000. Default=1000',
      }),
    ),
  },
  { description: 'Batch compute resources associated with the task.' },
)

export const GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema = t.Object(
  {
    image: t.Optional(t.String({ description: 'Optional. Container image to use.' })),
    javaJars: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of Java JARS to add to the classpath. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Override to common configuration of open source components installed on the Dataproc cluster. The properties to set on daemon config files. Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. For more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
      }),
    ),
    pythonPackages: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
      }),
    ),
  },
  { description: 'Container Image Runtime Configuration used with Batch execution.' },
)

export const GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema = t.Object(
  {
    network: t.Optional(
      t.String({
        description:
          'Optional. The Cloud VPC network in which the job is run. By default, the Cloud VPC network named Default within the project is used.',
      }),
    ),
    networkTags: t.Optional(
      t.Array(t.String(), { description: 'Optional. List of network tags to apply to the job.' }),
    ),
    subNetwork: t.Optional(
      t.String({ description: 'Optional. The Cloud VPC sub-network in which the job is run.' }),
    ),
  },
  { description: 'Cloud VPC Network used to run the infrastructure.' },
)

export const GoogleCloudDataplexV1TaskInfrastructureSpecSchema = t.Object(
  {
    batch: t.Optional(GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema),
    containerImage: t.Optional(
      GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema,
    ),
    vpcNetwork: t.Optional(GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema),
  },
  { description: 'Configuration for the underlying infrastructure used to run workloads.' },
)

export const GoogleCloudDataplexV1TaskNotebookTaskConfigSchema = t.Object(
  {
    archiveUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    fileUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
      }),
    ),
    infrastructureSpec: t.Optional(GoogleCloudDataplexV1TaskInfrastructureSpecSchema),
    notebook: t.Optional(
      t.String({
        description:
          'Required. Path to input notebook. This can be the Cloud Storage URI of the notebook file or the path to a Notebook Content. The execution args are accessible as environment variables (TASK_key=value).',
      }),
    ),
  },
  { description: 'Config for running scheduled notebooks.' },
)

export const GoogleCloudDataplexV1TaskSparkTaskConfigSchema = t.Object(
  {
    archiveUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    fileUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
      }),
    ),
    infrastructureSpec: t.Optional(GoogleCloudDataplexV1TaskInfrastructureSpecSchema),
    mainClass: t.Optional(
      t.String({
        description:
          "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris. The execution args are passed in as a sequence of named process arguments (--key=value).",
      }),
    ),
    mainJarFileUri: t.Optional(
      t.String({
        description:
          'The Cloud Storage URI of the jar file that contains the main class. The execution args are passed in as a sequence of named process arguments (--key=value).',
      }),
    ),
    pythonScriptFile: t.Optional(
      t.String({
        description:
          'The Gcloud Storage URI of the main Python file to use as the driver. Must be a .py file. The execution args are passed in as a sequence of named process arguments (--key=value).',
      }),
    ),
    sqlScript: t.Optional(
      t.String({
        description:
          'The query text. The execution args are used to declare a set of script variables (set key="value";).',
      }),
    ),
    sqlScriptFile: t.Optional(
      t.String({
        description:
          'A reference to a query file. This can be the Cloud Storage URI of the query file or it can the path to a SqlScript Content. The execution args are used to declare a set of script variables (set key="value";).',
      }),
    ),
  },
  { description: 'User-specified config for running a Spark task.' },
)

export const GoogleCloudDataplexV1TaskTriggerSpecSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({
        description:
          'Optional. Prevent the task from executing. This does not cancel already running tasks. It is intended to temporarily disable RECURRING tasks.',
      }),
    ),
    maxRetries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Number of retry attempts before aborting. Set to zero to never attempt to retry a failed task.',
      }),
    ),
    schedule: t.Optional(
      t.String({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running tasks periodically. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *. This field is required for RECURRING tasks.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Optional. The first run of the task will be after this time. If not specified, the task will run shortly after being submitted if ON_DEMAND and based on the schedule if RECURRING.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'ON_DEMAND', 'RECURRING'], {
        description: 'Required. Immutable. Trigger type of the user-specified Task.',
        default: undefined,
      }),
    ),
  },
  { description: 'Task scheduling and trigger settings.' },
)

export const GoogleCloudDataplexV1TaskSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when the task was created.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'Optional. Description of the task.' })),
    displayName: t.Optional(t.String({ description: 'Optional. User friendly display name.' })),
    executionSpec: t.Optional(GoogleCloudDataplexV1TaskExecutionSpecSchema),
    executionStatus: t.ReadonlyOptional(GoogleCloudDataplexV1TaskExecutionStatusSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User-defined labels for the task.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the task, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/ tasks/{task_id}.',
        readOnly: true,
      }),
    ),
    notebook: t.Optional(GoogleCloudDataplexV1TaskNotebookTaskConfigSchema),
    spark: t.Optional(GoogleCloudDataplexV1TaskSparkTaskConfigSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'], {
        description: 'Output only. Current state of the task.',
        readOnly: true,
        default: undefined,
      }),
    ),
    triggerSpec: t.Optional(GoogleCloudDataplexV1TaskTriggerSpecSchema),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the task was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A task represents a user-visible job.' },
)

export const GoogleCloudDataplexV1ListTasksResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    tasks: t.Optional(
      t.Array(GoogleCloudDataplexV1TaskSchema, {
        description: 'Tasks under the given parent lake.',
      }),
    ),
    unreachableLocations: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'List tasks response.' },
)

export const GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema = t.Object(
  {
    delimiter: t.Optional(
      t.String({
        description: "Optional. The delimiter being used to separate values. This defaults to ','.",
      }),
    ),
    disableTypeInference: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
      }),
    ),
    encoding: t.Optional(
      t.String({
        description: 'Optional. The character encoding of the data. The default is UTF-8.',
      }),
    ),
    headerRows: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
      }),
    ),
  },
  { description: 'Describe CSV and similar semi-structured data formats.' },
)

export const GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema = t.Object(
  {
    disableTypeInference: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
      }),
    ),
    encoding: t.Optional(
      t.String({
        description: 'Optional. The character encoding of the data. The default is UTF-8.',
      }),
    ),
  },
  { description: 'Describe JSON data format.' },
)

export const GoogleCloudDataplexV1ZoneDiscoverySpecSchema = t.Object(
  {
    csvOptions: t.Optional(GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema),
    enabled: t.Optional(t.Boolean({ description: 'Required. Whether discovery is enabled.' })),
    excludePatterns: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      }),
    ),
    includePatterns: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      }),
    ),
    jsonOptions: t.Optional(GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema),
    schedule: t.Optional(
      t.String({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
      }),
    ),
  },
  { description: 'Settings to manage the metadata discovery and publishing in a zone.' },
)

export const GoogleCloudDataplexV1ZoneResourceSpecSchema = t.Object(
  {
    locationType: t.Optional(
      t.UnionEnum(['LOCATION_TYPE_UNSPECIFIED', 'SINGLE_REGION', 'MULTI_REGION'], {
        description:
          'Required. Immutable. The location type of the resources that are allowed to be attached to the assets within this zone.',
        default: undefined,
      }),
    ),
  },
  { description: 'Settings for resources attached as assets within a zone.' },
)

export const GoogleCloudDataplexV1ZoneSchema = t.Object(
  {
    assetStatus: t.ReadonlyOptional(GoogleCloudDataplexV1AssetStatusSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when the zone was created.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'Optional. Description of the zone.' })),
    discoverySpec: t.Optional(GoogleCloudDataplexV1ZoneDiscoverySpecSchema),
    displayName: t.Optional(t.String({ description: 'Optional. User friendly display name.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. User defined labels for the zone.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
        readOnly: true,
      }),
    ),
    resourceSpec: t.Optional(GoogleCloudDataplexV1ZoneResourceSpecSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'], {
        description: 'Output only. Current state of the zone.',
        readOnly: true,
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'RAW', 'CURATED'], {
        description: 'Required. Immutable. The type of the zone.',
        default: undefined,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the zone was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A zone represents a logical group of related assets within a lake. A zone can be used to map to organizational structure or represent stages of data readiness from raw to curated. It provides managing behavior that is shared or inherited by all contained assets.',
  },
)

export const GoogleCloudDataplexV1ListZonesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    zones: t.Optional(
      t.Array(GoogleCloudDataplexV1ZoneSchema, {
        description: 'Zones under the given parent lake.',
      }),
    ),
  },
  { description: 'List zones response.' },
)

export const GoogleCloudDataplexV1OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of a long-running operation.' },
)

export const GoogleCloudDataplexV1RunDataScanRequestSchema = t.Object(
  {},
  { description: 'Run DataScan Request' },
)

export const GoogleCloudDataplexV1RunDataScanResponseSchema = t.Object(
  { job: t.Optional(GoogleCloudDataplexV1DataScanJobSchema) },
  { description: 'Run DataScan Response.' },
)

export const GoogleCloudDataplexV1RunTaskRequestSchema = t.Object({})

export const GoogleCloudDataplexV1RunTaskResponseSchema = t.Object({
  job: t.Optional(GoogleCloudDataplexV1JobSchema),
})

export const GoogleCloudDataplexV1SessionEventQueryDetailSchema = t.Object(
  {
    dataProcessedBytes: t.Optional(t.String({ description: 'The data processed by the query.' })),
    duration: t.Optional(t.String({ description: 'Time taken for execution of the query.' })),
    engine: t.Optional(
      t.UnionEnum(['ENGINE_UNSPECIFIED', 'SPARK_SQL', 'BIGQUERY'], {
        description: 'Query Execution engine.',
        default: undefined,
      }),
    ),
    queryId: t.Optional(t.String({ description: 'The unique Query id identifying the query.' })),
    queryText: t.Optional(t.String({ description: 'The query text executed.' })),
    resultSizeBytes: t.Optional(
      t.String({ description: 'The size of results the query produced.' }),
    ),
  },
  { description: 'Execution details of the query.' },
)

export const GoogleCloudDataplexV1SessionEventSchema = t.Object(
  {
    eventSucceeded: t.Optional(t.Boolean({ description: 'The status of the event.' })),
    fastStartupEnabled: t.Optional(
      t.Boolean({
        description:
          'If the session is associated with an environment with fast startup enabled, and was created before being assigned to a user.',
      }),
    ),
    message: t.Optional(t.String({ description: 'The log message.' })),
    query: t.Optional(GoogleCloudDataplexV1SessionEventQueryDetailSchema),
    sessionId: t.Optional(t.String({ description: 'Unique identifier for the session.' })),
    type: t.Optional(
      t.UnionEnum(['EVENT_TYPE_UNSPECIFIED', 'START', 'STOP', 'QUERY', 'CREATE'], {
        description: 'The type of the event.',
        default: undefined,
      }),
    ),
    unassignedDuration: t.Optional(
      t.String({
        description: 'The idle duration of a warm pooled session before it is assigned to user.',
      }),
    ),
    userId: t.Optional(
      t.String({
        description:
          'The information about the user that created the session. It will be the email address of the user.',
      }),
    ),
  },
  {
    description:
      "These messages contain information about sessions within an environment. The monitored resource is 'Environment'.",
  },
)

export const GoogleCloudLocationLocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"} ',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: "us-east1".' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const GoogleCloudLocationListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(GoogleCloudLocationLocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const GoogleIamV1AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const GoogleIamV1AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, storage.googleapis.com, cloudsql.googleapis.com. allServices is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs.If there are AuditConfigs for both allServices and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted.Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts jose@example.com from DATA_READ logging, and aliya@example.com from DATA_WRITE logging.',
  },
)

export const GoogleTypeExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const GoogleIamV1BindingSchema = t.Object(
  {
    condition: t.Optional(GoogleTypeExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. members can have the following values: allUsers: A special identifier that represents anyone who is on the internet; with or without a Google account. allAuthenticatedUsers: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. user:{emailid}: An email address that represents a specific Google account. For example, alice@example.com . serviceAccount:{emailid}: An email address that represents a Google service account. For example, my-other-app@appspot.gserviceaccount.com. serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]: An identifier for a Kubernetes service account (https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, my-project.svc.id.goog[my-namespace/my-kubernetes-sa]. group:{emailid}: An email address that represents a Google group. For example, admins@example.com. domain:{domain}: The G Suite domain (primary) that represents all the users of that domain. For example, google.com or example.com. deleted:user:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a user that has been recently deleted. For example, alice@example.com?uid=123456789012345678901. If the user is recovered, this value reverts to user:{emailid} and the recovered user retains the role in the binding. deleted:serviceAccount:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901. If the service account is undeleted, this value reverts to serviceAccount:{emailid} and the undeleted service account retains the role in the binding. deleted:group:{emailid}?uid={uniqueid}: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, admins@example.com?uid=123456789012345678901. If the group is recovered, this value reverts to group:{emailid} and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of members, or principals. For example, roles/viewer, roles/editor, or roles/owner.',
      }),
    ),
  },
  { description: 'Associates members, or principals, with a role.' },
)

export const GoogleIamV1PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of members, or principals, with a role. Optionally, may specify a condition that determines how and when the bindings are applied. Each of the bindings must contain at least one principal.The bindings in a Policy can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the bindings grant 50 different roles to user:alice@example.com, and not to any other principal, then you can add another 1,450 principals to the bindings in the Policy.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An etag is returned in the response to getIamPolicy, and systems are expected to put that etag in the request to setIamPolicy to ensure that their change will be applied to the same version of the policy.Important: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy.Valid values are 0, 1, and 3. Requests that specify an invalid value are rejected.Any operation that affects conditional role bindings must specify version 3. This requirement applies to the following operations: Getting a policy that includes a conditional role binding Adding a conditional role binding to a policy Changing a conditional role binding in a policy Removing any role binding, with or without a condition, from a policy that includes conditionsImportant: If you use IAM Conditions, you must include the etag field whenever you call setIamPolicy. If you omit this field, then IAM allows you to overwrite a version 3 policy with a version 1 policy, and all of the conditions in the version 3 policy are lost.If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset.To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
  },
)

export const GoogleIamV1SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(GoogleIamV1PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
      }),
    ),
  },
  { description: 'Request message for SetIamPolicy method.' },
)

export const GoogleIamV1TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for TestIamPermissions method.' },
)

export const GoogleIamV1TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for TestIamPermissions method.' },
)

export const GoogleLongrunningCancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)
