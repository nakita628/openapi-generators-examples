import { Elysia, t } from 'elysia'
import {
  AIGatewayKeyCreateRequestBodySchema,
  AIGatewayKeyCreateResponseSchema,
  AIGatewayKeyGetResponseSchema,
  AIGatewayKeyListResponseSchema,
  AIGatewayKeyOwnerListResponseSchema,
  AIGatewayKeyUpdateRequestBodySchema,
  AIGatewayKeyUpdateResponseSchema,
  AIGatewayModelListResponseSchema,
  AIGatewayProjectBudgetGetResponseSchema,
  AIGatewayProjectBudgetSetResponseSchema,
  AIGatewayUsageGetResponseSchema,
  CMKAccessCheckTriggerResponseSchema,
  CMKAccessorsListResponseSchema,
  CMKCreateRequestBodySchema,
  CMKCreateResponseSchema,
  CMKDeleteResponseSchema,
  CMKGetResponseSchema,
  CMKListResponseSchema,
  CMKServiceAssociationsListResponseSchema,
  CMKUpdateRequestBodySchema,
  CMKUpdateResponseSchema,
  ListProjectCloudsResponseSchema,
  ListProjectServiceTypesResponseSchema,
  ListProjectVpcPeeringConnectionTypesResponseSchema,
  MySQLServiceQueryStatisticsRequestBodySchema,
  MySQLServiceQueryStatisticsResponseSchema,
  PGServiceAvailableExtensionsResponseSchema,
  PGServiceQueryStatisticsDeprecatedResponseSchema,
  PGServiceQueryStatisticsRequestBodySchema,
  PGServiceQueryStatisticsResponseSchema,
  ProjectAlertsListResponseSchema,
  ProjectCreateRequestBodySchema,
  ProjectCreateResponseSchema,
  ProjectCreditsClaimResponseSchema,
  ProjectCreditsListResponseSchema,
  ProjectDeleteResponseSchema,
  ProjectGenerateSbomDownloadUrlResponseSchema,
  ProjectGetEventLogsResponseSchema,
  ProjectGetResponseSchema,
  ProjectGetServiceLogsRequestBodySchema,
  ProjectGetServiceLogsResponseSchema,
  ProjectInviteAcceptResponseSchema,
  ProjectInviteDeleteResponseSchema,
  ProjectInviteResponseSchema,
  ProjectInvoiceListResponseSchema,
  ProjectKmsGetCAResponseSchema,
  ProjectListResponseSchema,
  ProjectPrivatelinkAvailabilityListResponseSchema,
  ProjectServicePlanListResponseSchema,
  ProjectServicePlanPriceGetResponseSchema,
  ProjectServicePlanSpecsGetResponseSchema,
  ProjectServiceTagsListResponseSchema,
  ProjectServiceTagsReplaceRequestBodySchema,
  ProjectServiceTagsReplaceResponseSchema,
  ProjectServiceTagsUpdateRequestBodySchema,
  ProjectServiceTagsUpdateResponseSchema,
  ProjectServiceTypesGetResponseSchema,
  ProjectServiceTypesListResponseSchema,
  ProjectStaticIPAssociateRequestBodySchema,
  ProjectStaticIPAssociateResponseSchema,
  ProjectStaticIPAvailabilityListResponseSchema,
  ProjectStaticIPDissociateResponseSchema,
  ProjectStaticIPPatchRequestBodySchema,
  ProjectStaticIPPatchResponseSchema,
  ProjectTagsListResponseSchema,
  ProjectTagsReplaceRequestBodySchema,
  ProjectTagsReplaceResponseSchema,
  ProjectTagsUpdateRequestBodySchema,
  ProjectTagsUpdateResponseSchema,
  ProjectUpdateRequestBodySchema,
  ProjectUpdateResponseSchema,
  ProjectUserListResponseSchema,
  ProjectUserRemoveResponseSchema,
  ProjectUserUpdateResponseSchema,
  ServiceAlertsListResponseSchema,
  ServiceBackupToAnotherRegionReportRequestBodySchema,
  ServiceBackupToAnotherRegionReportResponseSchema,
  ServiceBackupsGetResponseSchema,
  ServiceCancelQueryRequestBodySchema,
  ServiceCancelQueryResponseSchema,
  ServiceClickHouseCurrentQueriesResponseSchema,
  ServiceClickHouseDatabaseCreateRequestBodySchema,
  ServiceClickHouseDatabaseCreateResponseSchema,
  ServiceClickHouseDatabaseDeleteResponseSchema,
  ServiceClickHouseDatabaseListResponseSchema,
  ServiceClickHousePasswordResetRequestBodySchema,
  ServiceClickHousePasswordResetResponseSchema,
  ServiceClickHouseQueryRequestBodySchema,
  ServiceClickHouseQueryResponseSchema,
  ServiceClickHouseQueryStatsResponseSchema,
  ServiceClickHouseRoleDeleteResponseSchema,
  ServiceClickHouseRoleListResponseSchema,
  ServiceClickHouseTieredStorageSummaryResponseSchema,
  ServiceClickHouseUserCreateRequestBodySchema,
  ServiceClickHouseUserCreateResponseSchema,
  ServiceClickHouseUserDeleteResponseSchema,
  ServiceClickHouseUserListResponseSchema,
  ServiceCreateRequestBodySchema,
  ServiceCreateResponseSchema,
  ServiceDataHubRotateInternalSecretsResponseSchema,
  ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema,
  ServiceDataHubRotateTokenServiceSecretsResponseSchema,
  ServiceDatabaseCreateRequestBodySchema,
  ServiceDatabaseCreateResponseSchema,
  ServiceDatabaseDeleteResponseSchema,
  ServiceDatabaseListResponseSchema,
  ServiceDeleteResponseSchema,
  ServiceEnableWritesResponseSchema,
  ServiceFlinkCancelApplicationDeploymentResponseSchema,
  ServiceFlinkCancelJarApplicationDeploymentResponseSchema,
  ServiceFlinkCreateApplicationDeploymentRequestBodySchema,
  ServiceFlinkCreateApplicationDeploymentResponseSchema,
  ServiceFlinkCreateApplicationRequestBodySchema,
  ServiceFlinkCreateApplicationResponseSchema,
  ServiceFlinkCreateApplicationVersionRequestBodySchema,
  ServiceFlinkCreateApplicationVersionResponseSchema,
  ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema,
  ServiceFlinkCreateJarApplicationDeploymentResponseSchema,
  ServiceFlinkCreateJarApplicationRequestBodySchema,
  ServiceFlinkCreateJarApplicationResponseSchema,
  ServiceFlinkCreateJarApplicationVersionResponseSchema,
  ServiceFlinkDeleteApplicationDeploymentResponseSchema,
  ServiceFlinkDeleteApplicationResponseSchema,
  ServiceFlinkDeleteApplicationVersionResponseSchema,
  ServiceFlinkDeleteJarApplicationDeploymentResponseSchema,
  ServiceFlinkDeleteJarApplicationResponseSchema,
  ServiceFlinkDeleteJarApplicationVersionResponseSchema,
  ServiceFlinkGetApplicationDeploymentResponseSchema,
  ServiceFlinkGetApplicationResponseSchema,
  ServiceFlinkGetApplicationVersionResponseSchema,
  ServiceFlinkGetJarApplicationDeploymentResponseSchema,
  ServiceFlinkGetJarApplicationResponseSchema,
  ServiceFlinkGetJarApplicationVersionResponseSchema,
  ServiceFlinkJobDetailsResponseSchema,
  ServiceFlinkJobsListResponseSchema,
  ServiceFlinkListApplicationDeploymentsResponseSchema,
  ServiceFlinkListApplicationsResponseSchema,
  ServiceFlinkListJarApplicationDeploymentsResponseSchema,
  ServiceFlinkListJarApplicationsResponseSchema,
  ServiceFlinkOverviewResponseSchema,
  ServiceFlinkStopApplicationDeploymentResponseSchema,
  ServiceFlinkStopJarApplicationDeploymentResponseSchema,
  ServiceFlinkUpdateApplicationRequestBodySchema,
  ServiceFlinkUpdateApplicationResponseSchema,
  ServiceFlinkUpdateJarApplicationRequestBodySchema,
  ServiceFlinkUpdateJarApplicationResponseSchema,
  ServiceFlinkValidateApplicationVersionRequestBodySchema,
  ServiceFlinkValidateApplicationVersionResponseSchema,
  ServiceGetMigrationStatusResponseSchema,
  ServiceGetResponseSchema,
  ServiceIntegrationCreateRequestBodySchema,
  ServiceIntegrationCreateResponseSchema,
  ServiceIntegrationDeleteResponseSchema,
  ServiceIntegrationEndpointCreateRequestBodySchema,
  ServiceIntegrationEndpointCreateResponseSchema,
  ServiceIntegrationEndpointDeleteResponseSchema,
  ServiceIntegrationEndpointGetResponseSchema,
  ServiceIntegrationEndpointListResponseSchema,
  ServiceIntegrationEndpointTypesResponseSchema,
  ServiceIntegrationEndpointUpdateRequestBodySchema,
  ServiceIntegrationEndpointUpdateResponseSchema,
  ServiceIntegrationGetResponseSchema,
  ServiceIntegrationListResponseSchema,
  ServiceIntegrationTypesResponseSchema,
  ServiceIntegrationUpdateRequestBodySchema,
  ServiceIntegrationUpdateResponseSchema,
  ServiceKafkaAclAddRequestBodySchema,
  ServiceKafkaAclAddResponseSchema,
  ServiceKafkaAclDeleteResponseSchema,
  ServiceKafkaAclListResponseSchema,
  ServiceKafkaConnectCreateConnectorRequestBodySchema,
  ServiceKafkaConnectCreateConnectorResponseSchema,
  ServiceKafkaConnectDeleteConnectorResponseSchema,
  ServiceKafkaConnectEditConnectorRequestBodySchema,
  ServiceKafkaConnectEditConnectorResponseSchema,
  ServiceKafkaConnectGetAvailableConnectorsResponseSchema,
  ServiceKafkaConnectGetConnectorConfigurationResponseSchema,
  ServiceKafkaConnectGetConnectorStatusResponseSchema,
  ServiceKafkaConnectListResponseSchema,
  ServiceKafkaConnectPauseConnectorResponseSchema,
  ServiceKafkaConnectRestartConnectorResponseSchema,
  ServiceKafkaConnectRestartConnectorTaskResponseSchema,
  ServiceKafkaConnectResumeConnectorResponseSchema,
  ServiceKafkaConnectStopConnectorResponseSchema,
  ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema,
  ServiceKafkaConnectValidateCustomPluginClassesResponseSchema,
  ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema,
  ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema,
  ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema,
  ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema,
  ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema,
  ServiceKafkaNativeAclAddRequestBodySchema,
  ServiceKafkaNativeAclAddResponseSchema,
  ServiceKafkaNativeAclDeleteResponseSchema,
  ServiceKafkaNativeAclGetResponseSchema,
  ServiceKafkaNativeAclListResponseSchema,
  ServiceKafkaQuotaCreateRequestBodySchema,
  ServiceKafkaQuotaCreateResponseSchema,
  ServiceKafkaQuotaDeleteResponseSchema,
  ServiceKafkaQuotaDescribeResponseSchema,
  ServiceKafkaQuotaListResponseSchema,
  ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema,
  ServiceKafkaTieredStorageStorageUsageTotalResponseSchema,
  ServiceKafkaTieredStorageSummaryResponseSchema,
  ServiceKafkaTopicCreateRequestBodySchema,
  ServiceKafkaTopicCreateResponseSchema,
  ServiceKafkaTopicDeleteResponseSchema,
  ServiceKafkaTopicGetResponseSchema,
  ServiceKafkaTopicListResponseSchema,
  ServiceKafkaTopicMessageListRequestBodySchema,
  ServiceKafkaTopicMessageListResponseSchema,
  ServiceKafkaTopicMessageProduceRequestBodySchema,
  ServiceKafkaTopicMessageProduceResponseSchema,
  ServiceKafkaTopicUpdateRequestBodySchema,
  ServiceKafkaTopicUpdateResponseSchema,
  ServiceListResponseSchema,
  ServiceMaintenanceStartResponseSchema,
  ServiceMetricsFetchRequestBodySchema,
  ServiceMetricsFetchResponseSchema,
  ServiceOpenSearchAclGetResponseSchema,
  ServiceOpenSearchAclSetRequestBodySchema,
  ServiceOpenSearchAclSetResponseSchema,
  ServiceOpenSearchAclUpdateRequestBodySchema,
  ServiceOpenSearchAclUpdateResponseSchema,
  ServiceOpenSearchIndexCloseMultipleRequestBodySchema,
  ServiceOpenSearchIndexCloseMultipleResponseSchema,
  ServiceOpenSearchIndexCloseResponseSchema,
  ServiceOpenSearchIndexDeleteResponseSchema,
  ServiceOpenSearchIndexListResponseSchema,
  ServiceOpenSearchIndexOpenMultipleRequestBodySchema,
  ServiceOpenSearchIndexOpenMultipleResponseSchema,
  ServiceOpenSearchIndexOpenResponseSchema,
  ServiceOpenSearchSecurityGetResponseSchema,
  ServiceOpenSearchSecurityResetRequestBodySchema,
  ServiceOpenSearchSecurityResetResponseSchema,
  ServiceOpenSearchSecuritySetRequestBodySchema,
  ServiceOpenSearchSecuritySetResponseSchema,
  ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema,
  ServiceOpensearchCustomRepoCreateSnapshotResponseSchema,
  ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema,
  ServiceOpensearchCustomRepoListSnapshotsResponseSchema,
  ServiceOpensearchCustomRepoNameVerifyResponseSchema,
  ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema,
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema,
  ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema,
  ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema,
  ServiceOpensearchCustomRepoShowSnapshotResponseSchema,
  ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema,
  ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema,
  ServiceOpensearchListCustomReposResponseSchema,
  ServiceOpensearchListRestorationsInProgressResponseSchema,
  ServiceOpensearchTieredStorageSummaryResponseSchema,
  ServicePGBouncerCreateRequestBodySchema,
  ServicePGBouncerCreateResponseSchema,
  ServicePGBouncerDeleteResponseSchema,
  ServicePGBouncerUpdateRequestBodySchema,
  ServicePGBouncerUpdateResponseSchema,
  ServicePrivatelinkAWSConnectionListResponseSchema,
  ServicePrivatelinkAWSCreateRequestBodySchema,
  ServicePrivatelinkAWSCreateResponseSchema,
  ServicePrivatelinkAWSDeleteResponseSchema,
  ServicePrivatelinkAWSGetResponseSchema,
  ServicePrivatelinkAWSUpdateRequestBodySchema,
  ServicePrivatelinkAWSUpdateResponseSchema,
  ServicePrivatelinkAzureConnectionApprovalResponseSchema,
  ServicePrivatelinkAzureConnectionListResponseSchema,
  ServicePrivatelinkAzureConnectionUpdateRequestBodySchema,
  ServicePrivatelinkAzureConnectionUpdateResponseSchema,
  ServicePrivatelinkAzureCreateRequestBodySchema,
  ServicePrivatelinkAzureCreateResponseSchema,
  ServicePrivatelinkAzureDeleteResponseSchema,
  ServicePrivatelinkAzureGetResponseSchema,
  ServicePrivatelinkAzureRefreshResponseSchema,
  ServicePrivatelinkAzureUpdateRequestBodySchema,
  ServicePrivatelinkAzureUpdateResponseSchema,
  ServicePrivatelinkGoogleConnectionCreateRequestBodySchema,
  ServicePrivatelinkGoogleConnectionCreateResponseSchema,
  ServicePrivatelinkGoogleConnectionListResponseSchema,
  ServicePrivatelinkGoogleCreateResponseSchema,
  ServicePrivatelinkGoogleDeleteResponseSchema,
  ServicePrivatelinkGoogleGetResponseSchema,
  ServicePrivatelinkGoogleRefreshResponseSchema,
  ServiceQueryActivityRequestBodySchema,
  ServiceQueryActivityResponseSchema,
  ServiceQueryStatisticsResetResponseSchema,
  ServiceSchemaRegistryAclAddRequestBodySchema,
  ServiceSchemaRegistryAclAddResponseSchema,
  ServiceSchemaRegistryAclDeleteResponseSchema,
  ServiceSchemaRegistryAclListResponseSchema,
  ServiceSchemaRegistryCompatibilityRequestBodySchema,
  ServiceSchemaRegistryCompatibilityResponseSchema,
  ServiceSchemaRegistryGlobalConfigGetResponseSchema,
  ServiceSchemaRegistryGlobalConfigPutRequestBodySchema,
  ServiceSchemaRegistryGlobalConfigPutResponseSchema,
  ServiceSchemaRegistrySchemaGetResponseSchema,
  ServiceSchemaRegistrySubjectConfigGetResponseSchema,
  ServiceSchemaRegistrySubjectConfigPutRequestBodySchema,
  ServiceSchemaRegistrySubjectConfigPutResponseSchema,
  ServiceSchemaRegistrySubjectDeleteResponseSchema,
  ServiceSchemaRegistrySubjectVersionDeleteResponseSchema,
  ServiceSchemaRegistrySubjectVersionGetResponseSchema,
  ServiceSchemaRegistrySubjectVersionPostRequestBodySchema,
  ServiceSchemaRegistrySubjectVersionPostResponseSchema,
  ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema,
  ServiceSchemaRegistrySubjectVersionsGetResponseSchema,
  ServiceSchemaRegistrySubjectsResponseSchema,
  ServiceServiceTypeUpdateRequestBodySchema,
  ServiceServiceTypeUpdateResponseSchema,
  ServiceTaskCreateRequestBodySchema,
  ServiceTaskCreateResponseSchema,
  ServiceTaskGetResponseSchema,
  ServiceThanosStorageSummaryResponseSchema,
  ServiceUpdateRequestBodySchema,
  ServiceUpdateResponseSchema,
  ServiceUserCreateRequestBodySchema,
  ServiceUserCreateResponseSchema,
  ServiceUserCredentialsModifyRequestBodySchema,
  ServiceUserCredentialsModifyResponseSchema,
  ServiceUserCredentialsResetResponseSchema,
  ServiceUserDeleteResponseSchema,
  ServiceUserGetResponseSchema,
  StaticIPCreateRequestBodySchema,
  StaticIPCreateResponseSchema,
  StaticIPDeleteResponseSchema,
  StaticIPListResponseSchema,
  UpgradePipelineStepValidateRequestBodySchema,
  VpcCreateRequestBodySchema,
  VpcCreateResponseSchema,
  VpcDeleteResponseSchema,
  VpcGetResponseSchema,
  VpcListResponseSchema,
  VpcPeeringConnectionCreateRequestBodySchema,
  VpcPeeringConnectionCreateResponseSchema,
  VpcPeeringConnectionDeleteResponseSchema,
  VpcPeeringConnectionUpdateRequestBodySchema,
  VpcPeeringConnectionUpdateResponseSchema,
  VpcPeeringConnectionWithRegionDeleteResponseSchema,
  VpcPeeringConnectionWithResourceGroupDeleteResponseSchema,
  VpcPeeringConnectionsRefreshResponseSchema,
} from '../../components/schemas'
import { ProjectModel } from './model'

export const project = new Elysia()
  .model({
    AIGatewayKeyCreateRequestBody: AIGatewayKeyCreateRequestBodySchema,
    AIGatewayKeyCreateResponse: AIGatewayKeyCreateResponseSchema,
    AIGatewayKeyGetResponse: AIGatewayKeyGetResponseSchema,
    AIGatewayKeyListResponse: AIGatewayKeyListResponseSchema,
    AIGatewayKeyOwnerListResponse: AIGatewayKeyOwnerListResponseSchema,
    AIGatewayKeyUpdateRequestBody: AIGatewayKeyUpdateRequestBodySchema,
    AIGatewayKeyUpdateResponse: AIGatewayKeyUpdateResponseSchema,
    AIGatewayModelListResponse: AIGatewayModelListResponseSchema,
    AIGatewayProjectBudgetGetResponse: AIGatewayProjectBudgetGetResponseSchema,
    AIGatewayProjectBudgetSetResponse: AIGatewayProjectBudgetSetResponseSchema,
    AIGatewayUsageGetResponse: AIGatewayUsageGetResponseSchema,
    CMKAccessCheckTriggerResponse: CMKAccessCheckTriggerResponseSchema,
    CMKAccessorsListResponse: CMKAccessorsListResponseSchema,
    CMKCreateRequestBody: CMKCreateRequestBodySchema,
    CMKCreateResponse: CMKCreateResponseSchema,
    CMKDeleteResponse: CMKDeleteResponseSchema,
    CMKGetResponse: CMKGetResponseSchema,
    CMKListResponse: CMKListResponseSchema,
    CMKServiceAssociationsListResponse: CMKServiceAssociationsListResponseSchema,
    CMKUpdateRequestBody: CMKUpdateRequestBodySchema,
    CMKUpdateResponse: CMKUpdateResponseSchema,
    ListProjectCloudsResponse: ListProjectCloudsResponseSchema,
    ListProjectServiceTypesResponse: ListProjectServiceTypesResponseSchema,
    ListProjectVpcPeeringConnectionTypesResponse:
      ListProjectVpcPeeringConnectionTypesResponseSchema,
    MySQLServiceQueryStatisticsRequestBody: MySQLServiceQueryStatisticsRequestBodySchema,
    MySQLServiceQueryStatisticsResponse: MySQLServiceQueryStatisticsResponseSchema,
    PGServiceAvailableExtensionsResponse: PGServiceAvailableExtensionsResponseSchema,
    PGServiceQueryStatisticsDeprecatedResponse: PGServiceQueryStatisticsDeprecatedResponseSchema,
    PGServiceQueryStatisticsRequestBody: PGServiceQueryStatisticsRequestBodySchema,
    PGServiceQueryStatisticsResponse: PGServiceQueryStatisticsResponseSchema,
    ProjectAlertsListResponse: ProjectAlertsListResponseSchema,
    ProjectCreateRequestBody: ProjectCreateRequestBodySchema,
    ProjectCreateResponse: ProjectCreateResponseSchema,
    ProjectCreditsClaimResponse: ProjectCreditsClaimResponseSchema,
    ProjectCreditsListResponse: ProjectCreditsListResponseSchema,
    ProjectDeleteResponse: ProjectDeleteResponseSchema,
    ProjectGenerateSbomDownloadUrlResponse: ProjectGenerateSbomDownloadUrlResponseSchema,
    ProjectGetEventLogsResponse: ProjectGetEventLogsResponseSchema,
    ProjectGetResponse: ProjectGetResponseSchema,
    ProjectGetServiceLogsRequestBody: ProjectGetServiceLogsRequestBodySchema,
    ProjectGetServiceLogsResponse: ProjectGetServiceLogsResponseSchema,
    ProjectInviteAcceptResponse: ProjectInviteAcceptResponseSchema,
    ProjectInviteDeleteResponse: ProjectInviteDeleteResponseSchema,
    ProjectInviteResponse: ProjectInviteResponseSchema,
    ProjectInvoiceListResponse: ProjectInvoiceListResponseSchema,
    ProjectKmsGetCAResponse: ProjectKmsGetCAResponseSchema,
    ProjectListResponse: ProjectListResponseSchema,
    ProjectPrivatelinkAvailabilityListResponse: ProjectPrivatelinkAvailabilityListResponseSchema,
    ProjectServicePlanListResponse: ProjectServicePlanListResponseSchema,
    ProjectServicePlanPriceGetResponse: ProjectServicePlanPriceGetResponseSchema,
    ProjectServicePlanSpecsGetResponse: ProjectServicePlanSpecsGetResponseSchema,
    ProjectServiceTagsListResponse: ProjectServiceTagsListResponseSchema,
    ProjectServiceTagsReplaceRequestBody: ProjectServiceTagsReplaceRequestBodySchema,
    ProjectServiceTagsReplaceResponse: ProjectServiceTagsReplaceResponseSchema,
    ProjectServiceTagsUpdateRequestBody: ProjectServiceTagsUpdateRequestBodySchema,
    ProjectServiceTagsUpdateResponse: ProjectServiceTagsUpdateResponseSchema,
    ProjectServiceTypesGetResponse: ProjectServiceTypesGetResponseSchema,
    ProjectServiceTypesListResponse: ProjectServiceTypesListResponseSchema,
    ProjectStaticIPAssociateRequestBody: ProjectStaticIPAssociateRequestBodySchema,
    ProjectStaticIPAssociateResponse: ProjectStaticIPAssociateResponseSchema,
    ProjectStaticIPAvailabilityListResponse: ProjectStaticIPAvailabilityListResponseSchema,
    ProjectStaticIPDissociateResponse: ProjectStaticIPDissociateResponseSchema,
    ProjectStaticIPPatchRequestBody: ProjectStaticIPPatchRequestBodySchema,
    ProjectStaticIPPatchResponse: ProjectStaticIPPatchResponseSchema,
    ProjectTagsListResponse: ProjectTagsListResponseSchema,
    ProjectTagsReplaceRequestBody: ProjectTagsReplaceRequestBodySchema,
    ProjectTagsReplaceResponse: ProjectTagsReplaceResponseSchema,
    ProjectTagsUpdateRequestBody: ProjectTagsUpdateRequestBodySchema,
    ProjectTagsUpdateResponse: ProjectTagsUpdateResponseSchema,
    ProjectUpdateRequestBody: ProjectUpdateRequestBodySchema,
    ProjectUpdateResponse: ProjectUpdateResponseSchema,
    ProjectUserListResponse: ProjectUserListResponseSchema,
    ProjectUserRemoveResponse: ProjectUserRemoveResponseSchema,
    ProjectUserUpdateResponse: ProjectUserUpdateResponseSchema,
    ServiceAlertsListResponse: ServiceAlertsListResponseSchema,
    ServiceBackupToAnotherRegionReportRequestBody:
      ServiceBackupToAnotherRegionReportRequestBodySchema,
    ServiceBackupToAnotherRegionReportResponse: ServiceBackupToAnotherRegionReportResponseSchema,
    ServiceBackupsGetResponse: ServiceBackupsGetResponseSchema,
    ServiceCancelQueryRequestBody: ServiceCancelQueryRequestBodySchema,
    ServiceCancelQueryResponse: ServiceCancelQueryResponseSchema,
    ServiceClickHouseCurrentQueriesResponse: ServiceClickHouseCurrentQueriesResponseSchema,
    ServiceClickHouseDatabaseCreateRequestBody: ServiceClickHouseDatabaseCreateRequestBodySchema,
    ServiceClickHouseDatabaseCreateResponse: ServiceClickHouseDatabaseCreateResponseSchema,
    ServiceClickHouseDatabaseDeleteResponse: ServiceClickHouseDatabaseDeleteResponseSchema,
    ServiceClickHouseDatabaseListResponse: ServiceClickHouseDatabaseListResponseSchema,
    ServiceClickHousePasswordResetRequestBody: ServiceClickHousePasswordResetRequestBodySchema,
    ServiceClickHousePasswordResetResponse: ServiceClickHousePasswordResetResponseSchema,
    ServiceClickHouseQueryRequestBody: ServiceClickHouseQueryRequestBodySchema,
    ServiceClickHouseQueryResponse: ServiceClickHouseQueryResponseSchema,
    ServiceClickHouseQueryStatsResponse: ServiceClickHouseQueryStatsResponseSchema,
    ServiceClickHouseRoleDeleteResponse: ServiceClickHouseRoleDeleteResponseSchema,
    ServiceClickHouseRoleListResponse: ServiceClickHouseRoleListResponseSchema,
    ServiceClickHouseTieredStorageSummaryResponse:
      ServiceClickHouseTieredStorageSummaryResponseSchema,
    ServiceClickHouseUserCreateRequestBody: ServiceClickHouseUserCreateRequestBodySchema,
    ServiceClickHouseUserCreateResponse: ServiceClickHouseUserCreateResponseSchema,
    ServiceClickHouseUserDeleteResponse: ServiceClickHouseUserDeleteResponseSchema,
    ServiceClickHouseUserListResponse: ServiceClickHouseUserListResponseSchema,
    ServiceCreateRequestBody: ServiceCreateRequestBodySchema,
    ServiceCreateResponse: ServiceCreateResponseSchema,
    ServiceDataHubRotateInternalSecretsResponse: ServiceDataHubRotateInternalSecretsResponseSchema,
    ServiceDataHubRotateSecretServiceEncryptionKeyResponse:
      ServiceDataHubRotateSecretServiceEncryptionKeyResponseSchema,
    ServiceDataHubRotateTokenServiceSecretsResponse:
      ServiceDataHubRotateTokenServiceSecretsResponseSchema,
    ServiceDatabaseCreateRequestBody: ServiceDatabaseCreateRequestBodySchema,
    ServiceDatabaseCreateResponse: ServiceDatabaseCreateResponseSchema,
    ServiceDatabaseDeleteResponse: ServiceDatabaseDeleteResponseSchema,
    ServiceDatabaseListResponse: ServiceDatabaseListResponseSchema,
    ServiceDeleteResponse: ServiceDeleteResponseSchema,
    ServiceEnableWritesResponse: ServiceEnableWritesResponseSchema,
    ServiceFlinkCancelApplicationDeploymentResponse:
      ServiceFlinkCancelApplicationDeploymentResponseSchema,
    ServiceFlinkCancelJarApplicationDeploymentResponse:
      ServiceFlinkCancelJarApplicationDeploymentResponseSchema,
    ServiceFlinkCreateApplicationDeploymentRequestBody:
      ServiceFlinkCreateApplicationDeploymentRequestBodySchema,
    ServiceFlinkCreateApplicationDeploymentResponse:
      ServiceFlinkCreateApplicationDeploymentResponseSchema,
    ServiceFlinkCreateApplicationRequestBody: ServiceFlinkCreateApplicationRequestBodySchema,
    ServiceFlinkCreateApplicationResponse: ServiceFlinkCreateApplicationResponseSchema,
    ServiceFlinkCreateApplicationVersionRequestBody:
      ServiceFlinkCreateApplicationVersionRequestBodySchema,
    ServiceFlinkCreateApplicationVersionResponse:
      ServiceFlinkCreateApplicationVersionResponseSchema,
    ServiceFlinkCreateJarApplicationDeploymentRequestBody:
      ServiceFlinkCreateJarApplicationDeploymentRequestBodySchema,
    ServiceFlinkCreateJarApplicationDeploymentResponse:
      ServiceFlinkCreateJarApplicationDeploymentResponseSchema,
    ServiceFlinkCreateJarApplicationRequestBody: ServiceFlinkCreateJarApplicationRequestBodySchema,
    ServiceFlinkCreateJarApplicationResponse: ServiceFlinkCreateJarApplicationResponseSchema,
    ServiceFlinkCreateJarApplicationVersionResponse:
      ServiceFlinkCreateJarApplicationVersionResponseSchema,
    ServiceFlinkDeleteApplicationDeploymentResponse:
      ServiceFlinkDeleteApplicationDeploymentResponseSchema,
    ServiceFlinkDeleteApplicationResponse: ServiceFlinkDeleteApplicationResponseSchema,
    ServiceFlinkDeleteApplicationVersionResponse:
      ServiceFlinkDeleteApplicationVersionResponseSchema,
    ServiceFlinkDeleteJarApplicationDeploymentResponse:
      ServiceFlinkDeleteJarApplicationDeploymentResponseSchema,
    ServiceFlinkDeleteJarApplicationResponse: ServiceFlinkDeleteJarApplicationResponseSchema,
    ServiceFlinkDeleteJarApplicationVersionResponse:
      ServiceFlinkDeleteJarApplicationVersionResponseSchema,
    ServiceFlinkGetApplicationDeploymentResponse:
      ServiceFlinkGetApplicationDeploymentResponseSchema,
    ServiceFlinkGetApplicationResponse: ServiceFlinkGetApplicationResponseSchema,
    ServiceFlinkGetApplicationVersionResponse: ServiceFlinkGetApplicationVersionResponseSchema,
    ServiceFlinkGetJarApplicationDeploymentResponse:
      ServiceFlinkGetJarApplicationDeploymentResponseSchema,
    ServiceFlinkGetJarApplicationResponse: ServiceFlinkGetJarApplicationResponseSchema,
    ServiceFlinkGetJarApplicationVersionResponse:
      ServiceFlinkGetJarApplicationVersionResponseSchema,
    ServiceFlinkJobDetailsResponse: ServiceFlinkJobDetailsResponseSchema,
    ServiceFlinkJobsListResponse: ServiceFlinkJobsListResponseSchema,
    ServiceFlinkListApplicationDeploymentsResponse:
      ServiceFlinkListApplicationDeploymentsResponseSchema,
    ServiceFlinkListApplicationsResponse: ServiceFlinkListApplicationsResponseSchema,
    ServiceFlinkListJarApplicationDeploymentsResponse:
      ServiceFlinkListJarApplicationDeploymentsResponseSchema,
    ServiceFlinkListJarApplicationsResponse: ServiceFlinkListJarApplicationsResponseSchema,
    ServiceFlinkOverviewResponse: ServiceFlinkOverviewResponseSchema,
    ServiceFlinkStopApplicationDeploymentResponse:
      ServiceFlinkStopApplicationDeploymentResponseSchema,
    ServiceFlinkStopJarApplicationDeploymentResponse:
      ServiceFlinkStopJarApplicationDeploymentResponseSchema,
    ServiceFlinkUpdateApplicationRequestBody: ServiceFlinkUpdateApplicationRequestBodySchema,
    ServiceFlinkUpdateApplicationResponse: ServiceFlinkUpdateApplicationResponseSchema,
    ServiceFlinkUpdateJarApplicationRequestBody: ServiceFlinkUpdateJarApplicationRequestBodySchema,
    ServiceFlinkUpdateJarApplicationResponse: ServiceFlinkUpdateJarApplicationResponseSchema,
    ServiceFlinkValidateApplicationVersionRequestBody:
      ServiceFlinkValidateApplicationVersionRequestBodySchema,
    ServiceFlinkValidateApplicationVersionResponse:
      ServiceFlinkValidateApplicationVersionResponseSchema,
    ServiceGetMigrationStatusResponse: ServiceGetMigrationStatusResponseSchema,
    ServiceGetResponse: ServiceGetResponseSchema,
    ServiceIntegrationCreateRequestBody: ServiceIntegrationCreateRequestBodySchema,
    ServiceIntegrationCreateResponse: ServiceIntegrationCreateResponseSchema,
    ServiceIntegrationDeleteResponse: ServiceIntegrationDeleteResponseSchema,
    ServiceIntegrationEndpointCreateRequestBody: ServiceIntegrationEndpointCreateRequestBodySchema,
    ServiceIntegrationEndpointCreateResponse: ServiceIntegrationEndpointCreateResponseSchema,
    ServiceIntegrationEndpointDeleteResponse: ServiceIntegrationEndpointDeleteResponseSchema,
    ServiceIntegrationEndpointGetResponse: ServiceIntegrationEndpointGetResponseSchema,
    ServiceIntegrationEndpointListResponse: ServiceIntegrationEndpointListResponseSchema,
    ServiceIntegrationEndpointTypesResponse: ServiceIntegrationEndpointTypesResponseSchema,
    ServiceIntegrationEndpointUpdateRequestBody: ServiceIntegrationEndpointUpdateRequestBodySchema,
    ServiceIntegrationEndpointUpdateResponse: ServiceIntegrationEndpointUpdateResponseSchema,
    ServiceIntegrationGetResponse: ServiceIntegrationGetResponseSchema,
    ServiceIntegrationListResponse: ServiceIntegrationListResponseSchema,
    ServiceIntegrationTypesResponse: ServiceIntegrationTypesResponseSchema,
    ServiceIntegrationUpdateRequestBody: ServiceIntegrationUpdateRequestBodySchema,
    ServiceIntegrationUpdateResponse: ServiceIntegrationUpdateResponseSchema,
    ServiceKafkaAclAddRequestBody: ServiceKafkaAclAddRequestBodySchema,
    ServiceKafkaAclAddResponse: ServiceKafkaAclAddResponseSchema,
    ServiceKafkaAclDeleteResponse: ServiceKafkaAclDeleteResponseSchema,
    ServiceKafkaAclListResponse: ServiceKafkaAclListResponseSchema,
    ServiceKafkaConnectCreateConnectorRequestBody:
      ServiceKafkaConnectCreateConnectorRequestBodySchema,
    ServiceKafkaConnectCreateConnectorResponse: ServiceKafkaConnectCreateConnectorResponseSchema,
    ServiceKafkaConnectDeleteConnectorResponse: ServiceKafkaConnectDeleteConnectorResponseSchema,
    ServiceKafkaConnectEditConnectorRequestBody: ServiceKafkaConnectEditConnectorRequestBodySchema,
    ServiceKafkaConnectEditConnectorResponse: ServiceKafkaConnectEditConnectorResponseSchema,
    ServiceKafkaConnectGetAvailableConnectorsResponse:
      ServiceKafkaConnectGetAvailableConnectorsResponseSchema,
    ServiceKafkaConnectGetConnectorConfigurationResponse:
      ServiceKafkaConnectGetConnectorConfigurationResponseSchema,
    ServiceKafkaConnectGetConnectorStatusResponse:
      ServiceKafkaConnectGetConnectorStatusResponseSchema,
    ServiceKafkaConnectListResponse: ServiceKafkaConnectListResponseSchema,
    ServiceKafkaConnectPauseConnectorResponse: ServiceKafkaConnectPauseConnectorResponseSchema,
    ServiceKafkaConnectRestartConnectorResponse: ServiceKafkaConnectRestartConnectorResponseSchema,
    ServiceKafkaConnectRestartConnectorTaskResponse:
      ServiceKafkaConnectRestartConnectorTaskResponseSchema,
    ServiceKafkaConnectResumeConnectorResponse: ServiceKafkaConnectResumeConnectorResponseSchema,
    ServiceKafkaConnectStopConnectorResponse: ServiceKafkaConnectStopConnectorResponseSchema,
    ServiceKafkaConnectValidateCustomPluginClassesRequestBody:
      ServiceKafkaConnectValidateCustomPluginClassesRequestBodySchema,
    ServiceKafkaConnectValidateCustomPluginClassesResponse:
      ServiceKafkaConnectValidateCustomPluginClassesResponseSchema,
    ServiceKafkaMirrorMakerCreateReplicationFlowRequestBody:
      ServiceKafkaMirrorMakerCreateReplicationFlowRequestBodySchema,
    ServiceKafkaMirrorMakerCreateReplicationFlowResponse:
      ServiceKafkaMirrorMakerCreateReplicationFlowResponseSchema,
    ServiceKafkaMirrorMakerDeleteReplicationFlowResponse:
      ServiceKafkaMirrorMakerDeleteReplicationFlowResponseSchema,
    ServiceKafkaMirrorMakerGetReplicationFlowResponse:
      ServiceKafkaMirrorMakerGetReplicationFlowResponseSchema,
    ServiceKafkaMirrorMakerGetReplicationFlowsResponse:
      ServiceKafkaMirrorMakerGetReplicationFlowsResponseSchema,
    ServiceKafkaMirrorMakerPatchReplicationFlowRequestBody:
      ServiceKafkaMirrorMakerPatchReplicationFlowRequestBodySchema,
    ServiceKafkaMirrorMakerPatchReplicationFlowResponse:
      ServiceKafkaMirrorMakerPatchReplicationFlowResponseSchema,
    ServiceKafkaNativeAclAddRequestBody: ServiceKafkaNativeAclAddRequestBodySchema,
    ServiceKafkaNativeAclAddResponse: ServiceKafkaNativeAclAddResponseSchema,
    ServiceKafkaNativeAclDeleteResponse: ServiceKafkaNativeAclDeleteResponseSchema,
    ServiceKafkaNativeAclGetResponse: ServiceKafkaNativeAclGetResponseSchema,
    ServiceKafkaNativeAclListResponse: ServiceKafkaNativeAclListResponseSchema,
    ServiceKafkaQuotaCreateRequestBody: ServiceKafkaQuotaCreateRequestBodySchema,
    ServiceKafkaQuotaCreateResponse: ServiceKafkaQuotaCreateResponseSchema,
    ServiceKafkaQuotaDeleteResponse: ServiceKafkaQuotaDeleteResponseSchema,
    ServiceKafkaQuotaDescribeResponse: ServiceKafkaQuotaDescribeResponseSchema,
    ServiceKafkaQuotaListResponse: ServiceKafkaQuotaListResponseSchema,
    ServiceKafkaTieredStorageStorageUsageByTopicResponse:
      ServiceKafkaTieredStorageStorageUsageByTopicResponseSchema,
    ServiceKafkaTieredStorageStorageUsageTotalResponse:
      ServiceKafkaTieredStorageStorageUsageTotalResponseSchema,
    ServiceKafkaTieredStorageSummaryResponse: ServiceKafkaTieredStorageSummaryResponseSchema,
    ServiceKafkaTopicCreateRequestBody: ServiceKafkaTopicCreateRequestBodySchema,
    ServiceKafkaTopicCreateResponse: ServiceKafkaTopicCreateResponseSchema,
    ServiceKafkaTopicDeleteResponse: ServiceKafkaTopicDeleteResponseSchema,
    ServiceKafkaTopicGetResponse: ServiceKafkaTopicGetResponseSchema,
    ServiceKafkaTopicListResponse: ServiceKafkaTopicListResponseSchema,
    ServiceKafkaTopicMessageListRequestBody: ServiceKafkaTopicMessageListRequestBodySchema,
    ServiceKafkaTopicMessageListResponse: ServiceKafkaTopicMessageListResponseSchema,
    ServiceKafkaTopicMessageProduceRequestBody: ServiceKafkaTopicMessageProduceRequestBodySchema,
    ServiceKafkaTopicMessageProduceResponse: ServiceKafkaTopicMessageProduceResponseSchema,
    ServiceKafkaTopicUpdateRequestBody: ServiceKafkaTopicUpdateRequestBodySchema,
    ServiceKafkaTopicUpdateResponse: ServiceKafkaTopicUpdateResponseSchema,
    ServiceListResponse: ServiceListResponseSchema,
    ServiceMaintenanceStartResponse: ServiceMaintenanceStartResponseSchema,
    ServiceMetricsFetchRequestBody: ServiceMetricsFetchRequestBodySchema,
    ServiceMetricsFetchResponse: ServiceMetricsFetchResponseSchema,
    ServiceOpenSearchAclGetResponse: ServiceOpenSearchAclGetResponseSchema,
    ServiceOpenSearchAclSetRequestBody: ServiceOpenSearchAclSetRequestBodySchema,
    ServiceOpenSearchAclSetResponse: ServiceOpenSearchAclSetResponseSchema,
    ServiceOpenSearchAclUpdateRequestBody: ServiceOpenSearchAclUpdateRequestBodySchema,
    ServiceOpenSearchAclUpdateResponse: ServiceOpenSearchAclUpdateResponseSchema,
    ServiceOpenSearchIndexCloseMultipleRequestBody:
      ServiceOpenSearchIndexCloseMultipleRequestBodySchema,
    ServiceOpenSearchIndexCloseMultipleResponse: ServiceOpenSearchIndexCloseMultipleResponseSchema,
    ServiceOpenSearchIndexCloseResponse: ServiceOpenSearchIndexCloseResponseSchema,
    ServiceOpenSearchIndexDeleteResponse: ServiceOpenSearchIndexDeleteResponseSchema,
    ServiceOpenSearchIndexListResponse: ServiceOpenSearchIndexListResponseSchema,
    ServiceOpenSearchIndexOpenMultipleRequestBody:
      ServiceOpenSearchIndexOpenMultipleRequestBodySchema,
    ServiceOpenSearchIndexOpenMultipleResponse: ServiceOpenSearchIndexOpenMultipleResponseSchema,
    ServiceOpenSearchIndexOpenResponse: ServiceOpenSearchIndexOpenResponseSchema,
    ServiceOpenSearchSecurityGetResponse: ServiceOpenSearchSecurityGetResponseSchema,
    ServiceOpenSearchSecurityResetRequestBody: ServiceOpenSearchSecurityResetRequestBodySchema,
    ServiceOpenSearchSecurityResetResponse: ServiceOpenSearchSecurityResetResponseSchema,
    ServiceOpenSearchSecuritySetRequestBody: ServiceOpenSearchSecuritySetRequestBodySchema,
    ServiceOpenSearchSecuritySetResponse: ServiceOpenSearchSecuritySetResponseSchema,
    ServiceOpensearchCustomRepoCreateSnapshotRequestBody:
      ServiceOpensearchCustomRepoCreateSnapshotRequestBodySchema,
    ServiceOpensearchCustomRepoCreateSnapshotResponse:
      ServiceOpensearchCustomRepoCreateSnapshotResponseSchema,
    ServiceOpensearchCustomRepoDeleteSnapshotResponse:
      ServiceOpensearchCustomRepoDeleteSnapshotResponseSchema,
    ServiceOpensearchCustomRepoListSnapshotsResponse:
      ServiceOpensearchCustomRepoListSnapshotsResponseSchema,
    ServiceOpensearchCustomRepoNameVerifyResponse:
      ServiceOpensearchCustomRepoNameVerifyResponseSchema,
    ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody:
      ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBodySchema,
    ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse:
      ServiceOpensearchCustomRepoRestoreSnapshotCheckResponseSchema,
    ServiceOpensearchCustomRepoRestoreSnapshotRequestBody:
      ServiceOpensearchCustomRepoRestoreSnapshotRequestBodySchema,
    ServiceOpensearchCustomRepoRestoreSnapshotResponse:
      ServiceOpensearchCustomRepoRestoreSnapshotResponseSchema,
    ServiceOpensearchCustomRepoShowSnapshotResponse:
      ServiceOpensearchCustomRepoShowSnapshotResponseSchema,
    ServiceOpensearchCustomRepoShowSnapshotStatusResponse:
      ServiceOpensearchCustomRepoShowSnapshotStatusResponseSchema,
    ServiceOpensearchCustomRepoSnapshotsInProgressResponse:
      ServiceOpensearchCustomRepoSnapshotsInProgressResponseSchema,
    ServiceOpensearchListCustomReposResponse: ServiceOpensearchListCustomReposResponseSchema,
    ServiceOpensearchListRestorationsInProgressResponse:
      ServiceOpensearchListRestorationsInProgressResponseSchema,
    ServiceOpensearchTieredStorageSummaryResponse:
      ServiceOpensearchTieredStorageSummaryResponseSchema,
    ServicePGBouncerCreateRequestBody: ServicePGBouncerCreateRequestBodySchema,
    ServicePGBouncerCreateResponse: ServicePGBouncerCreateResponseSchema,
    ServicePGBouncerDeleteResponse: ServicePGBouncerDeleteResponseSchema,
    ServicePGBouncerUpdateRequestBody: ServicePGBouncerUpdateRequestBodySchema,
    ServicePGBouncerUpdateResponse: ServicePGBouncerUpdateResponseSchema,
    ServicePrivatelinkAWSConnectionListResponse: ServicePrivatelinkAWSConnectionListResponseSchema,
    ServicePrivatelinkAWSCreateRequestBody: ServicePrivatelinkAWSCreateRequestBodySchema,
    ServicePrivatelinkAWSCreateResponse: ServicePrivatelinkAWSCreateResponseSchema,
    ServicePrivatelinkAWSDeleteResponse: ServicePrivatelinkAWSDeleteResponseSchema,
    ServicePrivatelinkAWSGetResponse: ServicePrivatelinkAWSGetResponseSchema,
    ServicePrivatelinkAWSUpdateRequestBody: ServicePrivatelinkAWSUpdateRequestBodySchema,
    ServicePrivatelinkAWSUpdateResponse: ServicePrivatelinkAWSUpdateResponseSchema,
    ServicePrivatelinkAzureConnectionApprovalResponse:
      ServicePrivatelinkAzureConnectionApprovalResponseSchema,
    ServicePrivatelinkAzureConnectionListResponse:
      ServicePrivatelinkAzureConnectionListResponseSchema,
    ServicePrivatelinkAzureConnectionUpdateRequestBody:
      ServicePrivatelinkAzureConnectionUpdateRequestBodySchema,
    ServicePrivatelinkAzureConnectionUpdateResponse:
      ServicePrivatelinkAzureConnectionUpdateResponseSchema,
    ServicePrivatelinkAzureCreateRequestBody: ServicePrivatelinkAzureCreateRequestBodySchema,
    ServicePrivatelinkAzureCreateResponse: ServicePrivatelinkAzureCreateResponseSchema,
    ServicePrivatelinkAzureDeleteResponse: ServicePrivatelinkAzureDeleteResponseSchema,
    ServicePrivatelinkAzureGetResponse: ServicePrivatelinkAzureGetResponseSchema,
    ServicePrivatelinkAzureRefreshResponse: ServicePrivatelinkAzureRefreshResponseSchema,
    ServicePrivatelinkAzureUpdateRequestBody: ServicePrivatelinkAzureUpdateRequestBodySchema,
    ServicePrivatelinkAzureUpdateResponse: ServicePrivatelinkAzureUpdateResponseSchema,
    ServicePrivatelinkGoogleConnectionCreateRequestBody:
      ServicePrivatelinkGoogleConnectionCreateRequestBodySchema,
    ServicePrivatelinkGoogleConnectionCreateResponse:
      ServicePrivatelinkGoogleConnectionCreateResponseSchema,
    ServicePrivatelinkGoogleConnectionListResponse:
      ServicePrivatelinkGoogleConnectionListResponseSchema,
    ServicePrivatelinkGoogleCreateResponse: ServicePrivatelinkGoogleCreateResponseSchema,
    ServicePrivatelinkGoogleDeleteResponse: ServicePrivatelinkGoogleDeleteResponseSchema,
    ServicePrivatelinkGoogleGetResponse: ServicePrivatelinkGoogleGetResponseSchema,
    ServicePrivatelinkGoogleRefreshResponse: ServicePrivatelinkGoogleRefreshResponseSchema,
    ServiceQueryActivityRequestBody: ServiceQueryActivityRequestBodySchema,
    ServiceQueryActivityResponse: ServiceQueryActivityResponseSchema,
    ServiceQueryStatisticsResetResponse: ServiceQueryStatisticsResetResponseSchema,
    ServiceSchemaRegistryAclAddRequestBody: ServiceSchemaRegistryAclAddRequestBodySchema,
    ServiceSchemaRegistryAclAddResponse: ServiceSchemaRegistryAclAddResponseSchema,
    ServiceSchemaRegistryAclDeleteResponse: ServiceSchemaRegistryAclDeleteResponseSchema,
    ServiceSchemaRegistryAclListResponse: ServiceSchemaRegistryAclListResponseSchema,
    ServiceSchemaRegistryCompatibilityRequestBody:
      ServiceSchemaRegistryCompatibilityRequestBodySchema,
    ServiceSchemaRegistryCompatibilityResponse: ServiceSchemaRegistryCompatibilityResponseSchema,
    ServiceSchemaRegistryGlobalConfigGetResponse:
      ServiceSchemaRegistryGlobalConfigGetResponseSchema,
    ServiceSchemaRegistryGlobalConfigPutRequestBody:
      ServiceSchemaRegistryGlobalConfigPutRequestBodySchema,
    ServiceSchemaRegistryGlobalConfigPutResponse:
      ServiceSchemaRegistryGlobalConfigPutResponseSchema,
    ServiceSchemaRegistrySchemaGetResponse: ServiceSchemaRegistrySchemaGetResponseSchema,
    ServiceSchemaRegistrySubjectConfigGetResponse:
      ServiceSchemaRegistrySubjectConfigGetResponseSchema,
    ServiceSchemaRegistrySubjectConfigPutRequestBody:
      ServiceSchemaRegistrySubjectConfigPutRequestBodySchema,
    ServiceSchemaRegistrySubjectConfigPutResponse:
      ServiceSchemaRegistrySubjectConfigPutResponseSchema,
    ServiceSchemaRegistrySubjectDeleteResponse: ServiceSchemaRegistrySubjectDeleteResponseSchema,
    ServiceSchemaRegistrySubjectVersionDeleteResponse:
      ServiceSchemaRegistrySubjectVersionDeleteResponseSchema,
    ServiceSchemaRegistrySubjectVersionGetResponse:
      ServiceSchemaRegistrySubjectVersionGetResponseSchema,
    ServiceSchemaRegistrySubjectVersionPostRequestBody:
      ServiceSchemaRegistrySubjectVersionPostRequestBodySchema,
    ServiceSchemaRegistrySubjectVersionPostResponse:
      ServiceSchemaRegistrySubjectVersionPostResponseSchema,
    ServiceSchemaRegistrySubjectVersionSchemaGetResponse:
      ServiceSchemaRegistrySubjectVersionSchemaGetResponseSchema,
    ServiceSchemaRegistrySubjectVersionsGetResponse:
      ServiceSchemaRegistrySubjectVersionsGetResponseSchema,
    ServiceSchemaRegistrySubjectsResponse: ServiceSchemaRegistrySubjectsResponseSchema,
    ServiceServiceTypeUpdateRequestBody: ServiceServiceTypeUpdateRequestBodySchema,
    ServiceServiceTypeUpdateResponse: ServiceServiceTypeUpdateResponseSchema,
    ServiceTaskCreateRequestBody: ServiceTaskCreateRequestBodySchema,
    ServiceTaskCreateResponse: ServiceTaskCreateResponseSchema,
    ServiceTaskGetResponse: ServiceTaskGetResponseSchema,
    ServiceThanosStorageSummaryResponse: ServiceThanosStorageSummaryResponseSchema,
    ServiceUpdateRequestBody: ServiceUpdateRequestBodySchema,
    ServiceUpdateResponse: ServiceUpdateResponseSchema,
    ServiceUserCreateRequestBody: ServiceUserCreateRequestBodySchema,
    ServiceUserCreateResponse: ServiceUserCreateResponseSchema,
    ServiceUserCredentialsModifyRequestBody: ServiceUserCredentialsModifyRequestBodySchema,
    ServiceUserCredentialsModifyResponse: ServiceUserCredentialsModifyResponseSchema,
    ServiceUserCredentialsResetResponse: ServiceUserCredentialsResetResponseSchema,
    ServiceUserDeleteResponse: ServiceUserDeleteResponseSchema,
    ServiceUserGetResponse: ServiceUserGetResponseSchema,
    StaticIPCreateRequestBody: StaticIPCreateRequestBodySchema,
    StaticIPCreateResponse: StaticIPCreateResponseSchema,
    StaticIPDeleteResponse: StaticIPDeleteResponseSchema,
    StaticIPListResponse: StaticIPListResponseSchema,
    UpgradePipelineStepValidateRequestBody: UpgradePipelineStepValidateRequestBodySchema,
    VpcCreateRequestBody: VpcCreateRequestBodySchema,
    VpcCreateResponse: VpcCreateResponseSchema,
    VpcDeleteResponse: VpcDeleteResponseSchema,
    VpcGetResponse: VpcGetResponseSchema,
    VpcListResponse: VpcListResponseSchema,
    VpcPeeringConnectionCreateRequestBody: VpcPeeringConnectionCreateRequestBodySchema,
    VpcPeeringConnectionCreateResponse: VpcPeeringConnectionCreateResponseSchema,
    VpcPeeringConnectionDeleteResponse: VpcPeeringConnectionDeleteResponseSchema,
    VpcPeeringConnectionUpdateRequestBody: VpcPeeringConnectionUpdateRequestBodySchema,
    VpcPeeringConnectionUpdateResponse: VpcPeeringConnectionUpdateResponseSchema,
    VpcPeeringConnectionWithRegionDeleteResponse:
      VpcPeeringConnectionWithRegionDeleteResponseSchema,
    VpcPeeringConnectionWithResourceGroupDeleteResponse:
      VpcPeeringConnectionWithResourceGroupDeleteResponseSchema,
    VpcPeeringConnectionsRefreshResponse: VpcPeeringConnectionsRefreshResponseSchema,
  })
  .get('/project/:project/ai-gateway/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayKeyListParams,
    query: ProjectModel.AIGatewayKeyListQuery,
    response: {
      200: 'AIGatewayKeyListResponse',
      400: ProjectModel.AIGatewayKeyListResponse400,
      403: ProjectModel.AIGatewayKeyListResponse403,
      503: ProjectModel.AIGatewayKeyListResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'List the AI Gateway keys of a project',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Expired keys are not listed, unless <code>include_expired</code> is set. Revoked keys are not listed, unless <code>include_revoked</code> is set. Keys are listed newest first and one page at a time; follow <code>next</code> until it comes back null to read the whole list. With an owner-type filter, a page may be empty while <code>next</code> is set; keep following that cursor.</p>",
      operationId: 'AIGatewayKeyList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project/:project/ai-gateway/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayKeyCreateParams,
    body: 'AIGatewayKeyCreateRequestBody',
    response: {
      200: 'AIGatewayKeyCreateResponse',
      400: ProjectModel.AIGatewayKeyCreateResponse400,
      403: ProjectModel.AIGatewayKeyCreateResponse403,
      409: ProjectModel.AIGatewayKeyCreateResponse409,
      503: ProjectModel.AIGatewayKeyCreateResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Create an AI Gateway key',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The key value is returned only by this call and cannot be read back later.</p>",
      operationId: 'AIGatewayKeyCreate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/ai-gateway/keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayKeyGetParams,
    response: {
      200: 'AIGatewayKeyGetResponse',
      403: ProjectModel.AIGatewayKeyGetResponse403,
      404: ProjectModel.AIGatewayKeyGetResponse404,
      503: ProjectModel.AIGatewayKeyGetResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Get the AI Gateway key of a project',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Get key by id.</p>",
      operationId: 'AIGatewayKeyGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .delete('/project/:project/ai-gateway/keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayKeyRevokeParams,
    response: {
      204: t.Void(),
      403: ProjectModel.AIGatewayKeyRevokeResponse403,
      404: ProjectModel.AIGatewayKeyRevokeResponse404,
      409: ProjectModel.AIGatewayKeyRevokeResponse409,
      503: ProjectModel.AIGatewayKeyRevokeResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Revoke an AI Gateway key',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The key stops working immediately, but its ID stays resolvable so that recorded AI Gateway usage can still be attributed.</p>",
      operationId: 'AIGatewayKeyRevoke',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .patch('/project/:project/ai-gateway/keys/:key_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayKeyUpdateParams,
    body: 'AIGatewayKeyUpdateRequestBody',
    response: {
      200: 'AIGatewayKeyUpdateResponse',
      400: ProjectModel.AIGatewayKeyUpdateResponse400,
      403: ProjectModel.AIGatewayKeyUpdateResponse403,
      404: ProjectModel.AIGatewayKeyUpdateResponse404,
      409: ProjectModel.AIGatewayKeyUpdateResponse409,
      503: ProjectModel.AIGatewayKeyUpdateResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Update an AI Gateway key',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Only the name, description, owner and budget can be changed, and only while the key is usable. A key's expiry time cannot be extended; mint a new key instead. Only project or organization administrators may supply an owner field. Owners require an active account, active organization membership and effective access to this project. Usage attribution can retain the former owner until a cached key verdict expires; the delay depends on the frontend cache configuration. A successful assignment confirms eligibility, while refusals hide its reason.</p>",
      operationId: 'AIGatewayKeyUpdate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/ai-gateway/key-owners', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayKeyOwnerListParams,
    query: ProjectModel.AIGatewayKeyOwnerListQuery,
    response: {
      200: 'AIGatewayKeyOwnerListResponse',
      400: ProjectModel.AIGatewayKeyOwnerListResponse400,
      403: ProjectModel.AIGatewayKeyOwnerListResponse403,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'List eligible AI Gateway key owners',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Active organization members with effective project access. Only project and organization administrators may select an owner other than themselves.</p>",
      operationId: 'AIGatewayKeyOwnerList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/ai-gateway/models', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayModelListParams,
    response: {
      200: 'AIGatewayModelListResponse',
      403: ProjectModel.AIGatewayModelListResponse403,
      503: ProjectModel.AIGatewayModelListResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'List the models the AI Gateway serves',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The catalogue of the AI Gateway management API, relayed as it lists it. Prices are in US dollars per million tokens. A featured model is meant to be shown ahead of the rest.</p>",
      operationId: 'AIGatewayModelList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/ai-gateway/budget', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayProjectBudgetGetParams,
    response: {
      200: 'AIGatewayProjectBudgetGetResponse',
      403: ProjectModel.AIGatewayProjectBudgetGetResponse403,
      503: ProjectModel.AIGatewayProjectBudgetGetResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Get the AI Gateway budget of a project',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>The project's daily and monthly caps, and what it has spent in the current UTC day and month.</p>",
      operationId: 'AIGatewayProjectBudgetGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .put('/project/:project/ai-gateway/budget', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayProjectBudgetSetParams,
    response: {
      200: 'AIGatewayProjectBudgetSetResponse',
      400: ProjectModel.AIGatewayProjectBudgetSetResponse400,
      403: ProjectModel.AIGatewayProjectBudgetSetResponse403,
      409: ProjectModel.AIGatewayProjectBudgetSetResponse409,
      503: ProjectModel.AIGatewayProjectBudgetSetResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary: 'Set the AI Gateway budget of a project',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Only an organization admin sets a project's caps, and only once the organization's budgets are set up. A period left out stays as it is. Each period is <code>inherit</code> (uses the default project budget), <code>unlimited</code> (exempts the project from the default), or <code>limit</code> (an exception that a lower default does not reduce, where 0 refuses every request). Both periods inheriting drop the project's own budget.</p>",
      operationId: 'AIGatewayProjectBudgetSet',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/ai-gateway/usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.AIGatewayUsageGetParams,
    query: ProjectModel.AIGatewayUsageGetQuery,
    response: {
      200: 'AIGatewayUsageGetResponse',
      400: ProjectModel.AIGatewayUsageGetResponse400,
      403: ProjectModel.AIGatewayUsageGetResponse403,
      404: ProjectModel.AIGatewayUsageGetResponse404,
      503: ProjectModel.AIGatewayUsageGetResponse503,
    },
    detail: {
      tags: ['AIGateway'],
      summary:
        'Get how many tokens a project has spent on the AI Gateway, per key, minute, hour or day, and model',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>A row with no <code>key_id</code> is the whole project's usage for that time bucket and model, and is reported only when no <code>key_id</code> is asked for. A bucket nothing was spent on is left out rather than reported as zeroes. Both ends of the range must fall on a UTC minute. A bucket that the range cuts holds only the usage inside the range. A range on whole UTC hours at hour or day granularity is read from the hourly totals, which keep the whole history but take up to about 15 minutes to show recent usage. Any other range is read from the requests themselves, which are up to date but kept for 3 months only. The cost is an estimate at the rates the catalogue lists now, not what was charged at the time: the input outside the prompt cache, the tokens read from and written to it, and the output, each at a rate of its own. A model the catalogue no longer lists keeps its usage and is reported with no cost at all. Token totals keep the counts the provider reported. <code>usage_unknown_request_count</code> counts requests missing provider counts, and <code>usage_unknown</code> lists the affected fields with their request counts. Their estimated cost can be incomplete. <code>usage_unchecked_request_count</code> counts records stored before completeness tracking or with unreadable completeness data. Older history is not checked retrospectively.</p>",
      operationId: 'AIGatewayUsageGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/clouds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ListProjectCloudsParams,
    query: ProjectModel.ListProjectCloudsQuery,
    response: { 200: 'ListProjectCloudsResponse' },
    detail: {
      tags: ['Cloud_platforms'],
      summary: 'List cloud platforms for a project',
      description: '<p>Returns a list of cloud platforms available for a project.</p>',
      operationId: 'ListProjectClouds',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/vpc-peering-connection-types', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ListProjectVpcPeeringConnectionTypesParams,
    response: { 200: 'ListProjectVpcPeeringConnectionTypesResponse' },
    detail: {
      tags: ['Project'],
      summary: 'List VPC peering connection types for a project',
      operationId: 'ListProjectVpcPeeringConnectionTypes',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/alerts', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectAlertsListParams,
    response: { 200: 'ProjectAlertsListResponse' },
    detail: {
      tags: ['Project'],
      summary: 'List active alerts for a project',
      operationId: 'ProjectAlertsList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ProjectListResponse' },
    detail: {
      tags: ['Project'],
      summary: 'List projects',
      description:
        '<p>The API endpoint /v1/project is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
      operationId: 'ProjectList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectCreateRequestBody',
    response: { 200: 'ProjectCreateResponse', 409: ProjectModel.ProjectCreateResponse409 },
    detail: {
      tags: ['Project'],
      summary: 'Create a project',
      description:
        '<p>Setting billing details (billing emails, address, company, VAT ID, currency, extra text, payment card) requires the organization billing permission (organization:billing:write or role:organization:admin). The response omits billing data for callers without it.</p><p>The API endpoint /v1/project is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
      operationId: 'ProjectCreate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectGetParams,
    response: { 200: 'ProjectGetResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Get project details',
      description:
        '<p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
      operationId: 'ProjectGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .put('/project/:project', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectUpdateParams,
    body: 'ProjectUpdateRequestBody',
    response: { 200: 'ProjectUpdateResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Update project',
      description:
        '<p>Changing billing details (billing emails, address, company, VAT ID, currency, extra text, payment card) requires the organization billing permission (organization:billing:write or role:organization:admin). The response omits billing data for callers without it.</p><p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
      operationId: 'ProjectUpdate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .delete('/project/:project', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectDeleteParams,
    response: { 200: 'ProjectDeleteResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Delete project',
      description:
        '<p>The API endpoint /v1/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2027-01-31.</p>',
      operationId: 'ProjectDelete',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/download-sbom/:file_format/:download_cookie', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectDownloadSBOMReportParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Project'],
      summary: 'Download SBOM report',
      operationId: 'ProjectDownloadSBOMReport',
    },
  })
  .get('/project/:project/generate-sbom-download-url/:file_format', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectGenerateSbomDownloadUrlParams,
    response: { 200: 'ProjectGenerateSbomDownloadUrlResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Generate SBOM for project',
      operationId: 'ProjectGenerateSbomDownloadUrl',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectGetEventLogsParams,
    response: { 200: 'ProjectGetEventLogsResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Get project event log entries',
      operationId: 'ProjectGetEventLogs',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project/:project/invite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectInviteParams,
    response: { 200: 'ProjectInviteResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Send project membership invitation',
      description:
        '<p>The API endpoint /v1/project/{project}/invite is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-07-21.</p>',
      operationId: 'ProjectInvite',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .post('/project/:project/invite/:invite_verification_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectInviteAcceptParams,
    response: { 200: 'ProjectInviteAcceptResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Confirm project invite',
      description:
        '<p>The API endpoint /v1/project/{project}/invite/{invite_verification_code} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/weblink/{invite_verification_code} instead. It will be removed on 2026-07-21.</p>',
      operationId: 'ProjectInviteAccept',
    },
  })
  .delete('/project/:project/invite/:invite_verification_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectInviteDeleteParams,
    response: { 200: 'ProjectInviteDeleteResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Delete an invitation to a project',
      description:
        '<p>The API endpoint /v1/project/{project}/invite/{invited_email} is deprecated and will be removed on 2026-04-21.</p>',
      operationId: 'ProjectInviteDelete',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/privatelink-availability', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectPrivatelinkAvailabilityListParams,
    response: { 200: 'ProjectPrivatelinkAvailabilityListResponse' },
    detail: {
      tags: ['Project'],
      summary: 'List Privatelink cloud availability and prices for a project',
      operationId: 'ProjectPrivatelinkAvailabilityList',
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    },
  })
  .get('/project/:project/service-types/:service_type/plans', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectServicePlanListParams,
    response: { 200: 'ProjectServicePlanListResponse' },
    detail: {
      tags: ['Project'],
      summary: 'List service plans',
      description: '<p>Returns a list of the plans available for a service type.</p>',
      operationId: 'ProjectServicePlanList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get(
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ProjectServicePlanPriceGetParams,
      response: { 200: 'ProjectServicePlanPriceGetResponse' },
      detail: {
        tags: ['Project'],
        summary: 'Get plan pricing',
        description: '<p>Returns pricing information for a service plan.</p>',
        operationId: 'ProjectServicePlanPriceGet',
        security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
      },
    },
  )
  .get('/project/:project/service-types/:service_type/plans/:service_plan', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectServicePlanSpecsGetParams,
    response: { 200: 'ProjectServicePlanSpecsGetResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Get service plan details',
      description:
        '<p>Returns information about a plan for a service type such as the disk storage and backup configuration.</p>',
      operationId: 'ProjectServicePlanSpecsGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/service-types/:service_type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectServiceTypesGetParams,
    response: { 200: 'ProjectServiceTypesGetResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Get service type details',
      description: '<p>Returns the configuration options for a service type.</p>',
      operationId: 'ProjectServiceTypesGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/service-types', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectServiceTypesListParams,
    response: { 200: 'ProjectServiceTypesListResponse' },
    detail: {
      tags: ['Project'],
      summary: 'List service types',
      description:
        '<p>Returns a list of all available service types and their configuration options.</p>',
      operationId: 'ProjectServiceTypesList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectTagsListParams,
    response: { 200: 'ProjectTagsListResponse' },
    detail: {
      tags: ['Project'],
      summary: 'List all tags attached to this project',
      operationId: 'ProjectTagsList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .put('/project/:project/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectTagsReplaceParams,
    body: 'ProjectTagsReplaceRequestBody',
    response: { 200: 'ProjectTagsReplaceResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Replace all project tags with a new set of tags, deleting old ones',
      operationId: 'ProjectTagsReplace',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .patch('/project/:project/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectTagsUpdateParams,
    body: 'ProjectTagsUpdateRequestBody',
    response: { 200: 'ProjectTagsUpdateResponse' },
    detail: {
      tags: ['Project'],
      summary:
        "Update one or more tags, creating ones that don't exist, and deleting ones given NULL value",
      operationId: 'ProjectTagsUpdate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectUserListParams,
    response: { 200: 'ProjectUserListResponse' },
    detail: {
      tags: ['Project'],
      summary:
        'List users with access to the project. May contain same user multiple times if they belong to multiple teams associated to the project',
      description:
        '<p>The API endpoint /v1/project/{project}/users is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
      operationId: 'ProjectUserList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .put('/project/:project/user/:user_email', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectUserUpdateParams,
    response: { 200: 'ProjectUserUpdateResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Update a project user',
      description:
        '<p>The API endpoint /v1/project/{project}/user/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
      operationId: 'ProjectUserUpdate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .delete('/project/:project/user/:user_email', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectUserRemoveParams,
    response: { 200: 'ProjectUserRemoveResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Remove user from the project',
      description:
        '<p>The API endpoint /v1/project/{project}/user/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-07-21.</p>',
      operationId: 'ProjectUserRemove',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/vpcs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.VpcListParams,
    response: { 200: 'VpcListResponse' },
    detail: {
      tags: ['Project'],
      summary: 'List VPCs for a project',
      operationId: 'VpcList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project/:project/vpcs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.VpcCreateParams,
    body: 'VpcCreateRequestBody',
    response: { 200: 'VpcCreateResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Create a VPC in a cloud for the project',
      operationId: 'VpcCreate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/vpcs/:project_vpc_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.VpcGetParams,
    response: { 200: 'VpcGetResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Get VPC information',
      operationId: 'VpcGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .delete('/project/:project/vpcs/:project_vpc_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.VpcDeleteParams,
    response: { 200: 'VpcDeleteResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Delete a project VPC',
      operationId: 'VpcDelete',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .post('/project/:project/vpcs/:project_vpc_id/peering-connections', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.VpcPeeringConnectionCreateParams,
    body: 'VpcPeeringConnectionCreateRequestBody',
    response: { 200: 'VpcPeeringConnectionCreateResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Create a peering connection for a project VPC',
      operationId: 'VpcPeeringConnectionCreate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.VpcPeeringConnectionDeleteParams,
      response: { 200: 'VpcPeeringConnectionDeleteResponse' },
      detail: {
        tags: ['Project'],
        summary: 'Delete a peering connection for a project VPC',
        operationId: 'VpcPeeringConnectionDelete',
        security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
      },
    },
  )
  .put('/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.VpcPeeringConnectionUpdateParams,
    body: 'VpcPeeringConnectionUpdateRequestBody',
    response: { 200: 'VpcPeeringConnectionUpdateResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Update user-defined peer network CIDRs for a project VPC',
      operationId: 'VpcPeeringConnectionUpdate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.VpcPeeringConnectionWithRegionDeleteParams,
      response: { 200: 'VpcPeeringConnectionWithRegionDeleteResponse' },
      detail: {
        tags: ['Project'],
        summary: 'Delete a peering connection for a project VPC',
        operationId: 'VpcPeeringConnectionWithRegionDelete',
        security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.VpcPeeringConnectionWithResourceGroupDeleteParams,
      response: { 200: 'VpcPeeringConnectionWithResourceGroupDeleteResponse' },
      detail: {
        tags: ['Project'],
        summary: 'Delete a peering connection for a project VPC',
        operationId: 'VpcPeeringConnectionWithResourceGroupDelete',
        security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
      },
    },
  )
  .post('/project/:project/vpcs/:project_vpc_id/peering-connections/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.VpcPeeringConnectionsRefreshParams,
    response: { 200: 'VpcPeeringConnectionsRefreshResponse' },
    detail: {
      tags: ['Project'],
      summary: 'Check if the state of peering connections in the cloud has changed',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>\n\n<p>Triggers an asynchronous refresh of the peering connection states for a project VPC. Checks the state of the peering connections in the cloud provider and updates them in Aiven. To confirm the refresh has completed, retrieve the project VPC using <code>GET /project/{project}/vpcs/{project_vpc_id}</code> and check that the <code>pending_build_only_peering_connections</code> field has returned to <code>null</code>.</p>",
      operationId: 'VpcPeeringConnectionsRefresh',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectCreditsListParams,
    response: {
      200: 'ProjectCreditsListResponse',
      410: ProjectModel.ProjectCreditsListResponse410,
    },
    detail: {
      tags: ['Project_Billing'],
      summary: 'List credits available to the project',
      description:
        '<p>List all credits available to the project. Credits are assigned at the billing group.</p><p>The API endpoint /v1/project/{project}/credits is deprecated. Use https://api.aiven.io/v1/billing-group/{billing_group_id}/credits instead. It will be removed on 2026-08-15.</p>',
      operationId: 'ProjectCreditsList',
      security: [{ tokenAuth: [], oauth2: ['projects:read', 'billing:read'] }],
    },
  })
  .post('/project/:project/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectCreditsClaimParams,
    response: { 200: 'ProjectCreditsClaimResponse' },
    detail: {
      tags: ['Project_Billing'],
      summary: 'Claim a credit code',
      description:
        '<p>The API endpoint /v1/project/{project}/credits is deprecated. Use https://api.aiven.io/v1/billing-group/{billing_group_id}/credits instead. It will be removed on 2026-03-11.</p>',
      operationId: 'ProjectCreditsClaim',
      security: [{ tokenAuth: [], oauth2: ['projects:write', 'billing:write'] }],
    },
  })
  .get('/project/:project/invoice/:invoice_number/:download_cookie', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectInvoiceGetParams,
    response: { 200: t.Void(), 410: ProjectModel.ProjectInvoiceGetResponse410 },
    detail: {
      tags: ['Project_Billing'],
      summary: 'Download PDF invoice',
      description:
        '<p>The API endpoint /v1/project/{project}/invoice/{invoice_number}/{download_cookie} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/pdf instead. It will be removed on 2026-07-16.</p>',
      operationId: 'ProjectInvoiceGet',
    },
  })
  .get('/project/:project/invoice', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectInvoiceListParams,
    response: {
      200: 'ProjectInvoiceListResponse',
      410: ProjectModel.ProjectInvoiceListResponse410,
    },
    detail: {
      tags: ['Project_Billing'],
      summary: 'List project invoices',
      description:
        '<p>The API endpoint /v1/project/{project}/invoice is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoices instead. It will be removed on 2026-07-16.</p>',
      operationId: 'ProjectInvoiceList',
      security: [{ tokenAuth: [], oauth2: ['projects:read', 'billing:read'] }],
    },
  })
  .get('/project/:project/kms/ca', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectKmsGetCAParams,
    response: { 200: 'ProjectKmsGetCAResponse' },
    detail: {
      tags: ['Project_Key_Management'],
      summary: 'Retrieve project CA certificate',
      operationId: 'ProjectKmsGetCA',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project/:project/secrets/cmks/:cmk_id/access_check', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.CMKAccessCheckTriggerParams,
    response: {
      200: 'CMKAccessCheckTriggerResponse',
      400: ProjectModel.CMKAccessCheckTriggerResponse400,
      403: ProjectModel.CMKAccessCheckTriggerResponse403,
      404: ProjectModel.CMKAccessCheckTriggerResponse404,
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Trigger an access check on CMK',
      operationId: 'CMKAccessCheckTrigger',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/secrets/cmks/accessors', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.CMKAccessorsListParams,
    response: {
      200: 'CMKAccessorsListResponse',
      403: ProjectModel.CMKAccessorsListResponse403,
      404: ProjectModel.CMKAccessorsListResponse404,
    },
    detail: {
      tags: ['Secrets'],
      summary: 'List CMK accessors',
      operationId: 'CMKAccessorsList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .get('/project/:project/secrets/cmks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.CMKListParams,
    response: {
      200: 'CMKListResponse',
      403: ProjectModel.CMKListResponse403,
      404: ProjectModel.CMKListResponse404,
    },
    detail: {
      tags: ['Secrets'],
      summary: 'List CMKs',
      description:
        '<p>Response example: { &quot;cmks&quot;: [ { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } ] }</p>',
      operationId: 'CMKList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project/:project/secrets/cmks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.CMKCreateParams,
    body: 'CMKCreateRequestBody',
    response: {
      200: 'CMKCreateResponse',
      403: ProjectModel.CMKCreateResponse403,
      404: ProjectModel.CMKCreateResponse404,
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Create new CMK',
      description:
        '<p>Request example: { &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot; } Response example: { &quot;cmk&quot;: { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;default_cmk&quot;: False, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } }</p>',
      operationId: 'CMKCreate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/secrets/cmks/:cmk_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.CMKGetParams,
    response: {
      200: 'CMKGetResponse',
      400: ProjectModel.CMKGetResponse400,
      403: ProjectModel.CMKGetResponse403,
      404: ProjectModel.CMKGetResponse404,
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Get CMK details',
      description:
        '<p>Response example: { &quot;cmk&quot;: { &quot;id&quot;: &quot;550e8400-e29b-41d4-a716-446655440000&quot;, &quot;provider&quot;: &quot;aws&quot;, &quot;resource&quot;: &quot;arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012&quot;, &quot;status&quot;: &quot;current&quot;, &quot;created_at&quot;: &quot;2025-01-15T10:30:00Z&quot;, &quot;updated_at&quot;: &quot;2025-01-15T10:30:00Z&quot; } }</p>',
      operationId: 'CMKGet',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project/:project/secrets/cmks/:cmk_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.CMKUpdateParams,
    body: 'CMKUpdateRequestBody',
    response: {
      200: 'CMKUpdateResponse',
      400: ProjectModel.CMKUpdateResponse400,
      403: ProjectModel.CMKUpdateResponse403,
      404: ProjectModel.CMKUpdateResponse404,
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Update CMK',
      operationId: 'CMKUpdate',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .delete('/project/:project/secrets/cmks/:cmk_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.CMKDeleteParams,
    response: {
      200: 'CMKDeleteResponse',
      400: ProjectModel.CMKDeleteResponse400,
      403: ProjectModel.CMKDeleteResponse403,
      404: ProjectModel.CMKDeleteResponse404,
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Delete CMK',
      operationId: 'CMKDelete',
      security: [{ tokenAuth: [], oauth2: ['projects:write'] }],
    },
  })
  .get('/project/:project/secrets/cmks/:cmk_id/service_associations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.CMKServiceAssociationsListParams,
    response: {
      200: 'CMKServiceAssociationsListResponse',
      400: ProjectModel.CMKServiceAssociationsListResponse400,
      403: ProjectModel.CMKServiceAssociationsListResponse403,
      404: ProjectModel.CMKServiceAssociationsListResponse404,
    },
    detail: {
      tags: ['Secrets'],
      summary: 'List services associated with a CMK',
      description:
        '<p>Returns a list of services associated with a given CMK and their association status. Response example: { &quot;service_associations&quot;: [ {&quot;service_name&quot;: &quot;my-pg-service&quot;, &quot;status&quot;: &quot;active&quot;}, {&quot;service_name&quot;: &quot;my-kafka&quot;, &quot;status&quot;: &quot;activating&quot;} ] }</p>',
      operationId: 'CMKServiceAssociationsList',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/application/redeploy', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceApplicationRedeployParams,
    response: {
      204: t.Void(),
      400: ProjectModel.ServiceApplicationRedeployResponse400,
      403: ProjectModel.ServiceApplicationRedeployResponse403,
      409: ProjectModel.ServiceApplicationRedeployResponse409,
    },
    detail: {
      tags: ['Service:_Application'],
      summary: 'Trigger a rebuild and deploy of the application from its configured branch',
      operationId: 'ServiceApplicationRedeploy',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/clickhouse/query', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceClickHouseCurrentQueriesParams,
    response: { 200: 'ServiceClickHouseCurrentQueriesResponse' },
    detail: {
      tags: ['Service:_ClickHouse'],
      summary: 'List active queries',
      description: '<p>Returns a list of active queries on a cluster.</p>',
      operationId: 'ServiceClickHouseCurrentQueries',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/clickhouse/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceClickHouseQueryParams,
    body: 'ServiceClickHouseQueryRequestBody',
    response: { 200: 'ServiceClickHouseQueryResponse' },
    detail: {
      tags: ['Service:_ClickHouse'],
      summary: 'Execute an SQL query',
      description: '<p>Executes an SQL query.</p>',
      operationId: 'ServiceClickHouseQuery',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/clickhouse/db', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceClickHouseDatabaseListParams,
    response: { 200: 'ServiceClickHouseDatabaseListResponse' },
    detail: {
      tags: ['Service:_ClickHouse'],
      summary: 'List all databases',
      operationId: 'ServiceClickHouseDatabaseList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/clickhouse/db', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceClickHouseDatabaseCreateParams,
    body: 'ServiceClickHouseDatabaseCreateRequestBody',
    response: { 200: 'ServiceClickHouseDatabaseCreateResponse' },
    detail: {
      tags: ['Service:_ClickHouse'],
      summary: 'Create a database',
      operationId: 'ServiceClickHouseDatabaseCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/clickhouse/db/:database', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceClickHouseDatabaseDeleteParams,
    response: { 200: 'ServiceClickHouseDatabaseDeleteResponse' },
    detail: {
      tags: ['Service:_ClickHouse'],
      summary: 'Delete a database',
      operationId: 'ServiceClickHouseDatabaseDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .put(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceClickHousePasswordResetParams,
      body: 'ServiceClickHousePasswordResetRequestBody',
      response: { 200: 'ServiceClickHousePasswordResetResponse' },
      detail: {
        tags: ['Service:_ClickHouse'],
        summary: "Reset a user's password",
        description: '<p>Resets the password for a ClickHouse user.</p>',
        operationId: 'ServiceClickHousePasswordReset',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query/stats',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceClickHouseQueryStatsParams,
      query: ProjectModel.ServiceClickHouseQueryStatsQuery,
      response: { 200: 'ServiceClickHouseQueryStatsResponse' },
      detail: {
        tags: ['Service:_ClickHouse'],
        summary: 'Return statistics on recent queries',
        operationId: 'ServiceClickHouseQueryStats',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceClickHouseRoleDeleteParams,
      response: { 200: 'ServiceClickHouseRoleDeleteResponse' },
      detail: {
        tags: ['Service:_ClickHouse'],
        summary: 'Delete a role',
        description: '<p>Deletes a role from ClickHouse.</p>',
        operationId: 'ServiceClickHouseRoleDelete',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/clickhouse/role', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceClickHouseRoleListParams,
    response: { 200: 'ServiceClickHouseRoleListResponse' },
    detail: {
      tags: ['Service:_ClickHouse'],
      summary: 'List all roles',
      description: '<p>Lists all roles in ClickHouse.</p>',
      operationId: 'ServiceClickHouseRoleList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceClickHouseTieredStorageSummaryParams,
      response: { 200: 'ServiceClickHouseTieredStorageSummaryResponse' },
      detail: {
        tags: ['Service:_ClickHouse'],
        summary: 'Get the ClickHouse tiered storage summary',
        operationId: 'ServiceClickHouseTieredStorageSummary',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/clickhouse/user', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceClickHouseUserListParams,
    response: { 200: 'ServiceClickHouseUserListResponse' },
    detail: {
      tags: ['Service:_ClickHouse'],
      summary: 'List all users',
      description: '<p>Lists all users in ClickHouse.</p>',
      operationId: 'ServiceClickHouseUserList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/clickhouse/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceClickHouseUserCreateParams,
    body: 'ServiceClickHouseUserCreateRequestBody',
    response: { 200: 'ServiceClickHouseUserCreateResponse' },
    detail: {
      tags: ['Service:_ClickHouse'],
      summary: 'Create a ClickHouse user',
      description: '<p>Creates a new user in ClickHouse.</p>',
      operationId: 'ServiceClickHouseUserCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceClickHouseUserDeleteParams,
      response: { 200: 'ServiceClickHouseUserDeleteResponse' },
      detail: {
        tags: ['Service:_ClickHouse'],
        summary: 'Delete a user',
        description: '<p>Deletes a user from ClickHouse.</p>',
        operationId: 'ServiceClickHouseUserDelete',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkCancelApplicationDeploymentParams,
      response: { 200: 'ServiceFlinkCancelApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Cancel an ApplicationDeployment',
        operationId: 'ServiceFlinkCancelApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkCancelJarApplicationDeploymentParams,
      response: { 200: 'ServiceFlinkCancelJarApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Cancel a JarApplicationDeployment',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkCancelJarApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/flink/application', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceFlinkListApplicationsParams,
    response: { 200: 'ServiceFlinkListApplicationsResponse' },
    detail: {
      tags: ['Service:_Flink'],
      summary: 'Get all Flink Applications',
      operationId: 'ServiceFlinkListApplications',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/flink/application', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceFlinkCreateApplicationParams,
    body: 'ServiceFlinkCreateApplicationRequestBody',
    response: { 200: 'ServiceFlinkCreateApplicationResponse' },
    detail: {
      tags: ['Service:_Flink'],
      summary: 'Create a Flink Application',
      operationId: 'ServiceFlinkCreateApplication',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkListApplicationDeploymentsParams,
      response: { 200: 'ServiceFlinkListApplicationDeploymentsResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Get all ApplicationDeployments',
        operationId: 'ServiceFlinkListApplicationDeployments',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkCreateApplicationDeploymentParams,
      body: 'ServiceFlinkCreateApplicationDeploymentRequestBody',
      response: { 200: 'ServiceFlinkCreateApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Create an ApplicationDeployment',
        operationId: 'ServiceFlinkCreateApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkCreateApplicationVersionParams,
      body: 'ServiceFlinkCreateApplicationVersionRequestBody',
      response: { 200: 'ServiceFlinkCreateApplicationVersionResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Create a Flink ApplicationVersion',
        operationId: 'ServiceFlinkCreateApplicationVersion',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/flink/jar_application', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceFlinkListJarApplicationsParams,
    response: { 200: 'ServiceFlinkListJarApplicationsResponse' },
    detail: {
      tags: ['Service:_Flink'],
      summary: 'Get all Flink JarApplications',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'ServiceFlinkListJarApplications',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/flink/jar_application', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceFlinkCreateJarApplicationParams,
    body: 'ServiceFlinkCreateJarApplicationRequestBody',
    response: { 200: 'ServiceFlinkCreateJarApplicationResponse' },
    detail: {
      tags: ['Service:_Flink'],
      summary: 'Create a Flink JarApplication',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'ServiceFlinkCreateJarApplication',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkListJarApplicationDeploymentsParams,
      response: { 200: 'ServiceFlinkListJarApplicationDeploymentsResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Get all JarApplicationDeployments',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkListJarApplicationDeployments',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkCreateJarApplicationDeploymentParams,
      body: 'ServiceFlinkCreateJarApplicationDeploymentRequestBody',
      response: { 200: 'ServiceFlinkCreateJarApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Create an JarApplicationDeployment',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkCreateJarApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkCreateJarApplicationVersionParams,
      response: { 200: 'ServiceFlinkCreateJarApplicationVersionResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Create a Flink JarApplicationVersion',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkCreateJarApplicationVersion',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkGetApplicationParams,
      response: { 200: 'ServiceFlinkGetApplicationResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Get a Flink Application',
        operationId: 'ServiceFlinkGetApplication',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .put(
    '/project/:project/service/:service_name/flink/application/:application_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkUpdateApplicationParams,
      body: 'ServiceFlinkUpdateApplicationRequestBody',
      response: { 200: 'ServiceFlinkUpdateApplicationResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Update a Flink Application',
        operationId: 'ServiceFlinkUpdateApplication',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkDeleteApplicationParams,
      response: { 200: 'ServiceFlinkDeleteApplicationResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Delete a Flink Application',
        operationId: 'ServiceFlinkDeleteApplication',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkGetApplicationDeploymentParams,
      response: { 200: 'ServiceFlinkGetApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Get an ApplicationDeployment',
        operationId: 'ServiceFlinkGetApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkDeleteApplicationDeploymentParams,
      response: { 200: 'ServiceFlinkDeleteApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Delete an ApplicationDeployment',
        operationId: 'ServiceFlinkDeleteApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkGetApplicationVersionParams,
      response: { 200: 'ServiceFlinkGetApplicationVersionResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Get a Flink ApplicationVersion',
        operationId: 'ServiceFlinkGetApplicationVersion',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkDeleteApplicationVersionParams,
      response: { 200: 'ServiceFlinkDeleteApplicationVersionResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Delete a Flink ApplicationVersion',
        operationId: 'ServiceFlinkDeleteApplicationVersion',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkGetJarApplicationParams,
      response: { 200: 'ServiceFlinkGetJarApplicationResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Get a Flink JarApplication',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkGetJarApplication',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .put(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkUpdateJarApplicationParams,
      body: 'ServiceFlinkUpdateJarApplicationRequestBody',
      response: { 200: 'ServiceFlinkUpdateJarApplicationResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Update a Flink JarApplication',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkUpdateJarApplication',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkDeleteJarApplicationParams,
      response: { 200: 'ServiceFlinkDeleteJarApplicationResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Delete a Flink JarApplication',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkDeleteJarApplication',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkGetJarApplicationDeploymentParams,
      response: { 200: 'ServiceFlinkGetJarApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Get a JarApplicationDeployment',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkGetJarApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkDeleteJarApplicationDeploymentParams,
      response: { 200: 'ServiceFlinkDeleteJarApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Delete a JarApplicationDeployment',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkDeleteJarApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkGetJarApplicationVersionParams,
      response: { 200: 'ServiceFlinkGetJarApplicationVersionResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Get a Flink JarApplicationVersion',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkGetJarApplicationVersion',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkDeleteJarApplicationVersionParams,
      response: { 200: 'ServiceFlinkDeleteJarApplicationVersionResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Delete a Flink JarApplicationVersion',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkDeleteJarApplicationVersion',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/flink/job/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceFlinkJobDetailsParams,
    response: { 200: 'ServiceFlinkJobDetailsResponse' },
    detail: {
      tags: ['Service:_Flink'],
      summary: 'Get a Flink job info',
      operationId: 'ServiceFlinkJobDetails',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get('/project/:project/service/:service_name/flink/job', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceFlinkJobsListParams,
    response: { 200: 'ServiceFlinkJobsListResponse' },
    detail: {
      tags: ['Service:_Flink'],
      summary: 'Get all Flink jobs',
      operationId: 'ServiceFlinkJobsList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get('/project/:project/service/:service_name/flink/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceFlinkOverviewParams,
    response: { 200: 'ServiceFlinkOverviewResponse' },
    detail: {
      tags: ['Service:_Flink'],
      summary: 'Get a cluster overview',
      operationId: 'ServiceFlinkOverview',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkStopApplicationDeploymentParams,
      response: { 200: 'ServiceFlinkStopApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Stop an ApplicationDeployment',
        operationId: 'ServiceFlinkStopApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkStopJarApplicationDeploymentParams,
      response: { 200: 'ServiceFlinkStopJarApplicationDeploymentResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Stop an JarApplicationDeployment',
        description:
          "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
        operationId: 'ServiceFlinkStopJarApplicationDeployment',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceFlinkValidateApplicationVersionParams,
      body: 'ServiceFlinkValidateApplicationVersionRequestBody',
      response: { 200: 'ServiceFlinkValidateApplicationVersionResponse' },
      detail: {
        tags: ['Service:_Flink'],
        summary: 'Validate a Flink ApplicationVersion',
        operationId: 'ServiceFlinkValidateApplicationVersion',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/acl', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaAclListParams,
    response: {
      200: 'ServiceKafkaAclListResponse',
      404: ProjectModel.ServiceKafkaAclListResponse404,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'List Aiven ACL entries for Kafka service',
      operationId: 'ServiceKafkaAclList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/acl', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaAclAddParams,
    body: 'ServiceKafkaAclAddRequestBody',
    response: {
      200: 'ServiceKafkaAclAddResponse',
      400: ProjectModel.ServiceKafkaAclAddResponse400,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Add Aiven Kafka ACL entry',
      operationId: 'ServiceKafkaAclAdd',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/acl/:kafka_acl_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaAclDeleteParams,
    response: {
      200: 'ServiceKafkaAclDeleteResponse',
      404: ProjectModel.ServiceKafkaAclDeleteResponse404,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Delete a Kafka ACL entry',
      operationId: 'ServiceKafkaAclDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/connectors', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaConnectListParams,
    response: { 200: 'ServiceKafkaConnectListResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Lists Kafka connectors',
      description:
        "<p>Returns successfully resolved connectors in 'connectors' array. If any connectors fail plugin resolution, they are returned in 'failed_connectors' array with an 'error' field explaining the issue.</p>",
      operationId: 'ServiceKafkaConnectList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/connectors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaConnectCreateConnectorParams,
    body: 'ServiceKafkaConnectCreateConnectorRequestBody',
    response: { 200: 'ServiceKafkaConnectCreateConnectorResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Create a Kafka Connect connector',
      operationId: 'ServiceKafkaConnectCreateConnector',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .put(
    '/project/:project/service/:service_name/connectors/:connector_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectEditConnectorParams,
      body: 'ServiceKafkaConnectEditConnectorRequestBody',
      response: { 200: 'ServiceKafkaConnectEditConnectorResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Edit Kafka Connect connector',
        operationId: 'ServiceKafkaConnectEditConnector',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/connectors/:connector_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectDeleteConnectorParams,
      response: { 200: 'ServiceKafkaConnectDeleteConnectorResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Delete Kafka Connect connector',
        operationId: 'ServiceKafkaConnectDeleteConnector',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/available-connectors', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaConnectGetAvailableConnectorsParams,
    response: { 200: 'ServiceKafkaConnectGetAvailableConnectorsResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Get available Kafka Connect connectors',
      operationId: 'ServiceKafkaConnectGetAvailableConnectors',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectGetConnectorConfigurationParams,
      response: { 200: 'ServiceKafkaConnectGetConnectorConfigurationResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get Kafka Connect connector configuration schema',
        operationId: 'ServiceKafkaConnectGetConnectorConfiguration',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/connectors/:connector_name/status',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectGetConnectorStatusParams,
      response: { 200: 'ServiceKafkaConnectGetConnectorStatusResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get a Kafka Connect Connector status',
        operationId: 'ServiceKafkaConnectGetConnectorStatus',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/pause',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectPauseConnectorParams,
      response: { 200: 'ServiceKafkaConnectPauseConnectorResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Pause a Kafka Connect Connector',
        operationId: 'ServiceKafkaConnectPauseConnector',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/restart',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectRestartConnectorParams,
      response: { 200: 'ServiceKafkaConnectRestartConnectorResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Restart a Kafka Connect Connector',
        operationId: 'ServiceKafkaConnectRestartConnector',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectRestartConnectorTaskParams,
      response: { 200: 'ServiceKafkaConnectRestartConnectorTaskResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Restart a Kafka Connect Connector task',
        operationId: 'ServiceKafkaConnectRestartConnectorTask',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/resume',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectResumeConnectorParams,
      response: { 200: 'ServiceKafkaConnectResumeConnectorResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Resume a Kafka Connect Connector',
        operationId: 'ServiceKafkaConnectResumeConnector',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/stop',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectStopConnectorParams,
      response: { 200: 'ServiceKafkaConnectStopConnectorResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Stop a Kafka Connect Connector',
        operationId: 'ServiceKafkaConnectStopConnector',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/validate-custom-plugin-classes',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaConnectValidateCustomPluginClassesParams,
      body: 'ServiceKafkaConnectValidateCustomPluginClassesRequestBody',
      response: {
        200: 'ServiceKafkaConnectValidateCustomPluginClassesResponse',
        400: ProjectModel.ServiceKafkaConnectValidateCustomPluginClassesResponse400,
        403: ProjectModel.ServiceKafkaConnectValidateCustomPluginClassesResponse403,
        404: ProjectModel.ServiceKafkaConnectValidateCustomPluginClassesResponse404,
      },
      detail: {
        tags: ['Service:_Kafka'],
        summary:
          'Check that a custom plugin file can be installed on a service without connector class conflicts',
        description:
          '<p>Validates the <code>custom_plugins</code> configuration the service would have if the plugin file were installed on it: the file replaces any other version of the same plugin already configured and is added to the other configured plugins. Nothing is changed on the service. Fails if a connector class of the plugin file is already provided by a managed connector or by another plugin configured on the service.</p>',
        operationId: 'ServiceKafkaConnectValidateCustomPluginClasses',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/kafka/acl', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaNativeAclListParams,
    response: {
      200: 'ServiceKafkaNativeAclListResponse',
      404: ProjectModel.ServiceKafkaNativeAclListResponse404,
      409: ProjectModel.ServiceKafkaNativeAclListResponse409,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'List Kafka-native ACL entries',
      operationId: 'ServiceKafkaNativeAclList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/kafka/acl', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaNativeAclAddParams,
    body: 'ServiceKafkaNativeAclAddRequestBody',
    response: {
      200: 'ServiceKafkaNativeAclAddResponse',
      400: ProjectModel.ServiceKafkaNativeAclAddResponse400,
      409: ProjectModel.ServiceKafkaNativeAclAddResponse409,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Add a Kafka-native ACL entry',
      operationId: 'ServiceKafkaNativeAclAdd',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/kafka/acl/:kafka_acl_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaNativeAclGetParams,
    response: {
      200: 'ServiceKafkaNativeAclGetResponse',
      404: ProjectModel.ServiceKafkaNativeAclGetResponse404,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Get single Kafka-native ACL entry',
      operationId: 'ServiceKafkaNativeAclGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .delete('/project/:project/service/:service_name/kafka/acl/:kafka_acl_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaNativeAclDeleteParams,
    response: {
      200: 'ServiceKafkaNativeAclDeleteResponse',
      404: ProjectModel.ServiceKafkaNativeAclDeleteResponse404,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Delete a Kafka-native ACL entry',
      operationId: 'ServiceKafkaNativeAclDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/quota', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaQuotaListParams,
    response: { 200: 'ServiceKafkaQuotaListResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'List Kafka quotas',
      operationId: 'ServiceKafkaQuotaList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/quota', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaQuotaCreateParams,
    body: 'ServiceKafkaQuotaCreateRequestBody',
    response: { 200: 'ServiceKafkaQuotaCreateResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Create Kafka quota',
      operationId: 'ServiceKafkaQuotaCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/quota', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaQuotaDeleteParams,
    query: ProjectModel.ServiceKafkaQuotaDeleteQuery,
    response: { 200: 'ServiceKafkaQuotaDeleteResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Delete Kafka quota',
      operationId: 'ServiceKafkaQuotaDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/quota/describe', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaQuotaDescribeParams,
    query: ProjectModel.ServiceKafkaQuotaDescribeQuery,
    response: { 200: 'ServiceKafkaQuotaDescribeResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Describe Specific Kafka quotas',
      operationId: 'ServiceKafkaQuotaDescribe',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaTieredStorageStorageUsageByTopicParams,
      response: { 200: 'ServiceKafkaTieredStorageStorageUsageByTopicResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get the Kafka tiered storage object storage usage by topic',
        description:
          '<p>Return &quot;400 Bad Request&quot; if tiered storage feature is not enabled for this service. Rarely, the data may be not available. In this case, &quot;503 Service Unavailable&quot; is returned and the client should try later.</p>',
        operationId: 'ServiceKafkaTieredStorageStorageUsageByTopic',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaTieredStorageStorageUsageTotalParams,
      response: { 200: 'ServiceKafkaTieredStorageStorageUsageTotalResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get the Kafka tiered storage total object storage usage',
        description:
          '<p>Return &quot;400 Bad Request&quot; if tiered storage feature is not enabled for this service. Rarely, the data may be not available. In this case, &quot;503 Service Unavailable&quot; is returned and the client should try later.</p>',
        operationId: 'ServiceKafkaTieredStorageStorageUsageTotal',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/kafka/tiered-storage/summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaTieredStorageSummaryParams,
    response: { 200: 'ServiceKafkaTieredStorageSummaryResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Get the Kafka tiered storage summary',
      operationId: 'ServiceKafkaTieredStorageSummary',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get('/project/:project/service/:service_name/topic', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaTopicListParams,
    response: { 200: 'ServiceKafkaTopicListResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Get Kafka topic list',
      operationId: 'ServiceKafkaTopicList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/topic', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaTopicCreateParams,
    body: 'ServiceKafkaTopicCreateRequestBody',
    response: {
      200: 'ServiceKafkaTopicCreateResponse',
      400: ProjectModel.ServiceKafkaTopicCreateResponse400,
      409: ProjectModel.ServiceKafkaTopicCreateResponse409,
      503: ProjectModel.ServiceKafkaTopicCreateResponse503,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Create a Kafka topic',
      operationId: 'ServiceKafkaTopicCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/topic/:topic_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaTopicGetParams,
    response: {
      200: 'ServiceKafkaTopicGetResponse',
      404: ProjectModel.ServiceKafkaTopicGetResponse404,
      409: ProjectModel.ServiceKafkaTopicGetResponse409,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Get Kafka topic info',
      operationId: 'ServiceKafkaTopicGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put('/project/:project/service/:service_name/topic/:topic_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaTopicUpdateParams,
    body: 'ServiceKafkaTopicUpdateRequestBody',
    response: {
      200: 'ServiceKafkaTopicUpdateResponse',
      400: ProjectModel.ServiceKafkaTopicUpdateResponse400,
      404: ProjectModel.ServiceKafkaTopicUpdateResponse404,
      409: ProjectModel.ServiceKafkaTopicUpdateResponse409,
      503: ProjectModel.ServiceKafkaTopicUpdateResponse503,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Update a Kafka topic',
      operationId: 'ServiceKafkaTopicUpdate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/topic/:topic_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceKafkaTopicDeleteParams,
    response: {
      200: 'ServiceKafkaTopicDeleteResponse',
      404: ProjectModel.ServiceKafkaTopicDeleteResponse404,
      409: ProjectModel.ServiceKafkaTopicDeleteResponse409,
      503: ProjectModel.ServiceKafkaTopicDeleteResponse503,
    },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Delete a Kafka topic',
      operationId: 'ServiceKafkaTopicDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaTopicMessageListParams,
      body: 'ServiceKafkaTopicMessageListRequestBody',
      response: { 200: 'ServiceKafkaTopicMessageListResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'List kafka topic messages',
        operationId: 'ServiceKafkaTopicMessageList',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaTopicMessageProduceParams,
      body: 'ServiceKafkaTopicMessageProduceRequestBody',
      response: { 200: 'ServiceKafkaTopicMessageProduceResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Produce message into a kafka topic',
        operationId: 'ServiceKafkaTopicMessageProduce',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/kafka/schema-registry/acl', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceSchemaRegistryAclListParams,
    response: { 200: 'ServiceSchemaRegistryAclListResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'List Schema Registry ACL entries',
      operationId: 'ServiceSchemaRegistryAclList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistryAclAddParams,
      body: 'ServiceSchemaRegistryAclAddRequestBody',
      response: {
        200: 'ServiceSchemaRegistryAclAddResponse',
        400: ProjectModel.ServiceSchemaRegistryAclAddResponse400,
      },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Add a Schema Registry ACL entry',
        operationId: 'ServiceSchemaRegistryAclAdd',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistryAclDeleteParams,
      response: { 200: 'ServiceSchemaRegistryAclDeleteResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Delete a Schema Registry ACL entry',
        operationId: 'ServiceSchemaRegistryAclDelete',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistryCompatibilityParams,
      body: 'ServiceSchemaRegistryCompatibilityRequestBody',
      response: { 200: 'ServiceSchemaRegistryCompatibilityResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Check compatibility of schema in Schema Registry',
        operationId: 'ServiceSchemaRegistryCompatibility',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/kafka/schema/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceSchemaRegistryGlobalConfigGetParams,
    response: { 200: 'ServiceSchemaRegistryGlobalConfigGetResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Get global configuration for Schema Registry',
      operationId: 'ServiceSchemaRegistryGlobalConfigGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put('/project/:project/service/:service_name/kafka/schema/config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceSchemaRegistryGlobalConfigPutParams,
    body: 'ServiceSchemaRegistryGlobalConfigPutRequestBody',
    response: { 200: 'ServiceSchemaRegistryGlobalConfigPutResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Edit global configuration for Schema Registry',
      operationId: 'ServiceSchemaRegistryGlobalConfigPut',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySchemaGetParams,
      response: { 200: 'ServiceSchemaRegistrySchemaGetResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get schema in Schema Registry',
        operationId: 'ServiceSchemaRegistrySchemaGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySubjectConfigGetParams,
      response: { 200: 'ServiceSchemaRegistrySubjectConfigGetResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get configuration for Schema Registry subject',
        operationId: 'ServiceSchemaRegistrySubjectConfigGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySubjectConfigPutParams,
      body: 'ServiceSchemaRegistrySubjectConfigPutRequestBody',
      response: { 200: 'ServiceSchemaRegistrySubjectConfigPutResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Edit configuration for Schema Registry subject',
        operationId: 'ServiceSchemaRegistrySubjectConfigPut',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySubjectDeleteParams,
      response: { 200: 'ServiceSchemaRegistrySubjectDeleteResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Delete Schema Registry subject',
        operationId: 'ServiceSchemaRegistrySubjectDelete',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySubjectVersionGetParams,
      response: { 200: 'ServiceSchemaRegistrySubjectVersionGetResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get Schema Registry Subject version',
        operationId: 'ServiceSchemaRegistrySubjectVersionGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySubjectVersionDeleteParams,
      response: { 200: 'ServiceSchemaRegistrySubjectVersionDeleteResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Delete Schema Registry subject version',
        operationId: 'ServiceSchemaRegistrySubjectVersionDelete',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySubjectVersionsGetParams,
      response: { 200: 'ServiceSchemaRegistrySubjectVersionsGetResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get Schema Registry subject versions',
        operationId: 'ServiceSchemaRegistrySubjectVersionsGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySubjectVersionPostParams,
      body: 'ServiceSchemaRegistrySubjectVersionPostRequestBody',
      response: { 200: 'ServiceSchemaRegistrySubjectVersionPostResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Register a new Schema in Schema Registry',
        operationId: 'ServiceSchemaRegistrySubjectVersionPost',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceSchemaRegistrySubjectVersionSchemaGetParams,
      response: { 200: 'ServiceSchemaRegistrySubjectVersionSchemaGetResponse' },
      detail: {
        tags: ['Service:_Kafka'],
        summary: 'Get raw schema of a specific version in Schema Registry',
        description:
          '<p>The API endpoint /v1/project/{project}/service/{service_name}/kafka/schema/subjects/{subject_name}/versions/{version_id}/schema is deprecated and will be removed.</p>',
        operationId: 'ServiceSchemaRegistrySubjectVersionSchemaGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/kafka/schema/subjects', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceSchemaRegistrySubjectsParams,
    response: { 200: 'ServiceSchemaRegistrySubjectsResponse' },
    detail: {
      tags: ['Service:_Kafka'],
      summary: 'Lists Schema Registry subjects',
      operationId: 'ServiceSchemaRegistrySubjects',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaMirrorMakerGetReplicationFlowsParams,
      response: { 200: 'ServiceKafkaMirrorMakerGetReplicationFlowsResponse' },
      detail: {
        tags: ['Service:_Kafka_MirrorMaker'],
        summary: 'Get replication flows',
        operationId: 'ServiceKafkaMirrorMakerGetReplicationFlows',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaMirrorMakerCreateReplicationFlowParams,
      body: 'ServiceKafkaMirrorMakerCreateReplicationFlowRequestBody',
      response: { 200: 'ServiceKafkaMirrorMakerCreateReplicationFlowResponse' },
      detail: {
        tags: ['Service:_Kafka_MirrorMaker'],
        summary: 'Create a replication flow',
        operationId: 'ServiceKafkaMirrorMakerCreateReplicationFlow',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaMirrorMakerGetReplicationFlowParams,
      response: { 200: 'ServiceKafkaMirrorMakerGetReplicationFlowResponse' },
      detail: {
        tags: ['Service:_Kafka_MirrorMaker'],
        summary: 'Get a replication flow',
        operationId: 'ServiceKafkaMirrorMakerGetReplicationFlow',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .put(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaMirrorMakerPatchReplicationFlowParams,
      body: 'ServiceKafkaMirrorMakerPatchReplicationFlowRequestBody',
      response: { 200: 'ServiceKafkaMirrorMakerPatchReplicationFlowResponse' },
      detail: {
        tags: ['Service:_Kafka_MirrorMaker'],
        summary: 'Update a replication flow',
        operationId: 'ServiceKafkaMirrorMakerPatchReplicationFlow',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceKafkaMirrorMakerDeleteReplicationFlowParams,
      response: { 200: 'ServiceKafkaMirrorMakerDeleteReplicationFlowResponse' },
      detail: {
        tags: ['Service:_Kafka_MirrorMaker'],
        summary: 'Delete a replication flow',
        operationId: 'ServiceKafkaMirrorMakerDeleteReplicationFlow',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post('/project/:project/service/:service_name/mysql/query/stats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.MySQLServiceQueryStatisticsParams,
    body: 'MySQLServiceQueryStatisticsRequestBody',
    response: { 200: 'MySQLServiceQueryStatisticsResponse' },
    detail: {
      tags: ['Service:_MySQL'],
      summary: 'Fetch MySQL service query statistics',
      operationId: 'MySQLServiceQueryStatistics',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get('/project/:project/service/:service_name/opensearch/acl', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpenSearchAclGetParams,
    response: { 200: 'ServiceOpenSearchAclGetResponse' },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'Show OpenSearch ACL configuration',
      operationId: 'ServiceOpenSearchAclGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put('/project/:project/service/:service_name/opensearch/acl', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpenSearchAclUpdateParams,
    body: 'ServiceOpenSearchAclUpdateRequestBody',
    response: { 200: 'ServiceOpenSearchAclUpdateResponse' },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'Update OpenSearch ACL configuration',
      operationId: 'ServiceOpenSearchAclUpdate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/opensearch/acl', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpenSearchAclSetParams,
    body: 'ServiceOpenSearchAclSetRequestBody',
    response: { 200: 'ServiceOpenSearchAclSetResponse' },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'Set OpenSearch ACL configuration',
      operationId: 'ServiceOpenSearchAclSet',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpenSearchIndexCloseParams,
      response: {
        200: 'ServiceOpenSearchIndexCloseResponse',
        400: ProjectModel.ServiceOpenSearchIndexCloseResponse400,
        409: ProjectModel.ServiceOpenSearchIndexCloseResponse409,
        429: ProjectModel.ServiceOpenSearchIndexCloseResponse429,
        502: ProjectModel.ServiceOpenSearchIndexCloseResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Open OpenSearch indices',
        operationId: 'ServiceOpenSearchIndexClose',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post('/project/:project/service/:service_name/index/close_multiple', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpenSearchIndexCloseMultipleParams,
    body: 'ServiceOpenSearchIndexCloseMultipleRequestBody',
    response: {
      200: 'ServiceOpenSearchIndexCloseMultipleResponse',
      409: ProjectModel.ServiceOpenSearchIndexCloseMultipleResponse409,
    },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'Close multiple OpenSearch indexes',
      operationId: 'ServiceOpenSearchIndexCloseMultiple',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/index/:index_pattern', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpenSearchIndexDeleteParams,
    response: {
      200: 'ServiceOpenSearchIndexDeleteResponse',
      403: ProjectModel.ServiceOpenSearchIndexDeleteResponse403,
      404: ProjectModel.ServiceOpenSearchIndexDeleteResponse404,
      409: ProjectModel.ServiceOpenSearchIndexDeleteResponse409,
      429: ProjectModel.ServiceOpenSearchIndexDeleteResponse429,
      502: ProjectModel.ServiceOpenSearchIndexDeleteResponse502,
    },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'Delete an OpenSearch index',
      operationId: 'ServiceOpenSearchIndexDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpenSearchIndexListParams,
    response: {
      200: 'ServiceOpenSearchIndexListResponse',
      409: ProjectModel.ServiceOpenSearchIndexListResponse409,
    },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'List OpenSearch indexes',
      operationId: 'ServiceOpenSearchIndexList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpenSearchIndexOpenParams,
      response: {
        200: 'ServiceOpenSearchIndexOpenResponse',
        409: ProjectModel.ServiceOpenSearchIndexOpenResponse409,
        429: ProjectModel.ServiceOpenSearchIndexOpenResponse429,
        502: ProjectModel.ServiceOpenSearchIndexOpenResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Open OpenSearch indices',
        operationId: 'ServiceOpenSearchIndexOpen',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post('/project/:project/service/:service_name/index/open_multiple', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpenSearchIndexOpenMultipleParams,
    body: 'ServiceOpenSearchIndexOpenMultipleRequestBody',
    response: {
      200: 'ServiceOpenSearchIndexOpenMultipleResponse',
      409: ProjectModel.ServiceOpenSearchIndexOpenMultipleResponse409,
    },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'Open multiple OpenSearch indexes',
      operationId: 'ServiceOpenSearchIndexOpenMultiple',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/opensearch/security', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpenSearchSecurityGetParams,
    response: { 200: 'ServiceOpenSearchSecurityGetResponse' },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'Show OpenSearch security configuration status',
      operationId: 'ServiceOpenSearchSecurityGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put(
    '/project/:project/service/:service_name/opensearch/security/admin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpenSearchSecurityResetParams,
      body: 'ServiceOpenSearchSecurityResetRequestBody',
      response: { 200: 'ServiceOpenSearchSecurityResetResponse' },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Change Opensearch Security Admin password',
        operationId: 'ServiceOpenSearchSecurityReset',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/security/admin',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpenSearchSecuritySetParams,
      body: 'ServiceOpenSearchSecuritySetRequestBody',
      response: { 200: 'ServiceOpenSearchSecuritySetResponse' },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Enable Opensearch Security Admin by setting the password',
        operationId: 'ServiceOpenSearchSecuritySet',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotParams,
      response: {
        200: 'ServiceOpensearchCustomRepoShowSnapshotResponse',
        404: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotResponse429,
        502: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Show snapshot details',
        operationId: 'ServiceOpensearchCustomRepoShowSnapshot',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoCreateSnapshotParams,
      body: 'ServiceOpensearchCustomRepoCreateSnapshotRequestBody',
      response: {
        200: 'ServiceOpensearchCustomRepoCreateSnapshotResponse',
        400: ProjectModel.ServiceOpensearchCustomRepoCreateSnapshotResponse400,
        404: ProjectModel.ServiceOpensearchCustomRepoCreateSnapshotResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoCreateSnapshotResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoCreateSnapshotResponse429,
        502: ProjectModel.ServiceOpensearchCustomRepoCreateSnapshotResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Create a snapshot to custom repository',
        operationId: 'ServiceOpensearchCustomRepoCreateSnapshot',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoDeleteSnapshotParams,
      response: {
        200: 'ServiceOpensearchCustomRepoDeleteSnapshotResponse',
        400: ProjectModel.ServiceOpensearchCustomRepoDeleteSnapshotResponse400,
        404: ProjectModel.ServiceOpensearchCustomRepoDeleteSnapshotResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoDeleteSnapshotResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoDeleteSnapshotResponse429,
        502: ProjectModel.ServiceOpensearchCustomRepoDeleteSnapshotResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Delete a snapshot from custom repository',
        operationId: 'ServiceOpensearchCustomRepoDeleteSnapshot',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoListSnapshotsParams,
      response: {
        200: 'ServiceOpensearchCustomRepoListSnapshotsResponse',
        404: ProjectModel.ServiceOpensearchCustomRepoListSnapshotsResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoListSnapshotsResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoListSnapshotsResponse429,
        502: ProjectModel.ServiceOpensearchCustomRepoListSnapshotsResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'List all snapshots in custom repository',
        operationId: 'ServiceOpensearchCustomRepoListSnapshots',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoNameVerifyParams,
      response: {
        200: 'ServiceOpensearchCustomRepoNameVerifyResponse',
        400: ProjectModel.ServiceOpensearchCustomRepoNameVerifyResponse400,
        404: ProjectModel.ServiceOpensearchCustomRepoNameVerifyResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoNameVerifyResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoNameVerifyResponse429,
        502: ProjectModel.ServiceOpensearchCustomRepoNameVerifyResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Verify custom repo name is allowed',
        operationId: 'ServiceOpensearchCustomRepoNameVerify',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotParams,
      body: 'ServiceOpensearchCustomRepoRestoreSnapshotRequestBody',
      response: {
        200: 'ServiceOpensearchCustomRepoRestoreSnapshotResponse',
        400: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotResponse400,
        404: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotResponse429,
        500: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotResponse500,
        502: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Restore a snapshot from custom repository',
        operationId: 'ServiceOpensearchCustomRepoRestoreSnapshot',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotCheckParams,
      body: 'ServiceOpensearchCustomRepoRestoreSnapshotCheckRequestBody',
      response: {
        200: 'ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse',
        400: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse400,
        404: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse429,
        500: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse500,
        502: ProjectModel.ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Dry run endpoint to check for conflicted indices before restoring a snapshot',
        operationId: 'ServiceOpensearchCustomRepoRestoreSnapshotCheck',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotStatusParams,
      response: {
        200: 'ServiceOpensearchCustomRepoShowSnapshotStatusResponse',
        404: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotStatusResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotStatusResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotStatusResponse429,
        502: ProjectModel.ServiceOpensearchCustomRepoShowSnapshotStatusResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Show full status of a snapshot in custom repository',
        operationId: 'ServiceOpensearchCustomRepoShowSnapshotStatus',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchCustomRepoSnapshotsInProgressParams,
      response: {
        200: 'ServiceOpensearchCustomRepoSnapshotsInProgressResponse',
        404: ProjectModel.ServiceOpensearchCustomRepoSnapshotsInProgressResponse404,
        409: ProjectModel.ServiceOpensearchCustomRepoSnapshotsInProgressResponse409,
        429: ProjectModel.ServiceOpensearchCustomRepoSnapshotsInProgressResponse429,
        502: ProjectModel.ServiceOpensearchCustomRepoSnapshotsInProgressResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'List currently running snapshots for a custom repository',
        operationId: 'ServiceOpensearchCustomRepoSnapshotsInProgress',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/opensearch/_snapshot', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceOpensearchListCustomReposParams,
    response: {
      200: 'ServiceOpensearchListCustomReposResponse',
      409: ProjectModel.ServiceOpensearchListCustomReposResponse409,
      429: ProjectModel.ServiceOpensearchListCustomReposResponse429,
      502: ProjectModel.ServiceOpensearchListCustomReposResponse502,
    },
    detail: {
      tags: ['Service:_OpenSearch'],
      summary: 'List custom repositories defined for OpenSearch service',
      operationId: 'ServiceOpensearchListCustomRepos',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchListRestorationsInProgressParams,
      response: {
        200: 'ServiceOpensearchListRestorationsInProgressResponse',
        404: ProjectModel.ServiceOpensearchListRestorationsInProgressResponse404,
        409: ProjectModel.ServiceOpensearchListRestorationsInProgressResponse409,
        429: ProjectModel.ServiceOpensearchListRestorationsInProgressResponse429,
        502: ProjectModel.ServiceOpensearchListRestorationsInProgressResponse502,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'List restorations in progress for this service',
        operationId: 'ServiceOpensearchListRestorationsInProgress',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceOpensearchTieredStorageSummaryParams,
      response: {
        200: 'ServiceOpensearchTieredStorageSummaryResponse',
        404: ProjectModel.ServiceOpensearchTieredStorageSummaryResponse404,
      },
      detail: {
        tags: ['Service:_OpenSearch'],
        summary: 'Get OpenSearch tiered storage summary',
        operationId: 'ServiceOpensearchTieredStorageSummary',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/pg/available-extensions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.PGServiceAvailableExtensionsParams,
    response: { 200: 'PGServiceAvailableExtensionsResponse' },
    detail: {
      tags: ['Service:_PostgreSQL'],
      summary:
        'List PostgreSQL extensions that can be loaded with CREATE EXTENSION in this service',
      operationId: 'PGServiceAvailableExtensions',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/pg/query/stats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.PGServiceQueryStatisticsParams,
    body: 'PGServiceQueryStatisticsRequestBody',
    response: { 200: 'PGServiceQueryStatisticsResponse' },
    detail: {
      tags: ['Service:_PostgreSQL'],
      summary: 'Fetch PostgreSQL service query statistics',
      operationId: 'PGServiceQueryStatistics',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/query/stats', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.PGServiceQueryStatisticsDeprecatedParams,
    response: { 200: 'PGServiceQueryStatisticsDeprecatedResponse' },
    detail: {
      tags: ['Service:_PostgreSQL'],
      summary:
        'Fetch PostgreSQL service query statistics (DEPRECATED: Use /project/$project/service/$service/pg/query/stats instead)',
      description:
        '<p>The API endpoint /v1/project/{project}/service/{service_name}/query/stats is deprecated and will be removed on 2026-03-11.</p>',
      operationId: 'PGServiceQueryStatisticsDeprecated',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/connection_pool', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePGBouncerCreateParams,
    body: 'ServicePGBouncerCreateRequestBody',
    response: { 200: 'ServicePGBouncerCreateResponse' },
    detail: {
      tags: ['Service:_PostgreSQL'],
      summary: 'Create a new connection pool for service',
      operationId: 'ServicePGBouncerCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .put(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServicePGBouncerUpdateParams,
      body: 'ServicePGBouncerUpdateRequestBody',
      response: { 200: 'ServicePGBouncerUpdateResponse' },
      detail: {
        tags: ['Service:_PostgreSQL'],
        summary: 'Update a connection pool',
        operationId: 'ServicePGBouncerUpdate',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServicePGBouncerDeleteParams,
      response: { 200: 'ServicePGBouncerDeleteResponse' },
      detail: {
        tags: ['Service:_PostgreSQL'],
        summary: 'Delete a connection pool',
        operationId: 'ServicePGBouncerDelete',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/thanos/storage/summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceThanosStorageSummaryParams,
    response: {
      200: 'ServiceThanosStorageSummaryResponse',
      404: ProjectModel.ServiceThanosStorageSummaryResponse404,
    },
    detail: {
      tags: ['Service:_Thanos'],
      summary: 'Get Thanos object storage summary',
      operationId: 'ServiceThanosStorageSummary',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get('/project/:project/service_types', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ListProjectServiceTypesParams,
    response: { 200: 'ListProjectServiceTypesResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List service types for a project',
      operationId: 'ListProjectServiceTypes',
      security: [{ tokenAuth: [], oauth2: ['projects:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/logs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectGetServiceLogsParams,
    body: 'ProjectGetServiceLogsRequestBody',
    response: { 200: 'ProjectGetServiceLogsResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Get service log entries',
      operationId: 'ProjectGetServiceLogs',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get('/project/:project/service/:service_name/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectServiceTagsListParams,
    response: { 200: 'ProjectServiceTagsListResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List all tags attached to the service',
      operationId: 'ProjectServiceTagsList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put('/project/:project/service/:service_name/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectServiceTagsReplaceParams,
    body: 'ProjectServiceTagsReplaceRequestBody',
    response: { 200: 'ProjectServiceTagsReplaceResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Replace all project tags with a new set of tags, deleting old ones',
      operationId: 'ProjectServiceTagsReplace',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .patch('/project/:project/service/:service_name/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectServiceTagsUpdateParams,
    body: 'ProjectServiceTagsUpdateRequestBody',
    response: { 200: 'ProjectServiceTagsUpdateResponse' },
    detail: {
      tags: ['Service'],
      summary:
        "Update one or more tags, creating ones that don't exist, and deleting ones given NULL value",
      operationId: 'ProjectServiceTagsUpdate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/alerts', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceAlertsListParams,
    response: { 200: 'ServiceAlertsListResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List active alerts for service',
      operationId: 'ServiceAlertsList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/backup_to_another_region/report',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceBackupToAnotherRegionReportParams,
      body: 'ServiceBackupToAnotherRegionReportRequestBody',
      response: { 200: 'ServiceBackupToAnotherRegionReportResponse' },
      detail: {
        tags: ['Service'],
        summary: "Get service's backup to another region information",
        operationId: 'ServiceBackupToAnotherRegionReport',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/backups', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceBackupsGetParams,
    response: { 200: 'ServiceBackupsGetResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Get service backup information',
      operationId: 'ServiceBackupsGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/query/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceCancelQueryParams,
    body: 'ServiceCancelQueryRequestBody',
    response: { 200: 'ServiceCancelQueryResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Cancel specified query from service',
      operationId: 'ServiceCancelQuery',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceListParams,
    query: ProjectModel.ServiceListQuery,
    response: { 200: 'ServiceListResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List services',
      operationId: 'ServiceList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceCreateParams,
    body: 'ServiceCreateRequestBody',
    response: { 200: 'ServiceCreateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Create a service',
      operationId: 'ServiceCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/rotate-internal-secrets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceDataHubRotateInternalSecretsParams,
    response: {
      200: 'ServiceDataHubRotateInternalSecretsResponse',
      404: ProjectModel.ServiceDataHubRotateInternalSecretsResponse404,
      409: ProjectModel.ServiceDataHubRotateInternalSecretsResponse409,
    },
    detail: {
      tags: ['Service'],
      summary: 'Rotate DataHub internal authentication secrets',
      description:
        '<p>Generates fresh values for DATAHUB_SECRET (Play session signing key) and DATAHUB_SYSTEM_CLIENT_SECRET (system OAuth client secret), updates every DataHub app child accordingly, and triggers a coordinated restart so the new values take effect everywhere simultaneously. USER-VISIBLE SIDE EFFECT: every active browser session is invalidated -- all currently logged-in users will be signed out and must re-login after the coordinated restart. Inter-service calls may briefly return 401 errors while the rotation is in flight. DATAHUB_SYSTEM_CLIENT_ID is the fixed identifier &quot;__datahub_system&quot; and is intentionally left untouched.</p>',
      operationId: 'ServiceDataHubRotateInternalSecrets',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceDataHubRotateSecretServiceEncryptionKeyParams,
      response: {
        200: 'ServiceDataHubRotateSecretServiceEncryptionKeyResponse',
        404: ProjectModel.ServiceDataHubRotateSecretServiceEncryptionKeyResponse404,
        409: ProjectModel.ServiceDataHubRotateSecretServiceEncryptionKeyResponse409,
      },
      detail: {
        tags: ['Service'],
        summary: 'Rotate the DataHub secret-service encryption key',
        description:
          '<p>Generates a fresh SECRET_SERVICE_ENCRYPTION_KEY (the key GMS uses to encrypt ingestion source credentials and other sensitive values at rest), re-encrypts every stored secret from the old key to the new one, and then restarts GMS on the new key. Because the stored secrets are migrated in place, ingestion resumes on its own after the restart. USER-VISIBLE SIDE EFFECT: none for API tokens or browser sessions. Ingestion pauses only for the duration of the GMS restart and then continues.</p>',
        operationId: 'ServiceDataHubRotateSecretServiceEncryptionKey',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post(
    '/project/:project/service/:service_name/rotate-token-service-secrets',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceDataHubRotateTokenServiceSecretsParams,
      response: {
        200: 'ServiceDataHubRotateTokenServiceSecretsResponse',
        404: ProjectModel.ServiceDataHubRotateTokenServiceSecretsResponse404,
        409: ProjectModel.ServiceDataHubRotateTokenServiceSecretsResponse409,
      },
      detail: {
        tags: ['Service'],
        summary: 'Rotate DataHub token-service secrets',
        description:
          '<p>Generates fresh values for DATAHUB_TOKEN_SERVICE_SIGNING_KEY (the key GMS uses to sign API access tokens) and DATAHUB_TOKEN_SERVICE_SALT (the salt behind the token revocation-check hash), updates every DataHub app child that carries them, and triggers a coordinated restart so the new values take effect everywhere simultaneously. USER-VISIBLE SIDE EFFECT: every previously issued API access token (personal access tokens, service tokens) is permanently invalidated. The tokens are stateless JWTs, so the old key and salt cannot be recovered and matching tokens cannot be reissued. Users and automations must create new API tokens through the UI or GraphQL API. Browser sessions (cookie-based) are unaffected.</p>',
        operationId: 'ServiceDataHubRotateTokenServiceSecrets',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/db', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceDatabaseListParams,
    query: ProjectModel.ServiceDatabaseListQuery,
    response: { 200: 'ServiceDatabaseListResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List service databases',
      operationId: 'ServiceDatabaseList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/db', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceDatabaseCreateParams,
    body: 'ServiceDatabaseCreateRequestBody',
    response: { 200: 'ServiceDatabaseCreateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Create a new logical database for service',
      operationId: 'ServiceDatabaseCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/db/:dbname', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceDatabaseDeleteParams,
    response: { 200: 'ServiceDatabaseDeleteResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Delete a logical database',
      operationId: 'ServiceDatabaseDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceGetParams,
    query: ProjectModel.ServiceGetQuery,
    response: { 200: 'ServiceGetResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Get service information',
      operationId: 'ServiceGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put('/project/:project/service/:service_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceUpdateParams,
    query: ProjectModel.ServiceUpdateQuery,
    body: 'ServiceUpdateRequestBody',
    response: { 200: 'ServiceUpdateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Update service configuration',
      operationId: 'ServiceUpdate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceDeleteParams,
    response: { 200: 'ServiceDeleteResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Terminate a service',
      operationId: 'ServiceDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/enable-writes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceEnableWritesParams,
    response: { 200: 'ServiceEnableWritesResponse' },
    detail: {
      tags: ['Service'],
      summary:
        'Temporarily enable writes for a service in read-only mode. Will only work if disk usage is lower than 99.0%',
      operationId: 'ServiceEnableWrites',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/migration', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceGetMigrationStatusParams,
    response: { 200: 'ServiceGetMigrationStatusResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Get migration status',
      operationId: 'ServiceGetMigrationStatus',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put('/project/:project/service/:service_name/maintenance/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceMaintenanceStartParams,
    response: { 200: 'ServiceMaintenanceStartResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Start maintenance updates',
      operationId: 'ServiceMaintenanceStart',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/metrics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceMetricsFetchParams,
    body: 'ServiceMetricsFetchRequestBody',
    response: { 200: 'ServiceMetricsFetchResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Fetch service metrics',
      operationId: 'ServiceMetricsFetch',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/privatelink/aws/connections', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAWSConnectionListParams,
    response: { 200: 'ServicePrivatelinkAWSConnectionListResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List VPC Endpoint connections for an AWS Privatelink Endpoint Service',
      operationId: 'ServicePrivatelinkAWSConnectionList',
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    },
  })
  .get('/project/:project/service/:service_name/privatelink/aws', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAWSGetParams,
    response: { 200: 'ServicePrivatelinkAWSGetResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Get AWS Privatelink Endpoint Service information',
      operationId: 'ServicePrivatelinkAWSGet',
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    },
  })
  .put('/project/:project/service/:service_name/privatelink/aws', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAWSUpdateParams,
    body: 'ServicePrivatelinkAWSUpdateRequestBody',
    response: { 200: 'ServicePrivatelinkAWSUpdateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Update an AWS Privatelink Endpoint Service',
      operationId: 'ServicePrivatelinkAWSUpdate',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/privatelink/aws', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAWSCreateParams,
    body: 'ServicePrivatelinkAWSCreateRequestBody',
    response: { 200: 'ServicePrivatelinkAWSCreateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Create an AWS Privatelink Endpoint Service',
      operationId: 'ServicePrivatelinkAWSCreate',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/privatelink/aws', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAWSDeleteParams,
    response: { 200: 'ServicePrivatelinkAWSDeleteResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Delete an AWS Privatelink Endpoint Service',
      operationId: 'ServicePrivatelinkAWSDelete',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServicePrivatelinkAzureConnectionApprovalParams,
      response: { 200: 'ServicePrivatelinkAzureConnectionApprovalResponse' },
      detail: {
        tags: ['Service'],
        summary: 'Approve an Azure private endpoint connection pending user approval',
        operationId: 'ServicePrivatelinkAzureConnectionApproval',
        security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure/connections',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServicePrivatelinkAzureConnectionListParams,
      response: { 200: 'ServicePrivatelinkAzureConnectionListResponse' },
      detail: {
        tags: ['Service'],
        summary: 'List private endpoint connections for an Azure Privatelink Service',
        operationId: 'ServicePrivatelinkAzureConnectionList',
        security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
      },
    },
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServicePrivatelinkAzureConnectionUpdateParams,
      body: 'ServicePrivatelinkAzureConnectionUpdateRequestBody',
      response: { 200: 'ServicePrivatelinkAzureConnectionUpdateResponse' },
      detail: {
        tags: ['Service'],
        summary: 'Update a private endpoint connection for an Azure Privatelink Service',
        operationId: 'ServicePrivatelinkAzureConnectionUpdate',
        security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/privatelink/azure', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAzureGetParams,
    response: { 200: 'ServicePrivatelinkAzureGetResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Get Azure Privatelink Service information',
      operationId: 'ServicePrivatelinkAzureGet',
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    },
  })
  .put('/project/:project/service/:service_name/privatelink/azure', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAzureUpdateParams,
    body: 'ServicePrivatelinkAzureUpdateRequestBody',
    response: { 200: 'ServicePrivatelinkAzureUpdateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Update an Azure Privatelink Service',
      operationId: 'ServicePrivatelinkAzureUpdate',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/privatelink/azure', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAzureCreateParams,
    body: 'ServicePrivatelinkAzureCreateRequestBody',
    response: { 200: 'ServicePrivatelinkAzureCreateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Create an Azure Privatelink Service',
      operationId: 'ServicePrivatelinkAzureCreate',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/privatelink/azure', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAzureDeleteParams,
    response: { 200: 'ServicePrivatelinkAzureDeleteResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Delete an Azure Privatelink Service',
      operationId: 'ServicePrivatelinkAzureDelete',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/privatelink/azure/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkAzureRefreshParams,
    response: { 200: 'ServicePrivatelinkAzureRefreshResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Refresh the list of Azure private endpoint connections',
      description:
        '<p>Updates the connection list with the private endpoints currently connected to the Private Link service. Call this after creating a private endpoint, then list the connections to get its connection ID. The update runs in the background, so a new connection may take a moment to appear in the list.</p>',
      operationId: 'ServicePrivatelinkAzureRefresh',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .post(
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServicePrivatelinkGoogleConnectionCreateParams,
      body: 'ServicePrivatelinkGoogleConnectionCreateRequestBody',
      response: { 200: 'ServicePrivatelinkGoogleConnectionCreateResponse' },
      detail: {
        tags: ['Service'],
        summary: 'Approve a new Google Private Service Connect connection',
        operationId: 'ServicePrivatelinkGoogleConnectionCreate',
        security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
      },
    },
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google/connections',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServicePrivatelinkGoogleConnectionListParams,
      response: { 200: 'ServicePrivatelinkGoogleConnectionListResponse' },
      detail: {
        tags: ['Service'],
        summary: 'List Google Private Service Connect connections for a service',
        operationId: 'ServicePrivatelinkGoogleConnectionList',
        security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
      },
    },
  )
  .get('/project/:project/service/:service_name/privatelink/google', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkGoogleGetParams,
    response: { 200: 'ServicePrivatelinkGoogleGetResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Return status of Google Private Service Connect endpoint',
      operationId: 'ServicePrivatelinkGoogleGet',
      security: [{ tokenAuth: [], oauth2: ['privatelink:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/privatelink/google', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkGoogleCreateParams,
    response: { 200: 'ServicePrivatelinkGoogleCreateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Create a Google Private Service Connect endpoint for a service',
      operationId: 'ServicePrivatelinkGoogleCreate',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/privatelink/google', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkGoogleDeleteParams,
    response: { 200: 'ServicePrivatelinkGoogleDeleteResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Delete a Google Private Service Connect endpoint for a service',
      operationId: 'ServicePrivatelinkGoogleDelete',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/privatelink/google/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServicePrivatelinkGoogleRefreshParams,
    response: { 200: 'ServicePrivatelinkGoogleRefreshResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Initiate fetch from cloud & update to aiven DB of connections to this privatelink',
      operationId: 'ServicePrivatelinkGoogleRefresh',
      security: [{ tokenAuth: [], oauth2: ['privatelink:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/query/activity', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceQueryActivityParams,
    body: 'ServiceQueryActivityRequestBody',
    response: { 200: 'ServiceQueryActivityResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Fetch current queries for the service',
      operationId: 'ServiceQueryActivity',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put('/project/:project/service/:service_name/query/stats/reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceQueryStatisticsResetParams,
    response: { 200: 'ServiceQueryStatisticsResetResponse' },
    detail: {
      tags: ['Service'],
      summary: "Reset service's query statistics",
      operationId: 'ServiceQueryStatisticsReset',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .patch('/project/:project/service/:service_name/service_type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceServiceTypeUpdateParams,
    body: 'ServiceServiceTypeUpdateRequestBody',
    response: {
      200: 'ServiceServiceTypeUpdateResponse',
      400: ProjectModel.ServiceServiceTypeUpdateResponse400,
      404: ProjectModel.ServiceServiceTypeUpdateResponse404,
      409: ProjectModel.ServiceServiceTypeUpdateResponse409,
      410: ProjectModel.ServiceServiceTypeUpdateResponse410,
    },
    detail: {
      tags: ['Service'],
      summary: 'Update the service type of a service',
      description:
        '<p>The API endpoint /v1/project/{project}/service/{service_name}/service_type is deprecated and will be removed on 2026-11-05.</p>',
      operationId: 'ServiceServiceTypeUpdate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/task', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceTaskCreateParams,
    body: 'ServiceTaskCreateRequestBody',
    response: { 200: 'ServiceTaskCreateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Create a new task for service',
      operationId: 'ServiceTaskCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/service/:service_name/task/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceTaskGetParams,
    response: { 200: 'ServiceTaskGetResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Get task result',
      operationId: 'ServiceTaskGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/service/:service_name/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceUserCreateParams,
    body: 'ServiceUserCreateRequestBody',
    response: { 200: 'ServiceUserCreateResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Create a new (sub) user for service',
      operationId: 'ServiceUserCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get(
    '/project/:project/service/:service_name/user/:service_username',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceUserGetParams,
      query: ProjectModel.ServiceUserGetQuery,
      response: { 200: 'ServiceUserGetResponse' },
      detail: {
        tags: ['Service'],
        summary: 'Get details for a single user',
        operationId: 'ServiceUserGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .put('/project/:project/service/:service_name/user/:service_username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceUserCredentialsModifyParams,
    body: 'ServiceUserCredentialsModifyRequestBody',
    response: { 200: 'ServiceUserCredentialsModifyResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Modify service user credentials',
      operationId: 'ServiceUserCredentialsModify',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/service/:service_name/user/:service_username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceUserDeleteParams,
    response: { 200: 'ServiceUserDeleteResponse' },
    detail: {
      tags: ['Service'],
      summary: 'Delete a service user',
      operationId: 'ServiceUserDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .put(
    '/project/:project/service/:service_name/user/:service_username/credentials/reset',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceUserCredentialsResetParams,
      response: { 200: 'ServiceUserCredentialsResetResponse' },
      detail: {
        tags: ['Service'],
        summary: 'Reset service user credentials',
        operationId: 'ServiceUserCredentialsReset',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .post('/project/:project/integration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationCreateParams,
    body: 'ServiceIntegrationCreateRequestBody',
    response: { 200: 'ServiceIntegrationCreateResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'Create a new service integration',
      operationId: 'ServiceIntegrationCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/integration/:integration_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationGetParams,
    response: { 200: 'ServiceIntegrationGetResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'Get service integration',
      operationId: 'ServiceIntegrationGet',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .put('/project/:project/integration/:integration_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationUpdateParams,
    body: 'ServiceIntegrationUpdateRequestBody',
    response: { 200: 'ServiceIntegrationUpdateResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'Update a service integration',
      operationId: 'ServiceIntegrationUpdate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .delete('/project/:project/integration/:integration_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationDeleteParams,
    response: { 200: 'ServiceIntegrationDeleteResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'Delete a service integration',
      operationId: 'ServiceIntegrationDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/integration_endpoint', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationEndpointListParams,
    response: { 200: 'ServiceIntegrationEndpointListResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'List available integration endpoints for project',
      operationId: 'ServiceIntegrationEndpointList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post('/project/:project/integration_endpoint', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationEndpointCreateParams,
    body: 'ServiceIntegrationEndpointCreateRequestBody',
    response: { 200: 'ServiceIntegrationEndpointCreateResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'Create a new service integration endpoint',
      operationId: 'ServiceIntegrationEndpointCreate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceIntegrationEndpointGetParams,
      query: ProjectModel.ServiceIntegrationEndpointGetQuery,
      response: { 200: 'ServiceIntegrationEndpointGetResponse' },
      detail: {
        tags: ['Service_Integrations'],
        summary: 'Get service integration endpoint',
        operationId: 'ServiceIntegrationEndpointGet',
        security: [{ tokenAuth: [], oauth2: ['services:read'] }],
      },
    },
  )
  .put(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ServiceIntegrationEndpointUpdateParams,
      body: 'ServiceIntegrationEndpointUpdateRequestBody',
      response: { 200: 'ServiceIntegrationEndpointUpdateResponse' },
      detail: {
        tags: ['Service_Integrations'],
        summary: 'Update service integration endpoint',
        operationId: 'ServiceIntegrationEndpointUpdate',
        security: [{ tokenAuth: [], oauth2: ['services:write'] }],
      },
    },
  )
  .delete('/project/:project/integration_endpoint/:integration_endpoint_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationEndpointDeleteParams,
    response: { 200: 'ServiceIntegrationEndpointDeleteResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'Delete a service integration endpoint',
      operationId: 'ServiceIntegrationEndpointDelete',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
  .get('/project/:project/integration_endpoint_types', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationEndpointTypesParams,
    response: { 200: 'ServiceIntegrationEndpointTypesResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'List available service integration endpoint types',
      operationId: 'ServiceIntegrationEndpointTypes',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get('/project/:project/service/:service_name/integration', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationListParams,
    response: { 200: 'ServiceIntegrationListResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'List available integrations for a service',
      operationId: 'ServiceIntegrationList',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .get('/project/:project/integration_types', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ServiceIntegrationTypesParams,
    response: { 200: 'ServiceIntegrationTypesResponse' },
    detail: {
      tags: ['Service_Integrations'],
      summary: 'List available service integration types',
      operationId: 'ServiceIntegrationTypes',
      security: [{ tokenAuth: [], oauth2: ['services:read'] }],
    },
  })
  .post(
    '/project/:project/static-ips/:static_ip_address_id/association',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectModel.ProjectStaticIPAssociateParams,
      body: 'ProjectStaticIPAssociateRequestBody',
      response: { 200: 'ProjectStaticIPAssociateResponse' },
      detail: {
        tags: ['StaticIP'],
        summary: 'Associate a static IP address with a service',
        operationId: 'ProjectStaticIPAssociate',
        security: [{ tokenAuth: [], oauth2: ['static_ips:read', 'projects:write'] }],
      },
    },
  )
  .delete('/project/:project/static-ips/:static_ip_address_id/association', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectStaticIPDissociateParams,
    response: { 200: 'ProjectStaticIPDissociateResponse' },
    detail: {
      tags: ['StaticIP'],
      summary: 'Dissociate a static IP address from a service',
      operationId: 'ProjectStaticIPDissociate',
      security: [{ tokenAuth: [], oauth2: ['static_ips:read', 'projects:write'] }],
    },
  })
  .get('/project/:project/static-ip-availability', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectStaticIPAvailabilityListParams,
    response: { 200: 'ProjectStaticIPAvailabilityListResponse' },
    detail: {
      tags: ['StaticIP'],
      summary: 'List static IP address cloud availability and prices for a project',
      operationId: 'ProjectStaticIPAvailabilityList',
      security: [{ tokenAuth: [], oauth2: ['static_ips:read'] }],
    },
  })
  .delete('/project/:project/static-ips/:static_ip_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.StaticIPDeleteParams,
    response: { 200: 'StaticIPDeleteResponse', 404: ProjectModel.StaticIPDeleteResponse404 },
    detail: {
      tags: ['StaticIP'],
      summary: 'Delete a static IP address',
      operationId: 'StaticIPDelete',
      security: [{ tokenAuth: [], oauth2: ['static_ips:write'] }],
    },
  })
  .patch('/project/:project/static-ips/:static_ip_address_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.ProjectStaticIPPatchParams,
    body: 'ProjectStaticIPPatchRequestBody',
    response: { 200: 'ProjectStaticIPPatchResponse' },
    detail: {
      tags: ['StaticIP'],
      summary: 'Update a static IP address configuration',
      operationId: 'ProjectStaticIPPatch',
      security: [{ tokenAuth: [], oauth2: ['static_ips:write'] }],
    },
  })
  .get('/project/:project/static-ips', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.StaticIPListParams,
    response: { 200: 'StaticIPListResponse' },
    detail: {
      tags: ['StaticIP'],
      summary: 'List static IP addresses',
      operationId: 'StaticIPList',
      security: [{ tokenAuth: [], oauth2: ['static_ips:read'] }],
    },
  })
  .post('/project/:project/static-ips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.StaticIPCreateParams,
    body: 'StaticIPCreateRequestBody',
    response: { 200: 'StaticIPCreateResponse' },
    detail: {
      tags: ['StaticIP'],
      summary: 'Create static IP address',
      operationId: 'StaticIPCreate',
      security: [{ tokenAuth: [], oauth2: ['static_ips:write'] }],
    },
  })
  .post('/project/:project/service/:service_name/upgrade-validation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.UpgradePipelineStepValidateParams,
    body: 'UpgradePipelineStepValidateRequestBody',
    response: {
      204: t.Void(),
      404: ProjectModel.UpgradePipelineStepValidateResponse404,
      409: ProjectModel.UpgradePipelineStepValidateResponse409,
    },
    detail: {
      tags: ['Upgrade_pipeline'],
      summary: 'Validate upgrade step',
      description:
        '<p>Validate maintenance level currently running on the given service, unblocking it for any service(s) that are targets of a upgrade pipeline step with this service as the source service. This allows the destination services of the pipeline steps to have all maintenances applied to the source service automatically applied to them.</p>',
      operationId: 'UpgradePipelineStepValidate',
      security: [{ tokenAuth: [], oauth2: ['services:write'] }],
    },
  })
