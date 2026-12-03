import { Hono } from 'hono'
import {
  putOrganizationOrganizationIdAiGatewayBudgetHandler,
  getOrganizationOrganizationIdAiGatewayBudgetsHandler,
  patchOrganizationOrganizationIdAiGatewayKeysBudgetsHandler,
  getOrganizationOrganizationIdAiGatewayKeysHandler,
  putOrganizationOrganizationIdAiGatewayOwnerOwnerUserIdBudgetHandler,
  getOrganizationOrganizationIdApplicationUsersUserIdAccessTokensHandler,
  postOrganizationOrganizationIdApplicationUsersUserIdAccessTokensHandler,
  deleteOrganizationOrganizationIdApplicationUsersUserIdAccessTokensTokenPrefixHandler,
  getOrganizationOrganizationIdApplicationUsersHandler,
  postOrganizationOrganizationIdApplicationUsersHandler,
  getOrganizationOrganizationIdApplicationUsersUserIdHandler,
  deleteOrganizationOrganizationIdApplicationUsersUserIdHandler,
  patchOrganizationOrganizationIdApplicationUsersUserIdHandler,
  getOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsHandler,
  putOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsHandler,
  deleteOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsDomainIdHandler,
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownHandler,
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownDownloadHandler,
  getOrganizationOrganizationIdAddressesHandler,
  postOrganizationOrganizationIdAddressesHandler,
  getOrganizationOrganizationIdAddressAddressIdHandler,
  deleteOrganizationOrganizationIdAddressAddressIdHandler,
  patchOrganizationOrganizationIdAddressAddressIdHandler,
  postOrganizationOrganizationIdCustomCloudEnvironmentsHandler,
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdHandler,
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdHandler,
  deleteOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdHandler,
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissionsHandler,
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissionsHandler,
  postOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdProvisionHandler,
  getOrganizationOrganizationIdDomainsHandler,
  postOrganizationOrganizationIdDomainsHandler,
  deleteOrganizationOrganizationIdDomainsDomainIdHandler,
  patchOrganizationOrganizationIdDomainsDomainIdHandler,
  postOrganizationOrganizationIdDomainsDomainIdVerifyHandler,
  getOrganizationOrganizationIdUserGroupsHandler,
  postOrganizationOrganizationIdUserGroupsHandler,
  getOrganizationOrganizationIdUserGroupsUserGroupIdHandler,
  deleteOrganizationOrganizationIdUserGroupsUserGroupIdHandler,
  patchOrganizationOrganizationIdUserGroupsUserGroupIdHandler,
  getOrganizationOrganizationIdUserGroupsUserGroupIdMembersHandler,
  patchOrganizationOrganizationIdUserGroupsUserGroupIdMembersHandler,
  getOrganizationOrganizationIdKafkaConnectCustomConnectorsHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassNameHandler,
  putOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassNameHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginClassesHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameClassesHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameHandler,
  putOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameHandler,
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClassesHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesHandler,
  postOrganizationOrganizationIdKafkaConnectCustomPluginFilesHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdHandler,
  putOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdHandler,
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatestHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesHandler,
  getOrganizationOrganizationIdKafkaConnectCustomPluginsHandler,
  getOrganizationOrganizationIdKafkaConnectPluginDeploymentsHandler,
  getOrganizationOrganizationIdBillingGroupsHandler,
  postOrganizationOrganizationIdBillingGroupsHandler,
  getOrganizationOrganizationIdBillingGroupBillingGroupIdHandler,
  putOrganizationOrganizationIdBillingGroupBillingGroupIdHandler,
  deleteOrganizationOrganizationIdBillingGroupBillingGroupIdHandler,
  getOrganizationOrganizationIdInvoiceInvoiceNumberCsvHandler,
  getOrganizationOrganizationIdInvoiceInvoiceNumberHandler,
  getOrganizationOrganizationIdInvoiceInvoiceNumberLinesHandler,
  getOrganizationOrganizationIdInvoicesHandler,
  getOrganizationOrganizationIdInvoiceInvoiceNumberPdfHandler,
  getOrganizationOrganizationIdEmissionsHandler,
  getOrganizationOrganizationIdPaymentMethodBankTransferPaymentMethodIdHandler,
  getOrganizationOrganizationIdPaymentMethodBankTransfersHandler,
  getOrganizationOrganizationIdPaymentMethodCreditCardsHandler,
  postOrganizationOrganizationIdPaymentMethodCreditCardsHandler,
  getOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodIdHandler,
  deleteOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodIdHandler,
  getOrganizationOrganizationIdPaymentMethodCustomPaymentMethodIdHandler,
  getOrganizationOrganizationIdPaymentMethodCustomHandler,
  getOrganizationOrganizationIdPaymentMethodsHandler,
  getOrganizationOrganizationIdVpcCloudsHandler,
  getOrganizationOrganizationIdVpcsHandler,
  postOrganizationOrganizationIdVpcsHandler,
  getOrganizationOrganizationIdVpcOrganizationVpcIdHandler,
  putOrganizationOrganizationIdVpcOrganizationVpcIdHandler,
  deleteOrganizationOrganizationIdVpcOrganizationVpcIdHandler,
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsHandler,
  deleteOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdHandler,
  putOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdUserPeerNetworkCidrsHandler,
  putOrganizationOrganizationIdVpcOrganizationVpcIdUserPeerNetworkCidrsHandler,
  getOrganizationOrganizationIdVpcPeeringConnectionTypesHandler,
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsRefreshHandler,
  getOrganizationOrganizationIdDiscoveredOrganizationsHandler,
  getOrganizationOrganizationIdConfigAuthenticationHandler,
  patchOrganizationOrganizationIdConfigAuthenticationHandler,
  postOrganizationOrganizationIdBillingReportHandler,
  getOrganizationOrganizationIdHandler,
  deleteOrganizationOrganizationIdHandler,
  patchOrganizationOrganizationIdHandler,
  postOrganizationOrganizationIdEventLogsDownloadHandler,
  postOrganizationOrganizationIdEventLogsHandler,
  getOrganizationOrganizationIdGovernanceAccessHandler,
  postOrganizationOrganizationIdGovernanceAccessHandler,
  getOrganizationOrganizationIdGovernanceAccessAccessIdCredentialsHandler,
  getOrganizationOrganizationIdGovernanceAccessAccessIdHandler,
  deleteOrganizationOrganizationIdGovernanceAccessAccessIdHandler,
  getOrganizationOrganizationIdConfigApiClientIpAllowlistHandler,
  putOrganizationOrganizationIdConfigApiClientIpAllowlistHandler,
  getOrganizationOrganizationIdProjectsHandler,
  postOrganizationOrganizationIdProjectsHandler,
  getOrganizationOrganizationIdProjectProjectIdHandler,
  deleteOrganizationOrganizationIdProjectProjectIdHandler,
  patchOrganizationOrganizationIdProjectProjectIdHandler,
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsCountsHandler,
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsHandler,
  postOrganizationOrganizationIdInvitationUserEmailHandler,
  deleteOrganizationOrganizationIdInvitationUserEmailHandler,
  getOrganizationOrganizationIdInvitationHandler,
  postOrganizationOrganizationIdInvitationHandler,
  postOrganizationOrganizationIdProjectProjectIdEventLogsDownloadHandler,
  postOrganizationOrganizationIdProjectProjectIdEventLogsHandler,
  getOrganizationOrganizationIdApplicationVcsIntegrationsHandler,
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdBranchesHandler,
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaContainerManifestFilesHandler,
  postOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaScanContainerManifestHandler,
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesHandler,
  getOrganizationOrganizationIdPermissionsResourceTypeResourceIdHandler,
  putOrganizationOrganizationIdPermissionsResourceTypeResourceIdHandler,
  patchOrganizationOrganizationIdPermissionsResourceTypeResourceIdHandler,
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentHandler,
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentHandler,
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleHandler,
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleScheduleIdHandler,
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdHandler,
  postOrganizationOrganizationIdProjectProjectManagedAgentsEnvironmentEnvironmentIntegrationHandler,
  getOrganizationOrganizationIdProjectProjectManagedAgentsIntegrationCatalogHandler,
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessageHandler,
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessageHandler,
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionHandler,
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionHandler,
  getOrganizationOrganizationIdUpgradePipelineStepsHandler,
  postOrganizationOrganizationIdUpgradePipelineStepsHandler,
  getOrganizationOrganizationIdUpgradePipelineStepsStepIdHandler,
  deleteOrganizationOrganizationIdUpgradePipelineStepsStepIdHandler,
  patchOrganizationOrganizationIdUpgradePipelineStepsStepIdHandler,
  getOrganizationOrganizationIdUserMemberUserIdUserGroupsHandler,
  getOrganizationOrganizationIdUserMemberUserIdPermissionsHandler,
  getOrganizationOrganizationIdUserMemberUserIdAuthenticationMethodsHandler,
  getOrganizationOrganizationIdUserMemberUserIdHandler,
  deleteOrganizationOrganizationIdUserMemberUserIdHandler,
  patchOrganizationOrganizationIdUserMemberUserIdHandler,
  getOrganizationOrganizationIdUserHandler,
  postOrganizationOrganizationIdUserMemberUserIdResetPasswordHandler,
  deleteOrganizationOrganizationIdUserMemberUserIdAccessTokenTokenPrefixHandler,
  getOrganizationOrganizationIdUserMemberUserIdAccessTokensHandler,
} from '../routes'

export const organizationHandler = new Hono()
  .put(
    '/organization/:organization_id/ai-gateway/budget',
    putOrganizationOrganizationIdAiGatewayBudgetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/ai-gateway/budgets',
    getOrganizationOrganizationIdAiGatewayBudgetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/ai-gateway/keys/budgets',
    patchOrganizationOrganizationIdAiGatewayKeysBudgetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/ai-gateway/keys',
    getOrganizationOrganizationIdAiGatewayKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organization/:organization_id/ai-gateway/owner/:owner_user_id/budget',
    putOrganizationOrganizationIdAiGatewayOwnerOwnerUserIdBudgetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    getOrganizationOrganizationIdApplicationUsersUserIdAccessTokensHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/application-users/:user_id/access-tokens',
    postOrganizationOrganizationIdApplicationUsersUserIdAccessTokensHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id/access-tokens/:token_prefix',
    deleteOrganizationOrganizationIdApplicationUsersUserIdAccessTokensTokenPrefixHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/application-users',
    getOrganizationOrganizationIdApplicationUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/application-users',
    postOrganizationOrganizationIdApplicationUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/application-users/:user_id',
    getOrganizationOrganizationIdApplicationUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/application-users/:user_id',
    deleteOrganizationOrganizationIdApplicationUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/application-users/:user_id',
    patchOrganizationOrganizationIdApplicationUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    getOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains',
    putOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization/:organization_id/authentication-methods/:authentication_method_id/domains/:domain_id',
    deleteOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsDomainIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown',
    getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id/fee-breakdown/download',
    getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownDownloadHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/addresses',
    getOrganizationOrganizationIdAddressesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/addresses',
    postOrganizationOrganizationIdAddressesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/address/:address_id',
    getOrganizationOrganizationIdAddressAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/address/:address_id',
    deleteOrganizationOrganizationIdAddressAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/address/:address_id',
    patchOrganizationOrganizationIdAddressAddressIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments',
    postOrganizationOrganizationIdCustomCloudEnvironmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id',
    deleteOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/permissions',
    putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/custom-cloud-environments/:custom_cloud_environment_id/provision',
    postOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdProvisionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/domains',
    getOrganizationOrganizationIdDomainsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/domains',
    postOrganizationOrganizationIdDomainsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/domains/:domain_id',
    deleteOrganizationOrganizationIdDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/domains/:domain_id',
    patchOrganizationOrganizationIdDomainsDomainIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/domains/:domain_id/verify',
    postOrganizationOrganizationIdDomainsDomainIdVerifyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/user-groups',
    getOrganizationOrganizationIdUserGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/user-groups',
    postOrganizationOrganizationIdUserGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id',
    getOrganizationOrganizationIdUserGroupsUserGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/user-groups/:user_group_id',
    deleteOrganizationOrganizationIdUserGroupsUserGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id',
    patchOrganizationOrganizationIdUserGroupsUserGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    getOrganizationOrganizationIdUserGroupsUserGroupIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/user-groups/:user_group_id/members',
    patchOrganizationOrganizationIdUserGroupsUserGroupIdMembersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-connectors',
    getOrganizationOrganizationIdKafkaConnectCustomConnectorsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    getOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes/:plugin_class_name',
    putOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-classes',
    getOrganizationOrganizationIdKafkaConnectCustomPluginClassesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/classes',
    getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameClassesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    putOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name',
    deleteOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id/classes',
    getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClassesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    getOrganizationOrganizationIdKafkaConnectCustomPluginFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/kafka-connect/custom-plugin-files',
    postOrganizationOrganizationIdKafkaConnectCustomPluginFilesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    putOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization/:organization_id/kafka-connect/custom-plugin-files/:plugin_file_id',
    deleteOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files/latest',
    getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatestHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins/:plugin_name/files',
    getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/kafka-connect/custom-plugins',
    getOrganizationOrganizationIdKafkaConnectCustomPluginsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/kafka-connect/plugin-deployments',
    getOrganizationOrganizationIdKafkaConnectPluginDeploymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/billing-groups',
    getOrganizationOrganizationIdBillingGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/billing-groups',
    postOrganizationOrganizationIdBillingGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/billing-group/:billing_group_id',
    getOrganizationOrganizationIdBillingGroupBillingGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organization/:organization_id/billing-group/:billing_group_id',
    putOrganizationOrganizationIdBillingGroupBillingGroupIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization/:organization_id/billing-group/:billing_group_id',
    deleteOrganizationOrganizationIdBillingGroupBillingGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/csv',
    getOrganizationOrganizationIdInvoiceInvoiceNumberCsvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number',
    getOrganizationOrganizationIdInvoiceInvoiceNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/lines',
    getOrganizationOrganizationIdInvoiceInvoiceNumberLinesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/invoices',
    getOrganizationOrganizationIdInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/invoice/:invoice_number/pdf',
    getOrganizationOrganizationIdInvoiceInvoiceNumberPdfHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/emissions',
    getOrganizationOrganizationIdEmissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfer/:payment_method_id',
    getOrganizationOrganizationIdPaymentMethodBankTransferPaymentMethodIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/payment-method/bank-transfers',
    getOrganizationOrganizationIdPaymentMethodBankTransfersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/payment-method/credit-cards',
    getOrganizationOrganizationIdPaymentMethodCreditCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/payment-method/credit-cards',
    postOrganizationOrganizationIdPaymentMethodCreditCardsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    getOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization/:organization_id/payment-method/credit-card/:payment_method_id',
    deleteOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/payment-method/custom/:payment_method_id',
    getOrganizationOrganizationIdPaymentMethodCustomPaymentMethodIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/payment-method/custom',
    getOrganizationOrganizationIdPaymentMethodCustomHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/payment-methods',
    getOrganizationOrganizationIdPaymentMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/vpc-clouds',
    getOrganizationOrganizationIdVpcCloudsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/vpcs',
    getOrganizationOrganizationIdVpcsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/vpcs',
    postOrganizationOrganizationIdVpcsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    getOrganizationOrganizationIdVpcOrganizationVpcIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    putOrganizationOrganizationIdVpcOrganizationVpcIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id',
    deleteOrganizationOrganizationIdVpcOrganizationVpcIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections',
    postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id',
    deleteOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connection/:peering_connection_id/user-peer-network-cidrs',
    putOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdUserPeerNetworkCidrsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/vpc/:organization_vpc_id/user-peer-network-cidrs',
    putOrganizationOrganizationIdVpcOrganizationVpcIdUserPeerNetworkCidrsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/vpc-peering-connection-types',
    getOrganizationOrganizationIdVpcPeeringConnectionTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/vpc/:organization_vpc_id/peering-connections/refresh',
    postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsRefreshHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/discovered-organizations',
    getOrganizationOrganizationIdDiscoveredOrganizationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/config/authentication',
    getOrganizationOrganizationIdConfigAuthenticationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/config/authentication',
    patchOrganizationOrganizationIdConfigAuthenticationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/billing-report',
    postOrganizationOrganizationIdBillingReportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id',
    getOrganizationOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id',
    deleteOrganizationOrganizationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id',
    patchOrganizationOrganizationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/event-logs/download',
    postOrganizationOrganizationIdEventLogsDownloadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/event-logs',
    postOrganizationOrganizationIdEventLogsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/governance/access',
    getOrganizationOrganizationIdGovernanceAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/governance/access',
    postOrganizationOrganizationIdGovernanceAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id/credentials',
    getOrganizationOrganizationIdGovernanceAccessAccessIdCredentialsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/governance/access/:access_id',
    getOrganizationOrganizationIdGovernanceAccessAccessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/governance/access/:access_id',
    deleteOrganizationOrganizationIdGovernanceAccessAccessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    getOrganizationOrganizationIdConfigApiClientIpAllowlistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organization/:organization_id/config/api-client-ip-allowlist',
    putOrganizationOrganizationIdConfigApiClientIpAllowlistHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/projects',
    getOrganizationOrganizationIdProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/projects',
    postOrganizationOrganizationIdProjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/project/:project_id',
    getOrganizationOrganizationIdProjectProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/project/:project_id',
    deleteOrganizationOrganizationIdProjectProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/project/:project_id',
    patchOrganizationOrganizationIdProjectProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs/counts',
    postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsCountsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/project/:project_id/service/:service_id/logs',
    postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/invitation/:user_email',
    postOrganizationOrganizationIdInvitationUserEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/invitation/:user_email',
    deleteOrganizationOrganizationIdInvitationUserEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/invitation',
    getOrganizationOrganizationIdInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/invitation',
    postOrganizationOrganizationIdInvitationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs/download',
    postOrganizationOrganizationIdProjectProjectIdEventLogsDownloadHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/project/:project_id/event-logs',
    postOrganizationOrganizationIdProjectProjectIdEventLogsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations',
    getOrganizationOrganizationIdApplicationVcsIntegrationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/branches',
    getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdBranchesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/container-manifest-files',
    getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaContainerManifestFilesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories/:remote_repository_id/refs/:commit_sha/scan-container-manifest',
    postOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaScanContainerManifestHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/application/vcs-integrations/:vcs_integration_id/repositories',
    getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    getOrganizationOrganizationIdPermissionsResourceTypeResourceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    putOrganizationOrganizationIdPermissionsResourceTypeResourceIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/organization/:organization_id/permissions/:resource_type/:resource_id',
    patchOrganizationOrganizationIdPermissionsResourceTypeResourceIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    getOrganizationOrganizationIdProjectProjectManagedAgentsAgentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent',
    postOrganizationOrganizationIdProjectProjectManagedAgentsAgentHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule',
    postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/schedule/:schedule_id',
    patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleScheduleIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id',
    patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/environment/:environment/integration',
    postOrganizationOrganizationIdProjectProjectManagedAgentsEnvironmentEnvironmentIntegrationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/integration/catalog',
    getOrganizationOrganizationIdProjectProjectManagedAgentsIntegrationCatalogHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessageHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session/:session_id/message',
    postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessageHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/organization/:organization_id/project/:project/managed-agents/agent/:agent_id/session',
    postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps',
    getOrganizationOrganizationIdUpgradePipelineStepsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/upgrade-pipeline/steps',
    postOrganizationOrganizationIdUpgradePipelineStepsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    getOrganizationOrganizationIdUpgradePipelineStepsStepIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    deleteOrganizationOrganizationIdUpgradePipelineStepsStepIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/upgrade-pipeline/steps/:step_id',
    patchOrganizationOrganizationIdUpgradePipelineStepsStepIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/user-groups',
    getOrganizationOrganizationIdUserMemberUserIdUserGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/permissions',
    getOrganizationOrganizationIdUserMemberUserIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/authentication_methods',
    getOrganizationOrganizationIdUserMemberUserIdAuthenticationMethodsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/user/:member_user_id',
    getOrganizationOrganizationIdUserMemberUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id',
    deleteOrganizationOrganizationIdUserMemberUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organization/:organization_id/user/:member_user_id',
    patchOrganizationOrganizationIdUserMemberUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/:organization_id/user',
    getOrganizationOrganizationIdUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/:organization_id/user/:member_user_id/reset_password',
    postOrganizationOrganizationIdUserMemberUserIdResetPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/:organization_id/user/:member_user_id/access-token/:token_prefix',
    deleteOrganizationOrganizationIdUserMemberUserIdAccessTokenTokenPrefixHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organization/:organization_id/user/:member_user_id/access-tokens',
    getOrganizationOrganizationIdUserMemberUserIdAccessTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
