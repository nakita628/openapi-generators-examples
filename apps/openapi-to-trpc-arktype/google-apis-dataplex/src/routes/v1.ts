import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  GoogleCloudDataplexV1AssetDiscoverySpecSchema,
  GoogleCloudDataplexV1AssetDiscoveryStatusSchema,
  GoogleCloudDataplexV1AssetResourceSpecSchema,
  GoogleCloudDataplexV1AssetResourceStatusSchema,
  GoogleCloudDataplexV1AssetSecurityStatusSchema,
  GoogleCloudDataplexV1AssetStatusSchema,
  GoogleCloudDataplexV1ContentNotebookSchema,
  GoogleCloudDataplexV1ContentSchema,
  GoogleCloudDataplexV1ContentSqlScriptSchema,
  GoogleCloudDataplexV1DataAccessSpecSchema,
  GoogleCloudDataplexV1DataAttributeBindingPathSchema,
  GoogleCloudDataplexV1DataProfileResultSchema,
  GoogleCloudDataplexV1DataProfileSpecSchema,
  GoogleCloudDataplexV1DataQualityResultSchema,
  GoogleCloudDataplexV1DataQualitySpecSchema,
  GoogleCloudDataplexV1DataScanExecutionSpecSchema,
  GoogleCloudDataplexV1DataScanExecutionStatusSchema,
  GoogleCloudDataplexV1DataSourceSchema,
  GoogleCloudDataplexV1EntityCompatibilityStatusSchema,
  GoogleCloudDataplexV1EntitySchema,
  GoogleCloudDataplexV1EnvironmentEndpointsSchema,
  GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema,
  GoogleCloudDataplexV1EnvironmentSessionSpecSchema,
  GoogleCloudDataplexV1EnvironmentSessionStatusSchema,
  GoogleCloudDataplexV1LakeMetastoreSchema,
  GoogleCloudDataplexV1LakeMetastoreStatusSchema,
  GoogleCloudDataplexV1ListActionsResponseSchema,
  GoogleCloudDataplexV1ListAssetsResponseSchema,
  GoogleCloudDataplexV1ListContentResponseSchema,
  GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema,
  GoogleCloudDataplexV1ListDataAttributesResponseSchema,
  GoogleCloudDataplexV1ListDataScansResponseSchema,
  GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema,
  GoogleCloudDataplexV1ListEntitiesResponseSchema,
  GoogleCloudDataplexV1ListEnvironmentsResponseSchema,
  GoogleCloudDataplexV1ListJobsResponseSchema,
  GoogleCloudDataplexV1ListLakesResponseSchema,
  GoogleCloudDataplexV1ListPartitionsResponseSchema,
  GoogleCloudDataplexV1ListSessionsResponseSchema,
  GoogleCloudDataplexV1ListTasksResponseSchema,
  GoogleCloudDataplexV1ListZonesResponseSchema,
  GoogleCloudDataplexV1PartitionSchema,
  GoogleCloudDataplexV1ResourceAccessSpecSchema,
  GoogleCloudDataplexV1RunTaskResponseSchema,
  GoogleCloudDataplexV1SchemaSchema,
  GoogleCloudDataplexV1StorageAccessSchema,
  GoogleCloudDataplexV1StorageFormatSchema,
  GoogleCloudDataplexV1TaskExecutionSpecSchema,
  GoogleCloudDataplexV1TaskExecutionStatusSchema,
  GoogleCloudDataplexV1TaskNotebookTaskConfigSchema,
  GoogleCloudDataplexV1TaskSparkTaskConfigSchema,
  GoogleCloudDataplexV1TaskTriggerSpecSchema,
  GoogleCloudDataplexV1ZoneDiscoverySpecSchema,
  GoogleCloudDataplexV1ZoneResourceSpecSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'view?': "'ENTITY_VIEW_UNSPECIFIED' | 'BASIC' | 'SCHEMA' | 'FULL'",
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'validateOnly?': 'boolean',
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
        'createTime?': type('string').describe(
          'Output only. The time when the entity was created.',
        ),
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
        'updateTime?': type('string').describe(
          'Output only. The time when the entity was last updated.',
        ),
      }),
    )
    .output(GoogleCloudDataplexV1EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'etag?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'validateOnly?': 'boolean',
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
        'updateTime?': type('string').describe(
          'Output only. The time when the asset was last updated.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudLocationListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRun: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleCloudDataplexV1RunTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentActions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAssets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAssets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'assetId?': 'string',
        'validateOnly?': 'boolean',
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
        'updateTime?': type('string').describe(
          'Output only. The time when the asset was last updated.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAttributes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListDataAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAttributes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'dataAttributeId?': 'string',
        'validateOnly?': 'boolean',
        'attributeCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The number of child attributes present for this attribute.'),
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
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContent: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContent: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'validateOnly?': 'boolean',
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
      }),
    )
    .output(GoogleCloudDataplexV1ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContentitems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContentitems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'validateOnly?': 'boolean',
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
      }),
    )
    .output(GoogleCloudDataplexV1ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataAttributeBindings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataAttributeBindings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'dataAttributeBindingId?': 'string',
        'validateOnly?': 'boolean',
        'attributes?': type('string[]').describe(
          'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when the DataAttributeBinding was created.',
        ),
        'description?': type('string').describe(
          'Optional. Description of the DataAttributeBinding.',
        ),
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
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataScans: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListDataScansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataScans: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'dataScanId?': 'string',
        'validateOnly?': 'boolean',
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
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. User-defined labels for the scan.',
        ),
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
        'updateTime?': type('string').describe(
          'Output only. The time when the scan was last updated.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataTaxonomies: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataTaxonomies: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'dataTaxonomyId?': 'string',
        'validateOnly?': 'boolean',
        'attributeCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The number of attributes in the DataTaxonomy.'),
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
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEntities: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'view?': "'ENTITY_VIEW_UNSPECIFIED' | 'TABLES' | 'FILESETS'",
      }),
    )
    .output(GoogleCloudDataplexV1ListEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEntities: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'validateOnly?': 'boolean',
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
        'createTime?': type('string').describe(
          'Output only. The time when the entity was created.',
        ),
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
        'updateTime?': type('string').describe(
          'Output only. The time when the entity was last updated.',
        ),
      }),
    )
    .output(GoogleCloudDataplexV1EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEnvironments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListEnvironmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEnvironments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'environmentId?': 'string',
        'validateOnly?': 'boolean',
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
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentJobs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentLakes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListLakesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentLakes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'lakeId?': 'string',
        'validateOnly?': 'boolean',
        'assetStatus?': GoogleCloudDataplexV1AssetStatusSchema.describe(
          'Output only. Aggregated status of the underlying assets of the lake.',
        ),
        'createTime?': type('string').describe('Output only. The time when the lake was created.'),
        'description?': type('string').describe('Optional. Description of the lake.'),
        'displayName?': type('string').describe('Optional. User friendly display name.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. User-defined labels for the lake.',
        ),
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
        'updateTime?': type('string').describe(
          'Output only. The time when the lake was last updated.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPartitions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListPartitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPartitions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'validateOnly?': 'boolean',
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
      }),
    )
    .output(GoogleCloudDataplexV1PartitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSessions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTasks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTasks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'taskId?': 'string',
        'validateOnly?': 'boolean',
        'createTime?': type('string').describe('Output only. The time when the task was created.'),
        'description?': type('string').describe('Optional. Description of the task.'),
        'displayName?': type('string').describe('Optional. User friendly display name.'),
        'executionSpec?': GoogleCloudDataplexV1TaskExecutionSpecSchema.describe(
          'Required. Spec related to how a task is executed.',
        ),
        'executionStatus?': GoogleCloudDataplexV1TaskExecutionStatusSchema.describe(
          'Output only. Status of the latest task executions.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. User-defined labels for the task.',
        ),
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
        'updateTime?': type('string').describe(
          'Output only. The time when the task was last updated.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentZones: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudDataplexV1ListZonesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentZones: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'validateOnly?': 'boolean',
        'zoneId?': 'string',
        'assetStatus?': GoogleCloudDataplexV1AssetStatusSchema.describe(
          'Output only. Aggregated status of the underlying assets of the zone.',
        ),
        'createTime?': type('string').describe('Output only. The time when the zone was created.'),
        'description?': type('string').describe('Optional. Description of the zone.'),
        'discoverySpec?': GoogleCloudDataplexV1ZoneDiscoverySpecSchema.describe(
          'Optional. Specification of the discovery feature applied to data in this zone.',
        ),
        'displayName?': type('string').describe('Optional. User friendly display name.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. User defined labels for the zone.',
        ),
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
        'updateTime?': type('string').describe(
          'Output only. The time when the zone was last updated.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'options.requestedPolicyVersion?': 'number.integer',
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'policy?': GoogleIamV1PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
