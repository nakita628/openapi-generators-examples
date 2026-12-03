import { Hono } from 'hono'
import {
  getRealmHandler,
  putRealmHandler,
  deleteRealmHandler,
  getRealmAdminEventsHandler,
  deleteRealmAdminEventsHandler,
  deleteRealmAttackDetectionBruteForceUsersHandler,
  getRealmAttackDetectionBruteForceUsersUserIdHandler,
  deleteRealmAttackDetectionBruteForceUsersUserIdHandler,
  getRealmAuthenticationAuthenticatorProvidersHandler,
  getRealmAuthenticationClientAuthenticatorProvidersHandler,
  getRealmAuthenticationConfigDescriptionProviderIdHandler,
  getRealmAuthenticationConfigIdHandler,
  putRealmAuthenticationConfigIdHandler,
  deleteRealmAuthenticationConfigIdHandler,
  postRealmAuthenticationExecutionsHandler,
  getRealmAuthenticationExecutionsExecutionIdHandler,
  deleteRealmAuthenticationExecutionsExecutionIdHandler,
  postRealmAuthenticationExecutionsExecutionIdConfigHandler,
  postRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler,
  postRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler,
  getRealmAuthenticationFlowsHandler,
  postRealmAuthenticationFlowsHandler,
  postRealmAuthenticationFlowsFlowAliasCopyHandler,
  getRealmAuthenticationFlowsFlowAliasExecutionsHandler,
  putRealmAuthenticationFlowsFlowAliasExecutionsHandler,
  postRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler,
  postRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler,
  getRealmAuthenticationFlowsIdHandler,
  putRealmAuthenticationFlowsIdHandler,
  deleteRealmAuthenticationFlowsIdHandler,
  getRealmAuthenticationFormActionProvidersHandler,
  getRealmAuthenticationFormProvidersHandler,
  getRealmAuthenticationPerClientConfigDescriptionHandler,
  postRealmAuthenticationRegisterRequiredActionHandler,
  getRealmAuthenticationRequiredActionsHandler,
  getRealmAuthenticationRequiredActionsAliasHandler,
  putRealmAuthenticationRequiredActionsAliasHandler,
  deleteRealmAuthenticationRequiredActionsAliasHandler,
  postRealmAuthenticationRequiredActionsAliasLowerPriorityHandler,
  postRealmAuthenticationRequiredActionsAliasRaisePriorityHandler,
  getRealmAuthenticationUnregisteredRequiredActionsHandler,
  postRealmClearKeysCacheHandler,
  postRealmClearRealmCacheHandler,
  postRealmClearUserCacheHandler,
  postRealmClientDescriptionConverterHandler,
  getRealmClientRegistrationPolicyProvidersHandler,
  getRealmClientScopesHandler,
  postRealmClientScopesHandler,
  getRealmClientScopesId1ProtocolMappersModelsId2Handler,
  putRealmClientScopesId1ProtocolMappersModelsId2Handler,
  deleteRealmClientScopesId1ProtocolMappersModelsId2Handler,
  getRealmClientScopesIdHandler,
  putRealmClientScopesIdHandler,
  deleteRealmClientScopesIdHandler,
  postRealmClientScopesIdProtocolMappersAddModelsHandler,
  getRealmClientScopesIdProtocolMappersModelsHandler,
  postRealmClientScopesIdProtocolMappersModelsHandler,
  getRealmClientScopesIdProtocolMappersProtocolProtocolHandler,
  getRealmClientScopesIdScopeMappingsHandler,
  getRealmClientScopesIdScopeMappingsClientsClientHandler,
  postRealmClientScopesIdScopeMappingsClientsClientHandler,
  deleteRealmClientScopesIdScopeMappingsClientsClientHandler,
  getRealmClientScopesIdScopeMappingsClientsClientAvailableHandler,
  getRealmClientScopesIdScopeMappingsClientsClientCompositeHandler,
  getRealmClientScopesIdScopeMappingsRealmHandler,
  postRealmClientScopesIdScopeMappingsRealmHandler,
  deleteRealmClientScopesIdScopeMappingsRealmHandler,
  getRealmClientScopesIdScopeMappingsRealmAvailableHandler,
  getRealmClientScopesIdScopeMappingsRealmCompositeHandler,
  getRealmClientSessionStatsHandler,
  getRealmClientsHandler,
  postRealmClientsHandler,
  getRealmClientsInitialAccessHandler,
  postRealmClientsInitialAccessHandler,
  deleteRealmClientsInitialAccessIdHandler,
  getRealmClientsId1ProtocolMappersModelsId2Handler,
  putRealmClientsId1ProtocolMappersModelsId2Handler,
  deleteRealmClientsId1ProtocolMappersModelsId2Handler,
  getRealmClientsIdHandler,
  putRealmClientsIdHandler,
  deleteRealmClientsIdHandler,
  getRealmClientsIdCertificatesAttrHandler,
  postRealmClientsIdCertificatesAttrDownloadHandler,
  postRealmClientsIdCertificatesAttrGenerateHandler,
  postRealmClientsIdCertificatesAttrGenerateAndDownloadHandler,
  postRealmClientsIdCertificatesAttrUploadHandler,
  postRealmClientsIdCertificatesAttrUploadCertificateHandler,
  getRealmClientsIdClientSecretHandler,
  postRealmClientsIdClientSecretHandler,
  getRealmClientsIdDefaultClientScopesHandler,
  putRealmClientsIdDefaultClientScopesClientScopeIdHandler,
  deleteRealmClientsIdDefaultClientScopesClientScopeIdHandler,
  getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenHandler,
  getRealmClientsIdEvaluateScopesProtocolMappersHandler,
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler,
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler,
  getRealmClientsIdInstallationProvidersProviderIdHandler,
  getRealmClientsIdManagementPermissionsHandler,
  putRealmClientsIdManagementPermissionsHandler,
  postRealmClientsIdNodesHandler,
  deleteRealmClientsIdNodesNodeHandler,
  getRealmClientsIdOfflineSessionCountHandler,
  getRealmClientsIdOfflineSessionsHandler,
  getRealmClientsIdOptionalClientScopesHandler,
  putRealmClientsIdOptionalClientScopesClientScopeIdHandler,
  deleteRealmClientsIdOptionalClientScopesClientScopeIdHandler,
  postRealmClientsIdProtocolMappersAddModelsHandler,
  getRealmClientsIdProtocolMappersModelsHandler,
  postRealmClientsIdProtocolMappersModelsHandler,
  getRealmClientsIdProtocolMappersProtocolProtocolHandler,
  postRealmClientsIdPushRevocationHandler,
  postRealmClientsIdRegistrationAccessTokenHandler,
  getRealmClientsIdRolesHandler,
  postRealmClientsIdRolesHandler,
  getRealmClientsIdRolesRoleNameHandler,
  putRealmClientsIdRolesRoleNameHandler,
  deleteRealmClientsIdRolesRoleNameHandler,
  getRealmClientsIdRolesRoleNameCompositesHandler,
  postRealmClientsIdRolesRoleNameCompositesHandler,
  deleteRealmClientsIdRolesRoleNameCompositesHandler,
  getRealmClientsIdRolesRoleNameCompositesClientsClientHandler,
  getRealmClientsIdRolesRoleNameCompositesRealmHandler,
  getRealmClientsIdRolesRoleNameGroupsHandler,
  getRealmClientsIdRolesRoleNameManagementPermissionsHandler,
  putRealmClientsIdRolesRoleNameManagementPermissionsHandler,
  getRealmClientsIdRolesRoleNameUsersHandler,
  getRealmClientsIdScopeMappingsHandler,
  getRealmClientsIdScopeMappingsClientsClientHandler,
  postRealmClientsIdScopeMappingsClientsClientHandler,
  deleteRealmClientsIdScopeMappingsClientsClientHandler,
  getRealmClientsIdScopeMappingsClientsClientAvailableHandler,
  getRealmClientsIdScopeMappingsClientsClientCompositeHandler,
  getRealmClientsIdScopeMappingsRealmHandler,
  postRealmClientsIdScopeMappingsRealmHandler,
  deleteRealmClientsIdScopeMappingsRealmHandler,
  getRealmClientsIdScopeMappingsRealmAvailableHandler,
  getRealmClientsIdScopeMappingsRealmCompositeHandler,
  getRealmClientsIdServiceAccountUserHandler,
  getRealmClientsIdSessionCountHandler,
  getRealmClientsIdTestNodesAvailableHandler,
  getRealmClientsIdUserSessionsHandler,
  getRealmComponentsHandler,
  postRealmComponentsHandler,
  getRealmComponentsIdHandler,
  putRealmComponentsIdHandler,
  deleteRealmComponentsIdHandler,
  getRealmComponentsIdSubComponentTypesHandler,
  getRealmCredentialRegistratorsHandler,
  getRealmDefaultDefaultClientScopesHandler,
  putRealmDefaultDefaultClientScopesClientScopeIdHandler,
  deleteRealmDefaultDefaultClientScopesClientScopeIdHandler,
  getRealmDefaultGroupsHandler,
  putRealmDefaultGroupsGroupIdHandler,
  deleteRealmDefaultGroupsGroupIdHandler,
  getRealmDefaultOptionalClientScopesHandler,
  putRealmDefaultOptionalClientScopesClientScopeIdHandler,
  deleteRealmDefaultOptionalClientScopesClientScopeIdHandler,
  getRealmEventsHandler,
  deleteRealmEventsHandler,
  getRealmEventsConfigHandler,
  putRealmEventsConfigHandler,
  getRealmGroupByPathPathHandler,
  getRealmGroupsHandler,
  postRealmGroupsHandler,
  getRealmGroupsCountHandler,
  getRealmGroupsIdHandler,
  putRealmGroupsIdHandler,
  deleteRealmGroupsIdHandler,
  postRealmGroupsIdChildrenHandler,
  getRealmGroupsIdManagementPermissionsHandler,
  putRealmGroupsIdManagementPermissionsHandler,
  getRealmGroupsIdMembersHandler,
  getRealmGroupsIdRoleMappingsHandler,
  getRealmGroupsIdRoleMappingsClientsClientHandler,
  postRealmGroupsIdRoleMappingsClientsClientHandler,
  deleteRealmGroupsIdRoleMappingsClientsClientHandler,
  getRealmGroupsIdRoleMappingsClientsClientAvailableHandler,
  getRealmGroupsIdRoleMappingsClientsClientCompositeHandler,
  getRealmGroupsIdRoleMappingsRealmHandler,
  postRealmGroupsIdRoleMappingsRealmHandler,
  deleteRealmGroupsIdRoleMappingsRealmHandler,
  getRealmGroupsIdRoleMappingsRealmAvailableHandler,
  getRealmGroupsIdRoleMappingsRealmCompositeHandler,
  postRealmIdentityProviderImportConfigHandler,
  getRealmIdentityProviderInstancesHandler,
  postRealmIdentityProviderInstancesHandler,
  getRealmIdentityProviderInstancesAliasHandler,
  putRealmIdentityProviderInstancesAliasHandler,
  deleteRealmIdentityProviderInstancesAliasHandler,
  getRealmIdentityProviderInstancesAliasExportHandler,
  getRealmIdentityProviderInstancesAliasManagementPermissionsHandler,
  putRealmIdentityProviderInstancesAliasManagementPermissionsHandler,
  getRealmIdentityProviderInstancesAliasMapperTypesHandler,
  getRealmIdentityProviderInstancesAliasMappersHandler,
  postRealmIdentityProviderInstancesAliasMappersHandler,
  getRealmIdentityProviderInstancesAliasMappersIdHandler,
  putRealmIdentityProviderInstancesAliasMappersIdHandler,
  deleteRealmIdentityProviderInstancesAliasMappersIdHandler,
  getRealmIdentityProviderProvidersProviderIdHandler,
  getRealmKeysHandler,
  postRealmLogoutAllHandler,
  postRealmPartialExportHandler,
  postRealmPartialImportHandler,
  postRealmPushRevocationHandler,
  getRealmRolesHandler,
  postRealmRolesHandler,
  getRealmRolesByIdRoleIdHandler,
  putRealmRolesByIdRoleIdHandler,
  deleteRealmRolesByIdRoleIdHandler,
  getRealmRolesByIdRoleIdCompositesHandler,
  postRealmRolesByIdRoleIdCompositesHandler,
  deleteRealmRolesByIdRoleIdCompositesHandler,
  getRealmRolesByIdRoleIdCompositesClientsClientHandler,
  getRealmRolesByIdRoleIdCompositesRealmHandler,
  getRealmRolesByIdRoleIdManagementPermissionsHandler,
  putRealmRolesByIdRoleIdManagementPermissionsHandler,
  getRealmRolesRoleNameHandler,
  putRealmRolesRoleNameHandler,
  deleteRealmRolesRoleNameHandler,
  getRealmRolesRoleNameCompositesHandler,
  postRealmRolesRoleNameCompositesHandler,
  deleteRealmRolesRoleNameCompositesHandler,
  getRealmRolesRoleNameCompositesClientsClientHandler,
  getRealmRolesRoleNameCompositesRealmHandler,
  getRealmRolesRoleNameGroupsHandler,
  getRealmRolesRoleNameManagementPermissionsHandler,
  putRealmRolesRoleNameManagementPermissionsHandler,
  getRealmRolesRoleNameUsersHandler,
  deleteRealmSessionsSessionHandler,
  postRealmTestLDAPConnectionHandler,
  postRealmTestSMTPConnectionHandler,
  getRealmUserStorageIdNameHandler,
  postRealmUserStorageIdRemoveImportedUsersHandler,
  postRealmUserStorageIdSyncHandler,
  postRealmUserStorageIdUnlinkUsersHandler,
  postRealmUserStorageParentIdMappersIdSyncHandler,
  getRealmUsersHandler,
  postRealmUsersHandler,
  getRealmUsersManagementPermissionsHandler,
  putRealmUsersManagementPermissionsHandler,
  getRealmUsersCountHandler,
  getRealmUsersIdHandler,
  putRealmUsersIdHandler,
  deleteRealmUsersIdHandler,
  getRealmUsersIdConfiguredUserStorageCredentialTypesHandler,
  getRealmUsersIdConsentsHandler,
  deleteRealmUsersIdConsentsClientHandler,
  getRealmUsersIdCredentialsHandler,
  deleteRealmUsersIdCredentialsCredentialIdHandler,
  postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler,
  postRealmUsersIdCredentialsCredentialIdMoveToFirstHandler,
  putRealmUsersIdCredentialsCredentialIdUserLabelHandler,
  putRealmUsersIdDisableCredentialTypesHandler,
  putRealmUsersIdExecuteActionsEmailHandler,
  getRealmUsersIdFederatedIdentityHandler,
  postRealmUsersIdFederatedIdentityProviderHandler,
  deleteRealmUsersIdFederatedIdentityProviderHandler,
  getRealmUsersIdGroupsHandler,
  getRealmUsersIdGroupsCountHandler,
  putRealmUsersIdGroupsGroupIdHandler,
  deleteRealmUsersIdGroupsGroupIdHandler,
  postRealmUsersIdImpersonationHandler,
  postRealmUsersIdLogoutHandler,
  getRealmUsersIdOfflineSessionsClientIdHandler,
  putRealmUsersIdResetPasswordHandler,
  getRealmUsersIdRoleMappingsHandler,
  getRealmUsersIdRoleMappingsClientsClientHandler,
  postRealmUsersIdRoleMappingsClientsClientHandler,
  deleteRealmUsersIdRoleMappingsClientsClientHandler,
  getRealmUsersIdRoleMappingsClientsClientAvailableHandler,
  getRealmUsersIdRoleMappingsClientsClientCompositeHandler,
  getRealmUsersIdRoleMappingsRealmHandler,
  postRealmUsersIdRoleMappingsRealmHandler,
  deleteRealmUsersIdRoleMappingsRealmHandler,
  getRealmUsersIdRoleMappingsRealmAvailableHandler,
  getRealmUsersIdRoleMappingsRealmCompositeHandler,
  putRealmUsersIdSendVerifyEmailHandler,
  getRealmUsersIdSessionsHandler,
} from '../routes'

export const realmHandler = new Hono()
  .get(
    '/:realm',
    getRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm',
    putRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm',
    deleteRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/admin-events',
    getRealmAdminEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/admin-events',
    deleteRealmAdminEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/attack-detection/brute-force/users',
    deleteRealmAttackDetectionBruteForceUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/attack-detection/brute-force/users/:userId',
    getRealmAttackDetectionBruteForceUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/attack-detection/brute-force/users/:userId',
    deleteRealmAttackDetectionBruteForceUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/authenticator-providers',
    getRealmAuthenticationAuthenticatorProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/client-authenticator-providers',
    getRealmAuthenticationClientAuthenticatorProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/config-description/:providerId',
    getRealmAuthenticationConfigDescriptionProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/config/:id',
    getRealmAuthenticationConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/authentication/config/:id',
    putRealmAuthenticationConfigIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/authentication/config/:id',
    deleteRealmAuthenticationConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/executions',
    postRealmAuthenticationExecutionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/executions/:executionId',
    getRealmAuthenticationExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/authentication/executions/:executionId',
    deleteRealmAuthenticationExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/executions/:executionId/config',
    postRealmAuthenticationExecutionsExecutionIdConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/executions/:executionId/lower-priority',
    postRealmAuthenticationExecutionsExecutionIdLowerPriorityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/executions/:executionId/raise-priority',
    postRealmAuthenticationExecutionsExecutionIdRaisePriorityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/flows',
    getRealmAuthenticationFlowsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/flows',
    postRealmAuthenticationFlowsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/copy',
    postRealmAuthenticationFlowsFlowAliasCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/flows/:flowAlias/executions',
    getRealmAuthenticationFlowsFlowAliasExecutionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/authentication/flows/:flowAlias/executions',
    putRealmAuthenticationFlowsFlowAliasExecutionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/execution',
    postRealmAuthenticationFlowsFlowAliasExecutionsExecutionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:realm/authentication/flows/:flowAlias/executions/flow',
    postRealmAuthenticationFlowsFlowAliasExecutionsFlowHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/flows/:id',
    getRealmAuthenticationFlowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/authentication/flows/:id',
    putRealmAuthenticationFlowsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/authentication/flows/:id',
    deleteRealmAuthenticationFlowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/form-action-providers',
    getRealmAuthenticationFormActionProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/form-providers',
    getRealmAuthenticationFormProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/per-client-config-description',
    getRealmAuthenticationPerClientConfigDescriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/register-required-action',
    postRealmAuthenticationRegisterRequiredActionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/required-actions',
    getRealmAuthenticationRequiredActionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/required-actions/:alias',
    getRealmAuthenticationRequiredActionsAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/authentication/required-actions/:alias',
    putRealmAuthenticationRequiredActionsAliasHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/authentication/required-actions/:alias',
    deleteRealmAuthenticationRequiredActionsAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/required-actions/:alias/lower-priority',
    postRealmAuthenticationRequiredActionsAliasLowerPriorityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/authentication/required-actions/:alias/raise-priority',
    postRealmAuthenticationRequiredActionsAliasRaisePriorityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/authentication/unregistered-required-actions',
    getRealmAuthenticationUnregisteredRequiredActionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clear-keys-cache',
    postRealmClearKeysCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clear-realm-cache',
    postRealmClearRealmCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clear-user-cache',
    postRealmClearUserCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/client-description-converter',
    postRealmClientDescriptionConverterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-registration-policy/providers',
    getRealmClientRegistrationPolicyProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes',
    getRealmClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/client-scopes',
    postRealmClientScopesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    getRealmClientScopesId1ProtocolMappersModelsId2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    putRealmClientScopesId1ProtocolMappersModelsId2Handler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/client-scopes/:id1/protocol-mappers/models/:id2',
    deleteRealmClientScopesId1ProtocolMappersModelsId2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id',
    getRealmClientScopesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/client-scopes/:id',
    putRealmClientScopesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/client-scopes/:id',
    deleteRealmClientScopesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/add-models',
    postRealmClientScopesIdProtocolMappersAddModelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    getRealmClientScopesIdProtocolMappersModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/client-scopes/:id/protocol-mappers/models',
    postRealmClientScopesIdProtocolMappersModelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/protocol-mappers/protocol/:protocol',
    getRealmClientScopesIdProtocolMappersProtocolProtocolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings',
    getRealmClientScopesIdScopeMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    getRealmClientScopesIdScopeMappingsClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    postRealmClientScopesIdScopeMappingsClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client',
    deleteRealmClientScopesIdScopeMappingsClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/available',
    getRealmClientScopesIdScopeMappingsClientsClientAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/clients/:client/composite',
    getRealmClientScopesIdScopeMappingsClientsClientCompositeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    getRealmClientScopesIdScopeMappingsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    postRealmClientScopesIdScopeMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/client-scopes/:id/scope-mappings/realm',
    deleteRealmClientScopesIdScopeMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/available',
    getRealmClientScopesIdScopeMappingsRealmAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-scopes/:id/scope-mappings/realm/composite',
    getRealmClientScopesIdScopeMappingsRealmCompositeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/client-session-stats',
    getRealmClientSessionStatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients',
    getRealmClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients',
    postRealmClientsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients-initial-access',
    getRealmClientsInitialAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients-initial-access',
    postRealmClientsInitialAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients-initial-access/:id',
    deleteRealmClientsInitialAccessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    getRealmClientsId1ProtocolMappersModelsId2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    putRealmClientsId1ProtocolMappersModelsId2Handler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id1/protocol-mappers/models/:id2',
    deleteRealmClientsId1ProtocolMappersModelsId2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id',
    getRealmClientsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/clients/:id',
    putRealmClientsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id',
    deleteRealmClientsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/certificates/:attr',
    getRealmClientsIdCertificatesAttrHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/download',
    postRealmClientsIdCertificatesAttrDownloadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate',
    postRealmClientsIdCertificatesAttrGenerateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/generate-and-download',
    postRealmClientsIdCertificatesAttrGenerateAndDownloadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload',
    postRealmClientsIdCertificatesAttrUploadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/certificates/:attr/upload-certificate',
    postRealmClientsIdCertificatesAttrUploadCertificateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/client-secret',
    getRealmClientsIdClientSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/client-secret',
    postRealmClientsIdClientSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/default-client-scopes',
    getRealmClientsIdDefaultClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    putRealmClientsIdDefaultClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id/default-client-scopes/:clientScopeId',
    deleteRealmClientsIdDefaultClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/generate-example-access-token',
    getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/protocol-mappers',
    getRealmClientsIdEvaluateScopesProtocolMappersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/granted',
    getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:realm/clients/:id/evaluate-scopes/scope-mappings/:roleContainerId/not-granted',
    getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:realm/clients/:id/installation/providers/:providerId',
    getRealmClientsIdInstallationProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/management/permissions',
    getRealmClientsIdManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/clients/:id/management/permissions',
    putRealmClientsIdManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/nodes',
    postRealmClientsIdNodesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id/nodes/:node',
    deleteRealmClientsIdNodesNodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/offline-session-count',
    getRealmClientsIdOfflineSessionCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/offline-sessions',
    getRealmClientsIdOfflineSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/optional-client-scopes',
    getRealmClientsIdOptionalClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    putRealmClientsIdOptionalClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id/optional-client-scopes/:clientScopeId',
    deleteRealmClientsIdOptionalClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/add-models',
    postRealmClientsIdProtocolMappersAddModelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/models',
    getRealmClientsIdProtocolMappersModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/protocol-mappers/models',
    postRealmClientsIdProtocolMappersModelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/protocol-mappers/protocol/:protocol',
    getRealmClientsIdProtocolMappersProtocolProtocolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/push-revocation',
    postRealmClientsIdPushRevocationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/registration-access-token',
    postRealmClientsIdRegistrationAccessTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/roles',
    getRealmClientsIdRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/roles',
    postRealmClientsIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/roles/:role-name',
    getRealmClientsIdRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/clients/:id/roles/:role-name',
    putRealmClientsIdRolesRoleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name',
    deleteRealmClientsIdRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites',
    getRealmClientsIdRolesRoleNameCompositesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/roles/:role-name/composites',
    postRealmClientsIdRolesRoleNameCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id/roles/:role-name/composites',
    deleteRealmClientsIdRolesRoleNameCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/clients/:client',
    getRealmClientsIdRolesRoleNameCompositesClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/composites/realm',
    getRealmClientsIdRolesRoleNameCompositesRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/groups',
    getRealmClientsIdRolesRoleNameGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    getRealmClientsIdRolesRoleNameManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/clients/:id/roles/:role-name/management/permissions',
    putRealmClientsIdRolesRoleNameManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/roles/:role-name/users',
    getRealmClientsIdRolesRoleNameUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/scope-mappings',
    getRealmClientsIdScopeMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    getRealmClientsIdScopeMappingsClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    postRealmClientsIdScopeMappingsClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/clients/:client',
    deleteRealmClientsIdScopeMappingsClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/available',
    getRealmClientsIdScopeMappingsClientsClientAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/scope-mappings/clients/:client/composite',
    getRealmClientsIdScopeMappingsClientsClientCompositeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm',
    getRealmClientsIdScopeMappingsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/clients/:id/scope-mappings/realm',
    postRealmClientsIdScopeMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/clients/:id/scope-mappings/realm',
    deleteRealmClientsIdScopeMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/available',
    getRealmClientsIdScopeMappingsRealmAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/scope-mappings/realm/composite',
    getRealmClientsIdScopeMappingsRealmCompositeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/service-account-user',
    getRealmClientsIdServiceAccountUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/session-count',
    getRealmClientsIdSessionCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/test-nodes-available',
    getRealmClientsIdTestNodesAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/clients/:id/user-sessions',
    getRealmClientsIdUserSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/components',
    getRealmComponentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/components',
    postRealmComponentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/components/:id',
    getRealmComponentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/components/:id',
    putRealmComponentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/components/:id',
    deleteRealmComponentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/components/:id/sub-component-types',
    getRealmComponentsIdSubComponentTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/credential-registrators',
    getRealmCredentialRegistratorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/default-default-client-scopes',
    getRealmDefaultDefaultClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/default-default-client-scopes/:clientScopeId',
    putRealmDefaultDefaultClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/default-default-client-scopes/:clientScopeId',
    deleteRealmDefaultDefaultClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/default-groups',
    getRealmDefaultGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/default-groups/:groupId',
    putRealmDefaultGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/default-groups/:groupId',
    deleteRealmDefaultGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/default-optional-client-scopes',
    getRealmDefaultOptionalClientScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    putRealmDefaultOptionalClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/default-optional-client-scopes/:clientScopeId',
    deleteRealmDefaultOptionalClientScopesClientScopeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/events',
    getRealmEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/events',
    deleteRealmEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/events/config',
    getRealmEventsConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/events/config',
    putRealmEventsConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/group-by-path/:path',
    getRealmGroupByPathPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups',
    getRealmGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/groups',
    postRealmGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/count',
    getRealmGroupsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id',
    getRealmGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/groups/:id',
    putRealmGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/groups/:id',
    deleteRealmGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/groups/:id/children',
    postRealmGroupsIdChildrenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/management/permissions',
    getRealmGroupsIdManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/groups/:id/management/permissions',
    putRealmGroupsIdManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/members',
    getRealmGroupsIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/role-mappings',
    getRealmGroupsIdRoleMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client',
    getRealmGroupsIdRoleMappingsClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/groups/:id/role-mappings/clients/:client',
    postRealmGroupsIdRoleMappingsClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/groups/:id/role-mappings/clients/:client',
    deleteRealmGroupsIdRoleMappingsClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/available',
    getRealmGroupsIdRoleMappingsClientsClientAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/role-mappings/clients/:client/composite',
    getRealmGroupsIdRoleMappingsClientsClientCompositeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm',
    getRealmGroupsIdRoleMappingsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/groups/:id/role-mappings/realm',
    postRealmGroupsIdRoleMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/groups/:id/role-mappings/realm',
    deleteRealmGroupsIdRoleMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/available',
    getRealmGroupsIdRoleMappingsRealmAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/groups/:id/role-mappings/realm/composite',
    getRealmGroupsIdRoleMappingsRealmCompositeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/identity-provider/import-config',
    postRealmIdentityProviderImportConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/identity-provider/instances',
    getRealmIdentityProviderInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/identity-provider/instances',
    postRealmIdentityProviderInstancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/identity-provider/instances/:alias',
    getRealmIdentityProviderInstancesAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/identity-provider/instances/:alias',
    putRealmIdentityProviderInstancesAliasHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/identity-provider/instances/:alias',
    deleteRealmIdentityProviderInstancesAliasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/identity-provider/instances/:alias/export',
    getRealmIdentityProviderInstancesAliasExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    getRealmIdentityProviderInstancesAliasManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    putRealmIdentityProviderInstancesAliasManagementPermissionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mapper-types',
    getRealmIdentityProviderInstancesAliasMapperTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers',
    getRealmIdentityProviderInstancesAliasMappersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/identity-provider/instances/:alias/mappers',
    postRealmIdentityProviderInstancesAliasMappersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    getRealmIdentityProviderInstancesAliasMappersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    putRealmIdentityProviderInstancesAliasMappersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/identity-provider/instances/:alias/mappers/:id',
    deleteRealmIdentityProviderInstancesAliasMappersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/identity-provider/providers/:provider_id',
    getRealmIdentityProviderProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/keys',
    getRealmKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/logout-all',
    postRealmLogoutAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/partial-export',
    postRealmPartialExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/partialImport',
    postRealmPartialImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/push-revocation',
    postRealmPushRevocationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles',
    getRealmRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/roles',
    postRealmRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles-by-id/:role-id',
    getRealmRolesByIdRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/roles-by-id/:role-id',
    putRealmRolesByIdRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/roles-by-id/:role-id',
    deleteRealmRolesByIdRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites',
    getRealmRolesByIdRoleIdCompositesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/roles-by-id/:role-id/composites',
    postRealmRolesByIdRoleIdCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/roles-by-id/:role-id/composites',
    deleteRealmRolesByIdRoleIdCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/clients/:client',
    getRealmRolesByIdRoleIdCompositesClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles-by-id/:role-id/composites/realm',
    getRealmRolesByIdRoleIdCompositesRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles-by-id/:role-id/management/permissions',
    getRealmRolesByIdRoleIdManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/roles-by-id/:role-id/management/permissions',
    putRealmRolesByIdRoleIdManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles/:role-name',
    getRealmRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/roles/:role-name',
    putRealmRolesRoleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/roles/:role-name',
    deleteRealmRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles/:role-name/composites',
    getRealmRolesRoleNameCompositesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/roles/:role-name/composites',
    postRealmRolesRoleNameCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/roles/:role-name/composites',
    deleteRealmRolesRoleNameCompositesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles/:role-name/composites/clients/:client',
    getRealmRolesRoleNameCompositesClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles/:role-name/composites/realm',
    getRealmRolesRoleNameCompositesRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles/:role-name/groups',
    getRealmRolesRoleNameGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles/:role-name/management/permissions',
    getRealmRolesRoleNameManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/roles/:role-name/management/permissions',
    putRealmRolesRoleNameManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/roles/:role-name/users',
    getRealmRolesRoleNameUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/sessions/:session',
    deleteRealmSessionsSessionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/testLDAPConnection',
    postRealmTestLDAPConnectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/testSMTPConnection',
    postRealmTestSMTPConnectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/user-storage/:id/name',
    getRealmUserStorageIdNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/user-storage/:id/remove-imported-users',
    postRealmUserStorageIdRemoveImportedUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/user-storage/:id/sync',
    postRealmUserStorageIdSyncHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/user-storage/:id/unlink-users',
    postRealmUserStorageIdUnlinkUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/user-storage/:parentId/mappers/:id/sync',
    postRealmUserStorageParentIdMappersIdSyncHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users',
    getRealmUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/users',
    postRealmUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users-management-permissions',
    getRealmUsersManagementPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/users-management-permissions',
    putRealmUsersManagementPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/count',
    getRealmUsersCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id',
    getRealmUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/users/:id',
    putRealmUsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/users/:id',
    deleteRealmUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/configured-user-storage-credential-types',
    getRealmUsersIdConfiguredUserStorageCredentialTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/consents',
    getRealmUsersIdConsentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/users/:id/consents/:client',
    deleteRealmUsersIdConsentsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/credentials',
    getRealmUsersIdCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/users/:id/credentials/:credentialId',
    deleteRealmUsersIdCredentialsCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveToFirst',
    postRealmUsersIdCredentialsCredentialIdMoveToFirstHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/users/:id/credentials/:credentialId/userLabel',
    putRealmUsersIdCredentialsCredentialIdUserLabelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/users/:id/disable-credential-types',
    putRealmUsersIdDisableCredentialTypesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/users/:id/execute-actions-email',
    putRealmUsersIdExecuteActionsEmailHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/federated-identity',
    getRealmUsersIdFederatedIdentityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/users/:id/federated-identity/:provider',
    postRealmUsersIdFederatedIdentityProviderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/users/:id/federated-identity/:provider',
    deleteRealmUsersIdFederatedIdentityProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/groups',
    getRealmUsersIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/groups/count',
    getRealmUsersIdGroupsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/users/:id/groups/:groupId',
    putRealmUsersIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/users/:id/groups/:groupId',
    deleteRealmUsersIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/users/:id/impersonation',
    postRealmUsersIdImpersonationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/users/:id/logout',
    postRealmUsersIdLogoutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/offline-sessions/:clientId',
    getRealmUsersIdOfflineSessionsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/users/:id/reset-password',
    putRealmUsersIdResetPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/role-mappings',
    getRealmUsersIdRoleMappingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client',
    getRealmUsersIdRoleMappingsClientsClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/users/:id/role-mappings/clients/:client',
    postRealmUsersIdRoleMappingsClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/users/:id/role-mappings/clients/:client',
    deleteRealmUsersIdRoleMappingsClientsClientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/available',
    getRealmUsersIdRoleMappingsClientsClientAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/role-mappings/clients/:client/composite',
    getRealmUsersIdRoleMappingsClientsClientCompositeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/role-mappings/realm',
    getRealmUsersIdRoleMappingsRealmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:realm/users/:id/role-mappings/realm',
    postRealmUsersIdRoleMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:realm/users/:id/role-mappings/realm',
    deleteRealmUsersIdRoleMappingsRealmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/available',
    getRealmUsersIdRoleMappingsRealmAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/role-mappings/realm/composite',
    getRealmUsersIdRoleMappingsRealmCompositeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:realm/users/:id/send-verify-email',
    putRealmUsersIdSendVerifyEmailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:realm/users/:id/sessions',
    getRealmUsersIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
