import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AggregateAssetsValuesResponseSchema,
  AggregationSchema,
  AssetFrameSchema,
  AssetListSchema,
  BatchUpdateAssetsResponseSchema,
  EmptySchema,
  ExecutionReportSchema,
  GCSPayloadInfoSchema,
  InlinePayloadInfoSchema,
  ListAssetsResponseSchema,
  ListGroupsResponseSchema,
  ListImportDataFilesResponseSchema,
  ListImportJobsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListPreferenceSetsResponseSchema,
  ListReportConfigsResponseSchema,
  ListReportsResponseSchema,
  ListSourcesResponseSchema,
  OperationSchema,
  ReportAssetFramesResponseSchema,
  ReportConfigGroupPreferenceSetAssignmentSchema,
  ReportSummarySchema,
  SourceSchema,
  UpdateAssetRequestSchema,
  UploadFileInfoSchema,
  ValidationReportSchema,
  VirtualMachinePreferencesSchema,
} from '../components'

const t = initTRPC.create()

export const v1alpha1Router = t.router({
  postV1alpha1GroupAddAssets: t.procedure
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
        group: 'string',
        'allowExisting?': type('boolean').describe(
          'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
        ),
        'assets?': AssetListSchema.describe(
          'Required. List of assets to be added. The maximum number of assets that can be added in a single request is 1000.',
        ),
        'requestId?': type('string').describe(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1GroupRemoveAssets: t.procedure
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
        group: 'string',
        'allowMissing?': type('boolean').describe(
          'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
        ),
        'assets?': AssetListSchema.describe(
          'Required. List of assets to be removed. The maximum number of assets that can be removed in a single request is 1000.',
        ),
        'requestId?': type('string').describe(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1Name: t.procedure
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
        'view?':
          "'REPORT_VIEW_UNSPECIFIED' | 'REPORT_VIEW_BASIC' | 'REPORT_VIEW_FULL' | 'REPORT_VIEW_STANDARD'",
      }),
    )
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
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
        'requestId?': 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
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
        'requestId?': 'string',
        'updateMask?': 'string',
        'createTime?': type('string').describe(
          'Output only. The timestamp when the source was created.',
        ),
        'description?': type('string').describe('Free-text description.'),
        'displayName?': type('string').describe('User-friendly display name.'),
        'isManaged?': type('boolean').describe(
          'If `true`, the source is managed by other service(s).',
        ),
        'pendingFrameCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. Number of frames that are still being processed.'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The information confidence of the source. The higher the value, the higher the confidence.',
        ),
        'type?': type(
          "'SOURCE_TYPE_UNKNOWN' | 'SOURCE_TYPE_UPLOAD' | 'SOURCE_TYPE_GUEST_OS_SCAN' | 'SOURCE_TYPE_INVENTORY_SCAN' | 'SOURCE_TYPE_CUSTOM'",
        ).describe('Data source type.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the source was last updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameLocations: t.procedure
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
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameOperations: t.procedure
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
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameCancel: t.procedure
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
  postV1alpha1NameRun: t.procedure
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
        'requestId?': type('string').describe(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameValidate: t.procedure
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
        'requestId?': type('string').describe(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentAssets: t.procedure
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
        'view?':
          "'ASSET_VIEW_UNSPECIFIED' | 'ASSET_VIEW_BASIC' | 'ASSET_VIEW_FULL' | 'ASSET_VIEW_STANDARD'",
      }),
    )
    .output(ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentAssetsAggregateValues: t.procedure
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
        'aggregations?': type(AggregationSchema)
          .array()
          .describe('Array of aggregations to perform. Up to 25 aggregations can be defined.'),
        'filter?': type('string').describe(
          'The aggregation will be performed on assets that match the provided filter.',
        ),
      }),
    )
    .output(AggregateAssetsValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentAssetsBatchDelete: t.procedure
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
        'allowMissing?': type('boolean').describe(
          'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
        ),
        'names?': type('string[]').describe(
          'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentAssetsBatchUpdate: t.procedure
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
        'requests?': type(UpdateAssetRequestSchema)
          .array()
          .describe(
            'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
          ),
      }),
    )
    .output(BatchUpdateAssetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentAssetsReportAssetFrames: t.procedure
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
        'source?': 'string',
        'framesData?': type(AssetFrameSchema).array().describe('A repeated field of asset data.'),
      }),
    )
    .output(ReportAssetFramesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentGroups: t.procedure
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
    .output(ListGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentGroups: t.procedure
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
        'groupId?': 'string',
        'requestId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The timestamp when the group was created.',
        ),
        'description?': type('string').describe('The description of the resource.'),
        'displayName?': type('string').describe('User-friendly display name.'),
        'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
        'name?': type('string').describe('Output only. The name of the group.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the group was last updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentImportDataFiles: t.procedure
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
    .output(ListImportDataFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentImportDataFiles: t.procedure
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
        'importDataFileId?': 'string',
        'requestId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The timestamp when the file was created.',
        ),
        'displayName?': type('string').describe(
          'User-friendly display name. Maximum length is 63 characters.',
        ),
        'format?': type(
          "'IMPORT_JOB_FORMAT_UNSPECIFIED' | 'IMPORT_JOB_FORMAT_CMDB' | 'IMPORT_JOB_FORMAT_RVTOOLS_XLSX' | 'IMPORT_JOB_FORMAT_RVTOOLS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV' | 'IMPORT_JOB_FORMAT_MANUAL_CSV'",
        ).describe('Required. The payload format.'),
        'name?': type('string').describe('Output only. The name of the file.'),
        'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE'").describe(
          'Output only. The state of the import data file.',
        ),
        'uploadFileInfo?': UploadFileInfoSchema.describe(
          'Information about a file that is uploaded to a storage service.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentImportJobs: t.procedure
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
        'view?': "'IMPORT_JOB_VIEW_UNSPECIFIED' | 'IMPORT_JOB_VIEW_BASIC' | 'IMPORT_JOB_VIEW_FULL'",
      }),
    )
    .output(ListImportJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentImportJobs: t.procedure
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
        'importJobId?': 'string',
        'requestId?': 'string',
        'assetSource?': type('string').describe('Required. Reference to a source.'),
        'completeTime?': type('string').describe(
          'Output only. The timestamp when the import job was completed.',
        ),
        'createTime?': type('string').describe(
          'Output only. The timestamp when the import job was created.',
        ),
        'displayName?': type('string').describe(
          'User-friendly display name. Maximum length is 63 characters.',
        ),
        'executionReport?': ExecutionReportSchema.describe(
          'Output only. The report with the results of running the import job.',
        ),
        'gcsPayload?': GCSPayloadInfoSchema.describe('The payload is in Google Cloud Storage.'),
        'inlinePayload?': InlinePayloadInfoSchema.describe(
          'The payload is included in the request, mainly used for small import jobs.',
        ),
        'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
        'name?': type('string').describe('Output only. The full name of the import job.'),
        'state?': type(
          "'IMPORT_JOB_STATE_UNSPECIFIED' | 'IMPORT_JOB_STATE_PENDING' | 'IMPORT_JOB_STATE_RUNNING' | 'IMPORT_JOB_STATE_COMPLETED' | 'IMPORT_JOB_STATE_FAILED' | 'IMPORT_JOB_STATE_VALIDATING' | 'IMPORT_JOB_STATE_FAILED_VALIDATION' | 'IMPORT_JOB_STATE_READY'",
        ).describe('Output only. The state of the import job.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the import job was last updated.',
        ),
        'validationReport?': ValidationReportSchema.describe(
          'Output only. The report with the validation results of the import job.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentPreferenceSets: t.procedure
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
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPreferenceSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentPreferenceSets: t.procedure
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
        'preferenceSetId?': 'string',
        'requestId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The timestamp when the preference set was created.',
        ),
        'description?': type('string').describe('A description of the preference set.'),
        'displayName?': type('string').describe(
          'User-friendly display name. Maximum length is 63 characters.',
        ),
        'name?': type('string').describe('Output only. Name of the preference set.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the preference set was last updated.',
        ),
        'virtualMachinePreferences?': VirtualMachinePreferencesSchema.describe(
          'A set of preferences that applies to all virtual machines in the context.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentReportConfigs: t.procedure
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
    .output(ListReportConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentReportConfigs: t.procedure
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
        'reportConfigId?': 'string',
        'requestId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The timestamp when the resource was created.',
        ),
        'description?': type('string').describe('Free-text description.'),
        'displayName?': type('string').describe(
          'User-friendly display name. Maximum length is 63 characters.',
        ),
        'groupPreferencesetAssignments?': type(ReportConfigGroupPreferenceSetAssignmentSchema)
          .array()
          .describe('Required. Collection of combinations of groups and preference sets.'),
        'name?': type('string').describe('Output only. Name of resource.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the resource was last updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentReports: t.procedure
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
        'view?':
          "'REPORT_VIEW_UNSPECIFIED' | 'REPORT_VIEW_BASIC' | 'REPORT_VIEW_FULL' | 'REPORT_VIEW_STANDARD'",
      }),
    )
    .output(ListReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentReports: t.procedure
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
        'reportId?': 'string',
        'requestId?': 'string',
        'createTime?': type('string').describe('Output only. Creation timestamp.'),
        'description?': type('string').describe('Free-text description.'),
        'displayName?': type('string').describe(
          'User-friendly display name. Maximum length is 63 characters.',
        ),
        'name?': type('string').describe('Output only. Name of resource.'),
        'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'SUCCEEDED' | 'FAILED'").describe(
          'Report creation state.',
        ),
        'summary?': ReportSummarySchema.describe('Output only. Summary view of the Report.'),
        'type?': type("'TYPE_UNSPECIFIED' | 'TOTAL_COST_OF_OWNERSHIP'").describe('Report type.'),
        'updateTime?': type('string').describe('Output only. Last update timestamp.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentSources: t.procedure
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
    .output(ListSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentSources: t.procedure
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
        'requestId?': 'string',
        'sourceId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The timestamp when the source was created.',
        ),
        'description?': type('string').describe('Free-text description.'),
        'displayName?': type('string').describe('User-friendly display name.'),
        'isManaged?': type('boolean').describe(
          'If `true`, the source is managed by other service(s).',
        ),
        'name?': type('string').describe('Output only. The full name of the source.'),
        'pendingFrameCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. Number of frames that are still being processed.'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The information confidence of the source. The higher the value, the higher the confidence.',
        ),
        'type?': type(
          "'SOURCE_TYPE_UNKNOWN' | 'SOURCE_TYPE_UPLOAD' | 'SOURCE_TYPE_GUEST_OS_SCAN' | 'SOURCE_TYPE_INVENTORY_SCAN' | 'SOURCE_TYPE_CUSTOM'",
        ).describe('Data source type.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp when the source was last updated.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
