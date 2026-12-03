import { Elysia } from 'elysia'
import {
  EmptySchema,
  GoogleCloudDataplexV1ActionSchema,
  GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema,
  GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema,
  GoogleCloudDataplexV1ActionInvalidDataFormatSchema,
  GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema,
  GoogleCloudDataplexV1ActionInvalidDataPartitionSchema,
  GoogleCloudDataplexV1ActionMissingDataSchema,
  GoogleCloudDataplexV1ActionMissingResourceSchema,
  GoogleCloudDataplexV1ActionUnauthorizedResourceSchema,
  GoogleCloudDataplexV1AssetSchema,
  GoogleCloudDataplexV1AssetDiscoverySpecSchema,
  GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema,
  GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema,
  GoogleCloudDataplexV1AssetDiscoveryStatusSchema,
  GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema,
  GoogleCloudDataplexV1AssetResourceSpecSchema,
  GoogleCloudDataplexV1AssetResourceStatusSchema,
  GoogleCloudDataplexV1AssetSecurityStatusSchema,
  GoogleCloudDataplexV1AssetStatusSchema,
  GoogleCloudDataplexV1ContentSchema,
  GoogleCloudDataplexV1ContentNotebookSchema,
  GoogleCloudDataplexV1ContentSqlScriptSchema,
  GoogleCloudDataplexV1DataAccessSpecSchema,
  GoogleCloudDataplexV1DataAttributeSchema,
  GoogleCloudDataplexV1DataAttributeBindingSchema,
  GoogleCloudDataplexV1DataAttributeBindingPathSchema,
  GoogleCloudDataplexV1DataProfileResultSchema,
  GoogleCloudDataplexV1DataProfileResultProfileSchema,
  GoogleCloudDataplexV1DataProfileResultProfileFieldSchema,
  GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema,
  GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema,
  GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema,
  GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema,
  GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema,
  GoogleCloudDataplexV1DataProfileSpecSchema,
  GoogleCloudDataplexV1DataQualityDimensionResultSchema,
  GoogleCloudDataplexV1DataQualityResultSchema,
  GoogleCloudDataplexV1DataQualityRuleSchema,
  GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema,
  GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema,
  GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema,
  GoogleCloudDataplexV1DataQualityRuleResultSchema,
  GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema,
  GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema,
  GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema,
  GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema,
  GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema,
  GoogleCloudDataplexV1DataQualitySpecSchema,
  GoogleCloudDataplexV1DataScanSchema,
  GoogleCloudDataplexV1DataScanExecutionSpecSchema,
  GoogleCloudDataplexV1DataScanExecutionStatusSchema,
  GoogleCloudDataplexV1DataSourceSchema,
  GoogleCloudDataplexV1DataTaxonomySchema,
  GoogleCloudDataplexV1EntitySchema,
  GoogleCloudDataplexV1EntityCompatibilityStatusSchema,
  GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema,
  GoogleCloudDataplexV1EnvironmentSchema,
  GoogleCloudDataplexV1EnvironmentEndpointsSchema,
  GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema,
  GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema,
  GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema,
  GoogleCloudDataplexV1EnvironmentSessionSpecSchema,
  GoogleCloudDataplexV1EnvironmentSessionStatusSchema,
  GoogleCloudDataplexV1JobSchema,
  GoogleCloudDataplexV1LakeSchema,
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
  GoogleCloudDataplexV1ScannedDataSchema,
  GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema,
  GoogleCloudDataplexV1SchemaSchema,
  GoogleCloudDataplexV1SchemaPartitionFieldSchema,
  GoogleCloudDataplexV1SchemaSchemaFieldSchema,
  GoogleCloudDataplexV1SessionSchema,
  GoogleCloudDataplexV1StorageAccessSchema,
  GoogleCloudDataplexV1StorageFormatSchema,
  GoogleCloudDataplexV1StorageFormatCsvOptionsSchema,
  GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema,
  GoogleCloudDataplexV1StorageFormatJsonOptionsSchema,
  GoogleCloudDataplexV1TaskSchema,
  GoogleCloudDataplexV1TaskExecutionSpecSchema,
  GoogleCloudDataplexV1TaskExecutionStatusSchema,
  GoogleCloudDataplexV1TaskInfrastructureSpecSchema,
  GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema,
  GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema,
  GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema,
  GoogleCloudDataplexV1TaskNotebookTaskConfigSchema,
  GoogleCloudDataplexV1TaskSparkTaskConfigSchema,
  GoogleCloudDataplexV1TaskTriggerSpecSchema,
  GoogleCloudDataplexV1TriggerSchema,
  GoogleCloudDataplexV1TriggerOnDemandSchema,
  GoogleCloudDataplexV1TriggerScheduleSchema,
  GoogleCloudDataplexV1ZoneSchema,
  GoogleCloudDataplexV1ZoneDiscoverySpecSchema,
  GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema,
  GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema,
  GoogleCloudDataplexV1ZoneResourceSpecSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleCloudLocationLocationSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Empty: EmptySchema,
    GoogleCloudDataplexV1Action: GoogleCloudDataplexV1ActionSchema,
    GoogleCloudDataplexV1ActionFailedSecurityPolicyApply:
      GoogleCloudDataplexV1ActionFailedSecurityPolicyApplySchema,
    GoogleCloudDataplexV1ActionIncompatibleDataSchema:
      GoogleCloudDataplexV1ActionIncompatibleDataSchemaSchema,
    GoogleCloudDataplexV1ActionInvalidDataFormat:
      GoogleCloudDataplexV1ActionInvalidDataFormatSchema,
    GoogleCloudDataplexV1ActionInvalidDataOrganization:
      GoogleCloudDataplexV1ActionInvalidDataOrganizationSchema,
    GoogleCloudDataplexV1ActionInvalidDataPartition:
      GoogleCloudDataplexV1ActionInvalidDataPartitionSchema,
    GoogleCloudDataplexV1ActionMissingData: GoogleCloudDataplexV1ActionMissingDataSchema,
    GoogleCloudDataplexV1ActionMissingResource: GoogleCloudDataplexV1ActionMissingResourceSchema,
    GoogleCloudDataplexV1ActionUnauthorizedResource:
      GoogleCloudDataplexV1ActionUnauthorizedResourceSchema,
    GoogleCloudDataplexV1Asset: GoogleCloudDataplexV1AssetSchema,
    GoogleCloudDataplexV1AssetDiscoverySpec: GoogleCloudDataplexV1AssetDiscoverySpecSchema,
    GoogleCloudDataplexV1AssetDiscoverySpecCsvOptions:
      GoogleCloudDataplexV1AssetDiscoverySpecCsvOptionsSchema,
    GoogleCloudDataplexV1AssetDiscoverySpecJsonOptions:
      GoogleCloudDataplexV1AssetDiscoverySpecJsonOptionsSchema,
    GoogleCloudDataplexV1AssetDiscoveryStatus: GoogleCloudDataplexV1AssetDiscoveryStatusSchema,
    GoogleCloudDataplexV1AssetDiscoveryStatusStats:
      GoogleCloudDataplexV1AssetDiscoveryStatusStatsSchema,
    GoogleCloudDataplexV1AssetResourceSpec: GoogleCloudDataplexV1AssetResourceSpecSchema,
    GoogleCloudDataplexV1AssetResourceStatus: GoogleCloudDataplexV1AssetResourceStatusSchema,
    GoogleCloudDataplexV1AssetSecurityStatus: GoogleCloudDataplexV1AssetSecurityStatusSchema,
    GoogleCloudDataplexV1AssetStatus: GoogleCloudDataplexV1AssetStatusSchema,
    GoogleCloudDataplexV1Content: GoogleCloudDataplexV1ContentSchema,
    GoogleCloudDataplexV1ContentNotebook: GoogleCloudDataplexV1ContentNotebookSchema,
    GoogleCloudDataplexV1ContentSqlScript: GoogleCloudDataplexV1ContentSqlScriptSchema,
    GoogleCloudDataplexV1DataAccessSpec: GoogleCloudDataplexV1DataAccessSpecSchema,
    GoogleCloudDataplexV1DataAttribute: GoogleCloudDataplexV1DataAttributeSchema,
    GoogleCloudDataplexV1DataAttributeBinding: GoogleCloudDataplexV1DataAttributeBindingSchema,
    GoogleCloudDataplexV1DataAttributeBindingPath:
      GoogleCloudDataplexV1DataAttributeBindingPathSchema,
    GoogleCloudDataplexV1DataProfileResult: GoogleCloudDataplexV1DataProfileResultSchema,
    GoogleCloudDataplexV1DataProfileResultProfile:
      GoogleCloudDataplexV1DataProfileResultProfileSchema,
    GoogleCloudDataplexV1DataProfileResultProfileField:
      GoogleCloudDataplexV1DataProfileResultProfileFieldSchema,
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfo:
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoSchema,
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfo:
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoDoubleFieldInfoSchema,
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfo:
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoIntegerFieldInfoSchema,
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfo:
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoStringFieldInfoSchema,
    GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValue:
      GoogleCloudDataplexV1DataProfileResultProfileFieldProfileInfoTopNValueSchema,
    GoogleCloudDataplexV1DataProfileSpec: GoogleCloudDataplexV1DataProfileSpecSchema,
    GoogleCloudDataplexV1DataQualityDimensionResult:
      GoogleCloudDataplexV1DataQualityDimensionResultSchema,
    GoogleCloudDataplexV1DataQualityResult: GoogleCloudDataplexV1DataQualityResultSchema,
    GoogleCloudDataplexV1DataQualityRule: GoogleCloudDataplexV1DataQualityRuleSchema,
    GoogleCloudDataplexV1DataQualityRuleNonNullExpectation:
      GoogleCloudDataplexV1DataQualityRuleNonNullExpectationSchema,
    GoogleCloudDataplexV1DataQualityRuleRangeExpectation:
      GoogleCloudDataplexV1DataQualityRuleRangeExpectationSchema,
    GoogleCloudDataplexV1DataQualityRuleRegexExpectation:
      GoogleCloudDataplexV1DataQualityRuleRegexExpectationSchema,
    GoogleCloudDataplexV1DataQualityRuleResult: GoogleCloudDataplexV1DataQualityRuleResultSchema,
    GoogleCloudDataplexV1DataQualityRuleRowConditionExpectation:
      GoogleCloudDataplexV1DataQualityRuleRowConditionExpectationSchema,
    GoogleCloudDataplexV1DataQualityRuleSetExpectation:
      GoogleCloudDataplexV1DataQualityRuleSetExpectationSchema,
    GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectation:
      GoogleCloudDataplexV1DataQualityRuleStatisticRangeExpectationSchema,
    GoogleCloudDataplexV1DataQualityRuleTableConditionExpectation:
      GoogleCloudDataplexV1DataQualityRuleTableConditionExpectationSchema,
    GoogleCloudDataplexV1DataQualityRuleUniquenessExpectation:
      GoogleCloudDataplexV1DataQualityRuleUniquenessExpectationSchema,
    GoogleCloudDataplexV1DataQualitySpec: GoogleCloudDataplexV1DataQualitySpecSchema,
    GoogleCloudDataplexV1DataScan: GoogleCloudDataplexV1DataScanSchema,
    GoogleCloudDataplexV1DataScanExecutionSpec: GoogleCloudDataplexV1DataScanExecutionSpecSchema,
    GoogleCloudDataplexV1DataScanExecutionStatus:
      GoogleCloudDataplexV1DataScanExecutionStatusSchema,
    GoogleCloudDataplexV1DataSource: GoogleCloudDataplexV1DataSourceSchema,
    GoogleCloudDataplexV1DataTaxonomy: GoogleCloudDataplexV1DataTaxonomySchema,
    GoogleCloudDataplexV1Entity: GoogleCloudDataplexV1EntitySchema,
    GoogleCloudDataplexV1EntityCompatibilityStatus:
      GoogleCloudDataplexV1EntityCompatibilityStatusSchema,
    GoogleCloudDataplexV1EntityCompatibilityStatusCompatibility:
      GoogleCloudDataplexV1EntityCompatibilityStatusCompatibilitySchema,
    GoogleCloudDataplexV1Environment: GoogleCloudDataplexV1EnvironmentSchema,
    GoogleCloudDataplexV1EnvironmentEndpoints: GoogleCloudDataplexV1EnvironmentEndpointsSchema,
    GoogleCloudDataplexV1EnvironmentInfrastructureSpec:
      GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema,
    GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResources:
      GoogleCloudDataplexV1EnvironmentInfrastructureSpecComputeResourcesSchema,
    GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntime:
      GoogleCloudDataplexV1EnvironmentInfrastructureSpecOsImageRuntimeSchema,
    GoogleCloudDataplexV1EnvironmentSessionSpec: GoogleCloudDataplexV1EnvironmentSessionSpecSchema,
    GoogleCloudDataplexV1EnvironmentSessionStatus:
      GoogleCloudDataplexV1EnvironmentSessionStatusSchema,
    GoogleCloudDataplexV1Job: GoogleCloudDataplexV1JobSchema,
    GoogleCloudDataplexV1Lake: GoogleCloudDataplexV1LakeSchema,
    GoogleCloudDataplexV1LakeMetastore: GoogleCloudDataplexV1LakeMetastoreSchema,
    GoogleCloudDataplexV1LakeMetastoreStatus: GoogleCloudDataplexV1LakeMetastoreStatusSchema,
    GoogleCloudDataplexV1ListActionsResponse: GoogleCloudDataplexV1ListActionsResponseSchema,
    GoogleCloudDataplexV1ListAssetsResponse: GoogleCloudDataplexV1ListAssetsResponseSchema,
    GoogleCloudDataplexV1ListContentResponse: GoogleCloudDataplexV1ListContentResponseSchema,
    GoogleCloudDataplexV1ListDataAttributeBindingsResponse:
      GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema,
    GoogleCloudDataplexV1ListDataAttributesResponse:
      GoogleCloudDataplexV1ListDataAttributesResponseSchema,
    GoogleCloudDataplexV1ListDataScansResponse: GoogleCloudDataplexV1ListDataScansResponseSchema,
    GoogleCloudDataplexV1ListDataTaxonomiesResponse:
      GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema,
    GoogleCloudDataplexV1ListEntitiesResponse: GoogleCloudDataplexV1ListEntitiesResponseSchema,
    GoogleCloudDataplexV1ListEnvironmentsResponse:
      GoogleCloudDataplexV1ListEnvironmentsResponseSchema,
    GoogleCloudDataplexV1ListJobsResponse: GoogleCloudDataplexV1ListJobsResponseSchema,
    GoogleCloudDataplexV1ListLakesResponse: GoogleCloudDataplexV1ListLakesResponseSchema,
    GoogleCloudDataplexV1ListPartitionsResponse: GoogleCloudDataplexV1ListPartitionsResponseSchema,
    GoogleCloudDataplexV1ListSessionsResponse: GoogleCloudDataplexV1ListSessionsResponseSchema,
    GoogleCloudDataplexV1ListTasksResponse: GoogleCloudDataplexV1ListTasksResponseSchema,
    GoogleCloudDataplexV1ListZonesResponse: GoogleCloudDataplexV1ListZonesResponseSchema,
    GoogleCloudDataplexV1Partition: GoogleCloudDataplexV1PartitionSchema,
    GoogleCloudDataplexV1ResourceAccessSpec: GoogleCloudDataplexV1ResourceAccessSpecSchema,
    GoogleCloudDataplexV1ScannedData: GoogleCloudDataplexV1ScannedDataSchema,
    GoogleCloudDataplexV1ScannedDataIncrementalField:
      GoogleCloudDataplexV1ScannedDataIncrementalFieldSchema,
    GoogleCloudDataplexV1Schema: GoogleCloudDataplexV1SchemaSchema,
    GoogleCloudDataplexV1SchemaPartitionField: GoogleCloudDataplexV1SchemaPartitionFieldSchema,
    GoogleCloudDataplexV1SchemaSchemaField: GoogleCloudDataplexV1SchemaSchemaFieldSchema,
    GoogleCloudDataplexV1Session: GoogleCloudDataplexV1SessionSchema,
    GoogleCloudDataplexV1StorageAccess: GoogleCloudDataplexV1StorageAccessSchema,
    GoogleCloudDataplexV1StorageFormat: GoogleCloudDataplexV1StorageFormatSchema,
    GoogleCloudDataplexV1StorageFormatCsvOptions:
      GoogleCloudDataplexV1StorageFormatCsvOptionsSchema,
    GoogleCloudDataplexV1StorageFormatIcebergOptions:
      GoogleCloudDataplexV1StorageFormatIcebergOptionsSchema,
    GoogleCloudDataplexV1StorageFormatJsonOptions:
      GoogleCloudDataplexV1StorageFormatJsonOptionsSchema,
    GoogleCloudDataplexV1Task: GoogleCloudDataplexV1TaskSchema,
    GoogleCloudDataplexV1TaskExecutionSpec: GoogleCloudDataplexV1TaskExecutionSpecSchema,
    GoogleCloudDataplexV1TaskExecutionStatus: GoogleCloudDataplexV1TaskExecutionStatusSchema,
    GoogleCloudDataplexV1TaskInfrastructureSpec: GoogleCloudDataplexV1TaskInfrastructureSpecSchema,
    GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResources:
      GoogleCloudDataplexV1TaskInfrastructureSpecBatchComputeResourcesSchema,
    GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntime:
      GoogleCloudDataplexV1TaskInfrastructureSpecContainerImageRuntimeSchema,
    GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetwork:
      GoogleCloudDataplexV1TaskInfrastructureSpecVpcNetworkSchema,
    GoogleCloudDataplexV1TaskNotebookTaskConfig: GoogleCloudDataplexV1TaskNotebookTaskConfigSchema,
    GoogleCloudDataplexV1TaskSparkTaskConfig: GoogleCloudDataplexV1TaskSparkTaskConfigSchema,
    GoogleCloudDataplexV1TaskTriggerSpec: GoogleCloudDataplexV1TaskTriggerSpecSchema,
    GoogleCloudDataplexV1Trigger: GoogleCloudDataplexV1TriggerSchema,
    GoogleCloudDataplexV1TriggerOnDemand: GoogleCloudDataplexV1TriggerOnDemandSchema,
    GoogleCloudDataplexV1TriggerSchedule: GoogleCloudDataplexV1TriggerScheduleSchema,
    GoogleCloudDataplexV1Zone: GoogleCloudDataplexV1ZoneSchema,
    GoogleCloudDataplexV1ZoneDiscoverySpec: GoogleCloudDataplexV1ZoneDiscoverySpecSchema,
    GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptions:
      GoogleCloudDataplexV1ZoneDiscoverySpecCsvOptionsSchema,
    GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptions:
      GoogleCloudDataplexV1ZoneDiscoverySpecJsonOptionsSchema,
    GoogleCloudDataplexV1ZoneResourceSpec: GoogleCloudDataplexV1ZoneResourceSpecSchema,
    GoogleCloudLocationListLocationsResponse: GoogleCloudLocationListLocationsResponseSchema,
    GoogleCloudLocationLocation: GoogleCloudLocationLocationSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsOperationsGetParams,
    query: V1Model.dataplexProjectsLocationsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'dataplex.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesEntitiesUpdateParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesEntitiesUpdateQuery,
    body: 'GoogleCloudDataplexV1Entity',
    response: { 200: 'GoogleCloudDataplexV1Entity' },
    detail: {
      tags: ['projects'],
      description: 'Update a metadata entity. Only supports full resource update.',
      operationId: 'dataplex.projects.locations.lakes.zones.entities.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsOperationsDeleteParams,
    query: V1Model.dataplexProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns google.rpc.Code.UNIMPLEMENTED.",
      operationId: 'dataplex.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesAssetsPatchParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesAssetsPatchQuery,
    body: 'GoogleCloudDataplexV1Asset',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Updates an asset resource.',
      operationId: 'dataplex.projects.locations.lakes.zones.assets.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsListParams,
    query: V1Model.dataplexProjectsLocationsListQuery,
    response: { 200: 'GoogleCloudLocationListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'dataplex.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsOperationsListParams,
    query: V1Model.dataplexProjectsLocationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns UNIMPLEMENTED.",
      operationId: 'dataplex.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesAssetsActionsListParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesAssetsActionsListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListActionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists action resources in an asset.',
      operationId: 'dataplex.projects.locations.lakes.zones.assets.actions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesAssetsListParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesAssetsListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListAssetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists asset resources in a zone.',
      operationId: 'dataplex.projects.locations.lakes.zones.assets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/assets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesAssetsCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesAssetsCreateQuery,
    body: 'GoogleCloudDataplexV1Asset',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates an asset resource.',
      operationId: 'dataplex.projects.locations.lakes.zones.assets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/attributes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsDataTaxonomiesAttributesListParams,
    query: V1Model.dataplexProjectsLocationsDataTaxonomiesAttributesListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListDataAttributesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Data Attribute resources in a DataTaxonomy.',
      operationId: 'dataplex.projects.locations.dataTaxonomies.attributes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/attributes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsDataTaxonomiesAttributesCreateParams,
    query: V1Model.dataplexProjectsLocationsDataTaxonomiesAttributesCreateQuery,
    body: 'GoogleCloudDataplexV1DataAttribute',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Create a DataAttribute resource.',
      operationId: 'dataplex.projects.locations.dataTaxonomies.attributes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesContentListParams,
    query: V1Model.dataplexProjectsLocationsLakesContentListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListContentResponse' },
    detail: {
      tags: ['projects'],
      description: 'List content.',
      operationId: 'dataplex.projects.locations.lakes.content.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/content', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesContentCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesContentCreateQuery,
    body: 'GoogleCloudDataplexV1Content',
    response: { 200: 'GoogleCloudDataplexV1Content' },
    detail: {
      tags: ['projects'],
      description: 'Create a content.',
      operationId: 'dataplex.projects.locations.lakes.content.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/contentitems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesContentitemsListParams,
    query: V1Model.dataplexProjectsLocationsLakesContentitemsListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListContentResponse' },
    detail: {
      tags: ['projects'],
      description: 'List content.',
      operationId: 'dataplex.projects.locations.lakes.contentitems.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/contentitems', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesContentitemsCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesContentitemsCreateQuery,
    body: 'GoogleCloudDataplexV1Content',
    response: { 200: 'GoogleCloudDataplexV1Content' },
    detail: {
      tags: ['projects'],
      description: 'Create a content.',
      operationId: 'dataplex.projects.locations.lakes.contentitems.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/dataAttributeBindings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsDataAttributeBindingsListParams,
    query: V1Model.dataplexProjectsLocationsDataAttributeBindingsListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListDataAttributeBindingsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists DataAttributeBinding resources in a project and location.',
      operationId: 'dataplex.projects.locations.dataAttributeBindings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/dataAttributeBindings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsDataAttributeBindingsCreateParams,
    query: V1Model.dataplexProjectsLocationsDataAttributeBindingsCreateQuery,
    body: 'GoogleCloudDataplexV1DataAttributeBinding',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Create a DataAttributeBinding resource.',
      operationId: 'dataplex.projects.locations.dataAttributeBindings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/dataScans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsDataScansListParams,
    query: V1Model.dataplexProjectsLocationsDataScansListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListDataScansResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists DataScans.',
      operationId: 'dataplex.projects.locations.dataScans.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/dataScans', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsDataScansCreateParams,
    query: V1Model.dataplexProjectsLocationsDataScansCreateQuery,
    body: 'GoogleCloudDataplexV1DataScan',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a DataScan resource.',
      operationId: 'dataplex.projects.locations.dataScans.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/dataTaxonomies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsDataTaxonomiesListParams,
    query: V1Model.dataplexProjectsLocationsDataTaxonomiesListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListDataTaxonomiesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists DataTaxonomy resources in a project and location.',
      operationId: 'dataplex.projects.locations.dataTaxonomies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/dataTaxonomies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsDataTaxonomiesCreateParams,
    query: V1Model.dataplexProjectsLocationsDataTaxonomiesCreateQuery,
    body: 'GoogleCloudDataplexV1DataTaxonomy',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Create a DataTaxonomy resource.',
      operationId: 'dataplex.projects.locations.dataTaxonomies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/entities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesEntitiesListParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesEntitiesListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListEntitiesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List metadata entities in a zone.',
      operationId: 'dataplex.projects.locations.lakes.zones.entities.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/entities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesEntitiesCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesEntitiesCreateQuery,
    body: 'GoogleCloudDataplexV1Entity',
    response: { 200: 'GoogleCloudDataplexV1Entity' },
    detail: {
      tags: ['projects'],
      description: 'Create a metadata entity.',
      operationId: 'dataplex.projects.locations.lakes.zones.entities.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/environments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesEnvironmentsListParams,
    query: V1Model.dataplexProjectsLocationsLakesEnvironmentsListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListEnvironmentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists environments under the given lake.',
      operationId: 'dataplex.projects.locations.lakes.environments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/environments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesEnvironmentsCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesEnvironmentsCreateQuery,
    body: 'GoogleCloudDataplexV1Environment',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Create an environment resource.',
      operationId: 'dataplex.projects.locations.lakes.environments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesTasksJobsListParams,
    query: V1Model.dataplexProjectsLocationsLakesTasksJobsListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Jobs under the given task.',
      operationId: 'dataplex.projects.locations.lakes.tasks.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/lakes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesListParams,
    query: V1Model.dataplexProjectsLocationsLakesListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListLakesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists lake resources in a project and location.',
      operationId: 'dataplex.projects.locations.lakes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/lakes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesCreateQuery,
    body: 'GoogleCloudDataplexV1Lake',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a lake resource.',
      operationId: 'dataplex.projects.locations.lakes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/partitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesEntitiesPartitionsListParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesEntitiesPartitionsListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListPartitionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List metadata partitions of an entity.',
      operationId: 'dataplex.projects.locations.lakes.zones.entities.partitions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/partitions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesEntitiesPartitionsCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesEntitiesPartitionsCreateQuery,
    body: 'GoogleCloudDataplexV1Partition',
    response: { 200: 'GoogleCloudDataplexV1Partition' },
    detail: {
      tags: ['projects'],
      description: 'Create a metadata partition.',
      operationId: 'dataplex.projects.locations.lakes.zones.entities.partitions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesEnvironmentsSessionsListParams,
    query: V1Model.dataplexProjectsLocationsLakesEnvironmentsSessionsListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListSessionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists session resources in an environment.',
      operationId: 'dataplex.projects.locations.lakes.environments.sessions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesTasksListParams,
    query: V1Model.dataplexProjectsLocationsLakesTasksListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListTasksResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists tasks under the given lake.',
      operationId: 'dataplex.projects.locations.lakes.tasks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/tasks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesTasksCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesTasksCreateQuery,
    body: 'GoogleCloudDataplexV1Task',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a task resource within a lake.',
      operationId: 'dataplex.projects.locations.lakes.tasks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/zones', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesListParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesListQuery,
    response: { 200: 'GoogleCloudDataplexV1ListZonesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists zone resources in a lake.',
      operationId: 'dataplex.projects.locations.lakes.zones.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/zones', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataplexProjectsLocationsLakesZonesCreateParams,
    query: V1Model.dataplexProjectsLocationsLakesZonesCreateQuery,
    body: 'GoogleCloudDataplexV1Zone',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a zone resource within a lake.',
      operationId: 'dataplex.projects.locations.lakes.zones.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
