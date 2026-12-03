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

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema = Type.Object(
  {
    asset: Type.Optional(
      Type.String({
        description:
          'Resource name of one of the assets with failing security policy application. Populated for a lake or zone resource only.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ActionFailedSecurityPolicyApply',
    description:
      'Failed to apply security policy to the managed resource(s) under a lake, zone or an asset. For a lake or zone resource, one or more underlying assets has a failure applying security policy to the associated managed resource.',
  },
)

export type GoogleCloudDataplexV1ActionFailedSecurityPolicyApply = Static<
  typeof GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema
>

export const GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema = Type.Object(
  {
    existingSchema: Type.Optional(
      Type.String({
        description:
          'The existing and expected schema of the table. The schema is provided as a JSON formatted structure listing columns and data types.',
      }),
    ),
    newSchema: Type.Optional(
      Type.String({
        description:
          'The new and incompatible schema within the table. The schema is provided as a JSON formatted structured listing columns and data types.',
      }),
    ),
    sampledDataLocations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of data locations sampled and used for format/schema inference.',
      }),
    ),
    schemaChange: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCHEMA_CHANGE_UNSPECIFIED'),
          Type.Literal('INCOMPATIBLE'),
          Type.Literal('MODIFIED'),
        ],
        { description: 'Whether the action relates to a schema that is incompatible or modified.' },
      ),
    ),
    table: Type.Optional(
      Type.String({ description: 'The name of the table containing invalid data.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ActionIncompatibleDataSchema',
    description: 'Action details for incompatible schemas detected by discovery.',
  },
)

export type GoogleCloudDataplexV1ActionIncompatibleDataSchema = Static<
  typeof GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataFormatSchema = Type.Object(
  {
    expectedFormat: Type.Optional(
      Type.String({ description: 'The expected data format of the entity.' }),
    ),
    newFormat: Type.Optional(
      Type.String({ description: 'The new unexpected data format within the entity.' }),
    ),
    sampledDataLocations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of data locations sampled and used for format/schema inference.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ActionInvalidDataFormat',
    description: 'Action details for invalid or unsupported data files detected by discovery.',
  },
)

export type GoogleCloudDataplexV1ActionInvalidDataFormat = Static<
  typeof GoogleCloudDataplexV1ActionInvalidDataFormatSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDataplexV1ActionInvalidDataOrganization',
    description: 'Action details for invalid data arrangement.',
  },
)

export type GoogleCloudDataplexV1ActionInvalidDataOrganization = Static<
  typeof GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataPartitionSchema = Type.Object(
  {
    expectedStructure: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARTITION_STRUCTURE_UNSPECIFIED'),
          Type.Literal('CONSISTENT_KEYS'),
          Type.Literal('HIVE_STYLE_KEYS'),
        ],
        { description: 'The issue type of InvalidDataPartition.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ActionInvalidDataPartition',
    description: 'Action details for invalid or unsupported partitions detected by discovery.',
  },
)

export type GoogleCloudDataplexV1ActionInvalidDataPartition = Static<
  typeof GoogleCloudDataplexV1ActionInvalidDataPartitionSchema
>

export const GoogleCloudDataplexV1ActionMissingDataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDataplexV1ActionMissingData',
    description: 'Action details for absence of data detected by discovery.',
  },
)

export type GoogleCloudDataplexV1ActionMissingData = Static<
  typeof GoogleCloudDataplexV1ActionMissingDataSchema
>

export const GoogleCloudDataplexV1ActionMissingResourceSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDataplexV1ActionMissingResource',
    description: 'Action details for resource references in assets that cannot be located.',
  },
)

export type GoogleCloudDataplexV1ActionMissingResource = Static<
  typeof GoogleCloudDataplexV1ActionMissingResourceSchema
>

export const GoogleCloudDataplexV1ActionUnauthorizedResourceSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDataplexV1ActionUnauthorizedResource',
    description:
      'Action details for unauthorized resource issues raised to indicate that the service account associated with the lake instance is not authorized to access or manage the resource associated with an asset.',
  },
)

export type GoogleCloudDataplexV1ActionUnauthorizedResource = Static<
  typeof GoogleCloudDataplexV1ActionUnauthorizedResourceSchema
>

export const GoogleCloudDataplexV1ActionSchema = Type.Object(
  {
    asset: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
        readOnly: true,
      }),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('CATEGORY_UNSPECIFIED'),
          Type.Literal('RESOURCE_MANAGEMENT'),
          Type.Literal('SECURITY_POLICY'),
          Type.Literal('DATA_DISCOVERY'),
        ],
        { description: 'The category of issue associated with the action.' },
      ),
    ),
    dataLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).',
      }),
    ),
    detectTime: Type.Optional(
      Type.String({ description: 'The time that the issue was detected.' }),
    ),
    failedSecurityPolicyApply: Type.Optional(
      GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema,
    ),
    incompatibleDataSchema: Type.Optional(GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema),
    invalidDataFormat: Type.Optional(GoogleCloudDataplexV1ActionInvalidDataFormatSchema),
    invalidDataOrganization: Type.Optional(
      GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema,
    ),
    invalidDataPartition: Type.Optional(GoogleCloudDataplexV1ActionInvalidDataPartitionSchema),
    issue: Type.Optional(
      Type.String({ description: 'Detailed description of the issue requiring action.' }),
    ),
    lake: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        readOnly: true,
      }),
    ),
    missingData: Type.Optional(GoogleCloudDataplexV1ActionMissingDataSchema),
    missingResource: Type.Optional(GoogleCloudDataplexV1ActionMissingResourceSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the action, of the form: projects/{project}/locations/{location}/lakes/{lake}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/assets/{asset}/actions/{action}.',
        readOnly: true,
      }),
    ),
    unauthorizedResource: Type.Optional(GoogleCloudDataplexV1ActionUnauthorizedResourceSchema),
    zone: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Action',
    description: 'Action represents an issue requiring administrator action for resolution.',
  },
)

export type GoogleCloudDataplexV1Action = Static<typeof GoogleCloudDataplexV1ActionSchema>

export const GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema = Type.Object(
  {
    delimiter: Type.Optional(
      Type.String({
        description: "Optional. The delimiter being used to separate values. This defaults to ','.",
      }),
    ),
    disableTypeInference: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description: 'Optional. The character encoding of the data. The default is UTF-8.',
      }),
    ),
    headerRows: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetDiscoverySpecCsvOptions',
    description: 'Describe CSV and similar semi-structured data formats.',
  },
)

export type GoogleCloudDataplexV1AssetDiscoverySpecCsvOptions = Static<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema = Type.Object(
  {
    disableTypeInference: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description: 'Optional. The character encoding of the data. The default is UTF-8.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetDiscoverySpecJsonOptions',
    description: 'Describe JSON data format.',
  },
)

export type GoogleCloudDataplexV1AssetDiscoverySpecJsonOptions = Static<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecSchema = Type.Object(
  {
    csvOptions: Type.Optional(GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Optional. Whether discovery is enabled.' }),
    ),
    excludePatterns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      }),
    ),
    includePatterns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      }),
    ),
    jsonOptions: Type.Optional(GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema),
    schedule: Type.Optional(
      Type.String({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetDiscoverySpec',
    description: 'Settings to manage the metadata discovery and publishing for an asset.',
  },
)

export type GoogleCloudDataplexV1AssetDiscoverySpec = Static<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecSchema
>

export const GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema = Type.Object(
  {
    dataItems: Type.Optional(
      Type.String({ description: 'The count of data items within the referenced resource.' }),
    ),
    dataSize: Type.Optional(
      Type.String({
        description: 'The number of stored data bytes within the referenced resource.',
      }),
    ),
    filesets: Type.Optional(
      Type.String({ description: 'The count of fileset entities within the referenced resource.' }),
    ),
    tables: Type.Optional(
      Type.String({ description: 'The count of table entities within the referenced resource.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetDiscoveryStatusStats',
    description: 'The aggregated data statistics for the asset reported by discovery.',
  },
)

export type GoogleCloudDataplexV1AssetDiscoveryStatusStats = Static<
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema
>

export const GoogleCloudDataplexV1AssetDiscoveryStatusSchema = Type.Object(
  {
    lastRunDuration: Type.Optional(
      Type.String({ description: 'The duration of the last discovery run.' }),
    ),
    lastRunTime: Type.Optional(
      Type.String({ description: 'The start time of the last discovery run.' }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Additional information about the current state.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('SCHEDULED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('PAUSED'),
          Type.Literal('DISABLED'),
        ],
        { description: 'The current status of the discovery feature.' },
      ),
    ),
    stats: Type.Optional(GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema),
    updateTime: Type.Optional(Type.String({ description: 'Last update time of the status.' })),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetDiscoveryStatus',
    description: 'Status of discovery for an asset.',
  },
)

export type GoogleCloudDataplexV1AssetDiscoveryStatus = Static<
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusSchema
>

export const GoogleCloudDataplexV1AssetResourceSpecSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Relative name of the cloud resource that contains the data that is being managed within a lake. For example: projects/{project_number}/buckets/{bucket_id} projects/{project_number}/datasets/{dataset_id}',
      }),
    ),
    readAccessMode: Type.Optional(
      Type.Union(
        [Type.Literal('ACCESS_MODE_UNSPECIFIED'), Type.Literal('DIRECT'), Type.Literal('MANAGED')],
        {
          description:
            'Optional. Determines how read permissions are handled for each asset and their associated tables. Only available to storage buckets assets.',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('STORAGE_BUCKET'),
          Type.Literal('BIGQUERY_DATASET'),
        ],
        { description: 'Required. Immutable. Type of resource.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetResourceSpec',
    description: 'Identifies the cloud resource that is referenced by this asset.',
  },
)

export type GoogleCloudDataplexV1AssetResourceSpec = Static<
  typeof GoogleCloudDataplexV1AssetResourceSpecSchema
>

export const GoogleCloudDataplexV1AssetResourceStatusSchema = Type.Object(
  {
    managedAccessIdentity: Type.Optional(
      Type.String({
        description: 'Output only. Service account associated with the BigQuery Connection.',
        readOnly: true,
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Additional information about the current state.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('READY'), Type.Literal('ERROR')],
        { description: 'The current state of the managed resource.' },
      ),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Last update time of the status.' })),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetResourceStatus',
    description: 'Status of the resource referenced by an asset.',
  },
)

export type GoogleCloudDataplexV1AssetResourceStatus = Static<
  typeof GoogleCloudDataplexV1AssetResourceStatusSchema
>

export const GoogleCloudDataplexV1AssetSecurityStatusSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Additional information about the current state.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('READY'),
          Type.Literal('APPLYING'),
          Type.Literal('ERROR'),
        ],
        {
          description: 'The current state of the security policy applied to the attached resource.',
        },
      ),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Last update time of the status.' })),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetSecurityStatus',
    description:
      'Security policy status of the asset. Data security policy, i.e., readers, writers & owners, should be specified in the lake/zone/asset IAM policy.',
  },
)

export type GoogleCloudDataplexV1AssetSecurityStatus = Static<
  typeof GoogleCloudDataplexV1AssetSecurityStatusSchema
>

export const GoogleCloudDataplexV1AssetSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the asset was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional. Description of the asset.' })),
    discoverySpec: Type.Optional(GoogleCloudDataplexV1AssetDiscoverySpecSchema),
    discoveryStatus: Type.Optional(GoogleCloudDataplexV1AssetDiscoveryStatusSchema),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. User friendly display name.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User defined labels for the asset.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
        readOnly: true,
      }),
    ),
    resourceSpec: Type.Optional(GoogleCloudDataplexV1AssetResourceSpecSchema),
    resourceStatus: Type.Optional(GoogleCloudDataplexV1AssetResourceStatusSchema),
    securityStatus: Type.Optional(GoogleCloudDataplexV1AssetSecurityStatusSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ACTION_REQUIRED'),
        ],
        { description: 'Output only. Current state of the asset.', readOnly: true },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the asset was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Asset',
    description:
      'An asset represents a cloud resource that is being managed within a lake as a member of a zone.',
  },
)

export type GoogleCloudDataplexV1Asset = Static<typeof GoogleCloudDataplexV1AssetSchema>

export const GoogleCloudDataplexV1AssetStatusSchema = Type.Object(
  {
    activeAssets: Type.Optional(Type.Integer({ description: 'Number of active assets.' })),
    securityPolicyApplyingAssets: Type.Optional(
      Type.Integer({
        description:
          'Number of assets that are in process of updating the security policy on attached resources.',
      }),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Last update time of the status.' })),
  },
  {
    ref: 'GoogleCloudDataplexV1AssetStatus',
    description: 'Aggregated status of the underlying assets of a lake or zone.',
  },
)

export type GoogleCloudDataplexV1AssetStatus = Static<typeof GoogleCloudDataplexV1AssetStatusSchema>

export const GoogleCloudDataplexV1CancelJobRequestSchema = Type.Object(
  {},
  { ref: 'GoogleCloudDataplexV1CancelJobRequest', description: 'Cancel task jobs.' },
)

export type GoogleCloudDataplexV1CancelJobRequest = Static<
  typeof GoogleCloudDataplexV1CancelJobRequestSchema
>

export const GoogleCloudDataplexV1ContentNotebookSchema = Type.Object(
  {
    kernelType: Type.Optional(
      Type.Union([Type.Literal('KERNEL_TYPE_UNSPECIFIED'), Type.Literal('PYTHON3')], {
        description: 'Required. Kernel Type of the notebook.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ContentNotebook',
    description: 'Configuration for Notebook content.',
  },
)

export type GoogleCloudDataplexV1ContentNotebook = Static<
  typeof GoogleCloudDataplexV1ContentNotebookSchema
>

export const GoogleCloudDataplexV1ContentSqlScriptSchema = Type.Object(
  {
    engine: Type.Optional(
      Type.Union([Type.Literal('QUERY_ENGINE_UNSPECIFIED'), Type.Literal('SPARK')], {
        description: 'Required. Query Engine to be used for the Sql Query.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ContentSqlScript',
    description: 'Configuration for the Sql Script content.',
  },
)

export type GoogleCloudDataplexV1ContentSqlScript = Static<
  typeof GoogleCloudDataplexV1ContentSqlScriptSchema
>

export const GoogleCloudDataplexV1ContentSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Content creation time.', readOnly: true }),
    ),
    dataText: Type.Optional(
      Type.String({ description: 'Required. Content data in string format.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the content.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User defined labels for the content.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
        readOnly: true,
      }),
    ),
    notebook: Type.Optional(GoogleCloudDataplexV1ContentNotebookSchema),
    path: Type.Optional(
      Type.String({
        description:
          'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
      }),
    ),
    sqlScript: Type.Optional(GoogleCloudDataplexV1ContentSqlScriptSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the content was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Content',
    description: 'Content represents a user-visible notebook or a sql script',
  },
)

export type GoogleCloudDataplexV1Content = Static<typeof GoogleCloudDataplexV1ContentSchema>

export const GoogleCloudDataplexV1DataAccessSpecSchema = Type.Object(
  {
    readers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on data stored within resources.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataAccessSpec',
    description:
      'DataAccessSpec holds the access control configuration to be enforced on data stored within resources (eg: rows, columns in BigQuery Tables). When associated with data, the data is only accessible to principals explicitly granted access through the DataAccessSpec. Principals with access to the containing resource are not implicitly granted access.',
  },
)

export type GoogleCloudDataplexV1DataAccessSpec = Static<
  typeof GoogleCloudDataplexV1DataAccessSpecSchema
>

export const GoogleCloudDataplexV1ResourceAccessSpecSchema = Type.Object(
  {
    owners: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. The set of principals to be granted owner role on the resource.',
      }),
    ),
    readers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on the resource.',
      }),
    ),
    writers: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. The set of principals to be granted writer role on the resource.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ResourceAccessSpec',
    description:
      'ResourceAccessSpec holds the access control configuration to be enforced on the resources, for example, Cloud Storage bucket, BigQuery dataset, BigQuery table.',
  },
)

export type GoogleCloudDataplexV1ResourceAccessSpec = Static<
  typeof GoogleCloudDataplexV1ResourceAccessSpecSchema
>

export const GoogleCloudDataplexV1DataAttributeSchema = Type.Object(
  {
    attributeCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of child attributes present for this attribute.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the DataAttribute was created.',
        readOnly: true,
      }),
    ),
    dataAccessSpec: Type.Optional(GoogleCloudDataplexV1DataAccessSpecSchema),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the DataAttribute.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. User friendly display name.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User-defined labels for the DataAttribute.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the dataAttribute, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}.',
        readOnly: true,
      }),
    ),
    parentId: Type.Optional(
      Type.String({
        description:
          'Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4',
      }),
    ),
    resourceAccessSpec: Type.Optional(GoogleCloudDataplexV1ResourceAccessSpecSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the DataAttribute was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataAttribute',
    description:
      'Denotes one dataAttribute in a dataTaxonomy, for example, PII. DataAttribute resources can be defined in a hierarchy. A single dataAttribute resource can contain specs of multiple types PII - ResourceAccessSpec : - readers :foo@bar.com - DataAccessSpec : - readers :bar@foo.com ',
  },
)

export type GoogleCloudDataplexV1DataAttribute = Static<
  typeof GoogleCloudDataplexV1DataAttributeSchema
>

export const GoogleCloudDataplexV1DataAttributeBindingPathSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. List of attributes to be associated with the path of the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The name identifier of the path. Nested columns should be of the form: 'address.city'.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataAttributeBindingPath',
    description:
      'Represents a subresource of the given resource, and associated bindings with it. Currently supported subresources are column and partition schema fields within a table.',
  },
)

export type GoogleCloudDataplexV1DataAttributeBindingPath = Static<
  typeof GoogleCloudDataplexV1DataAttributeBindingPathSchema
>

export const GoogleCloudDataplexV1DataAttributeBindingSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the DataAttributeBinding was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the DataAttributeBinding.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. User friendly display name.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User-defined labels for the DataAttributeBinding.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the Data Attribute Binding, of the form: projects/{project_number}/locations/{location}/dataAttributeBindings/{data_attribute_binding_id}',
        readOnly: true,
      }),
    ),
    paths: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataAttributeBindingPathSchema, {
        description:
          'Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.',
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description:
          'Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the DataAttributeBinding was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataAttributeBinding',
    description:
      "DataAttributeBinding represents binding of attributes to resources. Eg: Bind 'CustomerInfo' entity with 'PII' attribute.",
  },
)

export type GoogleCloudDataplexV1DataAttributeBinding = Static<
  typeof GoogleCloudDataplexV1DataAttributeBindingSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema =
  Type.Object(
    {
      average: Type.Optional(
        Type.Number({
          description:
            'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      max: Type.Optional(
        Type.Number({
          description:
            'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      min: Type.Optional(
        Type.Number({
          description:
            'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      quartiles: Type.Optional(
        Type.Array(Type.Number(), {
          description:
            'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
        }),
      ),
      standardDeviation: Type.Optional(
        Type.Number({
          description:
            'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfo',
      description: 'The profile information for a double type field.',
    },
  )

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfo = Static<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema =
  Type.Object(
    {
      average: Type.Optional(
        Type.Number({
          description:
            'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      max: Type.Optional(
        Type.String({
          description:
            'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      min: Type.Optional(
        Type.String({
          description:
            'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
      quartiles: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
        }),
      ),
      standardDeviation: Type.Optional(
        Type.Number({
          description:
            'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfo',
      description: 'The profile information for an integer type field.',
    },
  )

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfo = Static<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema =
  Type.Object(
    {
      averageLength: Type.Optional(
        Type.Number({ description: 'Average length of non-null values in the scanned data.' }),
      ),
      maxLength: Type.Optional(
        Type.String({ description: 'Maximum length of non-null values in the scanned data.' }),
      ),
      minLength: Type.Optional(
        Type.String({ description: 'Minimum length of non-null values in the scanned data.' }),
      ),
    },
    {
      ref: 'GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfo',
      description: 'The profile information for a string type field.',
    },
  )

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfo = Static<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema =
  Type.Object(
    {
      count: Type.Optional(
        Type.String({ description: 'Count of the corresponding value in the scanned data.' }),
      ),
      value: Type.Optional(Type.String({ description: 'String value of a top N non-null value.' })),
    },
    {
      ref: 'GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValue',
      description: 'Top N non-null values in the scanned data.',
    },
  )

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValue = Static<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema = Type.Object(
  {
    distinctRatio: Type.Optional(
      Type.Number({
        description:
          'Ratio of rows with distinct values against total scanned rows. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
      }),
    ),
    doubleProfile: Type.Optional(
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema,
    ),
    integerProfile: Type.Optional(
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema,
    ),
    nullRatio: Type.Optional(
      Type.Number({ description: 'Ratio of rows with null value against total scanned rows.' }),
    ),
    stringProfile: Type.Optional(
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema,
    ),
    topNValues: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema, {
        description:
          'The list of top N non-null values and number of times they occur in the scanned data. N is 10 or equal to the number of distinct values in the field, whichever is smaller. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfo',
    description: 'The profile information for each field type.',
  },
)

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfo = Static<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.String({
        description:
          'The mode of the field. Possible values include: REQUIRED, if it is a required field. NULLABLE, if it is an optional field. REPEATED, if it is a repeated field.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the field.' })),
    profile: Type.Optional(GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The data type retrieved from the schema of the data source. For instance, for a BigQuery native table, it is the BigQuery Table Schema (https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#tablefieldschema). For a Dataplex Entity, it is the Entity Schema (https://cloud.google.com/dataplex/docs/reference/rpc/google.cloud.dataplex.v1#type_3).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataProfileResultProfileField',
    description: 'A field within a table.',
  },
)

export type GoogleCloudDataplexV1DataProfileResultProfileField = Static<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataProfileResultProfileFieldSchema, {
        description: 'List of fields with structural and profile information for each field.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataProfileResultProfile',
    description: 'Contains name, type, mode and field type specific profile information.',
  },
)

export type GoogleCloudDataplexV1DataProfileResultProfile = Static<
  typeof GoogleCloudDataplexV1DataProfileResultProfileSchema
>

export const GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema = Type.Object(
  {
    end: Type.Optional(Type.String({ description: 'Value that marks the end of the range.' })),
    field: Type.Optional(
      Type.String({
        description:
          'The field that contains values which monotonically increases over time (e.g. a timestamp column).',
      }),
    ),
    start: Type.Optional(Type.String({ description: 'Value that marks the start of the range.' })),
  },
  {
    ref: 'GoogleCloudDataplexV1ScannedDataIncrementalField',
    description: 'A data range denoted by a pair of start/end values of a field.',
  },
)

export type GoogleCloudDataplexV1ScannedDataIncrementalField = Static<
  typeof GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema
>

export const GoogleCloudDataplexV1ScannedDataSchema = Type.Object(
  { incrementalField: Type.Optional(GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema) },
  {
    ref: 'GoogleCloudDataplexV1ScannedData',
    description: 'The data scanned during processing (e.g. in incremental DataScan)',
  },
)

export type GoogleCloudDataplexV1ScannedData = Static<typeof GoogleCloudDataplexV1ScannedDataSchema>

export const GoogleCloudDataplexV1DataProfileResultSchema = Type.Object(
  {
    profile: Type.Optional(GoogleCloudDataplexV1DataProfileResultProfileSchema),
    rowCount: Type.Optional(Type.String({ description: 'The count of rows scanned.' })),
    scannedData: Type.Optional(GoogleCloudDataplexV1ScannedDataSchema),
  },
  {
    ref: 'GoogleCloudDataplexV1DataProfileResult',
    description:
      'DataProfileResult defines the output of DataProfileScan. Each field of the table will have field type specific profile result.',
  },
)

export type GoogleCloudDataplexV1DataProfileResult = Static<
  typeof GoogleCloudDataplexV1DataProfileResultSchema
>

export const GoogleCloudDataplexV1DataProfileSpecSchema = Type.Object(
  {},
  { ref: 'GoogleCloudDataplexV1DataProfileSpec', description: 'DataProfileScan related setting.' },
)

export type GoogleCloudDataplexV1DataProfileSpec = Static<
  typeof GoogleCloudDataplexV1DataProfileSpecSchema
>

export const GoogleCloudDataplexV1DataQualityDimensionResultSchema = Type.Object(
  {
    passed: Type.Optional(Type.Boolean({ description: 'Whether the dimension passed or failed.' })),
  },
  {
    ref: 'GoogleCloudDataplexV1DataQualityDimensionResult',
    description:
      'DataQualityDimensionResult provides a more detailed, per-dimension view of the results.',
  },
)

export type GoogleCloudDataplexV1DataQualityDimensionResult = Static<
  typeof GoogleCloudDataplexV1DataQualityDimensionResultSchema
>

export const GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleNonNullExpectation',
    description: 'Evaluates whether each column value is null.',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleNonNullExpectation = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema = Type.Object(
  {
    maxValue: Type.Optional(
      Type.String({
        description:
          'Optional. The maximum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
      }),
    ),
    minValue: Type.Optional(
      Type.String({
        description:
          'Optional. The minimum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
      }),
    ),
    strictMaxEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Whether each value needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
      }),
    ),
    strictMinEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Whether each value needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleRangeExpectation',
    description: 'Evaluates whether each column value lies between a specified range.',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleRangeExpectation = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema = Type.Object(
  {
    regex: Type.Optional(
      Type.String({ description: 'A regular expression the column value is expected to match.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleRegexExpectation',
    description: 'Evaluates whether each column value matches a specified regex.',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleRegexExpectation = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema = Type.Object(
  { sqlExpression: Type.Optional(Type.String({ description: 'The SQL expression.' })) },
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleRowConditionExpectation',
    description:
      'Evaluates whether each row passes the specified condition.The SQL expression needs to use BigQuery standard SQL syntax and should produce a boolean value per row as the result.Example: col1 >= 0 AND col2 < 10',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleRowConditionExpectation = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(Type.String(), { description: 'Expected values for the column value.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleSetExpectation',
    description: 'Evaluates whether each column value is contained by a specified set.',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleSetExpectation = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema = Type.Object(
  {
    maxValue: Type.Optional(
      Type.String({
        description:
          'The maximum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
      }),
    ),
    minValue: Type.Optional(
      Type.String({
        description:
          'The minimum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
      }),
    ),
    statistic: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATISTIC_UNDEFINED'),
          Type.Literal('MEAN'),
          Type.Literal('MIN'),
          Type.Literal('MAX'),
        ],
        { description: 'The aggregate metric to evaluate.' },
      ),
    ),
    strictMaxEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether column statistic needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
      }),
    ),
    strictMinEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether column statistic needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectation',
    description: 'Evaluates whether the column aggregate statistic lies between a specified range.',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectation = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema = Type.Object(
  { sqlExpression: Type.Optional(Type.String({ description: 'The SQL expression.' })) },
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleTableConditionExpectation',
    description:
      'Evaluates whether the provided expression is true.The SQL expression needs to use BigQuery standard SQL syntax and should produce a scalar boolean result.Example: MIN(col1) >= 0',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleTableConditionExpectation = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleUniquenessExpectation',
    description: 'Evaluates whether the column has duplicates.',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleUniquenessExpectation = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleSchema = Type.Object(
  {
    column: Type.Optional(
      Type.String({
        description: 'Optional. The unnested column which this rule is evaluated against.',
      }),
    ),
    dimension: Type.Optional(
      Type.String({
        description:
          'Required. The dimension a rule belongs to. Results are also aggregated at the dimension level. Supported dimensions are "COMPLETENESS", "ACCURACY", "CONSISTENCY", "VALIDITY", "UNIQUENESS", "INTEGRITY"',
      }),
    ),
    ignoreNull: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Rows with null values will automatically fail a rule, unless ignore_null is true. In that case, such null rows are trivially considered passing.Only applicable to ColumnMap rules.',
      }),
    ),
    nonNullExpectation: Type.Optional(GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema),
    rangeExpectation: Type.Optional(GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema),
    regexExpectation: Type.Optional(GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema),
    rowConditionExpectation: Type.Optional(
      GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema,
    ),
    setExpectation: Type.Optional(GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema),
    statisticRangeExpectation: Type.Optional(
      GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema,
    ),
    tableConditionExpectation: Type.Optional(
      GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema,
    ),
    threshold: Type.Optional(
      Type.Number({
        description:
          'Optional. The minimum ratio of passing_rows / total_rows required to pass this rule, with a range of 0.0, 1.0.0 indicates default value (i.e. 1.0).',
      }),
    ),
    uniquenessExpectation: Type.Optional(
      GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema,
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataQualityRule',
    description: 'A rule captures data quality intent about a data source.',
  },
)

export type GoogleCloudDataplexV1DataQualityRule = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleSchema
>

export const GoogleCloudDataplexV1DataQualityRuleResultSchema = Type.Object(
  {
    evaluatedCount: Type.Optional(
      Type.String({
        description:
          'The number of rows a rule was evaluated against. This field is only valid for ColumnMap type rules.Evaluated count can be configured to either include all rows (default) - with null rows automatically failing rule evaluation, or exclude null rows from the evaluated_count, by setting ignore_nulls = true.',
      }),
    ),
    failingRowsQuery: Type.Optional(
      Type.String({
        description:
          'The query to find rows that did not pass this rule. Only applies to ColumnMap and RowCondition rules.',
      }),
    ),
    nullCount: Type.Optional(
      Type.String({ description: 'The number of rows with null values in the specified column.' }),
    ),
    passRatio: Type.Optional(
      Type.Number({
        description:
          'The ratio of passed_count / evaluated_count. This field is only valid for ColumnMap type rules.',
      }),
    ),
    passed: Type.Optional(Type.Boolean({ description: 'Whether the rule passed or failed.' })),
    passedCount: Type.Optional(
      Type.String({
        description:
          'The number of rows which passed a rule evaluation. This field is only valid for ColumnMap type rules.',
      }),
    ),
    rule: Type.Optional(GoogleCloudDataplexV1DataQualityRuleSchema),
  },
  {
    ref: 'GoogleCloudDataplexV1DataQualityRuleResult',
    description: 'DataQualityRuleResult provides a more detailed, per-rule view of the results.',
  },
)

export type GoogleCloudDataplexV1DataQualityRuleResult = Static<
  typeof GoogleCloudDataplexV1DataQualityRuleResultSchema
>

export const GoogleCloudDataplexV1DataQualityResultSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataQualityDimensionResultSchema, {
        description: 'A list of results at the dimension level.',
      }),
    ),
    passed: Type.Optional(
      Type.Boolean({ description: 'Overall data quality result -- true if all rules passed.' }),
    ),
    rowCount: Type.Optional(Type.String({ description: 'The count of rows processed.' })),
    rules: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataQualityRuleResultSchema, {
        description: 'A list of all the rules in a job, and their results.',
      }),
    ),
    scannedData: Type.Optional(GoogleCloudDataplexV1ScannedDataSchema),
  },
  {
    ref: 'GoogleCloudDataplexV1DataQualityResult',
    description: 'The output of a DataQualityScan.',
  },
)

export type GoogleCloudDataplexV1DataQualityResult = Static<
  typeof GoogleCloudDataplexV1DataQualityResultSchema
>

export const GoogleCloudDataplexV1DataQualitySpecSchema = Type.Object(
  {
    rules: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataQualityRuleSchema, {
        description:
          'The list of rules to evaluate against a data source. At least one rule is required.',
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1DataQualitySpec', description: 'DataQualityScan related setting.' },
)

export type GoogleCloudDataplexV1DataQualitySpec = Static<
  typeof GoogleCloudDataplexV1DataQualitySpecSchema
>

export const GoogleCloudDataplexV1DataSourceSchema = Type.Object(
  {
    entity: Type.Optional(
      Type.String({
        description:
          'Immutable. The Dataplex entity that represents the data source (e.g. BigQuery table) for DataScan, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{entity_id}.',
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description:
          'Immutable. The service-qualified full resource name of the cloud resource for a DataScan job to scan against. The field could be: BigQuery table of type "TABLE" for DataProfileScan/DataQualityScan Format: //bigquery.googleapis.com/projects/PROJECT_ID/datasets/DATASET_ID/tables/TABLE_ID',
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1DataSource', description: 'The data source for DataScan.' },
)

export type GoogleCloudDataplexV1DataSource = Static<typeof GoogleCloudDataplexV1DataSourceSchema>

export const GoogleCloudDataplexV1TriggerOnDemandSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDataplexV1TriggerOnDemand',
    description: 'The scan runs once via RunDataScan API.',
  },
)

export type GoogleCloudDataplexV1TriggerOnDemand = Static<
  typeof GoogleCloudDataplexV1TriggerOnDemandSchema
>

export const GoogleCloudDataplexV1TriggerScheduleSchema = Type.Object(
  {
    cron: Type.Optional(
      Type.String({
        description:
          'Required. Cron (https://en.wikipedia.org/wiki/Cron) schedule for running scans periodically.To explicitly set a timezone in the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database (wikipedia (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List)). For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.This field is required for Schedule scans.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TriggerSchedule',
    description: 'The scan is scheduled to run periodically.',
  },
)

export type GoogleCloudDataplexV1TriggerSchedule = Static<
  typeof GoogleCloudDataplexV1TriggerScheduleSchema
>

export const GoogleCloudDataplexV1TriggerSchema = Type.Object(
  {
    onDemand: Type.Optional(GoogleCloudDataplexV1TriggerOnDemandSchema),
    schedule: Type.Optional(GoogleCloudDataplexV1TriggerScheduleSchema),
  },
  { ref: 'GoogleCloudDataplexV1Trigger', description: 'DataScan scheduling and trigger settings.' },
)

export type GoogleCloudDataplexV1Trigger = Static<typeof GoogleCloudDataplexV1TriggerSchema>

export const GoogleCloudDataplexV1DataScanExecutionSpecSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          'Immutable. The unnested field (of type Date or Timestamp) that contains values which monotonically increase over time.If not specified, a data scan will run for all data in the table.',
      }),
    ),
    trigger: Type.Optional(GoogleCloudDataplexV1TriggerSchema),
  },
  {
    ref: 'GoogleCloudDataplexV1DataScanExecutionSpec',
    description: 'DataScan execution settings.',
  },
)

export type GoogleCloudDataplexV1DataScanExecutionSpec = Static<
  typeof GoogleCloudDataplexV1DataScanExecutionSpecSchema
>

export const GoogleCloudDataplexV1DataScanExecutionStatusSchema = Type.Object(
  {
    latestJobEndTime: Type.Optional(
      Type.String({ description: 'The time when the latest DataScanJob ended.' }),
    ),
    latestJobStartTime: Type.Optional(
      Type.String({ description: 'The time when the latest DataScanJob started.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataScanExecutionStatus',
    description: 'Status of the data scan execution.',
  },
)

export type GoogleCloudDataplexV1DataScanExecutionStatus = Static<
  typeof GoogleCloudDataplexV1DataScanExecutionStatusSchema
>

export const GoogleCloudDataplexV1DataScanSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the scan was created.',
        readOnly: true,
      }),
    ),
    data: Type.Optional(GoogleCloudDataplexV1DataSourceSchema),
    dataProfileResult: Type.Optional(GoogleCloudDataplexV1DataProfileResultSchema),
    dataProfileSpec: Type.Optional(GoogleCloudDataplexV1DataProfileSpecSchema),
    dataQualityResult: Type.Optional(GoogleCloudDataplexV1DataQualityResultSchema),
    dataQualitySpec: Type.Optional(GoogleCloudDataplexV1DataQualitySpecSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional. Description of the scan. Must be between 1-1024 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Optional. User friendly display name. Must be between 1-256 characters.',
      }),
    ),
    executionSpec: Type.Optional(GoogleCloudDataplexV1DataScanExecutionSpecSchema),
    executionStatus: Type.Optional(GoogleCloudDataplexV1DataScanExecutionStatusSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User-defined labels for the scan.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the scan, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ACTION_REQUIRED'),
        ],
        { description: 'Output only. Current state of the DataScan.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_SCAN_TYPE_UNSPECIFIED'),
          Type.Literal('DATA_QUALITY'),
          Type.Literal('DATA_PROFILE'),
        ],
        { description: 'Output only. The type of DataScan.', readOnly: true },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the scan was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataScan',
    description:
      'Represents a user-visible job which provides the insights for the related data source.For example: Data Quality: generates queries based on the rules and runs against the data to get data quality check results. Data Profile: analyzes the data in table(s) and generates insights about the structure, content and relationships (such as null percent, cardinality, min/max/mean, etc).',
  },
)

export type GoogleCloudDataplexV1DataScan = Static<typeof GoogleCloudDataplexV1DataScanSchema>

export const GoogleCloudDataplexV1DataScanEventDataProfileResultSchema = Type.Object(
  {
    rowCount: Type.Optional(
      Type.String({ description: 'The count of rows processed in the data scan job.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataScanEventDataProfileResult',
    description: 'Data profile result for data scan job.',
  },
)

export type GoogleCloudDataplexV1DataScanEventDataProfileResult = Static<
  typeof GoogleCloudDataplexV1DataScanEventDataProfileResultSchema
>

export const GoogleCloudDataplexV1DataScanEventDataQualityResultSchema = Type.Object(
  {
    dimensionPassed: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        description:
          'The result of each dimension for data quality result. The key of the map is the name of the dimension. The value is the bool value depicting whether the dimension result was pass or not.',
      }),
    ),
    passed: Type.Optional(
      Type.Boolean({ description: 'Whether the data quality result was pass or not.' }),
    ),
    rowCount: Type.Optional(
      Type.String({ description: 'The count of rows processed in the data scan job.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataScanEventDataQualityResult',
    description: 'Data quality result for data scan job.',
  },
)

export type GoogleCloudDataplexV1DataScanEventDataQualityResult = Static<
  typeof GoogleCloudDataplexV1DataScanEventDataQualityResultSchema
>

export const GoogleCloudDataplexV1DataScanEventSchema = Type.Object(
  {
    dataProfile: Type.Optional(GoogleCloudDataplexV1DataScanEventDataProfileResultSchema),
    dataQuality: Type.Optional(GoogleCloudDataplexV1DataScanEventDataQualityResultSchema),
    dataSource: Type.Optional(Type.String({ description: 'The data source of the data scan' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time when the data scan job finished.' }),
    ),
    jobId: Type.Optional(
      Type.String({
        description: 'The identifier of the specific data scan job this log entry is for.',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'The message describing the data scan job event.' }),
    ),
    scope: Type.Optional(
      Type.Union(
        [Type.Literal('SCOPE_UNSPECIFIED'), Type.Literal('FULL'), Type.Literal('INCREMENTAL')],
        { description: 'The scope of the data scan (e.g. full, incremental).' },
      ),
    ),
    specVersion: Type.Optional(
      Type.String({
        description: 'A version identifier of the spec which was used to execute this job.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time when the data scan job started to run.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STARTED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The status of the data scan job.' },
      ),
    ),
    trigger: Type.Optional(
      Type.Union(
        [Type.Literal('TRIGGER_UNSPECIFIED'), Type.Literal('ON_DEMAND'), Type.Literal('SCHEDULE')],
        { description: 'The trigger type of the data scan job.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCAN_TYPE_UNSPECIFIED'),
          Type.Literal('DATA_PROFILE'),
          Type.Literal('DATA_QUALITY'),
        ],
        { description: 'The type of the data scan.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataScanEvent',
    description:
      "These messages contain information about the execution of a datascan. The monitored resource is 'DataScan'",
  },
)

export type GoogleCloudDataplexV1DataScanEvent = Static<
  typeof GoogleCloudDataplexV1DataScanEventSchema
>

export const GoogleCloudDataplexV1DataScanJobSchema = Type.Object(
  {
    dataProfileResult: Type.Optional(GoogleCloudDataplexV1DataProfileResultSchema),
    dataProfileSpec: Type.Optional(GoogleCloudDataplexV1DataProfileSpecSchema),
    dataQualityResult: Type.Optional(GoogleCloudDataplexV1DataQualityResultSchema),
    dataQualitySpec: Type.Optional(GoogleCloudDataplexV1DataQualitySpecSchema),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the DataScanJob ended.',
        readOnly: true,
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Output only. Additional information about the current state.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the DataScanJob, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}/jobs/{job_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the DataScanJob was started.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCELING'),
          Type.Literal('CANCELLED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('PENDING'),
        ],
        { description: 'Output only. Execution state for the DataScanJob.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_SCAN_TYPE_UNSPECIFIED'),
          Type.Literal('DATA_QUALITY'),
          Type.Literal('DATA_PROFILE'),
        ],
        { description: 'Output only. The type of the parent DataScan.', readOnly: true },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. System generated globally unique ID for the DataScanJob.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataScanJob',
    description: 'A DataScanJob represents an instance of DataScan execution.',
  },
)

export type GoogleCloudDataplexV1DataScanJob = Static<typeof GoogleCloudDataplexV1DataScanJobSchema>

export const GoogleCloudDataplexV1DataTaxonomySchema = Type.Object(
  {
    attributeCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of attributes in the DataTaxonomy.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the DataTaxonomy was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the DataTaxonomy.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. User friendly display name.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User-defined labels for the DataTaxonomy.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the DataTaxonomy, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{data_taxonomy_id}.',
        readOnly: true,
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the dataTaxonomy. This ID will be different if the DataTaxonomy is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the DataTaxonomy was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DataTaxonomy',
    description:
      "DataTaxonomy represents a set of hierarchical DataAttributes resources, grouped with a common theme Eg: 'SensitiveDataTaxonomy' can have attributes to manage PII data. It is defined at project level.",
  },
)

export type GoogleCloudDataplexV1DataTaxonomy = Static<
  typeof GoogleCloudDataplexV1DataTaxonomySchema
>

export const GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of action. Eg. IncompatibleDataSchema, InvalidDataFormat',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DiscoveryEventActionDetails',
    description: 'Details about the action.',
  },
)

export type GoogleCloudDataplexV1DiscoveryEventActionDetails = Static<
  typeof GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A list of discovery configuration parameters in effect. The keys are the field paths within DiscoverySpec. Eg. includePatterns, excludePatterns, csvOptions.disableTypeInference, etc.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DiscoveryEventConfigDetails',
    description: 'Details about configuration events.',
  },
)

export type GoogleCloudDataplexV1DiscoveryEventConfigDetails = Static<
  typeof GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema = Type.Object(
  {
    entity: Type.Optional(
      Type.String({
        description:
          'The name of the entity resource. The name is the fully-qualified resource name.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('ENTITY_TYPE_UNSPECIFIED'), Type.Literal('TABLE'), Type.Literal('FILESET')],
        { description: 'The type of the entity resource.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DiscoveryEventEntityDetails',
    description: 'Details about the entity.',
  },
)

export type GoogleCloudDataplexV1DiscoveryEventEntityDetails = Static<
  typeof GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema = Type.Object(
  {
    entity: Type.Optional(
      Type.String({
        description:
          'The name to the containing entity resource. The name is the fully-qualified resource name.',
      }),
    ),
    partition: Type.Optional(
      Type.String({
        description:
          'The name to the partition resource. The name is the fully-qualified resource name.',
      }),
    ),
    sampledDataLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The locations of the data items (e.g., a Cloud Storage objects) sampled for metadata inference.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('ENTITY_TYPE_UNSPECIFIED'), Type.Literal('TABLE'), Type.Literal('FILESET')],
        { description: 'The type of the containing entity resource.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1DiscoveryEventPartitionDetails',
    description: 'Details about the partition.',
  },
)

export type GoogleCloudDataplexV1DiscoveryEventPartitionDetails = Static<
  typeof GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventSchema = Type.Object(
  {
    action: Type.Optional(GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema),
    assetId: Type.Optional(Type.String({ description: 'The id of the associated asset.' })),
    config: Type.Optional(GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema),
    dataLocation: Type.Optional(
      Type.String({ description: 'The data location associated with the event.' }),
    ),
    entity: Type.Optional(GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema),
    lakeId: Type.Optional(Type.String({ description: 'The id of the associated lake.' })),
    message: Type.Optional(Type.String({ description: 'The log message.' })),
    partition: Type.Optional(GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('CONFIG'),
          Type.Literal('ENTITY_CREATED'),
          Type.Literal('ENTITY_UPDATED'),
          Type.Literal('ENTITY_DELETED'),
          Type.Literal('PARTITION_CREATED'),
          Type.Literal('PARTITION_UPDATED'),
          Type.Literal('PARTITION_DELETED'),
        ],
        { description: 'The type of the event being logged.' },
      ),
    ),
    zoneId: Type.Optional(Type.String({ description: 'The id of the associated zone.' })),
  },
  {
    ref: 'GoogleCloudDataplexV1DiscoveryEvent',
    description: 'The payload associated with Discovery data processing.',
  },
)

export type GoogleCloudDataplexV1DiscoveryEvent = Static<
  typeof GoogleCloudDataplexV1DiscoveryEventSchema
>

export const GoogleCloudDataplexV1StorageAccessSchema = Type.Object(
  {
    read: Type.Optional(
      Type.Union(
        [Type.Literal('ACCESS_MODE_UNSPECIFIED'), Type.Literal('DIRECT'), Type.Literal('MANAGED')],
        {
          description:
            'Output only. Describes the read access mechanism of the data. Not user settable.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1StorageAccess',
    description: 'Describes the access mechanism of the data within its storage location.',
  },
)

export type GoogleCloudDataplexV1StorageAccess = Static<
  typeof GoogleCloudDataplexV1StorageAccessSchema
>

export const GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema = Type.Object(
  {
    compatible: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the entity is compatible and can be represented in the metadata store.',
        readOnly: true,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Output only. Provides additional detail if the entity is incompatible with the metadata store.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1EntityCompatibilityStatusCompatibility',
    description: 'Provides compatibility information for a specific metadata store.',
  },
)

export type GoogleCloudDataplexV1EntityCompatibilityStatusCompatibility = Static<
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema
>

export const GoogleCloudDataplexV1EntityCompatibilityStatusSchema = Type.Object(
  {
    bigquery: Type.Optional(GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema),
    hiveMetastore: Type.Optional(GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema),
  },
  {
    ref: 'GoogleCloudDataplexV1EntityCompatibilityStatus',
    description: 'Provides compatibility information for various metadata stores.',
  },
)

export type GoogleCloudDataplexV1EntityCompatibilityStatus = Static<
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusSchema
>

export const GoogleCloudDataplexV1StorageFormatCsvOptionsSchema = Type.Object(
  {
    delimiter: Type.Optional(
      Type.String({
        description: "Optional. The delimiter used to separate values. Defaults to ','.",
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description:
          'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8", and "ISO-8859-1". Defaults to UTF-8 if unspecified.',
      }),
    ),
    headerRows: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows. Defaults to 0.',
      }),
    ),
    quote: Type.Optional(
      Type.String({
        description:
          "Optional. The character used to quote column values. Accepts '\"' (double quotation mark) or ''' (single quotation mark). Defaults to '\"' (double quotation mark) if unspecified.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1StorageFormatCsvOptions',
    description: 'Describes CSV and similar semi-structured data formats.',
  },
)

export type GoogleCloudDataplexV1StorageFormatCsvOptions = Static<
  typeof GoogleCloudDataplexV1StorageFormatCsvOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema = Type.Object(
  {
    metadataLocation: Type.Optional(
      Type.String({
        description:
          'Optional. The location of where the iceberg metadata is present, must be within the table path',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1StorageFormatIcebergOptions',
    description: 'Describes Iceberg data format.',
  },
)

export type GoogleCloudDataplexV1StorageFormatIcebergOptions = Static<
  typeof GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatJsonOptionsSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.String({
        description:
          'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8" and "ISO-8859-1". Defaults to UTF-8 if not specified.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1StorageFormatJsonOptions',
    description: 'Describes JSON data format.',
  },
)

export type GoogleCloudDataplexV1StorageFormatJsonOptions = Static<
  typeof GoogleCloudDataplexV1StorageFormatJsonOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatSchema = Type.Object(
  {
    compressionFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPRESSION_FORMAT_UNSPECIFIED'),
          Type.Literal('GZIP'),
          Type.Literal('BZIP2'),
        ],
        {
          description:
            'Optional. The compression type associated with the stored data. If unspecified, the data is uncompressed.',
        },
      ),
    ),
    csv: Type.Optional(GoogleCloudDataplexV1StorageFormatCsvOptionsSchema),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORMAT_UNSPECIFIED'),
          Type.Literal('PARQUET'),
          Type.Literal('AVRO'),
          Type.Literal('ORC'),
          Type.Literal('CSV'),
          Type.Literal('JSON'),
          Type.Literal('IMAGE'),
          Type.Literal('AUDIO'),
          Type.Literal('VIDEO'),
          Type.Literal('TEXT'),
          Type.Literal('TFRECORD'),
          Type.Literal('OTHER'),
          Type.Literal('UNKNOWN'),
        ],
        {
          description:
            'Output only. The data format associated with the stored data, which represents content type values. The value is inferred from mime type.',
          readOnly: true,
        },
      ),
    ),
    iceberg: Type.Optional(GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema),
    json: Type.Optional(GoogleCloudDataplexV1StorageFormatJsonOptionsSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Required. The mime type descriptor for the data. Must match the pattern {type}/{subtype}. Supported values: application/x-parquet application/x-avro application/x-orc application/x-tfrecord application/x-parquet+iceberg application/x-avro+iceberg application/x-orc+iceberg application/json application/{subtypes} text/csv text/ image/{image subtype} video/{video subtype} audio/{audio subtype}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1StorageFormat',
    description: 'Describes the format of the data within its storage location.',
  },
)

export type GoogleCloudDataplexV1StorageFormat = Static<
  typeof GoogleCloudDataplexV1StorageFormatSchema
>

export const GoogleCloudDataplexV1SchemaSchemaFieldSchema = Type.Cyclic(
  {
    GoogleCloudDataplexV1SchemaSchemaFieldSchema: Type.Object(
      {
        description: Type.Optional(
          Type.String({
            description:
              'Optional. User friendly field description. Must be less than or equal to 1024 characters.',
          }),
        ),
        fields: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDataplexV1SchemaSchemaFieldSchema'), {
            description: 'Optional. Any nested field for complex types.',
          }),
        ),
        mode: Type.Optional(
          Type.Union(
            [
              Type.Literal('MODE_UNSPECIFIED'),
              Type.Literal('REQUIRED'),
              Type.Literal('NULLABLE'),
              Type.Literal('REPEATED'),
            ],
            { description: 'Required. Additional field semantics.' },
          ),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Required. The name of the field. Must contain only letters, numbers and underscores, with a maximum length of 767 characters, and must begin with a letter or underscore.',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_UNSPECIFIED'),
              Type.Literal('BOOLEAN'),
              Type.Literal('BYTE'),
              Type.Literal('INT16'),
              Type.Literal('INT32'),
              Type.Literal('INT64'),
              Type.Literal('FLOAT'),
              Type.Literal('DOUBLE'),
              Type.Literal('DECIMAL'),
              Type.Literal('STRING'),
              Type.Literal('BINARY'),
              Type.Literal('TIMESTAMP'),
              Type.Literal('DATE'),
              Type.Literal('TIME'),
              Type.Literal('RECORD'),
              Type.Literal('NULL'),
            ],
            { description: 'Required. The type of field.' },
          ),
        ),
      },
      { description: 'Represents a column field within a table schema.' },
    ),
  },
  'GoogleCloudDataplexV1SchemaSchemaFieldSchema',
  { ref: 'GoogleCloudDataplexV1SchemaSchemaField' },
)

export type GoogleCloudDataplexV1SchemaSchemaField = Static<
  typeof GoogleCloudDataplexV1SchemaSchemaFieldSchema
>

export const GoogleCloudDataplexV1SchemaPartitionFieldSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. Partition field name must consist of letters, numbers, and underscores only, with a maximum of length of 256 characters, and must begin with a letter or underscore..',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('BOOLEAN'),
          Type.Literal('BYTE'),
          Type.Literal('INT16'),
          Type.Literal('INT32'),
          Type.Literal('INT64'),
          Type.Literal('FLOAT'),
          Type.Literal('DOUBLE'),
          Type.Literal('DECIMAL'),
          Type.Literal('STRING'),
          Type.Literal('BINARY'),
          Type.Literal('TIMESTAMP'),
          Type.Literal('DATE'),
          Type.Literal('TIME'),
          Type.Literal('RECORD'),
          Type.Literal('NULL'),
        ],
        { description: 'Required. Immutable. The type of field.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1SchemaPartitionField',
    description:
      "Represents a key field within the entity's partition structure. You could have up to 20 partition fields, but only the first 10 partitions have the filtering ability due to performance consideration. Note: Partition fields are immutable.",
  },
)

export type GoogleCloudDataplexV1SchemaPartitionField = Static<
  typeof GoogleCloudDataplexV1SchemaPartitionFieldSchema
>

export const GoogleCloudDataplexV1SchemaSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(GoogleCloudDataplexV1SchemaSchemaFieldSchema, {
        description:
          'Optional. The sequence of fields describing data in table entities. Note: BigQuery SchemaFields are immutable.',
      }),
    ),
    partitionFields: Type.Optional(
      Type.Array(GoogleCloudDataplexV1SchemaPartitionFieldSchema, {
        description:
          'Optional. The sequence of fields describing the partition structure in entities. If this field is empty, there are no partitions within the data.',
      }),
    ),
    partitionStyle: Type.Optional(
      Type.Union([Type.Literal('PARTITION_STYLE_UNSPECIFIED'), Type.Literal('HIVE_COMPATIBLE')], {
        description:
          'Optional. The structure of paths containing partition data within the entity.',
      }),
    ),
    userManaged: Type.Optional(
      Type.Boolean({
        description:
          'Required. Set to true if user-managed or false if managed by Dataplex. The default is false (managed by Dataplex). Set to falseto enable Dataplex discovery to update the schema. including new data discovery, schema inference, and schema evolution. Users retain the ability to input and edit the schema. Dataplex treats schema input by the user as though produced by a previous Dataplex discovery operation, and it will evolve the schema and take action based on that treatment. Set to true to fully manage the entity schema. This setting guarantees that Dataplex will not change schema fields.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Schema',
    description: 'Schema information describing the structure and layout of the data.',
  },
)

export type GoogleCloudDataplexV1Schema = Static<typeof GoogleCloudDataplexV1SchemaSchema>

export const GoogleCloudDataplexV1EntitySchema = Type.Object(
  {
    access: Type.Optional(GoogleCloudDataplexV1StorageAccessSchema),
    asset: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
      }),
    ),
    catalogEntry: Type.Optional(
      Type.String({
        description: 'Output only. The name of the associated Data Catalog entry.',
        readOnly: true,
      }),
    ),
    compatibility: Type.Optional(GoogleCloudDataplexV1EntityCompatibilityStatusSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the entity was created.',
        readOnly: true,
      }),
    ),
    dataPath: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
      }),
    ),
    dataPathPattern: Type.Optional(
      Type.String({
        description:
          'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Optional. Display name must be shorter than or equal to 256 characters.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
      }),
    ),
    format: Type.Optional(GoogleCloudDataplexV1StorageFormatSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the entity, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{id}.',
        readOnly: true,
      }),
    ),
    schema: Type.Optional(GoogleCloudDataplexV1SchemaSchema),
    system: Type.Optional(
      Type.Union(
        [
          Type.Literal('STORAGE_SYSTEM_UNSPECIFIED'),
          Type.Literal('CLOUD_STORAGE'),
          Type.Literal('BIGQUERY'),
        ],
        { description: 'Required. Immutable. Identifies the storage system of the entity data.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('TABLE'), Type.Literal('FILESET')],
        { description: 'Required. Immutable. The type of entity.' },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the entity was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Entity',
    description: 'Represents tables and fileset metadata contained within a zone.',
  },
)

export type GoogleCloudDataplexV1Entity = Static<typeof GoogleCloudDataplexV1EntitySchema>

export const GoogleCloudDataplexV1EnvironmentEndpointsSchema = Type.Object(
  {
    notebooks: Type.Optional(
      Type.String({ description: 'Output only. URI to serve notebook APIs', readOnly: true }),
    ),
    sql: Type.Optional(
      Type.String({ description: 'Output only. URI to serve SQL APIs', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1EnvironmentEndpoints',
    description: 'URI Endpoints to access sessions associated with the Environment.',
  },
)

export type GoogleCloudDataplexV1EnvironmentEndpoints = Static<
  typeof GoogleCloudDataplexV1EnvironmentEndpointsSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema = Type.Object(
  {
    diskSizeGb: Type.Optional(
      Type.Integer({ description: 'Optional. Size in GB of the disk. Default is 100 GB.' }),
    ),
    maxNodeCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Max configurable nodes. If max_node_count > node_count, then auto-scaling is enabled.',
      }),
    ),
    nodeCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Total number of nodes in the sessions created for this environment.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResources',
    description: 'Compute resources associated with the analyze interactive workloads.',
  },
)

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResources = Static<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema = Type.Object(
  {
    imageVersion: Type.Optional(Type.String({ description: 'Required. Dataplex Image version.' })),
    javaLibraries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. List of Java jars to be included in the runtime environment. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Spark properties to provide configuration for use in sessions created for this environment. The properties to set on daemon config files. Property keys are specified in prefix:property format. The prefix must be "spark".',
      }),
    ),
    pythonPackages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntime',
    description: 'Software Runtime Configuration to run Analyze.',
  },
)

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntime = Static<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema = Type.Object(
  {
    compute: Type.Optional(
      GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema,
    ),
    osImage: Type.Optional(GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema),
  },
  {
    ref: 'GoogleCloudDataplexV1EnvironmentInfrastructureSpec',
    description: 'Configuration for the underlying infrastructure used to run workloads.',
  },
)

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpec = Static<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema
>

export const GoogleCloudDataplexV1EnvironmentSessionSpecSchema = Type.Object(
  {
    enableFastStartup: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If True, this causes sessions to be pre-created and available for faster startup to enable interactive exploration use-cases. This defaults to False to avoid additional billed charges. These can only be set to True for the environment with name set to "default", and with default configuration.',
      }),
    ),
    maxIdleDuration: Type.Optional(
      Type.String({
        description:
          'Optional. The idle time configuration of the session. The session will be auto-terminated at the end of this period.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1EnvironmentSessionSpec',
    description: 'Configuration for sessions created for this environment.',
  },
)

export type GoogleCloudDataplexV1EnvironmentSessionSpec = Static<
  typeof GoogleCloudDataplexV1EnvironmentSessionSpecSchema
>

export const GoogleCloudDataplexV1EnvironmentSessionStatusSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Queries over sessions to mark whether the environment is currently active or not',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1EnvironmentSessionStatus',
    description: 'Status of sessions created for this environment.',
  },
)

export type GoogleCloudDataplexV1EnvironmentSessionStatus = Static<
  typeof GoogleCloudDataplexV1EnvironmentSessionStatusSchema
>

export const GoogleCloudDataplexV1EnvironmentSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Environment creation time.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the environment.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. User friendly display name.' }),
    ),
    endpoints: Type.Optional(GoogleCloudDataplexV1EnvironmentEndpointsSchema),
    infrastructureSpec: Type.Optional(GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User defined labels for the environment.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the environment, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}',
        readOnly: true,
      }),
    ),
    sessionSpec: Type.Optional(GoogleCloudDataplexV1EnvironmentSessionSpecSchema),
    sessionStatus: Type.Optional(GoogleCloudDataplexV1EnvironmentSessionStatusSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ACTION_REQUIRED'),
        ],
        { description: 'Output only. Current state of the environment.', readOnly: true },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the environment. This ID will be different if the environment is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the environment was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Environment',
    description:
      'Environment represents a user-visible compute infrastructure for analytics within a lake.',
  },
)

export type GoogleCloudDataplexV1Environment = Static<typeof GoogleCloudDataplexV1EnvironmentSchema>

export const GoogleCloudDataplexV1JobSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the job ended.', readOnly: true }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Output only. Additional information about the current state.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the job, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/tasks/{task_id}/jobs/{job_id}.',
        readOnly: true,
      }),
    ),
    retryCount: Type.Optional(
      Type.Integer({
        description:
          'Output only. The number of times the job has been retried (excluding the initial attempt).',
        readOnly: true,
      }),
    ),
    service: Type.Optional(
      Type.Union([Type.Literal('SERVICE_UNSPECIFIED'), Type.Literal('DATAPROC')], {
        description: 'Output only. The underlying service running a job.',
        readOnly: true,
      }),
    ),
    serviceJob: Type.Optional(
      Type.String({
        description:
          'Output only. The full resource name for the job run under a particular service.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the job was started.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('CANCELLING'),
          Type.Literal('CANCELLED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('ABORTED'),
        ],
        { description: 'Output only. Execution state for the job.', readOnly: true },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. System generated globally unique ID for the job.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1Job', description: 'A job represents an instance of a task.' },
)

export type GoogleCloudDataplexV1Job = Static<typeof GoogleCloudDataplexV1JobSchema>

export const GoogleCloudDataplexV1JobEventSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'The time when the job ended running.' })),
    jobId: Type.Optional(Type.String({ description: 'The unique id identifying the job.' })),
    message: Type.Optional(Type.String({ description: 'The log message.' })),
    retries: Type.Optional(Type.Integer({ description: 'The number of retries.' })),
    service: Type.Optional(
      Type.Union([Type.Literal('SERVICE_UNSPECIFIED'), Type.Literal('DATAPROC')], {
        description: 'The service used to execute the job.',
      }),
    ),
    serviceJob: Type.Optional(
      Type.String({ description: 'The reference to the job within the service.' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time when the job started running.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
          Type.Literal('ABORTED'),
        ],
        { description: 'The job state on completion.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('SPARK'), Type.Literal('NOTEBOOK')],
        { description: 'The type of the job.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1JobEvent',
    description:
      'The payload associated with Job logs that contains events describing jobs that have run within a Lake.',
  },
)

export type GoogleCloudDataplexV1JobEvent = Static<typeof GoogleCloudDataplexV1JobEventSchema>

export const GoogleCloudDataplexV1LakeMetastoreSchema = Type.Object(
  {
    service: Type.Optional(
      Type.String({
        description:
          'Optional. A relative reference to the Dataproc Metastore (https://cloud.google.com/dataproc-metastore/docs) service associated with the lake: projects/{project_id}/locations/{location_id}/services/{service_id}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1LakeMetastore',
    description: 'Settings to manage association of Dataproc Metastore with a lake.',
  },
)

export type GoogleCloudDataplexV1LakeMetastore = Static<
  typeof GoogleCloudDataplexV1LakeMetastoreSchema
>

export const GoogleCloudDataplexV1LakeMetastoreStatusSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.String({ description: 'The URI of the endpoint used to access the Metastore service.' }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Additional information about the current status.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('READY'),
          Type.Literal('UPDATING'),
          Type.Literal('ERROR'),
        ],
        { description: 'Current state of association.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Last update time of the metastore status of the lake.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1LakeMetastoreStatus',
    description: 'Status of Lake and Dataproc Metastore service instance association.',
  },
)

export type GoogleCloudDataplexV1LakeMetastoreStatus = Static<
  typeof GoogleCloudDataplexV1LakeMetastoreStatusSchema
>

export const GoogleCloudDataplexV1LakeSchema = Type.Object(
  {
    assetStatus: Type.Optional(GoogleCloudDataplexV1AssetStatusSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the lake was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional. Description of the lake.' })),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. User friendly display name.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User-defined labels for the lake.',
      }),
    ),
    metastore: Type.Optional(GoogleCloudDataplexV1LakeMetastoreSchema),
    metastoreStatus: Type.Optional(GoogleCloudDataplexV1LakeMetastoreStatusSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        readOnly: true,
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Output only. Service account associated with this lake. This service account must be authorized to access or operate on resources managed by the lake.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ACTION_REQUIRED'),
        ],
        { description: 'Output only. Current state of the lake.', readOnly: true },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the lake. This ID will be different if the lake is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the lake was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Lake',
    description:
      'A lake is a centralized repository for managing enterprise data across the organization distributed across many cloud projects, and stored in a variety of storage services such as Google Cloud Storage and BigQuery. The resources attached to a lake are referred to as managed resources. Data within these managed resources can be structured or unstructured. A lake provides data admins with tools to organize, secure and manage their data at scale, and provides data scientists and data engineers an integrated experience to easily search, discover, analyze and transform data and associated metadata.',
  },
)

export type GoogleCloudDataplexV1Lake = Static<typeof GoogleCloudDataplexV1LakeSchema>

export const GoogleCloudDataplexV1ListActionsResponseSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(GoogleCloudDataplexV1ActionSchema, {
        description: 'Actions under the given parent lake/zone/asset.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListActionsResponse', description: 'List actions response.' },
)

export type GoogleCloudDataplexV1ListActionsResponse = Static<
  typeof GoogleCloudDataplexV1ListActionsResponseSchema
>

export const GoogleCloudDataplexV1ListAssetsResponseSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(GoogleCloudDataplexV1AssetSchema, {
        description: 'Asset under the given parent zone.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListAssetsResponse', description: 'List assets response.' },
)

export type GoogleCloudDataplexV1ListAssetsResponse = Static<
  typeof GoogleCloudDataplexV1ListAssetsResponseSchema
>

export const GoogleCloudDataplexV1ListContentResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(GoogleCloudDataplexV1ContentSchema, {
        description: 'Content under the given parent lake.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListContentResponse', description: 'List content response.' },
)

export type GoogleCloudDataplexV1ListContentResponse = Static<
  typeof GoogleCloudDataplexV1ListContentResponseSchema
>

export const GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema = Type.Object(
  {
    dataAttributeBindings: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataAttributeBindingSchema, {
        description: 'DataAttributeBindings under the given parent Location.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachableLocations: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ListDataAttributeBindingsResponse',
    description: 'List DataAttributeBindings response.',
  },
)

export type GoogleCloudDataplexV1ListDataAttributeBindingsResponse = Static<
  typeof GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema
>

export const GoogleCloudDataplexV1ListDataAttributesResponseSchema = Type.Object(
  {
    dataAttributes: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataAttributeSchema, {
        description: 'DataAttributes under the given parent DataTaxonomy.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachableLocations: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ListDataAttributesResponse',
    description: 'List DataAttributes response.',
  },
)

export type GoogleCloudDataplexV1ListDataAttributesResponse = Static<
  typeof GoogleCloudDataplexV1ListDataAttributesResponseSchema
>

export const GoogleCloudDataplexV1ListDataScanJobsResponseSchema = Type.Object(
  {
    dataScanJobs: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataScanJobSchema, {
        description: 'DataScanJobs (BASIC view only) under a given dataScan.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ListDataScanJobsResponse',
    description: 'List DataScanJobs response.',
  },
)

export type GoogleCloudDataplexV1ListDataScanJobsResponse = Static<
  typeof GoogleCloudDataplexV1ListDataScanJobsResponseSchema
>

export const GoogleCloudDataplexV1ListDataScansResponseSchema = Type.Object(
  {
    dataScans: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataScanSchema, {
        description: 'DataScans (BASIC view only) under the given parent location.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListDataScansResponse', description: 'List dataScans response.' },
)

export type GoogleCloudDataplexV1ListDataScansResponse = Static<
  typeof GoogleCloudDataplexV1ListDataScansResponseSchema
>

export const GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema = Type.Object(
  {
    dataTaxonomies: Type.Optional(
      Type.Array(GoogleCloudDataplexV1DataTaxonomySchema, {
        description: 'DataTaxonomies under the given parent location.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachableLocations: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ListDataTaxonomiesResponse',
    description: 'List DataTaxonomies response.',
  },
)

export type GoogleCloudDataplexV1ListDataTaxonomiesResponse = Static<
  typeof GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema
>

export const GoogleCloudDataplexV1ListEntitiesResponseSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Array(GoogleCloudDataplexV1EntitySchema, {
        description: 'Entities in the specified parent zone.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ListEntitiesResponse',
    description: 'List metadata entities response.',
  },
)

export type GoogleCloudDataplexV1ListEntitiesResponse = Static<
  typeof GoogleCloudDataplexV1ListEntitiesResponseSchema
>

export const GoogleCloudDataplexV1ListEnvironmentsResponseSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(GoogleCloudDataplexV1EnvironmentSchema, {
        description: 'Environments under the given parent lake.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ListEnvironmentsResponse',
    description: 'List environments response.',
  },
)

export type GoogleCloudDataplexV1ListEnvironmentsResponse = Static<
  typeof GoogleCloudDataplexV1ListEnvironmentsResponseSchema
>

export const GoogleCloudDataplexV1ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Array(GoogleCloudDataplexV1JobSchema, { description: 'Jobs under a given task.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListJobsResponse', description: 'List jobs response.' },
)

export type GoogleCloudDataplexV1ListJobsResponse = Static<
  typeof GoogleCloudDataplexV1ListJobsResponseSchema
>

export const GoogleCloudDataplexV1ListLakesResponseSchema = Type.Object(
  {
    lakes: Type.Optional(
      Type.Array(GoogleCloudDataplexV1LakeSchema, {
        description: 'Lakes under the given parent location.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachableLocations: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListLakesResponse', description: 'List lakes response.' },
)

export type GoogleCloudDataplexV1ListLakesResponse = Static<
  typeof GoogleCloudDataplexV1ListLakesResponseSchema
>

export const GoogleCloudDataplexV1PartitionSchema = Type.Object(
  {
    etag: Type.Optional(Type.String({ description: 'Optional. The etag for this partition.' })),
    location: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.',
        readOnly: true,
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Partition',
    description: 'Represents partition metadata contained within entity instances.',
  },
)

export type GoogleCloudDataplexV1Partition = Static<typeof GoogleCloudDataplexV1PartitionSchema>

export const GoogleCloudDataplexV1ListPartitionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
      }),
    ),
    partitions: Type.Optional(
      Type.Array(GoogleCloudDataplexV1PartitionSchema, {
        description: 'Partitions under the specified parent entity.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ListPartitionsResponse',
    description: 'List metadata partitions response.',
  },
)

export type GoogleCloudDataplexV1ListPartitionsResponse = Static<
  typeof GoogleCloudDataplexV1ListPartitionsResponseSchema
>

export const GoogleCloudDataplexV1SessionSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Session start time.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}/sessions/{session_id}',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ACTION_REQUIRED'),
        ],
        { description: 'Output only. State of Session', readOnly: true },
      ),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'Output only. Email of user running the session.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Session',
    description: 'Represents an active analyze session running for a user.',
  },
)

export type GoogleCloudDataplexV1Session = Static<typeof GoogleCloudDataplexV1SessionSchema>

export const GoogleCloudDataplexV1ListSessionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    sessions: Type.Optional(
      Type.Array(GoogleCloudDataplexV1SessionSchema, {
        description: 'Sessions under a given environment.',
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListSessionsResponse', description: 'List sessions response.' },
)

export type GoogleCloudDataplexV1ListSessionsResponse = Static<
  typeof GoogleCloudDataplexV1ListSessionsResponseSchema
>

export const GoogleCloudDataplexV1TaskExecutionSpecSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The arguments to pass to the task. The args can use placeholders of the format ${placeholder} as part of key/value string. These will be interpolated before passing the args to the driver. Currently supported placeholders: - ${task_id} - ${job_time} To pass positional args, set the key as TASK_ARGS. The value should be a comma-separated string of all the positional arguments. To use a delimiter other than comma, refer to https://cloud.google.com/sdk/gcloud/reference/topic/escaping. In case of other keys being present in the args, then TASK_ARGS will be passed as the last argument.',
      }),
    ),
    kmsKey: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud KMS key to use for encryption, of the form: projects/{project_number}/locations/{location_id}/keyRings/{key-ring-name}/cryptoKeys/{key-name}.',
      }),
    ),
    maxJobExecutionLifetime: Type.Optional(
      Type.String({
        description: 'Optional. The maximum duration after which the job execution is expired.',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'Optional. The project in which jobs are run. By default, the project containing the Lake is used. If a project is provided, the ExecutionSpec.service_account must belong to this project.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Required. Service account to use to execute a task. If not provided, the default Compute service account for the project is used.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskExecutionSpec',
    description: 'Execution related settings, like retry and service_account.',
  },
)

export type GoogleCloudDataplexV1TaskExecutionSpec = Static<
  typeof GoogleCloudDataplexV1TaskExecutionSpecSchema
>

export const GoogleCloudDataplexV1TaskExecutionStatusSchema = Type.Object(
  {
    latestJob: Type.Optional(GoogleCloudDataplexV1JobSchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update time of the status.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskExecutionStatus',
    description: 'Status of the task execution (e.g. Jobs).',
  },
)

export type GoogleCloudDataplexV1TaskExecutionStatus = Static<
  typeof GoogleCloudDataplexV1TaskExecutionStatusSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema = Type.Object(
  {
    executorsCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Total number of job executors. Executor Count should be between 2 and 100. Default=2',
      }),
    ),
    maxExecutorsCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. Max configurable executors. If max_executors_count > executors_count, then auto-scaling is enabled. Max Executor Count should be between 2 and 1000. Default=1000',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResources',
    description: 'Batch compute resources associated with the task.',
  },
)

export type GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResources = Static<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema = Type.Object(
  {
    image: Type.Optional(Type.String({ description: 'Optional. Container image to use.' })),
    javaJars: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of Java JARS to add to the classpath. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Override to common configuration of open source components installed on the Dataproc cluster. The properties to set on daemon config files. Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. For more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
      }),
    ),
    pythonPackages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntime',
    description: 'Container Image Runtime Configuration used with Batch execution.',
  },
)

export type GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntime = Static<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema = Type.Object(
  {
    network: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud VPC network in which the job is run. By default, the Cloud VPC network named Default within the project is used.',
      }),
    ),
    networkTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. List of network tags to apply to the job.',
      }),
    ),
    subNetwork: Type.Optional(
      Type.String({ description: 'Optional. The Cloud VPC sub-network in which the job is run.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetwork',
    description: 'Cloud VPC Network used to run the infrastructure.',
  },
)

export type GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetwork = Static<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecSchema = Type.Object(
  {
    batch: Type.Optional(GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema),
    containerImage: Type.Optional(
      GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema,
    ),
    vpcNetwork: Type.Optional(GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskInfrastructureSpec',
    description: 'Configuration for the underlying infrastructure used to run workloads.',
  },
)

export type GoogleCloudDataplexV1TaskInfrastructureSpec = Static<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecSchema
>

export const GoogleCloudDataplexV1TaskNotebookTaskConfigSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
      }),
    ),
    infrastructureSpec: Type.Optional(GoogleCloudDataplexV1TaskInfrastructureSpecSchema),
    notebook: Type.Optional(
      Type.String({
        description:
          'Required. Path to input notebook. This can be the Cloud Storage URI of the notebook file or the path to a Notebook Content. The execution args are accessible as environment variables (TASK_key=value).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskNotebookTaskConfig',
    description: 'Config for running scheduled notebooks.',
  },
)

export type GoogleCloudDataplexV1TaskNotebookTaskConfig = Static<
  typeof GoogleCloudDataplexV1TaskNotebookTaskConfigSchema
>

export const GoogleCloudDataplexV1TaskSparkTaskConfigSchema = Type.Object(
  {
    archiveUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      }),
    ),
    fileUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
      }),
    ),
    infrastructureSpec: Type.Optional(GoogleCloudDataplexV1TaskInfrastructureSpecSchema),
    mainClass: Type.Optional(
      Type.String({
        description:
          "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris. The execution args are passed in as a sequence of named process arguments (--key=value).",
      }),
    ),
    mainJarFileUri: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage URI of the jar file that contains the main class. The execution args are passed in as a sequence of named process arguments (--key=value).',
      }),
    ),
    pythonScriptFile: Type.Optional(
      Type.String({
        description:
          'The Gcloud Storage URI of the main Python file to use as the driver. Must be a .py file. The execution args are passed in as a sequence of named process arguments (--key=value).',
      }),
    ),
    sqlScript: Type.Optional(
      Type.String({
        description:
          'The query text. The execution args are used to declare a set of script variables (set key="value";).',
      }),
    ),
    sqlScriptFile: Type.Optional(
      Type.String({
        description:
          'A reference to a query file. This can be the Cloud Storage URI of the query file or it can the path to a SqlScript Content. The execution args are used to declare a set of script variables (set key="value";).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskSparkTaskConfig',
    description: 'User-specified config for running a Spark task.',
  },
)

export type GoogleCloudDataplexV1TaskSparkTaskConfig = Static<
  typeof GoogleCloudDataplexV1TaskSparkTaskConfigSchema
>

export const GoogleCloudDataplexV1TaskTriggerSpecSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Prevent the task from executing. This does not cancel already running tasks. It is intended to temporarily disable RECURRING tasks.',
      }),
    ),
    maxRetries: Type.Optional(
      Type.Integer({
        description:
          'Optional. Number of retry attempts before aborting. Set to zero to never attempt to retry a failed task.',
      }),
    ),
    schedule: Type.Optional(
      Type.String({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running tasks periodically. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *. This field is required for RECURRING tasks.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. The first run of the task will be after this time. If not specified, the task will run shortly after being submitted if ON_DEMAND and based on the schedule if RECURRING.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('ON_DEMAND'), Type.Literal('RECURRING')],
        { description: 'Required. Immutable. Trigger type of the user-specified Task.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1TaskTriggerSpec',
    description: 'Task scheduling and trigger settings.',
  },
)

export type GoogleCloudDataplexV1TaskTriggerSpec = Static<
  typeof GoogleCloudDataplexV1TaskTriggerSpecSchema
>

export const GoogleCloudDataplexV1TaskSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the task was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional. Description of the task.' })),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. User friendly display name.' }),
    ),
    executionSpec: Type.Optional(GoogleCloudDataplexV1TaskExecutionSpecSchema),
    executionStatus: Type.Optional(GoogleCloudDataplexV1TaskExecutionStatusSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User-defined labels for the task.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the task, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/ tasks/{task_id}.',
        readOnly: true,
      }),
    ),
    notebook: Type.Optional(GoogleCloudDataplexV1TaskNotebookTaskConfigSchema),
    spark: Type.Optional(GoogleCloudDataplexV1TaskSparkTaskConfigSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ACTION_REQUIRED'),
        ],
        { description: 'Output only. Current state of the task.', readOnly: true },
      ),
    ),
    triggerSpec: Type.Optional(GoogleCloudDataplexV1TaskTriggerSpecSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the task was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1Task', description: 'A task represents a user-visible job.' },
)

export type GoogleCloudDataplexV1Task = Static<typeof GoogleCloudDataplexV1TaskSchema>

export const GoogleCloudDataplexV1ListTasksResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    tasks: Type.Optional(
      Type.Array(GoogleCloudDataplexV1TaskSchema, {
        description: 'Tasks under the given parent lake.',
      }),
    ),
    unreachableLocations: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListTasksResponse', description: 'List tasks response.' },
)

export type GoogleCloudDataplexV1ListTasksResponse = Static<
  typeof GoogleCloudDataplexV1ListTasksResponseSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema = Type.Object(
  {
    delimiter: Type.Optional(
      Type.String({
        description: "Optional. The delimiter being used to separate values. This defaults to ','.",
      }),
    ),
    disableTypeInference: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description: 'Optional. The character encoding of the data. The default is UTF-8.',
      }),
    ),
    headerRows: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptions',
    description: 'Describe CSV and similar semi-structured data formats.',
  },
)

export type GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptions = Static<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema = Type.Object(
  {
    disableTypeInference: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
      }),
    ),
    encoding: Type.Optional(
      Type.String({
        description: 'Optional. The character encoding of the data. The default is UTF-8.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptions',
    description: 'Describe JSON data format.',
  },
)

export type GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptions = Static<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecSchema = Type.Object(
  {
    csvOptions: Type.Optional(GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Required. Whether discovery is enabled.' }),
    ),
    excludePatterns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      }),
    ),
    includePatterns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      }),
    ),
    jsonOptions: Type.Optional(GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema),
    schedule: Type.Optional(
      Type.String({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ZoneDiscoverySpec',
    description: 'Settings to manage the metadata discovery and publishing in a zone.',
  },
)

export type GoogleCloudDataplexV1ZoneDiscoverySpec = Static<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecSchema
>

export const GoogleCloudDataplexV1ZoneResourceSpecSchema = Type.Object(
  {
    locationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('SINGLE_REGION'),
          Type.Literal('MULTI_REGION'),
        ],
        {
          description:
            'Required. Immutable. The location type of the resources that are allowed to be attached to the assets within this zone.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1ZoneResourceSpec',
    description: 'Settings for resources attached as assets within a zone.',
  },
)

export type GoogleCloudDataplexV1ZoneResourceSpec = Static<
  typeof GoogleCloudDataplexV1ZoneResourceSpecSchema
>

export const GoogleCloudDataplexV1ZoneSchema = Type.Object(
  {
    assetStatus: Type.Optional(GoogleCloudDataplexV1AssetStatusSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the zone was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional. Description of the zone.' })),
    discoverySpec: Type.Optional(GoogleCloudDataplexV1ZoneDiscoverySpecSchema),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. User friendly display name.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. User defined labels for the zone.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
        readOnly: true,
      }),
    ),
    resourceSpec: Type.Optional(GoogleCloudDataplexV1ZoneResourceSpecSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ACTION_REQUIRED'),
        ],
        { description: 'Output only. Current state of the zone.', readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('RAW'), Type.Literal('CURATED')], {
        description: 'Required. Immutable. The type of the zone.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the zone was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1Zone',
    description:
      'A zone represents a logical group of related assets within a lake. A zone can be used to map to organizational structure or represent stages of data readiness from raw to curated. It provides managing behavior that is shared or inherited by all contained assets.',
  },
)

export type GoogleCloudDataplexV1Zone = Static<typeof GoogleCloudDataplexV1ZoneSchema>

export const GoogleCloudDataplexV1ListZonesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    zones: Type.Optional(
      Type.Array(GoogleCloudDataplexV1ZoneSchema, {
        description: 'Zones under the given parent lake.',
      }),
    ),
  },
  { ref: 'GoogleCloudDataplexV1ListZonesResponse', description: 'List zones response.' },
)

export type GoogleCloudDataplexV1ListZonesResponse = Static<
  typeof GoogleCloudDataplexV1ListZonesResponseSchema
>

export const GoogleCloudDataplexV1OperationMetadataSchema = Type.Object(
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
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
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
  {
    ref: 'GoogleCloudDataplexV1OperationMetadata',
    description: 'Represents the metadata of a long-running operation.',
  },
)

export type GoogleCloudDataplexV1OperationMetadata = Static<
  typeof GoogleCloudDataplexV1OperationMetadataSchema
>

export const GoogleCloudDataplexV1RunDataScanRequestSchema = Type.Object(
  {},
  { ref: 'GoogleCloudDataplexV1RunDataScanRequest', description: 'Run DataScan Request' },
)

export type GoogleCloudDataplexV1RunDataScanRequest = Static<
  typeof GoogleCloudDataplexV1RunDataScanRequestSchema
>

export const GoogleCloudDataplexV1RunDataScanResponseSchema = Type.Object(
  { job: Type.Optional(GoogleCloudDataplexV1DataScanJobSchema) },
  { ref: 'GoogleCloudDataplexV1RunDataScanResponse', description: 'Run DataScan Response.' },
)

export type GoogleCloudDataplexV1RunDataScanResponse = Static<
  typeof GoogleCloudDataplexV1RunDataScanResponseSchema
>

export const GoogleCloudDataplexV1RunTaskRequestSchema = Type.Object(
  {},
  { ref: 'GoogleCloudDataplexV1RunTaskRequest' },
)

export type GoogleCloudDataplexV1RunTaskRequest = Static<
  typeof GoogleCloudDataplexV1RunTaskRequestSchema
>

export const GoogleCloudDataplexV1RunTaskResponseSchema = Type.Object(
  { job: Type.Optional(GoogleCloudDataplexV1JobSchema) },
  { ref: 'GoogleCloudDataplexV1RunTaskResponse' },
)

export type GoogleCloudDataplexV1RunTaskResponse = Static<
  typeof GoogleCloudDataplexV1RunTaskResponseSchema
>

export const GoogleCloudDataplexV1SessionEventQueryDetailSchema = Type.Object(
  {
    dataProcessedBytes: Type.Optional(
      Type.String({ description: 'The data processed by the query.' }),
    ),
    duration: Type.Optional(Type.String({ description: 'Time taken for execution of the query.' })),
    engine: Type.Optional(
      Type.Union(
        [Type.Literal('ENGINE_UNSPECIFIED'), Type.Literal('SPARK_SQL'), Type.Literal('BIGQUERY')],
        { description: 'Query Execution engine.' },
      ),
    ),
    queryId: Type.Optional(
      Type.String({ description: 'The unique Query id identifying the query.' }),
    ),
    queryText: Type.Optional(Type.String({ description: 'The query text executed.' })),
    resultSizeBytes: Type.Optional(
      Type.String({ description: 'The size of results the query produced.' }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1SessionEventQueryDetail',
    description: 'Execution details of the query.',
  },
)

export type GoogleCloudDataplexV1SessionEventQueryDetail = Static<
  typeof GoogleCloudDataplexV1SessionEventQueryDetailSchema
>

export const GoogleCloudDataplexV1SessionEventSchema = Type.Object(
  {
    eventSucceeded: Type.Optional(Type.Boolean({ description: 'The status of the event.' })),
    fastStartupEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If the session is associated with an environment with fast startup enabled, and was created before being assigned to a user.',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'The log message.' })),
    query: Type.Optional(GoogleCloudDataplexV1SessionEventQueryDetailSchema),
    sessionId: Type.Optional(Type.String({ description: 'Unique identifier for the session.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('START'),
          Type.Literal('STOP'),
          Type.Literal('QUERY'),
          Type.Literal('CREATE'),
        ],
        { description: 'The type of the event.' },
      ),
    ),
    unassignedDuration: Type.Optional(
      Type.String({
        description: 'The idle duration of a warm pooled session before it is assigned to user.',
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description:
          'The information about the user that created the session. It will be the email address of the user.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDataplexV1SessionEvent',
    description:
      "These messages contain information about sessions within an environment. The monitored resource is 'Environment'.",
  },
)

export type GoogleCloudDataplexV1SessionEvent = Static<
  typeof GoogleCloudDataplexV1SessionEventSchema
>

export const GoogleCloudLocationLocationSchema = Type.Object(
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
  {
    ref: 'GoogleCloudLocationLocation',
    description: 'A resource that represents Google Cloud Platform location.',
  },
)

export type GoogleCloudLocationLocation = Static<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(GoogleCloudLocationLocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'GoogleCloudLocationListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type GoogleCloudLocationListLocationsResponse = Static<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = Type.Object(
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
    ref: 'GoogleIamV1AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type GoogleIamV1AuditLogConfig = Static<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(GoogleIamV1AuditLogConfigSchema, {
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
    ref: 'GoogleIamV1AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs.If there are AuditConfigs for both allServices and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted.Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts jose@example.com from DATA_READ logging, and aliya@example.com from DATA_WRITE logging.',
  },
)

export type GoogleIamV1AuditConfig = Static<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Type.Object(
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
    ref: 'GoogleTypeExpr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec.Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type GoogleTypeExpr = Static<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Type.Object(
  {
    condition: Type.Optional(GoogleTypeExprSchema),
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
  { ref: 'GoogleIamV1Binding', description: 'Associates members, or principals, with a role.' },
)

export type GoogleIamV1Binding = Static<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(GoogleIamV1BindingSchema, {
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
    ref: 'GoogleIamV1Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources.A Policy is a collection of bindings. A binding binds one or more members, or principals, to a single role. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A role is a named list of permissions; each role can be an IAM predefined role or a user-created custom role.For some types of Google Cloud resources, a binding can also specify a condition, which is a logical expression that allows access to a resource only if the expression evaluates to true. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the IAM documentation (https://cloud.google.com/iam/help/conditions/resource-policies).JSON example: { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } YAML example: bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the IAM documentation (https://cloud.google.com/iam/docs/).',
  },
)

export type GoogleIamV1Policy = Static<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(GoogleIamV1PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1SetIamPolicyRequest',
    description: 'Request message for SetIamPolicy method.',
  },
)

export type GoogleIamV1SetIamPolicyRequest = Static<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1TestIamPermissionsRequest',
    description: 'Request message for TestIamPermissions method.',
  },
)

export type GoogleIamV1TestIamPermissionsRequest = Static<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1TestIamPermissionsResponse',
    description: 'Response message for TestIamPermissions method.',
  },
)

export type GoogleIamV1TestIamPermissionsResponse = Static<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleLongrunningCancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type GoogleLongrunningCancelOperationRequest = Static<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Type.Object(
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
    ref: 'GoogleRpcStatus',
    description:
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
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
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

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
