import { Hono } from 'hono'
import {
  getAdminRealmsHandler,
  postAdminRealmsHandler,
  getAdminRealmsRealmHandler,
  putAdminRealmsRealmHandler,
  deleteAdminRealmsRealmHandler,
  getAdminRealmsRealmAdminEventsHandler,
  deleteAdminRealmsRealmAdminEventsHandler,
  deleteAdminRealmsRealmAttackDetectionBruteForceUsersHandler,
  getAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler,
  deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler,
  getAdminRealmsRealmAuthenticationAuthenticatorProvidersHandler,
  getAdminRealmsRealmAuthenticationClientAuthenticatorProvidersHandler,
  postAdminRealmsRealmAuthenticationConfigHandler,
  getAdminRealmsRealmAuthenticationConfigDescriptionProviderIdHandler,
  getAdminRealmsRealmAuthenticationConfigIdHandler,
  putAdminRealmsRealmAuthenticationConfigIdHandler,
  deleteAdminRealmsRealmAuthenticationConfigIdHandler,
  postAdminRealmsRealmAuthenticationExecutionsHandler,
  getAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler,
  deleteAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler,
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigHandler,
  getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigIdHandler,
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler,
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler,
  getAdminRealmsRealmAuthenticationFlowsHandler,
  postAdminRealmsRealmAuthenticationFlowsHandler,
  postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyHandler,
  getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler,
  putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler,
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler,
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler,
  getAdminRealmsRealmAuthenticationFlowsIdHandler,
  putAdminRealmsRealmAuthenticationFlowsIdHandler,
  deleteAdminRealmsRealmAuthenticationFlowsIdHandler,
  getAdminRealmsRealmAuthenticationFormActionProvidersHandler,
  getAdminRealmsRealmAuthenticationFormProvidersHandler,
  getAdminRealmsRealmAuthenticationPerClientConfigDescriptionHandler,
  postAdminRealmsRealmAuthenticationRegisterRequiredActionHandler,
  getAdminRealmsRealmAuthenticationRequiredActionsHandler,
  getAdminRealmsRealmAuthenticationRequiredActionsAliasHandler,
  putAdminRealmsRealmAuthenticationRequiredActionsAliasHandler,
  deleteAdminRealmsRealmAuthenticationRequiredActionsAliasHandler,
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler,
  putAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler,
  deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler,
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescriptionHandler,
  postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriorityHandler,
  postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriorityHandler,
  getAdminRealmsRealmAuthenticationUnregisteredRequiredActionsHandler,
  postAdminRealmsRealmClientDescriptionConverterHandler,
  getAdminRealmsRealmClientPoliciesPoliciesHandler,
  putAdminRealmsRealmClientPoliciesPoliciesHandler,
  getAdminRealmsRealmClientPoliciesProfilesHandler,
  putAdminRealmsRealmClientPoliciesProfilesHandler,
  getAdminRealmsRealmClientRegistrationPolicyProvidersHandler,
  getAdminRealmsRealmClientScopesHandler,
  postAdminRealmsRealmClientScopesHandler,
  getAdminRealmsRealmClientScopesClientScopeIdHandler,
  putAdminRealmsRealmClientScopesClientScopeIdHandler,
  deleteAdminRealmsRealmClientScopesClientScopeIdHandler,
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModelsHandler,
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler,
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler,
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler,
  putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler,
  deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler,
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocolHandler,
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsHandler,
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler,
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler,
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler,
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailableHandler,
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientCompositeHandler,
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler,
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler,
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler,
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailableHandler,
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmCompositeHandler,
  getAdminRealmsRealmClientSessionStatsHandler,
  getAdminRealmsRealmClientTemplatesHandler,
  postAdminRealmsRealmClientTemplatesHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdHandler,
  putAdminRealmsRealmClientTemplatesClientScopeIdHandler,
  deleteAdminRealmsRealmClientTemplatesClientScopeIdHandler,
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModelsHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler,
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler,
  putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler,
  deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocolHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler,
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler,
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailableHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientCompositeHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler,
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler,
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailableHandler,
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmCompositeHandler,
  getAdminRealmsRealmClientTypesHandler,
  putAdminRealmsRealmClientTypesHandler,
  getAdminRealmsRealmClientsHandler,
  postAdminRealmsRealmClientsHandler,
  getAdminRealmsRealmClientsInitialAccessHandler,
  postAdminRealmsRealmClientsInitialAccessHandler,
  deleteAdminRealmsRealmClientsInitialAccessIdHandler,
  getAdminRealmsRealmClientsClientUuidHandler,
  putAdminRealmsRealmClientsClientUuidHandler,
  deleteAdminRealmsRealmClientsClientUuidHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler,
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler,
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerImportHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler,
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler,
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluateHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProvidersHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearchHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler,
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler,
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluateHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProvidersHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearchHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler,
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearchHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler,
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler,
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributesHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissionsHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopesHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler,
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearchHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler,
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler,
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissionsHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResourcesHandler,
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettingsHandler,
  getAdminRealmsRealmClientsClientUuidCertificatesAttrHandler,
  postAdminRealmsRealmClientsClientUuidCertificatesAttrDownloadHandler,
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateHandler,
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownloadHandler,
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadHandler,
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificateHandler,
  getAdminRealmsRealmClientsClientUuidClientSecretHandler,
  postAdminRealmsRealmClientsClientUuidClientSecretHandler,
  getAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler,
  deleteAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler,
  getAdminRealmsRealmClientsClientUuidDefaultClientScopesHandler,
  putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler,
  deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler,
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessTokenHandler,
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdTokenHandler,
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponseHandler,
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfoHandler,
  getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappersHandler,
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler,
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler,
  getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderIdHandler,
  getAdminRealmsRealmClientsClientUuidManagementPermissionsHandler,
  putAdminRealmsRealmClientsClientUuidManagementPermissionsHandler,
  postAdminRealmsRealmClientsClientUuidNodesHandler,
  deleteAdminRealmsRealmClientsClientUuidNodesNodeHandler,
  getAdminRealmsRealmClientsClientUuidOfflineSessionCountHandler,
  getAdminRealmsRealmClientsClientUuidOfflineSessionsHandler,
  getAdminRealmsRealmClientsClientUuidOptionalClientScopesHandler,
  putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler,
  deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler,
  postAdminRealmsRealmClientsClientUuidProtocolMappersAddModelsHandler,
  getAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler,
  postAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler,
  getAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler,
  putAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler,
  deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler,
  getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocolHandler,
  postAdminRealmsRealmClientsClientUuidPushRevocationHandler,
  postAdminRealmsRealmClientsClientUuidRegistrationAccessTokenHandler,
  getAdminRealmsRealmClientsClientUuidRolesHandler,
  postAdminRealmsRealmClientsClientUuidRolesHandler,
  getAdminRealmsRealmClientsClientUuidRolesRoleNameHandler,
  putAdminRealmsRealmClientsClientUuidRolesRoleNameHandler,
  deleteAdminRealmsRealmClientsClientUuidRolesRoleNameHandler,
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler,
  postAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler,
  deleteAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler,
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuidHandler,
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealmHandler,
  getAdminRealmsRealmClientsClientUuidRolesRoleNameGroupsHandler,
  getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler,
  putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler,
  getAdminRealmsRealmClientsClientUuidRolesRoleNameUsersHandler,
  getAdminRealmsRealmClientsClientUuidScopeMappingsHandler,
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler,
  postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler,
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler,
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailableHandler,
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientCompositeHandler,
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler,
  postAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler,
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler,
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailableHandler,
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmCompositeHandler,
  getAdminRealmsRealmClientsClientUuidServiceAccountUserHandler,
  getAdminRealmsRealmClientsClientUuidSessionCountHandler,
  getAdminRealmsRealmClientsClientUuidTestNodesAvailableHandler,
  getAdminRealmsRealmClientsClientUuidUserSessionsHandler,
  getAdminRealmsRealmComponentsHandler,
  postAdminRealmsRealmComponentsHandler,
  getAdminRealmsRealmComponentsIdHandler,
  putAdminRealmsRealmComponentsIdHandler,
  deleteAdminRealmsRealmComponentsIdHandler,
  getAdminRealmsRealmComponentsIdSubComponentTypesHandler,
  getAdminRealmsRealmCredentialRegistratorsHandler,
  getAdminRealmsRealmDefaultDefaultClientScopesHandler,
  putAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler,
  deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler,
  getAdminRealmsRealmDefaultGroupsHandler,
  putAdminRealmsRealmDefaultGroupsGroupIdHandler,
  deleteAdminRealmsRealmDefaultGroupsGroupIdHandler,
  getAdminRealmsRealmDefaultOptionalClientScopesHandler,
  putAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler,
  deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler,
  getAdminRealmsRealmEventsHandler,
  deleteAdminRealmsRealmEventsHandler,
  getAdminRealmsRealmEventsConfigHandler,
  putAdminRealmsRealmEventsConfigHandler,
  getAdminRealmsRealmGroupByPathPathHandler,
  getAdminRealmsRealmGroupsHandler,
  postAdminRealmsRealmGroupsHandler,
  getAdminRealmsRealmGroupsCountHandler,
  getAdminRealmsRealmGroupsGroupIdHandler,
  putAdminRealmsRealmGroupsGroupIdHandler,
  deleteAdminRealmsRealmGroupsGroupIdHandler,
  getAdminRealmsRealmGroupsGroupIdChildrenHandler,
  postAdminRealmsRealmGroupsGroupIdChildrenHandler,
  getAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler,
  putAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler,
  getAdminRealmsRealmGroupsGroupIdMembersHandler,
  getAdminRealmsRealmGroupsGroupIdRoleMappingsHandler,
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler,
  postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler,
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler,
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler,
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler,
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler,
  postAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler,
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler,
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailableHandler,
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmCompositeHandler,
  postAdminRealmsRealmIdentityProviderImportConfigHandler,
  getAdminRealmsRealmIdentityProviderInstancesHandler,
  postAdminRealmsRealmIdentityProviderInstancesHandler,
  getAdminRealmsRealmIdentityProviderInstancesAliasHandler,
  putAdminRealmsRealmIdentityProviderInstancesAliasHandler,
  deleteAdminRealmsRealmIdentityProviderInstancesAliasHandler,
  getAdminRealmsRealmIdentityProviderInstancesAliasExportHandler,
  getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler,
  putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler,
  getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypesHandler,
  getAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler,
  postAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler,
  getAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler,
  putAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler,
  deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler,
  getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeysHandler,
  getAdminRealmsRealmIdentityProviderProvidersProviderIdHandler,
  postAdminRealmsRealmIdentityProviderUploadCertificateHandler,
  getAdminRealmsRealmKeysHandler,
  getAdminRealmsRealmLocalizationHandler,
  getAdminRealmsRealmLocalizationLocaleHandler,
  postAdminRealmsRealmLocalizationLocaleHandler,
  deleteAdminRealmsRealmLocalizationLocaleHandler,
  getAdminRealmsRealmLocalizationLocaleKeyHandler,
  putAdminRealmsRealmLocalizationLocaleKeyHandler,
  deleteAdminRealmsRealmLocalizationLocaleKeyHandler,
  postAdminRealmsRealmLogoutAllHandler,
  getAdminRealmsRealmOrganizationsHandler,
  postAdminRealmsRealmOrganizationsHandler,
  getAdminRealmsRealmOrganizationsCountHandler,
  getAdminRealmsRealmOrganizationsMembersMemberIdOrganizationsHandler,
  getAdminRealmsRealmOrganizationsOrgIdHandler,
  putAdminRealmsRealmOrganizationsOrgIdHandler,
  deleteAdminRealmsRealmOrganizationsOrgIdHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsHandler,
  postAdminRealmsRealmOrganizationsOrgIdGroupsHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPathHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler,
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler,
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler,
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersHandler,
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler,
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler,
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler,
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler,
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler,
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailableHandler,
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmCompositeHandler,
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler,
  postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler,
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler,
  putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler,
  deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler,
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroupsHandler,
  getAdminRealmsRealmOrganizationsOrgIdInvitationsHandler,
  getAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler,
  deleteAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler,
  postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResendHandler,
  getAdminRealmsRealmOrganizationsOrgIdMembersHandler,
  postAdminRealmsRealmOrganizationsOrgIdMembersHandler,
  getAdminRealmsRealmOrganizationsOrgIdMembersCountHandler,
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserHandler,
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserHandler,
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler,
  deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler,
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroupsHandler,
  putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipTypeHandler,
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizationsHandler,
  postAdminRealmsRealmPartialExportHandler,
  postAdminRealmsRealmPartialImportHandler,
  postAdminRealmsRealmPushRevocationHandler,
  getAdminRealmsRealmRolesHandler,
  postAdminRealmsRealmRolesHandler,
  getAdminRealmsRealmRolesByIdRoleIdHandler,
  putAdminRealmsRealmRolesByIdRoleIdHandler,
  deleteAdminRealmsRealmRolesByIdRoleIdHandler,
  getAdminRealmsRealmRolesByIdRoleIdCompositesHandler,
  postAdminRealmsRealmRolesByIdRoleIdCompositesHandler,
  deleteAdminRealmsRealmRolesByIdRoleIdCompositesHandler,
  getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuidHandler,
  getAdminRealmsRealmRolesByIdRoleIdCompositesRealmHandler,
  getAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler,
  putAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler,
  getAdminRealmsRealmRolesRoleNameHandler,
  putAdminRealmsRealmRolesRoleNameHandler,
  deleteAdminRealmsRealmRolesRoleNameHandler,
  getAdminRealmsRealmRolesRoleNameCompositesHandler,
  postAdminRealmsRealmRolesRoleNameCompositesHandler,
  deleteAdminRealmsRealmRolesRoleNameCompositesHandler,
  getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuidHandler,
  getAdminRealmsRealmRolesRoleNameCompositesRealmHandler,
  getAdminRealmsRealmRolesRoleNameGroupsHandler,
  getAdminRealmsRealmRolesRoleNameManagementPermissionsHandler,
  putAdminRealmsRealmRolesRoleNameManagementPermissionsHandler,
  getAdminRealmsRealmRolesRoleNameUsersHandler,
  deleteAdminRealmsRealmSessionsSessionHandler,
  postAdminRealmsRealmTestSMTPConnectionHandler,
  getAdminRealmsRealmUsersHandler,
  postAdminRealmsRealmUsersHandler,
  getAdminRealmsRealmUsersManagementPermissionsHandler,
  putAdminRealmsRealmUsersManagementPermissionsHandler,
  getAdminRealmsRealmUsersCountHandler,
  getAdminRealmsRealmUsersProfileHandler,
  putAdminRealmsRealmUsersProfileHandler,
  getAdminRealmsRealmUsersProfileMetadataHandler,
  getAdminRealmsRealmUsersUserIdHandler,
  putAdminRealmsRealmUsersUserIdHandler,
  deleteAdminRealmsRealmUsersUserIdHandler,
  getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypesHandler,
  getAdminRealmsRealmUsersUserIdConsentsHandler,
  deleteAdminRealmsRealmUsersUserIdConsentsClientHandler,
  getAdminRealmsRealmUsersUserIdCredentialsHandler,
  deleteAdminRealmsRealmUsersUserIdCredentialsCredentialIdHandler,
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler,
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirstHandler,
  putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelHandler,
  putAdminRealmsRealmUsersUserIdDisableCredentialTypesHandler,
  putAdminRealmsRealmUsersUserIdExecuteActionsEmailHandler,
  getAdminRealmsRealmUsersUserIdFederatedIdentityHandler,
  postAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler,
  deleteAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler,
  getAdminRealmsRealmUsersUserIdGroupsHandler,
  getAdminRealmsRealmUsersUserIdGroupsCountHandler,
  putAdminRealmsRealmUsersUserIdGroupsGroupIdHandler,
  deleteAdminRealmsRealmUsersUserIdGroupsGroupIdHandler,
  postAdminRealmsRealmUsersUserIdImpersonationHandler,
  postAdminRealmsRealmUsersUserIdLogoutHandler,
  getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuidHandler,
  putAdminRealmsRealmUsersUserIdResetPasswordHandler,
  putAdminRealmsRealmUsersUserIdResetPasswordEmailHandler,
  getAdminRealmsRealmUsersUserIdRoleMappingsHandler,
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler,
  postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler,
  deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler,
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailableHandler,
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdCompositeHandler,
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler,
  postAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler,
  deleteAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler,
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailableHandler,
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmCompositeHandler,
  putAdminRealmsRealmUsersUserIdSendVerifyEmailHandler,
  getAdminRealmsRealmUsersUserIdSessionsHandler,
  getAdminRealmsRealmUsersUserIdUnmanagedAttributesHandler,
  getAdminRealmsRealmWorkflowsHandler,
  postAdminRealmsRealmWorkflowsHandler,
  postAdminRealmsRealmWorkflowsMigrateHandler,
  getAdminRealmsRealmWorkflowsScheduledResourceIdHandler,
  getAdminRealmsRealmWorkflowsIdHandler,
  putAdminRealmsRealmWorkflowsIdHandler,
  deleteAdminRealmsRealmWorkflowsIdHandler,
  postAdminRealmsRealmWorkflowsIdActivateTypeResourceIdHandler,
  postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceIdHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/realms',
    getAdminRealmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms',
    postAdminRealmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm',
    getAdminRealmsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm',
    putAdminRealmsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm',
    deleteAdminRealmsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/admin-events',
    getAdminRealmsRealmAdminEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/admin-events',
    deleteAdminRealmsRealmAdminEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users',
    deleteAdminRealmsRealmAttackDetectionBruteForceUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    getAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/attack-detection/brute-force/users/:userId',
    deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/authenticator-providers',
    getAdminRealmsRealmAuthenticationAuthenticatorProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/client-authenticator-providers',
    getAdminRealmsRealmAuthenticationClientAuthenticatorProvidersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/authentication/config',
    postAdminRealmsRealmAuthenticationConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/config-description/:providerId',
    getAdminRealmsRealmAuthenticationConfigDescriptionProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/config/:id',
    getAdminRealmsRealmAuthenticationConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/authentication/config/:id',
    putAdminRealmsRealmAuthenticationConfigIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/authentication/config/:id',
    deleteAdminRealmsRealmAuthenticationConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/authentication/executions',
    postAdminRealmsRealmAuthenticationExecutionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId',
    getAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/authentication/executions/:executionId',
    deleteAdminRealmsRealmAuthenticationExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/config',
    postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/authentication/executions/:executionId/config/:id',
    getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/lower-priority',
    postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/authentication/executions/:executionId/raise-priority',
    postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/authentication/flows',
    getAdminRealmsRealmAuthenticationFlowsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/authentication/flows',
    postAdminRealmsRealmAuthenticationFlowsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/copy',
    postAdminRealmsRealmAuthenticationFlowsFlowAliasCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions',
    putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/execution',
    postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/authentication/flows/:flowAlias/executions/flow',
    postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/authentication/flows/:id',
    getAdminRealmsRealmAuthenticationFlowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/authentication/flows/:id',
    putAdminRealmsRealmAuthenticationFlowsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/authentication/flows/:id',
    deleteAdminRealmsRealmAuthenticationFlowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/form-action-providers',
    getAdminRealmsRealmAuthenticationFormActionProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/form-providers',
    getAdminRealmsRealmAuthenticationFormProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/per-client-config-description',
    getAdminRealmsRealmAuthenticationPerClientConfigDescriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/authentication/register-required-action',
    postAdminRealmsRealmAuthenticationRegisterRequiredActionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions',
    getAdminRealmsRealmAuthenticationRequiredActionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    getAdminRealmsRealmAuthenticationRequiredActionsAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    putAdminRealmsRealmAuthenticationRequiredActionsAliasHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias',
    deleteAdminRealmsRealmAuthenticationRequiredActionsAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    putAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/authentication/required-actions/:alias/config',
    deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfigHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/authentication/required-actions/:alias/config-description',
    getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescriptionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/lower-priority',
    postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriorityHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/authentication/required-actions/:alias/raise-priority',
    postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriorityHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/authentication/unregistered-required-actions',
    getAdminRealmsRealmAuthenticationUnregisteredRequiredActionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/client-description-converter',
    postAdminRealmsRealmClientDescriptionConverterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-policies/policies',
    getAdminRealmsRealmClientPoliciesPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/client-policies/policies',
    putAdminRealmsRealmClientPoliciesPoliciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-policies/profiles',
    getAdminRealmsRealmClientPoliciesProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/client-policies/profiles',
    putAdminRealmsRealmClientPoliciesProfilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-registration-policy/providers',
    getAdminRealmsRealmClientRegistrationPolicyProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-scopes',
    getAdminRealmsRealmClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/client-scopes',
    postAdminRealmsRealmClientScopesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    getAdminRealmsRealmClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    putAdminRealmsRealmClientScopesClientScopeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id',
    deleteAdminRealmsRealmClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/add-models',
    postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models',
    postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/models/:id',
    deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/protocol-mappers/protocol/:protocol',
    getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocolHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings',
    getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client',
    deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/available',
    getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/clients/:client/composite',
    getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm',
    deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/available',
    getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-scopes/:client-scope-id/scope-mappings/realm/composite',
    getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-session-stats',
    getAdminRealmsRealmClientSessionStatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-templates',
    getAdminRealmsRealmClientTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/client-templates',
    postAdminRealmsRealmClientTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    getAdminRealmsRealmClientTemplatesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    putAdminRealmsRealmClientTemplatesClientScopeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id',
    deleteAdminRealmsRealmClientTemplatesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/add-models',
    postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models',
    postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/models/:id',
    deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/protocol-mappers/protocol/:protocol',
    getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocolHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings',
    getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client',
    deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/available',
    getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/clients/:client/composite',
    getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm',
    deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/available',
    getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-templates/:client-scope-id/scope-mappings/realm/composite',
    getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/client-types',
    getAdminRealmsRealmClientTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/client-types',
    putAdminRealmsRealmClientTypesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients',
    getAdminRealmsRealmClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients',
    postAdminRealmsRealmClientsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients-initial-access',
    getAdminRealmsRealmClientsInitialAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients-initial-access',
    postAdminRealmsRealmClientsInitialAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/clients-initial-access/:id',
    deleteAdminRealmsRealmClientsInitialAccessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid',
    getAdminRealmsRealmClientsClientUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid',
    putAdminRealmsRealmClientsClientUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid',
    deleteAdminRealmsRealmClientsClientUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server',
    putAdminRealmsRealmClientsClientUuidAuthzResourceServerHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/import',
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerImportHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission',
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/evaluate',
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/providers',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProvidersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/permission/search',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearchHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy',
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/evaluate',
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/providers',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProvidersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/policy/search',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearchHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource',
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/search',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearchHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id',
    deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/attributes',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/permissions',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/resource/:resource-id/scopes',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope',
    postAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/search',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearchHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id',
    deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/permissions',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/scope/:scope-id/resources',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResourcesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/authz/resource-server/settings',
    getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettingsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr',
    getAdminRealmsRealmClientsClientUuidCertificatesAttrHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/download',
    postAdminRealmsRealmClientsClientUuidCertificatesAttrDownloadHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate',
    postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/generate-and-download',
    postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownloadHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload',
    postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/certificates/:attr/upload-certificate',
    postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    getAdminRealmsRealmClientsClientUuidClientSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/client-secret',
    postAdminRealmsRealmClientsClientUuidClientSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    getAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/client-secret/rotated',
    deleteAdminRealmsRealmClientsClientUuidClientSecretRotatedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes',
    getAdminRealmsRealmClientsClientUuidDefaultClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/default-client-scopes/:clientScopeId',
    deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-access-token',
    getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessTokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-id-token',
    getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdTokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-saml-response',
    getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponseHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/generate-example-userinfo',
    getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfoHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/protocol-mappers',
    getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/installation/providers/:providerId',
    getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    getAdminRealmsRealmClientsClientUuidManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/management/permissions',
    putAdminRealmsRealmClientsClientUuidManagementPermissionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/nodes',
    postAdminRealmsRealmClientsClientUuidNodesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/nodes/:node',
    deleteAdminRealmsRealmClientsClientUuidNodesNodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-session-count',
    getAdminRealmsRealmClientsClientUuidOfflineSessionCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/offline-sessions',
    getAdminRealmsRealmClientsClientUuidOfflineSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes',
    getAdminRealmsRealmClientsClientUuidOptionalClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/optional-client-scopes/:clientScopeId',
    deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/add-models',
    postAdminRealmsRealmClientsClientUuidProtocolMappersAddModelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    getAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models',
    postAdminRealmsRealmClientsClientUuidProtocolMappersModelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    getAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    putAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/models/:id',
    deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/protocol-mappers/protocol/:protocol',
    getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocolHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/push-revocation',
    postAdminRealmsRealmClientsClientUuidPushRevocationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/registration-access-token',
    postAdminRealmsRealmClientsClientUuidRegistrationAccessTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    getAdminRealmsRealmClientsClientUuidRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles',
    postAdminRealmsRealmClientsClientUuidRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    getAdminRealmsRealmClientsClientUuidRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    putAdminRealmsRealmClientsClientUuidRolesRoleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name',
    deleteAdminRealmsRealmClientsClientUuidRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    postAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites',
    deleteAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/clients/:targetClientUuid',
    getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/composites/realm',
    getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealmHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/groups',
    getAdminRealmsRealmClientsClientUuidRolesRoleNameGroupsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/management/permissions',
    putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/roles/:role-name/users',
    getAdminRealmsRealmClientsClientUuidRolesRoleNameUsersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings',
    getAdminRealmsRealmClientsClientUuidScopeMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client',
    deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/available',
    getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/clients/:client/composite',
    getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    getAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    postAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm',
    deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealmHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/available',
    getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/scope-mappings/realm/composite',
    getAdminRealmsRealmClientsClientUuidScopeMappingsRealmCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/service-account-user',
    getAdminRealmsRealmClientsClientUuidServiceAccountUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/session-count',
    getAdminRealmsRealmClientsClientUuidSessionCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/test-nodes-available',
    getAdminRealmsRealmClientsClientUuidTestNodesAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/clients/:client-uuid/user-sessions',
    getAdminRealmsRealmClientsClientUuidUserSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/components',
    getAdminRealmsRealmComponentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/components',
    postAdminRealmsRealmComponentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/components/:id',
    getAdminRealmsRealmComponentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/components/:id',
    putAdminRealmsRealmComponentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/components/:id',
    deleteAdminRealmsRealmComponentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/components/:id/sub-component-types',
    getAdminRealmsRealmComponentsIdSubComponentTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/credential-registrators',
    getAdminRealmsRealmCredentialRegistratorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/default-default-client-scopes',
    getAdminRealmsRealmDefaultDefaultClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    putAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/default-default-client-scopes/:clientScopeId',
    deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/default-groups',
    getAdminRealmsRealmDefaultGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/default-groups/:groupId',
    putAdminRealmsRealmDefaultGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/default-groups/:groupId',
    deleteAdminRealmsRealmDefaultGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/default-optional-client-scopes',
    getAdminRealmsRealmDefaultOptionalClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    putAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/default-optional-client-scopes/:clientScopeId',
    deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/events',
    getAdminRealmsRealmEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/events',
    deleteAdminRealmsRealmEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/events/config',
    getAdminRealmsRealmEventsConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/events/config',
    putAdminRealmsRealmEventsConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/group-by-path/:path',
    getAdminRealmsRealmGroupByPathPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups',
    getAdminRealmsRealmGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/groups',
    postAdminRealmsRealmGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/count',
    getAdminRealmsRealmGroupsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id',
    getAdminRealmsRealmGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/groups/:group-id',
    putAdminRealmsRealmGroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id',
    deleteAdminRealmsRealmGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/children',
    getAdminRealmsRealmGroupsGroupIdChildrenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/children',
    postAdminRealmsRealmGroupsGroupIdChildrenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    getAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/groups/:group-id/management/permissions',
    putAdminRealmsRealmGroupsGroupIdManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/members',
    getAdminRealmsRealmGroupsGroupIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings',
    getAdminRealmsRealmGroupsGroupIdRoleMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id',
    deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/available',
    getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/clients/:client-id/composite',
    getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    postAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm',
    deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/available',
    getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/groups/:group-id/role-mappings/realm/composite',
    getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/identity-provider/import-config',
    postAdminRealmsRealmIdentityProviderImportConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances',
    getAdminRealmsRealmIdentityProviderInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances',
    postAdminRealmsRealmIdentityProviderInstancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    getAdminRealmsRealmIdentityProviderInstancesAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    putAdminRealmsRealmIdentityProviderInstancesAliasHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias',
    deleteAdminRealmsRealmIdentityProviderInstancesAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/export',
    getAdminRealmsRealmIdentityProviderInstancesAliasExportHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/management/permissions',
    putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mapper-types',
    getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    getAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers',
    postAdminRealmsRealmIdentityProviderInstancesAliasMappersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    getAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    putAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/identity-provider/instances/:alias/mappers/:id',
    deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/identity-provider/instances/:alias/reload-keys',
    getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/identity-provider/providers/:provider_id',
    getAdminRealmsRealmIdentityProviderProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/identity-provider/upload-certificate',
    postAdminRealmsRealmIdentityProviderUploadCertificateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/keys',
    getAdminRealmsRealmKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/localization',
    getAdminRealmsRealmLocalizationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/localization/:locale',
    getAdminRealmsRealmLocalizationLocaleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/localization/:locale',
    postAdminRealmsRealmLocalizationLocaleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/localization/:locale',
    deleteAdminRealmsRealmLocalizationLocaleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/localization/:locale/:key',
    getAdminRealmsRealmLocalizationLocaleKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/localization/:locale/:key',
    putAdminRealmsRealmLocalizationLocaleKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/localization/:locale/:key',
    deleteAdminRealmsRealmLocalizationLocaleKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/logout-all',
    postAdminRealmsRealmLogoutAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations',
    getAdminRealmsRealmOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/organizations',
    postAdminRealmsRealmOrganizationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/count',
    getAdminRealmsRealmOrganizationsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/members/:member-id/organizations',
    getAdminRealmsRealmOrganizationsMembersMemberIdOrganizationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id',
    getAdminRealmsRealmOrganizationsOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id',
    putAdminRealmsRealmOrganizationsOrgIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id',
    deleteAdminRealmsRealmOrganizationsOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups',
    getAdminRealmsRealmOrganizationsOrgIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups',
    postAdminRealmsRealmOrganizationsOrgIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/group-by-path/:path',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPathHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id',
    deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/children',
    postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildrenHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/members/:userId',
    deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id',
    deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/available',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/clients/:client-id/composite',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm',
    deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/available',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/groups/:group-id/role-mappings/realm/composite',
    getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/identity-providers',
    postAdminRealmsRealmOrganizationsOrgIdIdentityProvidersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias',
    deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/identity-providers/:alias/groups',
    getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroupsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations',
    getAdminRealmsRealmOrganizationsOrgIdInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    getAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id',
    deleteAdminRealmsRealmOrganizationsOrgIdInvitationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/invitations/:id/resend',
    postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members',
    getAdminRealmsRealmOrganizationsOrgIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members',
    postAdminRealmsRealmOrganizationsOrgIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/count',
    getAdminRealmsRealmOrganizationsOrgIdMembersCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-existing-user',
    postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUserHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/organizations/:org-id/members/invite-user',
    postAdminRealmsRealmOrganizationsOrgIdMembersInviteUserHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id',
    deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/groups',
    getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroupsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/membership-type',
    putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipTypeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/organizations/:org-id/members/:member-id/organizations',
    getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/partial-export',
    postAdminRealmsRealmPartialExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/partialImport',
    postAdminRealmsRealmPartialImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/push-revocation',
    postAdminRealmsRealmPushRevocationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles',
    getAdminRealmsRealmRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/roles',
    postAdminRealmsRealmRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id',
    getAdminRealmsRealmRolesByIdRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id',
    putAdminRealmsRealmRolesByIdRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id',
    deleteAdminRealmsRealmRolesByIdRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    getAdminRealmsRealmRolesByIdRoleIdCompositesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    postAdminRealmsRealmRolesByIdRoleIdCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/roles-by-id/:role-id/composites',
    deleteAdminRealmsRealmRolesByIdRoleIdCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/clients/:clientUuid',
    getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/composites/realm',
    getAdminRealmsRealmRolesByIdRoleIdCompositesRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    getAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/roles-by-id/:role-id/management/permissions',
    putAdminRealmsRealmRolesByIdRoleIdManagementPermissionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/roles/:role-name',
    getAdminRealmsRealmRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/roles/:role-name',
    putAdminRealmsRealmRolesRoleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name',
    deleteAdminRealmsRealmRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites',
    getAdminRealmsRealmRolesRoleNameCompositesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/roles/:role-name/composites',
    postAdminRealmsRealmRolesRoleNameCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/roles/:role-name/composites',
    deleteAdminRealmsRealmRolesRoleNameCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/clients/:targetClientUuid',
    getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/composites/realm',
    getAdminRealmsRealmRolesRoleNameCompositesRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/groups',
    getAdminRealmsRealmRolesRoleNameGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    getAdminRealmsRealmRolesRoleNameManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/roles/:role-name/management/permissions',
    putAdminRealmsRealmRolesRoleNameManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/roles/:role-name/users',
    getAdminRealmsRealmRolesRoleNameUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/sessions/:session',
    deleteAdminRealmsRealmSessionsSessionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/testSMTPConnection',
    postAdminRealmsRealmTestSMTPConnectionHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users',
    getAdminRealmsRealmUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/users',
    postAdminRealmsRealmUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users-management-permissions',
    getAdminRealmsRealmUsersManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/users-management-permissions',
    putAdminRealmsRealmUsersManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/count',
    getAdminRealmsRealmUsersCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/profile',
    getAdminRealmsRealmUsersProfileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/users/profile',
    putAdminRealmsRealmUsersProfileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/profile/metadata',
    getAdminRealmsRealmUsersProfileMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id',
    getAdminRealmsRealmUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/users/:user-id',
    putAdminRealmsRealmUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/users/:user-id',
    deleteAdminRealmsRealmUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/configured-user-storage-credential-types',
    getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/consents',
    getAdminRealmsRealmUsersUserIdConsentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/consents/:client',
    deleteAdminRealmsRealmUsersUserIdConsentsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/credentials',
    getAdminRealmsRealmUsersUserIdCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId',
    deleteAdminRealmsRealmUsersUserIdCredentialsCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/moveToFirst',
    postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirstHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/users/:user-id/credentials/:credentialId/userLabel',
    putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabelHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/users/:user-id/disable-credential-types',
    putAdminRealmsRealmUsersUserIdDisableCredentialTypesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/users/:user-id/execute-actions-email',
    putAdminRealmsRealmUsersUserIdExecuteActionsEmailHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/federated-identity',
    getAdminRealmsRealmUsersUserIdFederatedIdentityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    postAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/federated-identity/:provider',
    deleteAdminRealmsRealmUsersUserIdFederatedIdentityProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups',
    getAdminRealmsRealmUsersUserIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/groups/count',
    getAdminRealmsRealmUsersUserIdGroupsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    putAdminRealmsRealmUsersUserIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/groups/:groupId',
    deleteAdminRealmsRealmUsersUserIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/users/:user-id/impersonation',
    postAdminRealmsRealmUsersUserIdImpersonationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/users/:user-id/logout',
    postAdminRealmsRealmUsersUserIdLogoutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/offline-sessions/:clientUuid',
    getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password',
    putAdminRealmsRealmUsersUserIdResetPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/users/:user-id/reset-password-email',
    putAdminRealmsRealmUsersUserIdResetPasswordEmailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings',
    getAdminRealmsRealmUsersUserIdRoleMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id',
    deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/available',
    getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/clients/:client-id/composite',
    getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    getAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    postAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm',
    deleteAdminRealmsRealmUsersUserIdRoleMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/available',
    getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/role-mappings/realm/composite',
    getAdminRealmsRealmUsersUserIdRoleMappingsRealmCompositeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/admin/realms/:realm/users/:user-id/send-verify-email',
    putAdminRealmsRealmUsersUserIdSendVerifyEmailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/sessions',
    getAdminRealmsRealmUsersUserIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/users/:user-id/unmanagedAttributes',
    getAdminRealmsRealmUsersUserIdUnmanagedAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/workflows',
    getAdminRealmsRealmWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/workflows',
    postAdminRealmsRealmWorkflowsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/workflows/migrate',
    postAdminRealmsRealmWorkflowsMigrateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/workflows/scheduled/:resource-id',
    getAdminRealmsRealmWorkflowsScheduledResourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/realms/:realm/workflows/:id',
    getAdminRealmsRealmWorkflowsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/realms/:realm/workflows/:id',
    putAdminRealmsRealmWorkflowsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/realms/:realm/workflows/:id',
    deleteAdminRealmsRealmWorkflowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/workflows/:id/activate/:type/:resourceId',
    postAdminRealmsRealmWorkflowsIdActivateTypeResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/realms/:realm/workflows/:id/deactivate/:type/:resourceId',
    postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
