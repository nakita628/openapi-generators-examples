import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema = z
  .object({
    asset: z
      .string()
      .meta({
        description:
          'Resource name of one of the assets with failing security policy application. Populated for a lake or zone resource only.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Failed to apply security policy to the managed resource(s) under a lake, zone or an asset. For a lake or zone resource, one or more underlying assets has a failure applying security policy to the associated managed resource.',
  })

export type GoogleCloudDataplexV1ActionFailedSecurityPolicyApply = z.infer<
  typeof GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema
>

export const GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema = z
  .object({
    existingSchema: z
      .string()
      .meta({
        description:
          'The existing and expected schema of the table. The schema is provided as a JSON formatted structure listing columns and data types.',
      })
      .exactOptional(),
    newSchema: z
      .string()
      .meta({
        description:
          'The new and incompatible schema within the table. The schema is provided as a JSON formatted structured listing columns and data types.',
      })
      .exactOptional(),
    sampledDataLocations: z
      .array(z.string())
      .meta({
        description: 'The list of data locations sampled and used for format/schema inference.',
      })
      .exactOptional(),
    schemaChange: z
      .enum(['SCHEMA_CHANGE_UNSPECIFIED', 'INCOMPATIBLE', 'MODIFIED'])
      .meta({
        description: 'Whether the action relates to a schema that is incompatible or modified.',
      })
      .exactOptional(),
    table: z
      .string()
      .meta({ description: 'The name of the table containing invalid data.' })
      .exactOptional(),
  })
  .meta({ description: 'Action details for incompatible schemas detected by discovery.' })

export type GoogleCloudDataplexV1ActionIncompatibleDataSchema = z.infer<
  typeof GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataFormatSchema = z
  .object({
    expectedFormat: z
      .string()
      .meta({ description: 'The expected data format of the entity.' })
      .exactOptional(),
    newFormat: z
      .string()
      .meta({ description: 'The new unexpected data format within the entity.' })
      .exactOptional(),
    sampledDataLocations: z
      .array(z.string())
      .meta({
        description: 'The list of data locations sampled and used for format/schema inference.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Action details for invalid or unsupported data files detected by discovery.',
  })

export type GoogleCloudDataplexV1ActionInvalidDataFormat = z.infer<
  typeof GoogleCloudDataplexV1ActionInvalidDataFormatSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema = z
  .object({})
  .meta({ description: 'Action details for invalid data arrangement.' })

export type GoogleCloudDataplexV1ActionInvalidDataOrganization = z.infer<
  typeof GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema
>

export const GoogleCloudDataplexV1ActionInvalidDataPartitionSchema = z
  .object({
    expectedStructure: z
      .enum(['PARTITION_STRUCTURE_UNSPECIFIED', 'CONSISTENT_KEYS', 'HIVE_STYLE_KEYS'])
      .meta({ description: 'The issue type of InvalidDataPartition.' })
      .exactOptional(),
  })
  .meta({
    description: 'Action details for invalid or unsupported partitions detected by discovery.',
  })

export type GoogleCloudDataplexV1ActionInvalidDataPartition = z.infer<
  typeof GoogleCloudDataplexV1ActionInvalidDataPartitionSchema
>

export const GoogleCloudDataplexV1ActionMissingDataSchema = z
  .object({})
  .meta({ description: 'Action details for absence of data detected by discovery.' })

export type GoogleCloudDataplexV1ActionMissingData = z.infer<
  typeof GoogleCloudDataplexV1ActionMissingDataSchema
>

export const GoogleCloudDataplexV1ActionMissingResourceSchema = z
  .object({})
  .meta({ description: 'Action details for resource references in assets that cannot be located.' })

export type GoogleCloudDataplexV1ActionMissingResource = z.infer<
  typeof GoogleCloudDataplexV1ActionMissingResourceSchema
>

export const GoogleCloudDataplexV1ActionUnauthorizedResourceSchema = z
  .object({})
  .meta({
    description:
      'Action details for unauthorized resource issues raised to indicate that the service account associated with the lake instance is not authorized to access or manage the resource associated with an asset.',
  })

export type GoogleCloudDataplexV1ActionUnauthorizedResource = z.infer<
  typeof GoogleCloudDataplexV1ActionUnauthorizedResourceSchema
>

export const GoogleCloudDataplexV1ActionSchema = z
  .object({
    asset: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
        readOnly: true,
      })
      .exactOptional(),
    category: z
      .enum(['CATEGORY_UNSPECIFIED', 'RESOURCE_MANAGEMENT', 'SECURITY_POLICY', 'DATA_DISCOVERY'])
      .meta({ description: 'The category of issue associated with the action.' })
      .exactOptional(),
    dataLocations: z
      .array(z.string())
      .meta({
        description:
          'The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).',
      })
      .exactOptional(),
    detectTime: z
      .string()
      .meta({ description: 'The time that the issue was detected.' })
      .exactOptional(),
    failedSecurityPolicyApply: GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema.meta({
      description: 'Details for issues related to applying security policy.',
    }).exactOptional(),
    incompatibleDataSchema: GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema.meta({
      description: 'Details for issues related to incompatible schemas detected within data.',
    }).exactOptional(),
    invalidDataFormat: GoogleCloudDataplexV1ActionInvalidDataFormatSchema.meta({
      description: 'Details for issues related to invalid or unsupported data formats.',
    }).exactOptional(),
    invalidDataOrganization: GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema.meta({
      description: 'Details for issues related to invalid data arrangement.',
    }).exactOptional(),
    invalidDataPartition: GoogleCloudDataplexV1ActionInvalidDataPartitionSchema.meta({
      description: 'Details for issues related to invalid or unsupported data partition structure.',
    }).exactOptional(),
    issue: z
      .string()
      .meta({ description: 'Detailed description of the issue requiring action.' })
      .exactOptional(),
    lake: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        readOnly: true,
      })
      .exactOptional(),
    missingData: GoogleCloudDataplexV1ActionMissingDataSchema.meta({
      description: 'Details for issues related to absence of data within managed resources.',
    }).exactOptional(),
    missingResource: GoogleCloudDataplexV1ActionMissingResourceSchema.meta({
      description: 'Details for issues related to absence of a managed resource.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the action, of the form: projects/{project}/locations/{location}/lakes/{lake}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/actions/{action} projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/assets/{asset}/actions/{action}.',
        readOnly: true,
      })
      .exactOptional(),
    unauthorizedResource: GoogleCloudDataplexV1ActionUnauthorizedResourceSchema.meta({
      description: 'Details for issues related to lack of permissions to access data resources.',
    }).exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Action represents an issue requiring administrator action for resolution.',
  })

export type GoogleCloudDataplexV1Action = z.infer<typeof GoogleCloudDataplexV1ActionSchema>

export const GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema = z
  .object({
    delimiter: z
      .string()
      .meta({
        description: "Optional. The delimiter being used to separate values. This defaults to ','.",
      })
      .exactOptional(),
    disableTypeInference: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: 'Optional. The character encoding of the data. The default is UTF-8.' })
      .exactOptional(),
    headerRows: z
      .int32()
      .meta({
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describe CSV and similar semi-structured data formats.' })

export type GoogleCloudDataplexV1AssetDiscoverySpecCsvOptions = z.infer<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema = z
  .object({
    disableTypeInference: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: 'Optional. The character encoding of the data. The default is UTF-8.' })
      .exactOptional(),
  })
  .meta({ description: 'Describe JSON data format.' })

export type GoogleCloudDataplexV1AssetDiscoverySpecJsonOptions = z.infer<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema
>

export const GoogleCloudDataplexV1AssetDiscoverySpecSchema = z
  .object({
    csvOptions: GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema.meta({
      description: 'Optional. Configuration for CSV data.',
    }).exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Optional. Whether discovery is enabled.' })
      .exactOptional(),
    excludePatterns: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      })
      .exactOptional(),
    includePatterns: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      })
      .exactOptional(),
    jsonOptions: GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema.meta({
      description: 'Optional. Configuration for Json data.',
    }).exactOptional(),
    schedule: z
      .string()
      .meta({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings to manage the metadata discovery and publishing for an asset.' })

export type GoogleCloudDataplexV1AssetDiscoverySpec = z.infer<
  typeof GoogleCloudDataplexV1AssetDiscoverySpecSchema
>

export const GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema = z
  .object({
    dataItems: z
      .string()
      .meta({ description: 'The count of data items within the referenced resource.' })
      .exactOptional(),
    dataSize: z
      .string()
      .meta({ description: 'The number of stored data bytes within the referenced resource.' })
      .exactOptional(),
    filesets: z
      .string()
      .meta({ description: 'The count of fileset entities within the referenced resource.' })
      .exactOptional(),
    tables: z
      .string()
      .meta({ description: 'The count of table entities within the referenced resource.' })
      .exactOptional(),
  })
  .meta({ description: 'The aggregated data statistics for the asset reported by discovery.' })

export type GoogleCloudDataplexV1AssetDiscoveryStatusStats = z.infer<
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema
>

export const GoogleCloudDataplexV1AssetDiscoveryStatusSchema = z
  .object({
    lastRunDuration: z
      .string()
      .meta({ description: 'The duration of the last discovery run.' })
      .exactOptional(),
    lastRunTime: z
      .string()
      .meta({ description: 'The start time of the last discovery run.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Additional information about the current state.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'SCHEDULED', 'IN_PROGRESS', 'PAUSED', 'DISABLED'])
      .meta({ description: 'The current status of the discovery feature.' })
      .exactOptional(),
    stats: GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema.meta({
      description: 'Data Stats of the asset reported by discovery.',
    }).exactOptional(),
    updateTime: z.string().meta({ description: 'Last update time of the status.' }).exactOptional(),
  })
  .meta({ description: 'Status of discovery for an asset.' })

export type GoogleCloudDataplexV1AssetDiscoveryStatus = z.infer<
  typeof GoogleCloudDataplexV1AssetDiscoveryStatusSchema
>

export const GoogleCloudDataplexV1AssetResourceSpecSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Immutable. Relative name of the cloud resource that contains the data that is being managed within a lake. For example: projects/{project_number}/buckets/{bucket_id} projects/{project_number}/datasets/{dataset_id}',
      })
      .exactOptional(),
    readAccessMode: z
      .enum(['ACCESS_MODE_UNSPECIFIED', 'DIRECT', 'MANAGED'])
      .meta({
        description:
          'Optional. Determines how read permissions are handled for each asset and their associated tables. Only available to storage buckets assets.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'STORAGE_BUCKET', 'BIGQUERY_DATASET'])
      .meta({ description: 'Required. Immutable. Type of resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Identifies the cloud resource that is referenced by this asset.' })

export type GoogleCloudDataplexV1AssetResourceSpec = z.infer<
  typeof GoogleCloudDataplexV1AssetResourceSpecSchema
>

export const GoogleCloudDataplexV1AssetResourceStatusSchema = z
  .object({
    managedAccessIdentity: z
      .string()
      .meta({
        description: 'Output only. Service account associated with the BigQuery Connection.',
        readOnly: true,
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Additional information about the current state.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'READY', 'ERROR'])
      .meta({ description: 'The current state of the managed resource.' })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Last update time of the status.' }).exactOptional(),
  })
  .meta({ description: 'Status of the resource referenced by an asset.' })

export type GoogleCloudDataplexV1AssetResourceStatus = z.infer<
  typeof GoogleCloudDataplexV1AssetResourceStatusSchema
>

export const GoogleCloudDataplexV1AssetSecurityStatusSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Additional information about the current state.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'READY', 'APPLYING', 'ERROR'])
      .meta({
        description: 'The current state of the security policy applied to the attached resource.',
      })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Last update time of the status.' }).exactOptional(),
  })
  .meta({
    description:
      'Security policy status of the asset. Data security policy, i.e., readers, writers & owners, should be specified in the lake/zone/asset IAM policy.',
  })

export type GoogleCloudDataplexV1AssetSecurityStatus = z.infer<
  typeof GoogleCloudDataplexV1AssetSecurityStatusSchema
>

export const GoogleCloudDataplexV1AssetSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the asset was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the asset.' })
      .exactOptional(),
    discoverySpec: GoogleCloudDataplexV1AssetDiscoverySpecSchema.meta({
      description:
        'Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.',
    }).exactOptional(),
    discoveryStatus: GoogleCloudDataplexV1AssetDiscoveryStatusSchema.meta({
      description:
        'Output only. Status of the discovery feature applied to data referenced by this asset.',
      readOnly: true,
    }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. User friendly display name.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User defined labels for the asset.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
        readOnly: true,
      })
      .exactOptional(),
    resourceSpec: GoogleCloudDataplexV1AssetResourceSpecSchema.meta({
      description: 'Required. Specification of the resource that is referenced by this asset.',
    }).exactOptional(),
    resourceStatus: GoogleCloudDataplexV1AssetResourceStatusSchema.meta({
      description: 'Output only. Status of the resource referenced by this asset.',
      readOnly: true,
    }).exactOptional(),
    securityStatus: GoogleCloudDataplexV1AssetSecurityStatusSchema.meta({
      description:
        'Output only. Status of the security policy applied to resource referenced by this asset.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
      .meta({ description: 'Output only. Current state of the asset.', readOnly: true })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the asset was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An asset represents a cloud resource that is being managed within a lake as a member of a zone.',
  })

export type GoogleCloudDataplexV1Asset = z.infer<typeof GoogleCloudDataplexV1AssetSchema>

export const GoogleCloudDataplexV1AssetStatusSchema = z
  .object({
    activeAssets: z.int32().meta({ description: 'Number of active assets.' }).exactOptional(),
    securityPolicyApplyingAssets: z
      .int32()
      .meta({
        description:
          'Number of assets that are in process of updating the security policy on attached resources.',
      })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Last update time of the status.' }).exactOptional(),
  })
  .meta({ description: 'Aggregated status of the underlying assets of a lake or zone.' })

export type GoogleCloudDataplexV1AssetStatus = z.infer<
  typeof GoogleCloudDataplexV1AssetStatusSchema
>

export const GoogleCloudDataplexV1CancelJobRequestSchema = z
  .object({})
  .meta({ description: 'Cancel task jobs.' })

export type GoogleCloudDataplexV1CancelJobRequest = z.infer<
  typeof GoogleCloudDataplexV1CancelJobRequestSchema
>

export const GoogleCloudDataplexV1ContentNotebookSchema = z
  .object({
    kernelType: z
      .enum(['KERNEL_TYPE_UNSPECIFIED', 'PYTHON3'])
      .meta({ description: 'Required. Kernel Type of the notebook.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for Notebook content.' })

export type GoogleCloudDataplexV1ContentNotebook = z.infer<
  typeof GoogleCloudDataplexV1ContentNotebookSchema
>

export const GoogleCloudDataplexV1ContentSqlScriptSchema = z
  .object({
    engine: z
      .enum(['QUERY_ENGINE_UNSPECIFIED', 'SPARK'])
      .meta({ description: 'Required. Query Engine to be used for the Sql Query.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Sql Script content.' })

export type GoogleCloudDataplexV1ContentSqlScript = z.infer<
  typeof GoogleCloudDataplexV1ContentSqlScriptSchema
>

export const GoogleCloudDataplexV1ContentSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Content creation time.', readOnly: true })
      .exactOptional(),
    dataText: z
      .string()
      .meta({ description: 'Required. Content data in string format.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the content.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User defined labels for the content.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
        readOnly: true,
      })
      .exactOptional(),
    notebook: GoogleCloudDataplexV1ContentNotebookSchema.meta({
      description: 'Notebook related configurations.',
    }).exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
      })
      .exactOptional(),
    sqlScript: GoogleCloudDataplexV1ContentSqlScriptSchema.meta({
      description: 'Sql Script related configurations.',
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the content was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Content represents a user-visible notebook or a sql script' })

export type GoogleCloudDataplexV1Content = z.infer<typeof GoogleCloudDataplexV1ContentSchema>

export const GoogleCloudDataplexV1DataAccessSpecSchema = z
  .object({
    readers: z
      .array(z.string())
      .meta({
        description:
          'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on data stored within resources.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'DataAccessSpec holds the access control configuration to be enforced on data stored within resources (eg: rows, columns in BigQuery Tables). When associated with data, the data is only accessible to principals explicitly granted access through the DataAccessSpec. Principals with access to the containing resource are not implicitly granted access.',
  })

export type GoogleCloudDataplexV1DataAccessSpec = z.infer<
  typeof GoogleCloudDataplexV1DataAccessSpecSchema
>

export const GoogleCloudDataplexV1ResourceAccessSpecSchema = z
  .object({
    owners: z
      .array(z.string())
      .meta({
        description: 'Optional. The set of principals to be granted owner role on the resource.',
      })
      .exactOptional(),
    readers: z
      .array(z.string())
      .meta({
        description:
          'Optional. The format of strings follows the pattern followed by IAM in the bindings. user:{email}, serviceAccount:{email} group:{email}. The set of principals to be granted reader role on the resource.',
      })
      .exactOptional(),
    writers: z
      .array(z.string())
      .meta({
        description: 'Optional. The set of principals to be granted writer role on the resource.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ResourceAccessSpec holds the access control configuration to be enforced on the resources, for example, Cloud Storage bucket, BigQuery dataset, BigQuery table.',
  })

export type GoogleCloudDataplexV1ResourceAccessSpec = z.infer<
  typeof GoogleCloudDataplexV1ResourceAccessSpecSchema
>

export const GoogleCloudDataplexV1DataAttributeSchema = z
  .object({
    attributeCount: z
      .int32()
      .meta({
        description: 'Output only. The number of child attributes present for this attribute.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the DataAttribute was created.',
        readOnly: true,
      })
      .exactOptional(),
    dataAccessSpec: GoogleCloudDataplexV1DataAccessSpecSchema.meta({
      description:
        'Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables).',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the DataAttribute.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. User friendly display name.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User-defined labels for the DataAttribute.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the dataAttribute, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}.',
        readOnly: true,
      })
      .exactOptional(),
    parentId: z
      .string()
      .meta({
        description:
          'Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4',
      })
      .exactOptional(),
    resourceAccessSpec: GoogleCloudDataplexV1ResourceAccessSpecSchema.meta({
      description:
        'Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table).',
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the DataAttribute was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Denotes one dataAttribute in a dataTaxonomy, for example, PII. DataAttribute resources can be defined in a hierarchy. A single dataAttribute resource can contain specs of multiple types PII - ResourceAccessSpec : - readers :foo@bar.com - DataAccessSpec : - readers :bar@foo.com ',
  })

export type GoogleCloudDataplexV1DataAttribute = z.infer<
  typeof GoogleCloudDataplexV1DataAttributeSchema
>

export const GoogleCloudDataplexV1DataAttributeBindingPathSchema = z
  .object({
    attributes: z
      .array(z.string())
      .meta({
        description:
          'Optional. List of attributes to be associated with the path of the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The name identifier of the path. Nested columns should be of the form: 'address.city'.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a subresource of the given resource, and associated bindings with it. Currently supported subresources are column and partition schema fields within a table.',
  })

export type GoogleCloudDataplexV1DataAttributeBindingPath = z.infer<
  typeof GoogleCloudDataplexV1DataAttributeBindingPathSchema
>

export const GoogleCloudDataplexV1DataAttributeBindingSchema = z
  .object({
    attributes: z
      .array(z.string())
      .meta({
        description:
          'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the DataAttributeBinding was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the DataAttributeBinding.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. User friendly display name.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User-defined labels for the DataAttributeBinding.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the Data Attribute Binding, of the form: projects/{project_number}/locations/{location}/dataAttributeBindings/{data_attribute_binding_id}',
        readOnly: true,
      })
      .exactOptional(),
    paths: z
      .array(GoogleCloudDataplexV1DataAttributeBindingPathSchema)
      .meta({
        description:
          'Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.',
      })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the DataAttributeBinding was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "DataAttributeBinding represents binding of attributes to resources. Eg: Bind 'CustomerInfo' entity with 'PII' attribute.",
  })

export type GoogleCloudDataplexV1DataAttributeBinding = z.infer<
  typeof GoogleCloudDataplexV1DataAttributeBindingSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema = z
  .object({
    average: z
      .number()
      .meta({
        description: 'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
      })
      .exactOptional(),
    max: z
      .number()
      .meta({
        description: 'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
      })
      .exactOptional(),
    min: z
      .number()
      .meta({
        description: 'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
      })
      .exactOptional(),
    quartiles: z
      .array(z.number())
      .meta({
        description:
          'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
      })
      .exactOptional(),
    standardDeviation: z
      .number()
      .meta({
        description:
          'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The profile information for a double type field.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfo = z.infer<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema = z
  .object({
    average: z
      .number()
      .meta({
        description: 'Average of non-null values in the scanned data. NaN, if the field has a NaN.',
      })
      .exactOptional(),
    max: z
      .string()
      .meta({
        description: 'Maximum of non-null values in the scanned data. NaN, if the field has a NaN.',
      })
      .exactOptional(),
    min: z
      .string()
      .meta({
        description: 'Minimum of non-null values in the scanned data. NaN, if the field has a NaN.',
      })
      .exactOptional(),
    quartiles: z
      .array(z.string())
      .meta({
        description:
          'A quartile divides the number of data points into four parts, or quarters, of more-or-less equal size. Three main quartiles used are: The first quartile (Q1) splits off the lowest 25% of data from the highest 75%. It is also known as the lower or 25th empirical quartile, as 25% of the data is below this point. The second quartile (Q2) is the median of a data set. So, 50% of the data lies below this point. The third quartile (Q3) splits off the highest 25% of data from the lowest 75%. It is known as the upper or 75th empirical quartile, as 75% of the data lies below this point. Here, the quartiles is provided as an ordered list of quartile values for the scanned data, occurring in order Q1, median, Q3.',
      })
      .exactOptional(),
    standardDeviation: z
      .number()
      .meta({
        description:
          'Standard deviation of non-null values in the scanned data. NaN, if the field has a NaN.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The profile information for an integer type field.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfo = z.infer<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema = z
  .object({
    averageLength: z
      .number()
      .meta({ description: 'Average length of non-null values in the scanned data.' })
      .exactOptional(),
    maxLength: z
      .string()
      .meta({ description: 'Maximum length of non-null values in the scanned data.' })
      .exactOptional(),
    minLength: z
      .string()
      .meta({ description: 'Minimum length of non-null values in the scanned data.' })
      .exactOptional(),
  })
  .meta({ description: 'The profile information for a string type field.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfo = z.infer<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'Count of the corresponding value in the scanned data.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'String value of a top N non-null value.' })
      .exactOptional(),
  })
  .meta({ description: 'Top N non-null values in the scanned data.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValue = z.infer<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema = z
  .object({
    distinctRatio: z
      .number()
      .meta({
        description:
          'Ratio of rows with distinct values against total scanned rows. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
      })
      .exactOptional(),
    doubleProfile:
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema.meta({
        description: 'Double type field information.',
      }).exactOptional(),
    integerProfile:
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema.meta({
        description: 'Integer type field information.',
      }).exactOptional(),
    nullRatio: z
      .number()
      .meta({ description: 'Ratio of rows with null value against total scanned rows.' })
      .exactOptional(),
    stringProfile:
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema.meta({
        description: 'String type field information.',
      }).exactOptional(),
    topNValues: z
      .array(GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema)
      .meta({
        description:
          'The list of top N non-null values and number of times they occur in the scanned data. N is 10 or equal to the number of distinct values in the field, whichever is smaller. Not available for complex non-groupable field type RECORD and fields with REPEATABLE mode.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The profile information for each field type.' })

export type GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfo = z.infer<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileFieldSchema = z
  .object({
    mode: z
      .string()
      .meta({
        description:
          'The mode of the field. Possible values include: REQUIRED, if it is a required field. NULLABLE, if it is an optional field. REPEATED, if it is a repeated field.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the field.' }).exactOptional(),
    profile: GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema.meta({
      description: 'Profile information for the corresponding field.',
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The data type retrieved from the schema of the data source. For instance, for a BigQuery native table, it is the BigQuery Table Schema (https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#tablefieldschema). For a Dataplex Entity, it is the Entity Schema (https://cloud.google.com/dataplex/docs/reference/rpc/google.cloud.dataplex.v1#type_3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A field within a table.' })

export type GoogleCloudDataplexV1DataProfileResultProfileField = z.infer<
  typeof GoogleCloudDataplexV1DataProfileResultProfileFieldSchema
>

export const GoogleCloudDataplexV1DataProfileResultProfileSchema = z
  .object({
    fields: z
      .array(GoogleCloudDataplexV1DataProfileResultProfileFieldSchema)
      .meta({
        description: 'List of fields with structural and profile information for each field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains name, type, mode and field type specific profile information.' })

export type GoogleCloudDataplexV1DataProfileResultProfile = z.infer<
  typeof GoogleCloudDataplexV1DataProfileResultProfileSchema
>

export const GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema = z
  .object({
    end: z.string().meta({ description: 'Value that marks the end of the range.' }).exactOptional(),
    field: z
      .string()
      .meta({
        description:
          'The field that contains values which monotonically increases over time (e.g. a timestamp column).',
      })
      .exactOptional(),
    start: z
      .string()
      .meta({ description: 'Value that marks the start of the range.' })
      .exactOptional(),
  })
  .meta({ description: 'A data range denoted by a pair of start/end values of a field.' })

export type GoogleCloudDataplexV1ScannedDataIncrementalField = z.infer<
  typeof GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema
>

export const GoogleCloudDataplexV1ScannedDataSchema = z
  .object({
    incrementalField: GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema.meta({
      description: 'The range denoted by values of an incremental field',
    }).exactOptional(),
  })
  .meta({ description: 'The data scanned during processing (e.g. in incremental DataScan)' })

export type GoogleCloudDataplexV1ScannedData = z.infer<
  typeof GoogleCloudDataplexV1ScannedDataSchema
>

export const GoogleCloudDataplexV1DataProfileResultSchema = z
  .object({
    profile: GoogleCloudDataplexV1DataProfileResultProfileSchema.meta({
      description: 'The profile information per field.',
    }).exactOptional(),
    rowCount: z.string().meta({ description: 'The count of rows scanned.' }).exactOptional(),
    scannedData: GoogleCloudDataplexV1ScannedDataSchema.meta({
      description: 'The data scanned for this result.',
    }).exactOptional(),
  })
  .meta({
    description:
      'DataProfileResult defines the output of DataProfileScan. Each field of the table will have field type specific profile result.',
  })

export type GoogleCloudDataplexV1DataProfileResult = z.infer<
  typeof GoogleCloudDataplexV1DataProfileResultSchema
>

export const GoogleCloudDataplexV1DataProfileSpecSchema = z
  .object({})
  .meta({ description: 'DataProfileScan related setting.' })

export type GoogleCloudDataplexV1DataProfileSpec = z.infer<
  typeof GoogleCloudDataplexV1DataProfileSpecSchema
>

export const GoogleCloudDataplexV1DataQualityDimensionResultSchema = z
  .object({
    passed: z
      .boolean()
      .meta({ description: 'Whether the dimension passed or failed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'DataQualityDimensionResult provides a more detailed, per-dimension view of the results.',
  })

export type GoogleCloudDataplexV1DataQualityDimensionResult = z.infer<
  typeof GoogleCloudDataplexV1DataQualityDimensionResultSchema
>

export const GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema = z
  .object({})
  .meta({ description: 'Evaluates whether each column value is null.' })

export type GoogleCloudDataplexV1DataQualityRuleNonNullExpectation = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema = z
  .object({
    maxValue: z
      .string()
      .meta({
        description:
          'Optional. The maximum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
      })
      .exactOptional(),
    minValue: z
      .string()
      .meta({
        description:
          'Optional. The minimum column value allowed for a row to pass this validation. At least one of min_value and max_value need to be provided.',
      })
      .exactOptional(),
    strictMaxEnabled: z
      .boolean()
      .meta({
        description:
          "Optional. Whether each value needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
      })
      .exactOptional(),
    strictMinEnabled: z
      .boolean()
      .meta({
        description:
          "Optional. Whether each value needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Evaluates whether each column value lies between a specified range.' })

export type GoogleCloudDataplexV1DataQualityRuleRangeExpectation = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema = z
  .object({
    regex: z
      .string()
      .meta({ description: 'A regular expression the column value is expected to match.' })
      .exactOptional(),
  })
  .meta({ description: 'Evaluates whether each column value matches a specified regex.' })

export type GoogleCloudDataplexV1DataQualityRuleRegexExpectation = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema = z
  .object({
    sqlExpression: z.string().meta({ description: 'The SQL expression.' }).exactOptional(),
  })
  .meta({
    description:
      'Evaluates whether each row passes the specified condition.The SQL expression needs to use BigQuery standard SQL syntax and should produce a boolean value per row as the result.Example: col1 >= 0 AND col2 < 10',
  })

export type GoogleCloudDataplexV1DataQualityRuleRowConditionExpectation = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({ description: 'Expected values for the column value.' })
      .exactOptional(),
  })
  .meta({ description: 'Evaluates whether each column value is contained by a specified set.' })

export type GoogleCloudDataplexV1DataQualityRuleSetExpectation = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema = z
  .object({
    maxValue: z
      .string()
      .meta({
        description:
          'The maximum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
      })
      .exactOptional(),
    minValue: z
      .string()
      .meta({
        description:
          'The minimum column statistic value allowed for a row to pass this validation.At least one of min_value and max_value need to be provided.',
      })
      .exactOptional(),
    statistic: z
      .enum(['STATISTIC_UNDEFINED', 'MEAN', 'MIN', 'MAX'])
      .meta({ description: 'The aggregate metric to evaluate.' })
      .exactOptional(),
    strictMaxEnabled: z
      .boolean()
      .meta({
        description:
          "Whether column statistic needs to be strictly lesser than ('<') the maximum, or if equality is allowed.Only relevant if a max_value has been defined. Default = false.",
      })
      .exactOptional(),
    strictMinEnabled: z
      .boolean()
      .meta({
        description:
          "Whether column statistic needs to be strictly greater than ('>') the minimum, or if equality is allowed.Only relevant if a min_value has been defined. Default = false.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Evaluates whether the column aggregate statistic lies between a specified range.',
  })

export type GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectation = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema = z
  .object({
    sqlExpression: z.string().meta({ description: 'The SQL expression.' }).exactOptional(),
  })
  .meta({
    description:
      'Evaluates whether the provided expression is true.The SQL expression needs to use BigQuery standard SQL syntax and should produce a scalar boolean result.Example: MIN(col1) >= 0',
  })

export type GoogleCloudDataplexV1DataQualityRuleTableConditionExpectation = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema = z
  .object({})
  .meta({ description: 'Evaluates whether the column has duplicates.' })

export type GoogleCloudDataplexV1DataQualityRuleUniquenessExpectation = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema
>

export const GoogleCloudDataplexV1DataQualityRuleSchema = z
  .object({
    column: z
      .string()
      .meta({ description: 'Optional. The unnested column which this rule is evaluated against.' })
      .exactOptional(),
    dimension: z
      .string()
      .meta({
        description:
          'Required. The dimension a rule belongs to. Results are also aggregated at the dimension level. Supported dimensions are "COMPLETENESS", "ACCURACY", "CONSISTENCY", "VALIDITY", "UNIQUENESS", "INTEGRITY"',
      })
      .exactOptional(),
    ignoreNull: z
      .boolean()
      .meta({
        description:
          'Optional. Rows with null values will automatically fail a rule, unless ignore_null is true. In that case, such null rows are trivially considered passing.Only applicable to ColumnMap rules.',
      })
      .exactOptional(),
    nonNullExpectation: GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema.meta({
      description: 'ColumnMap rule which evaluates whether each column value is null.',
    }).exactOptional(),
    rangeExpectation: GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema.meta({
      description:
        'ColumnMap rule which evaluates whether each column value lies between a specified range.',
    }).exactOptional(),
    regexExpectation: GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema.meta({
      description:
        'ColumnMap rule which evaluates whether each column value matches a specified regex.',
    }).exactOptional(),
    rowConditionExpectation: GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema.meta(
      {
        description: 'Table rule which evaluates whether each row passes the specified condition.',
      },
    ).exactOptional(),
    setExpectation: GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema.meta({
      description:
        'ColumnMap rule which evaluates whether each column value is contained by a specified set.',
    }).exactOptional(),
    statisticRangeExpectation:
      GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema.meta({
        description:
          'ColumnAggregate rule which evaluates whether the column aggregate statistic lies between a specified range.',
      }).exactOptional(),
    tableConditionExpectation:
      GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema.meta({
        description: 'Table rule which evaluates whether the provided expression is true.',
      }).exactOptional(),
    threshold: z
      .number()
      .meta({
        description:
          'Optional. The minimum ratio of passing_rows / total_rows required to pass this rule, with a range of 0.0, 1.0.0 indicates default value (i.e. 1.0).',
      })
      .exactOptional(),
    uniquenessExpectation: GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema.meta({
      description: 'ColumnAggregate rule which evaluates whether the column has duplicates.',
    }).exactOptional(),
  })
  .meta({ description: 'A rule captures data quality intent about a data source.' })

export type GoogleCloudDataplexV1DataQualityRule = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleSchema
>

export const GoogleCloudDataplexV1DataQualityRuleResultSchema = z
  .object({
    evaluatedCount: z
      .string()
      .meta({
        description:
          'The number of rows a rule was evaluated against. This field is only valid for ColumnMap type rules.Evaluated count can be configured to either include all rows (default) - with null rows automatically failing rule evaluation, or exclude null rows from the evaluated_count, by setting ignore_nulls = true.',
      })
      .exactOptional(),
    failingRowsQuery: z
      .string()
      .meta({
        description:
          'The query to find rows that did not pass this rule. Only applies to ColumnMap and RowCondition rules.',
      })
      .exactOptional(),
    nullCount: z
      .string()
      .meta({ description: 'The number of rows with null values in the specified column.' })
      .exactOptional(),
    passRatio: z
      .number()
      .meta({
        description:
          'The ratio of passed_count / evaluated_count. This field is only valid for ColumnMap type rules.',
      })
      .exactOptional(),
    passed: z.boolean().meta({ description: 'Whether the rule passed or failed.' }).exactOptional(),
    passedCount: z
      .string()
      .meta({
        description:
          'The number of rows which passed a rule evaluation. This field is only valid for ColumnMap type rules.',
      })
      .exactOptional(),
    rule: GoogleCloudDataplexV1DataQualityRuleSchema.meta({
      description: 'The rule specified in the DataQualitySpec, as is.',
    }).exactOptional(),
  })
  .meta({
    description: 'DataQualityRuleResult provides a more detailed, per-rule view of the results.',
  })

export type GoogleCloudDataplexV1DataQualityRuleResult = z.infer<
  typeof GoogleCloudDataplexV1DataQualityRuleResultSchema
>

export const GoogleCloudDataplexV1DataQualityResultSchema = z
  .object({
    dimensions: z
      .array(GoogleCloudDataplexV1DataQualityDimensionResultSchema)
      .meta({ description: 'A list of results at the dimension level.' })
      .exactOptional(),
    passed: z
      .boolean()
      .meta({ description: 'Overall data quality result -- true if all rules passed.' })
      .exactOptional(),
    rowCount: z.string().meta({ description: 'The count of rows processed.' }).exactOptional(),
    rules: z
      .array(GoogleCloudDataplexV1DataQualityRuleResultSchema)
      .meta({ description: 'A list of all the rules in a job, and their results.' })
      .exactOptional(),
    scannedData: GoogleCloudDataplexV1ScannedDataSchema.meta({
      description: 'The data scanned for this result.',
    }).exactOptional(),
  })
  .meta({ description: 'The output of a DataQualityScan.' })

export type GoogleCloudDataplexV1DataQualityResult = z.infer<
  typeof GoogleCloudDataplexV1DataQualityResultSchema
>

export const GoogleCloudDataplexV1DataQualitySpecSchema = z
  .object({
    rules: z
      .array(GoogleCloudDataplexV1DataQualityRuleSchema)
      .meta({
        description:
          'The list of rules to evaluate against a data source. At least one rule is required.',
      })
      .exactOptional(),
  })
  .meta({ description: 'DataQualityScan related setting.' })

export type GoogleCloudDataplexV1DataQualitySpec = z.infer<
  typeof GoogleCloudDataplexV1DataQualitySpecSchema
>

export const GoogleCloudDataplexV1DataSourceSchema = z
  .object({
    entity: z
      .string()
      .meta({
        description:
          'Immutable. The Dataplex entity that represents the data source (e.g. BigQuery table) for DataScan, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{entity_id}.',
      })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Immutable. The service-qualified full resource name of the cloud resource for a DataScan job to scan against. The field could be: BigQuery table of type "TABLE" for DataProfileScan/DataQualityScan Format: //bigquery.googleapis.com/projects/PROJECT_ID/datasets/DATASET_ID/tables/TABLE_ID',
      })
      .exactOptional(),
  })
  .meta({ description: 'The data source for DataScan.' })

export type GoogleCloudDataplexV1DataSource = z.infer<typeof GoogleCloudDataplexV1DataSourceSchema>

export const GoogleCloudDataplexV1TriggerOnDemandSchema = z
  .object({})
  .meta({ description: 'The scan runs once via RunDataScan API.' })

export type GoogleCloudDataplexV1TriggerOnDemand = z.infer<
  typeof GoogleCloudDataplexV1TriggerOnDemandSchema
>

export const GoogleCloudDataplexV1TriggerScheduleSchema = z
  .object({
    cron: z
      .string()
      .meta({
        description:
          'Required. Cron (https://en.wikipedia.org/wiki/Cron) schedule for running scans periodically.To explicitly set a timezone in the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database (wikipedia (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List)). For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.This field is required for Schedule scans.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The scan is scheduled to run periodically.' })

export type GoogleCloudDataplexV1TriggerSchedule = z.infer<
  typeof GoogleCloudDataplexV1TriggerScheduleSchema
>

export const GoogleCloudDataplexV1TriggerSchema = z
  .object({
    onDemand: GoogleCloudDataplexV1TriggerOnDemandSchema.meta({
      description: 'The scan runs once via RunDataScan API.',
    }).exactOptional(),
    schedule: GoogleCloudDataplexV1TriggerScheduleSchema.meta({
      description: 'The scan is scheduled to run periodically.',
    }).exactOptional(),
  })
  .meta({ description: 'DataScan scheduling and trigger settings.' })

export type GoogleCloudDataplexV1Trigger = z.infer<typeof GoogleCloudDataplexV1TriggerSchema>

export const GoogleCloudDataplexV1DataScanExecutionSpecSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          'Immutable. The unnested field (of type Date or Timestamp) that contains values which monotonically increase over time.If not specified, a data scan will run for all data in the table.',
      })
      .exactOptional(),
    trigger: GoogleCloudDataplexV1TriggerSchema.meta({
      description:
        'Optional. Spec related to how often and when a scan should be triggered.If not specified, the default is OnDemand, which means the scan will not run until the user calls RunDataScan API.',
    }).exactOptional(),
  })
  .meta({ description: 'DataScan execution settings.' })

export type GoogleCloudDataplexV1DataScanExecutionSpec = z.infer<
  typeof GoogleCloudDataplexV1DataScanExecutionSpecSchema
>

export const GoogleCloudDataplexV1DataScanExecutionStatusSchema = z
  .object({
    latestJobEndTime: z
      .string()
      .meta({ description: 'The time when the latest DataScanJob ended.' })
      .exactOptional(),
    latestJobStartTime: z
      .string()
      .meta({ description: 'The time when the latest DataScanJob started.' })
      .exactOptional(),
  })
  .meta({ description: 'Status of the data scan execution.' })

export type GoogleCloudDataplexV1DataScanExecutionStatus = z.infer<
  typeof GoogleCloudDataplexV1DataScanExecutionStatusSchema
>

export const GoogleCloudDataplexV1DataScanSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the scan was created.', readOnly: true })
      .exactOptional(),
    data: GoogleCloudDataplexV1DataSourceSchema.meta({
      description: 'Required. The data source for DataScan.',
    }).exactOptional(),
    dataProfileResult: GoogleCloudDataplexV1DataProfileResultSchema.meta({
      description: 'Output only. The result of the data profile scan.',
      readOnly: true,
    }).exactOptional(),
    dataProfileSpec: GoogleCloudDataplexV1DataProfileSpecSchema.meta({
      description: 'DataProfileScan related setting.',
    }).exactOptional(),
    dataQualityResult: GoogleCloudDataplexV1DataQualityResultSchema.meta({
      description: 'Output only. The result of the data quality scan.',
      readOnly: true,
    }).exactOptional(),
    dataQualitySpec: GoogleCloudDataplexV1DataQualitySpecSchema.meta({
      description: 'DataQualityScan related setting.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional. Description of the scan. Must be between 1-1024 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Optional. User friendly display name. Must be between 1-256 characters.',
      })
      .exactOptional(),
    executionSpec: GoogleCloudDataplexV1DataScanExecutionSpecSchema.meta({
      description:
        'Optional. DataScan execution settings.If not specified, the fields in it will use their default values.',
    }).exactOptional(),
    executionStatus: GoogleCloudDataplexV1DataScanExecutionStatusSchema.meta({
      description: 'Output only. Status of the data scan execution.',
      readOnly: true,
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User-defined labels for the scan.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the scan, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
      .meta({ description: 'Output only. Current state of the DataScan.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE'])
      .meta({ description: 'Output only. The type of DataScan.', readOnly: true })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the scan was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a user-visible job which provides the insights for the related data source.For example: Data Quality: generates queries based on the rules and runs against the data to get data quality check results. Data Profile: analyzes the data in table(s) and generates insights about the structure, content and relationships (such as null percent, cardinality, min/max/mean, etc).',
  })

export type GoogleCloudDataplexV1DataScan = z.infer<typeof GoogleCloudDataplexV1DataScanSchema>

export const GoogleCloudDataplexV1DataScanEventDataProfileResultSchema = z
  .object({
    rowCount: z
      .string()
      .meta({ description: 'The count of rows processed in the data scan job.' })
      .exactOptional(),
  })
  .meta({ description: 'Data profile result for data scan job.' })

export type GoogleCloudDataplexV1DataScanEventDataProfileResult = z.infer<
  typeof GoogleCloudDataplexV1DataScanEventDataProfileResultSchema
>

export const GoogleCloudDataplexV1DataScanEventDataQualityResultSchema = z
  .object({
    dimensionPassed: z
      .record(z.string(), z.boolean())
      .meta({
        description:
          'The result of each dimension for data quality result. The key of the map is the name of the dimension. The value is the bool value depicting whether the dimension result was pass or not.',
      })
      .exactOptional(),
    passed: z
      .boolean()
      .meta({ description: 'Whether the data quality result was pass or not.' })
      .exactOptional(),
    rowCount: z
      .string()
      .meta({ description: 'The count of rows processed in the data scan job.' })
      .exactOptional(),
  })
  .meta({ description: 'Data quality result for data scan job.' })

export type GoogleCloudDataplexV1DataScanEventDataQualityResult = z.infer<
  typeof GoogleCloudDataplexV1DataScanEventDataQualityResultSchema
>

export const GoogleCloudDataplexV1DataScanEventSchema = z
  .object({
    dataProfile: GoogleCloudDataplexV1DataScanEventDataProfileResultSchema.meta({
      description: 'Data profile result for data profile type data scan.',
    }).exactOptional(),
    dataQuality: GoogleCloudDataplexV1DataScanEventDataQualityResultSchema.meta({
      description: 'Data quality result for data quality type data scan.',
    }).exactOptional(),
    dataSource: z
      .string()
      .meta({ description: 'The data source of the data scan' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time when the data scan job finished.' })
      .exactOptional(),
    jobId: z
      .string()
      .meta({ description: 'The identifier of the specific data scan job this log entry is for.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The message describing the data scan job event.' })
      .exactOptional(),
    scope: z
      .enum(['SCOPE_UNSPECIFIED', 'FULL', 'INCREMENTAL'])
      .meta({ description: 'The scope of the data scan (e.g. full, incremental).' })
      .exactOptional(),
    specVersion: z
      .string()
      .meta({ description: 'A version identifier of the spec which was used to execute this job.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time when the data scan job started to run.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'STARTED', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
      .meta({ description: 'The status of the data scan job.' })
      .exactOptional(),
    trigger: z
      .enum(['TRIGGER_UNSPECIFIED', 'ON_DEMAND', 'SCHEDULE'])
      .meta({ description: 'The trigger type of the data scan job.' })
      .exactOptional(),
    type: z
      .enum(['SCAN_TYPE_UNSPECIFIED', 'DATA_PROFILE', 'DATA_QUALITY'])
      .meta({ description: 'The type of the data scan.' })
      .exactOptional(),
  })
  .meta({
    description:
      "These messages contain information about the execution of a datascan. The monitored resource is 'DataScan'",
  })

export type GoogleCloudDataplexV1DataScanEvent = z.infer<
  typeof GoogleCloudDataplexV1DataScanEventSchema
>

export const GoogleCloudDataplexV1DataScanJobSchema = z
  .object({
    dataProfileResult: GoogleCloudDataplexV1DataProfileResultSchema.meta({
      description: 'Output only. The result of the data profile scan.',
      readOnly: true,
    }).exactOptional(),
    dataProfileSpec: GoogleCloudDataplexV1DataProfileSpecSchema.meta({
      description: 'Output only. DataProfileScan related setting.',
      readOnly: true,
    }).exactOptional(),
    dataQualityResult: GoogleCloudDataplexV1DataQualityResultSchema.meta({
      description: 'Output only. The result of the data quality scan.',
      readOnly: true,
    }).exactOptional(),
    dataQualitySpec: GoogleCloudDataplexV1DataQualitySpecSchema.meta({
      description: 'Output only. DataQualityScan related setting.',
      readOnly: true,
    }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. The time when the DataScanJob ended.', readOnly: true })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Output only. Additional information about the current state.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the DataScanJob, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}/jobs/{job_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'Output only. The time when the DataScanJob was started.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'RUNNING',
        'CANCELING',
        'CANCELLED',
        'SUCCEEDED',
        'FAILED',
        'PENDING',
      ])
      .meta({ description: 'Output only. Execution state for the DataScanJob.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE'])
      .meta({ description: 'Output only. The type of the parent DataScan.', readOnly: true })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description: 'Output only. System generated globally unique ID for the DataScanJob.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A DataScanJob represents an instance of DataScan execution.' })

export type GoogleCloudDataplexV1DataScanJob = z.infer<
  typeof GoogleCloudDataplexV1DataScanJobSchema
>

export const GoogleCloudDataplexV1DataTaxonomySchema = z
  .object({
    attributeCount: z
      .int32()
      .meta({
        description: 'Output only. The number of attributes in the DataTaxonomy.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the DataTaxonomy was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the DataTaxonomy.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. User friendly display name.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User-defined labels for the DataTaxonomy.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the DataTaxonomy, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{data_taxonomy_id}.',
        readOnly: true,
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the dataTaxonomy. This ID will be different if the DataTaxonomy is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the DataTaxonomy was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "DataTaxonomy represents a set of hierarchical DataAttributes resources, grouped with a common theme Eg: 'SensitiveDataTaxonomy' can have attributes to manage PII data. It is defined at project level.",
  })

export type GoogleCloudDataplexV1DataTaxonomy = z.infer<
  typeof GoogleCloudDataplexV1DataTaxonomySchema
>

export const GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of action. Eg. IncompatibleDataSchema, InvalidDataFormat' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the action.' })

export type GoogleCloudDataplexV1DiscoveryEventActionDetails = z.infer<
  typeof GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema = z
  .object({
    parameters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A list of discovery configuration parameters in effect. The keys are the field paths within DiscoverySpec. Eg. includePatterns, excludePatterns, csvOptions.disableTypeInference, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about configuration events.' })

export type GoogleCloudDataplexV1DiscoveryEventConfigDetails = z.infer<
  typeof GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema = z
  .object({
    entity: z
      .string()
      .meta({
        description:
          'The name of the entity resource. The name is the fully-qualified resource name.',
      })
      .exactOptional(),
    type: z
      .enum(['ENTITY_TYPE_UNSPECIFIED', 'TABLE', 'FILESET'])
      .meta({ description: 'The type of the entity resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the entity.' })

export type GoogleCloudDataplexV1DiscoveryEventEntityDetails = z.infer<
  typeof GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema = z
  .object({
    entity: z
      .string()
      .meta({
        description:
          'The name to the containing entity resource. The name is the fully-qualified resource name.',
      })
      .exactOptional(),
    partition: z
      .string()
      .meta({
        description:
          'The name to the partition resource. The name is the fully-qualified resource name.',
      })
      .exactOptional(),
    sampledDataLocations: z
      .array(z.string())
      .meta({
        description:
          'The locations of the data items (e.g., a Cloud Storage objects) sampled for metadata inference.',
      })
      .exactOptional(),
    type: z
      .enum(['ENTITY_TYPE_UNSPECIFIED', 'TABLE', 'FILESET'])
      .meta({ description: 'The type of the containing entity resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the partition.' })

export type GoogleCloudDataplexV1DiscoveryEventPartitionDetails = z.infer<
  typeof GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema
>

export const GoogleCloudDataplexV1DiscoveryEventSchema = z
  .object({
    action: GoogleCloudDataplexV1DiscoveryEventActionDetailsSchema.meta({
      description: 'Details about the action associated with the event.',
    }).exactOptional(),
    assetId: z.string().meta({ description: 'The id of the associated asset.' }).exactOptional(),
    config: GoogleCloudDataplexV1DiscoveryEventConfigDetailsSchema.meta({
      description: 'Details about discovery configuration in effect.',
    }).exactOptional(),
    dataLocation: z
      .string()
      .meta({ description: 'The data location associated with the event.' })
      .exactOptional(),
    entity: GoogleCloudDataplexV1DiscoveryEventEntityDetailsSchema.meta({
      description: 'Details about the entity associated with the event.',
    }).exactOptional(),
    lakeId: z.string().meta({ description: 'The id of the associated lake.' }).exactOptional(),
    message: z.string().meta({ description: 'The log message.' }).exactOptional(),
    partition: GoogleCloudDataplexV1DiscoveryEventPartitionDetailsSchema.meta({
      description: 'Details about the partition associated with the event.',
    }).exactOptional(),
    type: z
      .enum([
        'EVENT_TYPE_UNSPECIFIED',
        'CONFIG',
        'ENTITY_CREATED',
        'ENTITY_UPDATED',
        'ENTITY_DELETED',
        'PARTITION_CREATED',
        'PARTITION_UPDATED',
        'PARTITION_DELETED',
      ])
      .meta({ description: 'The type of the event being logged.' })
      .exactOptional(),
    zoneId: z.string().meta({ description: 'The id of the associated zone.' }).exactOptional(),
  })
  .meta({ description: 'The payload associated with Discovery data processing.' })

export type GoogleCloudDataplexV1DiscoveryEvent = z.infer<
  typeof GoogleCloudDataplexV1DiscoveryEventSchema
>

export const GoogleCloudDataplexV1StorageAccessSchema = z
  .object({
    read: z
      .enum(['ACCESS_MODE_UNSPECIFIED', 'DIRECT', 'MANAGED'])
      .meta({
        description:
          'Output only. Describes the read access mechanism of the data. Not user settable.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the access mechanism of the data within its storage location.' })

export type GoogleCloudDataplexV1StorageAccess = z.infer<
  typeof GoogleCloudDataplexV1StorageAccessSchema
>

export const GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema = z
  .object({
    compatible: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the entity is compatible and can be represented in the metadata store.',
        readOnly: true,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'Output only. Provides additional detail if the entity is incompatible with the metadata store.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Provides compatibility information for a specific metadata store.' })

export type GoogleCloudDataplexV1EntityCompatibilityStatusCompatibility = z.infer<
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema
>

export const GoogleCloudDataplexV1EntityCompatibilityStatusSchema = z
  .object({
    bigquery: GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema.meta({
      description: 'Output only. Whether this entity is compatible with BigQuery.',
      readOnly: true,
    }).exactOptional(),
    hiveMetastore: GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema.meta({
      description: 'Output only. Whether this entity is compatible with Hive Metastore.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Provides compatibility information for various metadata stores.' })

export type GoogleCloudDataplexV1EntityCompatibilityStatus = z.infer<
  typeof GoogleCloudDataplexV1EntityCompatibilityStatusSchema
>

export const GoogleCloudDataplexV1StorageFormatCsvOptionsSchema = z
  .object({
    delimiter: z
      .string()
      .meta({ description: "Optional. The delimiter used to separate values. Defaults to ','." })
      .exactOptional(),
    encoding: z
      .string()
      .meta({
        description:
          'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8", and "ISO-8859-1". Defaults to UTF-8 if unspecified.',
      })
      .exactOptional(),
    headerRows: z
      .int32()
      .meta({
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows. Defaults to 0.',
      })
      .exactOptional(),
    quote: z
      .string()
      .meta({
        description:
          "Optional. The character used to quote column values. Accepts '\"' (double quotation mark) or ''' (single quotation mark). Defaults to '\"' (double quotation mark) if unspecified.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes CSV and similar semi-structured data formats.' })

export type GoogleCloudDataplexV1StorageFormatCsvOptions = z.infer<
  typeof GoogleCloudDataplexV1StorageFormatCsvOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema = z
  .object({
    metadataLocation: z
      .string()
      .meta({
        description:
          'Optional. The location of where the iceberg metadata is present, must be within the table path',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes Iceberg data format.' })

export type GoogleCloudDataplexV1StorageFormatIcebergOptions = z.infer<
  typeof GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatJsonOptionsSchema = z
  .object({
    encoding: z
      .string()
      .meta({
        description:
          'Optional. The character encoding of the data. Accepts "US-ASCII", "UTF-8" and "ISO-8859-1". Defaults to UTF-8 if not specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes JSON data format.' })

export type GoogleCloudDataplexV1StorageFormatJsonOptions = z.infer<
  typeof GoogleCloudDataplexV1StorageFormatJsonOptionsSchema
>

export const GoogleCloudDataplexV1StorageFormatSchema = z
  .object({
    compressionFormat: z
      .enum(['COMPRESSION_FORMAT_UNSPECIFIED', 'GZIP', 'BZIP2'])
      .meta({
        description:
          'Optional. The compression type associated with the stored data. If unspecified, the data is uncompressed.',
      })
      .exactOptional(),
    csv: GoogleCloudDataplexV1StorageFormatCsvOptionsSchema.meta({
      description: 'Optional. Additional information about CSV formatted data.',
    }).exactOptional(),
    format: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. The data format associated with the stored data, which represents content type values. The value is inferred from mime type.',
        readOnly: true,
      })
      .exactOptional(),
    iceberg: GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema.meta({
      description: 'Optional. Additional information about iceberg tables.',
    }).exactOptional(),
    json: GoogleCloudDataplexV1StorageFormatJsonOptionsSchema.meta({
      description: 'Optional. Additional information about CSV formatted data.',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Required. The mime type descriptor for the data. Must match the pattern {type}/{subtype}. Supported values: application/x-parquet application/x-avro application/x-orc application/x-tfrecord application/x-parquet+iceberg application/x-avro+iceberg application/x-orc+iceberg application/json application/{subtypes} text/csv text/ image/{image subtype} video/{video subtype} audio/{audio subtype}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the format of the data within its storage location.' })

export type GoogleCloudDataplexV1StorageFormat = z.infer<
  typeof GoogleCloudDataplexV1StorageFormatSchema
>

type GoogleCloudDataplexV1SchemaSchemaFieldType = {
  description?: string
  fields?: GoogleCloudDataplexV1SchemaSchemaFieldType[]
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

export const GoogleCloudDataplexV1SchemaSchemaFieldSchema: z.ZodType<GoogleCloudDataplexV1SchemaSchemaFieldType> =
  z
    .object({
      description: z
        .string()
        .meta({
          description:
            'Optional. User friendly field description. Must be less than or equal to 1024 characters.',
        })
        .exactOptional(),
      fields: z
        .array(z.lazy(() => GoogleCloudDataplexV1SchemaSchemaFieldSchema))
        .meta({ description: 'Optional. Any nested field for complex types.' })
        .exactOptional(),
      mode: z
        .enum(['MODE_UNSPECIFIED', 'REQUIRED', 'NULLABLE', 'REPEATED'])
        .meta({ description: 'Required. Additional field semantics.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Required. The name of the field. Must contain only letters, numbers and underscores, with a maximum length of 767 characters, and must begin with a letter or underscore.',
        })
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Required. The type of field.' })
        .exactOptional(),
    })
    .meta({ description: 'Represents a column field within a table schema.' })

export type GoogleCloudDataplexV1SchemaSchemaField = z.infer<
  typeof GoogleCloudDataplexV1SchemaSchemaFieldSchema
>

export const GoogleCloudDataplexV1SchemaPartitionFieldSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. Partition field name must consist of letters, numbers, and underscores only, with a maximum of length of 256 characters, and must begin with a letter or underscore..',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Required. Immutable. The type of field.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a key field within the entity's partition structure. You could have up to 20 partition fields, but only the first 10 partitions have the filtering ability due to performance consideration. Note: Partition fields are immutable.",
  })

export type GoogleCloudDataplexV1SchemaPartitionField = z.infer<
  typeof GoogleCloudDataplexV1SchemaPartitionFieldSchema
>

export const GoogleCloudDataplexV1SchemaSchema = z
  .object({
    fields: z
      .array(GoogleCloudDataplexV1SchemaSchemaFieldSchema)
      .meta({
        description:
          'Optional. The sequence of fields describing data in table entities. Note: BigQuery SchemaFields are immutable.',
      })
      .exactOptional(),
    partitionFields: z
      .array(GoogleCloudDataplexV1SchemaPartitionFieldSchema)
      .meta({
        description:
          'Optional. The sequence of fields describing the partition structure in entities. If this field is empty, there are no partitions within the data.',
      })
      .exactOptional(),
    partitionStyle: z
      .enum(['PARTITION_STYLE_UNSPECIFIED', 'HIVE_COMPATIBLE'])
      .meta({
        description:
          'Optional. The structure of paths containing partition data within the entity.',
      })
      .exactOptional(),
    userManaged: z
      .boolean()
      .meta({
        description:
          'Required. Set to true if user-managed or false if managed by Dataplex. The default is false (managed by Dataplex). Set to falseto enable Dataplex discovery to update the schema. including new data discovery, schema inference, and schema evolution. Users retain the ability to input and edit the schema. Dataplex treats schema input by the user as though produced by a previous Dataplex discovery operation, and it will evolve the schema and take action based on that treatment. Set to true to fully manage the entity schema. This setting guarantees that Dataplex will not change schema fields.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Schema information describing the structure and layout of the data.' })

export type GoogleCloudDataplexV1Schema = z.infer<typeof GoogleCloudDataplexV1SchemaSchema>

export const GoogleCloudDataplexV1EntitySchema = z
  .object({
    access: GoogleCloudDataplexV1StorageAccessSchema.meta({
      description: 'Output only. Identifies the access mechanism to the entity. Not user settable.',
      readOnly: true,
    }).exactOptional(),
    asset: z
      .string()
      .meta({
        description:
          'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
      })
      .exactOptional(),
    catalogEntry: z
      .string()
      .meta({
        description: 'Output only. The name of the associated Data Catalog entry.',
        readOnly: true,
      })
      .exactOptional(),
    compatibility: GoogleCloudDataplexV1EntityCompatibilityStatusSchema.meta({
      description: 'Output only. Metadata stores that the entity is compatible with.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the entity was created.', readOnly: true })
      .exactOptional(),
    dataPath: z
      .string()
      .meta({
        description:
          'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
      })
      .exactOptional(),
    dataPathPattern: z
      .string()
      .meta({
        description:
          'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Optional. Display name must be shorter than or equal to 256 characters.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
      })
      .exactOptional(),
    format: GoogleCloudDataplexV1StorageFormatSchema.meta({
      description:
        'Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the entity, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{id}.',
        readOnly: true,
      })
      .exactOptional(),
    schema: GoogleCloudDataplexV1SchemaSchema.meta({
      description:
        'Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.',
    }).exactOptional(),
    system: z
      .enum(['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY'])
      .meta({
        description: 'Required. Immutable. Identifies the storage system of the entity data.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'TABLE', 'FILESET'])
      .meta({ description: 'Required. Immutable. The type of entity.' })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the entity was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents tables and fileset metadata contained within a zone.' })

export type GoogleCloudDataplexV1Entity = z.infer<typeof GoogleCloudDataplexV1EntitySchema>

export const GoogleCloudDataplexV1EnvironmentEndpointsSchema = z
  .object({
    notebooks: z
      .string()
      .meta({ description: 'Output only. URI to serve notebook APIs', readOnly: true })
      .exactOptional(),
    sql: z
      .string()
      .meta({ description: 'Output only. URI to serve SQL APIs', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'URI Endpoints to access sessions associated with the Environment.' })

export type GoogleCloudDataplexV1EnvironmentEndpoints = z.infer<
  typeof GoogleCloudDataplexV1EnvironmentEndpointsSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema = z
  .object({
    diskSizeGb: z
      .int32()
      .meta({ description: 'Optional. Size in GB of the disk. Default is 100 GB.' })
      .exactOptional(),
    maxNodeCount: z
      .int32()
      .meta({
        description:
          'Optional. Max configurable nodes. If max_node_count > node_count, then auto-scaling is enabled.',
      })
      .exactOptional(),
    nodeCount: z
      .int32()
      .meta({
        description:
          'Optional. Total number of nodes in the sessions created for this environment.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Compute resources associated with the analyze interactive workloads.' })

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResources = z.infer<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema = z
  .object({
    imageVersion: z
      .string()
      .meta({ description: 'Required. Dataplex Image version.' })
      .exactOptional(),
    javaLibraries: z
      .array(z.string())
      .meta({
        description:
          'Optional. List of Java jars to be included in the runtime environment. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Spark properties to provide configuration for use in sessions created for this environment. The properties to set on daemon config files. Property keys are specified in prefix:property format. The prefix must be "spark".',
      })
      .exactOptional(),
    pythonPackages: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
      })
      .exactOptional(),
  })
  .meta({ description: 'Software Runtime Configuration to run Analyze.' })

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntime = z.infer<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema
>

export const GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema = z
  .object({
    compute: GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema.meta({
      description: 'Optional. Compute resources needed for analyze interactive workloads.',
    }).exactOptional(),
    osImage: GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema.meta({
      description: 'Required. Software Runtime Configuration for analyze interactive workloads.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for the underlying infrastructure used to run workloads.' })

export type GoogleCloudDataplexV1EnvironmentInfrastructureSpec = z.infer<
  typeof GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema
>

export const GoogleCloudDataplexV1EnvironmentSessionSpecSchema = z
  .object({
    enableFastStartup: z
      .boolean()
      .meta({
        description:
          'Optional. If True, this causes sessions to be pre-created and available for faster startup to enable interactive exploration use-cases. This defaults to False to avoid additional billed charges. These can only be set to True for the environment with name set to "default", and with default configuration.',
      })
      .exactOptional(),
    maxIdleDuration: z
      .string()
      .meta({
        description:
          'Optional. The idle time configuration of the session. The session will be auto-terminated at the end of this period.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for sessions created for this environment.' })

export type GoogleCloudDataplexV1EnvironmentSessionSpec = z.infer<
  typeof GoogleCloudDataplexV1EnvironmentSessionSpecSchema
>

export const GoogleCloudDataplexV1EnvironmentSessionStatusSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          'Output only. Queries over sessions to mark whether the environment is currently active or not',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Status of sessions created for this environment.' })

export type GoogleCloudDataplexV1EnvironmentSessionStatus = z.infer<
  typeof GoogleCloudDataplexV1EnvironmentSessionStatusSchema
>

export const GoogleCloudDataplexV1EnvironmentSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Environment creation time.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the environment.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. User friendly display name.' })
      .exactOptional(),
    endpoints: GoogleCloudDataplexV1EnvironmentEndpointsSchema.meta({
      description: 'Output only. URI Endpoints to access sessions associated with the Environment.',
      readOnly: true,
    }).exactOptional(),
    infrastructureSpec: GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema.meta({
      description: 'Required. Infrastructure specification for the Environment.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User defined labels for the environment.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the environment, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}',
        readOnly: true,
      })
      .exactOptional(),
    sessionSpec: GoogleCloudDataplexV1EnvironmentSessionSpecSchema.meta({
      description: 'Optional. Configuration for sessions created for this environment.',
    }).exactOptional(),
    sessionStatus: GoogleCloudDataplexV1EnvironmentSessionStatusSchema.meta({
      description: 'Output only. Status of sessions created for this environment.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
      .meta({ description: 'Output only. Current state of the environment.', readOnly: true })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the environment. This ID will be different if the environment is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the environment was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Environment represents a user-visible compute infrastructure for analytics within a lake.',
  })

export type GoogleCloudDataplexV1Environment = z.infer<
  typeof GoogleCloudDataplexV1EnvironmentSchema
>

export const GoogleCloudDataplexV1JobSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Output only. The time when the job ended.', readOnly: true })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Output only. Additional information about the current state.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the job, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/tasks/{task_id}/jobs/{job_id}.',
        readOnly: true,
      })
      .exactOptional(),
    retryCount: z
      .uint32()
      .meta({
        description:
          'Output only. The number of times the job has been retried (excluding the initial attempt).',
        readOnly: true,
      })
      .exactOptional(),
    service: z
      .enum(['SERVICE_UNSPECIFIED', 'DATAPROC'])
      .meta({ description: 'Output only. The underlying service running a job.', readOnly: true })
      .exactOptional(),
    serviceJob: z
      .string()
      .meta({
        description:
          'Output only. The full resource name for the job run under a particular service.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. The time when the job was started.', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'RUNNING',
        'CANCELLING',
        'CANCELLED',
        'SUCCEEDED',
        'FAILED',
        'ABORTED',
      ])
      .meta({ description: 'Output only. Execution state for the job.', readOnly: true })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description: 'Output only. System generated globally unique ID for the job.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A job represents an instance of a task.' })

export type GoogleCloudDataplexV1Job = z.infer<typeof GoogleCloudDataplexV1JobSchema>

export const GoogleCloudDataplexV1JobEventSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The time when the job ended running.' })
      .exactOptional(),
    jobId: z.string().meta({ description: 'The unique id identifying the job.' }).exactOptional(),
    message: z.string().meta({ description: 'The log message.' }).exactOptional(),
    retries: z.int32().meta({ description: 'The number of retries.' }).exactOptional(),
    service: z
      .enum(['SERVICE_UNSPECIFIED', 'DATAPROC'])
      .meta({ description: 'The service used to execute the job.' })
      .exactOptional(),
    serviceJob: z
      .string()
      .meta({ description: 'The reference to the job within the service.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time when the job started running.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'CANCELLED', 'ABORTED'])
      .meta({ description: 'The job state on completion.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'SPARK', 'NOTEBOOK'])
      .meta({ description: 'The type of the job.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The payload associated with Job logs that contains events describing jobs that have run within a Lake.',
  })

export type GoogleCloudDataplexV1JobEvent = z.infer<typeof GoogleCloudDataplexV1JobEventSchema>

export const GoogleCloudDataplexV1LakeMetastoreSchema = z
  .object({
    service: z
      .string()
      .meta({
        description:
          'Optional. A relative reference to the Dataproc Metastore (https://cloud.google.com/dataproc-metastore/docs) service associated with the lake: projects/{project_id}/locations/{location_id}/services/{service_id}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings to manage association of Dataproc Metastore with a lake.' })

export type GoogleCloudDataplexV1LakeMetastore = z.infer<
  typeof GoogleCloudDataplexV1LakeMetastoreSchema
>

export const GoogleCloudDataplexV1LakeMetastoreStatusSchema = z
  .object({
    endpoint: z
      .string()
      .meta({ description: 'The URI of the endpoint used to access the Metastore service.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Additional information about the current status.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NONE', 'READY', 'UPDATING', 'ERROR'])
      .meta({ description: 'Current state of association.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Last update time of the metastore status of the lake.' })
      .exactOptional(),
  })
  .meta({ description: 'Status of Lake and Dataproc Metastore service instance association.' })

export type GoogleCloudDataplexV1LakeMetastoreStatus = z.infer<
  typeof GoogleCloudDataplexV1LakeMetastoreStatusSchema
>

export const GoogleCloudDataplexV1LakeSchema = z
  .object({
    assetStatus: GoogleCloudDataplexV1AssetStatusSchema.meta({
      description: 'Output only. Aggregated status of the underlying assets of the lake.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the lake was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the lake.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. User friendly display name.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User-defined labels for the lake.' })
      .exactOptional(),
    metastore: GoogleCloudDataplexV1LakeMetastoreSchema.meta({
      description:
        'Optional. Settings to manage lake and Dataproc Metastore service instance association.',
    }).exactOptional(),
    metastoreStatus: GoogleCloudDataplexV1LakeMetastoreStatusSchema.meta({
      description: 'Output only. Metastore status of the lake.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
        readOnly: true,
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Output only. Service account associated with this lake. This service account must be authorized to access or operate on resources managed by the lake.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
      .meta({ description: 'Output only. Current state of the lake.', readOnly: true })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the lake. This ID will be different if the lake is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the lake was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A lake is a centralized repository for managing enterprise data across the organization distributed across many cloud projects, and stored in a variety of storage services such as Google Cloud Storage and BigQuery. The resources attached to a lake are referred to as managed resources. Data within these managed resources can be structured or unstructured. A lake provides data admins with tools to organize, secure and manage their data at scale, and provides data scientists and data engineers an integrated experience to easily search, discover, analyze and transform data and associated metadata.',
  })

export type GoogleCloudDataplexV1Lake = z.infer<typeof GoogleCloudDataplexV1LakeSchema>

export const GoogleCloudDataplexV1ListActionsResponseSchema = z
  .object({
    actions: z
      .array(GoogleCloudDataplexV1ActionSchema)
      .meta({ description: 'Actions under the given parent lake/zone/asset.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List actions response.' })

export type GoogleCloudDataplexV1ListActionsResponse = z.infer<
  typeof GoogleCloudDataplexV1ListActionsResponseSchema
>

export const GoogleCloudDataplexV1ListAssetsResponseSchema = z
  .object({
    assets: z
      .array(GoogleCloudDataplexV1AssetSchema)
      .meta({ description: 'Asset under the given parent zone.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List assets response.' })

export type GoogleCloudDataplexV1ListAssetsResponse = z.infer<
  typeof GoogleCloudDataplexV1ListAssetsResponseSchema
>

export const GoogleCloudDataplexV1ListContentResponseSchema = z
  .object({
    content: z
      .array(GoogleCloudDataplexV1ContentSchema)
      .meta({ description: 'Content under the given parent lake.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List content response.' })

export type GoogleCloudDataplexV1ListContentResponse = z.infer<
  typeof GoogleCloudDataplexV1ListContentResponseSchema
>

export const GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema = z
  .object({
    dataAttributeBindings: z
      .array(GoogleCloudDataplexV1DataAttributeBindingSchema)
      .meta({ description: 'DataAttributeBindings under the given parent Location.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    unreachableLocations: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'List DataAttributeBindings response.' })

export type GoogleCloudDataplexV1ListDataAttributeBindingsResponse = z.infer<
  typeof GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema
>

export const GoogleCloudDataplexV1ListDataAttributesResponseSchema = z
  .object({
    dataAttributes: z
      .array(GoogleCloudDataplexV1DataAttributeSchema)
      .meta({ description: 'DataAttributes under the given parent DataTaxonomy.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    unreachableLocations: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'List DataAttributes response.' })

export type GoogleCloudDataplexV1ListDataAttributesResponse = z.infer<
  typeof GoogleCloudDataplexV1ListDataAttributesResponseSchema
>

export const GoogleCloudDataplexV1ListDataScanJobsResponseSchema = z
  .object({
    dataScanJobs: z
      .array(GoogleCloudDataplexV1DataScanJobSchema)
      .meta({ description: 'DataScanJobs (BASIC view only) under a given dataScan.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List DataScanJobs response.' })

export type GoogleCloudDataplexV1ListDataScanJobsResponse = z.infer<
  typeof GoogleCloudDataplexV1ListDataScanJobsResponseSchema
>

export const GoogleCloudDataplexV1ListDataScansResponseSchema = z
  .object({
    dataScans: z
      .array(GoogleCloudDataplexV1DataScanSchema)
      .meta({ description: 'DataScans (BASIC view only) under the given parent location.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'List dataScans response.' })

export type GoogleCloudDataplexV1ListDataScansResponse = z.infer<
  typeof GoogleCloudDataplexV1ListDataScansResponseSchema
>

export const GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema = z
  .object({
    dataTaxonomies: z
      .array(GoogleCloudDataplexV1DataTaxonomySchema)
      .meta({ description: 'DataTaxonomies under the given parent location.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    unreachableLocations: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'List DataTaxonomies response.' })

export type GoogleCloudDataplexV1ListDataTaxonomiesResponse = z.infer<
  typeof GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema
>

export const GoogleCloudDataplexV1ListEntitiesResponseSchema = z
  .object({
    entities: z
      .array(GoogleCloudDataplexV1EntitySchema)
      .meta({ description: 'Entities in the specified parent zone.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List metadata entities response.' })

export type GoogleCloudDataplexV1ListEntitiesResponse = z.infer<
  typeof GoogleCloudDataplexV1ListEntitiesResponseSchema
>

export const GoogleCloudDataplexV1ListEnvironmentsResponseSchema = z
  .object({
    environments: z
      .array(GoogleCloudDataplexV1EnvironmentSchema)
      .meta({ description: 'Environments under the given parent lake.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List environments response.' })

export type GoogleCloudDataplexV1ListEnvironmentsResponse = z.infer<
  typeof GoogleCloudDataplexV1ListEnvironmentsResponseSchema
>

export const GoogleCloudDataplexV1ListJobsResponseSchema = z
  .object({
    jobs: z
      .array(GoogleCloudDataplexV1JobSchema)
      .meta({ description: 'Jobs under a given task.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List jobs response.' })

export type GoogleCloudDataplexV1ListJobsResponse = z.infer<
  typeof GoogleCloudDataplexV1ListJobsResponseSchema
>

export const GoogleCloudDataplexV1ListLakesResponseSchema = z
  .object({
    lakes: z
      .array(GoogleCloudDataplexV1LakeSchema)
      .meta({ description: 'Lakes under the given parent location.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    unreachableLocations: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'List lakes response.' })

export type GoogleCloudDataplexV1ListLakesResponse = z.infer<
  typeof GoogleCloudDataplexV1ListLakesResponseSchema
>

export const GoogleCloudDataplexV1PartitionSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'Optional. The etag for this partition.' })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.',
        readOnly: true,
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({
        description:
          'Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents partition metadata contained within entity instances.' })

export type GoogleCloudDataplexV1Partition = z.infer<typeof GoogleCloudDataplexV1PartitionSchema>

export const GoogleCloudDataplexV1ListPartitionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no remaining results in the list.',
      })
      .exactOptional(),
    partitions: z
      .array(GoogleCloudDataplexV1PartitionSchema)
      .meta({ description: 'Partitions under the specified parent entity.' })
      .exactOptional(),
  })
  .meta({ description: 'List metadata partitions response.' })

export type GoogleCloudDataplexV1ListPartitionsResponse = z.infer<
  typeof GoogleCloudDataplexV1ListPartitionsResponseSchema
>

export const GoogleCloudDataplexV1SessionSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Session start time.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}/sessions/{session_id}',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
      .meta({ description: 'Output only. State of Session', readOnly: true })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'Output only. Email of user running the session.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents an active analyze session running for a user.' })

export type GoogleCloudDataplexV1Session = z.infer<typeof GoogleCloudDataplexV1SessionSchema>

export const GoogleCloudDataplexV1ListSessionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    sessions: z
      .array(GoogleCloudDataplexV1SessionSchema)
      .meta({ description: 'Sessions under a given environment.' })
      .exactOptional(),
  })
  .meta({ description: 'List sessions response.' })

export type GoogleCloudDataplexV1ListSessionsResponse = z.infer<
  typeof GoogleCloudDataplexV1ListSessionsResponseSchema
>

export const GoogleCloudDataplexV1TaskExecutionSpecSchema = z
  .object({
    args: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The arguments to pass to the task. The args can use placeholders of the format ${placeholder} as part of key/value string. These will be interpolated before passing the args to the driver. Currently supported placeholders: - ${task_id} - ${job_time} To pass positional args, set the key as TASK_ARGS. The value should be a comma-separated string of all the positional arguments. To use a delimiter other than comma, refer to https://cloud.google.com/sdk/gcloud/reference/topic/escaping. In case of other keys being present in the args, then TASK_ARGS will be passed as the last argument.',
      })
      .exactOptional(),
    kmsKey: z
      .string()
      .meta({
        description:
          'Optional. The Cloud KMS key to use for encryption, of the form: projects/{project_number}/locations/{location_id}/keyRings/{key-ring-name}/cryptoKeys/{key-name}.',
      })
      .exactOptional(),
    maxJobExecutionLifetime: z
      .string()
      .meta({
        description: 'Optional. The maximum duration after which the job execution is expired.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'Optional. The project in which jobs are run. By default, the project containing the Lake is used. If a project is provided, the ExecutionSpec.service_account must belong to this project.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Required. Service account to use to execute a task. If not provided, the default Compute service account for the project is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Execution related settings, like retry and service_account.' })

export type GoogleCloudDataplexV1TaskExecutionSpec = z.infer<
  typeof GoogleCloudDataplexV1TaskExecutionSpecSchema
>

export const GoogleCloudDataplexV1TaskExecutionStatusSchema = z
  .object({
    latestJob: GoogleCloudDataplexV1JobSchema.meta({
      description: 'Output only. latest job execution',
      readOnly: true,
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Last update time of the status.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Status of the task execution (e.g. Jobs).' })

export type GoogleCloudDataplexV1TaskExecutionStatus = z.infer<
  typeof GoogleCloudDataplexV1TaskExecutionStatusSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema = z
  .object({
    executorsCount: z
      .int32()
      .meta({
        description:
          'Optional. Total number of job executors. Executor Count should be between 2 and 100. Default=2',
      })
      .exactOptional(),
    maxExecutorsCount: z
      .int32()
      .meta({
        description:
          'Optional. Max configurable executors. If max_executors_count > executors_count, then auto-scaling is enabled. Max Executor Count should be between 2 and 1000. Default=1000',
      })
      .exactOptional(),
  })
  .meta({ description: 'Batch compute resources associated with the task.' })

export type GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResources = z.infer<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema = z
  .object({
    image: z.string().meta({ description: 'Optional. Container image to use.' }).exactOptional(),
    javaJars: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of Java JARS to add to the classpath. Valid input includes Cloud Storage URIs to Jar binaries. For example, gs://bucket-name/my/path/to/file.jar',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Override to common configuration of open source components installed on the Dataproc cluster. The properties to set on daemon config files. Property keys are specified in prefix:property format, for example core:hadoop.tmp.dir. For more information, see Cluster properties (https://cloud.google.com/dataproc/docs/concepts/cluster-properties).',
      })
      .exactOptional(),
    pythonPackages: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of python packages to be installed. Valid formats include Cloud Storage URI to a PIP installable library. For example, gs://bucket-name/my/path/to/lib.tar.gz',
      })
      .exactOptional(),
  })
  .meta({ description: 'Container Image Runtime Configuration used with Batch execution.' })

export type GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntime = z.infer<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema = z
  .object({
    network: z
      .string()
      .meta({
        description:
          'Optional. The Cloud VPC network in which the job is run. By default, the Cloud VPC network named Default within the project is used.',
      })
      .exactOptional(),
    networkTags: z
      .array(z.string())
      .meta({ description: 'Optional. List of network tags to apply to the job.' })
      .exactOptional(),
    subNetwork: z
      .string()
      .meta({ description: 'Optional. The Cloud VPC sub-network in which the job is run.' })
      .exactOptional(),
  })
  .meta({ description: 'Cloud VPC Network used to run the infrastructure.' })

export type GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetwork = z.infer<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema
>

export const GoogleCloudDataplexV1TaskInfrastructureSpecSchema = z
  .object({
    batch: GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema.meta({
      description: 'Compute resources needed for a Task when using Dataproc Serverless.',
    }).exactOptional(),
    containerImage: GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema.meta({
      description: 'Container Image Runtime Configuration.',
    }).exactOptional(),
    vpcNetwork: GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema.meta({
      description: 'Vpc network.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for the underlying infrastructure used to run workloads.' })

export type GoogleCloudDataplexV1TaskInfrastructureSpec = z.infer<
  typeof GoogleCloudDataplexV1TaskInfrastructureSpecSchema
>

export const GoogleCloudDataplexV1TaskNotebookTaskConfigSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
      })
      .exactOptional(),
    infrastructureSpec: GoogleCloudDataplexV1TaskInfrastructureSpecSchema.meta({
      description: 'Optional. Infrastructure specification for the execution.',
    }).exactOptional(),
    notebook: z
      .string()
      .meta({
        description:
          'Required. Path to input notebook. This can be the Cloud Storage URI of the notebook file or the path to a Notebook Content. The execution args are accessible as environment variables (TASK_key=value).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for running scheduled notebooks.' })

export type GoogleCloudDataplexV1TaskNotebookTaskConfig = z.infer<
  typeof GoogleCloudDataplexV1TaskNotebookTaskConfigSchema
>

export const GoogleCloudDataplexV1TaskSparkTaskConfigSchema = z
  .object({
    archiveUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. Cloud Storage URIs of archives to be extracted into the working directory of each executor. Supported file types: .jar, .tar, .tar.gz, .tgz, and .zip.',
      })
      .exactOptional(),
    fileUris: z
      .array(z.string())
      .meta({
        description:
          'Optional. Cloud Storage URIs of files to be placed in the working directory of each executor.',
      })
      .exactOptional(),
    infrastructureSpec: GoogleCloudDataplexV1TaskInfrastructureSpecSchema.meta({
      description: 'Optional. Infrastructure specification for the execution.',
    }).exactOptional(),
    mainClass: z
      .string()
      .meta({
        description:
          "The name of the driver's main class. The jar file that contains the class must be in the default CLASSPATH or specified in jar_file_uris. The execution args are passed in as a sequence of named process arguments (--key=value).",
      })
      .exactOptional(),
    mainJarFileUri: z
      .string()
      .meta({
        description:
          'The Cloud Storage URI of the jar file that contains the main class. The execution args are passed in as a sequence of named process arguments (--key=value).',
      })
      .exactOptional(),
    pythonScriptFile: z
      .string()
      .meta({
        description:
          'The Gcloud Storage URI of the main Python file to use as the driver. Must be a .py file. The execution args are passed in as a sequence of named process arguments (--key=value).',
      })
      .exactOptional(),
    sqlScript: z
      .string()
      .meta({
        description:
          'The query text. The execution args are used to declare a set of script variables (set key="value";).',
      })
      .exactOptional(),
    sqlScriptFile: z
      .string()
      .meta({
        description:
          'A reference to a query file. This can be the Cloud Storage URI of the query file or it can the path to a SqlScript Content. The execution args are used to declare a set of script variables (set key="value";).',
      })
      .exactOptional(),
  })
  .meta({ description: 'User-specified config for running a Spark task.' })

export type GoogleCloudDataplexV1TaskSparkTaskConfig = z.infer<
  typeof GoogleCloudDataplexV1TaskSparkTaskConfigSchema
>

export const GoogleCloudDataplexV1TaskTriggerSpecSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({
        description:
          'Optional. Prevent the task from executing. This does not cancel already running tasks. It is intended to temporarily disable RECURRING tasks.',
      })
      .exactOptional(),
    maxRetries: z
      .int32()
      .meta({
        description:
          'Optional. Number of retry attempts before aborting. Set to zero to never attempt to retry a failed task.',
      })
      .exactOptional(),
    schedule: z
      .string()
      .meta({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running tasks periodically. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or "TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *. This field is required for RECURRING tasks.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. The first run of the task will be after this time. If not specified, the task will run shortly after being submitted if ON_DEMAND and based on the schedule if RECURRING.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'ON_DEMAND', 'RECURRING'])
      .meta({ description: 'Required. Immutable. Trigger type of the user-specified Task.' })
      .exactOptional(),
  })
  .meta({ description: 'Task scheduling and trigger settings.' })

export type GoogleCloudDataplexV1TaskTriggerSpec = z.infer<
  typeof GoogleCloudDataplexV1TaskTriggerSpecSchema
>

export const GoogleCloudDataplexV1TaskSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the task was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the task.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. User friendly display name.' })
      .exactOptional(),
    executionSpec: GoogleCloudDataplexV1TaskExecutionSpecSchema.meta({
      description: 'Required. Spec related to how a task is executed.',
    }).exactOptional(),
    executionStatus: GoogleCloudDataplexV1TaskExecutionStatusSchema.meta({
      description: 'Output only. Status of the latest task executions.',
      readOnly: true,
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User-defined labels for the task.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the task, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/ tasks/{task_id}.',
        readOnly: true,
      })
      .exactOptional(),
    notebook: GoogleCloudDataplexV1TaskNotebookTaskConfigSchema.meta({
      description: 'Config related to running scheduled Notebooks.',
    }).exactOptional(),
    spark: GoogleCloudDataplexV1TaskSparkTaskConfigSchema.meta({
      description: 'Config related to running custom Spark tasks.',
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
      .meta({ description: 'Output only. Current state of the task.', readOnly: true })
      .exactOptional(),
    triggerSpec: GoogleCloudDataplexV1TaskTriggerSpecSchema.meta({
      description: 'Required. Spec related to how often and when a task should be triggered.',
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the task was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A task represents a user-visible job.' })

export type GoogleCloudDataplexV1Task = z.infer<typeof GoogleCloudDataplexV1TaskSchema>

export const GoogleCloudDataplexV1ListTasksResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    tasks: z
      .array(GoogleCloudDataplexV1TaskSchema)
      .meta({ description: 'Tasks under the given parent lake.' })
      .exactOptional(),
    unreachableLocations: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'List tasks response.' })

export type GoogleCloudDataplexV1ListTasksResponse = z.infer<
  typeof GoogleCloudDataplexV1ListTasksResponseSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema = z
  .object({
    delimiter: z
      .string()
      .meta({
        description: "Optional. The delimiter being used to separate values. This defaults to ','.",
      })
      .exactOptional(),
    disableTypeInference: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to disable the inference of data type for CSV data. If true, all columns will be registered as strings.',
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: 'Optional. The character encoding of the data. The default is UTF-8.' })
      .exactOptional(),
    headerRows: z
      .int32()
      .meta({
        description:
          'Optional. The number of rows to interpret as header rows that should be skipped when reading data rows.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describe CSV and similar semi-structured data formats.' })

export type GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptions = z.infer<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema = z
  .object({
    disableTypeInference: z
      .boolean()
      .meta({
        description:
          'Optional. Whether to disable the inference of data type for Json data. If true, all columns will be registered as their primitive types (strings, number or boolean).',
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: 'Optional. The character encoding of the data. The default is UTF-8.' })
      .exactOptional(),
  })
  .meta({ description: 'Describe JSON data format.' })

export type GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptions = z.infer<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema
>

export const GoogleCloudDataplexV1ZoneDiscoverySpecSchema = z
  .object({
    csvOptions: GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema.meta({
      description: 'Optional. Configuration for CSV data.',
    }).exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Required. Whether discovery is enabled.' })
      .exactOptional(),
    excludePatterns: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of patterns to apply for selecting data to exclude during discovery. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      })
      .exactOptional(),
    includePatterns: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of patterns to apply for selecting data to include during discovery if only a subset of the data should considered. For Cloud Storage bucket assets, these are interpreted as glob patterns used to match object names. For BigQuery dataset assets, these are interpreted as patterns to match table names.',
      })
      .exactOptional(),
    jsonOptions: GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema.meta({
      description: 'Optional. Configuration for Json data.',
    }).exactOptional(),
    schedule: z
      .string()
      .meta({
        description:
          'Optional. Cron schedule (https://en.wikipedia.org/wiki/Cron) for running discovery periodically. Successive discovery runs must be scheduled at least 60 minutes apart. The default value is to run discovery every 60 minutes. To explicitly set a timezone to the cron tab, apply a prefix in the cron tab: "CRON_TZ=${IANA_TIME_ZONE}" or TZ=${IANA_TIME_ZONE}". The ${IANA_TIME_ZONE} may only be a valid string from IANA time zone database. For example, CRON_TZ=America/New_York 1 * * * *, or TZ=America/New_York 1 * * * *.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings to manage the metadata discovery and publishing in a zone.' })

export type GoogleCloudDataplexV1ZoneDiscoverySpec = z.infer<
  typeof GoogleCloudDataplexV1ZoneDiscoverySpecSchema
>

export const GoogleCloudDataplexV1ZoneResourceSpecSchema = z
  .object({
    locationType: z
      .enum(['LOCATION_TYPE_UNSPECIFIED', 'SINGLE_REGION', 'MULTI_REGION'])
      .meta({
        description:
          'Required. Immutable. The location type of the resources that are allowed to be attached to the assets within this zone.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for resources attached as assets within a zone.' })

export type GoogleCloudDataplexV1ZoneResourceSpec = z.infer<
  typeof GoogleCloudDataplexV1ZoneResourceSpecSchema
>

export const GoogleCloudDataplexV1ZoneSchema = z
  .object({
    assetStatus: GoogleCloudDataplexV1AssetStatusSchema.meta({
      description: 'Output only. Aggregated status of the underlying assets of the zone.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the zone was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the zone.' })
      .exactOptional(),
    discoverySpec: GoogleCloudDataplexV1ZoneDiscoverySpecSchema.meta({
      description: 'Optional. Specification of the discovery feature applied to data in this zone.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. User friendly display name.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. User defined labels for the zone.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
        readOnly: true,
      })
      .exactOptional(),
    resourceSpec: GoogleCloudDataplexV1ZoneResourceSpecSchema.meta({
      description:
        'Required. Specification of the resources that are referenced by the assets within this zone.',
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
      .meta({ description: 'Output only. Current state of the zone.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'RAW', 'CURATED'])
      .meta({ description: 'Required. Immutable. The type of the zone.' })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the zone was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A zone represents a logical group of related assets within a lake. A zone can be used to map to organizational structure or represent stages of data readiness from raw to curated. It provides managing behavior that is shared or inherited by all contained assets.',
  })

export type GoogleCloudDataplexV1Zone = z.infer<typeof GoogleCloudDataplexV1ZoneSchema>

export const GoogleCloudDataplexV1ListZonesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    zones: z
      .array(GoogleCloudDataplexV1ZoneSchema)
      .meta({ description: 'Zones under the given parent lake.' })
      .exactOptional(),
  })
  .meta({ description: 'List zones response.' })

export type GoogleCloudDataplexV1ListZonesResponse = z.infer<
  typeof GoogleCloudDataplexV1ListZonesResponseSchema
>

export const GoogleCloudDataplexV1OperationMetadataSchema = z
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
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.',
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

export type GoogleCloudDataplexV1OperationMetadata = z.infer<
  typeof GoogleCloudDataplexV1OperationMetadataSchema
>

export const GoogleCloudDataplexV1RunDataScanRequestSchema = z
  .object({})
  .meta({ description: 'Run DataScan Request' })

export type GoogleCloudDataplexV1RunDataScanRequest = z.infer<
  typeof GoogleCloudDataplexV1RunDataScanRequestSchema
>

export const GoogleCloudDataplexV1RunDataScanResponseSchema = z
  .object({
    job: GoogleCloudDataplexV1DataScanJobSchema.meta({
      description: 'DataScanJob created by RunDataScan request.',
    }).exactOptional(),
  })
  .meta({ description: 'Run DataScan Response.' })

export type GoogleCloudDataplexV1RunDataScanResponse = z.infer<
  typeof GoogleCloudDataplexV1RunDataScanResponseSchema
>

export const GoogleCloudDataplexV1RunTaskRequestSchema = z.object({})

export type GoogleCloudDataplexV1RunTaskRequest = z.infer<
  typeof GoogleCloudDataplexV1RunTaskRequestSchema
>

export const GoogleCloudDataplexV1RunTaskResponseSchema = z.object({
  job: GoogleCloudDataplexV1JobSchema.meta({
    description: 'Jobs created by RunTask API.',
  }).exactOptional(),
})

export type GoogleCloudDataplexV1RunTaskResponse = z.infer<
  typeof GoogleCloudDataplexV1RunTaskResponseSchema
>

export const GoogleCloudDataplexV1SessionEventQueryDetailSchema = z
  .object({
    dataProcessedBytes: z
      .string()
      .meta({ description: 'The data processed by the query.' })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Time taken for execution of the query.' })
      .exactOptional(),
    engine: z
      .enum(['ENGINE_UNSPECIFIED', 'SPARK_SQL', 'BIGQUERY'])
      .meta({ description: 'Query Execution engine.' })
      .exactOptional(),
    queryId: z
      .string()
      .meta({ description: 'The unique Query id identifying the query.' })
      .exactOptional(),
    queryText: z.string().meta({ description: 'The query text executed.' }).exactOptional(),
    resultSizeBytes: z
      .string()
      .meta({ description: 'The size of results the query produced.' })
      .exactOptional(),
  })
  .meta({ description: 'Execution details of the query.' })

export type GoogleCloudDataplexV1SessionEventQueryDetail = z.infer<
  typeof GoogleCloudDataplexV1SessionEventQueryDetailSchema
>

export const GoogleCloudDataplexV1SessionEventSchema = z
  .object({
    eventSucceeded: z.boolean().meta({ description: 'The status of the event.' }).exactOptional(),
    fastStartupEnabled: z
      .boolean()
      .meta({
        description:
          'If the session is associated with an environment with fast startup enabled, and was created before being assigned to a user.',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'The log message.' }).exactOptional(),
    query: GoogleCloudDataplexV1SessionEventQueryDetailSchema.meta({
      description: 'The execution details of the query.',
    }).exactOptional(),
    sessionId: z
      .string()
      .meta({ description: 'Unique identifier for the session.' })
      .exactOptional(),
    type: z
      .enum(['EVENT_TYPE_UNSPECIFIED', 'START', 'STOP', 'QUERY', 'CREATE'])
      .meta({ description: 'The type of the event.' })
      .exactOptional(),
    unassignedDuration: z
      .string()
      .meta({
        description: 'The idle duration of a warm pooled session before it is assigned to user.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          'The information about the user that created the session. It will be the email address of the user.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "These messages contain information about sessions within an environment. The monitored resource is 'Environment'.",
  })

export type GoogleCloudDataplexV1SessionEvent = z.infer<
  typeof GoogleCloudDataplexV1SessionEventSchema
>

export const GoogleCloudLocationLocationSchema = z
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

export type GoogleCloudLocationLocation = z.infer<typeof GoogleCloudLocationLocationSchema>

export const GoogleCloudLocationListLocationsResponseSchema = z
  .object({
    locations: z
      .array(GoogleCloudLocationLocationSchema)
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

export type GoogleCloudLocationListLocationsResponse = z.infer<
  typeof GoogleCloudLocationListLocationsResponseSchema
>

export const GoogleIamV1AuditLogConfigSchema = z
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

export type GoogleIamV1AuditLogConfig = z.infer<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(GoogleIamV1AuditLogConfigSchema)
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

export type GoogleIamV1AuditConfig = z.infer<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = z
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

export type GoogleTypeExpr = z.infer<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = z
  .object({
    condition: GoogleTypeExprSchema.meta({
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

export type GoogleIamV1Binding = z.infer<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = z
  .object({
    auditConfigs: z
      .array(GoogleIamV1AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(GoogleIamV1BindingSchema)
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

export type GoogleIamV1Policy = z.infer<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = z
  .object({
    policy: GoogleIamV1PolicySchema.meta({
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

export type GoogleIamV1SetIamPolicyRequest = z.infer<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = z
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

export type GoogleIamV1TestIamPermissionsRequest = z.infer<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of TestPermissionsRequest.permissions that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for TestIamPermissions method.' })

export type GoogleIamV1TestIamPermissionsResponse = z.infer<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type GoogleLongrunningCancelOperationRequest = z.infer<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = z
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

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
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

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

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

export const getV1NameHandler = defineHandler({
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
    view: z.enum(['ENTITY_VIEW_UNSPECIFIED', 'BASIC', 'SCHEMA', 'FULL']).exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const putV1NameHandler = defineHandler({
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
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1EntitySchema,
  response: GoogleCloudDataplexV1EntitySchema,
})

export const deleteV1NameHandler = defineHandler({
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
    etag: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
    updateMask: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1AssetSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: GoogleCloudLocationListLocationsResponseSchema,
})

export const getV1NameOperationsHandler = defineHandler({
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
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1NameRunHandler = defineHandler({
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
  json: GoogleCloudDataplexV1RunTaskRequestSchema,
  response: GoogleCloudDataplexV1RunTaskResponseSchema,
})

export const getV1ParentActionsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDataplexV1ListActionsResponseSchema,
})

export const getV1ParentAssetsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListAssetsResponseSchema,
})

export const postV1ParentAssetsHandler = defineHandler({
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
    assetId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1AssetSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentAttributesHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListDataAttributesResponseSchema,
})

export const postV1ParentAttributesHandler = defineHandler({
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
    dataAttributeId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1DataAttributeSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentContentHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDataplexV1ListContentResponseSchema,
})

export const postV1ParentContentHandler = defineHandler({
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
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1ContentSchema,
  response: GoogleCloudDataplexV1ContentSchema,
})

export const getV1ParentContentitemsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDataplexV1ListContentResponseSchema,
})

export const postV1ParentContentitemsHandler = defineHandler({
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
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1ContentSchema,
  response: GoogleCloudDataplexV1ContentSchema,
})

export const getV1ParentDataAttributeBindingsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema,
})

export const postV1ParentDataAttributeBindingsHandler = defineHandler({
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
    dataAttributeBindingId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1DataAttributeBindingSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentDataScansHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListDataScansResponseSchema,
})

export const postV1ParentDataScansHandler = defineHandler({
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
    dataScanId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1DataScanSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentDataTaxonomiesHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema,
})

export const postV1ParentDataTaxonomiesHandler = defineHandler({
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
    dataTaxonomyId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1DataTaxonomySchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentEntitiesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['ENTITY_VIEW_UNSPECIFIED', 'TABLES', 'FILESETS']).exactOptional(),
  }),
  response: GoogleCloudDataplexV1ListEntitiesResponseSchema,
})

export const postV1ParentEntitiesHandler = defineHandler({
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
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1EntitySchema,
  response: GoogleCloudDataplexV1EntitySchema,
})

export const getV1ParentEnvironmentsHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListEnvironmentsResponseSchema,
})

export const postV1ParentEnvironmentsHandler = defineHandler({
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
    environmentId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1EnvironmentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentJobsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDataplexV1ListJobsResponseSchema,
})

export const getV1ParentLakesHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListLakesResponseSchema,
})

export const postV1ParentLakesHandler = defineHandler({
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
    lakeId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1LakeSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentPartitionsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDataplexV1ListPartitionsResponseSchema,
})

export const postV1ParentPartitionsHandler = defineHandler({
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
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1PartitionSchema,
  response: GoogleCloudDataplexV1PartitionSchema,
})

export const getV1ParentSessionsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDataplexV1ListSessionsResponseSchema,
})

export const getV1ParentTasksHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListTasksResponseSchema,
})

export const postV1ParentTasksHandler = defineHandler({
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
    taskId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudDataplexV1TaskSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentZonesHandler = defineHandler({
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
  response: GoogleCloudDataplexV1ListZonesResponseSchema,
})

export const postV1ParentZonesHandler = defineHandler({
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
    validateOnly: z.stringbool().exactOptional(),
    zoneId: z.string().exactOptional(),
  }),
  json: GoogleCloudDataplexV1ZoneSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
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
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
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
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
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
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
