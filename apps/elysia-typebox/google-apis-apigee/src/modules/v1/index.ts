import { Elysia } from 'elysia'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudApigeeV1AddonsConfigSchema,
  GoogleCloudApigeeV1AdvancedApiOpsConfigSchema,
  GoogleCloudApigeeV1AliasSchema,
  GoogleCloudApigeeV1ApiCategorySchema,
  GoogleCloudApigeeV1ApiCategoryDataSchema,
  GoogleCloudApigeeV1ApiProductSchema,
  GoogleCloudApigeeV1ApiProductRefSchema,
  GoogleCloudApigeeV1ApiProxySchema,
  GoogleCloudApigeeV1ApiProxyRevisionSchema,
  GoogleCloudApigeeV1ApiResponseWrapperSchema,
  GoogleCloudApigeeV1ApiSecurityConfigSchema,
  GoogleCloudApigeeV1ArchiveDeploymentSchema,
  GoogleCloudApigeeV1AsyncQuerySchema,
  GoogleCloudApigeeV1AsyncQueryResultSchema,
  GoogleCloudApigeeV1AttributeSchema,
  GoogleCloudApigeeV1AttributesSchema,
  GoogleCloudApigeeV1CanaryEvaluationSchema,
  GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema,
  GoogleCloudApigeeV1CertInfoSchema,
  GoogleCloudApigeeV1CertificateSchema,
  GoogleCloudApigeeV1ConfigVersionSchema,
  GoogleCloudApigeeV1ConnectorsPlatformConfigSchema,
  GoogleCloudApigeeV1CredentialSchema,
  GoogleCloudApigeeV1CustomReportSchema,
  GoogleCloudApigeeV1CustomReportMetricSchema,
  GoogleCloudApigeeV1DataCollectorSchema,
  GoogleCloudApigeeV1DatastoreSchema,
  GoogleCloudApigeeV1DatastoreConfigSchema,
  GoogleCloudApigeeV1DateRangeSchema,
  GoogleCloudApigeeV1DebugSessionSchema,
  GoogleCloudApigeeV1DeploymentSchema,
  GoogleCloudApigeeV1DeploymentChangeReportSchema,
  GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema,
  GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema,
  GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema,
  GoogleCloudApigeeV1DeveloperSchema,
  GoogleCloudApigeeV1DeveloperAppSchema,
  GoogleCloudApigeeV1DeveloperAppKeySchema,
  GoogleCloudApigeeV1DeveloperSubscriptionSchema,
  GoogleCloudApigeeV1EndpointAttachmentSchema,
  GoogleCloudApigeeV1EntityMetadataSchema,
  GoogleCloudApigeeV1EnvironmentGroupSchema,
  GoogleCloudApigeeV1ExportSchema,
  GoogleCloudApigeeV1ExportRequestSchema,
  GoogleCloudApigeeV1GenerateUploadUrlRequestSchema,
  GoogleCloudApigeeV1GenerateUploadUrlResponseSchema,
  GoogleCloudApigeeV1GraphQLOperationSchema,
  GoogleCloudApigeeV1GraphQLOperationConfigSchema,
  GoogleCloudApigeeV1GraphQLOperationGroupSchema,
  GoogleCloudApigeeV1InstanceSchema,
  GoogleCloudApigeeV1InstanceAttachmentSchema,
  GoogleCloudApigeeV1InstanceDeploymentStatusSchema,
  GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema,
  GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema,
  GoogleCloudApigeeV1IntegrationConfigSchema,
  GoogleCloudApigeeV1KeyValueEntrySchema,
  GoogleCloudApigeeV1KeyValueMapSchema,
  GoogleCloudApigeeV1KeystoreSchema,
  GoogleCloudApigeeV1ListApiCategoriesResponseSchema,
  GoogleCloudApigeeV1ListApiProductsResponseSchema,
  GoogleCloudApigeeV1ListApiProxiesResponseSchema,
  GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema,
  GoogleCloudApigeeV1ListAsyncQueriesResponseSchema,
  GoogleCloudApigeeV1ListCustomReportsResponseSchema,
  GoogleCloudApigeeV1ListDataCollectorsResponseSchema,
  GoogleCloudApigeeV1ListDatastoresResponseSchema,
  GoogleCloudApigeeV1ListDebugSessionsResponseSchema,
  GoogleCloudApigeeV1ListDeploymentsResponseSchema,
  GoogleCloudApigeeV1ListDeveloperAppsResponseSchema,
  GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema,
  GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema,
  GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema,
  GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema,
  GoogleCloudApigeeV1ListExportsResponseSchema,
  GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema,
  GoogleCloudApigeeV1ListInstancesResponseSchema,
  GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema,
  GoogleCloudApigeeV1ListNatAddressesResponseSchema,
  GoogleCloudApigeeV1ListOfDevelopersResponseSchema,
  GoogleCloudApigeeV1ListOrganizationsResponseSchema,
  GoogleCloudApigeeV1ListRatePlansResponseSchema,
  GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema,
  GoogleCloudApigeeV1ListSecurityProfilesResponseSchema,
  GoogleCloudApigeeV1ListSecurityReportsResponseSchema,
  GoogleCloudApigeeV1ListSharedFlowsResponseSchema,
  GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema,
  GoogleCloudApigeeV1MetricAggregationSchema,
  GoogleCloudApigeeV1MonetizationConfigSchema,
  GoogleCloudApigeeV1NatAddressSchema,
  GoogleCloudApigeeV1OperationSchema,
  GoogleCloudApigeeV1OperationConfigSchema,
  GoogleCloudApigeeV1OperationGroupSchema,
  GoogleCloudApigeeV1OrganizationSchema,
  GoogleCloudApigeeV1OrganizationProjectMappingSchema,
  GoogleCloudApigeeV1PodStatusSchema,
  GoogleCloudApigeeV1PropertiesSchema,
  GoogleCloudApigeeV1PropertySchema,
  GoogleCloudApigeeV1QuerySchema,
  GoogleCloudApigeeV1QueryMetadataSchema,
  GoogleCloudApigeeV1QueryMetricSchema,
  GoogleCloudApigeeV1QueryTabularStatsRequestSchema,
  GoogleCloudApigeeV1QueryTabularStatsResponseSchema,
  GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema,
  GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema,
  GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema,
  GoogleCloudApigeeV1QuotaSchema,
  GoogleCloudApigeeV1RatePlanSchema,
  GoogleCloudApigeeV1RateRangeSchema,
  GoogleCloudApigeeV1ReferenceSchema,
  GoogleCloudApigeeV1ReportPropertySchema,
  GoogleCloudApigeeV1ResourceFileSchema,
  GoogleCloudApigeeV1ResourceFilesSchema,
  GoogleCloudApigeeV1RevenueShareRangeSchema,
  GoogleCloudApigeeV1SecurityIncidentSchema,
  GoogleCloudApigeeV1SecurityProfileSchema,
  GoogleCloudApigeeV1SecurityProfileEnvironmentSchema,
  GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
  GoogleCloudApigeeV1SecurityProfileScoringConfigSchema,
  GoogleCloudApigeeV1SecurityReportSchema,
  GoogleCloudApigeeV1SecurityReportMetadataSchema,
  GoogleCloudApigeeV1SecurityReportQuerySchema,
  GoogleCloudApigeeV1SecurityReportQueryMetricSchema,
  GoogleCloudApigeeV1SecurityReportResultMetadataSchema,
  GoogleCloudApigeeV1SessionSchema,
  GoogleCloudApigeeV1SharedFlowSchema,
  GoogleCloudApigeeV1SharedFlowRevisionSchema,
  GoogleCloudApigeeV1TargetServerSchema,
  GoogleCloudApigeeV1TestDatastoreResponseSchema,
  GoogleCloudApigeeV1TlsInfoSchema,
  GoogleCloudApigeeV1TlsInfoCommonNameSchema,
  GoogleCloudApigeeV1TraceConfigOverrideSchema,
  GoogleCloudApigeeV1TraceSamplingConfigSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcPreconditionFailureSchema,
  GoogleRpcPreconditionFailureViolationSchema,
  GoogleRpcStatusSchema,
  GoogleTypeIntervalSchema,
  GoogleTypeMoneySchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleApiHttpBody: GoogleApiHttpBodySchema,
    GoogleCloudApigeeV1AddonsConfig: GoogleCloudApigeeV1AddonsConfigSchema,
    GoogleCloudApigeeV1AdvancedApiOpsConfig: GoogleCloudApigeeV1AdvancedApiOpsConfigSchema,
    GoogleCloudApigeeV1Alias: GoogleCloudApigeeV1AliasSchema,
    GoogleCloudApigeeV1ApiCategory: GoogleCloudApigeeV1ApiCategorySchema,
    GoogleCloudApigeeV1ApiCategoryData: GoogleCloudApigeeV1ApiCategoryDataSchema,
    GoogleCloudApigeeV1ApiProduct: GoogleCloudApigeeV1ApiProductSchema,
    GoogleCloudApigeeV1ApiProductRef: GoogleCloudApigeeV1ApiProductRefSchema,
    GoogleCloudApigeeV1ApiProxy: GoogleCloudApigeeV1ApiProxySchema,
    GoogleCloudApigeeV1ApiProxyRevision: GoogleCloudApigeeV1ApiProxyRevisionSchema,
    GoogleCloudApigeeV1ApiResponseWrapper: GoogleCloudApigeeV1ApiResponseWrapperSchema,
    GoogleCloudApigeeV1ApiSecurityConfig: GoogleCloudApigeeV1ApiSecurityConfigSchema,
    GoogleCloudApigeeV1ArchiveDeployment: GoogleCloudApigeeV1ArchiveDeploymentSchema,
    GoogleCloudApigeeV1AsyncQuery: GoogleCloudApigeeV1AsyncQuerySchema,
    GoogleCloudApigeeV1AsyncQueryResult: GoogleCloudApigeeV1AsyncQueryResultSchema,
    GoogleCloudApigeeV1Attribute: GoogleCloudApigeeV1AttributeSchema,
    GoogleCloudApigeeV1Attributes: GoogleCloudApigeeV1AttributesSchema,
    GoogleCloudApigeeV1CanaryEvaluation: GoogleCloudApigeeV1CanaryEvaluationSchema,
    GoogleCloudApigeeV1CanaryEvaluationMetricLabels:
      GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema,
    GoogleCloudApigeeV1CertInfo: GoogleCloudApigeeV1CertInfoSchema,
    GoogleCloudApigeeV1Certificate: GoogleCloudApigeeV1CertificateSchema,
    GoogleCloudApigeeV1ConfigVersion: GoogleCloudApigeeV1ConfigVersionSchema,
    GoogleCloudApigeeV1ConnectorsPlatformConfig: GoogleCloudApigeeV1ConnectorsPlatformConfigSchema,
    GoogleCloudApigeeV1Credential: GoogleCloudApigeeV1CredentialSchema,
    GoogleCloudApigeeV1CustomReport: GoogleCloudApigeeV1CustomReportSchema,
    GoogleCloudApigeeV1CustomReportMetric: GoogleCloudApigeeV1CustomReportMetricSchema,
    GoogleCloudApigeeV1DataCollector: GoogleCloudApigeeV1DataCollectorSchema,
    GoogleCloudApigeeV1Datastore: GoogleCloudApigeeV1DatastoreSchema,
    GoogleCloudApigeeV1DatastoreConfig: GoogleCloudApigeeV1DatastoreConfigSchema,
    GoogleCloudApigeeV1DateRange: GoogleCloudApigeeV1DateRangeSchema,
    GoogleCloudApigeeV1DebugSession: GoogleCloudApigeeV1DebugSessionSchema,
    GoogleCloudApigeeV1Deployment: GoogleCloudApigeeV1DeploymentSchema,
    GoogleCloudApigeeV1DeploymentChangeReport: GoogleCloudApigeeV1DeploymentChangeReportSchema,
    GoogleCloudApigeeV1DeploymentChangeReportRoutingChange:
      GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema,
    GoogleCloudApigeeV1DeploymentChangeReportRoutingConflict:
      GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema,
    GoogleCloudApigeeV1DeploymentChangeReportRoutingDeployment:
      GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema,
    GoogleCloudApigeeV1Developer: GoogleCloudApigeeV1DeveloperSchema,
    GoogleCloudApigeeV1DeveloperApp: GoogleCloudApigeeV1DeveloperAppSchema,
    GoogleCloudApigeeV1DeveloperAppKey: GoogleCloudApigeeV1DeveloperAppKeySchema,
    GoogleCloudApigeeV1DeveloperSubscription: GoogleCloudApigeeV1DeveloperSubscriptionSchema,
    GoogleCloudApigeeV1EndpointAttachment: GoogleCloudApigeeV1EndpointAttachmentSchema,
    GoogleCloudApigeeV1EntityMetadata: GoogleCloudApigeeV1EntityMetadataSchema,
    GoogleCloudApigeeV1EnvironmentGroup: GoogleCloudApigeeV1EnvironmentGroupSchema,
    GoogleCloudApigeeV1Export: GoogleCloudApigeeV1ExportSchema,
    GoogleCloudApigeeV1ExportRequest: GoogleCloudApigeeV1ExportRequestSchema,
    GoogleCloudApigeeV1GenerateUploadUrlRequest: GoogleCloudApigeeV1GenerateUploadUrlRequestSchema,
    GoogleCloudApigeeV1GenerateUploadUrlResponse:
      GoogleCloudApigeeV1GenerateUploadUrlResponseSchema,
    GoogleCloudApigeeV1GraphQLOperation: GoogleCloudApigeeV1GraphQLOperationSchema,
    GoogleCloudApigeeV1GraphQLOperationConfig: GoogleCloudApigeeV1GraphQLOperationConfigSchema,
    GoogleCloudApigeeV1GraphQLOperationGroup: GoogleCloudApigeeV1GraphQLOperationGroupSchema,
    GoogleCloudApigeeV1Instance: GoogleCloudApigeeV1InstanceSchema,
    GoogleCloudApigeeV1InstanceAttachment: GoogleCloudApigeeV1InstanceAttachmentSchema,
    GoogleCloudApigeeV1InstanceDeploymentStatus: GoogleCloudApigeeV1InstanceDeploymentStatusSchema,
    GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevision:
      GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema,
    GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRoute:
      GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema,
    GoogleCloudApigeeV1IntegrationConfig: GoogleCloudApigeeV1IntegrationConfigSchema,
    GoogleCloudApigeeV1KeyValueEntry: GoogleCloudApigeeV1KeyValueEntrySchema,
    GoogleCloudApigeeV1KeyValueMap: GoogleCloudApigeeV1KeyValueMapSchema,
    GoogleCloudApigeeV1Keystore: GoogleCloudApigeeV1KeystoreSchema,
    GoogleCloudApigeeV1ListApiCategoriesResponse:
      GoogleCloudApigeeV1ListApiCategoriesResponseSchema,
    GoogleCloudApigeeV1ListApiProductsResponse: GoogleCloudApigeeV1ListApiProductsResponseSchema,
    GoogleCloudApigeeV1ListApiProxiesResponse: GoogleCloudApigeeV1ListApiProxiesResponseSchema,
    GoogleCloudApigeeV1ListArchiveDeploymentsResponse:
      GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema,
    GoogleCloudApigeeV1ListAsyncQueriesResponse: GoogleCloudApigeeV1ListAsyncQueriesResponseSchema,
    GoogleCloudApigeeV1ListCustomReportsResponse:
      GoogleCloudApigeeV1ListCustomReportsResponseSchema,
    GoogleCloudApigeeV1ListDataCollectorsResponse:
      GoogleCloudApigeeV1ListDataCollectorsResponseSchema,
    GoogleCloudApigeeV1ListDatastoresResponse: GoogleCloudApigeeV1ListDatastoresResponseSchema,
    GoogleCloudApigeeV1ListDebugSessionsResponse:
      GoogleCloudApigeeV1ListDebugSessionsResponseSchema,
    GoogleCloudApigeeV1ListDeploymentsResponse: GoogleCloudApigeeV1ListDeploymentsResponseSchema,
    GoogleCloudApigeeV1ListDeveloperAppsResponse:
      GoogleCloudApigeeV1ListDeveloperAppsResponseSchema,
    GoogleCloudApigeeV1ListDeveloperSubscriptionsResponse:
      GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema,
    GoogleCloudApigeeV1ListEndpointAttachmentsResponse:
      GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema,
    GoogleCloudApigeeV1ListEnvironmentGroupsResponse:
      GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema,
    GoogleCloudApigeeV1ListEnvironmentResourcesResponse:
      GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema,
    GoogleCloudApigeeV1ListExportsResponse: GoogleCloudApigeeV1ListExportsResponseSchema,
    GoogleCloudApigeeV1ListInstanceAttachmentsResponse:
      GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema,
    GoogleCloudApigeeV1ListInstancesResponse: GoogleCloudApigeeV1ListInstancesResponseSchema,
    GoogleCloudApigeeV1ListKeyValueEntriesResponse:
      GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema,
    GoogleCloudApigeeV1ListNatAddressesResponse: GoogleCloudApigeeV1ListNatAddressesResponseSchema,
    GoogleCloudApigeeV1ListOfDevelopersResponse: GoogleCloudApigeeV1ListOfDevelopersResponseSchema,
    GoogleCloudApigeeV1ListOrganizationsResponse:
      GoogleCloudApigeeV1ListOrganizationsResponseSchema,
    GoogleCloudApigeeV1ListRatePlansResponse: GoogleCloudApigeeV1ListRatePlansResponseSchema,
    GoogleCloudApigeeV1ListSecurityIncidentsResponse:
      GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema,
    GoogleCloudApigeeV1ListSecurityProfilesResponse:
      GoogleCloudApigeeV1ListSecurityProfilesResponseSchema,
    GoogleCloudApigeeV1ListSecurityReportsResponse:
      GoogleCloudApigeeV1ListSecurityReportsResponseSchema,
    GoogleCloudApigeeV1ListSharedFlowsResponse: GoogleCloudApigeeV1ListSharedFlowsResponseSchema,
    GoogleCloudApigeeV1ListTraceConfigOverridesResponse:
      GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema,
    GoogleCloudApigeeV1MetricAggregation: GoogleCloudApigeeV1MetricAggregationSchema,
    GoogleCloudApigeeV1MonetizationConfig: GoogleCloudApigeeV1MonetizationConfigSchema,
    GoogleCloudApigeeV1NatAddress: GoogleCloudApigeeV1NatAddressSchema,
    GoogleCloudApigeeV1Operation: GoogleCloudApigeeV1OperationSchema,
    GoogleCloudApigeeV1OperationConfig: GoogleCloudApigeeV1OperationConfigSchema,
    GoogleCloudApigeeV1OperationGroup: GoogleCloudApigeeV1OperationGroupSchema,
    GoogleCloudApigeeV1Organization: GoogleCloudApigeeV1OrganizationSchema,
    GoogleCloudApigeeV1OrganizationProjectMapping:
      GoogleCloudApigeeV1OrganizationProjectMappingSchema,
    GoogleCloudApigeeV1PodStatus: GoogleCloudApigeeV1PodStatusSchema,
    GoogleCloudApigeeV1Properties: GoogleCloudApigeeV1PropertiesSchema,
    GoogleCloudApigeeV1Property: GoogleCloudApigeeV1PropertySchema,
    GoogleCloudApigeeV1Query: GoogleCloudApigeeV1QuerySchema,
    GoogleCloudApigeeV1QueryMetadata: GoogleCloudApigeeV1QueryMetadataSchema,
    GoogleCloudApigeeV1QueryMetric: GoogleCloudApigeeV1QueryMetricSchema,
    GoogleCloudApigeeV1QueryTabularStatsRequest: GoogleCloudApigeeV1QueryTabularStatsRequestSchema,
    GoogleCloudApigeeV1QueryTabularStatsResponse:
      GoogleCloudApigeeV1QueryTabularStatsResponseSchema,
    GoogleCloudApigeeV1QueryTimeSeriesStatsRequest:
      GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema,
    GoogleCloudApigeeV1QueryTimeSeriesStatsResponse:
      GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema,
    GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequence:
      GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema,
    GoogleCloudApigeeV1Quota: GoogleCloudApigeeV1QuotaSchema,
    GoogleCloudApigeeV1RatePlan: GoogleCloudApigeeV1RatePlanSchema,
    GoogleCloudApigeeV1RateRange: GoogleCloudApigeeV1RateRangeSchema,
    GoogleCloudApigeeV1Reference: GoogleCloudApigeeV1ReferenceSchema,
    GoogleCloudApigeeV1ReportProperty: GoogleCloudApigeeV1ReportPropertySchema,
    GoogleCloudApigeeV1ResourceFile: GoogleCloudApigeeV1ResourceFileSchema,
    GoogleCloudApigeeV1ResourceFiles: GoogleCloudApigeeV1ResourceFilesSchema,
    GoogleCloudApigeeV1RevenueShareRange: GoogleCloudApigeeV1RevenueShareRangeSchema,
    GoogleCloudApigeeV1SecurityIncident: GoogleCloudApigeeV1SecurityIncidentSchema,
    GoogleCloudApigeeV1SecurityProfile: GoogleCloudApigeeV1SecurityProfileSchema,
    GoogleCloudApigeeV1SecurityProfileEnvironment:
      GoogleCloudApigeeV1SecurityProfileEnvironmentSchema,
    GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation:
      GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
    GoogleCloudApigeeV1SecurityProfileScoringConfig:
      GoogleCloudApigeeV1SecurityProfileScoringConfigSchema,
    GoogleCloudApigeeV1SecurityReport: GoogleCloudApigeeV1SecurityReportSchema,
    GoogleCloudApigeeV1SecurityReportMetadata: GoogleCloudApigeeV1SecurityReportMetadataSchema,
    GoogleCloudApigeeV1SecurityReportQuery: GoogleCloudApigeeV1SecurityReportQuerySchema,
    GoogleCloudApigeeV1SecurityReportQueryMetric:
      GoogleCloudApigeeV1SecurityReportQueryMetricSchema,
    GoogleCloudApigeeV1SecurityReportResultMetadata:
      GoogleCloudApigeeV1SecurityReportResultMetadataSchema,
    GoogleCloudApigeeV1Session: GoogleCloudApigeeV1SessionSchema,
    GoogleCloudApigeeV1SharedFlow: GoogleCloudApigeeV1SharedFlowSchema,
    GoogleCloudApigeeV1SharedFlowRevision: GoogleCloudApigeeV1SharedFlowRevisionSchema,
    GoogleCloudApigeeV1TargetServer: GoogleCloudApigeeV1TargetServerSchema,
    GoogleCloudApigeeV1TestDatastoreResponse: GoogleCloudApigeeV1TestDatastoreResponseSchema,
    GoogleCloudApigeeV1TlsInfo: GoogleCloudApigeeV1TlsInfoSchema,
    GoogleCloudApigeeV1TlsInfoCommonName: GoogleCloudApigeeV1TlsInfoCommonNameSchema,
    GoogleCloudApigeeV1TraceConfigOverride: GoogleCloudApigeeV1TraceConfigOverrideSchema,
    GoogleCloudApigeeV1TraceSamplingConfig: GoogleCloudApigeeV1TraceSamplingConfigSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcPreconditionFailure: GoogleRpcPreconditionFailureSchema,
    GoogleRpcPreconditionFailureViolation: GoogleRpcPreconditionFailureViolationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    GoogleTypeInterval: GoogleTypeIntervalSchema,
    GoogleTypeMoney: GoogleTypeMoneySchema,
  })
  .post('/v1/organizations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.apigeeOrganizationsCreateQuery,
    body: 'GoogleCloudApigeeV1Organization',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates an Apigee organization. See [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
      operationId: 'apigee.organizations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSitesApicategoriesGetParams,
    query: V1Model.apigeeOrganizationsSitesApicategoriesGetQuery,
    response: { 200: 'GoogleCloudApigeeV1ApiCategory' },
    detail: {
      tags: ['organizations'],
      description: 'Gets a category on the portal.',
      operationId: 'apigee.organizations.sites.apicategories.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1/:orgenv', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsReportsUpdateParams,
    query: V1Model.apigeeOrganizationsReportsUpdateQuery,
    body: 'GoogleCloudApigeeV1CustomReport',
    response: { 200: 'GoogleCloudApigeeV1CustomReport' },
    detail: {
      tags: ['organizations'],
      description: 'Update an existing custom report definition',
      operationId: 'apigee.organizations.reports.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSharedflowsRevisionsUpdateSharedFlowRevisionParams,
    query: V1Model.apigeeOrganizationsSharedflowsRevisionsUpdateSharedFlowRevisionQuery,
    body: 'GoogleApiHttpBody',
    response: { 200: 'GoogleCloudApigeeV1SharedFlowRevision' },
    detail: {
      tags: ['organizations'],
      description:
        'Updates a shared flow revision. This operation is only allowed on revisions which have never been deployed. After deployment a revision becomes immutable, even if it becomes undeployed. The payload is a ZIP-formatted shared flow. Content type must be either multipart/form-data or application/octet-stream.',
      operationId: 'apigee.organizations.sharedflows.revisions.updateSharedFlowRevision',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:orgenv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSitesApicategoriesDeleteParams,
    query: V1Model.apigeeOrganizationsSitesApicategoriesDeleteQuery,
    response: { 200: 'GoogleCloudApigeeV1ApiResponseWrapper' },
    detail: {
      tags: ['organizations'],
      description: 'Deletes a category from the portal.',
      operationId: 'apigee.organizations.sites.apicategories.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:orgenv', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSitesApicategoriesPatchParams,
    query: V1Model.apigeeOrganizationsSitesApicategoriesPatchQuery,
    body: 'GoogleCloudApigeeV1ApiCategoryData',
    response: { 200: 'GoogleCloudApigeeV1ApiCategory' },
    detail: {
      tags: ['organizations'],
      description: 'Updates a category on the portal.',
      operationId: 'apigee.organizations.sites.apicategories.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/attributes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersAppsAttributesParams,
    query: V1Model.apigeeOrganizationsDevelopersAppsAttributesQuery,
    body: 'GoogleCloudApigeeV1Attributes',
    response: { 200: 'GoogleCloudApigeeV1Attributes' },
    detail: {
      tags: ['organizations'],
      description:
        'Updates attributes for a developer app. This API replaces the current attributes with those specified in the request.',
      operationId: 'apigee.organizations.developers.apps.attributes',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/certificate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsKeystoresAliasesGetCertificateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsKeystoresAliasesGetCertificateQuery,
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['organizations'],
      description: 'Gets the certificate from an alias in PEM-encoded form.',
      operationId: 'apigee.organizations.environments.keystores.aliases.getCertificate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/csr', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsKeystoresAliasesCsrParams,
    query: V1Model.apigeeOrganizationsEnvironmentsKeystoresAliasesCsrQuery,
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['organizations'],
      description:
        'Generates a PKCS #10 Certificate Signing Request for the private key in an alias.',
      operationId: 'apigee.organizations.environments.keystores.aliases.csr',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:orgenv/data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDebugsessionsDeleteDataParams,
    query: V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDebugsessionsDeleteDataQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['organizations'],
      description:
        'Deletes the data from a debug session. This does not cancel the debug session or prevent further data from being collected if the session is still active in runtime pods.',
      operationId: 'apigee.organizations.environments.apis.revisions.debugsessions.deleteData',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsSharedflowsRevisionsGetDeploymentsParams,
    query: V1Model.apigeeOrganizationsEnvironmentsSharedflowsRevisionsGetDeploymentsQuery,
    response: { 200: 'GoogleCloudApigeeV1Deployment' },
    detail: {
      tags: ['organizations'],
      description:
        'Gets the deployment of a shared flow revision and actual state reported by runtime pods.',
      operationId: 'apigee.organizations.environments.sharedflows.revisions.getDeployments',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsSharedflowsRevisionsDeployParams,
    query: V1Model.apigeeOrganizationsEnvironmentsSharedflowsRevisionsDeployQuery,
    response: { 200: 'GoogleCloudApigeeV1Deployment' },
    detail: {
      tags: ['organizations'],
      description:
        'Deploys a revision of a shared flow. If another revision of the same shared flow is currently deployed, set the `override` parameter to `true` to have this revision replace the currently deployed revision. You cannot use a shared flow until it has been deployed to an environment. For a request path `organizations/{org}/environments/{env}/sharedflows/{sf}/revisions/{rev}/deployments`, two permissions are required: * `apigee.deployments.create` on the resource `organizations/{org}/environments/{env}` * `apigee.sharedflowrevisions.deploy` on the resource `organizations/{org}/sharedflows/{sf}/revisions/{rev}`',
      operationId: 'apigee.organizations.environments.sharedflows.revisions.deploy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:orgenv/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsSharedflowsRevisionsUndeployParams,
    query: V1Model.apigeeOrganizationsEnvironmentsSharedflowsRevisionsUndeployQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['organizations'],
      description:
        'Undeploys a shared flow revision from an environment. For a request path `organizations/{org}/environments/{env}/sharedflows/{sf}/revisions/{rev}/deployments`, two permissions are required: * `apigee.deployments.delete` on the resource `organizations/{org}/environments/{env}` * `apigee.sharedflowrevisions.undeploy` on the resource `organizations/{org}/sharedflows/{sf}/revisions/{rev}`',
      operationId: 'apigee.organizations.environments.sharedflows.revisions.undeploy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/deployments:generateDeployChangeReport', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDeploymentsGenerateDeployChangeReportParams,
    query:
      V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDeploymentsGenerateDeployChangeReportQuery,
    response: { 200: 'GoogleCloudApigeeV1DeploymentChangeReport' },
    detail: {
      tags: ['organizations'],
      description:
        'Generates a report for a dry run analysis of a DeployApiProxy request without committing the deployment. In addition to the standard validations performed when adding deployments, additional analysis will be done to detect possible traffic routing changes that would result from this deployment being created. Any potential routing conflicts or unsafe changes will be reported in the response. This routing analysis is not performed for a non-dry-run DeployApiProxy request. For a request path `organizations/{org}/environments/{env}/apis/{api}/revisions/{rev}/deployments:generateDeployChangeReport`, two permissions are required: * `apigee.deployments.create` on the resource `organizations/{org}/environments/{env}` * `apigee.proxyrevisions.deploy` on the resource `organizations/{org}/apis/{api}/revisions/{rev}`',
      operationId:
        'apigee.organizations.environments.apis.revisions.deployments.generateDeployChangeReport',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/deployments:generateUndeployChangeReport', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDeploymentsGenerateUndeployChangeReportParams,
    query:
      V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDeploymentsGenerateUndeployChangeReportQuery,
    response: { 200: 'GoogleCloudApigeeV1DeploymentChangeReport' },
    detail: {
      tags: ['organizations'],
      description:
        'Generates a report for a dry run analysis of an UndeployApiProxy request without committing the undeploy. In addition to the standard validations performed when removing deployments, additional analysis will be done to detect possible traffic routing changes that would result from this deployment being removed. Any potential routing conflicts or unsafe changes will be reported in the response. This routing analysis is not performed for a non-dry-run UndeployApiProxy request. For a request path `organizations/{org}/environments/{env}/apis/{api}/revisions/{rev}/deployments:generateUndeployChangeReport`, two permissions are required: * `apigee.deployments.delete` on the resource `organizations/{org}/environments/{env}` * `apigee.proxyrevisions.undeploy` on the resource `organizations/{org}/apis/{api}/revisions/{rev}`',
      operationId:
        'apigee.organizations.environments.apis.revisions.deployments.generateUndeployChangeReport',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsOperationsListParams,
    query: V1Model.apigeeOrganizationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'apigee.organizations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/securityStats:queryTabularStats', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsSecurityStatsQueryTabularStatsParams,
    query: V1Model.apigeeOrganizationsEnvironmentsSecurityStatsQueryTabularStatsQuery,
    body: 'GoogleCloudApigeeV1QueryTabularStatsRequest',
    response: { 200: 'GoogleCloudApigeeV1QueryTabularStatsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Retrieve security statistics as tabular rows.',
      operationId: 'apigee.organizations.environments.securityStats.queryTabularStats',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/securityStats:queryTimeSeriesStats', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsSecurityStatsQueryTimeSeriesStatsParams,
    query: V1Model.apigeeOrganizationsEnvironmentsSecurityStatsQueryTimeSeriesStatsQuery,
    body: 'GoogleCloudApigeeV1QueryTimeSeriesStatsRequest',
    response: { 200: 'GoogleCloudApigeeV1QueryTimeSeriesStatsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Retrieve security statistics as a collection of time series.',
      operationId: 'apigee.organizations.environments.securityStats.queryTimeSeriesStats',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsListParams,
    query: V1Model.apigeeOrganizationsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListOrganizationsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists the Apigee organizations and associated Google Cloud projects that you have permission to access. See [Understanding organizations](https://cloud.google.com/apigee/docs/api-platform/fundamentals/organization-structure).',
      operationId: 'apigee.organizations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/aliases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsKeystoresAliasesCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsKeystoresAliasesCreateQuery,
    body: 'GoogleApiHttpBody',
    response: { 200: 'GoogleCloudApigeeV1Alias' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates an alias from a key/certificate pair. The structure of the request is controlled by the `format` query parameter: - `keycertfile` - Separate PEM-encoded key and certificate files are uploaded. Set `Content-Type: multipart/form-data` and include the `keyFile`, `certFile`, and `password` (if keys are encrypted) fields in the request body. If uploading to a truststore, omit `keyFile`. - `pkcs12` - A PKCS12 file is uploaded. Set `Content-Type: multipart/form-data`, provide the file in the `file` field, and include the `password` field if the file is encrypted in the request body. - `selfsignedcert` - A new private key and certificate are generated. Set `Content-Type: application/json` and include CertificateGenerationSpec in the request body.',
      operationId: 'apigee.organizations.environments.keystores.aliases.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/analytics/datastores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsAnalyticsDatastoresListParams,
    query: V1Model.apigeeOrganizationsAnalyticsDatastoresListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListDatastoresResponse' },
    detail: {
      tags: ['organizations'],
      description: 'List Datastores',
      operationId: 'apigee.organizations.analytics.datastores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/analytics/datastores', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsAnalyticsDatastoresCreateParams,
    query: V1Model.apigeeOrganizationsAnalyticsDatastoresCreateQuery,
    body: 'GoogleCloudApigeeV1Datastore',
    response: { 200: 'GoogleCloudApigeeV1Datastore' },
    detail: {
      tags: ['organizations'],
      description: 'Create a Datastore for an org',
      operationId: 'apigee.organizations.analytics.datastores.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/analytics/datastores:test', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsAnalyticsDatastoresTestParams,
    query: V1Model.apigeeOrganizationsAnalyticsDatastoresTestQuery,
    body: 'GoogleCloudApigeeV1Datastore',
    response: { 200: 'GoogleCloudApigeeV1TestDatastoreResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Test if Datastore configuration is correct. This includes checking if credentials provided by customer have required permissions in target destination storage',
      operationId: 'apigee.organizations.analytics.datastores.test',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/analytics/exports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsAnalyticsExportsListParams,
    query: V1Model.apigeeOrganizationsEnvironmentsAnalyticsExportsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListExportsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists the details and status of all analytics export jobs belonging to the parent organization and environment.',
      operationId: 'apigee.organizations.environments.analytics.exports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/analytics/exports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsAnalyticsExportsCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsAnalyticsExportsCreateQuery,
    body: 'GoogleCloudApigeeV1ExportRequest',
    response: { 200: 'GoogleCloudApigeeV1Export' },
    detail: {
      tags: ['organizations'],
      description:
        'Submit a data export job to be processed in the background. If the request is successful, the API returns a 201 status, a URI that can be used to retrieve the status of the export job, and the `state` value of "enqueued".',
      operationId: 'apigee.organizations.environments.analytics.exports.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/apicategories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSitesApicategoriesListParams,
    query: V1Model.apigeeOrganizationsSitesApicategoriesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListApiCategoriesResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists the categories on the portal.',
      operationId: 'apigee.organizations.sites.apicategories.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/apicategories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSitesApicategoriesCreateParams,
    query: V1Model.apigeeOrganizationsSitesApicategoriesCreateQuery,
    body: 'GoogleCloudApigeeV1ApiCategoryData',
    response: { 200: 'GoogleCloudApigeeV1ApiCategory' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a new category on the portal.',
      operationId: 'apigee.organizations.sites.apicategories.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/apiproducts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsApiproductsListParams,
    query: V1Model.apigeeOrganizationsApiproductsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListApiProductsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists all API product names for an organization. Filter the list by passing an `attributename` and `attibutevalue`. The maximum number of API products returned is 1000. You can paginate the list of API products returned using the `startKey` and `count` query parameters.',
      operationId: 'apigee.organizations.apiproducts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/apiproducts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsApiproductsCreateParams,
    query: V1Model.apigeeOrganizationsApiproductsCreateQuery,
    body: 'GoogleCloudApigeeV1ApiProduct',
    response: { 200: 'GoogleCloudApigeeV1ApiProduct' },
    detail: {
      tags: ['organizations'],
      description:
        "Creates an API product in an organization. You create API products after you have proxied backend services using API proxies. An API product is a collection of API resources combined with quota settings and metadata that you can use to deliver customized and productized API bundles to your developer community. This metadata can include: - Scope - Environments - API proxies - Extensible profile API products enable you repackage APIs on the fly, without having to do any additional coding or configuration. Apigee recommends that you start with a simple API product including only required elements. You then provision credentials to apps to enable them to start testing your APIs. After you have authentication and authorization working against a simple API product, you can iterate to create finer-grained API products, defining different sets of API resources for each API product. **WARNING:** - If you don't specify an API proxy in the request body, *any* app associated with the product can make calls to *any* API in your entire organization. - If you don't specify an environment in the request body, the product allows access to all environments. For more information, see What is an API product?",
      operationId: 'apigee.organizations.apiproducts.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/apis', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsApisListParams,
    query: V1Model.apigeeOrganizationsApisListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListApiProxiesResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists the names of all API proxies in an organization. The names returned correspond to the names defined in the configuration files for each API proxy.',
      operationId: 'apigee.organizations.apis.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/apis', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsApisCreateParams,
    query: V1Model.apigeeOrganizationsApisCreateQuery,
    body: 'GoogleApiHttpBody',
    response: { 200: 'GoogleCloudApigeeV1ApiProxyRevision' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates an API proxy. The API proxy created will not be accessible at runtime until it is deployed to an environment. Create a new API proxy by setting the `name` query parameter to the name of the API proxy. Import an API proxy configuration bundle stored in zip format on your local machine to your organization by doing the following: * Set the `name` query parameter to the name of the API proxy. * Set the `action` query parameter to `import`. * Set the `Content-Type` header to `multipart/form-data`. * Pass as a file the name of API proxy configuration bundle stored in zip format on your local machine using the `file` form field. **Note**: To validate the API proxy configuration bundle only without importing it, set the `action` query parameter to `validate`. When importing an API proxy configuration bundle, if the API proxy does not exist, it will be created. If the API proxy exists, then a new revision is created. Invalid API proxy configurations are rejected, and a list of validation errors is returned to the client.',
      operationId: 'apigee.organizations.apis.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/apps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersAppsListParams,
    query: V1Model.apigeeOrganizationsDevelopersAppsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListDeveloperAppsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists all apps created by a developer in an Apigee organization. Optionally, you can request an expanded view of the developer apps. A maximum of 100 developer apps are returned per API call. You can paginate the list of deveoper apps returned using the `startKey` and `count` query parameters.',
      operationId: 'apigee.organizations.developers.apps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/apps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersAppsCreateParams,
    query: V1Model.apigeeOrganizationsDevelopersAppsCreateQuery,
    body: 'GoogleCloudApigeeV1DeveloperApp',
    response: { 200: 'GoogleCloudApigeeV1DeveloperApp' },
    detail: {
      tags: ['organizations'],
      description:
        "Creates an app associated with a developer. This API associates the developer app with the specified API product and auto-generates an API key for the app to use in calls to API proxies inside that API product. The `name` is the unique ID of the app that you can use in API calls. The `DisplayName` (set as an attribute) appears in the UI. If you don't set the `DisplayName` attribute, the `name` appears in the UI.",
      operationId: 'apigee.organizations.developers.apps.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/archiveDeployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsArchiveDeploymentsListParams,
    query: V1Model.apigeeOrganizationsEnvironmentsArchiveDeploymentsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListArchiveDeploymentsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists the ArchiveDeployments in the specified Environment.',
      operationId: 'apigee.organizations.environments.archiveDeployments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/archiveDeployments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsArchiveDeploymentsCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsArchiveDeploymentsCreateQuery,
    body: 'GoogleCloudApigeeV1ArchiveDeployment',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a new ArchiveDeployment.',
      operationId: 'apigee.organizations.environments.archiveDeployments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/archiveDeployments:generateUploadUrl', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsArchiveDeploymentsGenerateUploadUrlParams,
    query: V1Model.apigeeOrganizationsEnvironmentsArchiveDeploymentsGenerateUploadUrlQuery,
    body: 'GoogleCloudApigeeV1GenerateUploadUrlRequest',
    response: { 200: 'GoogleCloudApigeeV1GenerateUploadUrlResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Generates a signed URL for uploading an Archive zip file to Google Cloud Storage. Once the upload is complete, the signed URL should be passed to CreateArchiveDeployment. When uploading to the generated signed URL, please follow these restrictions: * Source file type should be a zip file. * Source file size should not exceed 1GB limit. * No credentials should be attached - the signed URLs provide access to the target bucket using internal service identity; if credentials were attached, the identity from the credentials would be used, but that identity does not have permissions to upload files to the URL. When making a HTTP PUT request, these two headers need to be specified: * `content-type: application/zip` * `x-goog-content-length-range: 0,1073741824` And this header SHOULD NOT be specified: * `Authorization: Bearer YOUR_TOKEN`',
      operationId: 'apigee.organizations.environments.archiveDeployments.generateUploadUrl',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsInstancesAttachmentsListParams,
    query: V1Model.apigeeOrganizationsInstancesAttachmentsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListInstanceAttachmentsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists all attachments to an instance. **Note:** Not supported for Apigee hybrid.',
      operationId: 'apigee.organizations.instances.attachments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/attachments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsInstancesAttachmentsCreateParams,
    query: V1Model.apigeeOrganizationsInstancesAttachmentsCreateQuery,
    body: 'GoogleCloudApigeeV1InstanceAttachment',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a new attachment of an environment to an instance. **Note:** Not supported for Apigee hybrid.',
      operationId: 'apigee.organizations.instances.attachments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/attributes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersAttributesListParams,
    query: V1Model.apigeeOrganizationsDevelopersAttributesListQuery,
    response: { 200: 'GoogleCloudApigeeV1Attributes' },
    detail: {
      tags: ['organizations'],
      description: 'Returns a list of all developer attributes.',
      operationId: 'apigee.organizations.developers.attributes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/attributes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersAttributesParams,
    query: V1Model.apigeeOrganizationsDevelopersAttributesQuery,
    body: 'GoogleCloudApigeeV1Attributes',
    response: { 200: 'GoogleCloudApigeeV1Attributes' },
    detail: {
      tags: ['organizations'],
      description:
        "Updates developer attributes. This API replaces the existing attributes with those specified in the request. Add new attributes, and include or exclude any existing attributes that you want to retain or remove, respectively. The custom attribute limit is 18. **Note**: OAuth access tokens and Key Management Service (KMS) entities (apps, developers, and API products) are cached for 180 seconds (default). Any custom attributes associated with these entities are cached for at least 180 seconds after the entity is accessed at runtime. Therefore, an `ExpiresIn` element on the OAuthV2 policy won't be able to expire an access token in less than 180 seconds.",
      operationId: 'apigee.organizations.developers.attributes',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/canaryevaluations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsInstancesCanaryevaluationsCreateParams,
    query: V1Model.apigeeOrganizationsInstancesCanaryevaluationsCreateQuery,
    body: 'GoogleCloudApigeeV1CanaryEvaluation',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a new canary evaluation for an organization.',
      operationId: 'apigee.organizations.instances.canaryevaluations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/datacollectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDatacollectorsListParams,
    query: V1Model.apigeeOrganizationsDatacollectorsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListDataCollectorsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists all data collectors.',
      operationId: 'apigee.organizations.datacollectors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/datacollectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDatacollectorsCreateParams,
    query: V1Model.apigeeOrganizationsDatacollectorsCreateQuery,
    body: 'GoogleCloudApigeeV1DataCollector',
    response: { 200: 'GoogleCloudApigeeV1DataCollector' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a new data collector.',
      operationId: 'apigee.organizations.datacollectors.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/debugsessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDebugsessionsListParams,
    query: V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDebugsessionsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListDebugSessionsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists debug sessions that are currently active in the given API Proxy revision.',
      operationId: 'apigee.organizations.environments.apis.revisions.debugsessions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/debugsessions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDebugsessionsCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsApisRevisionsDebugsessionsCreateQuery,
    body: 'GoogleCloudApigeeV1DebugSession',
    response: { 200: 'GoogleCloudApigeeV1DebugSession' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a debug session for a deployed API Proxy revision.',
      operationId: 'apigee.organizations.environments.apis.revisions.debugsessions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSharedflowsRevisionsDeploymentsListParams,
    query: V1Model.apigeeOrganizationsSharedflowsRevisionsDeploymentsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListDeploymentsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists all deployments of a shared flow revision.',
      operationId: 'apigee.organizations.sharedflows.revisions.deployments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/developers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersListParams,
    query: V1Model.apigeeOrganizationsDevelopersListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListOfDevelopersResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists all developers in an organization by email address. By default, the response does not include company developers. Set the `includeCompany` query parameter to `true` to include company developers. **Note**: A maximum of 1000 developers are returned in the response. You paginate the list of developers returned using the `startKey` and `count` query parameters.',
      operationId: 'apigee.organizations.developers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/developers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersCreateParams,
    query: V1Model.apigeeOrganizationsDevelopersCreateQuery,
    body: 'GoogleCloudApigeeV1Developer',
    response: { 200: 'GoogleCloudApigeeV1Developer' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a developer. Once created, the developer can register an app and obtain an API key. At creation time, a developer is set as `active`. To change the developer status, use the SetDeveloperStatus API.',
      operationId: 'apigee.organizations.developers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/endpointAttachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEndpointAttachmentsListParams,
    query: V1Model.apigeeOrganizationsEndpointAttachmentsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListEndpointAttachmentsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists the endpoint attachments in an organization.',
      operationId: 'apigee.organizations.endpointAttachments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/endpointAttachments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEndpointAttachmentsCreateParams,
    query: V1Model.apigeeOrganizationsEndpointAttachmentsCreateQuery,
    body: 'GoogleCloudApigeeV1EndpointAttachment',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description: 'Creates an endpoint attachment. **Note:** Not supported for Apigee hybrid.',
      operationId: 'apigee.organizations.endpointAttachments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/entries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsKeyvaluemapsEntriesListParams,
    query: V1Model.apigeeOrganizationsKeyvaluemapsEntriesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListKeyValueEntriesResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists key value entries for key values maps scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
      operationId: 'apigee.organizations.keyvaluemaps.entries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/entries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsKeyvaluemapsEntriesCreateParams,
    query: V1Model.apigeeOrganizationsKeyvaluemapsEntriesCreateQuery,
    body: 'GoogleCloudApigeeV1KeyValueEntry',
    response: { 200: 'GoogleCloudApigeeV1KeyValueEntry' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates key value entries in a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
      operationId: 'apigee.organizations.keyvaluemaps.entries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/envgroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvgroupsListParams,
    query: V1Model.apigeeOrganizationsEnvgroupsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListEnvironmentGroupsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists all environment groups.',
      operationId: 'apigee.organizations.envgroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/envgroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvgroupsCreateParams,
    query: V1Model.apigeeOrganizationsEnvgroupsCreateQuery,
    body: 'GoogleCloudApigeeV1EnvironmentGroup',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a new environment group.',
      operationId: 'apigee.organizations.envgroups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/environments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSecurityProfilesEnvironmentsCreateParams,
    query: V1Model.apigeeOrganizationsSecurityProfilesEnvironmentsCreateQuery,
    body: 'GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation',
    response: { 200: 'GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation' },
    detail: {
      tags: ['organizations'],
      description:
        'CreateSecurityProfileEnvironmentAssociation creates profile environment association i.e. attaches environment to security profile.',
      operationId: 'apigee.organizations.securityProfiles.environments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/hostQueries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsHostQueriesListParams,
    query: V1Model.apigeeOrganizationsHostQueriesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListAsyncQueriesResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Return a list of Asynchronous Queries at host level.',
      operationId: 'apigee.organizations.hostQueries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/hostQueries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsHostQueriesCreateParams,
    query: V1Model.apigeeOrganizationsHostQueriesCreateQuery,
    body: 'GoogleCloudApigeeV1Query',
    response: { 200: 'GoogleCloudApigeeV1AsyncQuery' },
    detail: {
      tags: ['organizations'],
      description:
        'Submit a query at host level to be processed in the background. If the submission of the query succeeds, the API returns a 201 status and an ID that refer to the query. In addition to the HTTP status 201, the `state` of "enqueued" means that the request succeeded.',
      operationId: 'apigee.organizations.hostQueries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/hostSecurityReports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsHostSecurityReportsListParams,
    query: V1Model.apigeeOrganizationsHostSecurityReportsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListSecurityReportsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Return a list of Security Reports at host level.',
      operationId: 'apigee.organizations.hostSecurityReports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/hostSecurityReports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsHostSecurityReportsCreateParams,
    query: V1Model.apigeeOrganizationsHostSecurityReportsCreateQuery,
    body: 'GoogleCloudApigeeV1SecurityReportQuery',
    response: { 200: 'GoogleCloudApigeeV1SecurityReport' },
    detail: {
      tags: ['organizations'],
      description:
        'Submit a query at host level to be processed in the background. If the submission of the query succeeds, the API returns a 201 status and an ID that refer to the query. In addition to the HTTP status 201, the `state` of "enqueued" means that the request succeeded.',
      operationId: 'apigee.organizations.hostSecurityReports.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsInstancesListParams,
    query: V1Model.apigeeOrganizationsInstancesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListInstancesResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists all Apigee runtime instances for the organization. **Note:** Not supported for Apigee hybrid.',
      operationId: 'apigee.organizations.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsInstancesCreateParams,
    query: V1Model.apigeeOrganizationsInstancesCreateQuery,
    body: 'GoogleCloudApigeeV1Instance',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates an Apigee runtime instance. The instance is accessible from the authorized network configured on the organization. **Note:** Not supported for Apigee hybrid.',
      operationId: 'apigee.organizations.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/keys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersAppsKeysCreateParams,
    query: V1Model.apigeeOrganizationsDevelopersAppsKeysCreateQuery,
    body: 'GoogleCloudApigeeV1DeveloperAppKey',
    response: { 200: 'GoogleCloudApigeeV1DeveloperAppKey' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a custom consumer key and secret for a developer app. This is particularly useful if you want to migrate existing consumer keys and secrets to Apigee from another system. Consumer keys and secrets can contain letters, numbers, underscores, and hyphens. No other special characters are allowed. To avoid service disruptions, a consumer key and secret should not exceed 2 KBs each. **Note**: When creating the consumer key and secret, an association to API products will not be made. Therefore, you should not specify the associated API products in your request. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created. If a consumer key and secret already exist, you can keep them or delete them using the DeleteDeveloperAppKey API.',
      operationId: 'apigee.organizations.developers.apps.keys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/keys/create', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersAppsKeysCreateCreateParams,
    query: V1Model.apigeeOrganizationsDevelopersAppsKeysCreateCreateQuery,
    body: 'GoogleCloudApigeeV1DeveloperAppKey',
    response: { 200: 'GoogleCloudApigeeV1DeveloperAppKey' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a custom consumer key and secret for a developer app. This is particularly useful if you want to migrate existing consumer keys and secrets to Apigee from another system. Consumer keys and secrets can contain letters, numbers, underscores, and hyphens. No other special characters are allowed. To avoid service disruptions, a consumer key and secret should not exceed 2 KBs each. **Note**: When creating the consumer key and secret, an association to API products will not be made. Therefore, you should not specify the associated API products in your request. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created. If a consumer key and secret already exist, you can keep them or delete them using the DeleteDeveloperAppKey API.',
      operationId: 'apigee.organizations.developers.apps.keys.create.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/keystores', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsKeystoresCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsKeystoresCreateQuery,
    body: 'GoogleCloudApigeeV1Keystore',
    response: { 200: 'GoogleCloudApigeeV1Keystore' },
    detail: {
      tags: ['organizations'],
      description:
        "Creates a keystore or truststore. - Keystore: Contains certificates and their associated keys. - Truststore: Contains trusted certificates used to validate a server's certificate. These certificates are typically self-signed certificates or certificates that are not signed by a trusted CA.",
      operationId: 'apigee.organizations.environments.keystores.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/keyvaluemaps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsKeyvaluemapsCreateParams,
    query: V1Model.apigeeOrganizationsKeyvaluemapsCreateQuery,
    body: 'GoogleCloudApigeeV1KeyValueMap',
    response: { 200: 'GoogleCloudApigeeV1KeyValueMap' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a key value map in an organization.',
      operationId: 'apigee.organizations.keyvaluemaps.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/natAddresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsInstancesNatAddressesListParams,
    query: V1Model.apigeeOrganizationsInstancesNatAddressesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListNatAddressesResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists the NAT addresses for an Apigee instance. **Note:** Not supported for Apigee hybrid.',
      operationId: 'apigee.organizations.instances.natAddresses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/natAddresses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsInstancesNatAddressesCreateParams,
    query: V1Model.apigeeOrganizationsInstancesNatAddressesCreateQuery,
    body: 'GoogleCloudApigeeV1NatAddress',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a NAT address. The address is created in the RESERVED state and a static external IP address will be provisioned. At this time, the instance will not use this IP address for Internet egress traffic. The address can be activated for use once any required firewall IP whitelisting has been completed. **Note:** Not supported for Apigee hybrid.',
      operationId: 'apigee.organizations.instances.natAddresses.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/overrides', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsTraceConfigOverridesListParams,
    query: V1Model.apigeeOrganizationsEnvironmentsTraceConfigOverridesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListTraceConfigOverridesResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists all of the distributed trace configuration overrides in an environment.',
      operationId: 'apigee.organizations.environments.traceConfig.overrides.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/overrides', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsTraceConfigOverridesCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsTraceConfigOverridesCreateQuery,
    body: 'GoogleCloudApigeeV1TraceConfigOverride',
    response: { 200: 'GoogleCloudApigeeV1TraceConfigOverride' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a trace configuration override. The response contains a system-generated UUID, that can be used to view, update, or delete the configuration override. Use the List API to view the existing trace configuration overrides.',
      operationId: 'apigee.organizations.environments.traceConfig.overrides.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/queries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsQueriesListParams,
    query: V1Model.apigeeOrganizationsEnvironmentsQueriesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListAsyncQueriesResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Return a list of Asynchronous Queries',
      operationId: 'apigee.organizations.environments.queries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/queries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsQueriesCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsQueriesCreateQuery,
    body: 'GoogleCloudApigeeV1Query',
    response: { 200: 'GoogleCloudApigeeV1AsyncQuery' },
    detail: {
      tags: ['organizations'],
      description:
        'Submit a query to be processed in the background. If the submission of the query succeeds, the API returns a 201 status and an ID that refer to the query. In addition to the HTTP status 201, the `state` of "enqueued" means that the request succeeded.',
      operationId: 'apigee.organizations.environments.queries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/rateplans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsApiproductsRateplansListParams,
    query: V1Model.apigeeOrganizationsApiproductsRateplansListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListRatePlansResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists all the rate plans for an API product.',
      operationId: 'apigee.organizations.apiproducts.rateplans.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/rateplans', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsApiproductsRateplansCreateParams,
    query: V1Model.apigeeOrganizationsApiproductsRateplansCreateQuery,
    body: 'GoogleCloudApigeeV1RatePlan',
    response: { 200: 'GoogleCloudApigeeV1RatePlan' },
    detail: {
      tags: ['organizations'],
      description:
        "Create a rate plan that is associated with an API product in an organization. Using rate plans, API product owners can monetize their API products by configuring one or more of the following: - Billing frequency - Initial setup fees for using an API product - Payment funding model (postpaid only) - Fixed recurring or consumption-based charges for using an API product - Revenue sharing with developer partners An API product can have multiple rate plans associated with it but *only one* rate plan can be active at any point of time. **Note: From the developer's perspective, they purchase API products not rate plans.",
      operationId: 'apigee.organizations.apiproducts.rateplans.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/references', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsReferencesCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsReferencesCreateQuery,
    body: 'GoogleCloudApigeeV1Reference',
    response: { 200: 'GoogleCloudApigeeV1Reference' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a Reference in the specified environment.',
      operationId: 'apigee.organizations.environments.references.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsReportsListParams,
    query: V1Model.apigeeOrganizationsReportsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListCustomReportsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Return a list of Custom Reports',
      operationId: 'apigee.organizations.reports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/reports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsReportsCreateParams,
    query: V1Model.apigeeOrganizationsReportsCreateQuery,
    body: 'GoogleCloudApigeeV1CustomReport',
    response: { 200: 'GoogleCloudApigeeV1CustomReport' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a Custom Report for an Organization. A Custom Report provides Apigee Customers to create custom dashboards in addition to the standard dashboards which are provided. The Custom Report in its simplest form contains specifications about metrics, dimensions and filters. It is important to note that the custom report by itself does not provide an executable entity. The Edge UI converts the custom report definition into an analytics query and displays the result in a chart.',
      operationId: 'apigee.organizations.reports.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/resourcefiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsResourcefilesListParams,
    query: V1Model.apigeeOrganizationsEnvironmentsResourcefilesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListEnvironmentResourcesResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists all resource files, optionally filtering by type. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      operationId: 'apigee.organizations.environments.resourcefiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/resourcefiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsResourcefilesCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsResourcefilesCreateQuery,
    body: 'GoogleApiHttpBody',
    response: { 200: 'GoogleCloudApigeeV1ResourceFile' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a resource file. Specify the `Content-Type` as `application/octet-stream` or `multipart/form-data`. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      operationId: 'apigee.organizations.environments.resourcefiles.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/resourcefiles/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsResourcefilesListEnvironmentResourcesParams,
    query: V1Model.apigeeOrganizationsEnvironmentsResourcefilesListEnvironmentResourcesQuery,
    response: { 200: 'GoogleCloudApigeeV1ListEnvironmentResourcesResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Lists all resource files, optionally filtering by type. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      operationId: 'apigee.organizations.environments.resourcefiles.listEnvironmentResources',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/resourcefiles/:type/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsResourcefilesGetParams,
    query: V1Model.apigeeOrganizationsEnvironmentsResourcefilesGetQuery,
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['organizations'],
      description:
        'Gets the contents of a resource file. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      operationId: 'apigee.organizations.environments.resourcefiles.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1/:orgenv/resourcefiles/:type/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsResourcefilesUpdateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsResourcefilesUpdateQuery,
    body: 'GoogleApiHttpBody',
    response: { 200: 'GoogleCloudApigeeV1ResourceFile' },
    detail: {
      tags: ['organizations'],
      description:
        'Updates a resource file. Specify the `Content-Type` as `application/octet-stream` or `multipart/form-data`. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      operationId: 'apigee.organizations.environments.resourcefiles.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:orgenv/resourcefiles/:type/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsResourcefilesDeleteParams,
    query: V1Model.apigeeOrganizationsEnvironmentsResourcefilesDeleteQuery,
    response: { 200: 'GoogleCloudApigeeV1ResourceFile' },
    detail: {
      tags: ['organizations'],
      description:
        'Deletes a resource file. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      operationId: 'apigee.organizations.environments.resourcefiles.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/securityIncidents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsSecurityIncidentsListParams,
    query: V1Model.apigeeOrganizationsEnvironmentsSecurityIncidentsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListSecurityIncidentsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'ListSecurityIncidents lists all the security incident associated with the environment.',
      operationId: 'apigee.organizations.environments.securityIncidents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/securityProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSecurityProfilesListParams,
    query: V1Model.apigeeOrganizationsSecurityProfilesListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListSecurityProfilesResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'ListSecurityProfiles lists all the security profiles associated with the org including attached and unattached profiles.',
      operationId: 'apigee.organizations.securityProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/securityReports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsSecurityReportsListParams,
    query: V1Model.apigeeOrganizationsEnvironmentsSecurityReportsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListSecurityReportsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Return a list of Security Reports',
      operationId: 'apigee.organizations.environments.securityReports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/securityReports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsSecurityReportsCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsSecurityReportsCreateQuery,
    body: 'GoogleCloudApigeeV1SecurityReportQuery',
    response: { 200: 'GoogleCloudApigeeV1SecurityReport' },
    detail: {
      tags: ['organizations'],
      description:
        'Submit a report request to be processed in the background. If the submission succeeds, the API returns a 200 status and an ID that refer to the report request. In addition to the HTTP status 200, the `state` of "enqueued" means that the request succeeded.',
      operationId: 'apigee.organizations.environments.securityReports.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/sharedflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSharedflowsListParams,
    query: V1Model.apigeeOrganizationsSharedflowsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListSharedFlowsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists all shared flows in the organization.',
      operationId: 'apigee.organizations.sharedflows.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/sharedflows', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsSharedflowsCreateParams,
    query: V1Model.apigeeOrganizationsSharedflowsCreateQuery,
    body: 'GoogleApiHttpBody',
    response: { 200: 'GoogleCloudApigeeV1SharedFlowRevision' },
    detail: {
      tags: ['organizations'],
      description:
        'Uploads a ZIP-formatted shared flow configuration bundle to an organization. If the shared flow already exists, this creates a new revision of it. If the shared flow does not exist, this creates it. Once imported, the shared flow revision must be deployed before it can be accessed at runtime. The size limit of a shared flow bundle is 15 MB.',
      operationId: 'apigee.organizations.sharedflows.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:orgenv/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersSubscriptionsListParams,
    query: V1Model.apigeeOrganizationsDevelopersSubscriptionsListQuery,
    response: { 200: 'GoogleCloudApigeeV1ListDeveloperSubscriptionsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists all API product subscriptions for a developer.',
      operationId: 'apigee.organizations.developers.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/subscriptions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsDevelopersSubscriptionsCreateParams,
    query: V1Model.apigeeOrganizationsDevelopersSubscriptionsCreateQuery,
    body: 'GoogleCloudApigeeV1DeveloperSubscription',
    response: { 200: 'GoogleCloudApigeeV1DeveloperSubscription' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a subscription to an API product. ',
      operationId: 'apigee.organizations.developers.subscriptions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:orgenv/targetservers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.apigeeOrganizationsEnvironmentsTargetserversCreateParams,
    query: V1Model.apigeeOrganizationsEnvironmentsTargetserversCreateQuery,
    body: 'GoogleCloudApigeeV1TargetServer',
    response: { 200: 'GoogleCloudApigeeV1TargetServer' },
    detail: {
      tags: ['organizations'],
      description: 'Creates a TargetServer in the specified environment.',
      operationId: 'apigee.organizations.environments.targetservers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
