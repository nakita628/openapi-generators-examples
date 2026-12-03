import { Hono } from 'hono'
import {
  getProjectProjectAiGatewayKeysHandler,
  postProjectProjectAiGatewayKeysHandler,
  getProjectProjectAiGatewayKeysKeyIdHandler,
  deleteProjectProjectAiGatewayKeysKeyIdHandler,
  patchProjectProjectAiGatewayKeysKeyIdHandler,
  getProjectProjectAiGatewayKeyOwnersHandler,
  getProjectProjectAiGatewayModelsHandler,
  getProjectProjectAiGatewayBudgetHandler,
  putProjectProjectAiGatewayBudgetHandler,
  getProjectProjectAiGatewayUsageHandler,
  getProjectProjectCloudsHandler,
  getProjectProjectVpcPeeringConnectionTypesHandler,
  getProjectProjectAlertsHandler,
  getProjectHandler,
  postProjectHandler,
  getProjectProjectHandler,
  putProjectProjectHandler,
  deleteProjectProjectHandler,
  getProjectProjectDownloadSbomFileFormatDownloadCookieHandler,
  getProjectProjectGenerateSbomDownloadUrlFileFormatHandler,
  getProjectProjectEventsHandler,
  postProjectProjectInviteHandler,
  postProjectProjectInviteInviteVerificationCodeHandler,
  deleteProjectProjectInviteInvitedEmailHandler,
  getProjectProjectPrivatelinkAvailabilityHandler,
  getProjectProjectServiceTypesServiceTypePlansHandler,
  getProjectProjectPricingServiceTypesServiceTypePlansServicePlanCloudsCloudHandler,
  getProjectProjectServiceTypesServiceTypePlansServicePlanHandler,
  getProjectProjectServiceTypesServiceTypeHandler,
  getProjectProjectServiceTypesHandler,
  getProjectProjectTagsHandler,
  putProjectProjectTagsHandler,
  patchProjectProjectTagsHandler,
  getProjectProjectUsersHandler,
  putProjectProjectUserUserEmailHandler,
  deleteProjectProjectUserUserEmailHandler,
  getProjectProjectVpcsHandler,
  postProjectProjectVpcsHandler,
  getProjectProjectVpcsProjectVpcIdHandler,
  deleteProjectProjectVpcsProjectVpcIdHandler,
  postProjectProjectVpcsProjectVpcIdPeeringConnectionsHandler,
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcHandler,
  putProjectProjectVpcsProjectVpcIdUserPeerNetworkCidrsHandler,
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcPeerRegionsPeerRegionHandler,
  deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerResourceGroupsPeerResourceGroupPeerVpcsPeerVpcHandler,
  postProjectProjectVpcsProjectVpcIdPeeringConnectionsRefreshHandler,
  getProjectProjectCreditsHandler,
  postProjectProjectCreditsHandler,
  getProjectProjectInvoiceInvoiceNumberDownloadCookieHandler,
  getProjectProjectInvoiceHandler,
  getProjectProjectKmsCaHandler,
  postProjectProjectSecretsCmksCmkIdAccessCheckHandler,
  getProjectProjectSecretsCmksAccessorsHandler,
  getProjectProjectSecretsCmksHandler,
  postProjectProjectSecretsCmksHandler,
  getProjectProjectSecretsCmksCmkIdHandler,
  postProjectProjectSecretsCmksCmkIdHandler,
  deleteProjectProjectSecretsCmksCmkIdHandler,
  getProjectProjectSecretsCmksCmkIdServiceAssociationsHandler,
  postProjectProjectServiceServiceNameApplicationRedeployHandler,
  getProjectProjectServiceServiceNameClickhouseQueryHandler,
  postProjectProjectServiceServiceNameClickhouseQueryHandler,
  getProjectProjectServiceServiceNameClickhouseDbHandler,
  postProjectProjectServiceServiceNameClickhouseDbHandler,
  deleteProjectProjectServiceServiceNameClickhouseDbDatabaseHandler,
  putProjectProjectServiceServiceNameClickhouseUserUserUuidPasswordHandler,
  getProjectProjectServiceServiceNameClickhouseQueryStatsHandler,
  deleteProjectProjectServiceServiceNameClickhouseRoleRoleUuidHandler,
  getProjectProjectServiceServiceNameClickhouseRoleHandler,
  getProjectProjectServiceServiceNameClickhouseTieredStorageSummaryHandler,
  getProjectProjectServiceServiceNameClickhouseUserHandler,
  postProjectProjectServiceServiceNameClickhouseUserHandler,
  deleteProjectProjectServiceServiceNameClickhouseUserUserUuidHandler,
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdCancelHandler,
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdCancelHandler,
  getProjectProjectServiceServiceNameFlinkApplicationHandler,
  postProjectProjectServiceServiceNameFlinkApplicationHandler,
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentHandler,
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentHandler,
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionHandler,
  getProjectProjectServiceServiceNameFlinkJarApplicationHandler,
  postProjectProjectServiceServiceNameFlinkJarApplicationHandler,
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentHandler,
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentHandler,
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionHandler,
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdHandler,
  putProjectProjectServiceServiceNameFlinkApplicationApplicationIdHandler,
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdHandler,
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdHandler,
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdHandler,
  getProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionIdHandler,
  deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionIdHandler,
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdHandler,
  putProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdHandler,
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdHandler,
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdHandler,
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdHandler,
  getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionIdHandler,
  deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionIdHandler,
  getProjectProjectServiceServiceNameFlinkJobJobIdHandler,
  getProjectProjectServiceServiceNameFlinkJobHandler,
  getProjectProjectServiceServiceNameFlinkOverviewHandler,
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdStopHandler,
  postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdStopHandler,
  postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionValidateHandler,
  getProjectProjectServiceServiceNameAclHandler,
  postProjectProjectServiceServiceNameAclHandler,
  deleteProjectProjectServiceServiceNameAclKafkaAclIdHandler,
  getProjectProjectServiceServiceNameConnectorsHandler,
  postProjectProjectServiceServiceNameConnectorsHandler,
  putProjectProjectServiceServiceNameConnectorsConnectorNameHandler,
  deleteProjectProjectServiceServiceNameConnectorsConnectorNameHandler,
  getProjectProjectServiceServiceNameAvailableConnectorsHandler,
  getProjectProjectServiceServiceNameConnectorPluginsConnectorNameConfigurationHandler,
  getProjectProjectServiceServiceNameConnectorsConnectorNameStatusHandler,
  postProjectProjectServiceServiceNameConnectorsConnectorNamePauseHandler,
  postProjectProjectServiceServiceNameConnectorsConnectorNameRestartHandler,
  postProjectProjectServiceServiceNameConnectorsConnectorNameTasksTaskIdRestartHandler,
  postProjectProjectServiceServiceNameConnectorsConnectorNameResumeHandler,
  postProjectProjectServiceServiceNameConnectorsConnectorNameStopHandler,
  postProjectProjectServiceServiceNameValidateCustomPluginClassesHandler,
  getProjectProjectServiceServiceNameKafkaAclHandler,
  postProjectProjectServiceServiceNameKafkaAclHandler,
  getProjectProjectServiceServiceNameKafkaAclKafkaAclIdHandler,
  deleteProjectProjectServiceServiceNameKafkaAclKafkaAclIdHandler,
  getProjectProjectServiceServiceNameQuotaHandler,
  postProjectProjectServiceServiceNameQuotaHandler,
  deleteProjectProjectServiceServiceNameQuotaHandler,
  getProjectProjectServiceServiceNameQuotaDescribeHandler,
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageByTopicHandler,
  getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageTotalHandler,
  getProjectProjectServiceServiceNameKafkaTieredStorageSummaryHandler,
  getProjectProjectServiceServiceNameTopicHandler,
  postProjectProjectServiceServiceNameTopicHandler,
  getProjectProjectServiceServiceNameTopicTopicNameHandler,
  putProjectProjectServiceServiceNameTopicTopicNameHandler,
  deleteProjectProjectServiceServiceNameTopicTopicNameHandler,
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameMessagesHandler,
  postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameProduceHandler,
  getProjectProjectServiceServiceNameKafkaSchemaRegistryAclHandler,
  postProjectProjectServiceServiceNameKafkaSchemaRegistryAclHandler,
  deleteProjectProjectServiceServiceNameKafkaSchemaRegistryAclSchemaRegistryAclIdHandler,
  postProjectProjectServiceServiceNameKafkaSchemaCompatibilitySubjectsSubjectNameVersionsVersionIdHandler,
  getProjectProjectServiceServiceNameKafkaSchemaConfigHandler,
  putProjectProjectServiceServiceNameKafkaSchemaConfigHandler,
  getProjectProjectServiceServiceNameKafkaSchemaSchemasIdsSchemaIdHandler,
  getProjectProjectServiceServiceNameKafkaSchemaConfigSubjectNameHandler,
  putProjectProjectServiceServiceNameKafkaSchemaConfigSubjectNameHandler,
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameHandler,
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdHandler,
  deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdHandler,
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsHandler,
  postProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsHandler,
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdSchemaHandler,
  getProjectProjectServiceServiceNameKafkaSchemaSubjectsHandler,
  getProjectProjectServiceServiceNameMirrormakerReplicationFlowsHandler,
  postProjectProjectServiceServiceNameMirrormakerReplicationFlowsHandler,
  getProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetClusterHandler,
  putProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetClusterHandler,
  deleteProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetClusterHandler,
  postProjectProjectServiceServiceNameMysqlQueryStatsHandler,
  getProjectProjectServiceServiceNameOpensearchAclHandler,
  putProjectProjectServiceServiceNameOpensearchAclHandler,
  postProjectProjectServiceServiceNameOpensearchAclHandler,
  postProjectProjectServiceServiceNameOpensearchIndexPatternCloseHandler,
  postProjectProjectServiceServiceNameIndexCloseMultipleHandler,
  deleteProjectProjectServiceServiceNameIndexIndexPatternHandler,
  getProjectProjectServiceServiceNameIndexHandler,
  postProjectProjectServiceServiceNameOpensearchIndexPatternOpenHandler,
  postProjectProjectServiceServiceNameIndexOpenMultipleHandler,
  getProjectProjectServiceServiceNameOpensearchSecurityHandler,
  putProjectProjectServiceServiceNameOpensearchSecurityAdminHandler,
  postProjectProjectServiceServiceNameOpensearchSecurityAdminHandler,
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameHandler,
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameHandler,
  deleteProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameHandler,
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameAllHandler,
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameVerifyHandler,
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreHandler,
  postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreCheckHandler,
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameStatusHandler,
  getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameStatusHandler,
  getProjectProjectServiceServiceNameOpensearchSnapshotHandler,
  getProjectProjectServiceServiceNameOpensearchSnapshotRestorationInProgressHandler,
  getProjectProjectServiceServiceNameOpensearchTieredStorageSummaryHandler,
  getProjectProjectServiceServiceNamePgAvailableExtensionsHandler,
  postProjectProjectServiceServiceNamePgQueryStatsHandler,
  postProjectProjectServiceServiceNameQueryStatsHandler,
  postProjectProjectServiceServiceNameConnectionPoolHandler,
  putProjectProjectServiceServiceNameConnectionPoolPoolNameHandler,
  deleteProjectProjectServiceServiceNameConnectionPoolPoolNameHandler,
  getProjectProjectServiceServiceNameThanosStorageSummaryHandler,
  getProjectProjectServiceTypesHandler2,
  postProjectProjectServiceServiceNameLogsHandler,
  getProjectProjectServiceServiceNameTagsHandler,
  putProjectProjectServiceServiceNameTagsHandler,
  patchProjectProjectServiceServiceNameTagsHandler,
  getProjectProjectServiceServiceNameAlertsHandler,
  postProjectProjectServiceServiceNameBackupToAnotherRegionReportHandler,
  getProjectProjectServiceServiceNameBackupsHandler,
  postProjectProjectServiceServiceNameQueryCancelHandler,
  getProjectProjectServiceHandler,
  postProjectProjectServiceHandler,
  postProjectProjectServiceServiceNameRotateInternalSecretsHandler,
  postProjectProjectServiceServiceNameRotateSecretServiceEncryptionKeyHandler,
  postProjectProjectServiceServiceNameRotateTokenServiceSecretsHandler,
  getProjectProjectServiceServiceNameDbHandler,
  postProjectProjectServiceServiceNameDbHandler,
  deleteProjectProjectServiceServiceNameDbDbnameHandler,
  getProjectProjectServiceServiceNameHandler,
  putProjectProjectServiceServiceNameHandler,
  deleteProjectProjectServiceServiceNameHandler,
  postProjectProjectServiceServiceNameEnableWritesHandler,
  getProjectProjectServiceServiceNameMigrationHandler,
  putProjectProjectServiceServiceNameMaintenanceStartHandler,
  postProjectProjectServiceServiceNameMetricsHandler,
  getProjectProjectServiceServiceNamePrivatelinkAwsConnectionsHandler,
  getProjectProjectServiceServiceNamePrivatelinkAwsHandler,
  putProjectProjectServiceServiceNamePrivatelinkAwsHandler,
  postProjectProjectServiceServiceNamePrivatelinkAwsHandler,
  deleteProjectProjectServiceServiceNamePrivatelinkAwsHandler,
  postProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdApproveHandler,
  getProjectProjectServiceServiceNamePrivatelinkAzureConnectionsHandler,
  putProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdHandler,
  getProjectProjectServiceServiceNamePrivatelinkAzureHandler,
  putProjectProjectServiceServiceNamePrivatelinkAzureHandler,
  postProjectProjectServiceServiceNamePrivatelinkAzureHandler,
  deleteProjectProjectServiceServiceNamePrivatelinkAzureHandler,
  postProjectProjectServiceServiceNamePrivatelinkAzureRefreshHandler,
  postProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsPrivatelinkConnectionIdApproveHandler,
  getProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsHandler,
  getProjectProjectServiceServiceNamePrivatelinkGoogleHandler,
  postProjectProjectServiceServiceNamePrivatelinkGoogleHandler,
  deleteProjectProjectServiceServiceNamePrivatelinkGoogleHandler,
  postProjectProjectServiceServiceNamePrivatelinkGoogleRefreshHandler,
  postProjectProjectServiceServiceNameQueryActivityHandler,
  putProjectProjectServiceServiceNameQueryStatsResetHandler,
  patchProjectProjectServiceServiceNameServiceTypeHandler,
  postProjectProjectServiceServiceNameTaskHandler,
  getProjectProjectServiceServiceNameTaskTaskIdHandler,
  postProjectProjectServiceServiceNameUserHandler,
  getProjectProjectServiceServiceNameUserServiceUsernameHandler,
  putProjectProjectServiceServiceNameUserServiceUsernameHandler,
  deleteProjectProjectServiceServiceNameUserServiceUsernameHandler,
  putProjectProjectServiceServiceNameUserServiceUsernameCredentialsResetHandler,
  postProjectProjectIntegrationHandler,
  getProjectProjectIntegrationIntegrationIdHandler,
  putProjectProjectIntegrationIntegrationIdHandler,
  deleteProjectProjectIntegrationIntegrationIdHandler,
  getProjectProjectIntegrationEndpointHandler,
  postProjectProjectIntegrationEndpointHandler,
  getProjectProjectIntegrationEndpointIntegrationEndpointIdHandler,
  putProjectProjectIntegrationEndpointIntegrationEndpointIdHandler,
  deleteProjectProjectIntegrationEndpointIntegrationEndpointIdHandler,
  getProjectProjectIntegrationEndpointTypesHandler,
  getProjectProjectServiceServiceNameIntegrationHandler,
  getProjectProjectIntegrationTypesHandler,
  postProjectProjectStaticIpsStaticIpAddressIdAssociationHandler,
  deleteProjectProjectStaticIpsStaticIpAddressIdAssociationHandler,
  getProjectProjectStaticIpAvailabilityHandler,
  deleteProjectProjectStaticIpsStaticIpAddressIdHandler,
  patchProjectProjectStaticIpsStaticIpAddressIdHandler,
  getProjectProjectStaticIpsHandler,
  postProjectProjectStaticIpsHandler,
  postProjectProjectServiceServiceNameUpgradeValidationHandler,
} from '../routes'

export const projectHandler = new Hono()
  .get(
    '/project/:project/ai-gateway/keys',
    getProjectProjectAiGatewayKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/ai-gateway/keys',
    postProjectProjectAiGatewayKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/ai-gateway/keys/:key_id',
    getProjectProjectAiGatewayKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/ai-gateway/keys/:key_id',
    deleteProjectProjectAiGatewayKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/project/:project/ai-gateway/keys/:key_id',
    patchProjectProjectAiGatewayKeysKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/ai-gateway/key-owners',
    getProjectProjectAiGatewayKeyOwnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/ai-gateway/models',
    getProjectProjectAiGatewayModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/ai-gateway/budget',
    getProjectProjectAiGatewayBudgetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/ai-gateway/budget',
    putProjectProjectAiGatewayBudgetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/ai-gateway/usage',
    getProjectProjectAiGatewayUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/clouds',
    getProjectProjectCloudsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/vpc-peering-connection-types',
    getProjectProjectVpcPeeringConnectionTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/alerts',
    getProjectProjectAlertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project',
    getProjectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project',
    postProjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project',
    getProjectProjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project',
    putProjectProjectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project',
    deleteProjectProjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/download-sbom/:file_format/:download_cookie',
    getProjectProjectDownloadSbomFileFormatDownloadCookieHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/generate-sbom-download-url/:file_format',
    getProjectProjectGenerateSbomDownloadUrlFileFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/events',
    getProjectProjectEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/invite',
    postProjectProjectInviteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/invite/:invite_verification_code',
    postProjectProjectInviteInviteVerificationCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/invite/:invited_email',
    deleteProjectProjectInviteInvitedEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/privatelink-availability',
    getProjectProjectPrivatelinkAvailabilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service-types/:service_type/plans',
    getProjectProjectServiceTypesServiceTypePlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/pricing/service-types/:service_type/plans/:service_plan/clouds/:cloud',
    getProjectProjectPricingServiceTypesServiceTypePlansServicePlanCloudsCloudHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service-types/:service_type/plans/:service_plan',
    getProjectProjectServiceTypesServiceTypePlansServicePlanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service-types/:service_type',
    getProjectProjectServiceTypesServiceTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service-types',
    getProjectProjectServiceTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/tags',
    getProjectProjectTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/tags',
    putProjectProjectTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/project/:project/tags',
    patchProjectProjectTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/users',
    getProjectProjectUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/user/:user_email',
    putProjectProjectUserUserEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/user/:user_email',
    deleteProjectProjectUserUserEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/vpcs',
    getProjectProjectVpcsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/vpcs',
    postProjectProjectVpcsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/vpcs/:project_vpc_id',
    getProjectProjectVpcsProjectVpcIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id',
    deleteProjectProjectVpcsProjectVpcIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections',
    postProjectProjectVpcsProjectVpcIdPeeringConnectionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc',
    deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/project/:project/vpcs/:project_vpc_id/user-peer-network-cidrs',
    putProjectProjectVpcsProjectVpcIdUserPeerNetworkCidrsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-vpcs/:peer_vpc/peer-regions/:peer_region',
    deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerVpcsPeerVpcPeerRegionsPeerRegionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/peer-accounts/:peer_cloud_account/peer-resource-groups/:peer_resource_group/peer-vpcs/:peer_vpc',
    deleteProjectProjectVpcsProjectVpcIdPeeringConnectionsPeerAccountsPeerCloudAccountPeerResourceGroupsPeerResourceGroupPeerVpcsPeerVpcHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/vpcs/:project_vpc_id/peering-connections/refresh',
    postProjectProjectVpcsProjectVpcIdPeeringConnectionsRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/credits',
    getProjectProjectCreditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/credits',
    postProjectProjectCreditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/invoice/:invoice_number/:download_cookie',
    getProjectProjectInvoiceInvoiceNumberDownloadCookieHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/invoice',
    getProjectProjectInvoiceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/kms/ca',
    getProjectProjectKmsCaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id/access_check',
    postProjectProjectSecretsCmksCmkIdAccessCheckHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/secrets/cmks/accessors',
    getProjectProjectSecretsCmksAccessorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/secrets/cmks',
    getProjectProjectSecretsCmksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/secrets/cmks',
    postProjectProjectSecretsCmksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id',
    getProjectProjectSecretsCmksCmkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/secrets/cmks/:cmk_id',
    postProjectProjectSecretsCmksCmkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/secrets/cmks/:cmk_id',
    deleteProjectProjectSecretsCmksCmkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/secrets/cmks/:cmk_id/service_associations',
    getProjectProjectSecretsCmksCmkIdServiceAssociationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/application/redeploy',
    postProjectProjectServiceServiceNameApplicationRedeployHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query',
    getProjectProjectServiceServiceNameClickhouseQueryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/query',
    postProjectProjectServiceServiceNameClickhouseQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/db',
    getProjectProjectServiceServiceNameClickhouseDbHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/db',
    postProjectProjectServiceServiceNameClickhouseDbHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/db/:database',
    deleteProjectProjectServiceServiceNameClickhouseDbDatabaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid/password',
    putProjectProjectServiceServiceNameClickhouseUserUserUuidPasswordHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/query/stats',
    getProjectProjectServiceServiceNameClickhouseQueryStatsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/role/:role_uuid',
    deleteProjectProjectServiceServiceNameClickhouseRoleRoleUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/role',
    getProjectProjectServiceServiceNameClickhouseRoleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/tiered-storage/summary',
    getProjectProjectServiceServiceNameClickhouseTieredStorageSummaryHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/clickhouse/user',
    getProjectProjectServiceServiceNameClickhouseUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/clickhouse/user',
    postProjectProjectServiceServiceNameClickhouseUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/clickhouse/user/:user_uuid',
    deleteProjectProjectServiceServiceNameClickhouseUserUserUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/cancel',
    postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdCancelHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/cancel',
    postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdCancelHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/application',
    getProjectProjectServiceServiceNameFlinkApplicationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/flink/application',
    postProjectProjectServiceServiceNameFlinkApplicationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment',
    postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version',
    postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application',
    getProjectProjectServiceServiceNameFlinkJarApplicationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application',
    postProjectProjectServiceServiceNameFlinkJarApplicationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment',
    postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version',
    postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id',
    getProjectProjectServiceServiceNameFlinkApplicationApplicationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/project/:project/service/:service_name/flink/application/:application_id',
    putProjectProjectServiceServiceNameFlinkApplicationApplicationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id',
    deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    getProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id',
    deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    getProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/flink/application/:application_id/version/:application_version_id',
    deleteProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionApplicationVersionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    putProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id',
    deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id',
    deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    getProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/version/:application_version_id',
    deleteProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdVersionApplicationVersionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/flink/job/:job_id',
    getProjectProjectServiceServiceNameFlinkJobJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/flink/job',
    getProjectProjectServiceServiceNameFlinkJobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/flink/overview',
    getProjectProjectServiceServiceNameFlinkOverviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/deployment/:deployment_id/stop',
    postProjectProjectServiceServiceNameFlinkApplicationApplicationIdDeploymentDeploymentIdStopHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/flink/jar_application/:application_id/deployment/:deployment_id/stop',
    postProjectProjectServiceServiceNameFlinkJarApplicationApplicationIdDeploymentDeploymentIdStopHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/flink/application/:application_id/version/validate',
    postProjectProjectServiceServiceNameFlinkApplicationApplicationIdVersionValidateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/acl',
    getProjectProjectServiceServiceNameAclHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/acl',
    postProjectProjectServiceServiceNameAclHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/acl/:kafka_acl_id',
    deleteProjectProjectServiceServiceNameAclKafkaAclIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/connectors',
    getProjectProjectServiceServiceNameConnectorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/connectors',
    postProjectProjectServiceServiceNameConnectorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/connectors/:connector_name',
    putProjectProjectServiceServiceNameConnectorsConnectorNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/connectors/:connector_name',
    deleteProjectProjectServiceServiceNameConnectorsConnectorNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/available-connectors',
    getProjectProjectServiceServiceNameAvailableConnectorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/connector-plugins/:connector_name/configuration',
    getProjectProjectServiceServiceNameConnectorPluginsConnectorNameConfigurationHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/connectors/:connector_name/status',
    getProjectProjectServiceServiceNameConnectorsConnectorNameStatusHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/pause',
    postProjectProjectServiceServiceNameConnectorsConnectorNamePauseHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/restart',
    postProjectProjectServiceServiceNameConnectorsConnectorNameRestartHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/tasks/:task_id/restart',
    postProjectProjectServiceServiceNameConnectorsConnectorNameTasksTaskIdRestartHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/resume',
    postProjectProjectServiceServiceNameConnectorsConnectorNameResumeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/connectors/:connector_name/stop',
    postProjectProjectServiceServiceNameConnectorsConnectorNameStopHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/validate-custom-plugin-classes',
    postProjectProjectServiceServiceNameValidateCustomPluginClassesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl',
    getProjectProjectServiceServiceNameKafkaAclHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/kafka/acl',
    postProjectProjectServiceServiceNameKafkaAclHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    getProjectProjectServiceServiceNameKafkaAclKafkaAclIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/kafka/acl/:kafka_acl_id',
    deleteProjectProjectServiceServiceNameKafkaAclKafkaAclIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/quota',
    getProjectProjectServiceServiceNameQuotaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/quota',
    postProjectProjectServiceServiceNameQuotaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/quota',
    deleteProjectProjectServiceServiceNameQuotaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/quota/describe',
    getProjectProjectServiceServiceNameQuotaDescribeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/by-topic',
    getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageByTopicHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/storage-usage/total',
    getProjectProjectServiceServiceNameKafkaTieredStorageStorageUsageTotalHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/tiered-storage/summary',
    getProjectProjectServiceServiceNameKafkaTieredStorageSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/topic',
    getProjectProjectServiceServiceNameTopicHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/topic',
    postProjectProjectServiceServiceNameTopicHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/topic/:topic_name',
    getProjectProjectServiceServiceNameTopicTopicNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/topic/:topic_name',
    putProjectProjectServiceServiceNameTopicTopicNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/topic/:topic_name',
    deleteProjectProjectServiceServiceNameTopicTopicNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/messages',
    postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameMessagesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/kafka/rest/topics/:topic_name/produce',
    postProjectProjectServiceServiceNameKafkaRestTopicsTopicNameProduceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    getProjectProjectServiceServiceNameKafkaSchemaRegistryAclHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema-registry/acl',
    postProjectProjectServiceServiceNameKafkaSchemaRegistryAclHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema-registry/acl/:schema_registry_acl_id',
    deleteProjectProjectServiceServiceNameKafkaSchemaRegistryAclSchemaRegistryAclIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/compatibility/subjects/:subject_name/versions/:version_id',
    postProjectProjectServiceServiceNameKafkaSchemaCompatibilitySubjectsSubjectNameVersionsVersionIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config',
    getProjectProjectServiceServiceNameKafkaSchemaConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config',
    putProjectProjectServiceServiceNameKafkaSchemaConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/schemas/ids/:schema_id',
    getProjectProjectServiceServiceNameKafkaSchemaSchemasIdsSchemaIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    getProjectProjectServiceServiceNameKafkaSchemaConfigSubjectNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/project/:project/service/:service_name/kafka/schema/config/:subject_name',
    putProjectProjectServiceServiceNameKafkaSchemaConfigSubjectNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name',
    deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id',
    deleteProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions',
    postProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects/:subject_name/versions/:version_id/schema',
    getProjectProjectServiceServiceNameKafkaSchemaSubjectsSubjectNameVersionsVersionIdSchemaHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/kafka/schema/subjects',
    getProjectProjectServiceServiceNameKafkaSchemaSubjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    getProjectProjectServiceServiceNameMirrormakerReplicationFlowsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/mirrormaker/replication-flows',
    postProjectProjectServiceServiceNameMirrormakerReplicationFlowsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    getProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetClusterHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    putProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetClusterHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/mirrormaker/replication-flows/:source_cluster/:target_cluster',
    deleteProjectProjectServiceServiceNameMirrormakerReplicationFlowsSourceClusterTargetClusterHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/mysql/query/stats',
    postProjectProjectServiceServiceNameMysqlQueryStatsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/acl',
    getProjectProjectServiceServiceNameOpensearchAclHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/opensearch/acl',
    putProjectProjectServiceServiceNameOpensearchAclHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/opensearch/acl',
    postProjectProjectServiceServiceNameOpensearchAclHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_close',
    postProjectProjectServiceServiceNameOpensearchIndexPatternCloseHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/index/close_multiple',
    postProjectProjectServiceServiceNameIndexCloseMultipleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/index/:index_pattern',
    deleteProjectProjectServiceServiceNameIndexIndexPatternHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/index',
    getProjectProjectServiceServiceNameIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/opensearch/:index_pattern/_open',
    postProjectProjectServiceServiceNameOpensearchIndexPatternOpenHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/index/open_multiple',
    postProjectProjectServiceServiceNameIndexOpenMultipleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/security',
    getProjectProjectServiceServiceNameOpensearchSecurityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/opensearch/security/admin',
    putProjectProjectServiceServiceNameOpensearchSecurityAdminHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/opensearch/security/admin',
    postProjectProjectServiceServiceNameOpensearchSecurityAdminHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name',
    deleteProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_all',
    getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameAllHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_verify',
    postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameVerifyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore',
    postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_restore_check',
    postProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameRestoreCheckHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/:snapshot_name/_status',
    getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameSnapshotNameStatusHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/:repository_name/_status',
    getProjectProjectServiceServiceNameOpensearchSnapshotRepositoryNameStatusHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot',
    getProjectProjectServiceServiceNameOpensearchSnapshotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/_snapshot/restoration_in_progress',
    getProjectProjectServiceServiceNameOpensearchSnapshotRestorationInProgressHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/opensearch/tiered-storage/summary',
    getProjectProjectServiceServiceNameOpensearchTieredStorageSummaryHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/pg/available-extensions',
    getProjectProjectServiceServiceNamePgAvailableExtensionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/pg/query/stats',
    postProjectProjectServiceServiceNamePgQueryStatsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/query/stats',
    postProjectProjectServiceServiceNameQueryStatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/connection_pool',
    postProjectProjectServiceServiceNameConnectionPoolHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    putProjectProjectServiceServiceNameConnectionPoolPoolNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/service/:service_name/connection_pool/:pool_name',
    deleteProjectProjectServiceServiceNameConnectionPoolPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/thanos/storage/summary',
    getProjectProjectServiceServiceNameThanosStorageSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service_types',
    getProjectProjectServiceTypesHandler2(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/logs',
    postProjectProjectServiceServiceNameLogsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/tags',
    getProjectProjectServiceServiceNameTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/tags',
    putProjectProjectServiceServiceNameTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/project/:project/service/:service_name/tags',
    patchProjectProjectServiceServiceNameTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/alerts',
    getProjectProjectServiceServiceNameAlertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/backup_to_another_region/report',
    postProjectProjectServiceServiceNameBackupToAnotherRegionReportHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/backups',
    getProjectProjectServiceServiceNameBackupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/query/cancel',
    postProjectProjectServiceServiceNameQueryCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service',
    getProjectProjectServiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service',
    postProjectProjectServiceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/rotate-internal-secrets',
    postProjectProjectServiceServiceNameRotateInternalSecretsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/rotate-secret-service-encryption-key',
    postProjectProjectServiceServiceNameRotateSecretServiceEncryptionKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/service/:service_name/rotate-token-service-secrets',
    postProjectProjectServiceServiceNameRotateTokenServiceSecretsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/db',
    getProjectProjectServiceServiceNameDbHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/db',
    postProjectProjectServiceServiceNameDbHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/db/:dbname',
    deleteProjectProjectServiceServiceNameDbDbnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name',
    getProjectProjectServiceServiceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name',
    putProjectProjectServiceServiceNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name',
    deleteProjectProjectServiceServiceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/enable-writes',
    postProjectProjectServiceServiceNameEnableWritesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/migration',
    getProjectProjectServiceServiceNameMigrationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/maintenance/start',
    putProjectProjectServiceServiceNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/metrics',
    postProjectProjectServiceServiceNameMetricsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws/connections',
    getProjectProjectServiceServiceNamePrivatelinkAwsConnectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/privatelink/aws',
    getProjectProjectServiceServiceNamePrivatelinkAwsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/privatelink/aws',
    putProjectProjectServiceServiceNamePrivatelinkAwsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/privatelink/aws',
    postProjectProjectServiceServiceNamePrivatelinkAwsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/aws',
    deleteProjectProjectServiceServiceNamePrivatelinkAwsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id/approve',
    postProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdApproveHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure/connections',
    getProjectProjectServiceServiceNamePrivatelinkAzureConnectionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure/connections/:privatelink_connection_id',
    putProjectProjectServiceServiceNamePrivatelinkAzureConnectionsPrivatelinkConnectionIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/privatelink/azure',
    getProjectProjectServiceServiceNamePrivatelinkAzureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/privatelink/azure',
    putProjectProjectServiceServiceNamePrivatelinkAzureHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure',
    postProjectProjectServiceServiceNamePrivatelinkAzureHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/azure',
    deleteProjectProjectServiceServiceNamePrivatelinkAzureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/privatelink/azure/refresh',
    postProjectProjectServiceServiceNamePrivatelinkAzureRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/connections/:privatelink_connection_id/approve',
    postProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsPrivatelinkConnectionIdApproveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google/connections',
    getProjectProjectServiceServiceNamePrivatelinkGoogleConnectionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/project/:project/service/:service_name/privatelink/google',
    getProjectProjectServiceServiceNamePrivatelinkGoogleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google',
    postProjectProjectServiceServiceNamePrivatelinkGoogleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/privatelink/google',
    deleteProjectProjectServiceServiceNamePrivatelinkGoogleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/privatelink/google/refresh',
    postProjectProjectServiceServiceNamePrivatelinkGoogleRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/query/activity',
    postProjectProjectServiceServiceNameQueryActivityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/query/stats/reset',
    putProjectProjectServiceServiceNameQueryStatsResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/project/:project/service/:service_name/service_type',
    patchProjectProjectServiceServiceNameServiceTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/task',
    postProjectProjectServiceServiceNameTaskHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/task/:task_id',
    getProjectProjectServiceServiceNameTaskTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/user',
    postProjectProjectServiceServiceNameUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/user/:service_username',
    getProjectProjectServiceServiceNameUserServiceUsernameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username',
    putProjectProjectServiceServiceNameUserServiceUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/service/:service_name/user/:service_username',
    deleteProjectProjectServiceServiceNameUserServiceUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/service/:service_name/user/:service_username/credentials/reset',
    putProjectProjectServiceServiceNameUserServiceUsernameCredentialsResetHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/project/:project/integration',
    postProjectProjectIntegrationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/integration/:integration_id',
    getProjectProjectIntegrationIntegrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project/:project/integration/:integration_id',
    putProjectProjectIntegrationIntegrationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/integration/:integration_id',
    deleteProjectProjectIntegrationIntegrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/integration_endpoint',
    getProjectProjectIntegrationEndpointHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/integration_endpoint',
    postProjectProjectIntegrationEndpointHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    getProjectProjectIntegrationEndpointIntegrationEndpointIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    putProjectProjectIntegrationEndpointIntegrationEndpointIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/integration_endpoint/:integration_endpoint_id',
    deleteProjectProjectIntegrationEndpointIntegrationEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/integration_endpoint_types',
    getProjectProjectIntegrationEndpointTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/service/:service_name/integration',
    getProjectProjectServiceServiceNameIntegrationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/integration_types',
    getProjectProjectIntegrationTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/static-ips/:static_ip_address_id/association',
    postProjectProjectStaticIpsStaticIpAddressIdAssociationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id/association',
    deleteProjectProjectStaticIpsStaticIpAddressIdAssociationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/static-ip-availability',
    getProjectProjectStaticIpAvailabilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project/:project/static-ips/:static_ip_address_id',
    deleteProjectProjectStaticIpsStaticIpAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/project/:project/static-ips/:static_ip_address_id',
    patchProjectProjectStaticIpsStaticIpAddressIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project/:project/static-ips',
    getProjectProjectStaticIpsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/static-ips',
    postProjectProjectStaticIpsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project/:project/service/:service_name/upgrade-validation',
    postProjectProjectServiceServiceNameUpgradeValidationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
